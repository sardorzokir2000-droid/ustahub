import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLang } from "../context/LangContext";
import { regions } from "../data/regions";
import { Tag, MapPin, FileText, Plus, ArrowLeft, CheckCircle } from "lucide-react";

// placeholder per userType
const specialtyPh = {
  mebelUstasi:    "reg_ph_specialty_mebel",
  qurilishUstasi: "reg_ph_specialty_qurilish",
  elektrik:       "reg_ph_specialty_elektrik",
  santehnik:      "reg_ph_specialty_santehnik",
  doKon:          "reg_ph_category",
};

const descPh = {
  mebelUstasi:    "reg_ph_desc_master",
  qurilishUstasi: "reg_ph_desc_master",
  elektrik:       "reg_ph_desc_master",
  santehnik:      "reg_ph_desc_master",
  doKon:          "reg_ph_desc",
};

const PostQoshish = () => {
  const { user, addPost } = useAuth();
  const { t } = useLang();
  const navigate = useNavigate();

  const [form, setForm] = useState({ specialty: "", region: regions[0], description: "", price: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-950 gap-4">
        <p className="text-gray-500 dark:text-gray-400">{t("profile_not_logged")}</p>
        <button onClick={() => navigate("/royxatdan")}
          className="bg-blue-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-blue-700 transition">
          {t("nav_register")}
        </button>
      </div>
    );
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "price" && value && !/^[\d\s]*$/.test(value)) return;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = {};
    if (!form.specialty.trim()) errs.specialty = t("reg_err_required");
    if (Object.keys(errs).length) { setErrors(errs); return; }
    addPost({ ...form, category: user.userType });
    setDone(true);
    setTimeout(() => navigate("/profil"), 2000);
  };

  const ic = (hasErr) =>
    "w-full pl-10 pr-4 py-3 rounded-xl border text-gray-800 dark:text-white bg-white dark:bg-gray-900 focus:outline-none focus:ring-2 transition placeholder:text-gray-400 dark:placeholder:text-gray-600 " +
    (hasErr ? "border-red-400 focus:ring-red-400" : "border-gray-200 dark:border-gray-700 focus:ring-blue-500");

  const phKey  = specialtyPh[user.userType] || "reg_ph_specialty_mebel";
  const descKey = descPh[user.userType] || "reg_ph_desc_master";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-16">
      <div className="container-custom max-w-xl">
        <button onClick={() => navigate("/profil")}
          className="flex items-center gap-2 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 text-sm font-medium mb-6 transition">
          <ArrowLeft className="w-4 h-4" />{t("profile_title")}
        </button>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
            <Plus className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900 dark:text-white">{t("post_add")}</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">{user.userType === "doKon" ? user.shopName : user.fullName}</p>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
          {done ? (
            <div className="flex flex-col items-center py-12 gap-4 text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                <CheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <div>
                <p className="font-bold text-gray-900 dark:text-white text-lg">{t("post_added_title")}</p>
                <p className="text-sm text-gray-400 mt-1">{t("post_added_sub")}</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  {t("reg_specialty")} <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input name="specialty" value={form.specialty} onChange={handleChange}
                    placeholder={t(phKey)} className={ic(errors.specialty)} />
                </div>
                {errors.specialty && <p className="text-red-500 text-xs mt-1">{errors.specialty}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">{t("reg_region")}</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <select name="region" value={form.region} onChange={handleChange}
                    className={ic(false) + " appearance-none"}>
                    {regions.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  {t("reg_price")} <span className="text-xs text-gray-400 font-normal">{t("reg_optional")}</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[9px] font-bold text-gray-400 leading-none select-none">UZS</span>
                  <input name="price" value={form.price} onChange={handleChange}
                    placeholder="500 000" inputMode="numeric" className={ic(false)} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                  {t("reg_desc")} <span className="text-xs text-gray-400 font-normal">{t("reg_optional")}</span>
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                  <textarea name="description" value={form.description} onChange={handleChange}
                    placeholder={t(descKey)} rows={3}
                    className={ic(false) + " resize-none"} />
                </div>
              </div>

              <button type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md flex items-center justify-center gap-2">
                <Plus className="w-5 h-5" />{t("post_add")}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostQoshish;
