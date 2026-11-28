import educationImage from "../../assets/education.png";

const Courses = () => {
  return (
    <section
      id="courses"
      className="lg:py-20 md:py-16 w-full px-4 py-12 flex justify-center bg-gray-100"
      data-nav-theme="light"
    >
      <div className="lg:flex-row lg:gap-16 w-full max-w-7xl flex flex-col items-center justify-center gap-8">
        <div
          className="lg:text-left max-w-xl text-center flex flex-col gap-4"
          data-aos="fade-right"
        >
          <p className="sm:text-base text-sm text-gray-500">Our Courses</p>

          <h2 className="lg:text-5xl sm:text-4xl text-3xl font-bold leading-tight text-[#0A1A44]">
            Find the Right Course for You
          </h2>

          <p className="sm:text-base text-sm leading-relaxed text-gray-600">
            Choose from three main tracks. Languages: English, French and German
            from beginner to advanced, with a focus on real conversation.
            Programming: web development, Python and databases through
            step-by-step, project-based lessons. Professional Skills:
            communication, project management and office tools that help you
            grow at work.
          </p>

          <div className="lg:justify-start flex justify-center">
            <button
              className="sm:text-base sm:px-8 sm:py-2 px-6 py-2 text-sm font-medium transition-all duration-300 rounded-full hover:bg-blue-700 bg-blue-600 text-white"
              data-aos="fade-up"
              data-aos-delay="200"
            >
              View Courses
            </button>
          </div>
        </div>

        <div
          className="relative flex items-center justify-center"
          data-aos="fade-left"
        >
          <div className="lg:w-96 lg:h-60 lg:left-72 lg:translate-x-0 md:block sm:w-64 sm:h-40 w-48 h-32 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden bg-blue-600"></div>

          <div className="lg:w-[410px] lg:h-[410px] sm:w-80 sm:h-80 w-64 h-64 relative">
            <img
              src={educationImage}
              alt="Students in a course at Al-Noor Institute"
              className="w-full h-full relative z-10 object-cover shadow-xl rounded-full border-4 border-white"
            />

            <div className="sm:-top-4 sm:-right-4 sm:p-4 sm:rounded-2xl absolute -top-2 -right-2 z-20 p-2 rounded-xl shadow-lg bg-white">
              <div className="text-center">
                <div className="lg:text-2xl sm:text-xl text-lg font-bold text-blue-600">
                  60+
                </div>
                <div className="sm:text-sm text-xs text-gray-600">Courses</div>
              </div>
            </div>

            <div className="sm:p-4 sm:-bottom-4 sm:-left-4 sm:rounded-2xl absolute -bottom-2 -left-2 z-20 p-2 rounded-xl shadow-lg bg-white">
              <div className="text-center">
                <div className="lg:text-2xl sm:text-xl text-lg font-bold text-blue-600">
                  3K+
                </div>
                <div className="sm:text-sm text-xs text-gray-600">Students</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Courses;
