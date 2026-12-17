import { sections, localProjects, experiments } from './content';
import Experiments from './experiments';
import HeroVideo from './hero-video';
import Contact from './contact';
import WorkScreenshots from './work-screenshots';
import ProjectDirectory from './project-directory';
import { siteUrl } from './site';

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: 'Dekan Brown',
      url: siteUrl,
      image: `${siteUrl}/dekan-profile.jpg`,
      description: 'Developer in Chaffee County, Colorado, with more than 20 years of experience across corporate IT, application development, agencies, startups, and product work.',
      sameAs: ['https://www.linkedin.com/in/dekan-brown-b96a443b3/', 'https://x.com/DekanBro'],
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'Dekan Brown',
      inLanguage: 'en-US',
      publisher: { '@id': `${siteUrl}/#person` },
    },
    {
      '@type': 'Service',
      '@id': `${siteUrl}/#services`,
      name: 'Websites, apps, and practical AI tools for Chaffee County businesses',
      serviceType: 'Website and application development',
      description: 'Clear websites, useful customer-facing apps, and practical workflow tools for local businesses.',
      provider: { '@id': `${siteUrl}/#person` },
      areaServed: { '@type': 'AdministrativeArea', name: 'Chaffee County, Colorado' },
      url: `${siteUrl}/#local`,
    },
  ],
};

export default function Home() {
  const [infrastructure, ...remainingSections] = sections;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="masthead">
        <a className="wordmark" href="#main" aria-label="Dekan home">Dekan<span aria-hidden="true">.</span></a>
        <span className="location">Chaffee County, Colorado</span>
        <a className="header-contact" href="#contact">Say hello <span aria-hidden="true">↗</span></a>
      </header>
      <main id="main" className="layout">
        <div className="top-layout">
          <div className="intro" id="intro">
            <div className="hero-panel">
              <HeroVideo />
              <h1>HEY, I’M<br /><span>DEKAN.</span></h1>
              <div className="portrait-frame">
                <div className="portrait-crop"><img src="/dekan-profile.jpg" alt="Dekan smiling in his workshop" width="2736" height="3648" fetchPriority="high" /></div>
              </div>
              <p className="bio">I’m Dekan Brown. I build software for people who work together and games you can play in a browser.</p>
              <p className="intro-detail">I’ve spent more than 20 years developing software, from corporate IT to running agencies and startups.</p>
              <a className="coffee" href="#contact">Let’s talk <span aria-hidden="true">↗</span></a>
            </div>
            <nav className="index" aria-label="On this page">
              {sections.map(section => <a key={section.id} href={`#${section.id}`}>{section.title}<span aria-hidden="true">↓</span></a>)}
            </nav>
          </div>
          <FeaturedSection section={infrastructure} />
        </div>
        <div className="sections">
          {remainingSections.map(section => <PortfolioSection key={section.id} section={section} />)}
        </div>
      </main>
      <footer><span>Dekan · Made with curiosity.</span><a href="#contact">dekan@raidguild.org</a><nav className="footer-social" aria-label="Social profiles"><a href="https://www.linkedin.com/in/dekan-brown-b96a443b3/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://x.com/DekanBro" target="_blank" rel="noopener noreferrer">X</a></nav><a href="#main">Back to top ↑</a></footer>
    </>
  );
}

function PortfolioSection({ section }) {
  switch (section.id) {
    case 'games':
      return <FeaturedSection section={section} />;
    case 'local':
      return (
        <DirectorySection section={section}>
          <div id="local-projects">
            <Experiments items={localProjects} compact galleryId="local-project-details" />
            <ProjectDirectory items={localProjects} label="local projects" />
          </div>
        </DirectorySection>
      );
    case 'experiments':
      return (
        <DirectorySection section={section}>
          <Experiments />
          <ProjectDirectory items={experiments} label="experiments" />
        </DirectorySection>
      );
    case 'contact':
      return <div className="contact-page"><Contact /></div>;
    default:
      return <DirectorySection section={section}><WorkList items={section.links} /></DirectorySection>;
  }
}

function DirectorySection({ section, children }) {
  const titleId = `${section.id}-title`;
  return (
    <section className={`directory-section section-${section.id}`} id={section.id} aria-labelledby={titleId}>
      <h2 id={titleId}>{section.title}</h2>
      {section.description && <p className="section-description">{section.description}</p>}
      {children}
    </section>
  );
}

function FeaturedSection({ section }) {
  const games = section.id === 'games';
  return (
    <DirectorySection section={section}>
      <ul className="featured-projects">
        {section.projects.map(project => (
          <li key={project.id}>
            <article className="featured-project">
              <img src={`/featured-work/${project.id}.webp`} alt="" loading="lazy" decoding="async" />
              <div className="featured-project-copy">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.href} target="_blank" rel="noopener noreferrer">
                  {games ? `Play ${project.title}` : project.action} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </DirectorySection>
  );
}

function WorkList({ items }) {
  return (
    <ul className="work-list">
      {items.map(item => (
        <li key={item.title}>
          {item.role && <p className="work-role">{item.role}</p>}
          <h3>{item.title}</h3>
          <p className="work-description">{item.description}</p>
          {item.screenshots && <WorkScreenshots title={item.title} screenshots={item.screenshots} caption={item.screenshotCaption} />}
          <div className="work-actions">
            {item.actions.map(action => (
              <a key={action.href} href={action.href} target="_blank" rel="noopener noreferrer">
                {action.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
