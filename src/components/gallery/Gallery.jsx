import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const gallery = [
  {
    id: 1,
    image: "/images/gallery/gallery1.jpg",
    title: "Women Awareness Program",
  },
  {
    id: 2,
    image: "/images/gallery/gallery2.jpg",
    title: "Community Outreach",
  },
  {
    id: 3,
    image: "/images/gallery/gallery3.jpg",
    title: "Food Distribution Drive",
  },
];

const Gallery = () => {
  return (
    <section className="relative bg-white py-24 overflow-hidden">

      {/* Background Blur */}

      <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-green-100 blur-3xl opacity-40" />

      <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-lime-100 blur-3xl opacity-40" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity:0,y:40 }}
          whileInView={{ opacity:1,y:0 }}
          transition={{ duration:.8 }}
          viewport={{ once:true }}
          className="max-w-3xl mx-auto text-center"
        >

          <span className="inline-flex rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">

            Our Gallery

          </span>

          <h2 className="mt-6 text-4xl lg:text-5xl font-black text-slate-900 leading-tight">

            Moments That

            <span className="text-green-700">

              {" "}Inspire Change

            </span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">

            Every photograph reflects our commitment to environmental
            sustainability, women empowerment and community engagement.
            Together they tell the story of Greenfems Foundation's
            journey toward creating lasting impact.

          </p>

        </motion.div>

        {/* Images */}

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">

          {gallery.map((item,index)=>(

            <motion.div

              key={item.id}

              initial={{ opacity:0,y:60 }}

              whileInView={{ opacity:1,y:0 }}

              viewport={{ once:true }}

              transition={{

                duration:.6,

                delay:index*.15,

              }}

            >

              <Link to="/gallery">

                <div className="group cursor-pointer">

                  {/* Image */}

                  <div className="relative overflow-hidden rounded-[26px]">

                    <img

                      src={item.image}

                      alt={item.title}

                      className="h-60 md:h-64 w-full object-cover transition duration-700 group-hover:scale-110"

                    />

                    {/* Overlay */}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

                    {/* View Text */}

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 transition duration-500 group-hover:opacity-100">

                      <span className="rounded-full bg-white px-5 py-3 font-semibold text-green-700">

                        View Gallery

                      </span>

                    </div>

                  </div>

                  {/* Divider */}

                  <div className="mt-6 h-px w-full bg-green-100" />

                  {/* Title */}

                  <h3 className="mt-5 text-center text-xl font-bold text-slate-900 transition duration-300 group-hover:text-green-700">

                    {item.title}

                  </h3>

                </div>

              </Link>

            </motion.div>

          ))}
                  </div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <Link
            to="/gallery"
            className="group inline-flex items-center gap-3 rounded-full border border-green-200 bg-green-50 px-7 py-4 font-semibold text-green-700 transition-all duration-300 hover:border-green-700 hover:bg-green-700 hover:text-white"
          >
            Explore Full Gallery

            <ArrowRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </motion.div>

      </div>
    </section>
  );
};

export default Gallery;