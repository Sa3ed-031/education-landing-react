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
            <h3 className="text-2xl font-bold">School Name</h3>
            <p className="leading-relaxed text-gray-300">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          {[
            {
              title: "Quick Links",
              lis: ["Home", "About", "Services", "Contact"],
            },
            {
              title: "Services",
              lis: [
                "Online Classes",
                "Library Access",
                "Certified Teachers",
                "24/7 Support",
              ],
            },
            {
              title: "Contact",
              lis: [
                "Email: info@school.com",
                "Phone: +123 456 789",
                "Address: City, Country",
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
          © {new Date().getFullYear()} School Name. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
