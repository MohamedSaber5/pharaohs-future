import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@context/LanguageContext.jsx';
import logoSrc from '@assets/images/really-logo.png';
import ahmedElGohainiImg from '@assets/images/ahmed-elgohaini.jpeg';
import ahmedElZeinyImg   from '@assets/images/ahmed-elzeiny.jpeg';
import mohamedElHoutImg  from '@assets/images/mohamed-elhout.jpeg';
import { PyramidIcon, PharaohPatternBackground, ScarabIcon, LotusIcon, AnkhIcon } from '@components/ui/PharaohIcons.jsx';

/* ─────────────── Static fallback data ─────────────── */
const STATIC_LEADERS = [
  {
    name:    "م / أحمد الزيني",
    nameEn:  "Eng. Ahmed El-Zeiny",
    role:    "رئيس مجلس الإدارة",
    roleEn:  "Chairman of the Board",
    org:     "مجموعة الفراعنة للاستثمار والتطوير العقاري",
    orgEn:   "Pharaohs Group",
    sectionTitle: "رؤية التطوير والابتكار العمراني",
    sectionTitleEn: "Vision for Development & Urban Innovation",
    quote:   "العقار ليس مجرد مساحة نبني عليها، بل قيمة نصنعها وحياة نساهم في تشكيلها",
    quoteEn: "Real estate is not just a space we build on, but a value we create and a life we help shape.",
    bio:     "نرى أن التطوير العقاري الحقيقي يبدأ بفهم الإنسان واحتياجاته، وينتهي بتقديم مجتمعات عمرانية تضيف إلى حياته قيمة حقيقية. لذلك نضع الجودة والتخطيط والابتكار في صميم فلسفتنا، ونسعى إلى تطوير مشروعات تجمع بين الرؤية المعمارية المدروسة والجدوى الاستثمارية والاحتياجات الفعلية للسوق. هدفنا أن يحمل كل مشروع بصمة تميز، وأن تكون كل تجربة مع مستقبل الفراعنة انعكاساً لالتزامنا بالجودة والثقة والتميز.",
    bioEn:   "We believe true real estate development starts with understanding people's needs and ends with delivering communities that add real value. Quality, planning and innovation are at the core of our philosophy.",
    imageUrl: "",
    _staticImg: ahmedElZeinyImg,
    tagColor: "#c9952a",
    deptTag: "مجلس الإدارة",
    deptTagEn: "Board of Directors",
    order: 0,
  },
  {
    name:    "م / أحمد الجهيني",
    nameEn:  "Eng. Ahmed El-Gohaini",
    role:    "رئيس مجلس الإدارة",
    roleEn:  "Chairman of the Board",
    org:     "مجموعة الفراعنة للاستثمار والتطوير العقاري",
    orgEn:   "Pharaohs Group",
    sectionTitle: "رؤية الريادة وصناعة القيمة",
    sectionTitleEn: "Vision of Leadership & Value Creation",
    quote:   "لا نسعى إلى أن نكون جزءاً من سوق العقارات، بل نسعى إلى أن نكون جزءاً من صناعة مستقبله",
    quoteEn: "We don't seek to be part of the real estate market; we seek to shape its future.",
    bio:     "نؤمن بأن الاستثمار الحقيقي يبدأ برؤية تسبق الواقع، وقرار يصنع الفرص، وطموح لا تحده حدود. ومن هذا المنطلق، نعمل على ترسيخ مستقبل الفراعنة ككيان استثماري يمتلك القدرة على اقتناص الفرص الواعدة، وصناعة قيمة اقتصادية وعمرانية ممتدة، وبناء علامة تجارية راسخة تستند إلى الثقة والاستدامة والقدرة على المنافسة. طموحنا لا يتوقف عند تطوير المشروعات، بل يمتد إلى بناء إرث استثماري يعكس رؤيتنا للمستقبل.",
    bioEn:   "We believe real investment begins with a vision that precedes reality. We work to establish Pharaohs Group as a leading investment entity capable of seizing promising opportunities and creating lasting economic and urban value.",
    imageUrl: "",
    _staticImg: ahmedElGohainiImg,
    tagColor: "#c9952a",
    deptTag: "مجلس الإدارة",
    deptTagEn: "Board of Directors",
    order: 1,
  },
  {
    name:    "م / محمد الحوت",
    nameEn:  "Eng. Mohamed El-Hout",
    role:    "المدير التنفيذي | CEO",
    roleEn:  "Chief Executive Officer (CEO)",
    org:     "شركة مستقبل الفراعنة للاستثمار والتطوير العقاري",
    orgEn:   "Pharaohs Future Company",
    sectionTitle: "رؤية القيادة المؤسسية والإنجاز",
    sectionTitleEn: "Vision for Institutional Leadership & Achievement",
    quote:   "النجاح ليس في امتلاك رؤية عظيمة، بل في امتلاك القدرة على تحويلها إلى واقع يتجاوز التوقعات",
    quoteEn: "Success is not in having a great vision, but in having the ability to transform it into a reality that exceeds expectations.",
    bio:     "أؤمن بأن المؤسسات العظيمة لا تُبنى بالقرارات وحدها، بل تُبنى بالأنظمة القوية، والكوادر المؤهلة، والثقافة المؤسسية التي تجعل الإنجاز أسلوب عمل. وتتمثل رؤيتي في قيادة منظومة تشغيلية وإدارية متكاملة قادرة على ترجمة استراتيجية الشركة إلى نتائج واقعية ومستدامة، من خلال رفع كفاءة الأداء، وتعظيم الاستفادة من الموارد، وتطوير رأس المال البشري، وترسيخ معايير واضحة للمساءلة والتميز. هدفي بناء مؤسسة لا تعتمد على الأفراد بقدر اعتمادها على قوة نظامها، وقادرة على النمو والتوسع والمنافسة بثبات.",
    bioEn:   "I believe great institutions are not built by decisions alone, but by strong systems, qualified human capital, and a culture that makes achievement a way of work. My vision is leading an integrated operational system that translates company strategy into sustainable results.",
    imageUrl: "",
    _staticImg: mohamedElHoutImg,
    tagColor: "#059669",
    deptTag: "القيادة التنفيذية",
    deptTagEn: "Executive Leadership",
    order: 2,
  },
];

/* ─────────────── Main Component ─────────────── */
export default function AboutPage() {
  const { t, isRTL, dir } = useLanguage();
  const [leaders, setLeaders]       = useState(STATIC_LEADERS);
  const [teamMembers, setTeamMembers] = useState([]);
  const [activeLeader, setActiveLeader] = useState(null);

  // Team carousel drag state
  const carouselRef   = useRef(null);
  const isDragging    = useRef(false);
  const startX        = useRef(0);
  const scrollLeft    = useRef(0);

  /* ── Fetch dynamic data from API ── */
  useEffect(() => {
    fetch('/api/v1/settings')
      .then(r => r.ok ? r.json() : null)
      .then(res => {
        const data = res?.data ?? res ?? {};
        if (data.leaders?.length) {
          setLeaders(
            [...data.leaders].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
              .map(l => ({ ...l, _staticImg: null }))
          );
        }
        if (data.teamMembers?.length) {
          setTeamMembers(
            [...data.teamMembers].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          );
        }
      })
      .catch(() => {/* keep static defaults */});
  }, []);

  /* ── Keyboard / body scroll lock ── */
  useEffect(() => {
    const handleKeyDown = (e) => { if (e.key === 'Escape') setActiveLeader(null); };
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

  /* ── Carousel drag handlers ── */
  const onMouseDown = useCallback((e) => {
    if (!carouselRef.current) return;
    isDragging.current = true;
    startX.current     = e.pageX - carouselRef.current.offsetLeft;
    scrollLeft.current = carouselRef.current.scrollLeft;
    carouselRef.current.style.cursor = 'grabbing';
  }, []);
  const onMouseLeave = useCallback(() => {
    isDragging.current = false;
    if (carouselRef.current) carouselRef.current.style.cursor = 'grab';
  }, []);
  const onMouseUp = useCallback(() => {
    isDragging.current = false;
    if (carouselRef.current) carouselRef.current.style.cursor = 'grab';
  }, []);
  const onMouseMove = useCallback((e) => {
    if (!isDragging.current || !carouselRef.current) return;
    e.preventDefault();
    const x    = e.pageX - carouselRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    carouselRef.current.scrollLeft = scrollLeft.current - walk;
  }, []);
  const scrollCarousel = (dir) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  /* ── Pillars ── */
  const pillars = [
    { icon: <ScarabIcon className="w-6 h-6 text-[#c9952a]" />, title: t("about.pillar1Title","الأصالة والإبداع المعماري"), desc: t("about.pillar1Desc","تصاميم تستمد هيبتها من الهوية الفرعونية الممزوجة بأحدث أساليب العمارة الحديثة العالمية.") },
    { icon: <AnkhIcon   className="w-6 h-6 text-[#c9952a]" />, title: t("about.pillar2Title","الجودة الفائقة والاستدامة"),  desc: t("about.pillar2Desc","بيئات سكنية صحية وخضراء تعتمد على الطاقة النظيفة وتكنولوجيا المدن الذكية الموفرة.") },
    { icon: <PyramidIcon className="w-6 h-6 text-[#c9952a]" />, title: t("about.pillar3Title","الالتزام الصارم بالمواعيد"), desc: t("about.pillar3Desc","احترام عقود التسليم والالتزام الدقيق بجدول التنفيذ والتراخيص المعتمدة بالشهر العقاري.") },
    { icon: <LotusIcon  className="w-6 h-6 text-[#c9952a]" />, title: t("about.pillar4Title","أعلى عائد استثماري"),        desc: t("about.pillar4Desc","اختيار مواقع استراتيجية بأسوان الجديدة تضمن نمواً متصاعداً ومستداماً لقيمة العقار.") },
  ];

  const getImg = (l) => l.imageUrl
    ? (l.imageUrl.startsWith('http') ? l.imageUrl : `/uploads/about/${l.imageUrl.split('/').pop()}`)
    : (l._staticImg || logoSrc);

  return (
    <div className="flex flex-col w-full bg-[#f8f9fc] text-neutral-900 pb-20 lg:pb-0" dir={dir}>

      {/* ════════════ 1. CINEMATIC HERO ════════════ */}
      <div className="relative w-full bg-[#000e1f] overflow-hidden min-h-[55vh] flex items-center">
        <PharaohPatternBackground className="opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#c9952a]/10 via-transparent to-[#000e1f]" />
        <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-[#c9952a]/8 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 rounded-full bg-[#775a1a]/12 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-20 w-full">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6 bg-white/8 backdrop-blur-md border border-[#c9952a]/40 shadow-sm">
              <PyramidIcon className="w-4 h-4 text-[#f0d897]" />
              <span className="text-xs font-bold text-[#f0d897] tracking-wider">
                {t("about.badge","صرح الفراعنة للتطوير والاستثمار العقاري")}
              </span>
            </div>

            <h1 className="text-white font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-5">
              {t("about.heroTitle","عراقة التاريخ تُعانق هندسة المستقبل")}
            </h1>
            <p className="text-white/75 text-base sm:text-lg max-w-2xl leading-relaxed mb-8">
              {t("about.heroSubtitle","نستلهم من عبقرية الأجداد الفراعنة في البناء والخلود، لنشيد مجتمعات سكنية واستثمارية حديثة ترتقي بحياة الأجيال القادمة.")}
            </p>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6">
              {[
                { value:"٣+",  label: isRTL ? "مشاريع رائدة" : "Leading Projects" },
                { value:"٥٠٠+", label: isRTL ? "وحدة عقارية" : "Real Estate Units" },
                { value:"١٠٠٪", label: isRTL ? "التزام بالمواعيد" : "On-Time Delivery" },
              ].map(s => (
                <div key={s.label} className="flex flex-col">
                  <span className="text-3xl sm:text-4xl font-black text-[#f0d897]">{s.value}</span>
                  <span className="text-xs text-white/60 font-semibold mt-0.5">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Logo watermark */}
        <div className="absolute bottom-6 end-6 opacity-10 pointer-events-none hidden lg:block">
          <img src={logoSrc} alt="" className="h-24 w-auto object-contain" />
        </div>
      </div>

      {/* ════════════ 2. VISION & MISSION ════════════ */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {[
            { icon: <PyramidIcon className="w-7 h-7 text-[#f0d897]" />, title: t("about.visionTitle","رؤيتنا الاستراتيجية"), desc: t("about.visionDesc","أن نكون المطور العقاري الأكثر ثقة ومصداقية في مصر والشرق الأوسط، من خلال تشييد صروح معمارية تدمج بين الأصالة المصرية القديمة، وأحدث تكنولوجيا البناء المستدام والمدن الذكية.") },
            { icon: <LotusIcon  className="w-7 h-7 text-[#f0d897]" />, title: t("about.missionTitle","رسالتنا للمستثمرين"), desc: t("about.missionDesc","تمكين العملاء والمستثمرين من اقتناء وحدات تحقق أعلى عائد استثماري، مع توفير أسلوب حياة استثنائي يجمع بين الفخامة والأمان والدقة الصارمة في مواعيد التسليم.") },
          ].map(card => (
            <div key={card.title} className="group bg-white p-8 rounded-3xl border border-neutral-200/80 shadow-sm hover:shadow-2xl hover:border-[#c9952a]/30 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
              <div className="absolute top-0 start-0 w-1 h-full bg-gradient-to-b from-[#c9952a] to-[#775a1a] rounded-s-3xl" />
              <div className="w-14 h-14 rounded-2xl bg-[#000e1f] flex items-center justify-center mb-6 shadow-md group-hover:scale-105 transition-transform duration-300">
                {card.icon}
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-[#000e1f] mb-3">{card.title}</h2>
              <p className="text-neutral-600 leading-relaxed text-sm sm:text-base">{card.desc}</p>
            </div>
          ))}
        </div>

        {/* ════════════ 4. LEADERSHIP SECTION ════════════ */}
      </div>{/* close max-w-7xl padding wrapper */}

      {/* Full-bleed light section */}
      <div className="relative w-full overflow-hidden py-20" style={{ background: 'linear-gradient(180deg, #f0f4f8 0%, #e8edf5 100%)' }}>
        {/* Subtle pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #c9952a 1px, transparent 1px)', backgroundSize: '28px 28px' }} />
        {/* Top gold accent */}
        <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#c9952a] to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

          {/* Section header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#c9952a]/15 border border-[#c9952a]/30 text-[#775a1a] text-xs font-bold mb-5 shadow-sm">
              <span className="material-symbols-outlined text-[15px] text-[#c9952a]">military_tech</span>
              <span>{t("about.leadershipBadge","فريق القيادة")}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#000e1f] mb-4 leading-tight">
              {t("about.leadershipTitle","قيادتنا تصنع الفرق")}
            </h2>
            <p className="text-neutral-500 text-sm sm:text-base leading-relaxed">
              {t("about.leadershipSubtitle","فريق من الخبراء يقود رحلتنا نحو مستقبل أفضل في عالم العقارات")}
            </p>
            <div className="flex items-center justify-center gap-3 mt-5">
              <div className="h-px w-16 bg-gradient-to-l from-[#c9952a] to-transparent" />
              <span className="w-2 h-2 rounded-full bg-[#c9952a]" />
              <div className="h-px w-16 bg-gradient-to-r from-[#c9952a] to-transparent" />
            </div>
          </div>

          {/* Leader Cards — horizontal scroll on mobile, 3-col grid on desktop */}
          <div className="flex lg:grid lg:grid-cols-3 gap-5 lg:gap-8 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 snap-x snap-mandatory scroll-smooth lg:mx-0 lg:px-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
          >
            {leaders.map((leader, idx) => {
              const imgSrc = getImg(leader);
              return (
                <div
                  key={idx}
                  className="group relative bg-white flex flex-col cursor-pointer
                    flex-shrink-0 w-[72vw] sm:w-[42vw] lg:w-auto snap-start
                    transition-all duration-500 ease-out
                    rounded-[28px] overflow-hidden
                    shadow-[0_4px_24px_rgba(0,14,31,0.08)]
                    hover:shadow-[0_20px_60px_rgba(0,14,31,0.16),0_0_0_2px_rgba(201,149,42,0.5)]
                    hover:-translate-y-2"
                  onClick={() => setActiveLeader(leader)}
                >
                  {/* ── Top gold shimmer line (animated on hover) ── */}
                  <div className="absolute top-0 inset-x-0 h-[3px] z-20 overflow-hidden rounded-t-[28px]">
                    <div
                      className="h-full w-full bg-gradient-to-r from-transparent via-[#f0d897] to-transparent
                        translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#c9952a] via-[#f0d897] to-[#775a1a] opacity-60" />
                  </div>

                  {/* ── Portrait Photo ── */}
                  <div className="relative w-full overflow-hidden flex-shrink-0" style={{ height: 'clamp(200px, 55vw, 300px)' }}>
                    <img
                      src={imgSrc}
                      alt={isRTL ? leader.name : (leader.nameEn || leader.name)}
                      className="w-full h-full object-cover object-top
                        group-hover:scale-[1.06] transition-transform duration-700 ease-out"
                      onError={e => { e.target.src = logoSrc; }}
                    />

                    {/* Dark gradient bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />


                  </div>

                  {/* ── White Content Panel ── */}
                  <div className="flex-1 px-4 sm:px-6 pb-4 sm:pb-6 pt-3 sm:pt-4 flex flex-col gap-2 sm:gap-3 relative z-10 bg-white">

                    {/* Name — full break to avoid truncation */}
                    <h3
                      className="font-black text-[#000e1f] leading-snug"
                      style={{
                        fontSize: 'clamp(1.1rem, 4vw, 1.4rem)',
                        wordBreak: 'break-word',
                        overflowWrap: 'break-word',
                        hyphens: 'auto',
                      }}
                    >
                      {isRTL ? leader.name : (leader.nameEn || leader.name)}
                    </h3>

                    {/* Role pill */}
                    <div>
                      <span
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-white px-3 py-1"
                        style={{ backgroundColor: leader.tagColor, borderRadius: '20px' }}
                      >
                        <span className="material-symbols-outlined text-[12px]">verified</span>
                        {isRTL ? leader.role : (leader.roleEn || leader.role)}
                      </span>
                    </div>
                    {/* Gold animated divider */}
                    <div className="relative h-px overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-r from-[#c9952a]/30 to-transparent" />
                      <div
                        className="absolute inset-y-0 start-0 w-0 bg-gradient-to-r from-[#c9952a] to-[#f0d897]
                          group-hover:w-full transition-all duration-700 ease-out"
                      />
                    </div>

                    {/* Quote */}
                    <p className="text-xs sm:text-[13px] font-semibold text-[#000e1f]/65 italic leading-relaxed line-clamp-2">
                      «{isRTL ? leader.quote : (leader.quoteEn || leader.quote)}»
                    </p>

                    {/* Bio */}
                    <p className="text-xs text-neutral-500 leading-relaxed line-clamp-3 flex-1">
                      {isRTL ? leader.bio : (leader.bioEn || leader.bio)}
                    </p>

                    {/* CTA Button */}
                    <button
                      type="button"
                      onClick={e => { e.stopPropagation(); setActiveLeader(leader); }}
                      className="w-full inline-flex items-center justify-center gap-2 py-3 text-xs font-black
                        text-[#000e1f] pharaoh-gold-gradient cursor-pointer mt-1
                        hover:scale-[1.02] active:scale-95 transition-all duration-200 shadow-md"
                      style={{ borderRadius: '14px' }}
                    >
                      <span className={`material-symbols-outlined text-[16px] ${!isRTL ? 'rotate-180' : ''}`}>
                        arrow_left_alt
                      </span>
                      <span>{isRTL ? "عرض الملف الشخصي" : "View Profile"}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Re-open the padding wrapper for the rest */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full">

        {/* ════════════ 5. FOUR PILLARS — after leadership ════════════ */}
        <div className="py-16 border-b border-neutral-200/60 mb-0">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#c9952a]/15 text-[#775a1a] text-xs font-bold mb-3">
              <span className="w-2 h-2 rounded-full bg-[#c9952a]" />
              {t("about.pillarsBadge","قيم راسخة كالجرانيت")}
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-[#000e1f]">
              {t("about.pillarsTitle","المعايير الأربعة لمستقبل الفراعنة")}
            </h2>
          </div>

          {/* Desktop: 4-col grid | Mobile: horizontal scroll */}
          <div
            className="hidden lg:grid lg:grid-cols-4 gap-5"
          >
            {pillars.map((pillar, i) => (
              <div key={pillar.title} className="group bg-white p-6 rounded-3xl border border-neutral-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
                <div className="relative mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-[#000e1f] flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    {pillar.icon}
                  </div>
                  <span className="absolute -top-2 -end-2 w-6 h-6 rounded-full bg-[#c9952a]/15 border border-[#c9952a]/30 text-[#775a1a] text-[10px] font-black flex items-center justify-center">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#000e1f] mb-2">{pillar.title}</h3>
                <p className="text-xs text-neutral-500 leading-relaxed flex-1">{pillar.desc}</p>
                <div className="mt-4 pt-3 border-t border-neutral-100 flex items-center gap-1.5 text-xs font-bold text-[#c9952a]">
                  <span className="material-symbols-outlined text-[15px]">verified</span>
                  <span>{isRTL ? "معيار معتمد" : "Certified Standard"}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile: horizontal scroll */}
          <div
            className="flex lg:hidden gap-4 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth -mx-6 px-6"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', WebkitOverflowScrolling: 'touch' }}
          >
            {pillars.map((pillar, i) => (
              <div
                key={pillar.title}
                className="flex-shrink-0 w-[72vw] sm:w-[44vw] snap-start
                  group bg-white p-5 rounded-3xl border border-neutral-200/80 shadow-sm flex flex-col"
              >
                <div className="relative mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#000e1f] flex items-center justify-center">
                    {pillar.icon}
                  </div>
                  <span className="absolute -top-2 -end-2 w-5 h-5 rounded-full bg-[#c9952a]/15 border border-[#c9952a]/30 text-[#775a1a] text-[9px] font-black flex items-center justify-center">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#000e1f] mb-1.5">{pillar.title}</h3>
                <p className="text-[11px] text-neutral-500 leading-relaxed flex-1">{pillar.desc}</p>
                <div className="mt-3 pt-2.5 border-t border-neutral-100 flex items-center gap-1 text-[11px] font-bold text-[#c9952a]">
                  <span className="material-symbols-outlined text-[13px]">verified</span>
                  <span>{isRTL ? "معيار معتمد" : "Certified Standard"}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ════════════ 6. CREATIVE TEAM CAROUSEL ════════════ */}
        {teamMembers.length > 0 && (
          <div className="mb-20">
            {/* Section Header */}
            <div className="relative bg-[#000e1f] rounded-3xl overflow-hidden mb-8 p-8 sm:p-10">
              <PharaohPatternBackground className="opacity-8" />
              <div className="absolute top-0 end-0 w-64 h-64 rounded-full bg-[#c9952a]/10 blur-3xl pointer-events-none" />
              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c9952a]/20 border border-[#c9952a]/30 text-[#f0d897] text-xs font-bold mb-3">
                    <span className="material-symbols-outlined text-[14px]">groups</span>
                    <span>{isRTL ? "الكادر المحترف" : "Professional Team"}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white">
                    {isRTL ? "فريق العمل" : "Meet Our Team"}
                  </h2>
                  <p className="text-white/60 text-sm mt-1">
                    {isRTL ? "كفاءات متخصصة تبني مستقبل الفراعنة" : "Specialized talents building Pharaohs Future"}
                  </p>
                </div>
                {/* Scroll controls */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => scrollCarousel(isRTL ? 1 : -1)}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#c9952a]/30 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollCarousel(isRTL ? -1 : 1)}
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#c9952a]/30 border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[20px]">chevron_left</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Draggable Carousel Track */}
            <div
              ref={carouselRef}
              className="flex gap-5 overflow-x-auto pb-4 select-none"
              style={{
                cursor: 'grab',
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                WebkitOverflowScrolling: 'touch',
              }}
              onMouseDown={onMouseDown}
              onMouseLeave={onMouseLeave}
              onMouseUp={onMouseUp}
              onMouseMove={onMouseMove}
            >
              {teamMembers.map((member, idx) => {
                const memberImg = member.imageUrl
                  ? (member.imageUrl.startsWith('http') ? member.imageUrl : `/uploads/about/${member.imageUrl.split('/').pop()}`)
                  : logoSrc;
                return (
                  <div
                    key={idx}
                    className="flex-shrink-0 w-56 sm:w-64 bg-white rounded-3xl border border-neutral-200/80 shadow-md hover:shadow-xl hover:border-[#c9952a]/40 hover:-translate-y-2 transition-all duration-300 overflow-hidden group"
                  >
                    {/* Top gold bar */}
                    <div className="h-1 bg-gradient-to-r from-[#c9952a] via-[#f0d897] to-[#775a1a]" />

                    {/* Photo with rounded oval style */}
                    <div className="relative pt-6 px-6 pb-0 flex flex-col items-center">
                      {/* Number badge */}
                      <div className="absolute top-4 end-4 w-7 h-7 rounded-full bg-[#c9952a]/15 border border-[#c9952a]/30 text-[#775a1a] text-[10px] font-black flex items-center justify-center">
                        {String(idx + 1).padStart(2, '0')}
                      </div>

                      {/* Oval photo frame */}
                      <div className="relative w-32 h-40 rounded-[60px] overflow-hidden border-4 border-[#c9952a]/30 shadow-lg group-hover:border-[#c9952a]/60 transition-colors duration-300 bg-[#f0ebe0]">
                        <img
                          src={memberImg}
                          alt={isRTL ? member.name : (member.nameEn || member.name)}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          onError={e => { e.target.src = logoSrc; }}
                        />
                      </div>

                      {/* Name speech-bubble style tag */}
                      <div className="relative -mt-3 z-10">
                        <div className="bg-[#c9952a] text-white text-xs font-black px-3 py-1 rounded-xl shadow-md relative">
                          {isRTL ? member.name : (member.nameEn || member.name)}
                          {/* little tail */}
                          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-1.5 bg-[#c9952a] clip-triangle" />
                        </div>
                      </div>
                    </div>

                    {/* Info */}
                    <div className="p-5 pt-4 text-center">
                      <p className="text-xs font-bold text-[#000e1f] mb-0.5">
                        {isRTL ? member.role : (member.roleEn || member.role)}
                      </p>
                      {member.department && (
                        <p className="text-[11px] text-neutral-500">
                          {isRTL ? member.department : (member.departmentEn || member.department)}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ════════════ 6. CTA BANNER ════════════ */}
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
                <span>{t("home.exploreProjects","استكشف المشاريع")}</span>
                <span className={`material-symbols-outlined text-[19px] ${!isRTL ? 'rotate-180' : ''}`}>arrow_left_alt</span>
              </Link>
              <Link
                to="/contact"
                className="h-13 px-7 rounded-2xl font-bold text-xs sm:text-sm text-white border border-white/30 hover:bg-white/10 flex items-center gap-2 transition-all"
              >
                <span>{t("nav.contact","تواصل معنا")}</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ════════════ 7. LEADER DETAIL MODAL ════════════ */}
      {activeLeader && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3.5 sm:p-6 overflow-y-auto"
          onClick={() => setActiveLeader(null)}
          dir={dir}
        >
          <div
            className="bg-[#000e1f] border-2 border-[#c9952a]/50 rounded-3xl overflow-hidden max-w-lg w-full shadow-2xl relative my-auto"
            onClick={e => e.stopPropagation()}
          >
            {/* Close */}
            <button
              type="button"
              onClick={() => setActiveLeader(null)}
              className={`absolute top-3.5 ${isRTL ? 'left-3.5' : 'right-3.5'} z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/70 hover:bg-black/90 border border-white/20 text-white flex items-center justify-center cursor-pointer transition-colors shadow-xl`}
              aria-label="Close"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>

            {/* Photo */}
            <div className="relative h-72 sm:h-88 w-full bg-[#000e1f] overflow-hidden">
              <img
                src={getImg(activeLeader)}
                alt={isRTL ? activeLeader.name : (activeLeader.nameEn || activeLeader.name)}
                className="w-full h-full object-cover object-top"
                onError={e => { e.target.src = logoSrc; }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#000e1f] via-[#000e1f]/20 to-transparent" />
              <div className={`absolute bottom-4 ${isRTL ? 'right-4' : 'left-4'} z-10`}>
                <span
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-white text-xs font-bold backdrop-blur-sm border border-white/20 shadow-lg"
                  style={{ backgroundColor: `${activeLeader.tagColor}dd` }}
                >
                  <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  <span>{isRTL ? activeLeader.role : (activeLeader.roleEn || activeLeader.role)}</span>
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-5 sm:p-7 text-white text-start">
              {/* Section label */}
              {(activeLeader.sectionTitle || activeLeader.sectionTitleEn) && (
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#c9952a]/15 border border-[#c9952a]/30 text-[#f0d897] text-[11px] font-bold mb-3">
                  <span className="material-symbols-outlined text-[13px]">auto_awesome</span>
                  <span>{isRTL ? activeLeader.sectionTitle : (activeLeader.sectionTitleEn || activeLeader.sectionTitle)}</span>
                </div>
              )}

              <h3 className="text-2xl sm:text-3xl font-black text-white mb-1">
                {isRTL ? activeLeader.name : (activeLeader.nameEn || activeLeader.name)}
              </h3>

              <div className="w-14 h-0.5 rounded-full bg-gradient-to-r from-[#c9952a] to-transparent mb-4" />

              {/* Quote */}
              {(activeLeader.quote || activeLeader.quoteEn) && (
                <blockquote className="relative mb-4 ps-4 border-s-4 border-[#c9952a]/60">
                  <p className="text-sm font-semibold text-[#f0d897]/90 italic leading-relaxed">
                    «{isRTL ? activeLeader.quote : (activeLeader.quoteEn || activeLeader.quote)}»
                  </p>
                </blockquote>
              )}

              <p className="text-xs sm:text-sm text-white/80 leading-relaxed mb-5">
                {isRTL ? activeLeader.bio : (activeLeader.bioEn || activeLeader.bio)}
              </p>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between flex-wrap gap-3">
                <span className="flex items-center gap-1.5 text-white/70 text-xs font-bold">
                  <span className="material-symbols-outlined text-[16px] text-[#c9952a]">verified</span>
                  <span>{isRTL ? (activeLeader.deptTag || '') : (activeLeader.deptTagEn || activeLeader.deptTag || '')}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setActiveLeader(null)}
                  className="px-6 py-2 rounded-xl pharaoh-gold-gradient text-[#000e1f] font-black text-xs cursor-pointer shadow-md hover:scale-105 active:scale-95 transition-all"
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
