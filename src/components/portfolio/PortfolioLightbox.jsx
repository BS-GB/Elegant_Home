import { useEffect } from "react";
import {
    ChevronLeft,
    ChevronRight,
    X,
} from "lucide-react";

function PortfolioLightbox({
    project,
    projects,
    onClose,
    onNext,
    onPrevious,
}) {
    useEffect(() => {
        if (!project) return;

        const handleKeyDown = (event) => {
            if (event.key === "Escape") {
                onClose();
            }

            if (event.key === "ArrowLeft") {
                onNext();
            }

            if (event.key === "ArrowRight") {
                onPrevious();
            }
        };

        document.addEventListener(
            "keydown",
            handleKeyDown
        );

        const originalOverflow =
            document.body.style.overflow;

        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener(
                "keydown",
                handleKeyDown
            );

            document.body.style.overflow =
                originalOverflow;
        };
    }, [project, onClose, onNext, onPrevious]);

    if (!project) {
        return null;
    }

    const currentIndex = projects.findIndex(
        (item) => item.id === project.id
    );

    return (
        <div
            className="
        fixed
        inset-0
        z-[100]
        flex
        items-center
        justify-center
        bg-[#111111]/90
        p-4
        backdrop-blur-md
        animate-[lightboxFade_300ms_ease-out]
        sm:p-8
      "
            onClick={onClose}
        >
            {/* Close */}

            <button
                type="button"
                onClick={onClose}
                className="
          absolute
          right-4
          top-4
          z-20
          flex
          h-12
          w-12
          items-center
          justify-center
          rounded-full
          border
          border-white/20
          bg-white/10
          text-white
          backdrop-blur-md
          transition-all
          duration-300
          hover:rotate-90
          hover:bg-white
          hover:text-[#111111]
          active:scale-90
          sm:right-7
          sm:top-7
        "
                aria-label="إغلاق الصورة"
            >
                <X size={21} />
            </button>

            {/* Previous */}

            {projects.length > 1 && (
                <button
                    type="button"
                    onClick={(event) => {
                        event.stopPropagation();
                        onPrevious();
                    }}
                    className="
            absolute
            right-3
            top-1/2
            z-20
            flex
            h-11
            w-11
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-white/20
            bg-white/10
            text-white
            backdrop-blur-md
            transition-all
            duration-300
            hover:-translate-y-1/2
            hover:bg-white
            hover:text-[#111111]
            active:scale-90
            sm:right-8
            sm:h-12
            sm:w-12
          "
                    aria-label="المشروع السابق"
                >
                    <ChevronRight size={22} />
                </button>
            )}

            {/* Next */}

            {projects.length > 1 && (
                <button
                    type="button"
                    onClick={(event) => {
                        event.stopPropagation();
                        onNext();
                    }}
                    className="
            absolute
            left-3
            top-1/2
            z-20
            flex
            h-11
            w-11
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-white/20
            bg-white/10
            text-white
            backdrop-blur-md
            transition-all
            duration-300
            hover:-translate-y-1/2
            hover:bg-white
            hover:text-[#111111]
            active:scale-90
            sm:left-8
            sm:h-12
            sm:w-12
          "
                    aria-label="المشروع التالي"
                >
                    <ChevronLeft size={22} />
                </button>
            )}

            {/* Image Container */}

            <div
                className="
          relative
          flex
          max-h-[88vh]
          max-w-[92vw]
          flex-col
          items-center
          animate-[lightboxImage_450ms_cubic-bezier(0.22,1,0.36,1)]
        "
                onClick={(event) => event.stopPropagation()}
            >
                <div
                    className="
            overflow-hidden
            rounded-2xl
            bg-black/20
            shadow-[0_30px_100px_rgba(0,0,0,0.5)]
            sm:rounded-3xl
          "
                >
                    <img
                        src={project.image}
                        alt={project.title}
                        className="
              max-h-[72vh]
              max-w-[92vw]
              object-contain
              sm:max-h-[76vh]
            "
                    />
                </div>

                {/* Details */}

                <div
                    className="
            mt-4
            flex
            w-full
            max-w-2xl
            items-center
            justify-between
            gap-4
            text-white
          "
                >
                    <div>
                        <span
                            className="
                text-xs
                font-bold
                text-[#d8c85a]
              "
                        >
                            {project.category}
                        </span>

                        <h3
                            className="
                mt-1
                text-base
                font-extrabold
                sm:text-xl
              "
                        >
                            {project.title}
                        </h3>
                    </div>

                    <span
                        className="
              shrink-0
              text-xs
              font-medium
              text-white/50
            "
                    >
                        {currentIndex + 1} / {projects.length}
                    </span>
                </div>
            </div>
        </div>
    );
}

export default PortfolioLightbox;