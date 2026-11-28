<div align="center">

<a href="https://sa3ed-031.github.io/education-landing-react/">
  <img src="public/og-image.png" alt="Education Landing Page preview" width="100%" />
</a>

# Al-Noor Training Institute — Landing Page

A responsive landing page for a fictional training institute offering courses in languages, programming and professional skills. Built from a Figma design with React and Tailwind CSS, then filled with realistic content.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-Mobile_to_Desktop-101828)

<a href="https://sa3ed-031.github.io/education-landing-react/">
  <img src="https://img.shields.io/badge/Live_Demo-Visit_the_site-4F39F6?style=for-the-badge" alt="Live demo" />
</a>

</div>

---

## Design vs Result

The page was built section by section from the original Figma design, then refined for real screens and devices.

<table>
  <tr>
    <th>Figma Design</th>
    <th>Final Result</th>
  </tr>
  <tr>
    <td valign="top" width="50%"><img src="design/1-design.jpg" alt="Figma design" /></td>
    <td valign="top" width="50%"><img src="design/2-result.jpg" alt="Final result" /></td>
  </tr>
</table>

### With Real Content

The same layout after replacing the design's placeholder text with complete institute content.

<img src="design/3-real-content.jpg" alt="Final page with real content" width="100%" />

## Features

- **Close to the design:** spacing, typography and layout follow the original Figma file.
- **Fully responsive:** adapts from mobile to large desktop screens, with a mobile menu.
- **Adaptive transparent navbar:** stays fully transparent and switches its text color to match the section beneath it, so it stays readable over both dark and light backgrounds.
- **Scroll animations:** sections fade in as you scroll, using AOS.
- **Smooth anchor navigation:** links scroll smoothly and stop below the fixed navbar instead of hiding content under it.
- **Social sharing ready:** Open Graph tags and a custom preview image for links shared on WhatsApp, Telegram, Facebook and LinkedIn.
- **Realistic content:** the design's placeholder text was replaced with complete institute content (courses, packages, services and contact details), so the page is ready to present to a real client.

## Sections

Hero · About · Courses · Pricing · Services · Why Us · Footer

## Tech Stack

| Tool            | Used for                             |
| --------------- | ------------------------------------ |
| React 19        | UI components                        |
| Tailwind CSS v4 | Styling and responsive layout        |
| Vite 7          | Dev server and build                 |
| AOS             | Scroll animations                    |
| Lucide React    | Icons                                |
| GitHub Actions  | Automatic deployment to GitHub Pages |

## Project Structure

```
design/                  # Figma design, development steps and the final page with real content
public/                  # favicon, apple touch icon and Open Graph preview image
src/
├── assets/              # section images
├── components/
│   ├── sections/        # Navbar, Hero, About, Courses, Pricing, Services, WhyUs, Footer
│   └── ui/              # Logo, ScrollToTopButton, LoadingSpinner
├── App.jsx
├── index.css
└── main.jsx
```

## Run Locally

```bash
git clone https://github.com/Sa3ed-031/education-landing-react.git
cd education-landing-react
npm install
npm run dev
```

## Author

**Saeed Al-Haj Hussein** — Front-End Developer

[Portfolio](https://sa3ed-031.github.io) · [LinkedIn](https://www.linkedin.com/in/sa3ed-al-haj-hussein) · [GitHub](https://github.com/Sa3ed-031)
