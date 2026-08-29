import { Maximize2 } from "lucide-react";

function ProjectCard({ project, onOpen }) {
    return (
        <article
            className="
        group
        relative
        overflow-hidden
        rounded-[1.75rem]
        bg-[#ded4c8]
        shadow-[0_12px_40px_rgba(0,0,0,0.06)]
        transition-all
        duration-700
        hover:-translate-y-2
        hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)]
        active:scale-[0.985]
      "
        >
            {/* Image */}

            <button
                type="button"
                onClick={() => onOpen(project)}
                className="
          relative
          block
          h-[390px]
          w-full
          cursor-zoom-in
          overflow-hidden
          text-right
          sm:h-[430px]
          lg:h-[460px]
        "
                aria-label={`عرض ${project.title} بحجم أكبر`}
            >
                <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="
            h-full
            w-full
            object-cover
            transition-transform
            duration-1000
            ease-[cubic-bezier(0.22,1,0.36,1)]
            group-hover:scale-110
          "
                />

                {/* Overlay */}

                <div
                    className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black/75
            via-black/5
            to-transparent
            opacity-80
            transition-opacity
            duration-500
            group-hover:opacity-100
          "
                />

                {/* Open Icon */}

                <div
                    className="
            absolute
            right-5
            top-5
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            border
            border-white/30
            bg-white/15
            text-white
            opacity-0
            backdrop-blur-md
            transition-all
            duration-500
            group-hover:translate-y-0
            group-hover:opacity-100
            translate-y-2
          "
                >
                    <Maximize2 size={17} strokeWidth={1.7} />
                </div>

                {/* Project Info */}

                <div
                    className="
            absolute
            bottom-0
            right-0
            left-0
            p-6
            text-white
            sm:p-7
          "
                >
                    <span
                        className="
              inline-block
              rounded-full
              bg-white/15
              px-3
              py-1
              text-xs
              font-bold
              backdrop-blur-md
            "
                    >
                        {project.category}
                    </span>

                    <h3
                        className="
              mt-3
              text-xl
              font-extrabold
              transition-transform
              duration-500
              group-hover:-translate-y-1
              sm:text-2xl
            "
                    >
                        {project.title}
                    </h3>
                </div>
            </button>
        </article>
    );
}

export default ProjectCard;