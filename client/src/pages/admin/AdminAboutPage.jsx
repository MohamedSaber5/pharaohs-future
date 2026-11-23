import { useState, useEffect, useRef } from "react";
import adminService from "@services/admin.service.js";
import apiClient from "@services/apiClient.js";
import { useLanguage } from "@context/LanguageContext.jsx";
import toast from "react-hot-toast";

const defaultLeader = {
  name: "", nameEn: "", role: "", roleEn: "", org: "", orgEn: "",
  sectionTitle: "", sectionTitleEn: "", quote: "", quoteEn: "", bio: "", bioEn: "",
  imageUrl: "", order: 0, tagColor: "#c9952a",
};

const defaultMember = {
  name: "", nameEn: "", role: "", roleEn: "", department: "", departmentEn: "",
  imageUrl: "", order: 0,
};

export default function AdminAboutPage() {
  const { isRTL, dir } = useLanguage();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [leaders, setLeaders] = useState([]);
  const [teamMembers, setTeamMembers] = useState([]);
  const [activeTab, setActiveTab] = useState("leaders"); // "leaders" | "team"
  const [uploadingIdx, setUploadingIdx] = useState(null);
  const fileInputRef = useRef(null);
  const [pendingUpload, setPendingUpload] = useState(null); // { type: "leader"|"member", idx: number }

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await adminService.getSettings();
      const data = res?.data ?? res ?? {};
      const rawLeaders = data.leaders?.length ? data.leaders : [
        { ...defaultLeader, name: "م / أحمد الجهيني", nameEn: "Eng. Ahmed El-Gohaini", role: "المؤسس ورئيس مجلس الإدارة", roleEn: "Founder & Chairman", org: "مجموعة الفراعنة للاستثمار والتطوير العقاري", orgEn: "Pharaohs Group", sectionTitle: "رؤية الريادة وصناعة القيمة", sectionTitleEn: "Vision of Leadership & Value Creation", quote: "لا نسعى إلى أن نكون جزءاً من سوق العقارات، بل نسعى إلى أن نكون جزءاً من صناعة مستقبله", quoteEn: "We don't seek to be part of the real estate market; we seek to shape its future.", bio: "نؤمن بأن الاستثمار الحقيقي يبدأ برؤية تسبق الواقع، وقرار يصنع الفرص، وطموح لا تحده حدود. ومن هذا المنطلق، نعمل على ترسيخ مستقبل الفراعنة ككيان استثماري يمتلك القدرة على اقتناص الفرص الواعدة، وصناعة قيمة اقتصادية وعمرانية ممتدة.", bioEn: "We believe real investment begins with a vision that precedes reality. We work to establish Pharaohs Future as a leading investment entity.", imageUrl: "", order: 0, tagColor: "#c9952a" },
        { ...defaultLeader, name: "م / أحمد الزيني", nameEn: "Eng. Ahmed El-Zeiny", role: "رئيس مجلس الإدارة", roleEn: "Chairman of the Board", org: "مجموعة الفراعنة للاستثمار والتطوير العقاري", orgEn: "Pharaohs Group", sectionTitle: "رؤية التطوير والابتكار العمراني", sectionTitleEn: "Vision for Development & Urban Innovation", quote: "العقار ليس مجرد مساحة نبني عليها، بل قيمة نصنعها وحياة نساهم في تشكيلها", quoteEn: "Real estate is not just a space we build on, but a value we create and a life we help shape.", bio: "نرى أن التطوير العقاري الحقيقي يبدأ بفهم الإنسان واحتياجاته، وينتهي بتقديم مجتمعات عمرانية تضيف إلى حياته قيمة حقيقية. لذلك نضع الجودة والتخطيط والابتكار في صميم فلسفتنا.", bioEn: "We believe true real estate development starts with understanding people's needs and ends with delivering communities that add real value to their lives.", imageUrl: "", order: 1, tagColor: "#c9952a" },
        { ...defaultLeader, name: "م / محمد الحوت", nameEn: "Eng. Mohamed El-Hout", role: "الرئيس التنفيذي", roleEn: "Chief Executive Officer (CEO)", org: "شركة مستقبل الفراعنة للاستثمار والتطوير العقاري", orgEn: "Pharaohs Future", sectionTitle: "رؤية القيادة المؤسسية والإنجاز", sectionTitleEn: "Vision for Institutional Leadership & Achievement", quote: "النجاح ليس في امتلاك رؤية عظيمة، بل في امتلاك القدرة على تحويلها إلى واقع يتجاوز التوقعات", quoteEn: "Success is not in having a great vision, but in having the ability to transform it into a reality that exceeds expectations.", bio: "أؤمن بأن المؤسسات العظيمة لا تُبنى بالقرارات وحدها، بل تُبنى بالأنظمة القوية، والكوادر المؤهلة، والثقافة المؤسسية التي تجعل الإنجاز أسلوب عمل.", bioEn: "I believe great institutions are not built by decisions alone, but by strong systems, qualified human capital, and a culture that makes achievement a way of work.", imageUrl: "", order: 2, tagColor: "#059669" },
      ];
      const sortedLeaders = [...rawLeaders]
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((l, i) => ({ ...l, order: i }));
      setLeaders(sortedLeaders);

      const rawTeam = data.teamMembers ?? [];
      const sortedTeam = [...rawTeam]
        .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
        .map((m, i) => ({ ...m, order: i }));
      setTeamMembers(sortedTeam);
    } catch {
      toast.error("تعذر تحميل بيانات صفحة من نحن");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const leadersPayload = leaders.map((l, i) => ({ ...l, order: i }));
      const teamPayload = teamMembers.map((m, i) => ({ ...m, order: i }));
      await adminService.updateSettings({ leaders: leadersPayload, teamMembers: teamPayload });
      toast.success("تم حفظ التغييرات والترتيب بنجاح ✓");
    } catch {
      toast.error("حدث خطأ أثناء الحفظ");
    } finally {
      setSaving(false);
    }
  };

  const moveLeader = (idx, direction) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= leaders.length) return;
    setLeaders(prev => {
      const next = [...prev];
      const temp = next[idx];
      next[idx] = next[targetIdx];
      next[targetIdx] = temp;
      return next.map((item, i) => ({ ...item, order: i }));
    });
  };

  const moveMember = (idx, direction) => {
    const targetIdx = idx + direction;
    if (targetIdx < 0 || targetIdx >= teamMembers.length) return;
    setTeamMembers(prev => {
      const next = [...prev];
      const temp = next[idx];
      next[idx] = next[targetIdx];
      next[targetIdx] = temp;
      return next.map((item, i) => ({ ...item, order: i }));
    });
  };

  const handleImageUpload = async (file, type, idx) => {
    const formData = new FormData();
    formData.append("image", file);
    setUploadingIdx(`${type}-${idx}`);
    try {
      const res = await apiClient.post("/admin/about/upload-image", formData);
      const imageUrl = res?.data?.imageUrl ?? res?.imageUrl ?? "";
      if (type === "leader") {
        setLeaders(prev => prev.map((l, i) => i === idx ? { ...l, imageUrl } : l));
      } else {
        setTeamMembers(prev => prev.map((m, i) => i === idx ? { ...m, imageUrl } : m));
      }
      toast.success("تم رفع الصورة بنجاح");
    } catch {
      toast.error("فشل رفع الصورة");
    } finally {
      setUploadingIdx(null);
    }
  };

  const triggerUpload = (type, idx) => {
    setPendingUpload({ type, idx });
    fileInputRef.current?.click();
  };

  const addLeader = () => setLeaders(prev => [...prev, { ...defaultLeader, order: prev.length }]);
  const removeLeader = (idx) => setLeaders(prev => prev.filter((_, i) => i !== idx).map((l, i) => ({ ...l, order: i })));
  const updateLeader = (idx, field, value) => setLeaders(prev => prev.map((l, i) => i === idx ? { ...l, [field]: value } : l));

  const addMember = () => setTeamMembers(prev => [...prev, { ...defaultMember, order: prev.length }]);
  const removeMember = (idx) => setTeamMembers(prev => prev.filter((_, i) => i !== idx).map((m, i) => ({ ...m, order: i })));
  const updateMember = (idx, field, value) => setTeamMembers(prev => prev.map((m, i) => i === idx ? { ...m, [field]: value } : m));

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-2 border-[#c9952a] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  const FieldInput = ({ label, value, onChange, multiline = false, placeholder = "" }) => (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-bold text-neutral-500">{label}</label>
      {multiline ? (
        <textarea
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-sm bg-white focus:outline-none focus:border-[#c9952a] focus:ring-1 focus:ring-[#c9952a]/30 resize-none"
          dir="auto"
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-3 py-2 rounded-xl border border-neutral-200 text-sm bg-white focus:outline-none focus:border-[#c9952a] focus:ring-1 focus:ring-[#c9952a]/30"
          dir="auto"
        />
      )}
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8" dir={dir}>
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={e => {
          const file = e.target.files?.[0];
          if (file && pendingUpload) {
            handleImageUpload(file, pendingUpload.type, pendingUpload.idx);
          }
          e.target.value = "";
        }}
      />

      {/* Page Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-black text-[#000e1f]">إدارة صفحة «من نحن»</h1>
          <p className="text-sm text-neutral-500 mt-1">تعديل القيادة وأعضاء الفريق وعرضهم في الموقع</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex items-center gap-2 px-6 py-2.5 rounded-2xl bg-[#c9952a] text-[#000e1f] font-black text-sm hover:bg-[#b58322] transition-colors disabled:opacity-60 cursor-pointer shadow-lg"
        >
          {saving ? (
            <span className="w-4 h-4 border-2 border-[#000e1f] border-t-transparent rounded-full animate-spin" />
          ) : (
            <span className="material-symbols-outlined text-[18px]">save</span>
          )}
          <span>{saving ? "جاري الحفظ..." : "حفظ التغييرات"}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 p-1 bg-neutral-100 rounded-2xl w-fit">
        {[
          { key: "leaders", label: "القيادة التنفيذية", icon: "military_tech" },
          { key: "team", label: "فريق العمل", icon: "groups" },
        ].map(tab => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
              activeTab === tab.key
                ? "bg-white shadow-sm text-[#000e1f]"
                : "text-neutral-500 hover:text-neutral-700"
            }`}
          >
            <span className="material-symbols-outlined text-[18px] text-[#c9952a]">{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* LEADERS TAB */}
      {activeTab === "leaders" && (
        <div className="space-y-6">
          {leaders.map((leader, idx) => (
            <div key={idx} className="bg-white rounded-3xl border border-neutral-200 shadow-sm overflow-hidden transition-all">
              {/* Card Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-[#000e1f] to-[#001a35] text-white">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#c9952a] flex items-center justify-center font-black text-[#000e1f] shadow-md text-sm">
                    {idx + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-bold text-base">{leader.name || `قائد ${idx + 1}`}</span>
                      {leader.role && (
                        <span className="text-[#f0d897] text-xs px-2.5 py-0.5 rounded-full bg-[#c9952a]/20 border border-[#c9952a]/30 font-medium">
                          {leader.role}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-[#f0d897]/80">الترتيب في العرض بالموقع: #{idx + 1}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {/* Reorder Buttons */}
                  <div className="flex items-center bg-white/10 rounded-xl p-1 gap-1 border border-white/10">
                    <button
                      type="button"
                      onClick={() => moveLeader(idx, -1)}
                      disabled={idx === 0}
                      title="تحريك لأعلى (تقديم الترتيب)"
                      className="p-1.5 rounded-lg text-white hover:bg-[#c9952a] hover:text-[#000e1f] disabled:opacity-20 disabled:hover:bg-transparent disabled:hover:text-white transition-all cursor-pointer disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      <span className="material-symbols-outlined text-[20px]">arrow_upward</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => moveLeader(idx, 1)}
                      disabled={idx === leaders.length - 1}
                      title="تحريك لأسفل (تأخير الترتيب)"
                      className="p-1.5 rounded-lg text-white hover:bg-[#c9952a] hover:text-[#000e1f] disabled:opacity-20 disabled:hover:bg-transparent disabled:hover:text-white transition-all cursor-pointer disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      <span className="material-symbols-outlined text-[20px]">arrow_downward</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeLeader(idx)}
                    title="حذف القائد"
                    className="p-2 rounded-xl text-red-400 hover:bg-red-500/20 hover:text-red-300 transition-colors cursor-pointer flex items-center justify-center"
                  >
                    <span className="material-symbols-outlined text-[20px]">delete</span>
                  </button>
                </div>
              </div>

              <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Image Section */}
                <div className="flex flex-col items-center gap-3">
                  <div
                    className="w-32 h-40 rounded-2xl border-2 border-dashed border-neutral-300 overflow-hidden relative bg-neutral-50 cursor-pointer hover:border-[#c9952a] transition-colors group"
                    onClick={() => triggerUpload("leader", idx)}
                  >
                    {leader.imageUrl ? (
                      <img src={leader.imageUrl} alt={leader.name} className="w-full h-full object-cover object-top" />
                    ) : (
                      <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 text-neutral-400 group-hover:text-[#c9952a] transition-colors">
                        <span className="material-symbols-outlined text-[32px]">add_photo_alternate</span>
                        <span className="text-xs font-medium text-center px-2">رفع صورة</span>
                      </div>
                    )}
                    {uploadingIdx === `leader-${idx}` && (
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      </div>
                    )}
                  </div>
                  <button onClick={() => triggerUpload("leader", idx)} className="text-xs font-bold text-[#c9952a] hover:text-[#a0741c] transition-colors cursor-pointer">
                    {leader.imageUrl ? "تغيير الصورة" : "رفع صورة"}
                  </button>
                  {leader.imageUrl && (
                    <button onClick={() => updateLeader(idx, "imageUrl", "")} className="text-xs text-red-400 hover:text-red-600 transition-colors cursor-pointer">
                      حذف الصورة
                    </button>
                  )}
                </div>

                {/* Fields Section */}
                <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <FieldInput label="الاسم (عربي)" value={leader.name} onChange={v => updateLeader(idx, "name", v)} placeholder="م / أحمد..." />
                  <FieldInput label="الاسم (English)" value={leader.nameEn} onChange={v => updateLeader(idx, "nameEn", v)} placeholder="Eng. Ahmed..." />
                  <FieldInput label="المنصب (عربي)" value={leader.role} onChange={v => updateLeader(idx, "role", v)} placeholder="رئيس مجلس الإدارة..." />
                  <FieldInput label="المنصب (English)" value={leader.roleEn} onChange={v => updateLeader(idx, "roleEn", v)} placeholder="Chairman..." />
                  <FieldInput label="الجهة (عربي)" value={leader.org} onChange={v => updateLeader(idx, "org", v)} placeholder="مجموعة الفراعنة..." />
                  <FieldInput label="الجهة (English)" value={leader.orgEn} onChange={v => updateLeader(idx, "orgEn", v)} placeholder="Pharaohs Group..." />
                  <FieldInput label="عنوان القسم (عربي)" value={leader.sectionTitle} onChange={v => updateLeader(idx, "sectionTitle", v)} placeholder="رؤية الريادة..." />
                  <FieldInput label="عنوان القسم (English)" value={leader.sectionTitleEn} onChange={v => updateLeader(idx, "sectionTitleEn", v)} placeholder="Vision of Leadership..." />
                  <div className="sm:col-span-2">
                    <FieldInput label="الاقتباس (عربي)" value={leader.quote} onChange={v => updateLeader(idx, "quote", v)} multiline placeholder="«اكتب الاقتباس هنا...»" />
                  </div>
                  <div className="sm:col-span-2">
                    <FieldInput label="الاقتباس (English)" value={leader.quoteEn} onChange={v => updateLeader(idx, "quoteEn", v)} multiline placeholder="Write the quote here..." />
                  </div>
                  <div className="sm:col-span-2">
                    <FieldInput label="النبذة التعريفية (عربي)" value={leader.bio} onChange={v => updateLeader(idx, "bio", v)} multiline placeholder="نبذة تفصيلية عن القائد..." />
                  </div>
                  <div className="sm:col-span-2">
                    <FieldInput label="النبذة التعريفية (English)" value={leader.bioEn} onChange={v => updateLeader(idx, "bioEn", v)} multiline placeholder="Detailed bio about the leader..." />
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={addLeader}
            className="w-full py-4 rounded-3xl border-2 border-dashed border-[#c9952a]/50 text-[#c9952a] font-bold text-sm hover:bg-[#c9952a]/5 hover:border-[#c9952a] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-sm"
          >
            <span className="material-symbols-outlined text-[20px]">person_add</span>
            <span>إضافة عضو مجلس إدارة / قائد جديد</span>
          </button>
        </div>
      )}

      {/* TEAM TAB */}
      {activeTab === "team" && (
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
            {teamMembers.map((member, idx) => (
              <div key={idx} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-4 relative flex flex-col justify-between">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-neutral-100">
                  <div className="flex items-center gap-1.5">
                    <span className="w-6 h-6 rounded-full bg-[#c9952a] text-[#000e1f] font-bold text-xs flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="text-xs text-neutral-400">#{idx + 1}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveMember(idx, -1)}
                      disabled={idx === 0}
                      title="تحريك لأعلى"
                      className="p-1 rounded text-neutral-500 hover:text-[#000e1f] hover:bg-neutral-100 disabled:opacity-20 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      <span className="material-symbols-outlined text-[18px]">arrow_upward</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => moveMember(idx, 1)}
                      disabled={idx === teamMembers.length - 1}
                      title="تحريك لأسفل"
                      className="p-1 rounded text-neutral-500 hover:text-[#000e1f] hover:bg-neutral-100 disabled:opacity-20 cursor-pointer disabled:cursor-not-allowed flex items-center justify-center"
                    >
                      <span className="material-symbols-outlined text-[18px]">arrow_downward</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeMember(idx)}
                      title="حذف"
                      className="p-1 rounded text-red-400 hover:bg-red-50 transition-colors cursor-pointer flex items-center justify-center"
                    >
                      <span className="material-symbols-outlined text-[18px]">close</span>
                    </button>
                  </div>
                </div>

                {/* Image */}
                <div
                  className="w-20 h-20 rounded-full border-2 border-dashed border-neutral-300 overflow-hidden mx-auto mb-3 cursor-pointer hover:border-[#c9952a] transition-colors relative group bg-neutral-50"
                  onClick={() => triggerUpload("member", idx)}
                >
                  {member.imageUrl ? (
                    <img src={member.imageUrl} alt={member.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-neutral-400 group-hover:text-[#c9952a] transition-colors">
                      <span className="material-symbols-outlined text-[24px]">add_photo_alternate</span>
                    </div>
                  )}
                  {uploadingIdx === `member-${idx}` && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-full">
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <input type="text" value={member.name} onChange={e => updateMember(idx, "name", e.target.value)} placeholder="الاسم بالعربية" className="w-full px-3 py-1.5 rounded-lg border border-neutral-200 text-sm text-center focus:outline-none focus:border-[#c9952a]" dir="auto" />
                  <input type="text" value={member.nameEn} onChange={e => updateMember(idx, "nameEn", e.target.value)} placeholder="Name in English" className="w-full px-3 py-1.5 rounded-lg border border-neutral-200 text-sm text-center focus:outline-none focus:border-[#c9952a]" dir="auto" />
                  <input type="text" value={member.role} onChange={e => updateMember(idx, "role", e.target.value)} placeholder="المسمى الوظيفي" className="w-full px-3 py-1.5 rounded-lg border border-neutral-200 text-xs text-center text-neutral-600 focus:outline-none focus:border-[#c9952a]" dir="auto" />
                  <input type="text" value={member.department} onChange={e => updateMember(idx, "department", e.target.value)} placeholder="القسم" className="w-full px-3 py-1.5 rounded-lg border border-neutral-200 text-xs text-center text-neutral-500 focus:outline-none focus:border-[#c9952a]" dir="auto" />
                </div>
              </div>
            ))}

            <button
              onClick={addMember}
              className="border-2 border-dashed border-[#c9952a]/40 rounded-2xl p-6 flex flex-col items-center justify-center gap-2 text-[#c9952a] hover:bg-[#c9952a]/5 hover:border-[#c9952a] transition-all cursor-pointer min-h-[200px]"
            >
              <span className="material-symbols-outlined text-[36px]">person_add</span>
              <span className="text-sm font-bold">إضافة عضو</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
