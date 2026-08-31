import { ArrowLeft, X } from "lucide-react";
import { useState } from "react";

import { services } from "../../data/services";
import ServiceCard from "../cards/ServiceCard";
import Reveal from "../common/Reveal";

function ServicesSection() {
    const [selectedService, setSelectedService] = useState(null);

    // بيانات الخدمات مع وصف تفصيلي جذاب ومقنع للعميل
    const servicesWithDetails = services.map((service) => {
        const details = {
            "التصميم الداخلي": {
                longDescription: "نؤمن أن التصميم الداخلي هو فن تحويل المساحات إلى قصص تعيشها. فريقنا من المصممين المبدعين يعمل على تحويل رؤيتك إلى واقع ملموس، مع مراعاة كل التفاصيل الصغيرة التي تصنع الفرق. نستخدم أحدث برامج التصميم ثلاثي الأبعاد لنقدم لك تصوراً دقيقاً لمساحتك قبل التنفيذ، مما يضمن لك رؤية النتيجة النهائية قبل البدء. معنا، ستتحول مساحتك إلى تحفة فنية تعكس شخصيتك وترتقي بذوقك.",
                benefits: [
                    "تصاميم عصرية تناسب كل الأذواق",
                    "استخدام أفضل المواد والدهانات العالمية",
                    "تناسق الألوان والإضاءة المثالي",
                    "مراعاة المساحات والوظائف",
                    "تصور ثلاثي الأبعاد قبل التنفيذ"
                ],
                stats: {
                    projects: "150+",
                    experience: "10+ سنوات",
                    clients: "200+ عميل"
                }
            },
            "تصميم المجالس": {
                longDescription: "المجلس هو قلب المنزل ووجهته الأولى. نقدم تصاميم مجالس تجمع بين الأناقة والراحة، مع اختيار دقيق للأثاث والإضاءة والتفاصيل الديكورية. نحرص على خلق أجواء دافئة ومرحبة تعكس ذوقك وترضي ضيوفك، مع مراعاة أحدث صيحات التصميم والتناسق بين العناصر.",
                benefits: [
                    "تصاميم مجالس فاخرة ومريحة",
                    "اختيار أثاث راقٍ وعصري",
                    "إضاءة مثالية لأجواء الضيافة",
                    "تناسق الألوان والمواد",
                    "استغلال مثالي للمساحة"
                ],
                stats: {
                    projects: "120+",
                    experience: "9+ سنوات",
                    clients: "160+ عميل"
                }
            },
            "تصميم غرف المعيشة": {
                longDescription: "غرفة المعيشة هي مساحة العائلة والتجمعات. نقدم تصاميم تجمع بين الدفء والأناقة، مع توزيع ذكي للأثاث والإضاءة لخلق أجواء مريحة وجذابة. نختار بعناية الألوان والخامات والأثاث لنمنحك مساحة تعكس شخصيتك وتوفر لك ولعائلتك تجربة مميزة من الراحة والاسترخاء.",
                benefits: [
                    "تصاميم غرف معيشة دافئة",
                    "توزيع مثالي للأثاث",
                    "إضاءة متوازنة وجذابة",
                    "ألوان متناسقة ومريحة",
                    "استغلال أمثل للمساحة"
                ],
                stats: {
                    projects: "100+",
                    experience: "8+ سنوات",
                    clients: "130+ عميل"
                }
            },
            "تصميم غرف النوم": {
                longDescription: "غرفة النوم هي ملاذك الخاص للراحة والاسترخاء. نقدم تصاميم غرف نوم تعكس شخصيتك وتوفر لك أجواء من الهدوء والسكينة. نختار بعناية الألوان المهدئة، الإضاءة المناسبة، والأثاث العملي الذي يضيف لمسات من الأناقة والراحة لمساحتك الخاصة. مع تصاميمنا، ستستمتع بنوم هادئ وراحة لا مثيل لها.",
                benefits: [
                    "تصاميم غرف نوم مريحة",
                    "اختيار ألوان مهدئة",
                    "إضاءة مناسبة للنوم والاسترخاء",
                    "أثاث عملي وأنيق",
                    "حلول تخزين ذكية"
                ],
                stats: {
                    projects: "130+",
                    experience: "10+ سنوات",
                    clients: "170+ عميل"
                }
            },
            "تصميم المطابخ": {
                longDescription: "المطبخ هو أكثر من مجرد مكان للطهي، إنه مساحة تجمع العائلة والأصدقاء. نقدم تصاميم مطابخ تجمع بين الأناقة والعملية، مع حلول تخزين ذكية واستخدام أفضل المواد المقاومة للحرارة والرطوبة. نضمن لك مطبخاً يجمع بين الجمال والوظائف بكفاءة عالية. مع تصاميمنا، سيصبح مطبخك المكان المفضل في منزلك.",
                benefits: [
                    "تصاميم مطابخ عصرية وعملية",
                    "استخدام خامات عالية الجودة",
                    "تنظيم ذكي للمساحات",
                    "تكامل مع أحدث الأجهزة",
                    "ضمان جودة المنتجات"
                ],
                stats: {
                    projects: "85+",
                    experience: "7+ سنوات",
                    clients: "100+ عميل"
                }
            },
            "تنسيق الديكور والتفاصيل": {
                longDescription: "الديكور هو لغة المنزل التي تعبر عن شخصيتك. نقدم لك تشكيلة واسعة من الديكورات الفاخرة التي تمنح مساحتك هوية خاصة. من اختيار الأثاث إلى الإكسسوارات والإضاءة، نضمن لك تجربة متكاملة تضيف لمسات من الأناقة والجمال لكل زاوية في منزلك. نعمل مع أفضل العلامات التجارية لتوفير ديكورات عالية الجودة تدوم طويلاً وتعكس ذوقك الرفيع.",
                benefits: [
                    "اختيار ديكورات تناسب ذوقك",
                    "تنسيق الأثاث والإكسسوارات",
                    "إضاءة ديكورية مبتكرة",
                    "لمسات فنية تضفي الحياة",
                    "تشكيلة واسعة من العلامات التجارية"
                ],
                stats: {
                    projects: "110+",
                    experience: "8+ سنوات",
                    clients: "140+ عميل"
                }
            }
        };

        const serviceDetails = details[service.title];
        return {
            ...service,
            longDescription: serviceDetails?.longDescription || "نقدم خدمات تصميم احترافية تلبي جميع احتياجاتك وتتجاوز توقعاتك.",
            benefits: serviceDetails?.benefits || [
                "تصميم احترافي حسب رغبتك",
                "استخدام أفضل المواد",
                "تنفيذ دقيق ومتقن",
                "خدمة ما بعد التنفيذ"
            ],
            stats: serviceDetails?.stats || {
                projects: "50+",
                experience: "5+ سنوات",
                clients: "70+ عميل"
            }
        };
    });

    const handleServiceClick = (service) => {
        setSelectedService(service);
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        setSelectedService(null);
        document.body.style.overflow = 'auto';
    };

    // دالة التوجيه إلى واتساب مع اسم الخدمة
    const handleWhatsAppRedirect = (serviceTitle) => {
        const phoneNumber = "967779222213"; // رقم واتساب
        const message = `السلام عليكم، أرغب في الاستفسار عن خدمة: ${serviceTitle}`;
        const encodedMessage = encodeURIComponent(message);
        const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
        window.open(url, "_blank");
    };

    return (
        <>
            <section
                id="services"
                className="relative overflow-hidden bg-[#f8f6f1] py-24 sm:py-28 lg:py-32"
            >
                {/* Decorative Elements */}
                <div className="pointer-events-none absolute -right-32 top-20 h-72 w-72 rounded-full bg-[#d8c85a]/10 blur-3xl" />
                <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#7d1745]/[0.035] blur-3xl" />

                {/* Container */}
                <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    {/* Header */}
                    <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                        <Reveal direction="right">
                            <div className="max-w-2xl">
                                <div className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-[#7d1745]">
                                    <span className="h-px w-8 bg-[#7d1745]" />
                                    <span>خدماتنا</span>
                                </div>

                                <h2 className="text-3xl font-bold leading-[1.35] tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
                                    حلول تصميمية
                                    <span className="text-[#7d1745]"> تصنع الفرق</span>
                                </h2>

                                <p className="mt-5 max-w-xl text-base leading-8 text-[#77736d] sm:text-lg">
                                    نقدم مجموعة متكاملة من خدمات التصميم الداخلي
                                    والديكور لنمنح كل مساحة طابعًا خاصًا يجمع
                                    بين الأناقة والراحة والعملية.
                                </p>
                            </div>
                        </Reveal>

                        <Reveal direction="left" delay={150}>
                            <a
                                href="#contact"
                                className="group inline-flex shrink-0 items-center gap-3 text-sm font-semibold text-[#111111] transition-colors duration-300 hover:text-[#7d1745]"
                            >
                                <span>تحدث معنا عن مشروعك</span>
                                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 transition-all duration-300 group-hover:border-[#7d1745] group-hover:bg-[#7d1745] group-hover:text-white">
                                    <ArrowLeft size={16} className="transition-transform duration-300 group-hover:-translate-x-1" />
                                </span>
                            </a>
                        </Reveal>
                    </div>

                    {/* Services Grid */}
                    <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
                        {servicesWithDetails.map((service, index) => (
                            <Reveal key={service.id} direction="up" delay={index * 70} duration={650}>
                                <ServiceCard
                                    number={String(service.id).padStart(2, '0')}
                                    title={service.title}
                                    description={service.description}
                                    icon={service.icon}
                                    accent={service.accent || "gold"}
                                    onClick={() => handleServiceClick(service)}
                                />
                            </Reveal>
                        ))}
                    </div>

                    {/* Bottom Statement */}
                    <Reveal direction="up" delay={250}>
                        <div className="mt-16 border-t border-black/[0.08] pt-8 lg:mt-20 lg:pt-10">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                                <p className="max-w-3xl text-base font-medium leading-[2] text-[#5f5b56] sm:text-lg sm:leading-[2] lg:text-xl lg:leading-[2]">
                                    كل مشروع له شخصيته الخاصة، لذلك نبدأ دائمًا بفهم
                                    احتياجاتك ثم نبني التصميم حولك.
                                </p>
                                <span className="text-xs font-medium tracking-[0.15em] text-black/30">
                                    ELEGANT HOME • INTERIOR DESIGN
                                </span>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Modal لعرض تفاصيل الخدمة */}
            {selectedService && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
                    <div className="relative max-w-2xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden animate-slide-up">
                        {/* رأس المودال */}
                        <div className="relative bg-gradient-to-r from-[#7d1745] to-[#681139] p-8">
                            <button
                                onClick={closeModal}
                                className="absolute top-4 right-4 rounded-full bg-white/20 p-2 text-white transition-all duration-300 hover:bg-white/30 hover:scale-110"
                            >
                                <X size={20} />
                            </button>
                            
                            <div className="flex items-center gap-4">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 text-white">
                                    {(() => {
                                        const IconComponent = selectedService.icon;
                                        return <IconComponent size={32} strokeWidth={1.5} />;
                                    })()}
                                </div>
                                <div>
                                    <span className="text-sm font-bold text-[#d8c85a]">
                                        خدمة رقم {String(selectedService.id).padStart(2, '0')}
                                    </span>
                                    <h3 className="text-2xl font-extrabold text-white">
                                        {selectedService.title}
                                    </h3>
                                </div>
                            </div>
                        </div>

                        {/* محتوى المودال */}
                        <div className="p-8 max-h-[60vh] overflow-y-auto">
                            {/* إحصائيات سريعة */}
                            <div className="grid grid-cols-3 gap-4 mb-6">
                                <div className="text-center p-3 rounded-xl bg-[#f8f6f1]">
                                    <span className="block text-2xl font-extrabold text-[#7d1745]">
                                        {selectedService.stats.projects}
                                    </span>
                                    <span className="text-xs text-[#77736d]">مشروع منجز</span>
                                </div>
                                <div className="text-center p-3 rounded-xl bg-[#f8f6f1]">
                                    <span className="block text-2xl font-extrabold text-[#7d1745]">
                                        {selectedService.stats.experience}
                                    </span>
                                    <span className="text-xs text-[#77736d]">خبرة</span>
                                </div>
                                <div className="text-center p-3 rounded-xl bg-[#f8f6f1]">
                                    <span className="block text-2xl font-extrabold text-[#7d1745]">
                                        {selectedService.stats.clients}
                                    </span>
                                    <span className="text-xs text-[#77736d]">عميل سعيد</span>
                                </div>
                            </div>

                            <div className="prose prose-lg max-w-none">
                                <h4 className="text-xl font-bold text-[#111111]">عن الخدمة</h4>
                                <p className="text-[#5f5b56] leading-relaxed">
                                    {selectedService.longDescription}
                                </p>

                                <h4 className="mt-6 text-xl font-bold text-[#111111]">مميزات الخدمة</h4>
                                <ul className="mt-3 space-y-3">
                                    {selectedService.benefits.map((benefit, index) => (
                                        <li key={index} className="flex items-start gap-3 text-[#5f5b56] hover:text-[#111111] transition-colors">
                                            <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7d1745] text-white text-xs font-bold shadow-lg shadow-[#7d1745]/20">
                                                ✓
                                            </span>
                                            <span className="leading-relaxed">{benefit}</span>
                                        </li>
                                    ))}
                                </ul>

                                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                    {/* زر طلب الخدمة - يوجه إلى واتساب */}
                                    <button
                                        onClick={() => {
                                            handleWhatsAppRedirect(selectedService.title);
                                            closeModal();
                                        }}
                                        className="flex-1 rounded-xl bg-[#25D366] px-6 py-3.5 text-center font-bold text-white transition-all duration-300 hover:bg-[#128C7E] hover:shadow-lg hover:shadow-[#25D366]/30 hover:-translate-y-1 flex items-center justify-center gap-2"
                                    >
                                        <svg
                                            className="w-5 h-5"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                                        </svg>
                                        طلب الخدمة عبر واتساب
                                    </button>
                                    <button
                                        onClick={closeModal}
                                        className="flex-1 rounded-xl border border-black/10 px-6 py-3.5 font-bold text-[#111111] transition-all duration-300 hover:bg-black/5"
                                    >
                                        إغلاق
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                @keyframes slide-up {
                    from {
                        opacity: 0;
                        transform: translateY(30px) scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.3s ease-out;
                }
                .animate-slide-up {
                    animation: slide-up 0.4s ease-out;
                }
                .prose ul li::marker {
                    display: none;
                }
            `}</style>
        </>
    );
}

export default ServicesSection;