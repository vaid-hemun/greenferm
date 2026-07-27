import { motion } from "framer-motion";

const HeroContent = ({ slide }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="
        relative
        z-30
        max-w-3xl
        pt-24
        lg:pt-10
      "
    >
      {/* Badge */}

      <div className="inline-flex items-center rounded-full border border-lime-400/50 bg-lime-400/15 px-5 py-2 backdrop-blur-md">

        <span className="text-sm font-semibold tracking-wide text-lime-300">
          {slide.badge}
        </span>

      </div>

      {/* Heading */}

      <h1
        className="
          mt-8
          whitespace-pre-line
          text-5xl
          font-black
          leading-[1.05]
          text-white

          sm:text-6xl

          lg:text-7xl

          xl:text-8xl
        "
      >
        {slide.title}
      </h1>

      {/* Description */}

      <p
        className="
          mt-8
          max-w-2xl
          text-base
          leading-8
          text-gray-200

          sm:text-lg
        "
      >
        {slide.description}
      </p>

      {/* Buttons */}

      <div
        className="
          mt-10
          flex
          flex-col
          gap-4

          sm:flex-row
        "
      >
        <button
          className="
            rounded-full
            bg-lime-400
            px-8
            py-4
            text-base
            font-bold
            text-black
            shadow-xl
            transition-all
            duration-300

            hover:scale-105
            hover:bg-lime-300
          "
        >
          {slide.primaryButton}
        </button>

        <button
          className="
            rounded-full
            border
            border-white
            px-8
            py-4
            text-base
            font-semibold
            text-white
            transition-all
            duration-300

            hover:bg-white
            hover:text-black
          "
        >
          {slide.secondaryButton}
        </button>
      </div>

      {/* Small Caption */}

      <p className="mt-8 text-sm tracking-widest uppercase text-gray-300">
        Together • Empower • Transform
      </p>
    </motion.div>
  );
};

export default HeroContent;