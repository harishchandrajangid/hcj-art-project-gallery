import { Link } from '@tanstack/react-router';
import { Gauge, MousePointerClick, Palette, Search, Smartphone, Wallet, Zap } from 'lucide-react';
import { MarkdownBlock } from './content-page';

function sectionsFromMarkdown(source: string) {
  const matches = [...source.matchAll(/^## (.+)$/gm)];
  const sections = matches.map((match, index) => ({
    title: match[1]?.trim() ?? '',
    content: source.slice(match.index, matches[index + 1]?.index ?? source.length).trim(),
  }));
  return {
    lead: source.slice(0, matches[0]?.index ?? source.length).trim(),
    byTitle: new Map(sections.map((section) => [section.title, section.content])),
  };
}

export function WebsitePage({ content }: { content: string }) {
  const { lead, byTitle } = sectionsFromMarkdown(content);
  const section = (title: string) => byTitle.get(title) ?? '';
  const performanceTitles = ["Maybe it's time your CMS had a faster frontend", 'The numbers are in'];
  const frameworkTitles = ['Create your next website in hours – not days or months', 'Create incredible websites and email newsletters with simple tools.'];
  const performanceBenefits = [
    { title: 'Faster page loads', Icon: Zap },
    { title: 'Better Lighthouse scores', Icon: Gauge },
    { title: 'Lower bounce rates', Icon: MousePointerClick },
  ];
  const designBenefits = [
    { title: 'Custom Designs', description: 'No templates. Your brand, your way.', Icon: Palette },
    { title: 'Responsive Layouts', description: 'Looks great on mobile, tablet, and desktop.', Icon: Smartphone },
    { title: 'Affordable Packages', description: 'High quality without high costs.', Icon: Wallet },
    { title: 'SEO & Speed Focus', description: 'Built to rank and perform.', Icon: Search },
  ];
  const hostingSections = [
    { title: 'Free web hosting', content: section('Free web hosting') },
    { title: 'Premium Web hosting', content: [section('Premium Web hosting'), section('Starts- 5$')].filter(Boolean).join('\n\n') },
    { title: 'Enterprise Level hosting', content: [section('Enterprise Level hosting'), section('Starts- 200$')].filter(Boolean).join('\n\n') },
  ];

  return <main id="content" className="content-page website">
    <header className="page-intro"><h1>Web Design</h1></header>
    <article className="original-content website-content">
      <section className="content-panel website-lead"><MarkdownBlock content={lead} title="Web Design" priority /></section>

      <div className="website-performance" aria-label="Website performance">
        {performanceTitles.map((title) => <section className="content-panel" key={title}><MarkdownBlock content={section(title)} title={title} /></section>)}
      </div>

      <div className="website-frameworks" aria-label="Website creation tools">
        {frameworkTitles.map((title) => <section className="content-panel" key={title}><MarkdownBlock content={section(title).split('#### Why Choose HCJ ART?')[0] ?? ''} title={title} /></section>)}
      </div>

      <section className="website-why" aria-labelledby="website-why-title">
        <h2 id="website-why-title">Why Choose HCJ ART?</h2>
        <div className="website-benefit-grid">{designBenefits.map(({ title, description, Icon }) => <section className="content-panel website-benefit" key={title}>
          <span className="website-benefit-icon"><Icon size={28} strokeWidth={1.7} aria-hidden="true" /></span>
          <h3>{title}</h3><p>{description}</p>
        </section>)}</div>
      </section>

      <section className="website-showcase" aria-labelledby="website-showcase-title">
        <h2 id="website-showcase-title">Faster page loads, better Lighthouse scores, and lower bounce rates</h2>
        <div className="website-speed-grid">{performanceBenefits.map(({ title, Icon }) => <section className="content-panel website-benefit" key={title}>
          <span className="website-benefit-icon"><Icon size={32} strokeWidth={1.7} aria-hidden="true" /></span>
          <h3>{title}</h3>
        </section>)}</div>
      </section>

      <section className="website-hosting" aria-label="Website hosting">
        <div className="website-hosting-intro"><MarkdownBlock content={section('The best way to build, deploy & scale .')} title="Website hosting" /></div>
        <div className="hosting-grid">{hostingSections.map(({ title, content }) => <section className="content-panel" key={title}><MarkdownBlock content={content} title={title} /></section>)}</div>
      </section>

    </article>
    <section className="page-cta"><h2>Let’s create<br/><span>something remarkable.</span></h2><Link className="primary-button" to="/go-redirect-hcj-art-contact">Get in touch ↗</Link></section>
  </main>;
}
