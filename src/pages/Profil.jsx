import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import { regions } from "../data/regions";
import { User, Phone, MapPin, Briefcase, Tag, Store, Edit2, Save, X, LogOut, Plus, Trash2, Star, Calendar } from "lucide-react";

const formatDate = (iso) => { try { return new Date(iso).toLocaleDateString("ru-RU", { day: "2-digit", month: "long", year: "numeric" }); } catch { return ""; } };

const Profil = () => {
  const { user, updateUser, logout, myPosts, deletePost } = useAuth();
  const { t } = useLang();
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(user || {});
  const [errors, setErrors] = useState({});

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 gap-4">
        <p className="text-gray-500 dark:text-gray-400">{t("profile_not_logged")}</p>
        <button onClick={() => navigate("/royxatdan")} className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition">{t("nav_register")}</button>
      </div>
    );
  }

  const displayName = user.userType === "doKon" ? user.shopName : user.fullName;
  const nameField = user.userType === "doKon" ? "shopName" : "fullName";

  const handleChange = (e) => { const { name, value } = e.target; setForm(p => ({ ...p, [name]: value })); if (errors[name]) setErrors(p => ({ ...p, [name]: undefined })); };

  const handleSave = () => {
    const e = {};
    if (!(form[nameField] || "").trim()) e[nameField] = t("reg_err_required");
    if (!(form.phone || "").trim()) e.phone = t("reg_err_required");
    if (Object.keys(e).length) { setErrors(e); return; }
    const initials = form.userType === "doKon" ? (form.shopName || "XX").slice(0, 2).toUpperCase() : ((form.fullName || "XX").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase());
    updateUser({ ...form, initials });
    setEditing(false);
    setErrors({});
  };

  const handleCancel = () => { setForm(user); setEditing(false); setErrors({}); };

  const ic = (hasErr) => "w-full px-3 py-2 rounded-xl border text-sm bg-white dark:bg-gray-900 text-gray-800 dark:text-white focus:outline-none focus:ring-2 transition " + (hasErr ? "border-red-400 focus:ring-red-400" : "border-gray-200 dark:border-gray-700 focus:ring-blue-500");

  const InfoRow = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3 py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
      <Icon className="w-4 h-4 text-gray-400 mt-0.5 shrink-0" />
      <div><div className="text-xs text-gray-400 mb-0.5">{label}</div><div className="text-gray-800 dark:text-white font-medium text-sm">{value || "—"}</div></div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-16">
      <div className="container-custom max-w-4xl">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white">{t("profile_title")}</h1>
          <button onClick={() => { logout(); navigate("/"); }} className="flex items-center gap-2 text-red-500 hover:text-red-600 font-medium text-sm transition"><LogOut className="w-4 h-4" />{t("logout")}</button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="flex flex-col gap-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 text-center">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-2xl font-bold mx-auto mb-3 shadow-md">{user.initials}</div>
              <div className="font-bold text-gray-900 dark:text-white text-lg">{displayName}</div>
              <div className="text-xs text-gray-400 mt-1">{user.region}</div>
              <div className="mt-4 flex flex-col gap-2">
                <button onClick={() => { setForm(user); setEditing(true); }} className="flex-1 flex items-center justify-center gap-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl py-2 text-sm font-medium hover:bg-blue-100 transition"><Edit2 className="w-3.5 h-3.5" />{t("profile_edit")}</button>
                <button onClick={() => navigate("/post-qoshish")} className="w-full flex items-center justify-center gap-2 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-xl py-2.5 text-sm font-semibold hover:bg-green-100 transition"><Plus className="w-3.5 h-3.5" />{t("post_add")}</button>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center"><div className="text-2xl font-bold text-gray-900 dark:text-white">{myPosts.length}</div><div className="text-xs text-gray-400 mt-0.5">{t("profile_posts")}</div></div>
                <div className="text-center"><div className="text-2xl font-bold text-gray-900 dark:text-white flex items-center justify-center gap-1"><Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />5.0</div><div className="text-xs text-gray-400 mt-0.5">{t("profile_rating")}</div></div>
              </div>
              {user.registeredAt && (<div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 flex items-center gap-2 text-xs text-gray-400"><Calendar className="w-3.5 h-3.5" />{t("profile_since")}: {formatDate(user.registeredAt)}</div>)}
            </div>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-900 dark:text-white">{t("profile_info")}</h2>
                {editing && (<div className="flex gap-2"><button onClick={handleCancel} className="flex items-center gap-1 text-gray-500 text-sm transition"><X className="w-4 h-4" />{t("cancel")}</button><button onClick={handleSave} className="flex items-center gap-1 bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition"><Save className="w-4 h-4" />{t("save")}</button></div>)}
              </div>
              {editing ? (
                <div className="space-y-3">
                  <div><label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">{user.userType === "doKon" ? t("reg_shopname") : t("reg_fullname")}</label><input name={nameField} value={form[nameField] || ""} onChange={handleChange} className={ic(errors[nameField])} />{errors[nameField] && <p className="text-red-500 text-xs mt-1">{errors[nameField]}</p>}</div>
                  <div><label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">{t("reg_phone")}</label><input name="phone" value={form.phone || ""} onChange={handleChange} className={ic(errors.phone)} />{errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}</div>
                  <div><label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">{t("reg_region")}</label><select name="region" value={form.region || regions[0]} onChange={handleChange} className={ic(false) + " appearance-none"}>{regions.map(r => <option key={r} value={r}>{r}</option>)}</select></div>
                  {user.userType !== "doKon" && (<div><label className="block text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">{t("reg_specialty")}</label><input name="specialty" value={form.specialty || ""} onChange={handleChange} className={ic(false)} /></div>)}
                </div>
              ) : (
                <div>
                  <InfoRow icon={user.userType === "doKon" ? Store : User} label={user.userType === "doKon" ? t("reg_shopname") : t("reg_fullname")} value={displayName} />
                  <InfoRow icon={Phone} label={t("reg_phone")} value={user.phone} />
                  <InfoRow icon={MapPin} label={t("reg_region")} value={user.region} />
                  {user.userType !== "doKon" && <InfoRow icon={Tag} label={t("reg_specialty")} value={user.specialty} />}
                  {user.price && <InfoRow icon={Briefcase} label={t("reg_price")} value={user.price + " UZS"} />}
                </div>
              )}
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-gray-900 dark:text-white">{t("profile_my_posts")}</h2>
                <button onClick={() => navigate("/post-qoshish")} className="flex items-center gap-1.5 bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition"><Plus className="w-4 h-4" />{t("post_add")}</button>
              </div>
              {myPosts.length === 0 ? (
                <div className="text-center py-10 text-gray-400 dark:text-gray-500 text-sm">{t("profile_no_posts")}</div>
              ) : (
                <div className="space-y-3">{myPosts.map(post => (<div key={post.id} className="flex items-start justify-between gap-3 p-4 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-700"><div className="min-w-0"><div className="font-semibold text-gray-800 dark:text-white text-sm truncate">{post.specialty || post.category || "—"}</div><div className="text-xs text-gray-400 mt-0.5">{post.location}{post.createdAt ? " · " + formatDate(post.createdAt) : ""}</div></div><button onClick={() => deletePost(post.id)} className="shrink-0 p-2 text-red-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition"><Trash2 className="w-4 h-4" /></button></div>))}</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profil;

