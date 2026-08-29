import { useEffect, useState } from "react";
import { ArrowLeft, Menu, X } from "lucide-react";

import { navigationItems } from "../../data/navigation";
import logo from "../../assets/images/logo.png";

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? "hidden" : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [isMenuOpen]);

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    return (
        <>
            <header
                className={`
          fixed
          inset-x-0
          top-0
          z-50
          transition-all
          duration-500
          ${isScrolled
                        ? "bg-white/90 shadow-[0_10px_40px_rgba(0,0,0,0.07)] backdrop-blur-xl"
                        : "bg-transparent"
                    }
        `}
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
                    <nav
                        className={`
              flex
              items-center
              justify-between
              transition-all
              duration-500
              ${isScrolled
                                ? "h-[72px]"
                                : "h-[82px] lg:h-[92px]"
                            }
            `}
                    >
                        {/* =========================
                LOGO
            ========================== */}

                        <a
                            href="#home"
                            onClick={closeMenu}
                            className="
                group
                relative
                z-[60]
                shrink-0
              "
                            aria-label="البيت الأنيق للديكور"
                        >
                            <img
                                src={logo}
                                alt="البيت الأنيق للديكور"
                                className="
                  h-12
                  w-auto
                  object-contain
                  transition-all
                  duration-500
                  group-hover:scale-[1.03]
                  sm:h-14
                  lg:h-16
                "
                            />
                        </a>

                        {/* =========================
                DESKTOP NAVIGATION
            ========================== */}

                        <div
                            className="
                hidden
                items-center
                gap-7
                lg:flex
                xl:gap-9
              "
                        >
                            {navigationItems.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    className="
                    group
                    relative
                    py-2
                    text-[13px]
                    font-bold
                    text-[#292929]
                    transition-colors
                    duration-300
                    hover:text-[#7d1745]
                    xl:text-sm
                  "
                                >
                                    {item.label}

                                    <span
                                        className="
                      absolute
                      bottom-0
                      right-0
                      h-[2px]
                      w-0
                      rounded-full
                      bg-[#7d1745]
                      transition-all
                      duration-300
                      group-hover:w-full
                    "
                                    />
                                </a>
                            ))}
                        </div>

                        {/* =========================
                DESKTOP BUTTON
            ========================== */}

                        <a
                            href="#contact"
                            className="
                group
                hidden
                items-center
                gap-2
                rounded-full
                bg-[#111111]
                px-5
                py-3
                text-xs
                font-bold
                text-white
                shadow-lg
                shadow-black/10
                transition-all
                duration-300
                hover:-translate-y-1
                hover:bg-[#7d1745]
                hover:shadow-xl
                hover:shadow-[#7d1745]/20
                lg:inline-flex
                xl:px-6
                xl:text-sm
              "
                        >
                            <span>اطلب استشارتك</span>

                            <ArrowLeft
                                size={16}
                                className="
                  transition-transform
                  duration-300
                  group-hover:-translate-x-1
                "
                            />
                        </a>

                        {/* =========================
                MOBILE BUTTON
            ========================== */}

                        <button
                            type="button"
                            onClick={() => setIsMenuOpen((value) => !value)}
                            className="
                relative
                z-[60]
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                border
                border-black/10
                bg-white/85
                text-[#111111]
                shadow-sm
                backdrop-blur-md
                transition-all
                duration-300
                hover:bg-[#111111]
                hover:text-white
                active:scale-90
                lg:hidden
              "
                            aria-label={
                                isMenuOpen
                                    ? "إغلاق القائمة"
                                    : "فتح القائمة"
                            }
                            aria-expanded={isMenuOpen}
                        >
                            <span
                                className="
                  transition-transform
                  duration-300
                "
                            >
                                {isMenuOpen ? (
                                    <X size={20} strokeWidth={1.8} />
                                ) : (
                                    <Menu size={20} strokeWidth={1.8} />
                                )}
                            </span>
                        </button>
                    </nav>
                </div>
            </header>

            {/* =========================
          MOBILE MENU
      ========================== */}

            <div
                className={`
          fixed
          inset-0
          z-40
          bg-[#111111]/30
          backdrop-blur-sm
          transition-all
          duration-500
          lg:hidden
          ${isMenuOpen
                        ? "visible opacity-100"
                        : "invisible opacity-0"
                    }
        `}
                onClick={closeMenu}
            />

            <aside
                className={`
          fixed
          right-0
          top-0
          z-50
          flex
          h-dvh
          w-[88%]
          max-w-sm
          flex-col
          bg-[#f8f6f1]
          px-6
          pb-8
          pt-28
          shadow-2xl
          transition-transform
          duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          lg:hidden
          ${isMenuOpen
                        ? "translate-x-0"
                        : "translate-x-full"
                    }
        `}
            >
                {/* Menu Label */}

                <div className="mb-8">
                    <p
                        className="
              text-xs
              font-bold
              tracking-[0.18em]
              text-[#7d1745]
            "
                    >
                        البيت الأنيق للديكور
                    </p>

                    <div
                        className="
              mt-3
              h-px
              w-12
              bg-[#d8c85a]
            "
                    />
                </div>

                {/* Links */}

                <div className="flex flex-col">
                    {navigationItems.map((item, index) => (
                        <a
                            key={item.href}
                            href={item.href}
                            onClick={closeMenu}
                            className="
                group
                flex
                items-center
                justify-between
                border-b
                border-black/[0.07]
                py-5
                text-lg
                font-bold
                text-[#171717]
                transition-all
                duration-300
                hover:px-2
                hover:text-[#7d1745]
              "
                            style={{
                                transitionDelay: isMenuOpen
                                    ? `${index * 45}ms`
                                    : "0ms",
                            }}
                        >
                            <span>{item.label}</span>

                            <ArrowLeft
                                size={18}
                                className="
                  text-black/30
                  transition-all
                  duration-300
                  group-hover:-translate-x-1
                  group-hover:text-[#7d1745]
                "
                            />
                        </a>
                    ))}
                </div>

                {/* CTA */}

                <a
                    href="#contact"
                    onClick={closeMenu}
                    className="
            group
            mt-auto
            flex
            items-center
            justify-center
            gap-3
            rounded-full
            bg-[#111111]
            px-6
            py-4
            text-sm
            font-bold
            text-white
            transition-all
            duration-300
            hover:bg-[#7d1745]
            active:scale-[0.97]
          "
                >
                    <span>اطلب استشارتك</span>

                    <ArrowLeft
                        size={17}
                        className="
              transition-transform
              duration-300
              group-hover:-translate-x-1
            "
                    />
                </a>
            </aside>
        </>
    );
}

export default Navbar;