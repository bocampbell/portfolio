import { ArrowUpRight } from 'lucide-react';

const headline = 'I make complex systems easier for people to understand and use.';
const role = 'Product designer · Researcher · Accessibility advocate';
const bio = 'I’m a product design leader who works from research through delivery, specializing in complex workflows, inclusive products, and the organizational alignment needed to bring them to life. My experience spans enterprise platforms, marketplaces, developer tools, construction technology, real estate, and U.S. Army training systems.';
const approach = 'I bring empathy and rigor to the work, but also diplomacy. The strongest outcomes happen when users, product, engineering, and leadership can see the same problem clearly enough to solve it together.';
const personal = 'Away from the screen, I’m usually outside: surfing, mountain or road biking, snowboarding, golfing, or watching live sports. A balanced life and time with the people I love keep the work grounded.';
const profile = {
  "Skills": [
    "Design Leadership",
    "Design Strategy",
    "Design Mentoring",
    "User Research",
    "AI Prototyping",
    "Usability Testing",
    "Information Architecture",
    "Accessible Design",
    "Project Management"
  ],
  "Tools": [
    "Figma, Figma Make, FigJam",
    "Codex, Claude",
    "Lucid, Miro, Mural",
    "Sketch",
    "Axure",
    "InVision",
    "Balsamiq",
    "Jira, GitLab",
    "Adobe Creative Cloud"
  ],
  "Experience": [
    "Logistics Management Institute",
    "Procore Technologies",
    "IBM",
    "FBS Data Systems",
    "ProductPlan",
    "Gehry Technologies",
    "CJ Affiliate",
    "Santa Barbara Zoo",
    "Yardi Systems"
  ]
};

export function StudioAbout() {
  return (
    <section id="about" aria-labelledby="about-heading">
      <h2 id="about-heading">About</h2>
      <div className="studio-portrait">
        <img src={import.meta.env.BASE_URL + 'about/bo-campbell.jpg'} alt="" width="200" height="200" loading="lazy" />
        <strong>Bo Campbell, MS HCI</strong>
        <span>Santa Barbara, California</span>
      </div>
      <div>
        <p className="studio-role">{role}</p>
        <p>{headline}</p>
        <p>{bio}</p>
        <p>{approach}</p>
        <div className="studio-profile">
          {Object.entries(profile).map(([title, items]) => (
            <div key={title}>
              <h3>{title}</h3>
              <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
        <p>{personal}</p>
        <a href="https://www.linkedin.com/in/bojcampbell" target="_blank" rel="noreferrer">View LinkedIn ↗</a>
      </div>
    </section>
  );
}

export default function About() {
  return (
    <section id="about" className="content-band compact-band" aria-labelledby="about-heading">
      <div className="section-heading">
        <p className="section-number">02</p>
        <h2 id="about-heading">About</h2>
      </div>
      <div className="about-layout">
        <div className="about-portrait-wrap">
          <img
            className="about-portrait"
            src={`${import.meta.env.BASE_URL}about/bo-campbell.jpg`}
            alt="Bo Campbell"
            width="200"
            height="200"
            loading="lazy"
          />
          <p>Bo Campbell, MS HCI</p>
          <span>Santa Barbara, California</span>
        </div>

        <div className="about-copy">
          <p className="case-kicker">{role}</p>
          <h3>{headline}</h3>
          <p>
            {bio}
          </p>
          <p>
            {approach}
          </p>

          <div className="about-profile-grid">
            <section className="about-profile-group" aria-labelledby="about-skills-heading">
              <div className="about-profile-heading">
                <span aria-hidden="true">01</span>
                <h4 id="about-skills-heading">Skills</h4>
              </div>
              <ul>
                {profile.Skills.map(item => <li key={item}>{item}</li>)}
              </ul>
            </section>

            <section className="about-profile-group" aria-labelledby="about-tools-heading">
              <div className="about-profile-heading">
                <span aria-hidden="true">02</span>
                <h4 id="about-tools-heading">Tools</h4>
              </div>
              <ul>
                {profile.Tools.map(item => <li key={item}>{item}</li>)}
              </ul>
            </section>

            <section className="about-profile-group" aria-labelledby="about-experience-heading">
              <div className="about-profile-heading">
                <span aria-hidden="true">03</span>
                <h4 id="about-experience-heading">Experience</h4>
              </div>
              <ul>
                {profile.Experience.map(item => <li key={item}>{item}</li>)}
              </ul>
            </section>
          </div>

          <div className="about-personal">
            <p>
              {personal}
            </p>
            <a
              className="text-link"
              href="https://www.linkedin.com/in/bojcampbell"
              target="_blank"
              rel="noreferrer"
            >
              View LinkedIn <ArrowUpRight aria-hidden="true" size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
