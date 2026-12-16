import { OriginalIcon } from './original-icon';
import originalBlocks from '../content/original-project-blocks.json';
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
  const renderProjects = (start: number, end: number) => projects.slice(start, end).map((project, offset) => {
    const index = start + offset;
    const block = originalBlocks[index];
    return <article className={`project-card block-${block?.tone ?? 'mint'}`} key={`${project.url}-${index}`}>
      <span className="block-icon"><OriginalIcon name={block?.icon ?? 'globe'}/></span>
      <h3>{project.name}</h3><p>{project.description}</p>
      <a className="project-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>Click here</a>
      <div className="project-technologies" aria-label="Website technologies">{block?.technologies.map((name, i) => <OriginalIcon key={`${name}-${i}`} name={name}/>)}</div>
    </article>;
  });
  return <main id="content" className="content-page portfolio">
    <header className="page-intro"><h1>We are a purpose-driven brand and our values guide us in all that we do – from our business strategy and innovation, to how we put smile on millions of faces.</h1></header>
    <h2 className="portfolio-region">Big Client base in Australia : We have Customers in Sydney NSW, Victoria, Queensland &amp; Adelaide SA</h2>
    <div className="project-grid">{renderProjects(0, 20)}</div>
    <h2 className="portfolio-region indian-region">Indian Websites-</h2>
    <div className="project-grid">{renderProjects(20, projects.length)}<article className="project-card block-yellow"><span className="block-icon"><OriginalIcon name="globe"/></span><h3>5+</h3><p>Currently Working on 5+ Websites<br/>1. Wine Store online- Sydney Based<br/>2. Accommodation- Brisbane Based<br/>3. and more</p></article></div>
    <h2 className="portfolio-region indian-region">Logos</h2><div className="logo-grid">{logos.map((src) => <div key={src}><img src={src} alt="HCJ ART brand identity project" width="400" height="260" loading="lazy"/></div>)}</div>
  </main>;
}
