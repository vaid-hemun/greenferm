import { motion } from "framer-motion";
import {
  Trees,
  Users,
  HeartHandshake,
  HandHelping,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

/* ==========================================
   Counter
========================================== */

const Counter = ({ end, suffix = "+" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStart(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.5,
      }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!start) return;

    let current = 0;

    const increment = end / 90;

    const timer = setInterval(() => {
      current += increment;

      if (current >= end) {
        current = end;
        clearInterval(timer);
      }

      setCount(Math.floor(current));
    }, 20);

    return () => clearInterval(timer);
  }, [start, end]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

/* ==========================================
   Data
========================================== */

const impact = [
  {
    id: 1,
    icon: Trees,
    number: 25,
    title: "Villages Reached",
  },
  {
    id: 2,
    icon: Users,
    number: 1500,
    title: "Women Empowered",
  },
  {
    id: 3,
    icon: HeartHandshake,
    number: 5000,
    title: "Lives Impacted",
  },
  {
    id: 4,
    icon: HandHelping,
    number: 50,
    title: "Awareness Programs",
  },
];

const Impact = () => {
  return (
    <section className="relative overflow-hidden bg-[#F8FCF8] py-28">

      {/* Background Blur */}

      <div className="absolute -left-28 top-10 h-72 w-72 rounded-full bg-green-100 blur-3xl opacity-60" />

      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-lime-100 blur-3xl opacity-60" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="mx-auto max-w-3xl text-center"
        >

          <span className="inline-flex rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">

            Our Impact

          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight text-slate-900 lg:text-6xl">

            Growing Hope,

            <span className="text-green-700">

              {" "}Changing Lives.

            </span>

          </h2>

          <p className="mt-7 text-lg leading-8 text-gray-600">

            Every awareness session, community initiative and volunteer
            effort contributes to building stronger communities and a
            healthier environment across Odisha.

          </p>

        </motion.div>

        {/* Statistics */}

        <div className="mt-24 grid gap-y-16 md:grid-cols-2 xl:grid-cols-4">

          {impact.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.id}
                initial={{
                  opacity: 0,
                  y: 50,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{ once: true }}
                transition={{
                  duration: .6,
                  delay: index * .12,
                }}
                className="relative flex flex-col items-center text-center"
              >

                {/* Icon */}

                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">

                  <Icon
                    size={36}
                    className="text-green-700"
                  />

                </div>

                {/* Number */}

                <h3 className="mt-8 text-5xl font-black text-green-700">

                  <Counter
                    end={item.number}
                  />

                </h3>

                {/* Title */}

                <h4 className="mt-3 text-xl font-bold text-slate-900">

                  {item.title}

                </h4>

                {/* Divider */}

                <div className="mt-8 h-1 w-16 rounded-full bg-green-600" />

              </motion.div>

            );

          })}

        </div>
                {/* Quote Section */}

        <motion.div
          initial={{ opacity: 0, y: 70 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="relative mt-28 overflow-hidden rounded-[40px] bg-gradient-to-r from-[#14532D] via-[#1B5E20] to-[#14532D] px-8 py-16 md:px-16"
        >

          {/* Decorative Blobs */}

          <div className="absolute -left-24 -top-20 h-72 w-72 rounded-full bg-lime-400/10 blur-3xl" />

          <div className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-green-300/10 blur-3xl" />

          <div className="relative mx-auto max-w-4xl text-center">

            <motion.div
              initial={{ scale: 0.8 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold tracking-wide text-green-100">

                Every Action Matters

              </span>
            </motion.div>

            <h3 className="mt-8 text-3xl font-black leading-tight text-white md:text-5xl">

              "Every small act of kindness,
              <br />
              every tree planted,
              <br />
              every life touched,
              <br />
              creates a brighter tomorrow."

            </h3>

            <div className="mx-auto mt-10 h-[2px] w-24 rounded-full bg-lime-400" />

            <p className="mt-8 text-lg font-medium tracking-[0.25em] uppercase text-green-100">

              Greenfems Foundation

            </p>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default Impact;