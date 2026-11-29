import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { useAuth } from "@context/AuthContext.jsx";
import apiClient from "@services/apiClient.js";

const UNIT_TYPES = ["شقة", "دوبلكس", "بنتهاوس", "فيلا", "محل تجاري", "مكتب إداري"];

const formatWhatsappUrl = (rawWhatsapp, message) => {
  const digits = String(rawWhatsapp || "201000000000").replace(/[^\d]/g, "");
  const normalized = digits.startsWith("0") ? `2${digits}` : digits;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
};

export default function RegisterInterestModal({ isOpen, onClose, unit = null, project = null, initialUnitType = "", onSuccess }) {
  const { user, isAuthenticated } = useAuth();

  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [unitType, setUnitType] = useState(unit?.type || initialUnitType || "شقة");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [companyContact, setCompanyContact] = useState({
    companyPhone: "+20 2 2840 9000",
    companyWhatsapp: "201000000000",
  });

  useEffect(() => {
    if (unit?.type) setUnitType(unit.type);
    else if (initialUnitType) setUnitType(initialUnitType);
  }, [unit?.type, initialUnitType]);

  useEffect(() => {
    if (!isOpen) return;
    apiClient
      .get("/settings")
      .then((res) => {
        const d = res?.data ?? res;
        if (d) {
          setCompanyContact({
            companyPhone: d.companyPhone || "+20 2 2840 9000",
            companyWhatsapp: d.companyWhatsapp || d.companyPhone || "201000000000",
          });
        }
      })
      .catch(() => {});
  }, [isOpen]);

  if (!isOpen) return null;

  const projectName = unit?.project?.name || project?.name || "";
  const projectId = unit?.project?._id || unit?.project || project?._id || "";

  const handleClose = () => {
    if (submitting) return;
    setSubmitted(false);
    setNotes("");
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const finalName = isAuthenticated ? user?.name || clientName.trim() : clientName.trim();
    const finalPhone = isAuthenticated ? user?.phone || clientPhone.trim() : clientPhone.trim();
    const finalEmail = isAuthenticated ? user?.email || clientEmail.trim() : clientEmail.trim();

    if (!finalName || finalName.length < 2) {
      toast.error("يرجى إدخال الاسم بالكامل");
      return;
    }
    if (!finalPhone || finalPhone.length < 8) {
      toast.error("يرجى إدخال رقم هاتف صحيح للتواصل");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        unitId: unit?._id || undefined,
        unitRef: unit?.ref || undefined,
        projectId: projectId || undefined,
        projectName: projectName || undefined,
        unitType: unit?.type || unitType,
        clientName: finalName,
        clientPhone: finalPhone,
        clientEmail: finalEmail || undefined,
        notes: notes.trim(),
      };
      const res = await apiClient.post("/leads/interest", payload);
      const resData = res?.data ?? res;
      if (resData?.companyPhone || resData?.companyWhatsapp) {
        setCompanyContact({
          companyPhone: resData.companyPhone || companyContact.companyPhone,
          companyWhatsapp: resData.companyWhatsapp || companyContact.companyWhatsapp,
        });
      }
      setSubmitted(true);
      toast.success("تم تسجيل طلبك بنجاح، وسيتواصل معك أحد ممثلي المبيعات قريباً.");
      if (onSuccess) onSuccess(resData);
    } catch (err) {
      const msg = err?.response?.data?.message || err?.message || "حدث خطأ أثناء تسجيل الاهتمام";
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const waMessage = `مرحباً، لقد قمت بتسجيل اهتمامي بـ (${unit?.type || unitType})${projectName ? ` في مشروع ${projectName}` : ""} وأرغب في معرفة المزيد من التفاصيل.`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,14,31,0.7)" }}
      onClick={(e) => e.target === e.currentTarget && handleClose()}
    >
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-7" dir="rtl">
        {submitted ? (
          <div className="flex flex-col items-center text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <span className="material-symbols-outlined text-[36px] text-green-600">check_circle</span>
            </div>
            <h3 className="text-[22px] font-bold text-neutral-900">تم تسجيل اهتمامك بنجاح!</h3>
            <p className="text-[14px] text-neutral-600 leading-relaxed">
              شكراً لتواصلك معنا! سيتواصل معك أحد مسؤولي المبيعات قريباً لمتابعة طلبك وتقديم كافة التفاصيل.
            </p>

            {/* Direct Contact Options */}
            <div className="w-full flex flex-col gap-2.5 mt-1">
              <a
                href={formatWhatsappUrl(companyContact.companyWhatsapp, waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-12 rounded-2xl font-bold text-white text-[14px] bg-[#25D366] hover:bg-[#1fb858] transition-all shadow-sm flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-[20px]">chat</span>
                <span>تواصل عبر واتساب ({companyContact.companyWhatsapp})</span>
              </a>

              <a
                href={`tel:${companyContact.companyPhone}`}
                className="w-full h-12 rounded-2xl font-bold text-white text-[14px] hover:opacity-90 transition-all shadow-sm flex items-center justify-center gap-2"
                style={{ background: "#000e1f" }}
              >
                <span className="material-symbols-outlined text-[20px]">call</span>
                <span dir="ltr">{companyContact.companyPhone}</span>
                <span>— اتصل الآن</span>
              </a>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="w-full h-11 rounded-xl bg-neutral-100 text-neutral-700 font-bold hover:bg-neutral-200 transition-all cursor-pointer mt-1"
            >
              إغلاق
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[20px] font-bold text-neutral-900">سجّل اهتمامك الآن</h3>
              <button
                type="button"
                onClick={handleClose}
                className="w-9 h-9 rounded-xl bg-neutral-100 flex items-center justify-center hover:bg-neutral-200 transition-all cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            {/* Summary */}
            <div className="p-4 rounded-2xl mb-4" style={{ background: "#f8f9fa" }}>
              {projectName && (
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[13px] text-neutral-500">المشروع</span>
                  <span className="text-[14px] font-bold text-neutral-900">{projectName}</span>
                </div>
              )}
              {unit ? (
                <>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[13px] text-neutral-500">نوع الوحدة</span>
                    <span className="text-[14px] font-bold text-neutral-900">
                      {unit.type} — {unit.area} م²
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-neutral-200">
                    <span className="text-[13px] text-neutral-500">السعر الاسترشادي</span>
                    <span className="text-[15px] font-bold text-neutral-900">
                      {Number(unit.price).toLocaleString()} ج.م.
                    </span>
                  </div>
                </>
              ) : (
                <div className="flex flex-col gap-1.5 mt-1">
                  <label className="text-[13px] font-semibold text-neutral-700">نوع الوحدة المطلوبة</label>
                  <select
                    value={unitType}
                    onChange={(e) => setUnitType(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl border border-neutral-200 bg-white text-[14px] font-semibold text-neutral-900 focus:outline-none focus:border-[#775a1a]"
                  >
                    {UNIT_TYPES.map((typeOption) => (
                      <option key={typeOption} value={typeOption}>
                        {typeOption}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Signed-in user info OR guest inputs */}
            {isAuthenticated ? (
              <div className="p-3.5 rounded-2xl mb-4 bg-emerald-50 border border-emerald-200 flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-600 text-[18px]">verified_user</span>
                  <span className="text-[13px] font-bold text-emerald-900">
                    مسجل بحسابك: {user?.name}
                  </span>
                </div>
                {user?.phone ? (
                  <p className="text-[12px] text-emerald-700">رقم التواصل المسجل: {user.phone}</p>
                ) : (
                  <input
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="أدخل رقم هاتفك للتواصل"
                    className="w-full h-10 px-3 rounded-xl border border-emerald-300 bg-white text-[14px] focus:outline-none focus:border-[#775a1a]"
                  />
                )}
              </div>
            ) : (
              <div className="flex flex-col gap-3 mb-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[13px] font-semibold text-neutral-700">الاسم بالكامل *</label>
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="مثال: أحمد محمد"
                    className="w-full h-11 px-3.5 rounded-xl border border-neutral-200 text-[14px] focus:outline-none focus:border-[#775a1a]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[13px] font-semibold text-neutral-700">رقم الهاتف / الواتساب *</label>
                  <input
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="01xxxxxxxxx"
                    className="w-full h-11 px-3.5 rounded-xl border border-neutral-200 text-[14px] focus:outline-none focus:border-[#775a1a]"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-[13px] font-semibold text-neutral-700">البريد الإلكتروني (اختياري)</label>
                  <input
                    type="email"
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full h-11 px-3.5 rounded-xl border border-neutral-200 text-[14px] focus:outline-none focus:border-[#775a1a]"
                  />
                </div>
              </div>
            )}

            {/* Notes */}
            <div className="flex flex-col gap-1.5 mb-5">
              <label className="text-[13px] font-semibold text-neutral-700">ملاحظات إضافية (اختياري)</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                placeholder="مثال: المساحة المفضلة أو الموعد المناسب للتواصل..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-[14px] resize-none focus:outline-none focus:border-[#775a1a]"
              />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={handleClose}
                disabled={submitting}
                className="flex-1 h-11 rounded-xl border border-neutral-200 text-neutral-600 font-semibold hover:bg-neutral-50 transition-all cursor-pointer"
              >
                إلغاء
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="flex-1 h-11 rounded-xl font-bold text-white transition-all hover:opacity-90 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                style={{ background: "#000e1f" }}
              >
                {submitting ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[18px]">send</span>
                    سجّل اهتمامك الآن
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
