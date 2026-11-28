import pricing from "../../assets/pricing.png";

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="lg:py-20 md:py-16 sm:px-6 px-4 py-12 pb-16 flex items-center justify-center bg-white"
      data-nav-theme="light"
    >
      <div className="lg:grid-cols-2 lg:gap-24 w-full max-w-5xl grid grid-cols-1 items-center gap-8">
        <div
          className="lg:justify-end relative flex justify-center"
          data-aos="fade-right"
        >
          <div className="sm:max-w-sm sm:-top-6 sm:left-7 w-3/4 h-full max-w-xs absolute left-4 -top-4 bg-blue-600" />
          <img
            src={pricing}
            alt="Al-Noor Institute course packages"
            className="sm:max-w-sm w-full max-w-xs relative shadow-lg object-cover"
          />
        </div>

        <div
          className="lg:text-left lg:gap-8 text-center flex flex-col gap-4"
          data-aos="fade-left"
        >
          <div className="flex flex-col">
            <p className="sm:text-base text-sm text-gray-400">Course Fees</p>
            <h2 className="sm:text-4xl text-3xl font-bold text-gray-900">
              Course Packages
            </h2>
          </div>

          <div className="lg:gap-4 flex flex-col gap-2">
            {[
              {
                title: "Monthly Course",
                description:
                  "One course of your choice for 4 weeks: 12 live sessions, course materials, practice exercises and a certificate of completion.",
                price: "$149/mo",
              },
              {
                title: "Full Diploma",
                description:
                  "A complete 6-month learning path with all levels, a final project, one-on-one mentoring, career guidance and an accredited diploma.",
                price: "$799",
              },
            ].map((plan, index) => (
              <div
                key={plan.price}
                className="sm:p-6 sm:rounded-2xl p-4 flex flex-col gap-2 rounded-xl shadow-lg text-white bg-blue-600"
                data-aos="fade-up"
                data-aos-delay={100 * (index + 1)}
              >
                <div className="flex justify-between items-center">
                  <h2 className="sm:text-xl text-lg font-semibold">
                    {plan.title}
                  </h2>
                  <span className="sm:text-lg text-base font-bold">
                    {plan.price}
                  </span>
                </div>
                <p className="sm:text-base text-sm leading-relaxed text-blue-100">
                  {plan.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
