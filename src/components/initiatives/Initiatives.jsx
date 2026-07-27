import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const initiatives = [
  {
    id: 1,
    badge: "Environment",
    title: "Environmental Sustainability",
    description:
      "Promoting environmental conservation through awareness campaigns, eco-friendly practices, and sustainable community participation.",
    image: "/images/initiatives/environment.jpg",
    link: "/initiatives#environment",
  },
  {
    id: 2,
    badge: "Women",
    title: "Women Empowerment",
    description:
      "Empowering women through education, leadership development, awareness programs, and equal opportunities.",
    image: "/images/initiatives/women.jpg",
    link: "/initiatives#women",
  },
  {
    id: 3,
    badge: "Health",
    title: "Health Awareness",
    description:
      "Conducting awareness campaigns and health initiatives that improve the well-being of women and children.",
    image: "/images/initiatives/health.jpg",
    link: "/initiatives#health",
  },
  {
    id: 4,
    badge: "Community",
    title: "Community Engagement",
    description:
      "Working closely with rural communities to identify challenges and create long-term sustainable solutions.",
    image: "/images/initiatives/community.jpg",
    link: "/initiatives#community",
  },
];

const Initiatives = () => {
  return (
    <section className="relative overflow-hidden bg-[#F8FBF8] py-24">

      {/* Background Blur */}
      <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-green-100 blur-3xl opacity-50" />
      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-lime-100 blur-3xl opacity-50" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >

          <span className="inline-flex rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">

            Our Key Initiatives

          </span>

          <h2 className="mt-6 text-4xl font-black leading-tight text-slate-900 lg:text-5xl">

            Creating Lasting Impact
            <span className="text-green-700"> Together</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">

            Greenfems Foundation works at the grassroots level to create
            sustainable change through environmental conservation,
            women empowerment, health awareness, and community engagement.

          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {initiatives.map((item, index) => (

            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .6,
                delay: index * .15,
              }}
              whileHover={{
                y: -12,
              }}
              className="group overflow-hidden rounded-[28px] bg-white shadow-lg transition-all duration-500 hover:shadow-2xl"
            >

              {/* Image */}

              <div className="relative overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
                />

                {/* Overlay */}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-80" />

                {/* Badge */}

                <span className="absolute left-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-green-700">

                  {item.badge}

                </span>

              </div>

              {/* Content */}

              <div className="p-7">

                <h3 className="text-2xl font-bold text-slate-900">

                  {item.title}

                </h3>

                <p className="mt-4 leading-8 text-gray-600">

                  {item.description}

                </p>

                <Link
                  to={item.link}
                  className="mt-7 inline-flex items-center gap-2 font-semibold text-green-700 transition-all duration-300 group-hover:gap-4"
                >

                  Explore Initiative

                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300"
                  />

                </Link>

              </div>
                            {/* Bottom Divider */}

              <div className="mx-7 h-px bg-gray-100"></div>

              {/* Mini Footer */}

              <div className="flex items-center justify-between px-7 py-5">

                <span className="text-sm font-medium text-gray-500">
                  Greenfems Foundation
                </span>

                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                  Learn More
                </span>

              </div>

            </motion.div>

          ))}

        </div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="relative mt-24 overflow-hidden rounded-[36px] bg-gradient-to-r from-[#155D36] via-[#1B7A45] to-[#155D36] p-10 md:p-14"
        >

          {/* Decorative Blur */}

          <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full bg-lime-300/20 blur-3xl" />

          <div className="absolute -right-16 bottom-0 h-64 w-64 rounded-full bg-green-300/20 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-8 lg:flex-row">

            <div className="max-w-2xl">

              <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-green-100">
                Join Our Mission
              </span>

              <h3 className="mt-5 text-3xl font-black leading-tight text-white md:text-5xl">

                Together We Can Build
                <br />
                A Better Tomorrow.

              </h3>

              <p className="mt-6 text-lg leading-8 text-green-100">

                Every contribution creates lasting impact.
                Support Greenfems Foundation in protecting nature,
                empowering women and strengthening communities.

              </p>

            </div>

            <div className="flex flex-col gap-4 sm:flex-row">

              <Link to="/volunteer">

                <button className="rounded-full bg-white px-8 py-4 font-semibold text-green-700 transition-all duration-300 hover:scale-105 hover:shadow-xl">

                  Become a Volunteer

                </button>

              </Link>

              <Link to="/donate">

                <button className="rounded-full border border-white/30 bg-transparent px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-green-700">

                  Donate Now

                </button>

              </Link>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default Initiatives;