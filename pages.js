/* Inner-page content. Loaded lazily the first time someone opens a page.
 *
 * Pages with a `view` use the full layout (header photo, nav, footer) drawn by views.js:
 *   about (also "creative developer"), projects (also "Gallery"), research (Papers), blog (Field Notes), playground, timeline,
 *   and cats (the easter egg behind the word "cats" on About).
 * `link` / `action` values are page ids: about, projects, research, blog, playground, timeline, socials, hobbies, contact, cats.
 *
 * The other pages (socials, hobbies, contact) use the simple layout.
 * Everything in [brackets] is a placeholder to replace with your own content.
 * Block types: "grid" (cards), "list" (rows), "text" (paragraph), "links" (pill links).
 * Your social links and email live in links.js (LINKS below), so change them there.
 */
(() => {
  const LINKS = window.AZZAH_LINKS || {};

window.AZZAH_PAGES = {
  about: {
    view: 'about',
    title: 'About Azzah',
    subtitle: 'Full-stack developer · Product builder · Research enthusiast',
    photo: 'images/azzah-avatar.jpg',
    photoAlt: 'Portrait of Azzah at a sunlit wooden desk',
    name: 'Azzah',
    role: "I build software to fix life's little annoyances.",
    heading: "Can we build it? Yes, we can.",
    paragraphs: [
      "Hi! I'm Azzah. I'm a full-stack developer.",
      "But I'm not JUST a developer. I work across the entire product lifecycle, from figuring out what needs to exist to designing how it looks, building how it works, and getting it into people's hands. From product identity and branding to the actual engineering, I enjoy being involved in the entire process.",
      "My work spans web applications, browser and editor extensions, data pipelines, and technical research. And some of these projects have found their way to real users.",
      "Research has been another constant. I've explored authentication protocols, organisational digital footprints, disaster communication, and healthcare digital twins, with three research papers across different areas of computer science.",
      "I graduated with a Bachelor of Technology in Computer Science from Amity University Noida in 2026. I'm based in India, and outside of work, I'm super into cats. :)"
    ],
    // A small easter egg: the first whole-word `word` in the paragraphs above links to `page`, with a `tip` on hover.
    egg: { word: 'cats', page: 'cats', tip: 'click it' },
    // "What I do": [heading, text]
    columns: [
      ['Product development', 'Ideas are nice. Working products are better. I build full-stack applications and MVPs, handling everything from the initial concept and interface to backend development and deployment.'],
      ['Extensions & developer tools', 'Small improvements to everyday workflows. I’ve built tools for job applications and code navigation, with a particular interest in making repetitive tasks less tedious.'],
      ['Data & automation', 'Working with data doesn’t have to mean endless spreadsheets. I build pipelines, automate reporting and turn raw information into something people can actually use.'],
      ['Research & technical exploration', 'I enjoy investigating how things work, evaluating technologies and exploring solutions to problems in cybersecurity, networking and emerging technologies.'],
    ],
    // "Branding and graphics": logo and brand cards under "What I do".
    // Put the files in images/ (square images work best) and set `image` and `alt` on each item.
    // Items without an image are left out, and the whole section stays hidden until one has an image.
    branding: {
      title: 'Branding and graphics',
      items: [
        { title: 'HerCode', subtitle: 'Logo', image: '', alt: '' },          // TODO: HerCode community logo, e.g. image: 'images/hercode-logo.png'
        { title: 'Onextap', subtitle: 'Logo', image: '', alt: '' },          // TODO: Onextap logo
        { title: 'Onextap', subtitle: 'Brand identity', image: '', alt: '' }, // TODO: Onextap branding (logo variations, brand colours, typography)
      ],
    },
    // [label, page id, primary?]
    actions: [['Browse Projects', 'projects', true], ['Read Papers', 'research'], ['Say hello', 'contact']],
  },

  projects: {
    view: 'gallery',
    title: 'Projects',
    subtitle: 'Selected web tools, playful experiments, and sunny interfaces crafted between 2023 and 2026.',
    // `summary` is the headline on the card (and the first line of the pop-up). `details` can be one paragraph or a list.
    // Optional: `stats` (shown under the tags), `repo` ('owner/name', shows "View on GitHub"), `action`, `showcase`.
    items: [
      {
        title: 'Onextap', year: '', // TODO: add the year
        tags: ['Product development', 'SaaS', 'Job board and Browser extension'],
        stats: ['700+ installs', '8 active users'],
        image: 'images/project-sunspot.jpg', alt: 'Onextap interface preview', // TODO: replace with an Onextap image (this is a sample picture)
        summary: 'Job applications shouldn’t feel like filling out the same form a hundred times. And you shouldn’t have to fight the ATS system.',
        details: [
          'Every job application asks for the same information. Your name, experience, education, links. The only thing that changes is where the form decides to hide it.',
          'Onextap brings job discovery and application autofill into one place. I built a browser extension that reads application forms, maps fields to a saved user profile and fills them in with a click. It also uses generative AI to draft personalised answers and cover letters, leaving users in control of what gets submitted.',
          'The product includes a job board, profile management, authentication and a backend that ties everything together. It supports major application platforms including Greenhouse, Workday, Lever and Ashby.',
          'I also designed the product’s identity from scratch: logo, colour palette, typography and interface. Basically, if it needed to exist for Onextap to become a product, I probably had my hands in it.',
        ],
        highlights: [
          'Built with: JavaScript, Node.js, OAuth, generative AI.',
          'My role: Product conceptualisation, brand identity, UI/UX, frontend and backend development.',
        ],
        // Shown at the end of the pop-up. Each group appears once it has images: { image: 'images/….png', alt: '…' }
        showcase: {
          title: 'A little more than just code.',
          intro: 'I wanted Onextap to have an identity of its own, not just another dashboard with a logo attached to it.',
          items: [
            { title: 'Brand identity', images: [] }, // TODO: images: Logo variations · Brand colours · Typography · Visual language
            { title: 'Product design', images: [] }, // TODO: images: Dashboard · Browser extension · Application interface
            { title: 'Under the hood', images: [] }, // TODO: images: Architecture · Field mapping · Authentication · AI integration
          ],
        },
      },
      {
        title: 'Chicken Nugget', year: '', // TODO: add the year
        tags: ['Developer tooling', 'VS Code extension'],
        stats: ['100+ users'],
        image: 'images/project-synth.jpg', alt: 'Chicken Nugget interface preview', // TODO: replace with a Chicken Nugget image (this is a sample picture)
        summary: 'Searching your code shouldn’t be the hardest part of writing it.',
        details: [
          'VS Code has a built-in search, but sometimes you want a little more control over how you search and how your editor looks.',
          'Chicken Nugget is an extension I built to make both a little easier. It adds keyword search with regular expression support, letting developers look for specific classes, variables, objects and other elements across their code.',
          'It also gives you control over your editor’s appearance, with preset and custom themes, alongside personalised syntax highlighting. You can change the colours of individual syntax elements without having to redesign your entire environment.',
          'A small tool, built around two things developers spend a lot of time doing: finding code and looking at it.',
        ],
        highlights: [
          'Built with: JavaScript, VS Code Extension API.',
          'My role: Concept, extension development, search functionality and customisation features.',
        ],
        repo: '', // TODO: the Chicken Nugget repository as 'owner/name'; "View on GitHub" appears once it's set
      },
      {
        title: 'SSH Attack Analytics', year: '', // TODO: add the year
        tags: ['Cybersecurity', 'Data engineering', 'Security analytics'],
        image: 'images/project-folio.jpg', alt: 'SSH Attack Analytics interface preview', // TODO: replace with an SSH Attack Analytics image (this is a sample picture)
        summary: 'A honeypot can tell you who’s knocking. The logs tell you a lot more.',
        details: [
          'A honeypot collects activity from attackers probing exposed systems. The problem is that raw logs are noisy, unstructured and not particularly useful when you’re trying to understand what’s happening.',
          'I worked on a pipeline that takes this raw activity and turns it into something worth analysing.',
          'The system ingests SSH honeypot logs, cleans and normalises the data, and stores it in PostgreSQL. Splunk dashboards make it easier to explore attack frequency, source locations and recurring patterns.',
          'I also developed correlation rules to identify meaningful activity and used the findings to inform defensive rules.',
          'The idea was to move beyond collecting attack data and actually make sense of it.',
        ],
        highlights: [
          'Built with: Python, PostgreSQL, Splunk.',
          'My role: Data ingestion, preprocessing, database integration, dashboard development and security analysis.',
        ],
      },
      {
        title: 'Marginalia Reader', year: '2024', tags: ['Local-first', 'IndexedDB', 'UI'],
        image: 'images/project-marginalia.jpg', alt: 'Marginalia Reader interface preview',
        summary: 'Distraction-free local-first longform reader that anchors handwritten-style margin notes directly to paragraph hashes in IndexedDB.',
        details: 'Inspired by the joy of reading a paperback on a blanket. Keeps every highlight and margin reflection stored offline in your browser with instant full-text recall.',
        highlights: [
          'Content-addressed paragraph anchoring resilient to minor text edits',
          '100% offline-capable IndexedDB storage with JSON/Markdown export',
          'Warm cream paper surface tuned for sustained afternoon reading',
        ],
        repo: 'azzah/marginalia-reader',
        action: ['Read Field Notes', 'blog'],
      },
      {
        title: 'Flatland Canvas', year: '2024', tags: ['SVG', 'Spatial UI', 'Rust'],
        image: 'images/project-flatland.jpg', alt: 'Flatland Canvas interface preview',
        summary: 'Infinite spatial SVG diagramming canvas powered by a Rust/WASM layout constraint solver for calm system sketching.',
        details: 'Combines crisp vector Bezier connectors with deterministic grid snapping and lightweight spatial indexing so large architectural boards remain fluid.',
        highlights: [
          'WASM quadtree spatial index handling 5,000+ vector nodes smoothly',
          'Deterministic orthogonal & curved Bezier connector routing',
          'Clean SVG and declarative JSON scene serialization',
        ],
        repo: 'azzah/flatland-canvas',
        action: ['View Related Paper', 'research'],
      },
      {
        title: 'Papergrain Shaders', year: '2023', tags: ['GLSL', 'CSS', 'Open Source'],
        image: 'images/project-papergrain.jpg', alt: 'Papergrain Shaders interface preview',
        summary: 'Open-source collection of lightweight GLSL fragment shaders and SVG turbulence filters for tactile paper fibers and dappled leaf shadows.',
        details: 'Designed to bring physical warmth to flat digital surfaces without heavy bitmap textures—rendering procedural organic grain and soft canopy shadows at sub-millisecond cost.',
        highlights: [
          'Drop-in CSS SVG filter snippets and React shader hooks',
          'Zero external texture downloads (< 2KB gzipped)',
          'Interactive shader grain preview available in Playground',
        ],
        repo: 'azzah/papergrain-shaders',
        action: ['Try in Playground', 'playground'],
      },
    ],
    // "Little marks I’ve made.": the logos, at the end of this page, each on a little garden sign.
    // Clicking a sign opens it large on a light and a dark background. Add a logo by copying an item.
    // Put the files in images/logos/ and set `src`. Until a file is set (or if the path is wrong) a marked placeholder shows.
    //   name · for (one line on what it's for) · idea (one honest line about the idea; left out while empty)
    //   image: { src, alt, srcOnDark }   one file. `srcOnDark` is optional: a version made for dark backgrounds.
    //   pieces: [front, back]            two files that complete the logo when put together (hover or click to join them);
    //                                    each is { src, srcOnDark } like `image`. `alt` on the item describes them joined.
    //   join: 'side'                     the two meet edge to edge, or 'stack': one lies on top of the other.
    marks: {
      title: 'Little marks I’ve made.',
      subtitle: 'Two logos, drawn for things I cared about.',
      items: [
        {
          name: 'HerCode',
          for: 'For HerCode, a women-in-tech community I help organise.',
          idea: 'Just half of a woman’s face and a square bracket, the kind you use in code.',
          image: { src: '', alt: 'HerCode logo: half of a woman’s face beside a square code bracket' }, // TODO: add the file, e.g. src: 'images/logos/hercode.png'
        },
        {
          name: 'Onextap',
          for: 'For Onextap, the job-application tool I built.',
          idea: '', // TODO: one honest line about what the Onextap logo represents
          alt: 'Onextap logo: the front and back of the card put together',
          pieces: [
            { src: '', alt: 'Front of the Onextap card' }, // TODO: add the front, e.g. src: 'images/logos/onextap-front.png'
            { src: '', alt: 'Back of the Onextap card' },  // TODO: add the back, e.g. src: 'images/logos/onextap-back.png'
          ],
          join: 'side', // TODO: check against the real files: 'side' if the halves meet edge to edge, 'stack' if one lies over the other
        },
      ],
    },
  },

  research: {
    view: 'papers',
    title: 'Papers & Publications',
    subtitle: 'Not everything starts with a product. Some things start with a question that refuses to go away. My research spans cryptography, cybersecurity and computer networking. I’ve worked on authentication protocols, organisational digital exposure and resilient communication systems.',
    topics: ['Cryptography', 'Cybersecurity', 'Computer networking', 'Tooling', 'Spatial UI'],
    me: 'Azzah',      // this author is shown in bold
    // The tag line reads: topic · tags · venue year. `abstract` can be one paragraph or a list.
    // Optional: `url` (shows "Read paper"), `pages`, `bibtex` (Cite tab) and `repo` (Code tab). A paper without a `title` is hidden.
    items: [
      {
        year: '2025', venue: 'IEEE ICCCMLA', topic: 'Cryptography', tags: ['Authentication'],
        title: 'Low Friction Dual Layer Password Authentication Protocol',
        authors: ['Azzah'], // TODO: add co-authors, if any
        abstract: [
          'Security and usability don’t always get along. Adding more authentication steps can improve protection, but it can also make the experience unnecessarily complicated.',
          'This paper explores a dual-layer password authentication protocol designed to introduce an additional layer of security while keeping the authentication process low-friction.',
        ],
        highlights: ['Focus: Authentication protocol design and balancing security with usability.'],
        url: '', // TODO: link to the paper ("Read paper" appears once it's set)
      },
      {
        year: '2026', venue: 'JIMS', topic: 'Cybersecurity', tags: ['Attack surface assessment'],
        title: 'Risk-Oriented Framework for Organisational Digital Footprint',
        authors: ['Azzah'], // TODO: add co-authors, if any
        abstract: [
          'An organisation’s digital footprint extends beyond the assets it actively manages. Public-facing infrastructure, exposed services and overlooked digital assets can all introduce security risks.',
          'This research explores a risk-oriented framework for assessing organisational digital footprints, with an emphasis on identifying exposure, evaluating potential risks and prioritising remediation.',
        ],
        highlights: ['Focus: Digital asset visibility, risk assessment and exposure management.'],
        url: '', // TODO: link to the paper ("Read paper" appears once it's set)
      },
      {
        year: '', venue: '', // TODO: year and venue, if published
        topic: 'Computer networking', tags: ['LoRa mesh', 'Disaster communication'],
        title: '', // TODO: exact title of the ABOT disaster communication paper. This paper stays hidden until it has a title.
        authors: ['Azzah'], // TODO: add co-authors, if any
        abstract: [
          'When conventional communication infrastructure fails during a disaster, the ability to exchange information becomes critical.',
          'This research explores an infrastructure-free communication approach using LoRa mesh networking to relay distress signals and GPS-based survivor locations between nodes.',
          'The work investigates routing strategies under varying infrastructure damage conditions, comparing classical approaches with learning-based routing through simulation.',
        ],
        highlights: ['Focus: Decentralised communication, adaptive routing and disaster-resilient networks.'],
        url: '', // TODO: link to the paper ("Read paper" appears once it's set)
      },
      {
        year: '2023', venue: 'ACM Hypertext', topic: 'Tooling', pages: 8,
        title: 'Local-First Marginalia for Longform Reading',
        authors: ['Azzah', 'David Okafor'],
        abstract: 'We describe a resilient text-anchoring scheme and CRDT-compatible IndexedDB schema for private margin annotations on evolving web essays, preserving reader notes across minor author revisions without central servers.',
        bibtex: `@inproceedings{azzah2023marginalia,
  title={Local-First Marginalia for Longform Reading},
  author={Azzah and Okafor, David},
  booktitle={Proceedings of the ACM Conference on Hypertext and Social Media},
  year={2023},
  publisher={ACM}
}`,
        repo: 'azzah/marginalia-reader',
      },
      {
        year: '2022', venue: 'IEEE VIS', topic: 'Spatial UI', pages: 6,
        title: 'Deterministic Grid Snap for Infinite Boards',
        authors: ['Sora Chen', 'Azzah'],
        abstract: 'We formalize a scale-invariant snapping algebra for zoomable infinite canvases that prevents floating-point drift and guarantees consistent alignment across collaborative clients at arbitrary zoom levels.',
        bibtex: `@inproceedings{chen2022deterministic,
  title={Deterministic Grid Snap for Infinite Boards},
  author={Chen, Sora and Azzah},
  booktitle={IEEE Visualization Conference (VIS)},
  year={2022},
  publisher={IEEE}
}`,
        repo: 'azzah/deterministic-grid-snap',
      },
    ],
    // "Beyond the Code." — shown right after the publications list on this page.
    // One line per achievement. `icon` is a Lucide icon name (lucide.dev); the ones available are
    // listed in views.js under ICON (users, heart-handshake, trophy, code-xml, hand-heart, mic, award).
    // `intro` is optional: delete that line to hide it.
    achievements: {
      title: 'Beyond the Code.',
      intro: 'I’ve always enjoyed being part of communities, contributing to initiatives, and getting involved in things outside my usual work.',
      items: [
        { icon: 'users', title: 'IEEE Ambassador', subtitle: '17.0' },
        { icon: 'heart-handshake', title: 'HerCode', subtitle: 'Community Organiser · Women in Tech' },
        { icon: 'trophy', title: 'DoraDAO', subtitle: 'Second Place · Mini Hackathon (ExitScript)' },
        { icon: 'code-xml', title: 'GSSoC', subtitle: 'Contributor · GirlScript Summer of Code' },
        { icon: 'hand-heart', title: 'Volunteering', subtitle: 'NGO Volunteer' }, // TODO: NGO name (copy: "Volunteer – [NGO name]")
        { icon: 'mic', title: 'Alytens', subtitle: 'Guest Speaker · Seminar' }, // TODO: confirm role (copy: "[Participation/role] – Alytens Seminar"; kept "Guest Speaker" from the old "Webinar Guest Speaker")
      ],
    },
  },

  timeline: {
    view: 'timeline',
    title: 'Timeline',
    subtitle: 'A chronological log of sunny web tools, research publications, and quiet essays from 2022 to 2026.',
    items: [
      { year: '2026', season: 'Spring', kind: 'Project', title: 'Released Sunspot Park Map', summary: 'WebGL solar canopy shadow explorer for discovering warm lawn spots and shaded benches.', link: 'projects' },
      { year: '2025', season: 'Autumn', kind: 'Paper', title: 'Published "Calm Interfaces in Spatial Canvases" at ACM CHI', summary: 'Empirical study on illustrated spatial homepages and low-fatigue software surfaces.', link: 'research' },
      { year: '2025', season: 'Summer', kind: 'Project', title: 'Built Lawn Synth Studio & Folio Type Specimen', summary: 'Two browser-native creative tools crafted for acoustic warmth and editorial typography.', link: 'projects' },
      { year: '2024', season: 'Winter', kind: 'Paper', title: 'Reactive Layout Primitives for Flatland at ACM UIST', summary: 'Sub-2ms WASM constraint kernel powering Flatland Canvas and Marginalia Reader.', link: 'research' },
      { year: '2023', season: 'Summer', kind: 'Paper', title: 'Paper-Grain Shaders at SIGGRAPH & Marginalia at Hypertext', summary: 'Open-sourced procedural paper grain shaders and local-first reading tools.', link: 'research' },
      { year: '2022', season: 'Autumn', kind: 'Field Note', title: 'Started researching calm, sunny software', summary: 'First IEEE VIS publication on deterministic grid snapping and founding principles.', link: 'blog' },
    ],
  },

  blog: {
    view: 'notes',
    title: 'Field Notes',
    subtitle: 'Short essays on software craft, sunny walks, golden hour palettes, and building slowly.',
    items: [
      {
        date: 'May 2026', readTime: '4 min read',
        title: 'Why a Park Lawn Makes a Calmer Homepage',
        excerpt: 'Replacing stacked hero banners with an illustrated afternoon lawn lets curiosity guide exploration at human speed.',
        body: [
          'Most developer portfolios open with a resume bullet list dressed in dark neon gradients. Yet the best software tools feel less like a pitch deck and more like a quiet park bench where you already know where everything lives.',
          'By placing Projects on the sunbather towel, Papers beside the reader, and About Me with the guitarist, spatial memory replaces nested dropdowns. And for keyboard and screen-reader navigation, a single toggle transitions the lawn into an accessible high-contrast directory.',
        ],
      },
      {
        date: 'February 2026', readTime: '3 min read',
        title: 'Designing for Golden Hour Light',
        excerpt: 'Balancing warm paper creams (#FAFAEC) and deep olive shadows (#2E4200) so afternoon sunlight never washes out interface contrast.',
        body: [
          'Reading outdoors on a laptop quickly exposes fragile low-contrast grays. Pairing warm unbleached cream surfaces with deep woodland olive ink keeps contrast well above WCAG AA while preserving an organic, sunlit character.',
          'When Golden Hour mode is toggled on the lawn, subtle amber warmth settles across the grass while canopy scrims hold navigation text crisp and legible.',
        ],
      },
      {
        date: 'November 2025', readTime: '5 min read',
        title: 'Small Tools Built for One Afternoon',
        excerpt: 'How constraining scope to a single weekend shader or synth patch produces more durable, joyful software.',
        body: [
          'Lawn Synth Studio started as a single Web Audio sine wave tuned to an open-G guitar chord on a Saturday afternoon. Keeping tools small means every knob, shadow, and hover state receives real care.',
          'You can play with simplified versions of those acoustic chords and paper-grain shaders directly inside the Playground.',
        ],
      },
    ],
  },

  playground: {
    view: 'playground',
    title: 'Playground',
    subtitle: 'Small interactive toys from Lawn Synth Studio and Papergrain Shaders.',
    synth: {
      kicker: 'Web Audio · Polyphonic Pad',
      title: 'Mini Lawn Synth',
      text: 'Tap a chord pad below to strum a warm filtered triangle-wave arpeggio inspired by Lawn Synth Studio.',
      // [name, frequencies in Hz, description]
      chords: [
        ['Cmaj7', [261.63, 329.63, 392.0, 493.88], 'Warm noon grass'],
        ['Fmaj7', [174.61, 220.0, 261.63, 329.63], 'Dappled oak shade'],
        ['Am7', [220.0, 261.63, 329.63, 392.0], 'Acoustic afternoon'],
        ['G6', [196.0, 246.94, 293.66, 329.63], 'Golden hour breeze'],
      ],
    },
    grain: {
      kicker: 'SVG Turbulence · Canopy Shadow Study',
      title: 'Papergrain & Sun Angle',
      text: 'Adjust afternoon sun angle and paper fiber density across warm cream and olive swatches.',
    },
  },

  // The easter egg behind "cats" on About (not in any menu). The cat is the one from the picnic on the lawn.
  cats: {
    view: 'cats',
    title: 'You found the cat.',
    subtitle: "A small detour, since I'm super into cats.",
    pet: 'Pet the cat',                             // the cat is a button: hover, focus or tap it
    hint: 'Hover or tap the cat to give it a pet.',
    purr: 'Purr.',                                  // read out to screen readers when it's petted
    actions: [['Back to About', 'about']],
  },

  socials: {
    color: '#4C8FD6', kicker: 'Socials', title: 'Find me around',
    intro: 'Say hi wherever you hang out.',
    blocks: [
      { type: 'links', heading: 'Elsewhere', items: [['GitHub', LINKS.github || '#'], ['LinkedIn', LINKS.linkedin || '#'], ['Instagram', LINKS.instagram || '#'], ['Email', 'mailto:' + (LINKS.email || '')]] },
    ],
  },
  hobbies: {
    color: '#E3B23C', kicker: 'Hobbies & Fun facts', title: 'Off the clock',
    intro: 'The off-the-clock stuff, plus a few fun facts.',
    blocks: [
      { type: 'grid', heading: 'Things I love', items: [
        ['[Hobby]', '[A line about it.]', '#E3B23C'],
        ['[Hobby]', '[A line about it.]', '#2E8C8A'],
        ['[Hobby]', '[A line about it.]', '#E2604B'],
      ] },
      { type: 'list', heading: 'Fun facts', items: [['[Fun fact]', ''], ['[Fun fact]', ''], ['[Fun fact]', '']] },
    ],
  },
  contact: {
    color: '#3E9B4F', kicker: 'Contact', title: 'Have something in mind?',
    intro: 'A product idea, a workflow that needs fixing, a dataset that needs making sense of, or a problem you haven’t figured out yet?',
    blocks: [
      { type: 'text', text: 'I’m always interested in building something useful.' },
      { type: 'links', heading: 'Reach me', items: [['Let’s talk', 'mailto:' + (LINKS.email || '')], ['LinkedIn', LINKS.linkedin || '#']] },
    ],
  },
};
})();
