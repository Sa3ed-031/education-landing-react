import aboutImage from "../../assets/about.png";

const About = () => {
  return (
    <section
      id="about"
      className="xl:px-32 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-20 md:py-16 sm:px-6 container w-full px-4 py-12 grid grid-cols-1 justify-center items-center gap-6 bg-white"
      data-nav-theme="light"
    >
      <div
        className="lg:justify-end relative flex justify-center"
        data-aos="fade-right"
      >
        <div className="lg:h-56 lg:w-32 max-lg:left-[12%] md:w-20 md:h-48 md:block w-16 h-40 absolute left-0 top-1/2 -translate-y-1/2 hidden bg-blue-600"></div>

        <img
          src={aboutImage}
          alt="About Al-Noor Training Institute"
          className="lg:max-w-sm md:max-w-md sm:max-w-sm w-full max-w-xs object-cover shadow-lg z-10"
        />
      </div>

      <div
        className="lg:text-left sm:gap-4 text-center flex flex-col items-start gap-2"
        data-aos="fade-left"
      >
        <p className="sm:text-base text-sm text-gray-500">About Us</p>

        <h2 className="lg:text-5xl sm:text-4xl text-3xl leading-tight font-bold text-[#0A1A44]">
          Teaching Practical Skills Since 2012
        </h2>

        <p className="lg:text-base sm:text-base text-sm text-left leading-relaxed text-gray-600">
          Al-Noor Training Institute has helped learners build real-world skills
          for more than 12 years. Our mission is to make quality education
          accessible to everyone through practical courses in languages,
          programming and professional development, led by experienced trainers
          who care about every student's progress.
        </p>

        <button
          className="sm:text-base sm:px-8 sm:py-2 px-6 py-2 text-sm font-medium transition-all duration-300 rounded-full hover:bg-blue-700 bg-blue-600 text-white"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          Learn More
        </button>
      </div>
    </section>
  );
};

export default About;
