import { gameCollections, totalPuzzleCount } from "@/data/gameData";
import { siteConfig } from "@/data/siteConfig";

export type ContentSection = {
  heading: string;
  body?: string;
  items?: string[];
};

export type ContentPage = {
  title: string;
  description: string;
  seoTitle?: string;
  keywords?: string[];
  schemaType?: "AboutPage" | "Article" | "Blog" | "ContactPage" | "FAQPage" | "HowTo" | "PrivacyPolicy" | "TermsOfService" | "WebPage";
  eyebrow?: string;
  updated?: string;
  intro: string;
  sections: ContentSection[];
};

const gameName = siteConfig.name;
const contact = siteConfig.contactEmail;
const updated = siteConfig.legalLastUpdated;
const collectionCount = gameCollections.length;

export const pageContent = {
  about: {
    title: "About JigMerge",
    seoTitle: `About ${gameName} - Free Online Tile Merge Puzzle`,
    description: `Learn about ${gameName}, a free browser puzzle game built around image tiles, merged groups, and collection-based play.`,
    keywords: ["about JigMerge", "JigMerge game", "tile merge puzzle", "browser puzzle game"],
    schemaType: "AboutPage",
    intro: "JigMerge turns picture restoration into a clean browser puzzle built for quick sessions and deeper focus.",
    sections: [
      {
        heading: "Our Game",
        body: `${gameName} is a browser puzzle game where players restore scrambled pictures by swapping square tiles. When correct neighbors meet, they merge into larger groups, which makes progress visible and gives every board a satisfying rhythm.`,
      },
      {
        heading: "What Players Can Expect",
        items: [
          `${collectionCount} numbered collections with ${totalPuzzleCount} playable puzzle boards.`,
          "Compact starter boards, fuller classic boards, and larger expert boards.",
          "Instant browser play with no account, app store, or download flow.",
          "A warm visual theme inspired by the original JigMerge game interface.",
          "Helpful guides, blog posts, and related puzzle game recommendations.",
        ],
      },
      {
        heading: "Design Philosophy",
        body: "JigMerge is designed around calm decisions. The controls are simple, but strong solves depend on visual memory, pattern reading, and knowing when to build from reliable anchors instead of guessing.",
      },
      {
        heading: "Contact the Team",
        body: `Send feedback, bug reports, accessibility notes, or partnership questions through the Contact page or by email at ${contact}.`,
      },
    ],
  },
  accessibility: {
    title: "Accessibility Statement",
    seoTitle: `Accessibility Statement | ${gameName}`,
    description: `${gameName} is committed to accessible website navigation, readable content, and ongoing improvements to the embedded puzzle player.`,
    keywords: ["JigMerge accessibility", "accessible puzzle game", "web accessibility statement"],
    updated,
    intro: "Our commitment to making the JigMerge website clear, usable, and easier to navigate.",
    sections: [
      {
        heading: "Our Commitment",
        body: "We aim to make the website conform to WCAG 2.1 Level AA where practical and to improve the puzzle player over time. The game is highly visual, so some barriers remain, but the surrounding site uses semantic HTML, readable copy, and responsive layouts.",
      },
      {
        heading: "Website Measures",
        items: [
          "Semantic headings and landmark regions for page structure.",
          "Keyboard-accessible navigation and links.",
          "Responsive layouts for desktop, tablet, and mobile screens.",
          "Strong color contrast across main text, navigation, and buttons.",
          "Descriptive text for website imagery and game listings.",
        ],
      },
      {
        heading: "Game Limitations",
        items: [
          "The live puzzle player relies on visual image comparison.",
          "Some tile interactions use drag or pointer input.",
          "Audio and animation options may not cover every accessibility need yet.",
        ],
      },
      {
        heading: "Feedback",
        body: `If you encounter an accessibility barrier, contact us at ${contact}. Include the page, browser, device, and the issue you experienced so we can investigate.`,
      },
    ],
  },
  blog: {
    title: "Blog",
    seoTitle: `JigMerge Blog - Puzzle Strategy, Science, and Reviews`,
    description: `Read ${gameName} articles about puzzle strategy, focus, family play, browser puzzle reviews, and the game itself.`,
    keywords: ["JigMerge blog", "puzzle strategy articles", "browser puzzle guide"],
    schemaType: "Blog",
    eyebrow: "Articles",
    intro: "Long-form JigMerge articles adapted from the original project and expanded for deeper puzzle guidance.",
    sections: [
      {
        heading: "What We Publish",
        items: [
          "Beginner and advanced JigMerge strategy guides.",
          "Puzzle science and focus articles written in practical language.",
          "Family, screen-time, and kid-friendly puzzle play guidance.",
          "Browser puzzle game reviews and selection checklists.",
        ],
      },
      {
        heading: "Editorial Approach",
        body: "Articles are written for players first. We keep the advice concrete, explain how it applies to actual JigMerge boards, and avoid treating puzzle play as a substitute for professional medical or educational guidance.",
      },
    ],
  },
  contact: {
    title: "Contact Us",
    seoTitle: `Contact ${gameName} Support`,
    description: `Get in touch with the ${gameName} team for support, gameplay feedback, partnerships, accessibility concerns, or privacy questions.`,
    keywords: ["contact JigMerge", "JigMerge support", "puzzle game contact"],
    schemaType: "ContactPage",
    intro: "Have a question, suggestion, partnership idea, or policy concern? Send us the details.",
    sections: [
      {
        heading: "Contact Details",
        items: [
          `Email: ${contact}`,
          "Response time: usually within 48 hours.",
          "Support area: gameplay issues, website bugs, accessibility notes, privacy questions, and partnerships.",
        ],
      },
      {
        heading: "What to Include",
        items: [
          "The page or collection you were using.",
          "Your browser, device, and operating system.",
          "A short description of what happened and what you expected.",
          "Screenshots or reproduction steps if you are reporting a bug.",
        ],
      },
      {
        heading: "Partnership Messages",
        body: "For advertising, publishing, or partnership questions, include the organization name, website, proposal summary, and the page or placement you are asking about.",
      },
    ],
  },
  "cookie-policy": {
    title: "Cookie Policy",
    seoTitle: `${gameName} Cookie Policy - Ads and Privacy Choices`,
    description: `Learn about cookies, local storage, advertising partners, and preference controls used by ${gameName}.`,
    keywords: ["JigMerge cookies", "cookie policy", "cookie preferences", "tracking cookies"],
    updated,
    intro: "This Cookie Policy explains how cookies and similar technologies may be used on JigMerge.",
    sections: [
      {
        heading: "What Are Cookies?",
        body: "Cookies are small text files placed on your device when you visit a website. They help sites work efficiently, remember basic choices, and provide information to site owners or advertising partners.",
      },
      {
        heading: "Essential Storage",
        items: [
          "Core site functionality and navigation.",
          "Security protections against abuse and technical threats.",
          "Game preferences or progress stored locally by the browser where supported.",
        ],
      },
      {
        heading: "Advertising Cookies",
        body: "Advertising partners may use cookies or similar technologies to serve ads and measure ad performance. You can manage cookies through your browser settings and advertising preference tools.",
      },
      {
        heading: "Cookie Questions",
        body: `If you have questions about cookies on ${gameName}, contact us at ${contact}.`,
      },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    seoTitle: `${gameName} Disclaimer`,
    description: `Read the ${gameName} disclaimer regarding gameplay, article content, external links, ads, and general website use.`,
    keywords: ["JigMerge disclaimer", "website disclaimer", "legal disclaimer"],
    updated,
    intro: `The information provided by ${gameName} is for general informational and entertainment purposes only.`,
    sections: [
      {
        heading: "Game Disclaimer",
        body: `${gameName} is a browser-based entertainment product provided free of charge. The game is offered as is without guarantees of performance, uptime, compatibility, or uninterrupted availability.`,
      },
      {
        heading: "No Professional Advice",
        body: "Articles about cognitive benefits, learning, family play, or screen time are informational only. They should not be treated as medical, educational, psychological, or legal advice.",
      },
      {
        heading: "External Links and Ads",
        body: "The site may contain links to third-party websites, embedded games, or advertisements. We do not control those external services and are not responsible for their content, policies, or availability.",
      },
      {
        heading: "Errors and Omissions",
        body: "We work to keep information accurate and useful, but we cannot guarantee completeness, timeliness, or error-free content.",
      },
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    seoTitle: `${gameName} FAQ - Gameplay, Collections, and Support`,
    description: `Frequently asked questions about ${gameName}, including gameplay, collections, devices, saving, and family-friendly play.`,
    keywords: ["JigMerge FAQ", "JigMerge help", "puzzle game questions"],
    schemaType: "FAQPage",
    intro: "Quick answers about JigMerge and the browser puzzle experience.",
    sections: [
      {
        heading: "Is JigMerge free?",
        body: "Yes. JigMerge is free to play in the browser with no download and no account required.",
      },
      {
        heading: "How do you play JigMerge?",
        body: "Choose a collection, study the image, then swap tiles until the picture is restored. Correct neighboring tiles merge into larger groups as you solve.",
      },
      {
        heading: "How many puzzles are included?",
        body: `${gameName} includes ${totalPuzzleCount} playable boards across ${collectionCount} numbered collections.`,
      },
      {
        heading: "What devices are supported?",
        body: "The game is designed for modern desktop, tablet, and mobile browsers. Larger screens usually make the expert boards easier to read.",
      },
      {
        heading: "Is JigMerge safe for children?",
        body: "The core game is family-friendly and does not require chat, account creation, or social posting. Parents should still supervise general web use and ads where present.",
      },
      {
        heading: "Why are there different board sizes?",
        body: "Starter collections use compact boards for quick play. Classic collections add more pieces and longer solve paths. Expert collections use larger boards for deeper focus.",
      },
    ],
  },
  "how-to-play": {
    title: "How To Play",
    seoTitle: `How to Play ${gameName} - Complete Guide`,
    description: `Learn how to play ${gameName}: choose collections, preview images, swap tiles, merge groups, and solve harder puzzle boards.`,
    keywords: ["how to play JigMerge", "JigMerge guide", "tile merge puzzle tutorial"],
    schemaType: "HowTo",
    intro: "Everything you need to know before your first JigMerge run.",
    sections: [
      {
        heading: "Choose a Collection",
        body: `Open the player and choose one of ${collectionCount} collections. Starter boards are best for learning, classic boards are better for steady sessions, and expert boards are built for slower focus.`,
      },
      {
        heading: "Study the Preview",
        body: "Before the board becomes scrambled, look for anchors: corners, strong colors, faces, shadows, edges, and any detail that can help you rebuild the image.",
      },
      {
        heading: "Swap Tiles",
        body: "Move tiles into stronger positions by comparing the image details inside each square. The challenge is not the shape of the tile; every tile is square. The challenge is reading color, texture, and continuation.",
      },
      {
        heading: "Use Merged Groups",
        body: "When correct neighbors meet, they merge into a larger group. Treat that group as a solved island and build outward from it.",
      },
      {
        heading: "Helpful Tips",
        items: [
          "Move tiles by region before chasing exact placement.",
          "Protect merged groups instead of constantly rearranging them.",
          "Use starter boards when you want a quick reset.",
          "Use expert boards when you want a longer visual memory challenge.",
        ],
      },
    ],
  },
  parents: {
    title: "Parents & Safety Guide",
    seoTitle: `Parents & Safety Guide | ${gameName}`,
    description: `${gameName} is a family-friendly browser puzzle game. Learn how parents can guide healthy puzzle sessions and safer web use.`,
    keywords: ["JigMerge for kids", "safe puzzle game", "family friendly browser game"],
    intro: "What parents should know about JigMerge, puzzle play, and healthy screen routines.",
    sections: [
      {
        heading: "A Contained Puzzle Activity",
        body: "JigMerge gives children a clear visual task: study a picture, move tiles, and restore the board. It avoids chat, player messaging, and account creation in the core game experience.",
      },
      {
        heading: "Why It Can Work for Families",
        items: [
          "Short starter boards can fit into limited screen-time windows.",
          "The visual task encourages observation and patience.",
          "Parents and children can talk through tile choices together.",
          "No physical puzzle table is required.",
        ],
      },
      {
        heading: "Parent Tips",
        items: [
          "Start with compact collections for younger players.",
          "Play together and ask what visual clues they notice.",
          "Set time limits before the session begins.",
          "Use browser or device parental controls where appropriate.",
        ],
      },
      {
        heading: "Contact",
        body: `Parents and guardians can contact us at ${contact} with safety, privacy, or accessibility questions.`,
      },
    ],
  },
  strategy: {
    title: "Strategy Guide",
    seoTitle: `${gameName} Strategy Guide - Solve Tile Merge Puzzles Better`,
    description: `Learn practical ${gameName} strategies for anchors, merged groups, board sizes, fewer guesses, and cleaner solves.`,
    keywords: ["JigMerge strategy", "tile merge puzzle tips", "solve JigMerge"],
    schemaType: "Article",
    intro: "A practical strategy guide for cleaner JigMerge solves and fewer random swaps.",
    sections: [
      {
        heading: "Start With Anchors",
        body: "Find the clearest details first: corners, strong color boundaries, faces, shadows, and lines that continue across multiple tiles. Anchors give the board structure.",
      },
      {
        heading: "Sort by Region",
        body: "Move likely sky, ground, character, object, or shadow tiles into the right neighborhood before trying to perfect every square. Regional sorting reduces board noise.",
      },
      {
        heading: "Protect Merged Groups",
        body: "A merged group is a solved island. Use its exposed edges as clues and avoid moving it unless you have a specific reason.",
      },
      {
        heading: "Adjust by Difficulty",
        items: [
          "Starter boards reward fast recognition and simple anchors.",
          "Classic boards reward slower organization and memory.",
          "Expert boards reward patience, grouping, and fewer guesses.",
        ],
      },
    ],
  },
  "difficulty-guide": {
    title: "Difficulty Guide",
    seoTitle: `${gameName} Difficulty Guide - Starter, Classic, and Expert Boards`,
    description: `Understand ${gameName} difficulty, board size, collection bands, and how to choose puzzle sessions that match your available focus.`,
    keywords: ["JigMerge difficulty", "puzzle difficulty guide", "JigMerge collections"],
    schemaType: "Article",
    intro: "Difficulty in JigMerge comes from board size, image detail, and how many tiles compete for attention.",
    sections: [
      {
        heading: "Starter Collections",
        body: "Collections 01 through 07 use compact 3x3 boards. They are the best place to learn the rules, practice anchors, and finish quick sessions.",
      },
      {
        heading: "Classic Collections",
        body: "Collections 08 through 13 use 6x6 boards. They keep the same rules but require better memory and more deliberate region building.",
      },
      {
        heading: "Expert Collections",
        body: "Collections 14 through 19 use 9x9 boards. They are best for players who want deeper focus and longer image-restoration runs.",
      },
      {
        heading: "Choosing a Board",
        items: [
          "Pick Starter when you have a few minutes.",
          "Pick Classic when you want steady focus.",
          "Pick Expert when you want a larger visual challenge.",
        ],
      },
    ],
  },
  "game-mechanics": {
    title: "Game Mechanics",
    seoTitle: `${gameName} Mechanics - Tile Swapping, Merging, and Collections`,
    description: `Learn how ${gameName} works, including preview memory, tile swapping, group merging, collection sizes, and puzzle feedback.`,
    keywords: ["JigMerge mechanics", "tile swapping", "tile merging puzzle"],
    schemaType: "Article",
    intro: "JigMerge combines square tile swapping with visible group merging and collection-based progression.",
    sections: [
      {
        heading: "Preview Memory",
        body: "Each board begins from a complete image. Use that moment to remember the most useful landmarks before the tiles scatter.",
      },
      {
        heading: "Tile Swapping",
        body: "The core move is simple: swap square tiles into better positions. Every decision should test a visual clue.",
      },
      {
        heading: "Group Merging",
        body: "Correct neighboring tiles merge into larger pieces. This makes progress readable and reduces the number of loose decisions on the board.",
      },
      {
        heading: "Collection Progression",
        body: `${gameName} includes ${collectionCount} collections and ${totalPuzzleCount} boards. The collection bands move from Starter to Classic to Expert as board size increases.`,
      },
    ],
  },
  "privacy-policy": {
    title: "Privacy Policy",
    seoTitle: `${gameName} Privacy Policy - Data and Ads`,
    description: `Read the ${gameName} Privacy Policy and learn how data, local storage, contact messages, cookies, and ads are handled.`,
    keywords: ["JigMerge privacy policy", "data protection", "cookie policy puzzle game"],
    schemaType: "PrivacyPolicy",
    updated,
    intro: `At ${gameName}, we aim to be transparent about how data is handled.`,
    sections: [
      {
        heading: "Information You Provide",
        body: "When you contact us, you may voluntarily provide your name, email address, and message content. We use that information to respond to your request.",
      },
      {
        heading: "Automatically Collected Information",
        items: [
          "Browser type and version.",
          "Device and operating system information.",
          "Pages visited and general usage signals.",
          "Referring website or search engine where available.",
        ],
      },
      {
        heading: "Cookies and Local Storage",
        body: "Cookies and browser local storage may be used for site functionality, ads, preferences, and game behavior. See the Cookie Policy for more detail.",
      },
      {
        heading: "Advertising Partners",
        body: "Third-party advertising providers may use cookies or similar technologies to serve and measure ads. Their policies apply to their own services.",
      },
      {
        heading: "Children's Privacy",
        body: "The game is designed to be family-friendly and does not require account registration. We do not knowingly collect personal information from children under 13.",
      },
      {
        heading: "Privacy Questions",
        body: `If you have questions about this Privacy Policy, contact us at ${contact}.`,
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    seoTitle: `Terms of Service | ${gameName}`,
    description: `Read the ${gameName} Terms of Service and understand the rules for using our free browser puzzle game and website.`,
    keywords: ["JigMerge terms of service", "terms and conditions", "usage agreement"],
    schemaType: "TermsOfService",
    updated,
    intro: `Welcome to ${gameName}. By accessing or using the website and game, you agree to these Terms of Service.`,
    sections: [
      {
        heading: "Acceptance of Terms",
        body: `By accessing ${gameName}, you acknowledge that you have read, understood, and agree to these Terms of Service and our Privacy Policy.`,
      },
      {
        heading: "Description of Service",
        body: `${gameName} provides a free browser puzzle game, supporting articles, related game pages, and informational resources.`,
      },
      {
        heading: "Acceptable Use",
        items: [
          "Do not use the service for illegal or unauthorized purposes.",
          "Do not attempt unauthorized access to systems or servers.",
          "Do not disrupt or interfere with website operation.",
          "Do not copy, redistribute, or reverse-engineer game assets or content except where permitted by law.",
        ],
      },
      {
        heading: "Advertisements",
        body: `${gameName} may display third-party advertisements to support free access. Advertisement placement does not mean we endorse the advertised product or service.`,
      },
      {
        heading: "Limitation of Liability",
        body: `${gameName} is provided as is and as available. To the fullest extent permitted by law, we are not liable for indirect, incidental, special, consequential, or punitive damages related to your use of the service.`,
      },
      {
        heading: "Terms Questions",
        body: `If you have questions about these Terms of Service, contact us at ${contact}.`,
      },
    ],
  },
} satisfies Record<string, ContentPage>;

export type PageKey = keyof typeof pageContent;
