import { StudioAbout } from './About.jsx';
import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, ExternalLink, LockKeyhole } from 'lucide-react';
import './studio.css';

const work = [
  {
    name: 'Procore Developer Portal', type: 'Developer tools',
    slug: 'procore-partner-experience', folder: 'procore-partner',
    title: 'Publish an app without editing code.',
    intro: 'Partners had to piece together documentation and paste code into a manifest. We mapped the publishing process and found that this one step caused the most trouble.',
    images: [
      ['final-interface.png', 'The redesigned portal guides partners through app configuration with a form.'],
      ['legacy-manifest.png', 'The original dialog asked partners to edit the manifest directly.'],
    ],
    outcome: 'The release kept the capabilities of the old editor. Partners could also revise an app version without creating a new one for every change.',
  },
  {
    name: 'IBM Aging in Place', type: 'Mobile & connected care',
    slug: 'ibm-aging-in-place', folder: 'aging-in-place',
    title: 'What changed at home today?',
    intro: 'A sensor can record movement. A caregiver needs to know when a change in routine deserves attention. We explored how to show that difference at a desk and on a phone.',
    images: [
      ['mobile-01.png', 'A mobile overview for caregivers between visits.'],
      ['care-dashboard.png', 'The desktop dashboard brings activity patterns into one view.'],
    ],
    phones: true,
    outcome: 'The proof of concept went to executive review. Concerns about storing sensitive data from inside people’s homes kept it from receiving funding.',
  },
  {
    name: 'Adobe XD Accessibility', type: 'Interaction design',
    slug: 'adobe-xd-accessibility', folder: 'adobe-xd',
    title: 'Put keyboard behavior in the design file.',
    intro: 'A mockup shows where a button sits. It rarely tells an engineer where focus should go next. I explored how designers could specify keyboard navigation directly in XD.',
    images: [
      ['verse-tabs.png', 'Numbered tab stops trace a keyboard user’s path through IBM Verse.'],
      ['tab-stop-exported.png', 'The exported specification carries the tab order into engineering handoff.'],
    ],
    outcome: 'Adobe’s accessibility team supported the idea. The XD product team preferred existing annotation tools, and the concept didn’t ship.',
  },
  {
    name: 'IBM Compliance System', type: 'Systems design',
    slug: 'ibm-accessibility-compliance-system', folder: 'accessibility-compliance',
    title: 'How much of a workflow can you fix in isolation?',
    intro: 'We started with three difficult parts of IBM’s accessibility review process. A working prototype let us see what happened as people crossed between redesigned and legacy screens.',
    images: [
      ['prototype.png', 'A working prototype of the revised compliance workflow.'],
      ['sketches.jpg', 'Early sketches explored different ways to organize the review.'],
    ],
    outcome: 'The old steps still confused reviewers. Three weeks in, the team used that evidence to secure executive backing for a redesign of the entire flow.',
  },
];

const swingFrames = [
  ['What the team scoped', 'A three-tier swing with three wooden seats stacked vertically.'],
  ['What AI generated from specs', 'A rocket-powered swing with twin boosters and flames.'],
  ['What the users described', 'A girl flies past the tree with both arms stretched forward and her ponytail streaming behind her.'],
  ['What the designer prototyped using AI', 'A blue wireframe tire swing hangs from the tree, with dashed motion guides and a diameter indicator.'],
  ['What the customer got in record time', 'Two smiling girls ride the finished tire swing together.'],
];

function FinishedSwing() {
  return (
    <g className="finished-swing">
      <path d="M273 103v93m-5-92 10 5-10 5m0 72 10 5-10 5" />
      <g stroke="#cffb69">
        <circle cx="273" cy="233" r="38" fill="#101112" strokeWidth="4" />
        <circle cx="273" cy="233" r="21" strokeWidth="3" />
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 22.5} 273 233)`} d="M270 201l6 4" />
        ))}
      </g>
      {[-1, 1].map(side => {
        const shirt = side === -1 ? '#ff8858' : '#b6a1fa';
        const skin = side === -1 ? '#ffcca5' : '#cd865d';
        return (
          <g key={side} transform={`translate(${273 + side * 13} 222) scale(${-side} 1)`} stroke="#101112" strokeWidth="1.6">
            <path d="M-5 27L-15 38-26 41M4 28L-1 43 2 53" stroke="#739fd9" strokeWidth="7" />
            <path d="M-23 37L-31 38Q-36 40-33 45H-23ZM-2 51L6 50Q13 55 8 58H-1Z" fill="#ebece0" />
            <path d="M-8 8Q0 5 7 9L10 29Q0 33-10 29Z" fill={shirt} />
            <path d="M-5 13L-15 18-21 8M5 13L10 21" stroke={shirt} strokeWidth="6" />
            <g fill={skin}>
              <circle cx="-22" cy="7" r="3.8" />
              <circle cx="10" cy="22" r="3.4" />
              <circle r="11" />
            </g>
            <g fill={side === -1 ? '#514239' : '#302637'} stroke="#ebece0" strokeWidth="1.2">
              {side === -1 ? <path d="M-9-6Q-18-17-25-6L-30-6Q-24 3-10-2Z" /> : <circle cx="-10" cy="-11" r="6" />}
              <path d="M-10 3C-17-15 7-18 11-5Q4-4 1-9Q-2-4-8-3L-8 3Z" />
            </g>
            <path d="M-2-1v1M6-1v1M0 4q3 3 6-1" />
          </g>
        );
      })}
    </g>
  );
}

function FlyingGirl() {
  return (
    <g className="flying-girl">
      <g transform="translate(308 202) rotate(-12) scale(1.1)" stroke="#101112" strokeWidth="1.8">
        <path d="M-110-6h25m-37 14h28m-13 15h16" stroke="#cffb69" strokeWidth="1.5" />
        <path d="M-41 4L-74-4M-39 10L-59 17-79 14" stroke="#b6a1fa" strokeWidth="10" />
        <path d="M-71-9L-81-12Q-88-12-85-3L-74 2ZM-76 9L-87 7Q-93 9-89 17L-78 20Z" fill="#ebece0" />
        <path d="M-11 2L34-4" stroke="#ff8858" strokeWidth="8" />
        <circle cx="35" cy="-4" r="5" fill="#ffcca5" />
        <path d="M-44-5Q-24-9-11-4Q-3 0-8 15L-42 17Z" fill="#ff8858" />
        <path d="M-12-10C-28-28-40-7-56-17Q-48-2-31-7L-12-4Z" fill="#514239" stroke="#ebece0" />
        <circle cx="-15" cy="-8" r="4" fill="#ff8858" />
        <circle cy="-4" r="15" fill="#ffcca5" />
        <path d="M-14 3C-24-22 8-27 15-9Q7-8 0-14Q-4-6-10-5L-11 4Z" fill="#514239" stroke="#ebece0" />
        <path d="M-3-4v1M9-5v1M1 3q4 4 8-1" />
        <path d="M-15 10L11 14 41 11" strokeWidth="11" />
        <path d="M-15 10L11 14 41 11" stroke="#ff8858" strokeWidth="8" />
        <circle cx="43" cy="11" r="5.5" fill="#ffcca5" />
      </g>
    </g>
  );
}

function SwingBlueprint() {
  return (
    <g stroke="#8cdeff" strokeWidth="1.2">
      <defs>
        <pattern id="swing-grid" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#104f9c" stroke="none" />
          <path d="M8 0H0V8" strokeWidth=".7" opacity=".7" />
        </pattern>
      </defs>
      <g strokeDasharray="4 4" opacity=".65">
        <path d="M273 117V281M216 233H330M241 229Q273 237 305 229" />
        {[-15, 15].map(angle => (
          <g key={angle} transform={`rotate(${angle} 273 109)`}>
            <path d="M273 118V195" />
            <circle cx="273" cy="233" r="38" />
          </g>
        ))}
      </g>
      <g className="test-swing" stroke="#e0f7ff">
        <path fill="#104f9c" d="M270 103H276V197H270Z" />
        <path d="M268 105l10 5-10 5m0 72 10 5-10 5" strokeWidth="2" />
        <path fill="url(#swing-grid)" fillRule="evenodd" strokeWidth="2"
          d="M235 233a38 38 0 1 0 76 0a38 38 0 1 0-76 0M252 233a21 21 0 1 0 42 0a21 21 0 1 0-42 0" />
        {Array.from({ length: 16 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 22.5} 273 233)`} d="M270 201l6 4" />
        ))}
        <path d="M266 233h14m-7-7v14" />
      </g>
      <path d="M318 195h39m-39 76h39m-6-76v76m-4-70 4-6 4 6m-8 64 4 6 4-6" />
    </g>
  );
}

function Swing() {
  const [frame, setFrame] = useState(0);
  const [caption, description] = swingFrames[frame];
  const change = step => setFrame(i => (i + step + swingFrames.length) % swingFrames.length);

  return <figure className="swing">
    <svg viewBox="0 0 440 330" role="img" aria-label={description}>
      <g strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" stroke="#ebece0" fill="none">
        <path stroke="#81887b" d="M24 301Q125 296 211 302T419 300M52 312h83m162 2h62"/>
        <path fill="#263129" stroke="#cffb69" d="M58 148C10 150 6 99 40 87Q26 38 85 47C103 4 161 9 179 37Q218 11 247 44C286 18 323 30 335 54Q393 34 392 87C434 104 403 157 360 140Q330 163 302 134Q272 145 240 123Q208 151 166 138Q139 175 107 148Q80 170 58 148Z"/>
        <path stroke="#7faa50" d="M47 111q-3-24 22-23m38-35q12-20 32-12m57 21q16-14 32-2m43-3q23-13 39 4m41 12q20-8 24 10M66 133q10 7 17 2"/>
        <path fill="#101112" d="M48 299Q90 290 92 244L98 153L62 106L72 109L105 135L124 71L131 82L125 134Q156 103 191 105L318 99L354 78L347 92L330 102L376 107L370 114L204 120Q139 122 132 170L137 255Q139 285 182 299L139 295L124 281L128 299L87 299L95 285Z"/>
        <path d="M107 184l-4 64m19-80q-9 43 0 96m32-141 27-10m-73 159-3 13"/>
        <path stroke="#cffb69" d="M40 299l-7-12 13 8 4-17 5 14 12-7m302 13-6-12 12 8 8-21 1 19 15-7"/>
        <ellipse cx="274" cy="290" rx="69" ry="5" fill="#343936" stroke="none"/>
        {frame === 4 && <FinishedSwing />}
        {frame === 3 && <SwingBlueprint />}
        {frame === 2 && <FlyingGirl />}
        {frame < 2 && (
          <g key={frame} className="pendulum">
            {[233,313].map(x => <path key={x} d={`M${x} 104v141m-5-139 10 6-10 5`}/>)}
            {(frame === 0 ? [155,200,245] : [245]).map(y => <g key={y} transform={`translate(221 ${y})`}>
              <rect width="104" height="11" rx="3" fill="#cffb69" stroke="#101112"/>
              <path d="M12 4h2m77 0h2" stroke="#101112"/>
            </g>)}
            {frame === 1 && [218,328].map(x => <g transform={`translate(${x} 238)`} key={x}>
              <path fill="#ff8858" stroke="#ff8858" d="M-8 9Q-12 28 0 41Q13 23 8 9"/>
              <path fill="#101112" d="M-13 8V-20Q-12-37 0-48Q12-37 13-20V8ZM-13-7l-10 16h10m26-16 10 16H13"/>
              <circle cy="-17" r="6" fill="#cffb69"/>
            </g>)}
          </g>
        )}
      </g>
    </svg>
    <figcaption>
      <button type="button" aria-label="Previous swing" onClick={() => change(-1)}>←</button>
      <span aria-live="polite" aria-atomic="true"><small>0{frame + 1} / {String(swingFrames.length).padStart(2, '0')}</small>{caption}</span>
      <button type="button" aria-label="Next swing" onClick={() => change(1)}>→</button>
    </figcaption>
  </figure>;
}

function Artwork({ project }) {
  const { folder, images, phones } = project;
  const root = import.meta.env.BASE_URL + 'case-studies/' + folder + '/';
  return <div className={'artwork' + (phones ? ' phones' : '')}>
    {phones ? [1,2,3].map(n => <img key={n} src={root + 'mobile-0' + n + '.png'} alt={'Mobile care screen ' + n} />)
      : <img src={root + images[0][0]} alt={images[0][1]} />}
  </div>;
}

const link = item => '#/work/' + item.slug;

export default function Studio({ route, projects, ContactForm, children }) {
  const tiles = [
    { title: 'LMI SHEPRD', locked: true, publicUrl: 'https://www.lmisolutions.com/platforms/sheprd', image: 'sheprd.svg', alt: 'SHEPRD logo', tags: ['Design Engineering', 'Design Operations'] },
    ...projects.map(project => project.href === '#/work/atis-command-directed-training'
      ? { ...project, tags: ['Design Strategy', 'Product Design', 'Design Engineering'] }
      : project),
  ];
  const current = work.find(item => link(item) === route);
  const next = work[(work.indexOf(current) + 1) % work.length];
  return <div className="studio" id="top">
    <a className="skip-link" href="#main">Skip to content</a>
    <header>
      <a href="#top">Bo Campbell</a>
      <nav><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav>
    </header>
    <main id="main">
      {current ? <article key={current.slug}>
        <a href="#work"><ArrowLeft size={18}/> All work</a>
        <small>{current.name} / {current.type}</small>
        <h1>{current.title}</h1>
        <p>{current.intro}</p>
        <Artwork project={current} />
        <p className="caption">{current.images[0][1]}</p>
        <h2>What happened</h2>
        <p>{current.outcome}</p>
        <img className="study-extra" src={import.meta.env.BASE_URL + 'case-studies/' + current.folder + '/' + current.images[1][0]} alt={current.images[1][1]} />
        <p className="caption">{current.images[1][1]}</p>
        <footer><a href={route + '/full'}>Full case study ↗</a><a href={link(next)}>Next / {next.name} →</a></footer>
      </article> : children ?? <>
        <section className="studio-hero">
          <div><small>Product strategy / Product design / Design engineering</small>
            <h1>Slow is smooth.<br/><em>Smooth is fast.</em></h1>
            <p className="studio-tagline">Race to solutions, not debt.</p>
          </div>
          <Swing />
        </section>
        <section id="work">
          <h2>Work</h2>
          <div className="showcase">
            {tiles.map(project => {
              const Tile = project.href ? 'a' : 'div';
              return (
                <Tile className="studio-tile" key={project.image} href={project.href}>
                  <div className="studio-thumbnail">
                    <img src={import.meta.env.BASE_URL + 'projects/' + project.image}
                      alt={project.alt} loading="lazy" width="960" height="542"
                      style={{ objectPosition: project.position }} />
                    {project.locked && (
                      <div className="tile-actions">
                        <span><LockKeyhole aria-label="Locked" size={18} /></span>
                        {project.publicUrl && (
                          <a href={project.publicUrl} target="_blank" rel="noopener noreferrer"
                            aria-label="Visit the public SHEPRD website (opens in a new tab)"
                            title="Visit the public SHEPRD website">
                            <ExternalLink aria-hidden="true" size={18} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                  <h3>{project.title} {project.href && <ArrowUpRight aria-hidden />}</h3>
                  {project.tags && <p>{project.tags.join(' · ')}</p>}
                </Tile>
              );
            })}
          </div>
        </section>
        <StudioAbout />
        <section id="contact">
          <h2>Contact</h2>
          <h3>What are you working on?</h3>
          <ContactForm />
        </section>
        <footer>Bo Campbell <a href="#top">Back to top ↑</a></footer>
      </>}
    </main>
  </div>;
}
