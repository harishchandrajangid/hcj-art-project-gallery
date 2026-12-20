import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Gamepad2, Layers, Palette } from 'lucide-react';
import { MarkdownBlock } from './content-page';
import content from '../content/apps-games.md?raw';

const images = [...content.matchAll(/!\[\]\(([^)]+)\)/g)].map(match => match[1] ?? '');
const screens = [
  { title: 'Welcome screen', description: 'The Candy Blast 3 title screen, with a prominent play button and a colourful candy-inspired identity.' },
  { title: 'Spin & rewards', description: 'A closer look at the reward wheel, supporting controls and in-game navigation.' },
  { title: 'Level journey', description: 'A scrolling level map with a clear progression path and playful visual details.' },
];
const details = [
  { title: 'A world of levels', label: 'Game environments', description: 'Different colour palettes and backgrounds give each level map its own character.', index: 3, Icon: Layers },
  { title: 'A playful visual identity', label: 'Artwork & branding', description: 'The original Candy Blast 3 artwork brings together the logo, character and candy-themed colours.', index: 4, Icon: Palette },
  { title: 'The game in action', label: 'Gameplay interface', description: 'The puzzle board and supporting artwork show how the game presents its goals and interactions.', index: 5, Icon: Gamepad2 },
];

function WorkImage({ index, title, priority = false }: { index: number; title: string; priority?: boolean }) {
  const src = images[index];
  return src ? <MarkdownBlock content={`![${title}](${src})`} title={title} priority={priority}/> : null;
}

export function UiUxPage() {
  return <main id="content" className="content-page ui-ux-page">
    <header className="page-intro ui-ux-intro"><h1>UI & UX work</h1><p>A closer look at Candy Blast 3 — an HCJ ART Android game project. Explore its screens, visual identity and gameplay artwork below.</p><a className="text-button" href="#game-screens">Explore the screens <ArrowUpRight size={18} aria-hidden="true"/></a></header>
    <section className="ui-ux-project content-panel"><Gamepad2 size={32} aria-hidden="true"/><div><span className="ui-ux-label">Project spotlight / Android game</span><h2>Candy Blast 3</h2><p>A colourful casual-game interface built around candy-themed artwork, level maps and playful rewards. These are preserved images from the original project.</p></div></section>
    <section id="game-screens" className="ui-ux-section" aria-labelledby="game-screens-title"><header className="ui-ux-section-heading"><span className="ui-ux-label">01 / Interface screens</span><h2 id="game-screens-title">See the details, not just a thumbnail.</h2><p>Three screens shown at a larger size. Select any image to open the full preview.</p></header><div className="ui-ux-screen-grid">{screens.map((screen, index) => <article className="ui-ux-screen content-panel" key={screen.title}><div className="ui-ux-screen-image"><WorkImage index={index} title={screen.title} priority={index === 0}/></div><div className="ui-ux-screen-copy"><h3>{screen.title}</h3><p>{screen.description}</p></div></article>)}</div></section>
    <section className="ui-ux-section" aria-labelledby="game-design-title"><header className="ui-ux-section-heading"><span className="ui-ux-label">02 / Visual design</span><h2 id="game-design-title">From the level map to the game board.</h2><p>Wide-format artwork, displayed without cropping so the complete design stays visible.</p></header><div className="ui-ux-detail-stack">{details.map(detail => <article className="ui-ux-detail content-panel" key={detail.title}><header><div><span className="ui-ux-label">{detail.label}</span><h3>{detail.title}</h3><p>{detail.description}</p></div><detail.Icon size={28} aria-hidden="true"/></header><WorkImage index={detail.index} title={detail.title}/></article>)}</div></section>
    <section className="ui-ux-classification content-panel" aria-labelledby="classification-title"><div><span className="ui-ux-label">03 / Project reference</span><h2 id="classification-title">Australian Classification listing</h2><p>View the official Candy Blast 3 listing for its classification details. The image below is an archived screenshot from the original site.</p><a href="https://www.classification.gov.au/titles/candy-blast-3-0" target="_blank" rel="noreferrer">View the official listing ↗</a></div><WorkImage index={6} title="Archived Australian Classification listing"/></section>
    <section className="page-cta"><h2>Let’s talk about<br/><span>your next interface.</span></h2><Link className="primary-button" to="/go-redirect-hcj-art-contact">Get in touch ↗</Link></section>
  </main>;
}