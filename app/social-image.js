import { ImageResponse } from 'next/og';

export const socialImageSize = { width: 1200, height: 630 };
export const socialImageAlt = 'Dekan Brown — websites, apps, and practical tools in Chaffee County, Colorado';

export function renderSocialImage() {
  return new ImageResponse(
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', height: '100%', padding: 64, background: '#efe9d7', color: '#102d2c', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 25, fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase' }}>
        <span>Neighbor · Builder · Curious human</span>
        <span style={{ color: '#45645d' }}>Chaffee County, Colorado</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'center', borderTop: '2px solid #102d2c', marginTop: 28 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', fontSize: 154, fontWeight: 900, letterSpacing: -10, lineHeight: 1 }}>Dekan<span style={{ color: '#ee3c78' }}>.</span></div>
        <div style={{ display: 'flex', marginTop: 28, fontSize: 50, fontWeight: 700, lineHeight: 1.1 }}>Websites, apps &amp; practical tools</div>
        <div style={{ display: 'flex', marginTop: 18, fontSize: 31, color: '#45645d' }}>Made for the people and businesses around here.</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '2px solid #102d2c', paddingTop: 22, fontSize: 27 }}>
        <span style={{ display: 'flex', background: '#d7e34d', padding: '8px 15px' }}>Let’s talk about what you’re building ↗</span>
        <span>dekan.raidguild.org</span>
      </div>
    </div>,
    socialImageSize,
  );
}
