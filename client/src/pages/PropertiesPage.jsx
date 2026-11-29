import { useState, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useLanguage } from "@context/LanguageContext.jsx";
import projectService from "@services/project.service.js";
import unitService from "@services/unit.service.js";
import RegisterInterestModal from "@components/common/RegisterInterestModal.jsx";
import { getImageUrl } from "@utils/imageHelper.js";
import { PyramidIcon, PharaohPatternBackground } from "@components/ui/PharaohIcons.jsx";

const PH = "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80";

const UNIT_TYPES = [
  {
    type: "شقة",
    titleAr: "شقق سكنية",
    titleEn: "Apartments",
    icon: "apartment",
    descAr: "تصميمات عصرية ومساحات متنوعة تناسب العائلات.",
    descEn: "Modern layouts and diverse areas for families.",
  },
  {
    type: "دوبلكس",
    titleAr: "دوبلكس",
    titleEn: "Duplexes",
    icon: "stairs",
    descAr: "وحدات بمساحات واسعة على طابقين لخصوصية أكبر.",
    descEn: "Spacious two-level residences with extra privacy.",
  },
  {
    type: "بنتهاوس",
    titleAr: "بنتهاوس",
    titleEn: "Penthouses",
    icon: "roofing",
    descAr: "إطلالات بانورامية مميزة وتراس خاص.",
    descEn: "Panoramic views with private rooftop terraces.",
  },
  {
    type: "فيلا",
    titleAr: "فيلات مستقلة",
    titleEn: "Villas",
    icon: "villa",
    descAr: "فيلات فاخرة بحدائق خاصة ومساحات معيشة متكاملة.",
    descEn: "Luxury villas with private gardens and full privacy.",
  },
  {
    type: "محل",
    titleAr: "محلات تجارية",
    titleEn: "Retail Shops",
    icon: "storefront",
    descAr: "مواقع استثمارية حيوية تضمن أعلى عائد تجاري.",
    descEn: "Prime commercial locations with high foot traffic.",
  },
  {
    type: "مكتب",
    titleAr: "مكاتب إدارية",
    titleEn: "Offices",
    icon: "business_center",
    descAr: "بيئة عمل احترافية مجهزة للشركات ورواد الأعمال.",
    descEn: "Professional office spaces designed for businesses.",
  },
];

export default function PropertiesPage() {
  const { isRTL, dir, formatPrice } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedType, setSelectedType] = useState(searchParams.get("type") || "شقة");
  const [projects, setProjects] = useState([]);
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalProject, setModalProject] = useState(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setLoading(true);
    Promise.all([
      projectService.getAll({ limit: 100 }),
      unitService.getAll({ status: "all", limit: 500 }),
    ])
      .then(([projRes, unitRes]) => {
        const projList = projRes?.data?.projects ?? projRes?.data ?? projRes ?? [];
        const unitList = unitRes?.data?.units ?? unitRes?.data ?? unitRes ?? [];
        setProjects(Array.isArray(projList) ? projList : []);
        setUnits(Array.isArray(unitList) ? unitList : []);
      })
      .catch((err) => console.error("Error loading projects/units:", err))
      .finally(() => setLoading(false));
  }, []);

  // Filter projects to only those that contain units matching selectedType
  const matchingProjectIds = new Set(
    units
      .filter((u) => (u.type || "").toLowerCase().includes(selectedType.toLowerCase()))
      .map((u) => String(u.project?._id || u.project))
      .filter(Boolean)
  );

  const filteredProjects = projects.filter((p) => matchingProjectIds.has(String(p._id)));

  const handleSelectType = (type) => {
    setSelectedType(type);
    setSearchParams({ type });
  };

  const openInterestForProject = (project) => {
    setModalProject(project);
    setShowModal(true);
  };

  const activeTypeObj = UNIT_TYPES.find((u) => u.type === selectedType) || UNIT_TYPES[0];

  return (
    <div className="min-h-screen bg-[#f8f9fa]" dir={dir}>
      {/* Hero Header */}
      <section className="relative bg-[#000e1f] text-white py-16 lg:py-20 overflow-hidden">
        <PharaohPatternBackground opacity={0.05} />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#c9952a]/20 border border-[#c9952a]/40 text-[#f0d897] text-xs font-bold mb-4">
            <PyramidIcon className="w-4 h-4 text-[#c9952a]" />
            <span>{isRTL ? "أنواع الوحدات العقارية" : "Property Unit Types"}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-4">
            {isRTL ? "اختر نوع الوحدة والمشروع المناسب" : "Choose Your Unit Type & Project"}
          </h1>
          <p className="text-sm sm:text-base text-white/70 max-w-2xl mx-auto">
            {isRTL
              ? "حدد نوع الوحدة التي تبحث عنها (شقة، دوبلكس، فيلا...) ثم اختر المشروع وسجّل اهتمامك ليتواصل معك فريق المبيعات."
              : "Select the unit type you are looking for, choose a project, and register your interest for our sales team to reach out."}
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        {/* Step 1: Select Unit Type */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-5">
            <span className="w-8 h-8 rounded-xl bg-[#000e1f] text-[#f0d897] font-extrabold text-sm flex items-center justify-center">
              1
            </span>
            <h2 className="text-xl font-extrabold text-[#000e1f]">
              {isRTL ? "اختر نوع الوحدة" : "Select Unit Type"}
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {UNIT_TYPES.map((item) => {
              const isSelected = selectedType === item.type;
              return (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => handleSelectType(item.type)}
                  className={`p-4 rounded-2xl border text-right transition-all cursor-pointer flex flex-col items-start gap-2.5 ${
                    isSelected
                      ? "bg-[#000e1f] text-white border-[#c9952a] shadow-lg scale-[1.02]"
                      : "bg-white text-neutral-800 border-neutral-200 hover:border-[#c9952a]/60 hover:shadow-md"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isSelected ? "bg-[#c9952a] text-[#000e1f]" : "bg-[#000e1f]/5 text-[#775a1a]"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[22px]">{item.icon}</span>
                  </div>
                  <div>
                    <p className="font-bold text-sm">{isRTL ? item.titleAr : item.titleEn}</p>
                    <p className={`text-[11px] mt-1 leading-relaxed ${isSelected ? "text-white/75" : "text-neutral-500"}`}>
                      {isRTL ? item.descAr : item.descEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Select Project for General Details & Interest Registration */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-3">
              <span className="w-8 h-8 rounded-xl bg-[#000e1f] text-[#f0d897] font-extrabold text-sm flex items-center justify-center">
                2
              </span>
              <div>
                <h2 className="text-xl font-extrabold text-[#000e1f]">
                  {isRTL
                    ? `المشاريع المتاحة لـ (${activeTypeObj.titleAr})`
                    : `Projects for ${activeTypeObj.titleEn}`}
                </h2>
                <p className="text-xs text-neutral-500">
                  {isRTL
                    ? "اختر المشروع لمعرفة التفاصيل العامة وتسجيل اهتمامك"
                    : "Choose a project to view general details and register your interest"}
                </p>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-3xl h-80 animate-pulse border border-neutral-100" />
              ))}
            </div>
          ) : filteredProjects.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-neutral-100">
              <span className="material-symbols-outlined text-[48px] text-neutral-300 mb-3">apartment</span>
              <p className="text-base font-bold text-neutral-700 mb-1">
                {isRTL
                  ? `لا توجد مشاريع متاح بها (${activeTypeObj.titleAr}) حالياً`
                  : `No projects currently offer ${activeTypeObj.titleEn}`}
              </p>
              <p className="text-xs text-neutral-400">
                {isRTL
                  ? "يمكنك اختيار نوع وحدة آخر من الأعلى"
                  : "Please select another unit type above"}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((p) => {
                const imgUrl = p.images?.[0] ? getImageUrl(p.images[0]) : PH;
                return (
                  <div
                    key={p._id}
                    className="bg-white rounded-3xl overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-neutral-100 overflow-hidden">
                        <img
                          src={imgUrl}
                          alt={p.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            e.target.src = PH;
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                        <div className="absolute top-3.5 right-3.5">
                          <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-[#000e1f]/80 text-[#f0d897] backdrop-blur-sm">
                            {p.status || "قيد البيع"}
                          </span>
                        </div>
                        <div className="absolute bottom-3 right-3 left-3 text-white">
                          <p className="text-[11px] text-white/80 truncate">{p.location || "أسوان الجديدة"}</p>
                          <h3 className="text-lg font-extrabold">{p.name}</h3>
                        </div>
                      </div>

                      <div className="p-5">
                        <p className="text-xs text-neutral-600 line-clamp-2 mb-4 leading-relaxed">
                          {p.description || "مشروع عقاري متكامل بأعلى معايير الجودة والتصميم العصري."}
                        </p>

                        <div className="grid grid-cols-2 gap-2 text-xs text-neutral-600">
                          <div className="bg-neutral-50 p-2.5 rounded-xl">
                            <p className="text-[10px] text-neutral-400">{isRTL ? "يبدأ السعر من" : "Starting Price"}</p>
                            <p className="font-bold text-[#000e1f] mt-0.5">
                              {p.startPrice ? formatPrice(p.startPrice) : (isRTL ? "تواصل للسعر" : "Contact us")}
                            </p>
                          </div>
                          <div className="bg-neutral-50 p-2.5 rounded-xl">
                            <p className="text-[10px] text-neutral-400">{isRTL ? "موعد التسليم" : "Delivery"}</p>
                            <p className="font-bold text-[#000e1f] mt-0.5">{p.delivery || "—"}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 pt-0 flex gap-2.5">
                      <button
                        type="button"
                        onClick={() => openInterestForProject(p)}
                        className="flex-1 h-11 rounded-xl font-bold text-white text-xs sm:text-sm hover:opacity-90 transition-all cursor-pointer flex items-center justify-center gap-1.5"
                        style={{ background: "#000e1f" }}
                      >
                        <span className="material-symbols-outlined text-[18px] text-[#f0d897]">edit_note</span>
                        <span>{isRTL ? "سجّل اهتمامك الآن" : "Register Interest"}</span>
                      </button>
                      <Link
                        to={`/projects/${p._id}`}
                        className="h-11 px-4 rounded-xl border border-neutral-200 text-neutral-700 text-xs font-bold hover:bg-neutral-50 transition-all flex items-center justify-center"
                      >
                        {isRTL ? "التفاصيل" : "Details"}
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <RegisterInterestModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        project={modalProject}
        initialUnitType={selectedType}
      />
    </div>
  );
}
