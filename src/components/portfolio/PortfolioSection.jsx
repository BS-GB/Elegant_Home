import { useMemo, useState } from "react";
import { ArrowLeft } from "lucide-react";

import { projects } from "../../data/projects";
import ProjectCard from "../cards/ProjectCard";
import PortfolioLightbox from "./PortfolioLightbox";
import Reveal from "../common/Reveal";

function PortfolioSection() {
    const [activeCategory, setActiveCategory] =
        useState("الكل");

    const [selectedProject, setSelectedProject] =
        useState(null);

    const categories = [
        "الكل",
        ...new Set(
            projects.map((project) => project.category)
        ),
    ];

    const filteredProjects = useMemo(() => {
        if (activeCategory === "الكل") {
            return projects;
        }

        return projects.filter(
            (project) =>
                project.category === activeCategory
        );
    }, [activeCategory]);

    const openProject = (project) => {
        setSelectedProject(project);
    };

    const closeProject = () => {
        setSelectedProject(null);
    };

    const showNext = () => {
        if (!selectedProject) return;

        const currentIndex = projects.findIndex(
            (project) =>
                project.id === selectedProject.id
        );

        const nextIndex =
            (currentIndex + 1) % projects.length;

        setSelectedProject(projects[nextIndex]);
    };

    const showPrevious = () => {
        if (!selectedProject) return;

        const currentIndex = projects.findIndex(
            (project) =>
                project.id === selectedProject.id
        );

        const previousIndex =
            (currentIndex - 1 + projects.length) %
            projects.length;

        setSelectedProject(projects[previousIndex]);
    };

    return (
        <>
            <section
                id="portfolio"
                className="
          relative
          overflow-hidden
          bg-white
          py-24
          sm:py-28
          lg:py-32
        "
            >
                <div
                    className="
            mx-auto
            max-w-7xl
            px-5
            sm:px-8
            lg:px-10
          "
                >
                    {/* Header */}

                    <Reveal direction="right">
                        <div
                            className="
                flex
                flex-col
                justify-between
                gap-8
                lg:flex-row
                lg:items-end
              "
                        >
                            <div className="max-w-2xl">
                                <div
                                    className="
                    mb-5
                    inline-flex
                    items-center
                    gap-2
                    text-sm
                    font-bold
                    text-[#7d1745]
                  "
                                >
                                    <span className="h-px w-8 bg-[#7d1745]" />

                                    <span>
                                        أعمالنا
                                    </span>
                                </div>

                                <h2
                                    className="
                    text-3xl
                    font-extrabold
                    leading-[1.4]
                    tracking-tight
                    text-[#111111]
                    sm:text-4xl
                    lg:text-5xl
                  "
                                >
                                    مساحات صممناها
                                    <span className="text-[#7d1745]">
                                        {" "}بأناقة
                                    </span>
                                </h2>

                                <p
                                    className="
                    mt-5
                    max-w-2xl
                    text-base
                    font-medium
                    leading-[2]
                    text-[#5f5b56]
                    sm:text-lg
                    lg:text-xl
                  "
                                >
                                    نستعرض مجموعة من أعمالنا في التصميم
                                    الداخلي والديكور، حيث نمنح كل مساحة
                                    شخصية خاصة تجمع بين الجمال والراحة.
                                </p>
                            </div>

                            <a
                                href="#contact"
                                className="
                  group
                  inline-flex
                  shrink-0
                  items-center
                  gap-3
                  text-sm
                  font-bold
                  text-[#111111]
                  transition-colors
                  duration-300
                  hover:text-[#7d1745]
                "
                            >
                                <span>
                                    لديك مشروع؟
                                </span>

                                <span
                                    className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-black/10
                    transition-all
                    duration-300
                    group-hover:border-[#7d1745]
                    group-hover:bg-[#7d1745]
                    group-hover:text-white
                  "
                                >
                                    <ArrowLeft
                                        size={16}
                                        className="
                      transition-transform
                      duration-300
                      group-hover:-translate-x-1
                    "
                                    />
                                </span>
                            </a>
                        </div>
                    </Reveal>

                    {/* Categories */}

                    <Reveal
                        direction="up"
                        delay={100}
                    >
                        <div
                            className="
                mt-10
                flex
                gap-2
                overflow-x-auto
                pb-2
                scrollbar-none
                lg:mt-14
              "
                        >
                            {categories.map((category) => {
                                const isActive =
                                    category === activeCategory;

                                return (
                                    <button
                                        key={category}
                                        type="button"
                                        onClick={() =>
                                            setActiveCategory(category)
                                        }
                                        className={`
                      shrink-0
                      rounded-full
                      px-5
                      py-3
                      text-sm
                      font-bold
                      transition-all
                      duration-300
                      active:scale-95
                      ${isActive
                                                ? "bg-[#111111] text-white shadow-lg"
                                                : "border border-black/10 bg-[#f8f6f1] text-[#5f5b56] hover:border-[#7d1745] hover:text-[#7d1745]"
                                            }
                    `}
                                    >
                                        {category}
                                    </button>
                                );
                            })}
                        </div>
                    </Reveal>

                    {/* Projects */}

                    <div
                        className="
              mt-10
              grid
              gap-5
              sm:grid-cols-2
              lg:mt-14
              lg:grid-cols-3
            "
                    >
                        {filteredProjects.map(
                            (project, index) => (
                                <Reveal
                                    key={project.id}
                                    direction="up"
                                    delay={index * 80}
                                    duration={700}
                                >
                                    <ProjectCard
                                        project={project}
                                        onOpen={openProject}
                                    />
                                </Reveal>
                            )
                        )}
                    </div>
                </div>
            </section>

            {/* Lightbox */}

            <PortfolioLightbox
                project={selectedProject}
                projects={projects}
                onClose={closeProject}
                onNext={showNext}
                onPrevious={showPrevious}
            />
        </>
    );
}

export default PortfolioSection;