import { ArrowRight } from "lucide-react";

import heroImage from "../../assets/hero.png";

const Hero = () => {
  return (
    <div
      id="home"
      className="min-h-screen p-6 pt-16 flex justify-center items-center relative overflow-hidden"
      data-nav-theme="dark"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-blue-950/30" />

      <section className="lg:gap-10 sm:gap-8 sm:px-6 w-full max-w-7xl relative text-center flex flex-col flex-1 items-center gap-4">
        <h1
          className="md:text-6xl sm:text-5xl text-3xl font-bold leading-tight text-white"
          data-aos="fade-up"
        >
          Learn Skills That
          <span
            className="block text-blue-400"
            data-aos="fade-up"
            data-aos-delay="200"
          >
            Shape Your Future
          </span>
        </h1>

        <p
          className="sm:text-xl max-w-2xl mx-auto text-lg text-gray-300"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          Join certified courses in languages, programming and professional
          skills, taught by expert trainers who help you learn with confidence
          and put your knowledge to work.
        </p>

        <div
          className="max-md:w-full sm:gap-4 sm:flex-row flex flex-col gap-3 justify-center"
          data-aos="fade-up"
          data-aos-delay="400"
        >
          <button className="max-md:w-[stretch] sm:px-8 sm:py-4 px-6 py-3 font-semibold flex items-center justify-center gap-2 rounded-xl transition-all duration-300 group hover:opacity-90 bg-blue-600 text-white">
            Explore Courses
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
          <button className="max-md:w-[stretch] sm:px-8 sm:py-4 px-6 py-3 font-semibold backdrop-blur-sm border rounded-xl transition-all duration-300 hover:bg-white/20 border-white/20 text-white bg-white/10">
            Book a Free Session
          </button>
        </div>

        <div
          className="md:grid-cols-4 sm:gap-4 w-full mx-auto grid grid-cols-2 gap-3"
          data-aos="fade-up"
          data-aos-delay="500"
        >
          {[
            {
              num: "3,000+",
              title: "Students",
            },
            {
              num: "40+",
              title: "Trainers",
            },
            {
              num: "60+",
              title: "Courses",
            },
            {
              num: "95%",
              title: "Success Rate",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="sm:p-4 p-3 text-center flex flex-col gap-1 rounded-xl backdrop-blur-sm bg-white/5"
            >
              <div className="sm:text-2xl text-xl font-bold text-white">
                {item.num}
              </div>
              <div className="sm:text-sm text-xs text-gray-300">
                {item.title}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Hero;
