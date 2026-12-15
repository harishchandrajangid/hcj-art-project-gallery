import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Globe2 } from 'lucide-react';
import content from '../content/portfolio.md?raw';

function projectsFromMarkdown(source: string) {
  return [...source.matchAll(/([\s\S]*?)\[Click here\]\((https?:\/\/[^)]+)\)/g)].map((match) => {
    const block = match[1] ?? '';
    const url = match[2] ?? '';
    const heading = block.match(/### \[([^\]]+)\]/);
    const firstLink = block.match(/\[([^\]]+)\]\(https?:\/\/[^)]+\)/);
    const label = (heading?.[1] ?? firstLink?.[1] ?? '').replace(/\*\*/g, '').replace(/\\/g, '').trim();
    const lines = label.split('\n').map((line) => line.trim()).filter(Boolean);
    const name = lines[0] ?? new URL(url).hostname;
    const description = heading ? block.slice(block.indexOf(heading[0]) + heading[0].length).replace(/^\([^)]*\)/, '').trim() : lines.slice(1).join(' ');
    const platform = /shopify/i.test(description) ? 'Shopify' : /wordpress/i.test(description) ? 'WordPress' : /squarespace/i.test(description) ? 'Squarespace' : /square\b/i.test(description) ? 'Square' : /wix/i.test(description) ? 'Wix' : 'Custom website';
    return { name, description, url, platform };
  });
}

export function PortfolioPage() {
  const projects = projectsFromMarkdown(content);
  const logos = [...content.matchAll(/!\[\]\(([^)]+)\)/g)].map((match) => match[1] ?? '');
  return <main id="content" className="content-page portfolio">
    <div className="page-label"><Link to="/">Home</Link><span>/</span><span>Portfolio | Projects</span></div>
    <header className="page-intro"><span className="eyebrow">IDEAS INTO EXPERIENCES</span><h1>Purpose-driven.<br/><span>Beautifully built.</span></h1><p>We are a purpose-driven brand and our values guide us in all that we do – from our business strategy and innovation, to how we put smile on millions of faces.</p><div className="portfolio-locations"><Globe2 size={16}/><span>Sydney NSW · Victoria · Queensland · Adelaide SA · India</span></div></header>
    <div className="section-heading"><h2>Websites &amp; digital experiences</h2><span>{projects.length} projects</span></div>
    <div className="project-grid">{projects.map((project, index) => <a className="project-card" href={project.url} target="_blank" rel="noreferrer" key={`${project.url}-${index}`} aria-label={`Visit ${project.name}`}>
      <div className="project-visual" aria-hidden="true"><span className="project-number">{String(index + 1).padStart(2, '0')} / HCJ ART</span><span className="project-monogram">{project.name.split(/\s+/).slice(0, 2).map((word) => word[0]).join('')}</span><span className="project-domain">{new URL(project.url).hostname.replace('www.', '')}</span><span className="project-launch"><ArrowUpRight size={22}/></span></div>
      <div className="project-copy"><span className="project-platform">{project.platform}</span><h3>{project.name}</h3><p>{project.description}</p><span className="project-link">Visit website <ArrowUpRight size={16}/></span></div>
    </a>)}</div>
    <section className="portfolio-note"><span className="eyebrow">ALWAYS CREATING</span><h2>5+ websites.<br/><span>More possibilities ahead.</span></h2><p>Currently working on 5+ websites, including an online wine store in Sydney and accommodation in Brisbane.</p></section>
    <div className="section-heading"><h2>Brand identities</h2><span>Logos &amp; creative work</span></div><div className="logo-grid">{logos.map((src) => <div key={src}><img src={src} alt="HCJ ART brand identity project" width="400" height="260" loading="lazy"/></div>)}</div>
    <section className="page-cta"><h2>Your next project.<br/><span>Let’s make it exceptional.</span></h2><Link className="primary-button" to="/go-redirect-hcj-art-contact">Start a conversation <ArrowUpRight size={18}/></Link></section>
  </main>;
}
