import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@context/LanguageContext.jsx';
import logoSrc from '@assets/images/really-logo.png';
import ahmedElGohainiImg from '@assets/images/ahmed-elgohaini.jpeg';
import ahmedElZeinyImg from '@assets/images/ahmed-elzeiny.jpeg';
import mohamedElHoutImg from '@assets/images/mohamed-elhout.jpeg';
import { PyramidIcon, PharaohPatternBackground, ScarabIcon, LotusIcon, AnkhIcon } from '@components/ui/PharaohIcons.jsx';

export default function AboutPage() {
  const { t, isRTL, dir } = useLanguage();
  const [activeLeader, setActiveLeader] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveLeader(null);
    };
    if (activeLeader) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeLeader]);

  const leaders = [
    {
      name: t("about.leader1Name", "م / أحمد الجهيني"),
      role: t("about.leader1Role", "المؤسس ورئيس مجلس الإدارة"),
      org: t("about.leader1Org", "مجموعة الفراعنة للاستثمار والتطوير العقاري"),
      bio: t("about.leader1Bio", "المؤسس وصاحب الرؤية الاستراتيجية لمجموعة الفراعنة، وتوجيه مسارات التوسع والاستثمار لتطوير صروح معمارية رائدة."),
      tag: isRTL ? "المؤسس ورئيس مجلس الإدارة" : "Founder & Chairman",
      tagColor: "bg-[#c9952a]",
      orgTag: isRTL ? "مجموعة الفراعنة" : "Pharaohs Group",
      deptTag: isRTL ? "مجلس الإدارة" : "Board of Directors",
      image: ahmedElGohainiImg,
      objectPosition: "object-[center_15%]",
    },
    {
      name: t("about.leader2Name", "م / أحمد الزيني"),
      role: t("about.leader2Role", "رئيس مجلس الإدارة"),
      org: t("about.leader2Org", "مجموعة الفراعنة للاستثمار والتطوير العقاري"),
      bio: t("about.leader2Bio", "قيادة السياسات العامة والشراكات الاستراتيجية للمجموعة، وتطبيق أعلى معايير الحوكمة والريادة في كافة المشاريع."),
      tag: isRTL ? "رئيس مجلس الإدارة" : "Chairman of the Board",
      tagColor: "bg-[#c9952a]",
      orgTag: isRTL ? "مجموعة الفراعنة" : "Pharaohs Group",
      deptTag: isRTL ? "مجلس الإدارة" : "Board of Directors",
      image: ahmedElZeinyImg,
      objectPosition: "object-[center_15%]",
    },
    {
      name: t("about.leader3Name", "م / محمد الحوت"),
      role: t("about.leader3Role", "الرئيس التنفيذي"),
      org: t("about.leader3Org", "شركة مستقبل الفراعنة للاستثمار والتطوير العقاري"),
      bio: t("about.leader3Bio", "قيادة العمليات التنفيذية لمستقبل الفراعنة، وضمان أعلى معايير الجودة والالتزام الصارم بمواعيد تسليم المشاريع."),
      tag: isRTL ? "الرئيس التنفيذي" : "Chief Executive Officer / CEO",
      tagColor: "bg-emerald-500",
      orgTag: isRTL ? "مستقبل الفراعنة" : "Pharaohs Future",
      deptTag: isRTL ? "القيادة التنفيذية" : "Executive Leadership",
      image: mohamedElHoutImg,
      objectPosition: "object-top",
    },
  ];

  const pillars = [
    {
      icon: <ScarabIcon className="w-6 h-6 text-[#c9952a]" />,
      title: t("about.pillar1Title", "الأصالة والإبداع المعماري"),
      desc: t("about.pillar1Desc", "تصاميم تستمد هيبتها من الهوية الفرعونية الممزوجة بأحدث أساليب العمارة الحديثة العالمية."),
    },
    {
      icon: <AnkhIcon className="w-6 h-6 text-[#c9952a]" />,
      title: t("about.pillar2Title", "الجودة الفائقة والاستدامة"),
      desc: t("about.pillar2Desc", "بيئات سكنية صحية وخضراء تعتمد على الطاقة النظيفة وتكنولوجيا المدن الذكية الموفرة."),
    },
    {
      icon: <PyramidIcon className="w-6 h-6 text-[#c9952a]" />,
      title: t("about.pillar3Title", "الالتزام الصارم بالمواعيد"),
      desc: t("about.pillar3Desc", "احترام عقود التسليم والالتزام الدقيق بجدول التنفيذ والتراخيص المعتمدة بالشهر العقاري."),
    },
    {
      icon: <LotusIcon className="w-6 h-6 text-[#c9952a]" />,
      title: t("about.pillar4Title", "أعلى عائد استثماري"),
      desc: t("about.pillar4Desc", "اختيار مواقع استراتيجية بأسوان الجديدة تضمن نمواً متصاعداً ومستداماً لقيمة العقار."),
    },
  ];

  return (
    <div className="flex flex-col w-full bg-[#f8f9fc] text-neutral-900" dir={dir}>
      
      {/* ── 1. HERO BANNER ── */}
      <div className="relative w-full bg-[#000e1f] overflow-hidden border-b border-[#c9952a]/20">
        <PharaohPatternBackground className="opacity-10" />

        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#c9952a]/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-[#775a1a]/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-24 text-center">
          <img
            src={logoSrc}
            alt={t("brand.name", "مستقبل الفراعنة")}
            className="h-20 w-auto mx-auto mb-6 object-contain"
          />
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-4 bg-white/10 backdrop-blur-md border border-[#c9952a]/40 shadow-sm mx-auto">
            <PyramidIcon className="w-4 h-4 text-[#f0d897]" />
            <span className="text-xs font-bold text-[#f0d897] tracking-wider">
              {t("about.badge", "صرح الفراعنة للتطوير والاستثمار العقاري")}
            </span>
          </div>

          <h1 className="text-white font-black text-3xl sm:text-4xl md:text-5xl leading-tight mb-4">
            {t("about.heroTitle", "عراقة التاريخ تُعانق هندسة المستقبل")}
          </h1>
          <p className="text-white/80 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {t("about.heroSubtitle", "نستلهم من عبقرية الأجداد الفراعنة في البناء والخلود، لنشيد مجتمعات سكنية واستثمارية حديثة ترتقي بحياة الأجيال القادمة.")}
          </p>
        </div>
      </div>

      {/* ── 2. VISION & MISSION ── */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center mb-16">
          
          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-neutral-200/90 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-13 h-13 rounded-2xl bg-[#000e1f] text-[#c9952a] flex items-center justify-center mb-6 shadow-md">
              <PyramidIcon className="w-7 h-7 text-[#f0d897]" />
            </div>
            <h2 className="text-2xl font-black text-[#000e1f] mb-3">
              {t("about.visionTitle", "رؤيتنا الاستراتيجية")}
            </h2>
            <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">
              {t("about.visionDesc", "أن نكون المطور العقاري الأكثر ثقة ومصداقية في مصر والشرق الأوسط، من خلال تشييد صروح معمارية تدمج بين الأصالة المصرية القديمة، وأحدث تكنولوجيا البناء المستدام والمدن الذكية.")}
            </p>
          </div>

          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-neutral-200/90 shadow-sm hover:shadow-xl transition-all duration-300">
            <div className="w-13 h-13 rounded-2xl bg-[#000e1f] text-[#c9952a] flex items-center justify-center mb-6 shadow-md">
              <LotusIcon className="w-7 h-7 text-[#f0d897]" />
            </div>
            <h2 className="text-2xl font-black text-[#000e1f] mb-3">
              {t("about.missionTitle", "رسالتنا للمستثمرين")}
            </h2>
            <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">
              {t("about.missionDesc", "تمكين العملاء والمستثمرين من اقتناء وحدات تحقق أعلى عائد استثماري استثنائي، مع توفير أسلوب حياة استثنائي يجمع بين الفخامة والأمان والدقة الصارمة في مواعيد التسليم.")}
            </p>
          </div>

        </div>

        {/* ── 3. FOUR REGAL PILLARS ── */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c9952a]/15 text-[#775a1a] text-xs font-bold mb-3">
            <span className="w-2 h-2 rounded-full bg-[#c9952a]" />
            {t("about.pillarsBadge", "قيم راسخة كالجرانيت")}
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#000e1f]">
            {t("about.pillarsTitle", "المعايير الأربعة لمستقبل الفراعنة")}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-white p-6 rounded-3xl border border-neutral-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#000e1f] flex items-center justify-center mb-5">
                  {pillar.icon}
                </div>
                <h3 className="text-base font-bold text-[#000e1f] mb-2">{pillar.title}</h3>
                <p className="text-xs text-neutral-600 leading-relaxed">{pillar.desc}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center gap-1.5 text-xs font-bold text-[#c9952a]">
                <span>{isRTL ? "معيار معتمد" : "Certified Standard"}</span>
                <span className="material-symbols-outlined text-[15px]">verified</span>
              </div>
            </div>
          ))}
        </div>

        {/* ── 4. BOARD OF DIRECTORS & EXECUTIVE LEADERSHIP ── */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c9952a]/15 text-[#775a1a] text-xs font-bold mb-3 shadow-sm">
              <span className="material-symbols-outlined text-[16px] text-[#c9952a]">military_tech</span>
              <span>{t("about.leadershipBadge", "قيادة استراتيجية ورؤية حكيمة")}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#000e1f] mb-3">
              {t("about.leadershipTitle", "مجلس الإدارة والقيادة التنفيذية")}
            </h2>
            <p className="text-neutral-600 text-sm sm:text-base leading-relaxed">
              {t("about.leadershipSubtitle", "خبرات استثمارية وقيادية ملهمة تقود مجموعة الفراعنة نحو آفاق رائدة من التميز والابتكار المعماري.")}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-6 lg:gap-8 max-w-7xl mx-auto items-stretch">
            {leaders.map((leader, idx) => (
              <div
                key={idx}
                role="button"
                tabIndex={0}
                onClick={() => setActiveLeader(leader)}
                onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setActiveLeader(leader)}
                className={`bg-white rounded-2xl sm:rounded-3xl border border-neutral-200/90 shadow-sm hover:shadow-2xl hover:border-[#c9952a]/60 hover:-translate-y-1.5 active:scale-[0.99] transition-all duration-300 overflow-hidden flex flex-col group cursor-pointer text-start ${
                  idx === 2 ? "col-span-2 max-w-[290px] sm:max-w-sm lg:max-w-none mx-auto w-full lg:col-span-1" : "w-full"
                }`}
              >
                {/* Executive Portrait Frame - Clean & Unobstructed */}
                <div className="relative h-56 xs:h-64 sm:h-72 lg:h-84 w-full bg-[#f8f9fc] overflow-hidden">
                  <img
                    src={leader.image}
                    alt={leader.name}
                    className={`w-full h-full object-cover ${leader.objectPosition} transition-transform duration-700 group-hover:scale-105`}
                  />

                  {/* Sleek hover expand indicator */}
                  <div className={`absolute top-2.5 ${isRTL ? "left-2.5" : "right-2.5"} z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}>
                    <span className="w-8 h-8 rounded-full bg-black/60 backdrop-blur-md text-[#f0d897] flex items-center justify-center shadow-lg border border-white/20">
                      <span className="material-symbols-outlined text-[16px]">open_in_full</span>
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-3.5 sm:p-5 lg:p-6 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <div className="mb-2">
                      <span className="inline-block text-[11px] sm:text-xs font-bold text-[#775a1a] bg-[#c9952a]/15 px-2.5 py-1 rounded-lg border border-[#c9952a]/30">
                        {leader.role}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg lg:text-xl font-black text-[#000e1f] mb-1">
                      {leader.name}
                    </h3>
                    
                    <p className="text-[11px] sm:text-xs font-semibold text-neutral-500 mb-2 sm:mb-2.5">
                      {leader.org}
                    </p>

                    <div className="w-10 h-0.5 rounded-full bg-gradient-to-r from-[#c9952a] to-transparent mb-2.5 sm:mb-3" />

                    <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed line-clamp-3 sm:line-clamp-4">
                      {leader.bio}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center justify-between text-[11px] sm:text-xs font-bold text-neutral-500">
                    <span className="flex items-center gap-1.5 text-[#000e1f]">
                      <span className="material-symbols-outlined text-[15px] sm:text-[17px] text-[#c9952a]">verified</span>
                      <span>{leader.orgTag}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#c9952a] font-bold group-hover:text-[#a0741c] transition-colors">
                      <span>{isRTL ? "عرض الملف" : "View Profile"}</span>
                      <span className={`material-symbols-outlined text-[15px] ${!isRTL ? "rotate-180" : ""}`}>arrow_left_alt</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── 5. CTA BANNER ── */}
        <div className="bg-[#000e1f] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden border border-[#c9952a]/40 shadow-2xl">
          <PharaohPatternBackground className="opacity-15" />
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#c9952a]/20 border border-[#c9952a]/40 text-[#f0d897] text-xs font-bold mb-3 shadow-sm">
                <span className="material-symbols-outlined text-[16px]">stars</span>
                <span>{isRTL ? "فرصتك الذهبية للاستثمار العقاري بأسوان الجديدة" : "Your Golden Real Estate Investment in New Aswan"}</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-black mb-3 text-[#f0d897] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] tracking-tight leading-tight">
                {isRTL ? "كن جزءاً من تاريخ المستقبل" : "Be Part of Tomorrow's History"}
              </h3>
              <p className="text-white/90 text-sm sm:text-base max-w-xl font-medium leading-relaxed">
                {isRTL
                  ? "استكشف مشاريعنا السكنية والتجارية الاستثنائية في قلب أسوان الجديدة وتواصل مع مستشارينا المعتمدين لبدء رحلتك الاستثمارية الناجحة اليوم."
                  : "Explore our prestigious residential and commercial developments in the heart of New Aswan and connect with certified advisors to launch your investment journey today."}
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/projects"
                className="h-13 px-7 rounded-2xl font-black text-xs sm:text-sm text-[#000e1f] flex items-center gap-2.5 shadow-xl transition-all pharaoh-gold-gradient hover:scale-105 active:scale-100"
              >
                <span>{t("home.exploreProjects", "استكشف المشاريع")}</span>
                <span className={`material-symbols-outlined text-[19px] ${!isRTL ? "rotate-180" : ""}`}>
                  arrow_left_alt
                </span>
              </Link>
              <Link
                to="/contact"
                className="h-13 px-7 rounded-2xl font-bold text-xs sm:text-sm text-white border border-white/30 hover:bg-white/10 flex items-center gap-2 transition-all"
              >
                <span>{t("nav.contact", "تواصل معنا")}</span>
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* ── 6. EXECUTIVE DETAIL MODAL / POPUP ── */}
      {activeLeader && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3.5 sm:p-6 overflow-y-auto animate-in fade-in duration-200"
          onClick={() => setActiveLeader(null)}
          dir={dir}
        >
          <div
            className="bg-[#000e1f] border-2 border-[#c9952a]/50 rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl relative my-auto animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setActiveLeader(null)}
              className={`absolute top-3.5 ${isRTL ? "left-3.5" : "right-3.5"} z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/70 hover:bg-black/90 border border-white/20 text-white flex items-center justify-center cursor-pointer transition-colors shadow-xl`}
              aria-label="Close"
            >
              <span className="material-symbols-outlined text-[20px] sm:text-[22px]">close</span>
            </button>

            {/* Full Image Frame */}
            <div className="relative h-64 sm:h-80 w-full bg-[#000e1f] overflow-hidden">
              <img
                src={activeLeader.image}
                alt={activeLeader.name}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000e1f] via-transparent to-transparent opacity-90" />
              
              <div className={`absolute bottom-3 ${isRTL ? "right-4" : "left-4"} z-10`}>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#000e1f]/85 border border-[#c9952a]/60 text-[#f0d897] text-xs font-bold backdrop-blur-md shadow-lg">
                  <span className={`w-2 h-2 rounded-full ${activeLeader.tagColor} animate-pulse`} />
                  <span>{activeLeader.tag}</span>
                </span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-5 sm:p-7 text-white text-start">
              <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
                <span className="text-xs font-bold text-[#c9952a] bg-[#c9952a]/15 px-3 py-1 rounded-lg border border-[#c9952a]/30">
                  {activeLeader.role}
                </span>
                <span className="text-xs font-semibold text-white/60">
                  {activeLeader.deptTag}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white mb-1.5">
                {activeLeader.name}
              </h3>

              <p className="text-xs sm:text-sm font-semibold text-[#f0d897] mb-3">
                {activeLeader.org}
              </p>

              <div className="w-14 h-0.5 rounded-full bg-gradient-to-r from-[#c9952a] to-transparent mb-4" />

              <p className="text-xs sm:text-sm text-white/85 leading-relaxed mb-6">
                {activeLeader.bio}
              </p>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-bold text-white/60">
                <span className="flex items-center gap-1.5 text-white/80">
                  <span className="material-symbols-outlined text-[16px] text-[#c9952a]">verified</span>
                  <span>{activeLeader.orgTag}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setActiveLeader(null)}
                  className="px-5 py-2 rounded-xl bg-[#c9952a] hover:bg-[#b58322] text-[#000e1f] font-black text-xs transition-colors cursor-pointer shadow-md"
                >
                  {isRTL ? "إغلاق" : "Close"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
