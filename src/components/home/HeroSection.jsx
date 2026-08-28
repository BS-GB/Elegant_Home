import {
    ArrowLeft,
    ArrowDown,
    Sparkles,
} from "lucide-react";

function HeroSection() {
    return (
        <section
            id="home"
            className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#f8f6f1]
      "
        >
            {/* Background Decorations */}

            <div
                className="
          pointer-events-none
          absolute
          -right-32
          top-20
          h-72
          w-72
          rounded-full
          bg-[#d8c85a]/10
          blur-3xl
        "
            />

            <div
                className="
          pointer-events-none
          absolute
          -left-32
          bottom-0
          h-80
          w-80
          rounded-full
          bg-[#7d1745]/5
          blur-3xl
        "
            />

            {/* Decorative Lines */}

            <div
                className="
          pointer-events-none
          absolute
          right-[8%]
          top-1/2
          hidden
          h-px
          w-32
          bg-[#111111]/10
          lg:block
        "
            />

            <div
                className="
          pointer-events-none
          absolute
          left-[7%]
          top-[30%]
          hidden
          h-24
          w-px
          bg-[#111111]/10
          lg:block
        "
            />

            {/* Main Container */}

            <div
                className="
          relative
          z-10
          mx-auto
          flex
          min-h-screen
          max-w-7xl
          items-center
          px-5
          pb-16
          pt-32
          sm:px-8
          lg:px-10
          lg:pb-20
          lg:pt-32
        "
            >
                <div
                    className="
            grid
            w-full
            items-center
            gap-14
            lg:grid-cols-[0.9fr_1.1fr]
            lg:gap-20
          "
                >

                    {/* =========================
              TEXT CONTENT
          ========================== */}

                    <div
                        className="
              order-2
              max-w-2xl
              lg:order-1
            "
                    >

                        {/* Small Label */}

                        <div
                            className="
                mb-6
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-[#111111]/10
                bg-white/60
                px-4
                py-2
                text-xs
                font-medium
                text-[#7d1745]
                backdrop-blur-sm
                sm:text-sm
              "
                        >
                            <Sparkles size={15} />

                            <span>
                                أناقة تبدأ من التفاصيل
                            </span>
                        </div>

                        {/* Heading */}

                        <h1
                            className="
                text-4xl
                font-bold
                leading-[1.25]
                tracking-tight
                text-[#111111]
                sm:text-5xl
                md:text-6xl
                lg:text-[4.4rem]
              "
                        >
                            نصمم مساحاتك

                            <span
                                className="
                  mt-2
                  block
                  text-[#7d1745]
                "
                            >
                                لتصبح أكثر أناقة
                            </span>
                        </h1>

                        {/* Description */}

                        <p
                            className="
                mt-7
                max-w-xl
                text-base
                leading-8
                text-[#77736d]
                sm:text-lg
              "
                        >
                            متخصصون في ديكور المنازل والتصميم الداخلي
                            بكفاءة عالية، نصنع مساحات تجمع بين الجمال
                            والوظيفة وتعكس ذوقك الخاص.
                        </p>

                        {/* Buttons */}

                        <div
                            className="
                mt-9
                flex
                flex-col
                gap-3
                sm:flex-row
              "
                        >

                            {/* Primary */}

                            <a
                                href="#portfolio"
                                className="
                  group
                  inline-flex
                  items-center
                  justify-center
                  gap-3
                  rounded-full
                  bg-[#111111]
                  px-7
                  py-3.5
                  text-sm
                  font-medium
                  text-white
                  shadow-lg
                  shadow-black/10
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-[#7d1745]
                  hover:shadow-xl
                  hover:shadow-[#7d1745]/20
                "
                            >
                                <span>
                                    استكشف أعمالنا
                                </span>

                                <ArrowLeft
                                    size={18}
                                    className="
                    transition-transform
                    duration-300
                    group-hover:-translate-x-1
                  "
                                />
                            </a>

                            {/* Secondary */}

                            <a
                                href="#contact"
                                className="
                  inline-flex
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#111111]/15
                  bg-white/60
                  px-7
                  py-3.5
                  text-sm
                  font-medium
                  text-[#111111]
                  backdrop-blur-sm
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-[#7d1745]
                  hover:text-[#7d1745]
                "
                            >
                                تواصل معنا
                            </a>
                        </div>

                        {/* Small Statistics */}

                        <div
                            className="
                mt-12
                flex
                flex-wrap
                items-center
                gap-x-8
                gap-y-5
              "
                        >

                            <div>
                                <strong
                                    className="
                    block
                    text-2xl
                    font-bold
                    text-[#111111]
                  "
                                >
                                    01
                                </strong>

                                <span
                                    className="
                    mt-1
                    block
                    text-xs
                    text-[#77736d]
                  "
                                >
                                    تصميم داخلي
                                </span>
                            </div>

                            <div
                                className="
                  h-10
                  w-px
                  bg-[#111111]/10
                "
                            />

                            <div>
                                <strong
                                    className="
                    block
                    text-2xl
                    font-bold
                    text-[#111111]
                  "
                                >
                                    02
                                </strong>

                                <span
                                    className="
                    mt-1
                    block
                    text-xs
                    text-[#77736d]
                  "
                                >
                                    ديكور متكامل
                                </span>
                            </div>

                            <div
                                className="
                  h-10
                  w-px
                  bg-[#111111]/10
                "
                            />

                            <div>
                                <strong
                                    className="
                    block
                    text-2xl
                    font-bold
                    text-[#111111]
                  "
                                >
                                    03
                                </strong>

                                <span
                                    className="
                    mt-1
                    block
                    text-xs
                    text-[#77736d]
                  "
                                >
                                    حلول مخصصة
                                </span>
                            </div>

                        </div>
                    </div>

                    {/* =========================
              VISUAL SIDE
          ========================== */}

                    <div
                        className="
              order-1
              flex
              justify-center
              lg:order-2
              lg:justify-end
            "
                    >
                        <div
                            className="
                relative
                w-full
                max-w-xl
              "
                        >

                            {/* Main Image Placeholder */}

                            <div
                                className="
                  relative
                  aspect-[4/5]
                  overflow-hidden
                  rounded-[2rem]
                  bg-[#e8e2d8]
                  shadow-2xl
                  shadow-black/10
                "
                            >

                                {/* Temporary Visual */}

                                <div
                                    className="
                    absolute
                    inset-0
                    flex
                    items-center
                    justify-center
                    bg-gradient-to-br
                    from-[#eee8dd]
                    via-[#ddd1c3]
                    to-[#c7ad99]
                  "
                                >
                                    <div className="text-center">

                                        <div
                                            className="
                        mx-auto
                        mb-5
                        flex
                        h-20
                        w-20
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-[#111111]/10
                        bg-white/40
                        backdrop-blur-sm
                      "
                                        >
                                            <Sparkles
                                                size={28}
                                                strokeWidth={1.3}
                                                className="text-[#7d1745]"
                                            />
                                        </div>

                                        <p
                                            className="
                        text-sm
                        font-medium
                        text-[#111111]/60
                      "
                                        >
                                            مساحة إبداعية
                                        </p>

                                        <p
                                            className="
                        mt-1
                        text-xs
                        text-[#111111]/40
                      "
                                        >
                                            صورة من أعمالنا قريبًا
                                        </p>

                                    </div>
                                </div>

                                {/* Image Overlay */}

                                <div
                                    className="
                    pointer-events-none
                    absolute
                    inset-0
                    bg-gradient-to-t
                    from-black/15
                    via-transparent
                    to-white/10
                  "
                                />

                                {/* Corner Frame */}

                                <div
                                    className="
                    pointer-events-none
                    absolute
                    inset-5
                    rounded-[1.5rem]
                    border
                    border-white/40
                  "
                                />

                            </div>

                            {/* Floating Brand Card */}

                            <div
                                className="
                  absolute
                  -bottom-6
                  right-5
                  rounded-2xl
                  border
                  border-white/60
                  bg-white/90
                  px-5
                  py-4
                  shadow-xl
                  shadow-black/10
                  backdrop-blur-xl
                  sm:right-8
                "
                            >
                                <p
                                    className="
                    text-xs
                    text-[#77736d]
                  "
                                >
                                    البيت الأنيق
                                </p>

                                <p
                                    className="
                    mt-1
                    text-sm
                    font-bold
                    text-[#111111]
                  "
                                >
                                    حيث تبدأ أناقة المكان
                                </p>
                            </div>

                            {/* Gold Decorative Circle */}

                            <div
                                className="
                  absolute
                  -left-5
                  top-16
                  h-10
                  w-10
                  rounded-full
                  border
                  border-[#d8c85a]
                  bg-[#d8c85a]/20
                  sm:-left-7
                "
                            />

                        </div>
                    </div>

                </div>
            </div>

            {/* Scroll Indicator */}

            <a
                href="#about"
                className="
          absolute
          bottom-7
          left-1/2
          hidden
          -translate-x-1/2
          flex-col
          items-center
          gap-2
          text-[#77736d]
          transition-colors
          duration-300
          hover:text-[#7d1745]
          lg:flex
        "
            >
                <span className="text-[10px] tracking-[0.2em]">
                    اكتشف المزيد
                </span>

                <ArrowDown
                    size={17}
                    className="animate-bounce"
                />
            </a>

        </section>
    );
}

export default HeroSection;