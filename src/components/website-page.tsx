import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Check, Code2, Gauge, Layers, MessageSquare, MousePointerClick, Palette, PenTool, Rocket, Search, Server, Smartphone, Wallet, Zap } from 'lucide-react';
import { MarkdownBlock } from './content-page';

const performanceBenefits = [
  { title: 'Faster page loads', description: 'Optimised images and streamlined pages help visitors get to your content sooner.', Icon: Zap },
  { title: 'Better Lighthouse scores', description: 'We focus on performance, accessibility and SEO best practices from the start.', Icon: Gauge },
  { title: 'Lower bounce rates', description: 'Clear navigation and a smoother browsing experience give people more reasons to stay.', Icon: MousePointerClick },
];
const designBenefits = [
  { title: 'Custom design', description: 'A website shaped around your brand, your audience and your goals.', Icon: Palette },
  { title: 'Made for every screen', description: 'Thoughtful layouts that work across phones, tablets and desktops.', Icon: Smartphone },
  { title: 'Value that makes sense', description: 'Choose an approach that fits your business and your budget.', Icon: Wallet },
  { title: 'SEO & speed together', description: 'A strong foundation for discoverability and a fast visitor experience.', Icon: Search },
];
const process = [
  { step: '01', title: 'Tell us your vision', description: 'Share your goals, your audience and what you need your website to do.', Icon: MessageSquare },
  { step: '02', title: 'Shape your website', description: 'We organise the content and design a clear experience around your brand.', Icon: Layers },
  { step: '03', title: 'Get ready to launch', description: 'Bring the design, performance and hosting together for your next chapter online.', Icon: Rocket },
];
const hostingPlans = [
  { title: 'Free hosting', price: 'Free', label: 'For your first steps online', description: 'For students, hobbyists and entrepreneurs exploring a new idea.', features: ['Limited resources', 'Contact us for availability and details'], tone: 'mint' },
  { title: 'Premium hosting', price: 'From $5', label: 'For growing businesses', description: 'Managed custom servers for small to medium-sized business projects.', features: ['Managed hosting', 'DigitalOcean, Vultr and Linode options'], tone: 'blue' },
  { title: 'Enterprise hosting', price: 'From $200', label: 'For larger projects', description: 'Talk to us about your requirements and the right hosting setup for your business.', features: ['Discuss your project requirements', 'Confirm resources and pricing with us'], tone: 'yellow' },
];

const technologies = [
  { name: 'WordPress', category: 'Content management', description: 'For websites with pages, articles and content you need to update.', mark: 'W', tone: 'blue' },
  { name: 'Gatsby', category: 'Website framework', description: 'A React-based approach for content-focused websites.', mark: 'G', tone: 'lavender' },
  { name: 'Vercel', category: 'Deployment platform', description: 'A platform for deploying and hosting web projects.', mark: 'V', tone: 'mint' },
  { name: 'Netlify', category: 'Deployment platform', description: 'A platform for publishing websites and managing deployments.', mark: 'N', tone: 'yellow' },
];
const designStages = [
  { title: 'Structure & wireframes', label: '01 / UX planning', description: 'Plan the page hierarchy, navigation and key visitor journeys before visual styling.', Icon: Layers },
  { title: 'Interface & design system', label: '02 / UI design', description: 'Bring typography, colours, buttons and reusable elements into a consistent visual language.', Icon: PenTool },
  { title: 'Layouts across screens', label: '03 / Screen layouts', description: 'Consider how content, navigation and actions adapt between desktop and mobile.', Icon: Smartphone },
];

export function WebsitePage({ content }: { content: string }) {
  // Reuse the original media while giving rewritten copy an explicit layout.
  const leadImage = content.split(/^## /m)[0]?.match(/!\[[^\]]*\]\([^)]+\)/)?.[0] ?? '';
  const designImages = content.split('#### With Top Frameworks')[1]?.split(/^## /m)[0]?.match(/!\[[^\]]*\]\([^)]+\)/g)?.slice(1, 4) ?? [];

  return <main id="content" className="content-page website">
    <header className="page-intro"><h1>Web Design</h1><p>Thoughtful design. Faster experiences. A stronger presence online.</p></header>
    <article className="original-content website-content">
      <section className="content-panel website-lead" aria-labelledby="website-lead-title">
        <div className="website-lead-copy"><span className="website-eyebrow">Built around your business</span><h2 id="website-lead-title">Your website should work as hard as you do.</h2><p>Turn your online presence into a marketing asset, not an engineering challenge. We bring design, technology and hosting together so you can focus on your business.</p><Link className="primary-button" to="/go-redirect-hcj-art-contact">Let’s talk about your website <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        <div className="website-lead-media"><MarkdownBlock content={leadImage} title="Web Design" priority /></div>
      </section>

      <nav className="website-service-strip" aria-label="Explore web design services"><a href="#website-tools-title"><Code2 size={20} aria-hidden="true" />Frameworks & platforms</a><a href="#website-ui-title"><PenTool size={20} aria-hidden="true" />UI & UX design</a><Link to="/portfolio">Portfolio & projects <ArrowUpRight size={18} aria-hidden="true" /></Link></nav>

      <section className="website-section" aria-labelledby="website-performance-title">
        <header className="website-section-heading"><span className="website-eyebrow">Performance with purpose</span><h2 id="website-performance-title">A better experience for every visitor.</h2><p>Speed is only part of the picture. Your website should also be easy to find, easy to use and easy to explore.</p></header>
        <div className="website-speed-grid">{performanceBenefits.map(({ title, description, Icon }) => <section className="content-panel website-benefit" key={title}><span className="website-benefit-icon"><Icon size={28} strokeWidth={1.7} aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p></section>)}</div>
      </section>

      <section className="website-section" aria-labelledby="website-tools-title">
        <header className="website-section-heading"><span className="website-eyebrow">Frameworks & platforms</span><h2 id="website-tools-title">The right foundation. Not just more technology.</h2><p>Content management, website development and deployment do different jobs. Here are the options featured in our web design services; the choice depends on your project.</p></header>
        <div className="website-technology-grid">{technologies.map(tool => <section className={`content-panel website-technology-card website-tone-${tool.tone}`} key={tool.name}><div className="website-technology-top"><span className="website-technology-mark" aria-hidden="true">{tool.mark}</span><Code2 size={22} aria-hidden="true" /></div><span className="website-card-label">{tool.category}</span><h3>{tool.name}</h3><p>{tool.description}</p></section>)}</div>
        <div className="website-technology-note"><Layers size={24} aria-hidden="true" /><p><strong>A practical choice for your project.</strong> We discuss how you will manage content, the features you need and your hosting requirements before agreeing on a platform.</p></div>
      </section>

      <section className="website-section" aria-labelledby="website-ui-title">
        <header className="website-section-heading"><span className="website-eyebrow">UI & UX design</span><h2 id="website-ui-title">Good design starts before the colours.</h2><p>UX considers how people move through your website. UI brings that experience to life through clear layouts and consistent visual details.</p></header>
        <div className="website-design-layout"><div className="website-design-intro"><span className="website-benefit-icon"><PenTool size={28} aria-hidden="true" /></span><h3>From a first sketch to a clearer experience.</h3><p>A useful website makes information easy to understand and the next step easy to find.</p><ul className="website-checklist"><li><Check size={18} aria-hidden="true" />Page structure and navigation</li><li><Check size={18} aria-hidden="true" />Typography and visual consistency</li><li><Check size={18} aria-hidden="true" />Desktop and mobile layouts</li></ul><Link className="website-plan-link" to="/portfolio">Explore portfolio & projects <ArrowUpRight size={18} aria-hidden="true" /></Link><p className="website-example-note">Illustrative design examples from our existing website are shown here. These are not presented as completed client projects.</p></div>
          <div className="website-design-stack">{designStages.map(({ title, label, description, Icon }, index) => <section className="content-panel website-design-card" key={title}><div className="website-design-card-copy"><span className="website-card-label">{label}</span><Icon size={24} aria-hidden="true" /><h3>{title}</h3><p>{description}</p><span className="website-example-badge">Design example</span></div><div className="website-design-image"><MarkdownBlock content={(designImages[index] ?? '').replace('![]', `![${title} example]`)} title={title} /></div></section>)}</div>
        </div>
      </section>

      <section className="website-section" aria-labelledby="website-why-title"><header className="website-section-heading"><span className="website-eyebrow">Your brand, thoughtfully built</span><h2 id="website-why-title">Why choose HCJ ART?</h2><p>Creative thinking and practical technology, with your business at the centre.</p></header><div className="website-benefit-grid">{designBenefits.map(({ title, description, Icon }) => <section className="content-panel website-benefit" key={title}><span className="website-benefit-icon"><Icon size={28} strokeWidth={1.7} aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p></section>)}</div></section>

      <section className="website-section" aria-labelledby="website-process-title"><header className="website-section-heading"><span className="website-eyebrow">From idea to online</span><h2 id="website-process-title">Let’s take it one step at a time.</h2><p>A clear starting point for your next website project.</p></header><div className="website-speed-grid">{process.map(({ step, title, description, Icon }) => <section className="content-panel website-process-card" key={step}><div className="website-step"><span>{step}</span><Icon size={26} aria-hidden="true" /></div><h3>{title}</h3><p>{description}</p></section>)}</div></section>

      <section className="website-section" aria-labelledby="website-hosting-title"><header className="website-section-heading"><span className="website-eyebrow">Room to grow</span><h2 id="website-hosting-title">A home for your website.</h2><p>Hosting options for a first idea, an established business or a larger project.</p></header><div className="hosting-grid">{hostingPlans.map(plan => <section className={`content-panel website-hosting-card website-tone-${plan.tone}`} key={plan.title}><Server size={28} aria-hidden="true" /><h3>{plan.title}</h3><span className="website-plan-label">{plan.label}</span><p className="website-price">{plan.price}</p><p>{plan.description}</p><ul className="website-checklist">{plan.features.map(feature => <li key={feature}><Check size={18} aria-hidden="true" />{feature}</li>)}</ul><Link className="website-plan-link" to="/go-redirect-hcj-art-contact">Discuss hosting <ArrowUpRight size={17} aria-hidden="true" /></Link></section>)}</div><p className="website-hosting-note">Starting prices shown. Contact us to confirm the billing period, resources and terms for your project.</p></section>
    </article>
    <section className="page-cta"><h2>Ready for your<br/><span>next chapter online?</span></h2><p>Tell us what you have in mind. Let’s find the right way forward.</p><Link className="primary-button" to="/go-redirect-hcj-art-contact">Get in touch <ArrowUpRight size={18} aria-hidden="true" /></Link></section>
  </main>;
}
