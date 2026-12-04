# Gerald Hero C. Hug — Portfolio

A responsive personal portfolio built with **Next.js App Router**, **React**, and **Tailwind CSS v4**. It uses a sage, cream, and warm-neutral color palette, a responsive navigation header, a rotating photo carousel, and separate Home, About, Resume, and Contact pages.

## 1. Requirements

- Node.js 20.9 or newer
- npm
- Visual Studio Code (recommended)

## 2. Open the project in VS Code

1. Extract `gerald-hug-portfolio.zip`.
2. Open the extracted `gerald-hug-portfolio` folder in VS Code.
3. Open **Terminal → New Terminal**.

## 3. Install and run

Run these commands in the project folder:

```bash
npm install
npm run dev
```

Open **http://localhost:3000** in your browser. Stop the development server with `Ctrl + C` in the terminal.

To make a production build, run:

```bash
npm run build
npm run start
```

## 4. Project structure

```text
gerald-hug-portfolio/
├── app/
│   ├── about/
│   │   └── page.jsx       # About page
│   ├── contact/
│   │   └── page.jsx      # Contact page
│   ├── resume/
│   │   └── page.jsx      # Resume page
│   ├── globals.css       # Tailwind import + site styling
│   ├── layout.jsx        # Shared page layout and metadata
│   └── page.jsx          # Home page
├── components/
│   ├── ContactForm.jsx   # Email-app contact form
│   ├── HeroCarousel.jsx  # Auto-playing image carousel
│   ├── SiteFooter.jsx    # Shared footer
│   └── SiteHeader.jsx    # Shared header and navigation
├── public/
│   ├── documents/
│   │   └── gerald-hug-resume.pdf
│   └── images/
│       └── gerald-hero.webp
├── jsconfig.json
├── next.config.mjs
├── package.json
└── postcss.config.mjs
```

## 5. Easy changes to make

- **Change your portrait:** replace `public/images/gerald-hero.webp` with another image using the same filename.
- **Change carousel photos or captions:** edit the `slides` array near the top of `components/HeroCarousel.jsx`.
- **Change resume details:** edit the `experience`, `skills`, and education sections in `app/resume/page.jsx`.
- **Change contact information:** update `app/contact/page.jsx`, `components/ContactForm.jsx`, and the footer email in `components/SiteFooter.jsx`.
- **Change colors and fonts:** edit the CSS variables at the top of `app/globals.css`.

## 6. Notes

- The carousel uses remote Unsplash image URLs, so those photos need an internet connection. Replace the URLs in `components/HeroCarousel.jsx` to use other photos.
- The contact form opens the visitor's default email application with the message filled in. It does not send messages through a server or save form submissions. A real website contact backend can be added later.
- The PDF download is the resume file supplied with this project.
- No project/client work has been invented. Add a Projects page later when you have real examples you want to show.

## 7. Learning path

A good order for exploring the code is:

1. `app/page.jsx` — understand how the home page is composed.
2. `components/SiteHeader.jsx` — learn shared components, navigation, and React state.
3. `components/HeroCarousel.jsx` — learn `useState`, `useEffect`, and click handlers.
4. `app/resume/page.jsx` — learn how arrays and `.map()` create repeated content.
5. `app/globals.css` — explore responsive CSS and the Tailwind import.
