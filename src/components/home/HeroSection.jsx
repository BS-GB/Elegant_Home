import {
    ArrowDown,
    ArrowLeft,
    Sparkles,
} from "lucide-react";

import Reveal from "../common/Reveal";

function HeroSection() {
    return (
        <section
            id="home"
            className="
        relative
        min-h-[100svh]
        overflow-hidden
        bg-[#f8f6f1]
      "
        >
            {/* =================================
          BACKGROUND
      ================================== */}

            <div
                className="
          pointer-events-none
          absolute
          -right-40
          top-10
          h-[420px]
          w-[420px]
          rounded-full
          bg-[#d8c85a]/10
          blur-[100px]
        "
            />

            <div
                className="
          pointer-events-none
          absolute
          -left-40
          bottom-0
          h-[420px]
          w-[420px]
          rounded-full
          bg-[#7d1745]/[0.045]
          blur-[110px]
        "
            />

            {/* Fine Grid */}

            <div
                className="
          pointer-events-none
          absolute
          inset-0
          opacity-[0.035]
          [background-image:linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)]
          [background-size:70px_70px]
        "
            />

            {/* =================================
          MAIN
      ================================== */}

            <div
                className="
          relative
          z-10
          mx-auto
          flex
          min-h-[100svh]
          max-w-7xl
          items-center
          px-5
          pb-16
          pt-28
          sm:px-8
          sm:pt-32
          lg:px-10
          lg:pb-20
        "
            >
                <div
                    className="
            grid
            w-full
            items-center
            gap-12
            lg:grid-cols-[0.9fr_1.1fr]
            lg:gap-20
          "
                >

                    {/* =================================
              CONTENT
          ================================== */}

                    <div
                        className="
              order-2
              lg:order-1
            "
                    >
                        <Reveal direction="right">
                            <div className="max-w-2xl">

                                {/* Label */}

                                <div
                                    className="
                    mb-6
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-black/[0.08]
                    bg-white/60
                    px-4
                    py-2
                    text-xs
                    font-bold
                    text-[#7d1745]
                    shadow-sm
                    backdrop-blur-sm
                    sm:text-sm
                  "
                                >
                                    <Sparkles size={14} />

                                    <span>
                                        أناقة تبدأ من التفاصيل
                                    </span>
                                </div>

                                {/* Heading */}

                                <h1
                                    className="
                    text-[2.6rem]
                    font-extrabold
                    leading-[1.35]
                    tracking-[-0.045em]
                    text-[#111111]
                    sm:text-5xl
                    md:text-6xl
                    lg:text-[4.3rem]
                    xl:text-[4.7rem]
                  "
                                >
                                    نصمم مساحاتك

                                    <span
                                        className="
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
                    mt-6
                    max-w-xl
                    text-[15px]
                    font-medium
                    leading-[2]
                    text-[#716d68]
                    sm:text-base
                    lg:text-lg
                  "
                                >
                                    متخصصون في ديكور المنازل والتصميم الداخلي
                                    بكفاءة عالية، نصنع مساحات تجمع بين الجمال
                                    والراحة والوظيفة وتعكس ذوقك الخاص.
                                </p>

                                {/* Buttons */}

                                <div
                                    className="
                    mt-8
                    flex
                    flex-col
                    gap-3
                    sm:flex-row
                  "
                                >
                                    <a
                                        href="#portfolio"
                                        className="
                      group
                      inline-flex
                      min-h-14
                      items-center
                      justify-center
                      gap-3
                      rounded-full
                      bg-[#111111]
                      px-7
                      text-sm
                      font-bold
                      text-white
                      shadow-xl
                      shadow-black/10
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:bg-[#7d1745]
                      hover:shadow-2xl
                      hover:shadow-[#7d1745]/20
                      active:scale-[0.97]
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

                                    <a
                                        href="#contact"
                                        className="
                      inline-flex
                      min-h-14
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-black/10
                      bg-white/60
                      px-7
                      text-sm
                      font-bold
                      text-[#111111]
                      backdrop-blur-sm
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:border-[#7d1745]
                      hover:text-[#7d1745]
                      active:scale-[0.97]
                    "
                                    >
                                        تواصل معنا
                                    </a>
                                </div>

                                {/* Trust Points */}

                                <div
                                    className="
                    mt-10
                    flex
                    flex-wrap
                    items-center
                    gap-x-7
                    gap-y-4
                  "
                                >
                                    <div>
                                        <span
                                            className="
                        block
                        text-xl
                        font-extrabold
                        text-[#111111]
                      "
                                        >
                                            تصميم
                                        </span>

                                        <span
                                            className="
                        text-xs
                        font-medium
                        text-[#716d68]
                      "
                                        >
                                            مدروس بعناية
                                        </span>
                                    </div>

                                    <span
                                        className="
                      hidden
                      h-9
                      w-px
                      bg-black/10
                      sm:block
                    "
                                    />

                                    <div>
                                        <span
                                            className="
                        block
                        text-xl
                        font-extrabold
                        text-[#111111]
                      "
                                        >
                                            أناقة
                                        </span>

                                        <span
                                            className="
                        text-xs
                        font-medium
                        text-[#716d68]
                      "
                                        >
                                            في كل تفصيل
                                        </span>
                                    </div>

                                    <span
                                        className="
                      hidden
                      h-9
                      w-px
                      bg-black/10
                      sm:block
                    "
                                    />

                                    <div>
                                        <span
                                            className="
                        block
                        text-xl
                        font-extrabold
                        text-[#111111]
                      "
                                        >
                                            جودة
                                        </span>

                                        <span
                                            className="
                        text-xs
                        font-medium
                        text-[#716d68]
                      "
                                        >
                                            تليق بمساحتك
                                        </span>
                                    </div>
                                </div>

                            </div>
                        </Reveal>
                    </div>

                    {/* =================================
              VISUAL
          ================================== */}

                    <div
                        className="
              order-1
              lg:order-2
            "
                    >
                        <Reveal
                            direction="left"
                            delay={120}
                        >
                            <div className="relative mx-auto max-w-xl">

                                {/* Main Frame */}

                                <div
                                    className="
                    relative
                    aspect-[4/5]
                    overflow-hidden
                    rounded-[2rem]
                    bg-[#ded4c8]
                    shadow-[0_30px_80px_rgba(0,0,0,0.12)]
                    sm:rounded-[2.5rem]
                  "
                                >
                                    {/* Temporary Interior */}

                                    <div
                                        className="
                      absolute
                      inset-0
                      bg-gradient-to-br
                      from-[#f1ece4]
                      via-[#ded3c5]
                      to-[#bda38c]
                    "
                                    />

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
                      bg-[#bda18a]
                    "
                                    />

                                    {/* Architectural Arch */}

                                    <div
                                        className="
                      absolute
                      bottom-[28%]
                      right-[15%]
                      h-[55%]
                      w-[53%]
                      rounded-t-[12rem]
                      bg-[#d8c85a]/45
                    "
                                    />

                                    <div
                                        className="
                      absolute
                      bottom-[28%]
                      right-[27%]
                      h-[43%]
                      w-[29%]
                      rounded-t-[8rem]
                      bg-white/75
                      shadow-inner
                    "
                                    />

                                    {/* Table */}

                                    <div
                                        className="
                      absolute
                      bottom-[25%]
                      left-[12%]
                      h-3
                      w-[42%]
                      rounded-full
                      bg-[#111111]/80
                    "
                                    />

                                    <div
                                        className="
                      absolute
                      bottom-[15%]
                      left-[23%]
                      h-[11%]
                      w-[3px]
                      bg-[#111111]/60
                    "
                                    />

                                    <div
                                        className="
                      absolute
                      bottom-[15%]
                      left-[49%]
                      h-[11%]
                      w-[3px]
                      bg-[#111111]/60
                    "
                                    />

                                    {/* Decorative Plant */}

                                    <div
                                        className="
                      absolute
                      bottom-[27%]
                      left-[10%]
                    "
                                    >
                                        <div
                                            className="
                        mx-auto
                        h-24
                        w-[3px]
                        bg-[#111111]/50
                      "
                                        />

                                        <div
                                            className="
                        absolute
                        left-1/2
                        top-1/2
                        h-12
                        w-12
                        -translate-x-1/2
                        -translate-y-1/2
                        rounded-full
                        bg-[#7d1745]/30
                        blur-[1px]
                      "
                                        />
                                    </div>

                                    {/* Image Overlay */}

                                    <div
                                        className="
                      absolute
                      inset-0
                      bg-gradient-to-t
                      from-black/15
                      via-transparent
                      to-white/10
                    "
                                    />

                                    {/* Inner Frame */}

                                    <div
                                        className="
                      pointer-events-none
                      absolute
                      inset-5
                      rounded-[1.6rem]
                      border
                      border-white/45
                      sm:inset-6
                    "
                                    />
                                </div>

                                {/* Floating Card */}

                                <div
                                    className="
                    absolute
                    -bottom-5
                    right-4
                    rounded-2xl
                    border
                    border-white/70
                    bg-white/90
                    px-5
                    py-4
                    shadow-2xl
                    shadow-black/10
                    backdrop-blur-xl
                    sm:right-8
                  "
                                >
                                    <p
                                        className="
                      text-[11px]
                      font-medium
                      text-[#716d68]
                    "
                                    >
                                        البيت الأنيق
                                    </p>

                                    <p
                                        className="
                      mt-1
                      text-sm
                      font-extrabold
                      text-[#111111]
                    "
                                    >
                                        حيث تبدأ أناقة المكان
                                    </p>
                                </div>

                                {/* Gold Accent */}

                                <div
                                    className="
                    absolute
                    -left-3
                    top-14
                    h-10
                    w-10
                    rounded-full
                    border
                    border-[#d8c85a]
                    bg-[#d8c85a]/20
                    sm:-left-5
                  "
                                />

                                {/* Vertical Label */}

                                <div
                                    className="
                    absolute
                    -left-3
                    top-1/2
                    hidden
                    -translate-y-1/2
                    -rotate-90
                    text-[9px]
                    font-bold
                    tracking-[0.25em]
                    text-black/25
                    lg:block
                  "
                                >
                                    ELEGANT HOME
                                </div>

                            </div>
                        </Reveal>
                    </div>

                </div>
            </div>

            {/* =================================
          SCROLL INDICATOR
      ================================== */}

            <a
                href="#about"
                className="
          absolute
          bottom-6
          left-1/2
          hidden
          -translate-x-1/2
          flex-col
          items-center
          gap-2
          text-[#716d68]
          transition-colors
          duration-300
          hover:text-[#7d1745]
          lg:flex
        "
            >
                <span
                    className="
            text-[9px]
            font-bold
            tracking-[0.2em]
          "
                >
                    اكتشف المزيد
                </span>

                <ArrowDown
                    size={16}
                    className="animate-bounce"
                />
            </a>
        </section>
    );
}

export default HeroSection;