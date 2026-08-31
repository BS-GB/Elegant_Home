import {
    ArrowLeft,
    Clock3,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    Clock,
    Calendar,
    CheckCircle,
    Send,
    Check,
    X,
    ExternalLink,
} from "lucide-react";
import { useState } from "react";

import Reveal from "../common/Reveal";

// أيقونات SVG مخصصة للتواصل الاجتماعي
const InstagramIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
);

const FacebookIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
);

const WhatsAppIcon = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    </svg>
);

function ContactSection() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        message: "",
        platform: "whatsapp",
    });

    const [showSuccess, setShowSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [redirectUrl, setRedirectUrl] = useState("");
    const [phoneError, setPhoneError] = useState("");

    // بيانات أوقات العمل بالترتيب المطلوب
    const workingHours = [
        { day: "الأحد", hours: "٩:٠٠ ص - ٦:٠٠ م" },
        { day: "الاثنين", hours: "٩:٠٠ ص - ٦:٠٠ م" },
        { day: "الثلاثاء", hours: "٩:٠٠ ص - ٦:٠٠ م" },
        { day: "الأربعاء", hours: "٩:٠٠ ص - ٦:٠٠ م" },
        { day: "الخميس", hours: "٩:٠٠ ص - ٦:٠٠ م" },
        { day: "الجمعة", hours: "مغلق" },
        { day: "السبت", hours: "٩:٠٠ ص - ٦:٠٠ م" },
    ];

    // دالة التحقق من رقم الهاتف اليمني
    const validateYemeniPhone = (phone) => {
        const cleanPhone = phone.replace(/\s/g, '').replace(/[^0-9+]/g, '');
        const yemeniPhonePattern = /^(\+967|0|7|77|73|70|71|78)\d{7,9}$/;
        const validPrefixes = ['+967', '0', '77', '73', '70', '71', '78', '7'];
        const hasValidPrefix = validPrefixes.some(prefix => cleanPhone.startsWith(prefix));
        const cleanPhoneNumber = cleanPhone.replace(/^\+967/, '').replace(/^0/, '');
        const isValidLength = cleanPhoneNumber.length >= 8 && cleanPhoneNumber.length <= 12;
        return yemeniPhonePattern.test(cleanPhone) && hasValidPrefix && isValidLength;
    };

    const handleInputChange = (e) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
        if (id === 'phone') {
            if (value && !validateYemeniPhone(value)) {
                setPhoneError('يرجى إدخال رقم هاتف يمني صحيح (مثال: 777222213 أو +967777222213)');
            } else {
                setPhoneError('');
            }
        }
    };

    const handlePlatformSelect = (platform) => {
        setFormData((prev) => ({ ...prev, platform }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateYemeniPhone(formData.phone)) {
            setPhoneError('يرجى إدخال رقم هاتف يمني صحيح (مثال: 777222213 أو +967777222213)');
            return;
        }
        setIsSubmitting(true);

        const messageText = `الاسم: ${formData.name}\nرقم الهاتف: ${formData.phone}\nالرسالة: ${formData.message}`;
        const encodedMessage = encodeURIComponent(messageText);
        let cleanPhone = formData.phone.replace(/\s/g, '').replace(/[^0-9+]/g, '');
        if (cleanPhone.startsWith('0')) {
            cleanPhone = '967' + cleanPhone.substring(1);
        } else if (!cleanPhone.startsWith('+')) {
            cleanPhone = '967' + cleanPhone;
        }
        const finalPhone = cleanPhone.replace('+', '');

        let url = "";
        switch (formData.platform) {
            case "whatsapp":
                url = `https://wa.me/${finalPhone}?text=${encodedMessage}`;
                break;
            case "instagram":
                url = "https://www.instagram.com/alpet_eleng/";
                break;
            case "facebook":
                url = "https://www.facebook.com/share/1DRgWDpkc3/";
                break;
            default:
                url = "#";
        }

        setRedirectUrl(url);
        setTimeout(() => {
            setIsSubmitting(false);
            setShowSuccess(true);
            if (url && url !== "#") {
                window.open(url, "_blank");
            }
            setTimeout(() => {
                setShowSuccess(false);
                setFormData({
                    name: "",
                    phone: "",
                    message: "",
                    platform: "whatsapp",
                });
                setRedirectUrl("");
                setPhoneError("");
            }, 4000);
        }, 1500);
    };

    const platformNames = {
        whatsapp: "واتساب",
        instagram: "إنستغرام",
        facebook: "فيسبوك",
    };

    return (
        <section
            id="contact"
            className="relative overflow-hidden bg-[#111111] py-24 text-white sm:py-28 lg:py-32"
        >
            {/* Decorative background */}
            <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#7d1745]/20 blur-[120px] animate-pulse" />
            <div className="pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#d8c85a]/10 blur-[110px] animate-pulse" />

            <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                {/* Header */}
                <Reveal direction="up">
                    <div className="mx-auto max-w-3xl text-center">
                        <div className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-[#d8c85a] animate-bounce">
                            <MessageCircle size={16} />
                            <span>تواصل معنا</span>
                        </div>

                        <h2 className="text-3xl font-extrabold leading-[1.45] tracking-tight sm:text-4xl lg:text-5xl">
                            البيت الأنيق
                            <span className="text-[#d8c85a]"> للديكور</span>
                        </h2>

                        <p className="mt-6 text-base font-medium leading-[2.1] text-white/65 sm:text-lg lg:text-xl">
                            نحن قريبون منك
                            <br />
                            يسعدنا استقبال استفساراتكم ومناقشة أفكاركم ومشاريعكم في التصميم الداخلي والديكور.
                        </p>
                    </div>
                </Reveal>

                {/* Content */}
                <div className="mt-14 grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
                    {/* Contact Information */}
                    <Reveal direction="right">
                        <div className="h-full rounded-[2rem] border border-white/10 bg-white/[0.045] p-7 backdrop-blur-sm sm:p-9 hover:border-[#d8c85a]/30 transition-all duration-500">
                            <div>
                                <span className="text-xs font-bold text-[#d8c85a]">
                                    معلومات التواصل
                                </span>
                                <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                                    نحن قريبون منك
                                </h3>
                            </div>

                            <div className="mt-9 space-y-4">
                                {/* Phone */}
                                <a
                                    href="tel:+967779222213"
                                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition-all duration-300 hover:-translate-x-1 hover:border-[#d8c85a]/30 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-[#d8c85a]/5"
                                >
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#7d1745] text-white group-hover:scale-110 transition-transform duration-300">
                                        <Phone size={19} />
                                    </span>
                                    <span>
                                        <span className="block text-xs font-bold text-white/40">
                                            الهاتف
                                        </span>
                                        <span dir="ltr" className="mt-1 block text-base font-bold text-white">
                                            +967 779 222 213
                                        </span>
                                    </span>
                                </a>

                                {/* Email */}
                                <a
                                    href="mailto:osamaalbasrawi@icloud.com"
                                    className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition-all duration-300 hover:-translate-x-1 hover:border-[#d8c85a]/30 hover:bg-white/[0.07] hover:shadow-lg hover:shadow-[#d8c85a]/5"
                                >
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#7d1745] text-white group-hover:scale-110 transition-transform duration-300">
                                        <Mail size={19} />
                                    </span>
                                    <span>
                                        <span className="block text-xs font-bold text-white/40">
                                            البريد الإلكتروني
                                        </span>
                                        <span className="mt-1 block text-base font-bold text-white">
                                            osamaalbasrawi@icloud.com
                                        </span>
                                    </span>
                                </a>

                                {/* Location */}
                                <div className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition-all duration-300 hover:border-[#d8c85a]/30 hover:bg-white/[0.07]">
                                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#7d1745] text-white group-hover:scale-110 transition-transform duration-300">
                                        <MapPin size={19} />
                                    </span>
                                    <span>
                                        <span className="block text-xs font-bold text-white/40">
                                            الموقع
                                        </span>
                                        <span className="mt-1 block text-base font-bold text-white leading-relaxed">
                                            اليمن - صنعاء - شارع الخمسين
                                            <br />
                                            <span className="text-sm font-medium text-white/60">
                                                خلف المستشفى الملكي
                                            </span>
                                        </span>
                                    </span>
                                </div>

                                {/* Working Hours with Details */}
                                <div className="group rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition-all duration-300 hover:border-[#d8c85a]/30 hover:bg-white/[0.07]">
                                    <div className="flex items-center gap-4">
                                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#7d1745] text-white group-hover:scale-110 transition-transform duration-300">
                                            <Clock3 size={19} />
                                        </span>
                                        <div className="flex-1">
                                            <span className="block text-xs font-bold text-white/40">
                                                أوقات العمل
                                            </span>
                                            <div className="mt-1 flex items-center gap-2">
                                                <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/20 px-2.5 py-0.5 text-xs font-bold text-green-400">
                                                    <CheckCircle size={12} />
                                                    مفتوح الآن
                                                </span>
                                                <span className="text-sm font-bold text-white">
                                                    ٩:٠٠ ص - ٦:٠٠ م
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Detailed Working Hours */}
                                    <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/5 pt-4">
                                        {workingHours.map((item, index) => (
                                            <div
                                                key={index}
                                                className="flex items-center justify-between rounded-lg bg-white/5 px-3 py-1.5 text-sm transition-all duration-300 hover:bg-white/10"
                                            >
                                                <span className="font-medium text-white/70">
                                                    {item.day}
                                                </span>
                                                <span
                                                    className={`font-bold ${
                                                        item.hours === "مغلق"
                                                            ? "text-red-400"
                                                            : "text-[#d8c85a]"
                                                    }`}
                                                >
                                                    {item.hours}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Social Links - Card Style */}
                                <div className="mt-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.02] p-6 transition-all duration-500 hover:border-[#d8c85a]/30 hover:shadow-xl hover:shadow-[#d8c85a]/5">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="h-6 w-1 rounded-full bg-[#d8c85a]" />
                                        <span className="text-sm font-bold text-white/80">
                                            تابعنا على وسائل التواصل
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-3 gap-3">
                                        {/* Instagram */}
                                        <a
                                            href="https://www.instagram.com/alpet_eleng?igsi=MWg2c2FmNTFlNWN2ag=="
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group relative flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-2 hover:border-[#d8c85a]/40 hover:bg-white/[0.08] hover:shadow-xl hover:shadow-[#d8c85a]/10"
                                        >
                                            <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#E4405F] to-[#F56040] text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-[#E4405F]/30">
                                                <InstagramIcon />
                                            </span>
                                            <span className="text-xs font-bold text-white/60 group-hover:text-white">
                                                إنستغرام
                                            </span>
                                            <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#E4405F]/10 to-[#F56040]/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                        </a>

                                        {/* Facebook */}
                                        <a
                                            href="https://www.facebook.com/share/1DRgWDpkc3/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group relative flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-2 hover:border-[#d8c85a]/40 hover:bg-white/[0.08] hover:shadow-xl hover:shadow-[#d8c85a]/10"
                                        >
                                            <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#1877F2] to-[#0A58CA] text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-[#1877F2]/30">
                                                <FacebookIcon />
                                            </span>
                                            <span className="text-xs font-bold text-white/60 group-hover:text-white">
                                                فيسبوك
                                            </span>
                                            <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#1877F2]/10 to-[#0A58CA]/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                        </a>

                                        {/* WhatsApp */}
                                        <a
                                            href="https://wa.me/967779222213"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group relative flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-all duration-300 hover:-translate-y-2 hover:border-[#d8c85a]/40 hover:bg-white/[0.08] hover:shadow-xl hover:shadow-[#d8c85a]/10"
                                        >
                                            <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#25D366] to-[#128C7E] text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-[#25D366]/30">
                                                <WhatsAppIcon />
                                            </span>
                                            <span className="text-xs font-bold text-white/60 group-hover:text-white">
                                                واتساب
                                            </span>
                                            <span className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#25D366]/10 to-[#128C7E]/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                        </a>
                                    </div>

                                    <div className="mt-4 text-center">
                                        <span className="text-xs text-white/30">
                                            تواصل معنا عبر منصات التواصل الاجتماعي
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Reveal>

                    {/* Form */}
                    <Reveal direction="left" delay={120}>
                        <form
                            onSubmit={handleSubmit}
                            className="rounded-[2rem] bg-[#f8f6f1] p-7 text-[#111111] shadow-[0_30px_80px_rgba(0,0,0,0.18)] transition-all duration-500 hover:shadow-[0_40px_90px_rgba(0,0,0,0.25)] sm:p-9 lg:p-10"
                        >
                            <div>
                                <span className="text-xs font-bold text-[#7d1745]">
                                    ابدأ من هنا
                                </span>
                                <h3 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                                    أخبرنا عن مشروعك
                                </h3>
                                <p className="mt-3 text-base font-medium leading-[2] text-[#68635d]">
                                    اكتب لنا تفاصيل بسيطة عن فكرتك،
                                    وسنتواصل معك لمناقشة احتياجاتك.
                                </p>
                            </div>

                            <div className="mt-8 space-y-5">
                                {/* Name */}
                                <div className="group">
                                    <label htmlFor="name" className="mb-2 block text-sm font-bold text-[#292929]">
                                        الاسم
                                    </label>
                                    <input
                                        id="name"
                                        name="name"
                                        type="text"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="اكتب اسمك"
                                        required
                                        className="h-14 w-full rounded-xl border border-black/10 bg-white px-4 text-base font-medium outline-none transition-all duration-300 placeholder:text-[#aaa49d] focus:border-[#7d1745] focus:ring-4 focus:ring-[#7d1745]/10 group-hover:border-black/20"
                                    />
                                </div>

                                {/* Phone */}
                                <div className="group">
                                    <label htmlFor="phone" className="mb-2 block text-sm font-bold text-[#292929]">
                                        رقم الهاتف
                                    </label>
                                    <input
                                        id="phone"
                                        name="phone"
                                        type="tel"
                                        dir="ltr"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        placeholder="+967 779 222 213"
                                        required
                                        className={`h-14 w-full rounded-xl border px-4 text-base font-medium outline-none transition-all duration-300 placeholder:text-[#aaa49d] focus:ring-4 ${
                                            phoneError
                                                ? 'border-red-500 bg-red-50 focus:border-red-500 focus:ring-red-500/10'
                                                : 'border-black/10 bg-white focus:border-[#7d1745] focus:ring-[#7d1745]/10 group-hover:border-black/20'
                                        }`}
                                    />
                                    {phoneError && (
                                        <p className="mt-1.5 text-xs font-medium text-red-500 animate-fade-in">
                                            {phoneError}
                                        </p>
                                    )}
                                </div>

                                {/* Message */}
                                <div className="group">
                                    <label htmlFor="message" className="mb-2 block text-sm font-bold text-[#292929]">
                                        أخبرنا عن مشروعك
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows="4"
                                        value={formData.message}
                                        onChange={handleInputChange}
                                        placeholder="اكتب لنا فكرة المشروع أو احتياجاتك..."
                                        required
                                        className="min-h-[120px] w-full resize-none rounded-xl border border-black/10 bg-white p-4 text-base font-medium leading-[2] outline-none transition-all duration-300 placeholder:text-[#aaa49d] focus:border-[#7d1745] focus:ring-4 focus:ring-[#7d1745]/10 group-hover:border-black/20"
                                    />
                                </div>

                                {/* Platform Selection */}
                                <div className="space-y-3">
                                    <label className="block text-sm font-bold text-[#292929]">
                                        اختر منصة التواصل للإرسال
                                    </label>
                                    <div className="grid grid-cols-3 gap-3">
                                        <button
                                            type="button"
                                            onClick={() => handlePlatformSelect("whatsapp")}
                                            className={`flex items-center justify-center gap-2 rounded-xl border-2 p-3 text-sm font-bold transition-all duration-300 ${
                                                formData.platform === "whatsapp"
                                                    ? "border-[#25D366] bg-[#25D366]/10 text-[#25D366] shadow-lg shadow-[#25D366]/20"
                                                    : "border-black/10 bg-white text-[#68635d] hover:border-[#25D366]/50 hover:bg-[#25D366]/5"
                                            }`}
                                        >
                                            <WhatsAppIcon />
                                            <span>واتساب</span>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handlePlatformSelect("instagram")}
                                            className={`flex items-center justify-center gap-2 rounded-xl border-2 p-3 text-sm font-bold transition-all duration-300 ${
                                                formData.platform === "instagram"
                                                    ? "border-[#E4405F] bg-[#E4405F]/10 text-[#E4405F] shadow-lg shadow-[#E4405F]/20"
                                                    : "border-black/10 bg-white text-[#68635d] hover:border-[#E4405F]/50 hover:bg-[#E4405F]/5"
                                            }`}
                                        >
                                            <InstagramIcon />
                                            <span>إنستغرام</span>
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handlePlatformSelect("facebook")}
                                            className={`flex items-center justify-center gap-2 rounded-xl border-2 p-3 text-sm font-bold transition-all duration-300 ${
                                                formData.platform === "facebook"
                                                    ? "border-[#1877F2] bg-[#1877F2]/10 text-[#1877F2] shadow-lg shadow-[#1877F2]/20"
                                                    : "border-black/10 bg-white text-[#68635d] hover:border-[#1877F2]/50 hover:bg-[#1877F2]/5"
                                            }`}
                                        >
                                            <FacebookIcon />
                                            <span>فيسبوك</span>
                                        </button>
                                    </div>
                                    <div className="flex items-center gap-2 rounded-lg bg-[#7d1745]/5 p-2">
                                        <ExternalLink size={14} className="text-[#7d1745]" />
                                        <p className="text-xs text-[#68635d]">
                                            سيتم توجيهك إلى <span className="font-bold text-[#7d1745]">{platformNames[formData.platform]}</span> لإرسال استفسارك
                                        </p>
                                    </div>
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    disabled={isSubmitting || !!phoneError}
                                    className="group relative flex min-h-14 w-full items-center justify-center gap-3 overflow-hidden rounded-xl bg-[#7d1745] px-6 text-base font-extrabold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#681139] hover:shadow-[0_15px_35px_rgba(125,23,69,0.25)] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <span className="relative z-10">جاري التوجيه...</span>
                                            <span className="relative z-10 inline-block h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                                        </>
                                    ) : showSuccess ? (
                                        <>
                                            <span className="relative z-10">✓ تم التوجيه بنجاح!</span>
                                            <Check size={18} className="relative z-10" />
                                        </>
                                    ) : (
                                        <>
                                            <span className="relative z-10">إرسال الاستفسار</span>
                                            <Send size={18} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                                        </>
                                    )}
                                    <span className="absolute inset-0 bg-gradient-to-r from-[#7d1745] to-[#681139] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                                </button>

                                {/* Success Message */}
                                {showSuccess && (
                                    <div className="rounded-xl bg-green-50 p-4 text-center animate-fade-in">
                                        <p className="text-sm font-bold text-green-700">
                                            ✅ تم توجيهك إلى {platformNames[formData.platform]} بنجاح
                                        </p>
                                        <p className="mt-1 text-xs text-green-600">
                                            سيتم فتح {platformNames[formData.platform]} في نافذة جديدة
                                        </p>
                                    </div>
                                )}
                            </div>
                        </form>
                    </Reveal>
                </div>
            </div>

            <style jsx>{`
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(-10px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.5s ease-out;
                }
            `}</style>
        </section>
    );
}

export default ContactSection;