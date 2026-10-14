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
        <div className="top-layout" aria-label="Hello and around here">
        <aside className="intro" id="intro">
          <div className="hero-panel">
          <HeroVideo />
          <p className="eyebrow">Neighbor. Builder. Curious human.</p>
          <h1>HEY, I’M<br /><span>DEKAN.</span></h1>
          <div className="portrait-frame">
            <div className="portrait-crop"><img src="/dekan-profile.jpg" alt="Dekan smiling in his workshop" width="2736" height="3648" fetchPriority="high" /></div>
          </div>
          <p className="bio">I build websites and practical tools for Chaffee County businesses.</p>
          <p className="intro-detail">A clearer online presence, a useful customer-facing tool, or less time spent on repetitive work. Tell me what you’re working through, and we can talk it over coffee.</p>
          <p className="intro-detail intro-experience">I’m Dekan Brown. I’ve spent more than 20 years developing software in corporate IT, applications, and products. I’ve started two agencies and run multiple startups. Applied AI helps me turn ideas into useful tools faster.</p>
          <a className="coffee" href="#contact">Tell me what you need <span aria-hidden="true">↗</span></a>
          </div>
          <nav className="index" aria-label="On this page">
            <p className="eyebrow">A few places to start</p>
            {sections.map(section => <a key={section.id} href={`#${section.id}`}><span>{section.number}</span>{section.title}<span aria-hidden="true">↓</span></a>)}
          </nav>
          <p className="small-note">Rooted in Chaffee County.<br />Connected a little further afield.</p>
        </aside>
          <div className="local-column">
            <DirectorySection section={sections[0]} />
            <section className="directory-section local-projects" id="local-projects" aria-labelledby="local-projects-title">
              <h2 id="local-projects-title">Local projects</h2>
              <p className="section-description">A few ways I’ve explored clearer websites and more useful digital tools for local businesses. These are concepts and demos, not client commissions.</p>
              <Experiments items={localProjects} compact galleryId="local-project-details" />
              <ProjectDirectory items={localProjects} label="local projects" />
            </section>
          </div>
        </div>
        <div className="sections">
          {sections.slice(1).map(section => section.id === 'contact'
            ? <div key="contact" className="contact-page"><Contact /></div>
            : <DirectorySection key={section.id} section={section} />)}
        </div>
      </main>
      <footer><span>Dekan · Made with curiosity.</span><a href="#contact">dekan@raidguild.org</a><nav className="footer-social" aria-label="Social profiles"><a href="https://www.linkedin.com/in/dekan-brown-b96a443b3/" target="_blank" rel="noopener noreferrer">LinkedIn</a><a href="https://x.com/DekanBro" target="_blank" rel="noopener noreferrer">X</a></nav><a href="#main">Back to top ↑</a></footer>
    </>
  );
}

function DirectorySection({ section }) {
  return (
            <section className={`directory-section section-${section.id}`} id={section.id} aria-labelledby={`${section.id}-title`}>
              <div className="section-meta"><span>{section.number} / {section.label}</span></div>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              <p className="section-description">{section.description}</p>
              {section.id === 'experiments' ? <><Experiments /><ProjectDirectory items={experiments} label="experiments" /></> : <ul className="work-list">{section.links.map(item => <li key={item.title}>
                {item.role && <p className="work-role">{item.role}</p>}
                <h3>{item.title}</h3>
                <p className="work-description">{item.description}</p>
                {item.screenshots && <WorkScreenshots title={item.title} screenshots={item.screenshots} caption={item.screenshotCaption} />}
                <div className="work-actions">{item.actions.map(action => <a key={action.href} href={action.href} target={action.href.startsWith('https://') ? '_blank' : undefined} rel={action.href.startsWith('https://') ? 'noopener noreferrer' : undefined}>{action.label}<span aria-hidden="true"> {action.href === '#contact' ? '✉' : '↗'}</span></a>)}</div>
              </li>)}</ul>}

            </section>
  );
}
