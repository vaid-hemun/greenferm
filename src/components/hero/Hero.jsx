import React from "react";
import { ArrowRight, Heart, Users, Globe } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Background Decoration */}
      <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-green-200/30 blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-flex items-center rounded-full bg-green-100 text-green-700 px-4 py-2 text-sm font-semibold">
              🌱 Together We Can Make a Difference
            </span>

            <h1 className="mt-6 text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900">
              Empowering Lives,
              <span className="text-green-600"> Building Hope</span>,
              Creating a Better Tomorrow
            </h1>

            <p className="mt-6 text-lg text-gray-600 leading-8">
              Join our mission to provide education, healthcare, clean water,
              and sustainable opportunities for underprivileged communities.
              Every contribution creates lasting change.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <button className="bg-green-600 hover:bg-green-700 text-white px-7 py-4 rounded-xl font-semibold flex items-center gap-2 transition">
                Donate Now
                <ArrowRight size={20} />
              </button>

              <button className="border-2 border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-7 py-4 rounded-xl font-semibold transition">
                Become a Volunteer
              </button>
            </div>

            {/* Stats */}
            
          </div>

          {/* Right Content */}
          <div className="relative">
            <img
              src="/images/hero/hero1.jpg"
              alt="NGO Volunteers"
              className="rounded-3xl shadow-2xl object-cover h-[600px] w-full"
            />

            {/* Floating Cards */}
            <div className="absolute -left-8 top-10 bg-white shadow-xl rounded-2xl p-5">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <Heart className="text-green-600" />
                </div>

                <div>
                  <h4 className="font-bold text-gray-900">100% Transparency</h4>
                  <p className="text-sm text-gray-500">
                    Every donation counts.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -right-6 bottom-8 bg-white shadow-xl rounded-2xl p-5">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Users className="text-blue-600" />
                </div>

                <div>
                  <h4 className="font-bold text-gray-900">Community First</h4>
                  <p className="text-sm text-gray-500">
                    Helping families worldwide.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 -right-10 hidden lg:flex bg-green-600 text-white rounded-2xl px-6 py-5 shadow-xl items-center gap-3">
              <Globe />
              <div>
                <h3 className="font-bold">50+ Countries</h3>
                <p className="text-sm opacity-90">
                  Supporting global communities
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;