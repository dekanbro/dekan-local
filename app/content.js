// Public directory content. Roles reflect Dekan's own account of his work.
export const sections = [
  {
    id: 'local', number: '01', title: 'Around here', label: 'Local & community',
    description: 'Need a clearer website or a smoother way to handle the work behind it? I help Chaffee County businesses make both easier for their customers and teams.',
    links: [
      { title: 'Websites & apps', description: 'Make it easy for people to find you, understand what you offer, and take the next step — from a clear website to a small customer-facing tool.', actions: [{ label: 'Let’s talk websites & apps', href: '#contact' }] },
      { title: 'Make the everyday easier', description: 'Simplify inquiries, follow-ups, and the repeated tasks that slow your day down. I can use AI where it makes the workflow more useful.', actions: [{ label: 'Let’s talk about a workflow', href: '#contact' }] },
    ],
  },
  {
    id: 'projects', number: '02', title: 'Highlighted work', label: 'Client work & communities',
    description: 'Building software is part of it. Building the group that can keep it useful is the other part.',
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
  { id: 'contact', number: '03', title: 'Let’s talk', label: 'Contact' },
  {
    id: 'web3-ai', number: '04', title: 'Further out', label: 'Networks & AI',
    description: 'The same curiosity, on a wider scale. Builder-owned communities and tools that help people work together.',
    links: [
      { title: 'RaidGuild', role: 'Founding member', description: 'A builder-owned business network. We work together across software, design, and community — increasingly with AI woven into how we build.', actions: [{ label: 'Visit RaidGuild', href: 'https://raidguild.org' }, { label: 'GitHub', href: 'https://github.com/raid-guild' }] },
      { title: 'RaidGuild AI', role: 'Started the initiative', description: 'The AI side of RaidGuild: helping people and organizations put these tools to practical use.', actions: [{ label: 'Explore RaidGuild AI', href: 'https://raidguild.ai' }] },
      { title: 'Superprism', role: 'Founder', description: 'Multiplayer AI: shared environments where people and AI agents work with the same context. I started Superprism to explore the infrastructure that makes that possible.', actions: [{ label: 'Visit Superprism', href: 'https://superprism.io' }, { label: 'GitHub', href: 'https://github.com/superprismio' }] },
    ],
  },
  {
    id: 'experiments', number: '05', title: 'Experiments', label: 'A little room to play',
    description: '3D worlds, games, motion, and interface studies from my Portal workshop. Pick a tile to take a closer look.',
    links: [],
  },
];

// Curated from https://portal.raidguild.org/api/public/modules (2026-10-14).
export const experiments = [
  {
    "id": "desert-walker--the-long-crossing",
    "title": "Desert Walker — The Long Crossing",
    "description": "Explore a 3D dieselpunk survey walker in a desert landscape, with orbit controls and optional ambient motion.",
    "category": "knowledge",
    "image": "https://portal.raidguild.org/api/media/file/desert-walker-900x506.jpg",
    "href": "https://portal-artifacts-production.up.railway.app/desert-walker/",
    "action": "Explore Desert Walker — The Long Crossing"
  },
  {
    "id": "portal-motion",
    "title": "Portal Motion",
    "description": "An interactive portal motion study with color palettes and controls for energy, flow speed, size, and elongation. Replay the opening or pause the animation.",
    "category": "tools",
    "image": "https://portal.raidguild.org/api/media/file/portal-motion-screenshot-900x641.png",
    "href": "https://portal-artifacts-production.up.railway.app/portal-motion/",
    "action": "Explore Portal Motion"
  },
  {
    "id": "field",
    "title": "FIELD — Interior Verification",
    "description": "Draw and verify an architectural survey, then descend into a procedural office maze with spatial changes and atmospheric encounters.",
    "category": "games",
    "image": "https://portal.raidguild.org/api/media/file/field-social-900x473.png",
    "href": "https://portal-artifacts-production.up.railway.app/field/",
    "action": "Explore FIELD — Interior Verification"
  },
  {
    "id": "module-gallery-study",
    "title": "Module Gallery Study",
    "description": "Explore a responsive 30-module editorial mosaic with switchable layouts, keyboard navigation, and in-grid detail views.",
    "category": "tools",
    "image": "https://portal.raidguild.org/api/media/file/module-gallery-study-900x506.png",
    "href": "https://portal-artifacts-production.up.railway.app/module-gallery-study/",
    "action": "Explore Module Gallery Study"
  },
  {
    "id": "sirocco-oasis",
    "title": "Sirocco — A Desert Reverie",
    "description": "Explore an interactive desert oasis, ripple the water, operate a traveling water harvester, and watch cargo balloons meet an airship.",
    "category": "games",
    "image": "https://portal.raidguild.org/api/media/file/sirocco-social-900x473.png",
    "href": "https://portal-artifacts-production.up.railway.app/sirocco-oasis/",
    "action": "Explore Sirocco — A Desert Reverie"
  },
  {
    "id": "web-presence-map",
    "title": "RaidGuild Web Presence Map",
    "description": "Explore an interactive constellation connecting RaidGuild’s public site, community world, Portal capabilities, knowledge routes, and specialist offerings.",
    "category": "knowledge",
    "image": "https://portal.raidguild.org/api/media/file/web-presence-map-900x506.png",
    "href": "https://portal-artifacts-production.up.railway.app/web-presence-map/",
    "action": "Explore RaidGuild Web Presence Map"
  },
  {
    "id": "cosmic-carnival",
    "title": "Cosmic Carnival",
    "description": "A pastel alien lane shooter where players defend the carnival rim across twelve lanes.",
    "category": "games",
    "image": "https://portal.raidguild.org/api/media/file/cosmic-carnival-module-900x563.png",
    "href": "https://portal.raidguild.org/modules/cosmic-carnival",
    "action": "Explore Cosmic Carnival"
  },
  {
    "id": "jev-memory-lab",
    "title": "JEV / Memory Lab",
    "description": "Explore a recorded JEV pilot that turns meeting evidence into source-backed actions, decisions, proposals, unresolved items, and verified relationships.",
    "category": "knowledge",
    "image": "https://portal.raidguild.org/api/media/file/jev-memory-lab-900x563.png",
    "href": "https://portal-artifacts-production.up.railway.app/jev-memory-lab/",
    "action": "Explore JEV / Memory Lab"
  },
  {
    "id": "raidguild-radio",
    "title": "RaidGuild Radio",
    "description": "A slow desert cockpit journey with changing skies, ambient controls, and an endless six-song radio playlist.",
    "category": "games",
    "image": "https://portal.raidguild.org/api/media/file/raidguild-radio-portal-thumbnail-900x625.png",
    "href": "https://portal-artifacts-production.up.railway.app/raidguild-radio/",
    "action": "Explore RaidGuild Radio"
  },
  {
    "id": "proxy-collapse",
    "title": "RaidGuild Comix",
    "description": "An interactive Raid Guild comic about proxy collapse: when written signals of commitment become cheap to fake with LLMs.",
    "category": "knowledge",
    "image": "https://portal.raidguild.org/api/media/file/proxy-collapse-900x507.jpg",
    "href": "https://raidguild-comix.up.railway.app/",
    "action": "Explore RaidGuild Comix"
  },
  {
    id: 'lunar-republic',
    title: 'Lunar Republic',
    category: 'games',
    image: '/experiments/lunar-republic.png',
    href: 'https://portal-artifacts-production.up.railway.app/lunar-republic/',
    description: 'A stylized lunar catapult game with allied cities, freight, upgrades, and a landscape that changes as you play.',
    action: 'Play Lunar Republic',
  },
  {
    id: 'ink-flight',
    title: 'Ink / Flight — My Head Spins',
    description: 'An interactive ink-wash music study with a murmuration, animated birds, and a hand-drawn country road.',
    category: 'games',
    image: 'https://portal.raidguild.org/api/media/file/ink-flight-social-v1-900x473.jpg',
    href: 'https://portal-artifacts-production.up.railway.app/ink-flight/',
    action: 'Explore Ink / Flight',
  },
  {
    id: 'neon-drop',
    title: 'Neon Drop',
    description: 'Drop bouncing balls into a rotating neon prize deck, build your arcade roguelite, and collect spectacular cosmetic effects in this RaidGuild game.',
    category: 'games',
    image: 'https://portal.raidguild.org/api/media/file/neon-drop-social-v1-900x473.png',
    href: 'https://portal.raidguild.org/modules/neon-drop',
    action: 'Play Neon Drop',
  },
  {
    id: 'raid-survivor',
    title: 'Raid Survivor',
    description: 'Choose a champion, survive the vault’s hordes, and build powerful weapon combinations in this single-player RaidGuild arcade shooter.',
    category: 'games',
    image: 'https://portal.raidguild.org/api/media/file/raid-survivor-social-v1-900x473.png',
    href: 'https://portal.raidguild.org/modules/raid-survivor',
    action: 'Play Raid Survivor',
  },
  {
    "id": "sand-drop",
    "title": "Sand Drop",
    "description": "An interactive falling-sand material lab for combining sand, water, fire, plants, lava, acid, and other elements.",
    "category": "games",
    "image": "https://portal.raidguild.org/api/media/file/sand-drop-900x563.png",
    "href": "https://portal-artifacts-production.up.railway.app/powder-study/",
    "action": "Explore Sand Drop"
  },
];


export const localProjects = [
  { id: 'mays-friend', title: 'May’s Friend', category: 'Website concept', image: '/local-projects/mays-friend.png', href: 'https://mays-friend-production.up.railway.app/', summary: 'Help neighbors find the menu, events, and latest updates.', description: 'A website concept for a neighborhood wine bar in Poncha Springs, bringing together the atmosphere, opening updates, events, and a place for the menu and wine list.', action: 'Explore the website concept' },
  { id: 'fading-west', title: 'Fading West', category: 'Floorplan demo', image: '/local-projects/fading-west.png', href: 'https://floorplan-viewer-production.up.railway.app/', summary: 'Make floorplans easier to understand before a visit.', description: 'An interactive floorplan demo based on Fading West’s published plans. Explore layouts in 3D, switch floors, and see how the spaces fit together.', action: 'Explore the demo' },
  { id: 'cunningham', title: 'Cunningham Custom Builders', category: 'Website concept', image: '/local-projects/cunningham.png', href: 'https://cunningham-custom-builders.up.railway.app/', summary: 'Show the crew’s work and make inquiries easier.', description: 'A website concept that puts the crew, their craftsmanship, and local projects up front — with a clear path to starting a conversation.', action: 'Explore the website concept' },
  { id: 'brewers-rendezvous', title: 'Brewers Rendezvous', category: 'Interactive story', image: '/local-projects/brewers-rendezvous.jpg', imageAlt: 'One Taster in Salida: a miniature riverside beer festival with animal characters, colorful booths, and cottonwood trees', href: 'https://portal-artifacts-production.up.railway.app/brewers-rendezvous/', summary: 'Explore a Salida event through an interactive walk in Riverside Park.', description: 'An interactive field note from Brewers Rendezvous in Salida. Walk a miniature Riverside Park, meet neighbors, and explore the tasting stops as the story unfolds.', action: 'Explore the interactive story' },
];
