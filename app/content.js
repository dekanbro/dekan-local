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

export const experiments = [
  { id: 'sirocco-oasis', title: 'Sirocco Oasis', category: '3D world', tone: 'cyan', description: 'An interactive desert vista with rippleable water, wind-driven palms, and a passing airship. A study in atmosphere and a place to linger.', action: 'Explore the oasis' },
  { id: 'lunar-republic', title: 'Lunar Republic', category: 'Game', tone: 'ink', description: 'A stylized lunar catapult game with allied cities, freight, upgrades, and a landscape that changes as you play.', action: 'Play Lunar Republic' },
  { id: 'portal-motion', title: 'Portal Motion', category: 'Motion study', tone: 'lime', description: 'A spark portal with palette and size controls. Hover to reveal the mountain destination on the other side.', action: 'Try the motion study' },
  { id: 'cosmic-carnival', title: 'Cosmic Carnival', category: 'Arcade game', tone: 'navy', description: 'A twelve-lane alien arcade shooter with sculptural characters, patterned waves, and a psychedelic title reveal.', action: 'Play Cosmic Carnival' },
  { id: 'module-gallery-study', title: 'Elastic Gallery', category: 'Interface study', tone: 'paper', description: 'The expanding-grid idea behind this little collection. Explore an editorial mosaic with in-place details and an alternative spatial view. The original study uses sample modules.', action: 'Explore the full gallery study' },
  { id: 'desert-walker', title: 'Desert Walker', category: '3D vignette', tone: 'cyan', description: 'A dieselpunk survey walker in a procedural desert. Orbit the scene and explore its optional ambient motion.', action: 'Meet the walker' },
];


export const localProjects = [
  { id: 'mays-friend', title: 'May’s Friend', category: 'Website concept', image: '/local-projects/mays-friend.png', href: 'https://mays-friend-production.up.railway.app/', description: 'A website concept for a neighborhood wine bar in Poncha Springs, bringing together the atmosphere, opening updates, events, and a place for the menu and wine list.', action: 'Explore the website concept' },
  { id: 'fading-west', title: 'Fading West', category: 'Floorplan demo', image: '/local-projects/fading-west.png', href: 'https://floorplan-viewer-production.up.railway.app/', description: 'An interactive floorplan demo based on Fading West’s published plans. Explore layouts in 3D, switch floors, and see how the spaces fit together.', action: 'Explore the demo' },
  { id: 'cunningham', title: 'Cunningham Custom Builders', category: 'Website concept', image: '/local-projects/cunningham.png', href: 'https://cunningham-custom-builders.up.railway.app/', description: 'A website concept that puts the crew, their craftsmanship, and local projects up front — with a clear path to starting a conversation.', action: 'Explore the website concept' },
];
