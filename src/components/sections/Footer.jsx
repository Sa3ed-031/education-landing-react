import footerImage from "../../assets/footer.png";

export default function Footer() {
  return (
    <footer
      className="relative bg-center bg-cover text-white"
      style={{ backgroundImage: `url(${footerImage})` }}
      data-nav-theme="dark"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-950/80" />

      <div className="relative max-w-7xl p-6 mx-auto">
        <div className="md:grid-cols-4 pb-6 grid grid-cols-1 gap-6">
          <div className="flex flex-col gap-3">
            <h3 className="text-2xl font-bold">Al-Noor Training Institute</h3>
            <p className="leading-relaxed text-gray-300">
              Certified courses in languages, programming and professional
              skills, taught by expert trainers since 2012.
            </p>
          </div>

          {[
            {
              title: "Quick Links",
              lis: ["Home", "About Us", "Courses", "Course Packages"],
            },
            {
              title: "Services",
              lis: [
                "Certified Certificates",
                "Flexible Schedules",
                "Online & In-Person Classes",
                "Career Guidance",
              ],
            },
            {
              title: "Contact Us",
              lis: [
                "Email: info@alnoor-institute.com",
                "Phone: +1 (555) 014-2780",
                "Address: 24 Knowledge Street, Downtown",
                "Sat - Thu: 9:00 AM - 9:00 PM",
              ],
            },
          ].map((column) => (
            <div key={column.title} className="flex flex-col gap-3">
              <h4 className="text-lg font-semibold">{column.title}</h4>
              <ul className="flex flex-col gap-2 text-gray-300">
                {column.lis.map((li) => (
                  <li
                    key={li}
                    className="hover:text-white cursor-pointer transition-colors"
                  >
                    {li}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-6 text-sm text-center border-t border-white/20 text-gray-400">
          © {new Date().getFullYear()} Al-Noor Training Institute. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
