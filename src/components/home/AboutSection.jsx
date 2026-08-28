import {
    ArrowLeft,
    Check,
    Sparkles,
} from "lucide-react";

import Reveal from "../common/Reveal";

function AboutSection() {
    return (
        <section
            id="about"
            className="
        relative
        overflow-hidden
        bg-white
        py-24
        sm:py-28
        lg:py-32
      "
        >
            {/* Decorative Background */}

            <div
                className="
          pointer-events-none
          absolute
          -left-40
          top-20
          h-80
          w-80
          rounded-full
          bg-[#d8c85a]/10
          blur-3xl
        "
            />

            <div
                className="
          pointer-events-none
          absolute
          -right-40
          bottom-0
          h-96
          w-96
          rounded-full
          bg-[#7d1745]/5
          blur-3xl
        "
            />

            {/* Container */}

            <div
                className="
          relative
          z-10
          mx-auto
          max-w-7xl
          px-5
          sm:px-8
          lg:px-10
        "
            >

                {/* Section Heading */}

                <Reveal direction="up">
                    <div className="mb-16 max-w-2xl lg:mb-20">

                        <div
                            className="
                mb-5
                inline-flex
                items-center
                gap-2
                text-sm
                font-medium
                text-[#7d1745]
              "
                        >
                            <span
                                className="
                  h-px
                  w-8
                  bg-[#7d1745]
                "
                            />

                            <span>
                                من نحن
                            </span>
                        </div>

                        <h2
                            className="
                text-3xl
                font-bold
                leading-[1.35]
                tracking-tight
                text-[#111111]
                sm:text-4xl
                lg:text-5xl
              "
                        >
                            نصنع من المساحة
                            <span className="text-[#7d1745]">
                                {" "}مكانًا يليق بك
                            </span>
                        </h2>

                        <p
                            className="
                mt-5
                max-w-xl
                text-base
                leading-8
                text-[#77736d]
                sm:text-lg
              "
                        >
                            في البيت الأنيق للديكور نؤمن أن التصميم الداخلي
                            ليس مجرد اختيار للألوان والأثاث، بل هو صناعة
                            تجربة متكاملة تبدأ من الفكرة وتنتهي بمساحة
                            تعكس شخصيتك وذوقك.
                        </p>
                    </div>
                </Reveal>

                {/* Main Content */}

                <div
                    className="
            grid
            items-center
            gap-14
            lg:grid-cols-2
            lg:gap-20
          "
                >

                    {/* Visual */}

                    <Reveal
                        direction="right"
                        className="order-2 lg:order-1"
                    >
                        <div className="relative mx-auto w-full max-w-xl">

                            {/* Main Frame */}

                            <div
                                className="
                  relative
                  aspect-[4/5]
                  overflow-hidden
                  rounded-[2rem]
                  bg-[#f8f6f1]
                "
                            >

                                {/* Abstract Interior Composition */}

                                <div className="absolute inset-0">

                                    {/* Wall */}

                                    <div
                                        className="
                      absolute
                      inset-x-0
                      top-0
                      h-[72%]
                      bg-[#eee8dd]
                    "
                                    />

                                    {/* Floor */}

                                    <div
                                        className="
                      absolute
                      inset-x-0
                      bottom-0
                      h-[28%]
                      bg-[#c8ad98]/70
                    "
                                    />

                                    {/* Arch */}

                                    <div
                                        className="
                      absolute
                      bottom-[28%]
                      right-[15%]
                      h-[52%]
                      w-[48%]
                      rounded-t-[12rem]
                      bg-[#d8c85a]/50
                    "
                                    />

                                    {/* Interior Shape */}

                                    <div
                                        className="
                      absolute
                      bottom-[28%]
                      right-[27%]
                      h-[42%]
                      w-[28%]
                      rounded-t-[8rem]
                      bg-white/80
                    "
                                    />

                                    {/* Decorative Table */}

                                    <div
                                        className="
                      absolute
                      bottom-[25%]
                      left-[13%]
                      h-3
                      w-[38%]
                      rounded-full
                      bg-[#111111]/80
                    "
                                    />

                                    <div
                                        className="
                      absolute
                      bottom-[15%]
                      left-[25%]
                      h-[11%]
                      w-[3px]
                      bg-[#111111]/60
                    "
                                    />

                                    <div
                                        className="
                      absolute
                      bottom-[15%]
                      left-[48%]
                      h-[11%]
                      w-[3px]
                      bg-[#111111]/60
                    "
                                    />

                                    {/* Plant */}

                                    <div
                                        className="
                      absolute
                      bottom-[28%]
                      left-[10%]
                    "
                                    >
                                        <div
                                            className="
                        mx-auto
                        h-20
                        w-2
                        bg-[#111111]/60
                      "
                                        />

                                        <div
                                            className="
                        h-10
                        w-10
                        rounded-full
                        bg-[#7d1745]/40
                      "
                                        />
                                    </div>

                                </div>

                                {/* Overlay */}

                                <div
                                    className="
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/10
                    via-transparent
                    to-white/10
                  "
                                />

                                {/* Border */}

                                <div
                                    className="
                    pointer-events-none
                    absolute
                    inset-5
                    rounded-[1.5rem]
                    border
                    border-white/50
                  "
                                />

                            </div>

                            {/* Experience Card */}

                            <div
                                className="
                  absolute
                  -bottom-6
                  left-5
                  rounded-2xl
                  bg-[#111111]
                  px-6
                  py-5
                  text-white
                  shadow-xl
                  shadow-black/15
                  sm:left-8
                "
                            >
                                <div className="flex items-center gap-3">

                                    <div
                                        className="
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-full
                      bg-[#d8c85a]
                      text-[#111111]
                    "
                                    >
                                        <Sparkles size={18} />
                                    </div>

                                    <div>
                                        <p className="text-xs text-white/60">
                                            رؤيتنا
                                        </p>

                                        <p className="mt-1 text-sm font-bold">
                                            أناقة تدوم
                                        </p>
                                    </div>

                                </div>
                            </div>

                            {/* Decorative Circle */}

                            <div
                                className="
                  absolute
                  -right-5
                  top-10
                  h-12
                  w-12
                  rounded-full
                  border
                  border-[#d8c85a]
                  bg-[#d8c85a]/20
                "
                            />

                        </div>
                    </Reveal>

                    {/* Content */}

                    <div
                        className="
              order-1
              lg:order-2
            "
                    >

                        <Reveal direction="left">

                            <span
                                className="
                  text-xs
                  font-semibold
                  uppercase
                  tracking-[0.2em]
                  text-[#7d1745]
                "
                            >
                                Elegant Interior
                            </span>

                            <h3
                                className="
                  mt-4
                  text-2xl
                  font-bold
                  leading-[1.5]
                  text-[#111111]
                  sm:text-3xl
                "
                            >
                                كفاءة عالية في التصميم الداخلي
                                <br />
                                <span className="text-[#7d1745]">
                                    وديكور المنازل
                                </span>
                            </h3>

                            <p
                                className="
                  mt-6
                  text-base
                  leading-8
                  text-[#77736d]
                "
                            >
                                نعمل على تحويل الأفكار إلى مساحات متناسقة
                                ومدروسة، مع الاهتمام بكل تفصيل ابتداءً من
                                توزيع المساحات وحتى الألوان والخامات والعناصر
                                الجمالية.
                            </p>

                            {/* Features */}

                            <div className="mt-8 space-y-4">

                                <div className="flex items-start gap-3">

                                    <span
                                        className="
                      mt-1
                      flex
                      h-6
                      w-6
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-[#d8c85a]/20
                      text-[#7d1745]
                    "
                                    >
                                        <Check size={14} />
                                    </span>

                                    <div>
                                        <h4 className="font-semibold text-[#111111]">
                                            تصميم يراعي ذوقك
                                        </h4>

                                        <p className="mt-1 text-sm leading-6 text-[#77736d]">
                                            نبدأ بفهم احتياجاتك وذوقك قبل تصميم المساحة.
                                        </p>
                                    </div>

                                </div>

                                <div className="flex items-start gap-3">

                                    <span
                                        className="
                      mt-1
                      flex
                      h-6
                      w-6
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-[#d8c85a]/20
                      text-[#7d1745]
                    "
                                    >
                                        <Check size={14} />
                                    </span>

                                    <div>
                                        <h4 className="font-semibold text-[#111111]">
                                            تناغم بين الجمال والوظيفة
                                        </h4>

                                        <p className="mt-1 text-sm leading-6 text-[#77736d]">
                                            نهتم بأن يكون التصميم جميلًا وعمليًا في الوقت نفسه.
                                        </p>
                                    </div>

                                </div>

                                <div className="flex items-start gap-3">

                                    <span
                                        className="
                      mt-1
                      flex
                      h-6
                      w-6
                      shrink-0
                      items-center
                      justify-center
                      rounded-full
                      bg-[#d8c85a]/20
                      text-[#7d1745]
                    "
                                    >
                                        <Check size={14} />
                                    </span>

                                    <div>
                                        <h4 className="font-semibold text-[#111111]">
                                            اهتمام بالتفاصيل
                                        </h4>

                                        <p className="mt-1 text-sm leading-6 text-[#77736d]">
                                            لأن التفاصيل الصغيرة هي التي تصنع الفرق.
                                        </p>
                                    </div>

                                </div>

                            </div>

                            {/* CTA */}

                            <a
                                href="#services"
                                className="
                  group
                  mt-9
                  inline-flex
                  items-center
                  gap-3
                  text-sm
                  font-semibold
                  text-[#111111]
                  transition-colors
                  duration-300
                  hover:text-[#7d1745]
                "
                            >
                                <span>
                                    اكتشف خدماتنا
                                </span>

                                <span
                                    className="
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-[#111111]/15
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

                        </Reveal>

                    </div>

                </div>
            </div>
        </section>
    );
}

export default AboutSection;