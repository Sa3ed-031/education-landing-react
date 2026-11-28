import services from "../../assets/services.png";

export default function Services() {
  return (
    <section
      id="services"
      className="w-full pb-20 flex flex-col gap-8 bg-gray-100"
      data-nav-theme="light"
    >
      <div
        className="lg:h-80 md:h-64 sm:h-56 w-full h-48 overflow-hidden"
        data-nav-theme="dark"
      >
        <img
          src={services}
          alt="Library"
          className="w-full h-full object-cover"
          data-aos="fade-up"
        />
      </div>

      <div className="lg:grid-cols-2 lg:gap-12 lg:px-8 sm:px-6 max-w-6xl p-4 mx-auto grid grid-cols-1 items-start gap-4">
        <div className="relative" data-aos="fade-right">
          <div className="lg:w-24 lg:h-30 lg:-left-34 md:flex sm:w-14 sm:h-18 sm:-left-16 w-12 h-12 absolute hidden -left-8 top-9 bg-blue-600" />
          <p className="sm:text-base text-sm text-gray-400">Our Service</p>
          <h2 className="lg:text-5xl sm:text-4xl text-3xl leading-tight font-extrabold text-gray-900">
            Service Of <br className="sm:block hidden" /> School
          </h2>
        </div>

        <div
          className="flex flex-col gap-1"
          data-aos="fade-left"
          data-aos-delay="10"
        >
          <h3 className="sm:text-xl text-lg font-semibold text-gray-900">
            Special Service
          </h3>
          <p className="sm:text-base text-sm leading-relaxed text-gray-500">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris ut labore
            et dolore magna labore et dolore magna eiusmod tempor incididunt ut
            labore et dolore.
          </p>
        </div>
      </div>
    </section>
  );
}
