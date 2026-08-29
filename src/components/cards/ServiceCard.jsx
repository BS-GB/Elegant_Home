import { ArrowLeft } from "lucide-react";

function ServiceCard({
    number,
    title,
    description,
    icon: Icon,
    accent,
}) {
    const accentStyles = {
        gold: {
            icon: "bg-[#d8c85a]/15 text-[#8f8125]",
            hover: "group-hover:bg-[#d8c85a]",
        },

        burgundy: {
            icon: "bg-[#7d1745]/10 text-[#7d1745]",
            hover: "group-hover:bg-[#7d1745]",
        },

        beige: {
            icon: "bg-[#c8ad98]/20 text-[#795f4c]",
            hover: "group-hover:bg-[#c8ad98]",
        },
    };

    const currentAccent = accentStyles[accent] || accentStyles.gold;

    return (
        <article
            className="
  group
  relative
  min-h-[330px]
  overflow-hidden
  rounded-[1.75rem]
  border
  border-black/[0.07]
  bg-white
  p-7
  shadow-[0_8px_35px_rgba(0,0,0,0.035)]
  transition-all
  duration-500
  hover:-translate-y-2
  active:scale-[0.985]
  active:shadow-[0_15px_35px_rgba(0,0,0,0.07)]
  hover:shadow-[0_25px_60px_rgba(0,0,0,0.09)]
  sm:p-8
"
        >
            {/* Background Number */}

            <span
                className="
          pointer-events-none
          absolute
          -left-2
          -top-8
          select-none
          text-[9rem]
          font-bold
          leading-none
          text-black/[0.025]
          transition-all
          duration-500
          group-hover:-translate-y-3
          group-hover:text-black/[0.04]
        "
            >
                {number}
            </span>

            {/* Top Row */}

            <div
                className="
          relative
          z-10
          flex
          items-start
          justify-between
        "
            >
                {/* Icon */}

                <div
                    className={`
            flex
            h-14
            w-14
            items-center
            justify-center
            rounded-2xl
            transition-all
            duration-500
            ${currentAccent.icon}
            ${currentAccent.hover}
            group-hover:scale-105
            group-hover:text-[#111111]
          `}
                >
                    <Icon
                        size={25}
                        strokeWidth={1.5}
                        className="
              transition-transform
              duration-500
              group-hover:rotate-[-8deg]
            "
                    />
                </div>

                {/* Number */}

                <span
                    className="
            text-xs
            font-semibold
            tracking-[0.15em]
            text-black/30
          "
                >
                    {number}
                </span>
            </div>

            {/* Content */}

            <div
                className="
          relative
          z-10
          mt-10
        "
            >
                <h3
                    className="
            text-xl
            font-bold
            text-[#111111]
            transition-colors
            duration-300
            group-hover:text-[#7d1745]
          "
                >
                    {title}
                </h3>

                <p
                    className="
            mt-4
            text-sm
            leading-7
            text-[#77736d]
          "
                >
                    {description}
                </p>
            </div>

            {/* Bottom Link */}

            <div
                className="
          absolute
          bottom-7
          left-7
          right-7
          flex
          items-center
          justify-between
          sm:bottom-8
          sm:left-8
          sm:right-8
        "
            >
                <span
                    className="
            h-px
            w-12
            bg-black/10
            transition-all
            duration-500
            group-hover:w-20
            group-hover:bg-[#7d1745]/50
          "
                />

                <div
                    className="
            flex
            h-10
            w-10
            items-center
            justify-center
            rounded-full
            border
            border-black/10
            text-[#111111]
            transition-all
            duration-500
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
                </div>
            </div>

            {/* Hover Decoration */}

            <div
                className="
          pointer-events-none
          absolute
          -bottom-16
          -left-16
          h-32
          w-32
          rounded-full
          bg-[#d8c85a]/10
          blur-2xl
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
            />
        </article>
    );
}

export default ServiceCard;