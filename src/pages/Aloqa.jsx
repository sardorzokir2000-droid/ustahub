import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Facebook, Instagram } from 'lucide-react';
import { useLang } from '../context/LangContext';

// allow letters, spaces, hyphens, apostrophes (no char-range, just allowed chars)
const isValidName  = (v) => /^[^0-9!@#$%^&*()_+=[\]{};:"\\|,.<>/?]*$/.test(v);
const phoneRe = /^\+998\s?\d{2}\s?\d{3}\s?\d{2}\s?\d{2}$/;

const formatPhone = (val) => {
  const d = val.replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('998'))
    return `+${d.slice(0,3)} ${d.slice(3,5)} ${d.slice(5,8)} ${d.slice(8,10)} ${d.slice(10,12)}`;
  return val;
};

const Aloqa = () => {
  const { t } = useLang();
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const contacts = [
    { icon: Phone,  label: "Telefon", value: "+998 71 123 45 67",                          sub: t('aloqa_phone_sub'),   bg: "bg-blue-100 dark:bg-blue-900/30",    color: "text-blue-600 dark:text-blue-400" },
    { icon: Mail,   label: "Email",   value: "info@ustajon.uz",                             sub: t('aloqa_email_sub'),   bg: "bg-purple-100 dark:bg-purple-900/30", color: "text-purple-600 dark:text-purple-400" },
    { icon: MapPin, label: t('footer_contact'), value: "Toshkent sh., Navoiy ko'chasi 15", sub: t('aloqa_address_sub'), bg: "bg-emerald-100 dark:bg-emerald-900/30", color: "text-emerald-600 dark:text-emerald-400" },
    { icon: Clock,  label: t('footer_hours'),   value: t('aloqa_hours'),                    sub: t('aloqa_hours_sub'),   bg: "bg-orange-100 dark:bg-orange-900/30", color: "text-orange-600 dark:text-orange-400" },
  ];

  const socials = [
    { icon: MessageCircle, label: "Telegram",  href: "#", color: "hover:text-blue-400" },
    { icon: Instagram,     label: "Instagram", href: "#", color: "hover:text-pink-400" },
    { icon: Facebook,      label: "Facebook",  href: "#", color: "hover:text-blue-600" },
  ];

  const validate = () => {
    const e = {};
    if (!form.name.trim())                        e.name    = t('aloqa_err_name');
    else if (!isValidName(form.name))             e.name    = t('aloqa_err_name_letters');
    if (!form.phone.trim())                       e.phone   = t('aloqa_err_phone');
    else if (!phoneRe.test(form.phone.trim()))    e.phone   = t('aloqa_err_phone_fmt');
    if (!form.message.trim())                     e.message = t('aloqa_err_message');
    else if (form.message.trim().length < 10)     e.message = t('aloqa_err_message_min');
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone' && value && !/^[+\d\s]*$/.test(value)) return;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSent(true);
    setForm({ name: "", phone: "", message: "" });
    setErrors({});
    setTimeout(() => setSent(false), 4000);
  };

  const inputBase = (hasErr) =>
    `w-full px-4 py-3 rounded-xl border text-gray-800 dark:text-white bg-gray-50 dark:bg-gray-900 focus:outline-none focus:ring-2 transition placeholder:text-gray-400 dark:placeholder:text-gray-600 ${
      hasErr ? "border-red-400 focus:ring-red-400" : "border-gray-200 dark:border-gray-700 focus:ring-blue-500"
    }`;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-20">
      <div className="container-custom max-w-5xl">
        <div className="text-center mb-14">
          <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white mb-3">{t('aloqa_title')}</h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg">{t('aloqa_sub')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            {contacts.map(({ icon: Icon, label, value, sub, bg, color }) => (
              <div key={label} className="flex items-center gap-4 bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center shrink-0`}>
                  <Icon className={`w-5 h-5 ${color}`} />
                </div>
                <div>
                  <div className="text-xs text-gray-400 dark:text-gray-500 font-medium mb-0.5">{label}</div>
                  <div className="text-gray-800 dark:text-gray-100 font-semibold">{value}</div>
                  <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{sub}</div>
                </div>
              </div>
            ))}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
              <div className="text-xs text-gray-400 dark:text-gray-500 font-medium mb-3">{t('aloqa_socials')}</div>
              <div className="flex gap-4">
                {socials.map(({ icon: Icon, label, href, color }) => (
                  <a key={label} href={href} className={`flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 ${color} transition-colors`}>
                    <Icon className="w-5 h-5" />{label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">{t('aloqa_form_title')}</h2>
            {sent ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mb-4">
                  <Send className="w-7 h-7 text-green-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">{t('aloqa_sent_title')}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{t('aloqa_sent_sub')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">{t('aloqa_name')}</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} placeholder={t('aloqa_ph_name')} className={inputBase(errors.name)} />
                  {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">{t('aloqa_phone_label')}</label>
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                    onBlur={() => setForm(p => ({ ...p, phone: formatPhone(p.phone) }))}
                    placeholder="+998 90 123 45 67" maxLength={17} className={inputBase(errors.phone)} />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">{t('aloqa_message')}</label>
                  <textarea name="message" value={form.message} onChange={handleChange}
                    placeholder={t('aloqa_ph_message')} rows={4} className={`${inputBase(errors.message)} resize-none`} />
                  <div className="flex justify-between mt-1">
                    {errors.message ? <p className="text-red-500 text-xs">{errors.message}</p> : <span />}
                    <span className="text-xs text-gray-400">{form.message.length}/500</span>
                  </div>
                </div>
                <button type="submit" className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center justify-center gap-2 shadow-md">
                  <Send className="w-4 h-4" />{t('aloqa_send')}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Aloqa;
