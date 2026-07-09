import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { regions } from '../data/regions';
import { User, Phone, MapPin, Hammer, Wrench, Store, Briefcase, Tag, FileText, Zap, Droplets } from 'lucide-react';
import { useLang } from '../context/LangContext';
import { useAuth } from '../context/AuthContext';

// allow letters, spaces, hyphens, apostrophes
const isValidName = (v) => /^[^0-9!@#$%^&*()_+=[\]{};:"\\|,.<>/?]*$/.test(v);
const nameRe  = { test: isValidName };
const phoneRe = /^\+998\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/;

const formatPrice = (val) => val.replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
const formatPhone = (val) => {
  const d = val.replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('998'))
    return `+${d.slice(0,3)} ${d.slice(3,5)} ${d.slice(5,8)} ${d.slice(8,10)} ${d.slice(10,12)}`;
  return val;
};

const emptyData = {
  fullName: "", shopName: "", phone: "", region: regions[0],
  specialty: "", price: "", experience: "", address: "", category: "", description: "",
};

const RegistrationForm = () => {
  const { t } = useLang();
  const { register } = useAuth();
  const navigate = useNavigate();
  const [userType, setUserType] = useState("mebelUstasi");
  const [formData, setFormData] = useState(emptyData);
  const [errors, setErrors]     = useState({});
  const [submitted, setSubmitted] = useState(false);

  const userTypes = [
    { id: "mebelUstasi",    labelKey: "reg_type_mebel",      icon: Hammer  },
    { id: "qurilishUstasi", labelKey: "reg_type_qurilish",   icon: Wrench  },
    { id: "elektrik",       labelKey: "reg_type_elektrik",   icon: Zap     },
    { id: "santehnik",      labelKey: "reg_type_santehnik",  icon: Droplets },
    { id: "doKon",          labelKey: "reg_type_shop",       icon: Store   },
  ];

  const fieldsByType = {
    mebelUstasi: [
      { name: "fullName",   labelKey: "reg_fullname",  phKey: "reg_ph_fullname",              type: "text",     Icon: User,      required: true,  isName: true },
      { name: "phone",      labelKey: "reg_phone",     phKey: "reg_ph_phone",                  type: "tel",      Icon: Phone,     required: true,  isPhone: true },
      { name: "region",     labelKey: "reg_region",    phKey: null,                            type: "select",   Icon: MapPin,    required: true },
      { name: "specialty",  labelKey: "reg_specialty", phKey: "reg_ph_specialty_mebel",        type: "text",     Icon: Tag,       required: true },
      { name: "price",      labelKey: "reg_price",     phKey: "reg_ph_price_mebel",            type: "text",     Icon: "uzs",     required: true,  isPrice: true },
      { name: "experience", labelKey: "reg_experience",phKey: "reg_ph_experience",             type: "text",     Icon: Briefcase, required: false, isYear: true },
    ],
    qurilishUstasi: [
      { name: "fullName",   labelKey: "reg_fullname",  phKey: "reg_ph_fullname",               type: "text",     Icon: User,      required: true,  isName: true },
      { name: "phone",      labelKey: "reg_phone",     phKey: "reg_ph_phone",                  type: "tel",      Icon: Phone,     required: true,  isPhone: true },
      { name: "region",     labelKey: "reg_region",    phKey: null,                            type: "select",   Icon: MapPin,    required: true },
      { name: "specialty",  labelKey: "reg_direction", phKey: "reg_ph_specialty_qurilish",     type: "text",     Icon: Tag,       required: true },
      { name: "price",      labelKey: "reg_price",     phKey: "reg_ph_price_qurilish",         type: "text",     Icon: "uzs",     required: true,  isPrice: true },
      { name: "experience", labelKey: "reg_experience",phKey: "reg_ph_experience",             type: "text",     Icon: Briefcase, required: false, isYear: true },
    ],
    elektrik: [
      { name: "fullName",   labelKey: "reg_fullname",  phKey: "reg_ph_fullname",               type: "text",     Icon: User,      required: true,  isName: true },
      { name: "phone",      labelKey: "reg_phone",     phKey: "reg_ph_phone",                  type: "tel",      Icon: Phone,     required: true,  isPhone: true },
      { name: "region",     labelKey: "reg_region",    phKey: null,                            type: "select",   Icon: MapPin,    required: true },
      { name: "specialty",  labelKey: "reg_specialty", phKey: "reg_ph_specialty_elektrik",     type: "text",     Icon: Zap,       required: true },
      { name: "price",      labelKey: "reg_price",     phKey: "reg_ph_price_elektrik",         type: "text",     Icon: "uzs",     required: true,  isPrice: true },
      { name: "experience", labelKey: "reg_experience",phKey: "reg_ph_experience",             type: "text",     Icon: Briefcase, required: false, isYear: true },
    ],
    santehnik: [
      { name: "fullName",   labelKey: "reg_fullname",  phKey: "reg_ph_fullname",               type: "text",     Icon: User,      required: true,  isName: true },
      { name: "phone",      labelKey: "reg_phone",     phKey: "reg_ph_phone",                  type: "tel",      Icon: Phone,     required: true,  isPhone: true },
      { name: "region",     labelKey: "reg_region",    phKey: null,                            type: "select",   Icon: MapPin,    required: true },
      { name: "specialty",  labelKey: "reg_specialty", phKey: "reg_ph_specialty_santehnik",    type: "text",     Icon: Droplets,  required: true },
      { name: "price",      labelKey: "reg_price",     phKey: "reg_ph_price_santehnik",        type: "text",     Icon: "uzs",     required: true,  isPrice: true },
      { name: "experience", labelKey: "reg_experience",phKey: "reg_ph_experience",             type: "text",     Icon: Briefcase, required: false, isYear: true },
    ],
    doKon: [
      { name: "shopName",    labelKey: "reg_shopname",  phKey: "reg_ph_shopname",              type: "text",     Icon: Store,     required: true },
      { name: "phone",       labelKey: "reg_phone",     phKey: "reg_ph_phone",                 type: "tel",      Icon: Phone,     required: true,  isPhone: true },
      { name: "region",      labelKey: "reg_region",    phKey: null,                           type: "select",   Icon: MapPin,    required: true },
      { name: "address",     labelKey: "reg_address",   phKey: "reg_ph_address",               type: "text",     Icon: MapPin,    required: true },
      { name: "category",    labelKey: "reg_category",  phKey: "reg_ph_category",              type: "text",     Icon: Tag,       required: true },
      { name: "description", labelKey: "reg_desc",      phKey: "reg_ph_desc",                  type: "textarea", Icon: FileText,  required: false },
    ],
  };

  const handleTypeChange = (id) => { setUserType(id); setFormData(emptyData); setErrors({}); };

  const handleChange = (e, field) => {
    let { name, value } = e.target;
    if (field.isName  && value && !nameRe.test(value))          return;
    if (field.isPhone && value && !/^[+\d\s]*$/.test(value))   return;
    if (field.isPrice) { if (value && !/^[\d\s]*$/.test(value)) return; value = formatPrice(value); }
    if (field.isYear  && value && !/^\d{0,2}$/.test(value))    return;
    setFormData(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: undefined }));
  };

  const validate = () => {
    const e = {};
    fieldsByType[userType].forEach(field => {
      const val = (formData[field.name] || '').trim();
      if (field.required && !val)               { e[field.name] = t('reg_err_required'); return; }
      if (field.isPhone && val && !phoneRe.test(val)) e[field.name] = t('reg_err_phone');
    });
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    register({ ...formData, userType });
    navigate('/profil');
  };

  const inputClass = (hasErr) =>
    `w-full pl-10 pr-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition bg-white dark:bg-gray-900 text-gray-800 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600 ${
      hasErr ? "border-red-400 focus:ring-red-400" : "border-gray-200 dark:border-gray-700 focus:ring-blue-500"
    }`;

  const fields = fieldsByType[userType];

  return (
    <section className="py-20 bg-white dark:bg-gray-900" id="register">
      <div className="container-custom max-w-2xl">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-3">{t('reg_title')}</h2>
          <div className="inline-block bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-4 py-2 rounded-full text-sm font-semibold">
            {t('reg_badge')}
          </div>
        </div>

        <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100 dark:border-gray-700">
          <form onSubmit={handleSubmit} noValidate>

            {/* Type selector */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8">
              {userTypes.map(({ id, labelKey, icon: Icon }) => (
                <button key={id} type="button" onClick={() => handleTypeChange(id)}
                  className={`flex items-center justify-center gap-2 p-3 rounded-xl transition-all border-2 font-medium text-sm ${
                    userType === id
                      ? "border-blue-500 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400"
                      : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 hover:border-gray-300"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="whitespace-nowrap">{t(labelKey)}</span>
                </button>
              ))}
            </div>

            {/* Fields */}
            <div className="space-y-4">
              {fields.map((field) => {
                const hasErr = !!errors[field.name];
                const val    = formData[field.name] ?? '';

                return (
                  <div key={field.name}>
                    <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                      {t(field.labelKey)}
                      {!field.required && <span className="ml-1 text-gray-400 font-normal text-xs">{t('reg_optional')}</span>}
                    </label>

                    {field.type === 'select' ? (
                      <div className="relative">
                        <field.Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <select name={field.name} value={val} onChange={e => handleChange(e, field)}
                          className={`${inputClass(hasErr)} appearance-none`}>
                          {regions.map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                      </div>

                    ) : field.type === 'textarea' ? (
                      <div className="relative">
                        <field.Icon className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
                        <textarea name={field.name} value={val} onChange={e => handleChange(e, field)}
                          placeholder={t(field.phKey)} rows={3}
                          className={`${inputClass(hasErr)} resize-none`} />
                      </div>

                    ) : field.Icon === 'uzs' ? (
                      <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[9px] font-bold text-gray-400 leading-none select-none">UZS</span>
                        <input type="text" name={field.name} value={val} onChange={e => handleChange(e, field)}
                          placeholder={t(field.phKey)} inputMode="numeric" className={inputClass(hasErr)} />
                      </div>

                    ) : (
                      <div className="relative">
                        <field.Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <input type={field.type} name={field.name} value={val} onChange={e => handleChange(e, field)}
                          onBlur={field.isPhone ? () => setFormData(p => ({ ...p, [field.name]: formatPhone(p[field.name]) })) : undefined}
                          placeholder={t(field.phKey)} inputMode={field.isYear ? "numeric" : undefined}
                          maxLength={field.isPhone ? 17 : field.isYear ? 2 : undefined}
                          className={inputClass(hasErr)} />
                      </div>
                    )}

                    {hasErr && <p className="text-red-500 text-xs mt-1">{errors[field.name]}</p>}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl text-sm text-gray-700 dark:text-gray-300">
              {t('reg_tip')}
            </div>

            <button type="submit" className="w-full mt-5 bg-blue-600 text-white py-3.5 rounded-xl font-bold text-lg hover:bg-blue-700 active:scale-[0.98] transition-all shadow-md">
              {t('reg_submit')}
            </button>

            {submitted && (
              <div className="mt-4 p-3 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-xl text-center text-sm font-medium animate-fade-in-up">
                {t('reg_success')}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;
