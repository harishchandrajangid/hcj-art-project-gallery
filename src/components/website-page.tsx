import { Link } from '@tanstack/react-router';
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
  const hostingSections = [
    { title: 'Free web hosting', content: section('Free web hosting') },
    { title: 'Premium Web hosting', content: [section('Premium Web hosting'), section('Starts- 5$')].filter(Boolean).join('\n\n') },
    { title: 'Enterprise Level hosting', content: [section('Enterprise Level hosting'), section('Starts- 200$')].filter(Boolean).join('\n\n') },
  ];
  const fundingIntroduction = 'We understand capital inflow is needed to ensure smooth running of business. Weather you are hobbyist or growing entrepreneur, we provide business financial assistance to everyone with a vision to succeed. get in touch for more details';

  return <main id="content" className="content-page website">
    <header className="page-intro"><h1>Web Design</h1></header>
    <article className="original-content website-content">
      <section className="content-panel website-lead"><MarkdownBlock content={lead} title="Web Design" priority /></section>

      <div className="website-performance" aria-label="Website performance">
        {performanceTitles.map((title) => <section className="content-panel" key={title}><MarkdownBlock content={section(title)} title={title} /></section>)}
      </div>

      <div className="website-frameworks" aria-label="Website creation tools">
        {frameworkTitles.map((title) => <section className="content-panel" key={title}><MarkdownBlock content={section(title)} title={title} /></section>)}
      </div>

      <section className="content-panel website-showcase"><MarkdownBlock content={section('Faster page loads, better Lighthouse scores, and lower bounce rates')} title="Website performance" /></section>

      <section className="website-hosting" aria-label="Website hosting">
        <div className="website-hosting-intro"><MarkdownBlock content={section('The best way to build, deploy & scale .')} title="Website hosting" /></div>
        <div className="hosting-grid">{hostingSections.map(({ title, content }) => <section className="content-panel" key={title}><MarkdownBlock content={content} title={title} /></section>)}</div>
      </section>

      <section className="website-funding" aria-label="Business funding">
        <div className="website-funding-intro"><MarkdownBlock content={section('Business Capital Funding')} title="Business funding" /></div>
        <div className="website-funding-grid">
          <section className="content-panel website-funding-capital"><MarkdownBlock content={section(fundingIntroduction)} title="Business capital funding" /></section>
          <section className="content-panel website-funding-loan"><MarkdownBlock content={section('Get a small business loan from us')} title="Small business loans" /></section>
        </div>
      </section>
    </article>
    <section className="page-cta"><h2>Let’s create<br/><span>something remarkable.</span></h2><Link className="primary-button" to="/go-redirect-hcj-art-contact">Get in touch ↗</Link></section>
  </main>;
}
