/* ==================================================================== *
 *  ALL EDITABLE TEXT LIVES HERE                                        *
 *                                                                      *
 *  Change any words between the quote marks and the site updates.      *
 *  To add an item, copy one { ... } block, paste it below the last     *
 *  one, and edit it. Keep every comma.                                 *
 * ==================================================================== */

export const SITE = {
  name: "Astro Kshitij",
  person: "Kshitij Pandey",
  email: "astrokshitij5@gmail.com",

  // Portrait shown at the top of the About page sidebar.
  portrait: "/images/portraits/kshitij-bits.jpg",
  portraitAlt: "Kshitij Pandey",
};

/**
 * Paste your Google Analytics 4 Measurement ID here (starts with 'G-').
 * You can also set it via the NEXT_PUBLIC_GA_ID environment variable.
 * While this is empty, analytics tracking is turned off.
 */
export const GOOGLE_ANALYTICS_ID = process.env.NEXT_PUBLIC_GA_ID || "G-6TLR45R8ME";
// `glyph` picks the icon, `accent` is the brand colour used on hover only.
export const SOCIALS = [
  {
    label: "YouTube",
    handle: "@astrokshitij",
    href: "https://www.youtube.com/@astrokshitij",
    note: "Long-form explainers and experiments in understanding the universe.",
    glyph: "youtube" as const,
    accent: "#ff0033",
  },
  {
    label: "Instagram",
    handle: "@astro.kshitij",
    href: "https://www.instagram.com/astro.kshitij",
    note: "Short, curious dives into physics, astronomy and scientific thinking.",
    glyph: "instagram" as const,
    accent: "#e1306c",
  },
  {
    label: "LinkedIn",
    handle: "Kshitij Pandey",
    href: "https://www.linkedin.com/in/kshitij-pandey-30215314b/",
    note: "AI products, growth, and what I'm building beyond the screen.",
    glyph: "linkedin" as const,
    accent: "#0a66c2",
  },
];

/**
 * Shown on the home page beside the audience photo.
 */
export const STATS = [
  { to: 100, suffix: "+", label: "Talks" },
  { to: 137, suffix: "k+", label: "People Reached" },
];

// Blog posts are NOT here. Each post is its own markdown file in
// `content/blog/`. See the README for the format.

export const CREDENTIALS = [
  { year: "2023", detail: "MSc Physics, astrophysics and cosmology focus" },
  {
    year: "2023",
    detail:
      "Co-authored a paper on high-energy collisions near naked singularities",
  },
  { year: "-", detail: "TEDx speaker" },
  { year: "-", detail: "Recipient of a Science Communicator Award" },
];

// Editorial copy for the redesigned site. Existing facts only; no inferred dates.
export const EDITORIAL = {
  hero: {
    eyebrow: "Astro Kshitij / Physics & the universe",
    title: "The universe is stranger than you think.",
    intro:
      "I’m Kshitij Pandey, a physicist and science communicator exploring the ideas that reshape how we understand reality. I also build AI products and grow audiences the way a product manager would.",
  },
  credentials: [
    "MSc Physics · Astrophysics & Cosmology",
    "TEDx speaker",
    "Product & AI builder",
  ],
  explorations: [
    {
      category: "Sci-Comm / Perimeter",
      title: "The trouble with making science simple",
      description:
        "From my SciComm Collider 2026 talk at the Perimeter Institute: why simplicity fails when we trade away the right mental model.",
      type: "8 min essay",
      href: "/blog/the-trouble-with-making-science-simple",
      image: "/images/blog/trouble-simple-perimeter.webp",
      alt: "Scientists and science communicators at Perimeter Institute SciComm Collider 2026 with Kshitij on screen",
      focus: "center 25%",
      cta: "Read the Perimeter essay",
    },
    {
      category: "Gravitation / Research",
      title: "At the edge of a singularity",
      description:
        "My co-authored research paper on high-energy particle collisions near naked singularities.",
      type: "Journal paper",
      href: "https://www.sciencedirect.com/science/article/abs/pii/S2212686425002948",
      image: "/images/story/msc-poster.jpg",
      alt: "Kshitij presenting his astrophysics research poster",
      focus: "20% 22%",
      cta: "Read the paper",
    },
    {
      category: "Physics Test",
      title: "Did an ancient text know the speed of light?",
      description:
        "A 17-minute quantitative physics audit testing claims around Sayana's verse, showing every assumption and unit.",
      type: "17 min investigation",
      href: "/blog/did-an-ancient-text-know-the-speed-of-light",
      image: "/images/blog/sayana-audit/cover.webp",
      alt: "Light beam passing measurement scales toward an ancient palm-leaf manuscript",
      focus: "center center",
      cta: "Read the investigation",
    },
    {
      category: "Product / AI",
      title: "Product work: PRDs, wireframes and AI case studies",
      description:
        "How I approach users, first-principles discovery, retention, and building useful AI products.",
      type: "Product portfolio",
      href: "https://nextleap.app/portfolio/kshitij-pandey",
      image: "/images/work-product-wireframe.webp",
      alt: "Dark-mode glassmorphic wireframe cards and golden AI workflow nodes on an obsidian studio desk",
      focus: "center center",
      cta: "See product case studies",
    },
  ],
  about: {
    eyebrow: "Behind the questions",
    title: "A physicist. A storyteller. Still a student of the universe.",
    body: "My path runs through studying physics, asking questions about the universe, and sharing what I learn. The question that follows me everywhere: how do we make these difficult ideas understandable? I treat science communication like a product: audience personas, retention data, and a steady stream of experiments.",
    cta: "The story so far",
  },
  writing: {
    eyebrow: "Featured writing / My abstract thoughts",
    intro: "For ideas that need a little more room.",
    aiNote: "Written while building AI tools of my own.",
  },
  closing: {
    eyebrow: "A conversation worth having",
    title: "Let’s make difficult ideas impossible to ignore.",
    body: "Research or creator collaborations, questions about the physics, or a correction. Tell me what you have in mind.",
  },
  aboutCredentials: [
    "MSc Physics · Astrophysics & Cosmology",
    "TEDx speaker",
    "Silver Medal · University Physics Competition · 2019",
    "SLAC Summer Institute",
  ],
};

export const CONTACT = {
  title: "Good questions start good conversations.",
  intro:
    "For research and creator collaborations, questions about the physics, or to tell me I got something wrong.",
  formTitle: "Tell me what you have in mind.",
  emailNote:
    "Email is the best way to reach me. I usually reply within a couple of days.",
  draftNote:
    "This prepares an email in your mail app. You can review it before sending; nothing is submitted here.",
};

export const PAGE_COPY = {
  home: {
    reachLabel: "Reach / In rooms and on screen",
    reachTitle: "Physics in front of rooms. Curiosity beyond them.",
    headline: ["The universe is", "stranger than", "you think."],
    workLabel: "01 / Selected explorations",
    workTitle: ["Follow a question.", "See where it takes you."],
    workIntro:
      "Research, stories, and ideas from a universe that keeps surprising us.",
    portraitCaption: "Kshitij Pandey / Physicist & science communicator",
    channelsLabel: "04 / The conversation continues",
    channelsTitle: "Find me in your orbit.",
  },
  writing: {
    eyebrow: "Writing / My abstract thoughts",
    title: "Some questions deserve more room.",
    intro:
      "Physics, the universe, and the rabbit holes that refuse to fit into a short video.",
    videoIntro:
      "The same curiosity, in a different format. Explore physics and astronomy on YouTube.",
  },
  contact: {
    socialNote:
      "Instagram DMs are read but pile up quickly. For anything time-sensitive, please use email.",
  },
};

/**
 * Home page: one light journey, six moments. Keep each line short; the
 * picture does most of the talking. `photo` paths are in /public.
 * `ratio` is the frame's width / height (match the photo so nothing important is cut);
 * `focus` is the CSS object-position for any crop that remains (horizontal vertical).
 */
export const LIGHT_JOURNEY = {
  // House style: no full stops in headlines or lines.
  chapters: [
    {
      id: "journey-opener",
      eyebrow: "01 · Growth · Sci-Comm · AI Builder",
      title: "Kshitij means horizon, welcome to mine",
      // How the opening headline breaks; the last line is gold.
      titleLines: ["Kshitij means horizon", "Welcome to mine"],
      line: "",
      photo: "/images/home/tedx/3.jpg",
      alt: "Kshitij Pandey speaking on the TEDx stage in a grey blazer",
      ratio: 16 / 10,
      focus: "30% 10%",
      size: "xl",
      label: "Sunlight",
      links: [
        { label: "Explore selected work", href: "#work" },
        { label: "Follow the journey", href: "#journey-early" },
      ],
    },
    {
      id: "journey-early",
      eyebrow: "02 · Curiosity",
      title: "Curious since class 2",
      titleLines: [] as string[],
      line: "By class 9, that curiosity had its own stall at the science fair: time travel and wormholes",
      photo: "/images/story/9th-class-exhibition.jpg",
      alt: "A school science exhibition stand about methods of time travel, space-time warps and wormholes",
      ratio: 4 / 3,
      focus: "50% 60%",
      size: "xl",
      label: "Many colours",
      links: [{ label: "The story so far", href: "/about" }],
    },
    {
      id: "journey-research",
      eyebrow: "03 · Research",
      title: "Then I picked one hard question",
      titleLines: [] as string[],
      line: "In my MSc in astrophysics, I co-authored research on particle collisions near naked singularities",
      photo: "/images/story/msc-poster.jpg",
      alt: "Kshitij beside his research poster on particle collisions near naked singularities",
      ratio: 4 / 3,
      focus: "30% 50%",
      size: "l",
      label: "One colour gets through",
      links: [
        {
          label: "Read the paper",
          href: "https://www.sciencedirect.com/science/article/abs/pii/S2212686425002948",
        },
      ],
    },
    {
      id: "journey-explain",
      eyebrow: "04 · Communication",
      title: "Ideas travel further when they’re shared",
      titleLines: [] as string[],
      line: "On stage and on screen, I make physics something you can picture, not just memorise",
      photo: "/images/home/stats-audience.jpg",
      alt: "Kshitij explaining physics to an audience",
      ratio: 4 / 3,
      focus: "50% 15%",
      size: "l",
      label: "Two slits",
      links: [
        {
          label: "Perimeter SciComm essay",
          href: "/blog/the-trouble-with-making-science-simple",
        },
      ],
    },
    {
      id: "journey-writing",
      eyebrow: "05 · First Principles",
      title: "One claim at a time",
      titleLines: [] as string[],
      line: "Myths, viral facts, “ancient science”: I test them and show my working",
      photo: "/images/story/msc-research.jpg",
      alt: "Kshitij writing in a notebook beside a laptop showing a plot",
      ratio: 4 / 3,
      focus: "45% 45%",
      size: "xl",
      label: "One photon at a time",
      links: [
        {
          label: "Speed-of-light physics audit",
          href: "/blog/did-an-ancient-text-know-the-speed-of-light",
        },
      ],
    },
    {
      id: "journey-future",
      eyebrow: "06 · Building",
      title: "The bigger picture keeps growing",
      titleLines: [] as string[],
      line: "Today it’s physics, plus growth, AI and building useful products",
      photo: "/images/story/telescope.jpg",
      alt: "Kshitij standing beside a large telescope on a hillside",
      ratio: 4 / 3,
      focus: "50% 55%",
      size: "l",
      label: "Where it’s likely to land",
      links: [{ label: "See selected work", href: "#work" }],
    },
  ],
  closer: {
    title: "Let’s talk",
    line: "Tell me what you’re working on, or what you’re wondering about",
    href: "/contact",
  },
  pause: "Pause motion",
  resume: "Play motion",
  fallback: "A still of the light journey. The live scene needs WebGL 2.",
  notesLabel: "About the light",
  notes:
    "These clips are 3D renders made in Blender from the same calculations the site's tests check, not a live simulation. Sunlight reflects off a flat mirror into a glass prism; each colour is refracted at both faces with Snell's law, with the spread enlarged seven times so it is visible. A pinhole passes a narrow green band and a lens collimates it, which prepares the light to be coherent enough for the slits; picking a colour alone would not do that. Two vertical slits give vertical bright and dark bands. The detector pattern is calculated for 530 nm light, 35 µm slits 180 µm apart and a screen 1 m away (36 mm across), including the single-slit envelope. Each dot is one detection drawn from that distribution; a detected photon is absorbed. The curve is the probability, drawn as a guide. Wave spacing, sizes and timing are schematic, and the visible beams stand for light scattered by dust: in a vacuum you would not see a beam from the side.",
};

export const lightChapters = {
  "Home": [
    {
      "id": "horizon",
      "label": "Kshitij Pandey",
      "title": "Kshitij means horizon.<br><em>Welcome to mine.</em>",
      "body": "",
      "links": [
        {
          "text": "My story ↓",
          "url": "#chapter-2"
        },
        {
          "text": "Selected work ↗",
          "url": "/work"
        }
      ],
      "style": "horizon",
      "src": "/light/horizon.webp"
    },
    {
      "id": "3",
      "label": "On stage",
      "title": "Hi, I’m Kshitij.",
      "body": "I studied astrophysics. These days I explain physics in Hindi, test curious claims and build tools for people who ask questions.",
      "links": [
        {
          "text": "Watch Astro Kshitij ↗",
          "url": "https://www.youtube.com/@astrokshitij"
        },
        {
          "text": "About me →",
          "url": "/about"
        }
      ],
      "style": "stage",
      "src": "/images/home/tedx/3.jpg"
    },
    {
      "id": "9th-class-exhibition",
      "label": "Class 9",
      "title": "Time travel, on a school table.",
      "body": "I wanted someone else to find wormholes as fascinating as I did.",
      "links": [
        {
          "text": "The story so far →",
          "url": "/about"
        }
      ],
      "style": "archive",
      "caption": "School science exhibition · Class 9",
      "src": "/images/story/9th-class-exhibition.jpg"
    },
    {
      "id": "sand",
      "label": "Gravitation  /  Schematic",
      "title": "How energetic can a collision get?",
      "body": "My co-authors and I studied particle collisions near naked singularities.",
      "links": [
        {
          "text": "Read the paper ↗",
          "url": "https://www.sciencedirect.com/science/article/abs/pii/S2212686425002948"
        }
      ],
      "style": "motion",
      "src": ""
    },
    {
      "id": "ladakh",
      "label": "Ladakh  /  May 2024",
      "title": "“What did the Big Bang collide with?”",
      "body": "A child asked me this. I gave him a confident answer. I was wrong.",
      "links": [
        {
          "text": "Read what I got wrong →",
          "url": "/blog/the-trouble-with-making-science-simple"
        }
      ],
      "style": "ladakh",
      "src": "/light/ladakh.webp"
    },
    {
      "id": "prism",
      "label": "Astro Kshitij",
      "title": "Can you see it yet?",
      "body": "Sometimes a minute on camera is enough. Sometimes the question needs an entire film.",
      "links": [
        {
          "text": "Short experiments ↗",
          "url": "https://www.instagram.com/astro.kshitij/"
        },
        {
          "text": "Longer stories ↗",
          "url": "https://www.youtube.com/@astrokshitij"
        }
      ],
      "style": "prism",
      "src": "/light/prism.webp"
    },
    {
      "id": "studio",
      "label": "Behind the camera",
      "title": "How would I explain this in Hindi?",
      "body": "I try the explanation out loud. That’s usually where I find the gaps.",
      "links": [
        {
          "text": "Watch on YouTube ↗",
          "url": "https://www.youtube.com/@astrokshitij"
        },
        {
          "text": "Reels ↗",
          "url": "https://www.instagram.com/astro.kshitij/"
        }
      ],
      "style": "studio",
      "src": "/light/studio.webp"
    },
    {
      "id": "claim",
      "label": "Investigations",
      "title": "The number looked right.",
      "body": "But did the units hold up? I worked through a claim about an ancient text and the speed of light.",
      "links": [
        {
          "text": "Check my working ↗",
          "url": "/blog/did-an-ancient-text-know-the-speed-of-light"
        },
        {
          "text": "All writing →",
          "url": "/blog"
        }
      ],
      "style": "claim",
      "src": "/light/claim.webp"
    },
    {
      "id": "msc-research",
      "label": "Building",
      "title": "Why did they stop here?",
      "body": "At BookMyForex, I study where people leave an order unfinished and test ways to help them finish it.",
      "links": [
        {
          "text": "Explore my work →",
          "url": "/work"
        }
      ],
      "style": "archive",
      "caption": "From my research years",
      "src": "/images/story/msc-research.jpg"
    },
    {
      "id": "sand",
      "label": "Products & AI",
      "title": "So I built it.",
      "body": "Next Orbit helps students explore physics. Axion is my experiment with a voice assistant for creators.",
      "links": [
        {
          "text": "What I build →",
          "url": "/work"
        }
      ],
      "style": "motion blue",
      "src": ""
    },
    {
      "id": "chai",
      "label": "Contact",
      "title": "What are you curious about?",
      "body": "",
      "links": [
        {
          "text": "Start a conversation →",
          "url": "/contact"
        }
      ],
      "style": "chai",
      "src": "/light/chai.webp"
    }
  ],
  "About": [
    {
      "id": "telescope",
      "label": "About  /  Kshitij Pandey",
      "title": "I failed Class 6.",
      "body": "Three years later, I was representing my school at a science exhibition. Physics had a way of keeping my attention.",
      "links": [
        {
          "text": "The research years ↓",
          "url": "#chapter-2"
        }
      ],
      "style": "archive",
      "caption": "Still looking up",
      "src": "/images/story/telescope.jpg"
    },
    {
      "id": "msc-poster",
      "label": "Astrophysics & cosmology",
      "title": "The questions got harder.",
      "body": "From dark matter at IIT Kanpur to collisions near singularities, I found I liked spending a long time on one problem.",
      "links": [
        {
          "text": "My research ↗",
          "url": "https://www.sciencedirect.com/science/article/abs/pii/S2212686425002948"
        }
      ],
      "style": "archive",
      "caption": "Presenting my research",
      "src": "/images/story/msc-poster.jpg"
    },
    {
      "id": "stats-audience",
      "label": "The detour",
      "title": "Then I left the usual path.",
      "body": "After my master’s, I went into growth. Now I spend as much time thinking about how people make decisions as I do about physics.",
      "links": [
        {
          "text": "Full biography ↗",
          "url": "#details"
        },
        {
          "text": "My work →",
          "url": "/work"
        }
      ],
      "style": "archive",
      "caption": "A conversation about physics",
      "src": "/images/home/stats-audience.jpg"
    }
  ],
  "Work": [
    {
      "id": "prism",
      "label": "Selected work",
      "title": "Physics in public.",
      "body": "From a paper strip with a half twist to a question about the shape of time.",
      "links": [
        {
          "text": "YouTube ↗",
          "url": "https://www.youtube.com/@astrokshitij"
        },
        {
          "text": "Instagram ↗",
          "url": "https://www.instagram.com/astro.kshitij/"
        },
        {
          "text": "Talks →",
          "url": "/contact"
        }
      ],
      "style": "prism",
      "src": "/light/prism.webp"
    },
    {
      "id": "sand",
      "label": "Gravitation  /  Schematic",
      "title": "How energetic can a collision get?",
      "body": "My co-authors and I studied particle collisions near naked singularities.",
      "links": [
        {
          "text": "Read the paper ↗",
          "url": "https://www.sciencedirect.com/science/article/abs/pii/S2212686425002948"
        }
      ],
      "style": "motion",
      "src": ""
    },
    {
      "id": "sand",
      "label": "Products & AI",
      "title": "What happens after the first click?",
      "body": "BookMyForex is where I study growth. Next Orbit helps students explore physics. Axion is my experiment with a voice assistant for creators.",
      "links": [
        {
          "text": "Product case studies ↗",
          "url": "https://nextleap.app/portfolio/kshitij-pandey"
        },
        {
          "text": "Get in touch →",
          "url": "/contact"
        }
      ],
      "style": "motion blue",
      "src": ""
    }
  ],
  "Writing": [
    {
      "id": "claim",
      "label": "Writing",
      "title": "Notes & investigations.",
      "body": "",
      "links": [
        {
          "text": "Did an ancient text know the speed of light?",
          "url": "/blog/did-an-ancient-text-know-the-speed-of-light"
        },
        {
          "text": "The trouble with making science simple",
          "url": "/blog/the-trouble-with-making-science-simple"
        },
        {
          "text": "Can AI make a scientific discovery?",
          "url": "/blog/ai-is-getting-better-at-science"
        },
        {
          "text": "How might the universe end?",
          "url": "/blog/how-the-universe-might-actually-die"
        },
        {
          "text": "Browse the archive ↓",
          "url": "#details"
        }
      ],
      "style": "index",
      "src": "/light/claim.webp"
    }
  ],
  "Contact": [
    {
      "id": "chai",
      "label": "Contact",
      "title": "Pull up a chair.",
      "body": "Tell me what you’re working on, invite me to speak or point out something I missed.",
      "links": [
        {
          "text": "astrokshitij5@gmail.com ↗",
          "url": "mailto:astrokshitij5@gmail.com"
        },
        {
          "text": "Enquiry form ↗",
          "url": "#details"
        }
      ],
      "style": "chai",
      "src": "/light/chai.webp"
    }
  ]
} as const;
