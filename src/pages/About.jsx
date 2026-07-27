import { motion } from "framer-motion";
import { ChevronDown, Home } from "lucide-react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <>
      {/* ===========================
            ABOUT HERO SECTION
      ============================ */}

      <section className="relative h-[65vh] min-h-[500px] w-full overflow-hidden">

        {/* Background Image */}

        <img
          src="/images/about/about-hero.jpg"
          alt="About Greenfems Foundation"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Overlay */}

        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/65" />

        {/* Content */}

        <div className="relative z-10 flex h-full items-center justify-center px-6">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-4xl text-center"
          >

            {/* Breadcrumb */}

            <div className="mb-6 flex items-center justify-center gap-2 text-sm text-white/90">

              <Home size={16} />

              <Link
                to="/"
                className="transition hover:text-green-300"
              >
                Home
              </Link>

              <span>/</span>

              <span className="text-green-300">
                About
              </span>

            </div>

            {/* Small Heading */}

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: .2 }}
              className="inline-flex rounded-full border border-green-400/40 bg-green-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[3px] text-green-300 backdrop-blur-sm"
            >
              About Greenfems Foundation
            </motion.span>

            {/* Main Heading */}

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: .3 }}
              className="mt-8 text-5xl font-extrabold leading-tight text-white md:text-6xl lg:text-7xl"
            >
              Building a
              <span className="text-green-400"> Greener Tomorrow</span>
              <br />
              Empowering Every Community
            </motion.h1>

            {/* Subtitle */}

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: .45 }}
              className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-200 md:text-xl"
            >
              Greenfems Foundation is dedicated to creating sustainable
              communities through environmental conservation, women
              empowerment, health awareness, and meaningful community
              engagement. Together, we strive to build a future where
              people and nature thrive in harmony.
            </motion.p>

          </motion.div>

        </div>

        {/* Scroll Indicator */}

        <motion.div
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            y: [0, 8, 0],
          }}
          transition={{
            delay: 1,
            duration: 1.8,
            repeat: Infinity,
          }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center text-white"
        >

          <p className="mb-2 text-sm tracking-widest uppercase text-white/80">
            Scroll
          </p>

          <ChevronDown size={28} />

        </motion.div>

      </section>
            {/* =========================================
              OUR STORY
      ========================================== */}

      <section className="relative bg-white py-24 overflow-hidden">

        {/* Background Blur */}

        <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-green-100 blur-3xl opacity-40" />

        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-lime-100 blur-3xl opacity-30" />

        <div className="relative mx-auto max-w-7xl px-6">

          <div className="grid items-center gap-16 lg:grid-cols-2">

            {/* Left Image */}

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >

              <img
                src="/images/about/our-story.jpg"
                alt="Greenfems Foundation"
                className="h-[600px] w-full rounded-[32px] object-cover shadow-2xl"
              />

              {/* Floating Card */}

              <div className="absolute -bottom-8 right-8 rounded-3xl bg-white p-6 shadow-2xl">

                <h3 className="text-4xl font-black text-green-700">
                  2015
                </h3>

                <p className="mt-1 text-gray-600">
                  Vision Started
                </p>

              </div>

            </motion.div>

            {/* Right Content */}

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >

              <span className="inline-flex rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">

                Our Story

              </span>

              <h2 className="mt-6 text-4xl font-black leading-tight text-slate-900 lg:text-5xl">

                Creating Sustainable
                <span className="text-green-700">
                  {" "}Communities
                </span>

              </h2>

              <p className="mt-8 text-lg leading-8 text-gray-600">

                Greenfems Foundation is a not-for-profit organization committed
                to environmental sustainability, women empowerment, health
                awareness and community engagement across Odisha.

              </p>

              <p className="mt-6 text-lg leading-8 text-gray-600">

                Through education, grassroots outreach and collaborative
                initiatives, we work closely with communities to identify local
                challenges and create meaningful, long-term solutions that
                improve lives while protecting the environment.

              </p>

              {/* Highlights */}

              <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div className="rounded-2xl border border-green-100 bg-green-50 p-6">

                  <h3 className="text-3xl font-bold text-green-700">

                    Environment

                  </h3>

                  <p className="mt-2 text-gray-600">

                    Promoting sustainable environmental development through
                    awareness and action.

                  </p>

                </div>

                <div className="rounded-2xl border border-green-100 bg-green-50 p-6">

                  <h3 className="text-3xl font-bold text-green-700">

                    Community

                  </h3>

                  <p className="mt-2 text-gray-600">

                    Empowering women, supporting health awareness and
                    strengthening local communities.

                  </p>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>
            {/* =========================================
              VISION & MISSION
      ========================================== */}

      <section className="relative overflow-hidden bg-[#f8fcfa] py-24">

        {/* Background Blurs */}

        <div className="absolute left-0 top-10 h-72 w-72 rounded-full bg-green-100 blur-3xl opacity-40" />
        <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-emerald-100 blur-3xl opacity-40" />

        <div className="relative mx-auto max-w-7xl px-6">

          {/* Section Heading */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl text-center"
          >

            <span className="inline-flex rounded-full border border-green-200 bg-green-50 px-5 py-2 text-sm font-semibold text-green-700">

              Our Purpose

            </span>

            <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">

              Guided by
              <span className="text-green-700"> Vision</span>,
              Driven by
              <span className="text-green-700"> Mission</span>

            </h2>

            <p className="mt-6 text-lg leading-8 text-gray-600">

              Every initiative we undertake is rooted in our commitment to
              environmental sustainability, women empowerment and community
              development.

            </p>

          </motion.div>

          {/* Cards */}

          <div className="mt-20 grid gap-8 lg:grid-cols-2">

            {/* Vision Card */}

            <motion.div
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="rounded-[32px] border border-green-100 bg-white p-10 shadow-xl"
            >

              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-green-100 text-5xl">

                🌍

              </div>

              <h3 className="mt-8 text-3xl font-black text-slate-900">

                Our Vision

              </h3>

              <p className="mt-6 leading-8 text-gray-600">

                To create a world where people and nature coexist
                harmoniously, fostering a sustainable future for
                generations through proactive environmental stewardship,
                women empowerment and community engagement.

              </p>

              <div className="mt-8 space-y-4">

                <div className="flex items-center gap-3">

                  <span className="text-green-600">✔</span>

                  <p>Sustainable Future</p>

                </div>

                <div className="flex items-center gap-3">

                  <span className="text-green-600">✔</span>

                  <p>Environmental Stewardship</p>

                </div>

                <div className="flex items-center gap-3">

                  <span className="text-green-600">✔</span>

                  <p>Women Empowerment</p>

                </div>

                <div className="flex items-center gap-3">

                  <span className="text-green-600">✔</span>

                  <p>Community Engagement</p>

                </div>

              </div>

            </motion.div>

            {/* Mission Card */}

            <motion.div
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="rounded-[32px] border border-green-100 bg-white p-10 shadow-xl"
            >

              <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-green-100 text-5xl">

                🎯

              </div>

              <h3 className="mt-8 text-3xl font-black text-slate-900">

                Our Mission

              </h3>

              <p className="mt-6 leading-8 text-gray-600">

                Our mission is to promote environmental sustainability by
                educating communities, especially women, advocating
                eco-friendly policies and implementing innovative
                solutions that inspire collaboration and meaningful
                action.

              </p>

              <div className="mt-8 space-y-4">

                <div className="flex items-center gap-3">

                  <span className="text-green-600">✔</span>

                  <p>Education & Awareness</p>

                </div>

                <div className="flex items-center gap-3">

                  <span className="text-green-600">✔</span>

                  <p>Eco-Friendly Solutions</p>

                </div>

                <div className="flex items-center gap-3">

                  <span className="text-green-600">✔</span>

                  <p>Collaboration & Innovation</p>

                </div>

                <div className="flex items-center gap-3">

                  <span className="text-green-600">✔</span>

                  <p>Community Empowerment</p>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>\
      <section className="py-20 bg-gray-50">
  <div className="max-w-5xl mx-auto px-6 text-center">
    <h2 className="text-3xl font-bold text-slate-900">
      More About GREENFEMS Foundation
    </h2>
    <p className="mt-4 text-gray-600 leading-relaxed">
      We are continuously working to expand this page with our complete journey,
      leadership, milestones, partnerships, and impact stories. More updates
      will be available soon.
    </p>
  </div>
</section>
      </>
  );
};

export default About;
            