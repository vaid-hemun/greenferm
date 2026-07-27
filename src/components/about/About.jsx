import { motion } from "framer-motion";
import { ArrowRight, Leaf, HeartHandshake, Globe2 } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: Leaf,
    title: "Environmental Sustainability",
    description:
      "Promoting eco-friendly practices and protecting natural resources through grassroots initiatives.",
  },
  {
    icon: HeartHandshake,
    title: "Women Empowerment",
    description:
      "Supporting women with awareness, education, leadership and community development programs.",
  },
];

const About = () => {
  return (
    <section className="relative overflow-hidden bg-white py-24">
      {/* Background Decorations */}
      <div className="absolute -left-32 top-0 h-72 w-72 rounded-full bg-green-100 blur-3xl opacity-40" />
      <div className="absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-lime-100 blur-3xl opacity-40" />

      <div className="relative mx-auto max-w-7xl px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* LEFT CONTENT */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            viewport={{ once: true }}
          >

            {/* Badge */}

            <div className="inline-flex items-center gap-2 rounded-full bg-green-50 border border-green-200 px-4 py-2 text-green-700 font-semibold text-sm">

              <Leaf size={16} />

              About Greenfems Foundation

            </div>

            <h2 className="mt-6 text-4xl lg:text-6xl font-black leading-tight text-slate-900">

              Creating a
              <span className="text-green-700">
                {" "}Sustainable Future{" "}
              </span>

              Through Community Action

            </h2>

            <p className="mt-8 text-lg leading-9 text-gray-600">

              Greenfems Foundation is a Section 8 non-profit organization
              committed to creating lasting environmental and social impact.
              Through women empowerment, environmental conservation,
              health awareness and grassroots community engagement,
              we work closely with local communities across Odisha
              to build a cleaner, healthier and more sustainable future.

            </p>

            <p className="mt-6 text-lg leading-9 text-gray-600">

              We believe meaningful change begins at the community level.
              By educating, inspiring and empowering individuals,
              we create sustainable solutions that benefit both
              people and nature.

            </p>

            {/* FEATURES */}

            <div className="mt-10 space-y-6">

              {features.map((item, index) => {

                const Icon = item.icon;

                return (

                  <motion.div

                    key={index}

                    whileHover={{ x: 8 }}

                    className="flex gap-5"

                  >

                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100">

                      <Icon
                        size={26}
                        className="text-green-700"
                      />

                    </div>

                    <div>

                      <h3 className="font-bold text-xl text-slate-900">

                        {item.title}

                      </h3>

                      <p className="mt-2 text-gray-600 leading-7">

                        {item.description}

                      </p>

                    </div>

                  </motion.div>

                );

              })}

            </div>

            {/* BUTTON */}

            <Link to="/about">

              <button className="group mt-10 inline-flex items-center gap-3 rounded-full bg-green-700 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-green-800 hover:shadow-xl">

                Read Our Story

                <ArrowRight
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />

              </button>

            </Link>

          </motion.div>

          {/* RIGHT SIDE */}

          <motion.div

            initial={{ opacity:0,x:60 }}

            whileInView={{ opacity:1,x:0 }}

            transition={{ duration:.8 }}

            viewport={{ once:true }}

            className="relative"

          >

            {/* Main Image */}

            <div className="overflow-hidden rounded-[36px] shadow-2xl">

              <img

                src="/images/about/about-hero.jpg"

                alt="Greenfems Foundation"

                className="h-[620px] w-full object-cover transition duration-700 hover:scale-105"

              />

            </div>

            {/* Floating Card */}

            <motion.div

              initial={{ opacity:0,y:40 }}

              whileInView={{ opacity:1,y:0 }}

              transition={{ delay:.3 }}

              viewport={{ once:true }}

              className="absolute -bottom-8 left-8 rounded-3xl bg-white p-6 shadow-2xl"

            >

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100">

                  <Globe2

                    className="text-green-700"

                    size={26}

                  />

                </div>

                <div>

                  <h4 className="font-bold text-lg">

                    Section 8 NGO

                  </h4>

                  <p className="text-gray-500">

                    Serving Communities Since 2025

                  </p>

                </div>

              </div>

            </motion.div>
                        {/* Top Floating Badge */}

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.45 }}
              viewport={{ once: true }}
              className="absolute -top-6 -right-6 hidden lg:block"
            >
              <div className="rounded-3xl bg-white px-6 py-5 shadow-2xl border border-green-100">

                <p className="text-3xl font-black text-green-700">
                  100%
                </p>

                <p className="mt-1 text-sm font-medium text-gray-600">
                  Community Focused
                </p>

              </div>
            </motion.div>

            {/* Bottom Right Badge */}

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              viewport={{ once: true }}
              className="absolute top-8 left-8 hidden md:block"
            >
              <div className="rounded-2xl bg-green-700 px-5 py-4 text-white shadow-xl">

                <p className="text-3xl font-black">
                  Empower
                </p>

                <p className="text-sm uppercase tracking-widest text-green-100">
                  Sustain • Flourish
                </p>

              </div>
            </motion.div>

            {/* Decorative Circle */}

            <div className="absolute -z-10 -bottom-10 -right-10 h-52 w-52 rounded-full bg-lime-200/40 blur-3xl" />

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;