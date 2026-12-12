// ─────────────────────────────────────────────────────────────
//  All the content of the site lives in this file.
//  Edit the text here; the components pick it up automatically.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Rasaq Abeeb',
  brand: 'RabbyCode',
  role: 'Frontend Developer',
  location: 'Nigeria',
  email: 'abeebrasaq02@gmail.com',
  resume: '/rasaq-abeeb-cv.pdf',
  available: true,
  headline: 'I build clean, fast and accessible websites.',
  intro:
    "I'm a frontend developer from Nigeria with 5+ years of experience turning ideas into responsive, user-friendly web applications with React and Next.js.",
  about: [
    "I'm a front-end developer who cares about the details: layouts that hold up on every screen, interfaces that feel quick, and code that's easy to maintain.",
    'I started with HTML, CSS and JavaScript, and today I build with React, Next.js and Tailwind CSS. I also pay close attention to SEO and accessibility, so the sites I ship are easy to find and easy to use for everyone.',
    "When I'm not coding, I'm learning new tools, studying design trends, or working on side projects that push me to grow. My goal is to become a well-rounded front-end engineer who delivers real impact for businesses.",
  ],
}

export const socials = [
  { name: 'GitHub', href: 'https://github.com/devrabby', icon: 'github' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/rasaq-abeeb-105734243', icon: 'linkedin' },
  { name: 'X (Twitter)', href: 'https://x.com/HolyShina001', icon: 'x' },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

// Shown on the hero photo (first two) and in the About section (all three).
export const stats = [
  { value: '5+', label: 'Years of experience' },
  { value: '10+', label: 'Projects worked on' },
  { value: '100%', label: 'Responsive builds' },
]

export const skills = [
  {
    group: 'Languages',
    items: ['HTML5', 'CSS3', 'JavaScript (ES6+)'],
  },
  {
    group: 'Frameworks & Libraries',
    items: ['React', 'Next.js', 'Tailwind CSS', 'Motion'],
  },
  {
    group: 'Tools & Platforms',
    items: ['Git & GitHub', 'VS Code', 'Figma', 'Firebase', 'Vercel'],
  },
  {
    group: 'Practices',
    items: ['Responsive design', 'Accessibility', 'SEO', 'Performance'],
  },
]

// icon names map to components in components/icons.jsx
export const services = [
  {
    icon: 'code',
    title: 'Web Development',
    description:
      'Fast, responsive websites and web apps built with React and Next.js, from landing pages to multi-page sites.',
  },
  {
    icon: 'design',
    title: 'UI/UX Design',
    description:
      'Clean, intuitive interfaces designed in Figma, focused on clear layouts and smooth user journeys.',
  },
  {
    icon: 'graphics',
    title: 'Graphic Design',
    description:
      'Visual assets that support your brand: social media graphics, banners and simple brand elements.',
  },
  {
    icon: 'seo',
    title: 'SEO & Performance',
    description:
      'Semantic markup, good metadata and optimized assets so your site loads quickly and ranks well.',
  },
]

// ─────────────────────────────────────────────────────────────
//  PROJECTS
//  To add a project, copy one block and change the values.
//  - category: used by the filter buttons (any text you like)
//  - image:    optional screenshot in /public/projects/, e.g. '/projects/estate.png'
//              (leave it out to show a designed cover in the `color` you pick)
//  - code:     optional GitHub repo link
//  - featured: true shows the project first
// ─────────────────────────────────────────────────────────────
export const projects = [
  {
    title: 'BeyouSocials International',
    description:
      'Website for a digital marketing agency helping brands across Africa build visibility, reach their audience and grow.',
    category: 'Web Development',
    tags: ['Next.js', 'Tailwind CSS'],
    live: 'https://beyousocials.com',
    code: '',
    image: '/projects/beyousocials.png',
    color: '#8B5CF6',
    featured: true,
  },
  {
    title: 'Crystal Wonders Solar',
    description:
      'Website and online shop for a solar installation company, with a solar power calculator, product catalogue and quotation requests.',
    category: 'Web Development',
    tags: ['Next.js', 'Tailwind CSS'],
    live: 'https://crystalwonderssolar.com',
    code: '',
    image: '/projects/crystalwonders.png',
    color: '#A3E635',
    featured: true,
  },
  {
    title: 'Estate Landing Page',
    description:
      'A responsive real-estate landing page with property highlights, testimonials and a contact section.',
    category: 'Web Development',
    tags: ['React', 'Tailwind CSS'],
    live: 'https://estate-landing-page-five.vercel.app',
    code: '',
    image: '/projects/estate.png',
    color: '#F59E0B',
    featured: true,
  },
  {
    title: 'Agency.io Landing Page',
    description:
      'A modern marketing landing page for a digital agency, with service cards, pricing and call-to-action sections.',
    category: 'Web Design',
    tags: ['HTML', 'CSS', 'JavaScript'],
    live: 'https://agencyio-landing-page.vercel.app',
    code: '',
    image: '/projects/agencyio.png',
    color: '#38BDF8',
    featured: true,
  },
  {
    title: 'To-Do Tracker',
    description:
      'A task-tracking app to add, complete and delete to-dos, with the list saved between visits.',
    category: 'Web App',
    tags: ['React', 'JavaScript'],
    live: 'https://rabbycode-to-do.vercel.app',
    code: '',
    image: '/projects/todo.png',
    color: '#34D399',
    featured: true,
  },

  // ── Add more projects below ──
  // {
  //   title: 'Project name',
  //   description: 'One or two sentences about what it does and what you built.',
  //   category: 'Web App',
  //   tags: ['Next.js', 'Tailwind CSS'],
  //   live: 'https://...',
  //   code: 'https://github.com/devrabby/...',
  //   image: '/projects/my-project.png',
  //   color: '#A78BFA',
  // },
]

export const contactConfig = {
  // Web3Forms access keys are meant to be public, so it is fine in client code.
  web3formsKey: '0f39a32a-25a4-4b27-b0c3-945ba7e2ef42',
}
