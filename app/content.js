// Public directory content. Roles reflect Dekan's own account of his work.
export const sections = [
  {
    id: 'infrastructure', title: 'Infrastructure & AI',
    description: 'Projects for running AI closer to home, making sense of meetings, and managing shared resources.',
    projects: [
      {
        id: 'hyperlocal-ai-pilot',
        title: 'Hyperlocal Sovereign AI Pilot',
        description: 'A proposal for neighbors to share the cost of running AI models, with plans for networking, power, and hardware.',
        href: 'https://artifacts.raidguild.org/hyperlocal-ai-pilot/',
        action: 'Read the proposal',
      },
      {
        id: 'jev-memory-lab',
        title: 'JEV / Memory Lab',
        description: 'Replay 85 examples from meeting notes to see how a model identifies decisions, actions, and open questions.',
        href: 'https://portal-artifacts-production.up.railway.app/jev-memory-lab/',
        action: 'Explore the lab',
      },
      {
        id: 'cookiejar',
        title: 'CookieJar',
        description: 'Spend from a shared Safe allowance and sign a reason for each payment with your wallet.',
        href: 'https://cookiejar.raidguild.org/',
        action: 'Explore CookieJar',
      },
      {
        id: 'web-presence-map',
        title: 'RaidGuild Web Presence Map',
        description: 'Trace the connections between RaidGuild’s public sites, member tools, and services.',
        href: 'https://portal-artifacts-production.up.railway.app/web-presence-map/',
        action: 'Open the map',
      },
    ],
  },
  {
    id: 'games', title: 'Games',
    description: 'Four worlds you can play in your browser.',
    projects: [
      {
        id: 'the-long-crossing',
        title: 'The Long Crossing',
        description: 'Pilot a four-legged survey walker across the dunes and launch a drone to scout the way to Sirocco Oasis.',
        href: 'https://artifacts.raidguild.org/the-long-crossing/',
      },
      {
        id: 'dune-relay',
        title: 'Dune Relay',
        description: 'Solve match-three puzzles to restore a waterway across a desert kingdom.',
        href: 'https://artifacts.raidguild.org/dune-relay/',
      },
      {
        id: 'neon-drop',
        title: 'Neon Drop',
        description: 'Bounce balls through a rotating prize deck and build a run around the jackpot.',
        href: 'https://artifacts.raidguild.org/neon-drop/',
      },
      {
        id: 'raid-survivor',
        title: 'Raid Survivor',
        description: 'Choose a champion and combine weapons to survive waves of enemies in the vault.',
        href: 'https://artifacts.raidguild.org/raid-survivor/',
      },
    ],
  },
  {
    id: 'projects', title: 'Selected work',
    links: [
      { title: 'Ingram BookBuilder', role: 'Client work', description: 'Client work on IngramSpark’s book-building tool, which helps authors turn a manuscript into a finished book — with cover design, page layouts, and files for print and ebooks.', screenshots: [
        { src: '/highlighted-work/bookbuilder-interior-editor.png', width: 2298, height: 1100, label: 'Interior editor', alt: 'BookBuilder chapter editor beside a live book page preview' },
        { src: '/highlighted-work/bookbuilder-interior-structure.png', width: 1358, height: 1494, label: 'Book structure', alt: 'BookBuilder interior design screen with front text and chapter controls' },
        { src: '/highlighted-work/bookbuilder-cover-editor.png', width: 797, height: 592, label: 'Cover editor', alt: 'BookBuilder cover editor with layers and a colorful cover preview' },
      ], actions: [{ label: 'See the book-building tool', href: 'https://www.ingramspark.com/design-a-book' }] },
      { title: 'DAOhaus', role: 'Founder · Smart contracts & community', description: 'I wrote governance smart contracts for groups managing a shared treasury, and built the group that maintained the open-source software around them. We also built tools for coordination and communication.', screenshots: [
        { src: '/highlighted-work/daohaus-proposals.png', width: 1882, height: 1001, label: 'Proposals', alt: 'DAOhaus proposal list for the RaidGuild community, showing voting results' },
        { src: '/highlighted-work/daohaus-members.png', width: 1882, height: 1001, label: 'Members', alt: 'DAOhaus member directory showing voting power and activity' },
        { src: '/highlighted-work/daohaus-safes.png', width: 1882, height: 1001, label: 'Safes', alt: 'DAOhaus treasury safes showing community assets and balances' },
      ], screenshotCaption: 'DAOhaus tools used by the RaidGuild community.', actions: [{ label: 'Explore DAOhaus', href: 'https://daohaus.club' }, { label: 'GitHub', href: 'https://github.com/HausDAO' }] },
      { title: 'Odyssy', role: 'Founder · Development agency', description: 'I started Odyssy, a development agency bringing design and software together to build products for clients. Part of my work building both useful software and the teams behind it.', actions: [{ label: 'Visit Odyssy', href: 'https://www.odyssy.io/' }] },
      { title: 'MetaCartel', role: 'Community & microgrants', description: 'An Ethereum community supporting application builders through microgrants. Part of my work in helping small teams get ideas off the ground.', actions: [{ label: 'Explore MetaCartel', href: 'https://www.metacartel.org' }] },
    ],
  },
  {
    id: 'web3-ai', title: 'Networks & communities',
    links: [
      { title: 'RaidGuild', role: 'Founding member', description: 'A builder-owned business network. We work together across software, design, and community — increasingly with AI woven into how we build.', actions: [{ label: 'Visit RaidGuild', href: 'https://raidguild.org' }, { label: 'GitHub', href: 'https://github.com/raid-guild' }] },
      { title: 'RaidGuild AI', role: 'Started the initiative', description: 'The AI side of RaidGuild: helping people and organizations put these tools to practical use.', actions: [{ label: 'Explore RaidGuild AI', href: 'https://raidguild.ai' }] },
      { title: 'Superprism', role: 'Founder', description: 'Multiplayer AI: shared environments where people and AI agents work with the same context. I started Superprism to explore the infrastructure that makes that possible.', actions: [{ label: 'Visit Superprism', href: 'https://superprism.io' }, { label: 'GitHub', href: 'https://github.com/superprismio' }] },
    ],
  },
  {
    id: 'local', title: 'Local projects',
    description: 'I build websites and practical tools for businesses around Chaffee County. These are independent demos and community projects.',
  },
  {
    id: 'experiments', title: 'Experiments',
    description: 'Motion, music, materials, and early game ideas from my Portal workshop.',
  },
  { id: 'contact', title: 'Let’s talk' },
];

// Curated from https://portal.raidguild.org/api/public/modules (2026-10-14).
export const experiments = [
  {
    id: 'ink-flight',
    title: 'Ink / Flight — My Head Spins',
    description: 'An interactive ink-wash music study with a murmuration, animated birds, and a hand-drawn country road.',
    category: 'Music study',
    image: 'https://portal.raidguild.org/api/media/file/ink-flight-social-v1-900x473.jpg',
    href: 'https://portal-artifacts-production.up.railway.app/ink-flight/',
    action: 'Explore Ink / Flight',
  },
  {
    "id": "sand-drop",
    "title": "Sand Drop",
    "description": "An interactive falling-sand material lab for combining sand, water, fire, plants, lava, acid, and other elements.",
    "category": "Material simulation",
    "image": "https://portal.raidguild.org/api/media/file/sand-drop-900x563.png",
    "href": "https://portal-artifacts-production.up.railway.app/powder-study/",
    "action": "Explore Sand Drop"
  },
  {
    "id": "portal-motion",
    "title": "Portal Motion",
    "description": "An interactive portal motion study with color palettes and controls for energy, flow speed, size, and elongation. Replay the opening or pause the animation.",
    "category": "Motion study",
    "image": "/experiments/portal-motion.png",
    "href": "https://portal-artifacts-production.up.railway.app/portal-motion/",
    "action": "Explore Portal Motion"
  },
  {
    "id": "field",
    "title": "FIELD — Interior Verification",
    "description": "Draw and verify an architectural survey, then descend into a procedural office maze with spatial changes and atmospheric encounters.",
    "category": "Spatial puzzle",
    "image": "https://portal.raidguild.org/api/media/file/field-social-900x473.png",
    "href": "https://portal-artifacts-production.up.railway.app/field/",
    "action": "Explore FIELD — Interior Verification"
  },
  {
    "id": "module-gallery-study",
    "title": "Module Gallery Study",
    "description": "Explore a responsive 30-module editorial mosaic with switchable layouts, keyboard navigation, and in-grid detail views.",
    "category": "Interface study",
    "image": "/experiments/module-gallery-study.png",
    "href": "https://portal-artifacts-production.up.railway.app/module-gallery-study/",
    "action": "Explore Module Gallery Study"
  },
  {
    "id": "sirocco-oasis",
    "title": "Sirocco — A Desert Reverie",
    "description": "Explore an interactive desert oasis, ripple the water, operate a traveling water harvester, and watch cargo balloons meet an airship.",
    "category": "Interactive landscape",
    "image": "/experiments/sirocco-oasis.png",
    "href": "https://portal-artifacts-production.up.railway.app/sirocco-oasis/",
    "action": "Explore Sirocco — A Desert Reverie"
  },
  {
    "id": "cosmic-carnival",
    "title": "Cosmic Carnival",
    "description": "A pastel alien lane shooter where players defend the carnival rim across twelve lanes.",
    "category": "Arcade prototype",
    "image": "/experiments/cosmic-carnival.png",
    "href": "https://artifacts.raidguild.org/cosmic-carnival/",
    "action": "Explore Cosmic Carnival"
  },
  {
    "id": "raidguild-radio",
    "title": "RaidGuild Radio",
    "description": "A slow desert cockpit journey with changing skies, ambient controls, and an endless six-song radio playlist.",
    "category": "Audio experience",
    "image": "https://portal.raidguild.org/api/media/file/raidguild-radio-portal-thumbnail-900x625.png",
    "href": "https://portal-artifacts-production.up.railway.app/raidguild-radio/",
    "action": "Explore RaidGuild Radio"
  },
  {
    "id": "proxy-collapse",
    "title": "RaidGuild Comix",
    "description": "An interactive Raid Guild comic about proxy collapse: when written signals of commitment become cheap to fake with LLMs.",
    "category": "Interactive comic",
    "image": "https://portal.raidguild.org/api/media/file/proxy-collapse-900x507.jpg",
    "href": "https://raidguild-comix.up.railway.app/",
    "action": "Explore RaidGuild Comix"
  },
  {
    id: 'lunar-republic',
    title: 'Lunar Republic',
    category: 'Physics game',
    image: '/experiments/lunar-republic.png',
    href: 'https://portal-artifacts-production.up.railway.app/lunar-republic/',
    description: 'A stylized lunar catapult game with allied cities, freight, upgrades, and a landscape that changes as you play.',
    action: 'Play Lunar Republic',
  },
];


export const localProjects = [
  { id: 'mays-friend', title: 'May’s Friend', category: 'Website concept', image: '/local-projects/mays-friend.png', href: 'https://mays-friend-production.up.railway.app/', summary: 'Help neighbors find the menu, events, and latest updates.', description: 'A website concept for a neighborhood wine bar in Poncha Springs, bringing together the atmosphere, opening updates, events, and a place for the menu and wine list.', action: 'Explore the website concept' },
  { id: 'fading-west', title: 'Fading West', category: 'Floorplan demo', image: '/local-projects/fading-west.png', href: 'https://floorplan-viewer-production.up.railway.app/', summary: 'Make floorplans easier to understand before a visit.', description: 'An interactive floorplan demo based on Fading West’s published plans. Explore layouts in 3D, switch floors, and see how the spaces fit together.', action: 'Explore the demo' },
  { id: 'cunningham', title: 'Cunningham Custom Builders', category: 'Website concept', image: '/local-projects/cunningham.png', href: 'https://cunningham-custom-builders.up.railway.app/', summary: 'Show the crew’s work and make inquiries easier.', description: 'A website concept that puts the crew, their craftsmanship, and local projects up front — with a clear path to starting a conversation.', action: 'Explore the website concept' },
  { id: 'brewers-rendezvous', title: 'Brewers Rendezvous', category: 'Interactive story', image: '/local-projects/brewers-rendezvous.jpg', imageAlt: 'One Taster in Salida: a miniature riverside beer festival with animal characters, colorful booths, and cottonwood trees', href: 'https://portal-artifacts-production.up.railway.app/brewers-rendezvous/', summary: 'Explore a Salida event through an interactive walk in Riverside Park.', description: 'An interactive field note from Brewers Rendezvous in Salida. Walk a miniature Riverside Park, meet neighbors, and explore the tasting stops as the story unfolds.', action: 'Explore the interactive story' },
];
