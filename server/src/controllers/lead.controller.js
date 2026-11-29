import mongoose from "mongoose";
import Setting from "../models/Setting.model.js";
import Project from "../models/Project.model.js";
import catchAsync from "../utils/catchAsync.js";
import AppError from "../utils/AppError.js";
import { sendSuccess } from "../utils/apiResponse.js";

const ERP_BASE = (process.env.ERP_INTEGRATION_URL || "http://127.0.0.1:5001/api/integration/v1").replace("localhost", "127.0.0.1");
const ERP_KEY = process.env.ERP_INTEGRATION_KEY || "PF_INTEGRATION_SECRET_2026";
const ERP_DB_NAME = process.env.MONGODB_ERP_DB_NAME || "pharaohs_erp";

const saveLeadDirectlyToErpDb = async ({
  clientName,
  clientPhone,
  clientEmail,
  projectId,
  projectName,
  unitType,
  unitId,
  unitRef,
  notes,
  websiteUserId,
}) => {
  const erpDb = mongoose.connection.useDb(ERP_DB_NAME, { useCache: true });
  const leadsCol = erpDb.collection("crm_leads");
  const actionsCol = erpDb.collection("crm_lead_actions");
  const countersCol = erpDb.collection("counters");

  const digits = String(clientPhone).replace(/[^\d]/g, "");
  let normalizedMobile = `+20${digits}`;
  if (digits.startsWith("20") && digits.length === 12) normalizedMobile = `+${digits}`;
  else if (digits.startsWith("01") && digits.length === 11) normalizedMobile = `+20${digits.slice(1)}`;
  else if (digits.length === 10 && digits.startsWith("1")) normalizedMobile = `+20${digits}`;

  let resolvedProjectName = projectName || "";
  if (projectId && !resolvedProjectName && mongoose.Types.ObjectId.isValid(projectId)) {
    const proj = await Project.findById(projectId).select("name").lean();
    if (proj?.name) resolvedProjectName = proj.name;
  }

  const interestSummary = [
    unitType ? `نوع الوحدة المطلوبة: ${unitType}` : "",
    unitRef ? `كود الوحدة: ${unitRef}` : "",
    notes ? `ملاحظات العميل: ${notes}` : "",
  ]
    .filter(Boolean)
    .join(" | ");

  const settings = await Setting.findOne().lean();
  const companyContact = {
    companyPhone: settings?.companyPhone || "+20 2 2840 9000",
    companyWhatsapp: settings?.companyWhatsapp || settings?.companyPhone || "201000000000",
  };

  const now = new Date();
  const validProjectId = projectId && mongoose.Types.ObjectId.isValid(projectId)
    ? new mongoose.Types.ObjectId(projectId)
    : null;
  const validUnitId = unitId && mongoose.Types.ObjectId.isValid(unitId)
    ? new mongoose.Types.ObjectId(unitId)
    : null;
  const validUserId = websiteUserId && mongoose.Types.ObjectId.isValid(websiteUserId)
    ? new mongoose.Types.ObjectId(websiteUserId)
    : null;

  const existingLead = await leadsCol.findOne({ normalizedMobile });

  if (existingLead) {
    throw new AppError("رقم الموبايل مسجل بالفعل لدينا، وسيتواصل معك أحد ممثلي المبيعات قريباً.", 409);
  }

  const counterRes = await countersCol.findOneAndUpdate(
    { key: "CRM_LEAD_SEQ" },
    { $inc: { seq: 1 } },
    { returnDocument: "after", upsert: true }
  );
  const seqVal = counterRes?.seq ?? counterRes?.value?.seq ?? Math.floor(Math.random() * 9000);
  const leadCode = `LD-${10000 + seqVal}`;

  const leadDoc = {
    code: leadCode,
    leadCode,
    name: clientName.trim(),
    fullName: clientName.trim(),
    mobile: clientPhone.trim(),
    normalizedMobile,
    countryCode: "+20",
    email: clientEmail ? clientEmail.toLowerCase().trim() : "",
    channel: "Website",
    source: "Website",
    currentStage: "Fresh",
    status: "Fresh",
    projectId: validProjectId,
    projectName: resolvedProjectName,
    salesmanId: null,
    salesmanName: "غير مسند",
    initialNote: interestSummary || "عميل مسجل اهتمامه عبر الموقع الإلكتروني",
    lastComment: interestSummary || "طلب وارد من موقع العملاء",
    websiteUserId: validUserId,
    isDuplicated: false,
    duplicateCount: 0,
    projectEntries: [
      {
        _id: new mongoose.Types.ObjectId(),
        entryNumber: 1,
        projectId: validProjectId,
        projectName: resolvedProjectName,
        channel: "Website",
        salesmanId: null,
        salesmanName: "غير مسند",
        creatorName: "Website Portal",
        status: "Fresh",
        comment: interestSummary || "طلب اهتمام من موقع العملاء",
        createdAt: now,
      },
    ],
    opportunities:
      validUnitId && unitRef
        ? [
            {
              _id: new mongoose.Types.ObjectId(),
              unitId: validUnitId,
              unitRef,
              projectId: validProjectId,
              projectName: resolvedProjectName,
              unitType: unitType || "شقة",
              interestLevel: "مرتفع",
              notes: notes || "",
              addedBy: "Website Portal",
              addedAt: now,
            },
          ]
        : [],
    createdAt: now,
    updatedAt: now,
  };

  const inserted = await leadsCol.insertOne(leadDoc);

  await actionsCol.insertOne({
    leadId: inserted.insertedId,
    leadCode,
    actionType: "Note",
    stage: "Fresh",
    previousStage: "",
    comment: `تسجيل اهتمام جديد من الموقع: ${resolvedProjectName || "عام"} (${unitType || "غير محدد"})`,
    projectName: resolvedProjectName,
    actorName: "Website Portal",
    actorRole: "WEBSITE",
    createdAt: now,
    updatedAt: now,
  });

  return {
    leadId: inserted.insertedId,
    leadCode,
    isDuplicate: false,
    ...companyContact,
  };
};

export const registerInterestLead = catchAsync(async (req, res, next) => {
  const {
    clientName,
    clientPhone,
    clientEmail,
    projectId,
    projectName,
    unitType,
    unitId,
    unitRef,
    notes,
  } = req.body;

  const finalName = (req.user?.name || clientName || "").trim();
  const finalPhone = (req.user?.phone || clientPhone || "").trim();
  const finalEmail = (req.user?.email || clientEmail || "").trim();

  if (!finalName || finalName.length < 2) {
    return next(new AppError("يرجى إدخال الاسم بالكامل", 400));
  }
  if (!finalPhone || finalPhone.length < 8) {
    return next(new AppError("يرجى إدخال رقم موبايل صحيح للتواصل", 400));
  }

  const payload = {
    clientName: finalName,
    clientPhone: finalPhone,
    clientEmail: finalEmail,
    projectId: projectId || null,
    projectName: projectName || "",
    unitType: unitType || "شقة",
    unitId: unitId || null,
    unitRef: unitRef || "",
    notes: notes || "",
    websiteUserId: req.user?._id || null,
  };

  // 1. Try ERP Integration API if ERP server is running
  try {
    const response = await fetch(`${ERP_BASE}/leads`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Integration-Key": ERP_KEY,
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(2500),
    });

    const erpData = await response.json().catch(() => ({}));
    if (response.ok && erpData.success !== false) {
      return sendSuccess(
        res,
        201,
        erpData.message || "تم تسجيل طلبك بنجاح، وسيتواصل معك أحد ممثلي المبيعات قريباً.",
        erpData.data || {}
      );
    }
    if (response.status >= 400 && response.status < 500) {
      return next(new AppError(erpData.message || "تعذر تسجيل الطلب", response.status));
    }
  } catch {
    // ERP server offline or unreachable -> fall back to direct Shared Cluster ERP DB write
  }

  // 2. Direct MongoDB Atlas fallback to pharaohs_erp.leads
  const directResult = await saveLeadDirectlyToErpDb(payload);

  sendSuccess(
    res,
    201,
    "تم تسجيل طلبك بنجاح، وسيتواصل معك أحد ممثلي المبيعات قريباً.",
    directResult
  );
});

export const getMyInterests = catchAsync(async (req, res) => {
  const erpDb = mongoose.connection.useDb(ERP_DB_NAME, { useCache: true });
  const leadsCol = erpDb.collection("crm_leads");

  const digits = String(req.user?.phone || "").replace(/[^\d]/g, "");
  let normalizedMobile = "";
  if (digits.startsWith("20") && digits.length === 12) normalizedMobile = `+${digits}`;
  else if (digits.startsWith("01") && digits.length === 11) normalizedMobile = `+20${digits.slice(1)}`;
  else if (digits.length === 10 && digits.startsWith("1")) normalizedMobile = `+20${digits}`;

  const orConds = [{ websiteUserId: req.user._id }];
  if (normalizedMobile) orConds.push({ normalizedMobile });
  if (req.user?.email) orConds.push({ email: req.user.email.toLowerCase().trim() });

  const leads = await leadsCol
    .find({ $or: orConds })
    .sort({ updatedAt: -1, createdAt: -1 })
    .limit(20)
    .toArray();

  sendSuccess(res, 200, "My registered interests", leads);
});
