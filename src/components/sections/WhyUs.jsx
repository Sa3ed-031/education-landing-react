import { Clock, Phone, Gauge, RotateCcw } from "lucide-react";

export default function WhyUs() {
  const icons = [RotateCcw, Clock, Gauge, Phone];

  const reasons = [
    {
      title: "Expert Trainers",
      description:
        "Learn from certified trainers with years of teaching and industry experience in their fields.",
    },
    {
      title: "Accredited Certificates",
      description:
        "Receive accredited certificates that strengthen your CV and are trusted by employers.",
    },
    {
      title: "Small Classes",
      description:
        "With a maximum of 12 students per class, every learner gets personal attention and support.",
    },
    {
      title: "Hands-On Projects",
      description:
        "Apply what you learn through real projects and exercises that build practical, job-ready skills.",
    },
  ];

  return (
    <section
      id="whyus"
      className="lg:py-20 md:py-16 sm:px-6 px-4 py-12 bg-white"
      data-nav-theme="light"
    >
      <div className="sm:gap-8 max-w-6xl flex flex-col gap-6 mx-auto">
        <div className="text-center flex flex-col gap-1" data-aos="fade-up">
          <p className="sm:text-base text-sm text-gray-400">Our Strengths</p>
          <h2 className="lg:text-5xl sm:text-4xl text-3xl font-extrabold text-gray-900">
            Why Choose Al-Noor
          </h2>
        </div>

        <div className="lg:gap-16 md:gap-8 md:grid-cols-2 sm:gap-6 grid grid-cols-1 gap-4">
          {icons.map((Icon, index) => (
            <div
              key={index}
              className="md:gap-4 sm:gap-6 flex items-start gap-4"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="lg:w-20 lg:h-20 sm:w-16 sm:h-16 sm:p-4 w-12 h-12 p-3 flex flex-shrink-0 items-center justify-center rounded-full text-white bg-blue-600">
                <div className="sm:w-8 sm:h-8 w-6 h-6">
                  <Icon className="w-full h-full" />
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <h3 className="sm:text-xl text-lg font-semibold text-gray-900">
                  {reasons[index].title}
                </h3>
                <p className="sm:text-base text-sm leading-relaxed text-gray-500">
                  {reasons[index].description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
