import { useEffect, useState } from "react";
import {
    ArrowLeft,
    Menu,
    X,
} from "lucide-react";

import { navigationItems } from "../../data/navigation";

import logo from "../../assets/images/logo.png";

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    const handleLinkClick = () => {
        setIsMenuOpen(false);
    };

    return (
        <header
            className={`
        fixed inset-x-0 top-0 z-50
        transition-all duration-500 ease-out
        ${isScrolled
                    ? "bg-white/95 shadow-[0_8px_30px_rgba(0,0,0,0.08)] backdrop-blur-xl"
                    : "bg-transparent"
                }
      `}
        >
            <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
                <nav className="flex h-20 items-center justify-between lg:h-24">

                    {/* Logo */}
                    <a
                        href="#home"
                        onClick={handleLinkClick}
                        className="
              group relative z-50
              flex items-center
              transition-transform duration-300
              hover:scale-[1.02]
            "
                        aria-label="البيت الأنيق للديكور"
                    >
                        <img
                            src={logo}
                            alt="البيت الأنيق للديكور"
                            className="
                h-14 w-auto
                object-contain
                transition-transform duration-500
                group-hover:scale-105
                sm:h-16
                lg:h-[4.5rem]
              "
                        />
                    </a>

                    {/* Desktop Navigation */}
                    <div className="hidden items-center gap-8 lg:flex xl:gap-10">
                        {navigationItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                className="
                  group relative
                  py-2
                  text-sm font-medium
                  text-neutral-800
                  transition-colors duration-300
                  hover:text-[#7d1745]
                "
                            >
                                {item.label}

                                {/* Hover Line */}
                                <span
                                    className="
                    absolute
                    bottom-0 right-0
                    h-[2px] w-0
                    rounded-full
                    bg-[#7d1745]
                    transition-all duration-300
                    group-hover:w-full
                  "
                                />
                            </a>
                        ))}
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden lg:block">
                        <a
                            href="#contact"
                            className="
                group
                inline-flex items-center gap-2
                rounded-full
                bg-[#111111]
                px-6 py-3
                text-sm font-medium text-white
                shadow-lg shadow-black/10
                transition-all duration-300
                hover:-translate-y-0.5
                hover:bg-[#7d1745]
                hover:shadow-xl hover:shadow-[#7d1745]/20
              "
                        >
                            <span>اطلب استشارتك</span>

                            <ArrowLeft
                                size={17}
                                className="
                  transition-transform duration-300
                  group-hover:-translate-x-1
                "
                            />
                        </a>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        className="
              relative z-50
              flex h-11 w-11
              items-center justify-center
              rounded-full
              border border-black/10
              bg-white/80
              text-[#111111]
              backdrop-blur-md
              transition-all duration-300
              hover:bg-[#111111]
              hover:text-white
              lg:hidden
            "
                        aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
                        aria-expanded={isMenuOpen}
                    >
                        {isMenuOpen ? (
                            <X size={21} strokeWidth={1.8} />
                        ) : (
                            <Menu size={21} strokeWidth={1.8} />
                        )}
                    </button>
                </nav>
            </div>

            {/* Mobile Menu */}
            <div
                className={`
          absolute inset-x-0 top-full
          overflow-hidden
          border-t border-black/5
          bg-white/95
          backdrop-blur-xl
          transition-all duration-500
          lg:hidden
          ${isMenuOpen
                        ? "max-h-[500px] opacity-100"
                        : "pointer-events-none max-h-0 opacity-0"
                    }
        `}
            >
                <div className="mx-auto max-w-7xl px-5 pb-6 pt-4">
                    <div className="flex flex-col">

                        {navigationItems.map((item, index) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={handleLinkClick}
                                className="
                  flex items-center justify-between
                  border-b border-black/5
                  py-4
                  text-base font-medium
                  text-neutral-800
                  transition-all duration-300
                  hover:px-2
                  hover:text-[#7d1745]
                "
                                style={{
                                    transitionDelay: `${index * 40}ms`,
                                }}
                            >
                                <span>{item.label}</span>

                                <ArrowLeft
                                    size={17}
                                    className="
                    opacity-40
                    transition-transform duration-300
                  "
                                />
                            </a>
                        ))}

                        <a
                            href="#contact"
                            onClick={handleLinkClick}
                            className="
                mt-5
                flex items-center justify-center gap-2
                rounded-full
                bg-[#111111]
                px-6 py-3.5
                text-sm font-medium text-white
                transition-all duration-300
                hover:bg-[#7d1745]
              "
                        >
                            <span>اطلب استشارتك</span>

                            <ArrowLeft size={17} />
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
}

export default Navbar;