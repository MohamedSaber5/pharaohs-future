import Setting from "../models/Setting.model.js";
import catchAsync from "../utils/catchAsync.js";
import { sendSuccess } from "../utils/apiResponse.js";

// GET /api/v1/settings
export const getSiteSettings = catchAsync(async (req, res) => {
  let settings = await Setting.findOne();
  if (!settings) {
    settings = await Setting.create({
      companyAddress: "أسوان الجديدة - الحي الثاني (المقر الرئيسي)",
      googleMapsUrl: "https://maps.google.com/?q=أسوان+الجديدة+الحي+الثاني",
    });
  } else if (
    !settings.companyAddress ||
    settings.companyAddress.includes("القاهرة") ||
    settings.companyAddress.includes("التجمع")
  ) {
    settings.companyAddress = "أسوان الجديدة - الحي الثاني (المقر الرئيسي)";
    if (!settings.googleMapsUrl) {
      settings.googleMapsUrl = "https://maps.google.com/?q=أسوان+الجديدة+الحي+الثاني";
    }
    await settings.save();
  }
  sendSuccess(res, 200, "إعدادات الموقع", settings);
});
