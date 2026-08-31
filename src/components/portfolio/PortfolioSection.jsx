import { useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";

import ProjectCard from "../cards/ProjectCard";
import PortfolioLightbox from "./PortfolioLightbox";
import Reveal from "../common/Reveal";

function PortfolioSection() {
    const [activeCategory, setActiveCategory] = useState("الكل");
    const [selectedProject, setSelectedProject] = useState(null);

    // إنشاء مشاريع من الصور الموجودة في public/images
    const imageProjects = useMemo(() => {
        const projectsArray = [];
        
        // إنشاء 21 مشروع من الصور
        for (let i = 1; i <= 21; i++) {
            let category = "";
            let title = "";
            let description = "";
            
            // توزيع المشاريع على فئات مختلفة
            if (i <= 7) {
                category = "تصميم داخلي";
                title = `تصميم داخلي ${i}`;
                description = "تصميم داخلي عصري يجمع بين الأناقة والراحة";
            } else if (i <= 14) {
                category = "ديكور";
                title = `ديكور ${i - 7}`;
                description = "ديكورات فاخرة تضيف لمسة جمالية للمساحة";
            } else {
                category = "مطابخ";
                title = `مطبخ ${i - 14}`;
                description = "تصميم مطابخ عصرية تجمع بين الجمال والوظائف";
            }
            
            projectsArray.push({
                id: i,
                title: title,
                category: category,
                description: description,
                image: `/images/${i}.jpg`,
                images: [
                    `/images/${i}.jpg`,
                    `/images/${i}.jpg`,
                    `/images/${i}.jpg`,
                ],
            });
        }
        
        return projectsArray;
    }, []);

    // فئات محددة فقط
    const categories = ["الكل", "تصميم داخلي", "ديكور", "مطابخ"];

    const filteredProjects = useMemo(() => {
        if (activeCategory === "الكل") {
            return imageProjects;
        }
        return imageProjects.filter((project) => project.category === activeCategory);
    }, [activeCategory, imageProjects]);

    const openProject = (project) => {
        setSelectedProject(project);
    };

    const closeProject = () => {
        setSelectedProject(null);
    };

    const showNext = () => {
        if (!selectedProject) return;
        const currentIndex = imageProjects.findIndex((project) => project.id === selectedProject.id);
        const nextIndex = (currentIndex + 1) % imageProjects.length;
        setSelectedProject(imageProjects[nextIndex]);
    };

    const showPrevious = () => {
        if (!selectedProject) return;
        const currentIndex = imageProjects.findIndex((project) => project.id === selectedProject.id);
        const previousIndex = (currentIndex - 1 + imageProjects.length) % imageProjects.length;
        setSelectedProject(imageProjects[previousIndex]);
    };

    return (
        <>
            <section
                id="portfolio"
                className="relative overflow-hidden bg-white py-24 sm:py-28 lg:py-32"
            >
                {/* Decorative Background */}
                <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#7d1745]/5 blur-[150px]" />
                <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[#d8c85a]/5 blur-[130px]" />

                <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                    {/* Header */}
                    <Reveal direction="right">
                        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                            <div className="max-w-2xl">
                                <div className="mb-5 inline-flex items-center gap-2 text-sm font-bold text-[#7d1745]">
                                    <span className="h-px w-8 bg-[#7d1745]" />
                                    <span>أعمالنا</span>
                                </div>

                                <h2 className="text-3xl font-extrabold leading-[1.4] tracking-tight text-[#111111] sm:text-4xl lg:text-5xl">
                                    مساحات صممناها
                                    <span className="text-[#7d1745]"> بأناقة</span>
                                </h2>

                                <p className="mt-5 max-w-2xl text-base font-medium leading-[2] text-[#5f5b56] sm:text-lg lg:text-xl">
                                    نستعرض مجموعة من أعمالنا في التصميم الداخلي والديكور، حيث نمنح كل مساحة
                                    شخصية خاصة تجمع بين الجمال والراحة.
                                </p>
                            </div>

                            <a
                                href="#contact"
                                className="group inline-flex shrink-0 items-center gap-3 text-sm font-bold text-[#111111] transition-colors duration-300 hover:text-[#7d1745]"
                            >
                                <span>لديك مشروع؟</span>
                                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 transition-all duration-300 group-hover:border-[#7d1745] group-hover:bg-[#7d1745] group-hover:text-white">
                                    <ArrowLeft
                                        size={16}
                                        className="transition-transform duration-300 group-hover:-translate-x-1"
                                    />
                                </span>
                            </a>
                        </div>
                    </Reveal>

                    {/* Categories */}
                    <Reveal direction="up" delay={100}>
                        <div className="mt-10 flex flex-wrap gap-3 lg:mt-14">
                            {categories.map((category) => {
                                const isActive = category === activeCategory;
                                return (
                                    <button
                                        key={category}
                                        type="button"
                                        onClick={() => setActiveCategory(category)}
                                        className={`relative px-6 py-3 text-sm font-bold transition-all duration-300 rounded-full ${
                                            isActive
                                                ? "bg-[#7d1745] text-white shadow-lg shadow-[#7d1745]/30 scale-105"
                                                : "bg-[#f8f6f1] text-[#5f5b56] hover:bg-[#7d1745]/10 hover:text-[#7d1745] hover:scale-105"
                                        }`}
                                    >
                                        {category}
                                        {isActive && (
                                            <span className="absolute -top-1 -right-1 flex h-4 w-4">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d8c85a] opacity-75" />
                                                <span className="relative inline-flex rounded-full h-4 w-4 bg-[#d8c85a]" />
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </Reveal>

                    {/* Projects Grid مع تحسين الأداء */}
                    <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
                        {filteredProjects.map((project, index) => (
                            <Reveal key={project.id} direction="up" delay={index * 60} duration={600}>
                                <div
                                    className="group relative overflow-hidden rounded-2xl bg-[#f8f6f1] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#7d1745]/10 cursor-pointer"
                                    onClick={() => openProject(project)}
                                >
                                    {/* صورة مع تحسين الأداء */}
                                    <div className="relative aspect-[4/3] overflow-hidden bg-[#e8e4de]">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            loading="lazy"
                                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                            style={{
                                                imageRendering: 'auto',
                                                backfaceVisibility: 'hidden',
                                                WebkitBackfaceVisibility: 'hidden',
                                            }}
                                        />
                                        
                                        {/* Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                                        
                                        {/* معلومات المشروع */}
                                        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-6 transition-all duration-500 group-hover:translate-y-0 opacity-0 group-hover:opacity-100">
                                            <h3 className="text-lg font-bold text-white">
                                                {project.title}
                                            </h3>
                                            <p className="mt-1 text-sm text-white/80">
                                                {project.category}
                                            </p>
                                        </div>

                                        {/* علامة الفئة */}
                                        <div className="absolute top-4 right-4 rounded-full bg-[#7d1745]/90 backdrop-blur-sm px-3 py-1.5 text-xs font-bold text-white shadow-lg transition-all duration-300 group-hover:scale-105">
                                            {project.category}
                                        </div>

                                        {/* زر العرض */}
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                                            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-[#7d1745] shadow-xl transition-all duration-300 hover:scale-110">
                                                <svg
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    width="24"
                                                    height="24"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    strokeWidth="2"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                >
                                                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                                    <circle cx="12" cy="12" r="3" />
                                                </svg>
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>

                    {/* إحصائيات */}
                    <Reveal direction="up" delay={200}>
                        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 rounded-2xl bg-[#f8f6f1] p-6 lg:p-8">
                            <div className="text-center">
                                <span className="text-2xl font-extrabold text-[#7d1745]">
                                    {imageProjects.length}
                                </span>
                                <p className="mt-1 text-sm font-medium text-[#5f5b56]">
                                    مشروع منجز
                                </p>
                            </div>
                            <div className="hidden h-10 w-px bg-black/10 lg:block" />
                            <div className="text-center">
                                <span className="text-2xl font-extrabold text-[#7d1745]">
                                    {categories.length - 1}
                                </span>
                                <p className="mt-1 text-sm font-medium text-[#5f5b56]">
                                    تصنيفات مختلفة
                                </p>
                            </div>
                            <div className="hidden h-10 w-px bg-black/10 lg:block" />
                            <div className="text-center">
                                <span className="text-2xl font-extrabold text-[#7d1745]">
                                    {filteredProjects.length}
                                </span>
                                <p className="mt-1 text-sm font-medium text-[#5f5b56]">
                                    معروض الآن
                                </p>
                            </div>
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* Lightbox */}
            <PortfolioLightbox
                project={selectedProject}
                projects={imageProjects}
                onClose={closeProject}
                onNext={showNext}
                onPrevious={showPrevious}
            />
        </>
    );
}

export default PortfolioSection;