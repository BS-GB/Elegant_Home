import { ArrowLeft } from "lucide-react";

import { services } from "../../data/services";
import ServiceCard from "../cards/ServiceCard";
import Reveal from "../common/Reveal";

function ServicesSection() {
    return (
        <section
            id="services"
            className="
        relative
        overflow-hidden
        bg-[#f8f6f1]
        py-24
        sm:py-28
        lg:py-32
      "
        >
            {/* Decorative Elements */}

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
          -left-40
          bottom-0
          h-96
          w-96
          rounded-full
          bg-[#7d1745]/[0.035]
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

                {/* Header */}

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

                    <Reveal direction="right">
                        <div className="max-w-2xl">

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
                                    خدماتنا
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
                                حلول تصميمية
                                <span className="text-[#7d1745]">
                                    {" "}تصنع الفرق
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
                                نقدم مجموعة متكاملة من خدمات التصميم الداخلي
                                والديكور لنمنح كل مساحة طابعًا خاصًا يجمع
                                بين الأناقة والراحة والعملية.
                            </p>

                        </div>
                    </Reveal>

                    {/* Header CTA */}

                    <Reveal
                        direction="left"
                        delay={150}
                    >
                        <a
                            href="#contact"
                            className="
                group
                inline-flex
                shrink-0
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
                                تحدث معنا عن مشروعك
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
                    </Reveal>

                </div>

                {/* Services Grid */}

                <div
                    className="
            mt-14
            grid
            gap-5
            sm:grid-cols-2
            lg:mt-20
            lg:grid-cols-3
            xl:grid-cols-4
          "
                >

                    {services.map((service, index) => (
                        <Reveal
                            key={service.id}
                            direction="up"
                            delay={index * 70}
                            duration={650}
                        >
                            <ServiceCard
                                number={service.number}
                                title={service.title}
                                description={service.description}
                                icon={service.icon}
                                accent={service.accent}
                            />
                        </Reveal>
                    ))}

                </div>

                {/* Bottom Statement */}

                <Reveal
                    direction="up"
                    delay={250}
                >
                    <div
                        className="
              mt-16
              border-t
              border-black/[0.08]
              pt-8
              lg:mt-20
              lg:pt-10
            "
                    >
                        <div
                            className="
                flex
                flex-col
                gap-4
                sm:flex-row
                sm:items-center
                sm:justify-between
              "
                        >

                            <p
                                className="
    max-w-3xl
    text-base
    font-medium
    leading-[2]
    text-[#5f5b56]
    sm:text-lg
    sm:leading-[2]
    lg:text-xl
    lg:leading-[2]
  "
                            >
                                كل مشروع له شخصيته الخاصة، لذلك نبدأ دائمًا بفهم
                                احتياجاتك ثم نبني التصميم حولك.
                            </p>
                            <span
                                className="
                  text-xs
                  font-medium
                  tracking-[0.15em]
                  text-black/30
                "
                            >
                                ELEGANT HOME • INTERIOR DESIGN
                            </span>

                        </div>
                    </div>
                </Reveal>

            </div>
        </section>
    );
}

export default ServicesSection;