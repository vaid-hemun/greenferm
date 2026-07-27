import { motion } from "framer-motion";
import {
  Trees,
  Users,
  HeartHandshake,
  HandHelping,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";

/* ---------------- Counter ---------------- */

const Counter = ({ end, suffix = "+" }) => {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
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
    if (!started) return;

    let current = 0;

    const increment = end / 80;

    const timer = setInterval(() => {
      current += increment;

      if (current >= end) {
        current = end;
        clearInterval(timer);
      }

      setCount(Math.floor(current));
    }, 20);

    return () => clearInterval(timer);
  }, [started, end]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
};

/* ---------------- Data ---------------- */

const impacts = [
  {
    id: 1,
    icon: Trees,
    number: 25,
    title: "Villages Reached",
    description:
      "Supporting rural communities through sustainable environmental initiatives.",
  },
  {
    id: 2,
    icon: Users,
    number: 1500,
    title: "Women Empowered",
    description:
      "Awareness programs encouraging education, leadership and equality.",
  },
  {
    id: 3,
    icon: HeartHandshake,
    number: 5000,
    title: "Lives Impacted",
    description:
      "Creating meaningful change through health, environment and social welfare.",
  },
  {
    id: 4,
    icon: HandHelping,
    number: 50,
    title: "Awareness Programs",
    description:
      "Organized campaigns focused on environmental and community development.",
  },
];

const Impact = () => {
  return (
    <section className="relative overflow-hidden bg-[#F7FCF8] py-24">

      {/* Background Blur */}

      <div className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-green-100 blur-3xl opacity-60" />

      <div className="absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-lime-100 blur-3xl opacity-60" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >

          <span className="inline-flex rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">

            Our Impact

          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight text-slate-900 lg:text-6xl">

            Growing Hope,
            <span className="text-green-700">
              {" "}Changing Lives
            </span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">

            Every awareness campaign, community visit and volunteer effort
            contributes to creating a healthier environment and empowering
            communities across Odisha.

          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {impacts.map((item, index) => {

            const Icon = item.icon;

            return (

              <motion.div
                key={item.id}
                initial={{ opacity:0,y:60 }}
                whileInView={{ opacity:1,y:0 }}
                transition={{
                  duration:.6,
                  delay:index*.12,
                }}
                viewport={{ once:true }}
                whileHover={{
                  y:-10,
                }}
                className="group rounded-[28px] border border-green-100 bg-white p-8 shadow-md transition-all duration-500 hover:shadow-2xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 transition duration-300 group-hover:bg-green-700">

                  <Icon
                    size={30}
                    className="text-green-700 transition duration-300 group-hover:text-white"
                  />

                </div>

                <h3 className="mt-8 text-5xl font-black text-green-700">

                  <Counter end={item.number} />

                </h3>

                <h4 className="mt-4 text-xl font-bold text-slate-900">

                  {item.title}

                </h4>

                <p className="mt-4 leading-7 text-gray-600">

                  {item.description}

                </p>

              </motion.div>

            );

          })}

        </div>
                {/* Bottom CTA */}

        

      </div>

    </section>
  );
};

export default Impact;