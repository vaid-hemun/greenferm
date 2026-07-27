import { motion } from "framer-motion";
import {
  Leaf,
  Recycle,
  HeartHandshake,
  Globe2,
} from "lucide-react";

import AnimatedCounter from "../common/AnimatedCounter";

const stats = [
  {
    id: 1,
    icon: Leaf,
    end: 12000,
    suffix: "+",
    label: "Trees Planted",
  },
  {
    id: 2,
    icon: Recycle,
    end: 85,
    suffix: "",
    label: "Tons Waste Removed",
  },
  {
    id: 3,
    icon: HeartHandshake,
    end: 3200,
    suffix: "",
    label: "Volunteers",
  },
  {
    id: 4,
    icon: Globe2,
    end: 40,
    suffix: "",
    label: "Countries Reached",
  },
];

const HeroStats = () => {
  return (
    <section className="relative overflow-hidden bg-[#1E5A34] py-14 md:py-16">

      <div className="absolute inset-0 bg-gradient-to-r from-[#184B2A] via-[#1E5A34] to-[#184B2A]" />

      <div className="relative max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className={`
                  flex flex-col items-center
                  justify-center
                  py-8
                  text-center

                  ${
                    index !== stats.length - 1
                      ? "lg:border-r lg:border-white/10"
                      : ""
                  }

                  ${
                    index === 0 || index === 2
                      ? "border-r border-white/10 lg:border-r"
                      : ""
                  }

                  ${
                    index < 2
                      ? "border-b border-white/10 lg:border-b-0"
                      : ""
                  }
                `}
              >
                <h2 className="text-4xl md:text-5xl font-extrabold text-lime-300">

                  <AnimatedCounter
                    end={item.end}
                    suffix={item.suffix}
                  />

                </h2>

                <div className="mt-4 flex items-center gap-2">

                  <Icon
                    size={18}
                    className="text-lime-300"
                  />

                  <span className="uppercase text-xs md:text-sm tracking-wider text-white font-semibold">
                    {item.label}
                  </span>

                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
};

export default HeroStats;