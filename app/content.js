// Public directory content. Roles reflect Dekan's own account of his work.
export const sections = [
  {
    id: 'local', number: '01', title: 'Around here', label: 'Local & community',
    description: 'Websites, small apps, and less time spent on the admin. For neighbors and local businesses in Chaffee County.',
    links: [
      { title: 'Websites & apps', description: 'A place for your business. A useful tool. A fix for something that’s stuck.', actions: [{ label: 'Let’s talk websites & apps', href: '#contact' }] },
      { title: 'Make the everyday easier', description: 'Booking, follow-ups, and the repetitive bits — with AI when it helps.', actions: [{ label: 'Let’s talk about a workflow', href: '#contact' }] },
    ],
  },
  {
    id: 'web3-ai', number: '02', title: 'Further out', label: 'Networks & AI',
    description: 'The same curiosity, on a wider scale. Builder-owned communities and tools that help people work together.',
    links: [
      { title: 'RaidGuild', role: 'Founding member', description: 'A builder-owned business network. We work together across software, design, and community — increasingly with AI woven into how we build.', actions: [{ label: 'Visit RaidGuild', href: 'https://raidguild.org' }, { label: 'GitHub', href: 'https://github.com/raid-guild' }] },
      { title: 'RaidGuild AI', role: 'Started the initiative', description: 'The AI side of RaidGuild: helping people and organizations put these tools to practical use.', actions: [{ label: 'Explore RaidGuild AI', href: 'https://raidguild.ai' }] },
      { title: 'Superprism', role: 'Founder', description: 'Multiplayer AI: shared environments where people and AI agents work with the same context. I started Superprism to explore the infrastructure that makes that possible.', actions: [{ label: 'Visit Superprism', href: 'https://superprism.io' }, { label: 'GitHub', href: 'https://github.com/superprismio' }] },
    ],
  },
  {
    id: 'projects', number: '03', title: 'Highlighted work', label: 'Open source & coordination',
    description: 'Building software is part of it. Building the group that can keep it useful is the other part.',
    links: [
      { title: 'DAOhaus', role: 'Founder · Smart contracts & community', description: 'I wrote governance smart contracts for groups managing a shared treasury, and built the group that maintained the open-source software around them. We also built tools for coordination and communication.', actions: [{ label: 'Explore DAOhaus', href: 'https://daohaus.club' }, { label: 'GitHub', href: 'https://github.com/HausDAO' }] },
      { title: 'MetaCartel', role: 'Community & microgrants', description: 'An Ethereum community supporting application builders through microgrants. Part of my work in helping small teams get ideas off the ground.', actions: [{ label: 'Explore MetaCartel', href: 'https://www.metacartel.org' }] },
    ],
  },
  {
    id: 'experiments', number: '04', title: 'Experiments', label: 'A little room to play',
    description: '3D worlds, games, motion, and interface studies from my Portal workshop. Pick a tile to take a closer look.',
    links: [],
  },
];

// Curated from https://portal.raidguild.org/api/public/modules (2026-09-22).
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
];


export const localProjects = [
  { id: 'mays-friend', title: 'May’s Friend', category: 'Website concept', image: '/local-projects/mays-friend.png', href: 'https://mays-friend-production.up.railway.app/', description: 'A website concept for a neighborhood wine bar in Poncha Springs, bringing together the atmosphere, opening updates, events, and a place for the menu and wine list.', action: 'Explore the website concept' },
  { id: 'fading-west', title: 'Fading West', category: 'Floorplan demo', image: '/local-projects/fading-west.png', href: 'https://floorplan-viewer-production.up.railway.app/', description: 'An interactive floorplan demo based on Fading West’s published plans. Explore layouts in 3D, switch floors, and see how the spaces fit together.', action: 'Explore the demo' },
  { id: 'cunningham', title: 'Cunningham Custom Builders', category: 'Website concept', image: '/local-projects/cunningham.png', href: 'https://cunningham-custom-builders.up.railway.app/', description: 'A website concept that puts the crew, their craftsmanship, and local projects up front — with a clear path to starting a conversation.', action: 'Explore the website concept' },
];
