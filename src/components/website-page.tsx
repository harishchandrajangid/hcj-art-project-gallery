import { Link } from '@tanstack/react-router';
import { ArrowUpRight, Check, Gauge, Globe2, Layers, MessageSquare, MousePointerClick, Palette, Rocket, Search, Server, Smartphone, Wallet, Zap } from 'lucide-react';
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

export function WebsitePage({ content }: { content: string }) {
  // Reuse the original media while giving rewritten copy an explicit layout.
  const leadImage = content.split(/^## /m)[0]?.match(/!\[[^\]]*\]\([^)]+\)/)?.[0] ?? '';
  const frameworkImages = content.split('#### With Top Frameworks')[1]?.split(/^## /m)[0]?.match(/!\[[^\]]*\]\([^)]+\)/g)?.join('\n\n') ?? '';

  return <main id="content" className="content-page website">
    <header className="page-intro"><h1>Web Design</h1><p>Thoughtful design. Faster experiences. A stronger presence online.</p></header>
    <article className="original-content website-content">
      <section className="content-panel website-lead" aria-labelledby="website-lead-title">
        <div className="website-lead-copy"><span className="website-eyebrow">Built around your business</span><h2 id="website-lead-title">Your website should work as hard as you do.</h2><p>Turn your online presence into a marketing asset, not an engineering challenge. We bring design, technology and hosting together so you can focus on your business.</p><Link className="primary-button" to="/go-redirect-hcj-art-contact">Let’s talk about your website <ArrowUpRight size={18} aria-hidden="true" /></Link></div>
        <div className="website-lead-media"><MarkdownBlock content={leadImage} title="Web Design" priority /></div>
      </section>

      <section className="website-reach" aria-label="Businesses we have helped"><Globe2 size={32} aria-hidden="true" /><div><strong>100+</strong><span>businesses helped online</span></div><p>Supporting businesses across Australia, the United Kingdom and the United States.</p></section>

      <section className="website-section" aria-labelledby="website-performance-title">
        <header className="website-section-heading"><span className="website-eyebrow">Performance with purpose</span><h2 id="website-performance-title">A better experience for every visitor.</h2><p>Speed is only part of the picture. Your website should also be easy to find, easy to use and easy to explore.</p></header>
        <div className="website-speed-grid">{performanceBenefits.map(({ title, description, Icon }) => <section className="content-panel website-benefit" key={title}><span className="website-benefit-icon"><Icon size={28} strokeWidth={1.7} aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p></section>)}</div>
      </section>

      <section className="website-section" aria-labelledby="website-tools-title">
        <header className="website-section-heading"><span className="website-eyebrow">The right tools for your goals</span><h2 id="website-tools-title">Less complexity. More possibility.</h2><p>From a new business website to a growing digital presence, we help you choose a practical way forward.</p></header>
        <div className="website-frameworks"><section className="content-panel website-tool-card"><span className="website-benefit-icon"><Layers size={28} aria-hidden="true" /></span><h3>A strong foundation</h3><p>We work with tools such as WordPress, Gatsby, Vercel and Netlify to bring your website or web application to life.</p><p>Build on the right foundation, then add capabilities such as SEO, analytics and search as your needs grow.</p><div className="website-framework-media"><MarkdownBlock content={frameworkImages} title="Website framework" /></div></section>
          <section className="content-panel website-tool-card"><span className="website-benefit-icon"><Zap size={28} aria-hidden="true" /></span><h3>Keep the technical work simple</h3><p>Spend less time managing the details and more time running your business.</p><ul className="website-checklist"><li><Check size={18} aria-hidden="true" />Image optimisation and lazy loading</li><li><Check size={18} aria-hidden="true" />Streamlined code and resource loading</li><li><Check size={18} aria-hidden="true" />Websites and email newsletters</li><li><Check size={18} aria-hidden="true" />Hosting suited to your project</li></ul></section></div>
      </section>

      <section className="website-section" aria-labelledby="website-why-title"><header className="website-section-heading"><span className="website-eyebrow">Your brand, thoughtfully built</span><h2 id="website-why-title">Why choose HCJ ART?</h2><p>Creative thinking and practical technology, with your business at the centre.</p></header><div className="website-benefit-grid">{designBenefits.map(({ title, description, Icon }) => <section className="content-panel website-benefit" key={title}><span className="website-benefit-icon"><Icon size={28} strokeWidth={1.7} aria-hidden="true" /></span><h3>{title}</h3><p>{description}</p></section>)}</div></section>

      <section className="website-section" aria-labelledby="website-process-title"><header className="website-section-heading"><span className="website-eyebrow">From idea to online</span><h2 id="website-process-title">Let’s take it one step at a time.</h2><p>A clear starting point for your next website project.</p></header><div className="website-speed-grid">{process.map(({ step, title, description, Icon }) => <section className="content-panel website-process-card" key={step}><div className="website-step"><span>{step}</span><Icon size={26} aria-hidden="true" /></div><h3>{title}</h3><p>{description}</p></section>)}</div></section>

      <section className="website-section" aria-labelledby="website-hosting-title"><header className="website-section-heading"><span className="website-eyebrow">Room to grow</span><h2 id="website-hosting-title">A home for your website.</h2><p>Hosting options for a first idea, an established business or a larger project.</p></header><div className="hosting-grid">{hostingPlans.map(plan => <section className={`content-panel website-hosting-card website-tone-${plan.tone}`} key={plan.title}><Server size={28} aria-hidden="true" /><h3>{plan.title}</h3><span className="website-plan-label">{plan.label}</span><p className="website-price">{plan.price}</p><p>{plan.description}</p><ul className="website-checklist">{plan.features.map(feature => <li key={feature}><Check size={18} aria-hidden="true" />{feature}</li>)}</ul><Link className="website-plan-link" to="/go-redirect-hcj-art-contact">Discuss hosting <ArrowUpRight size={17} aria-hidden="true" /></Link></section>)}</div><p className="website-hosting-note">Starting prices shown. Contact us to confirm the billing period, resources and terms for your project.</p></section>
    </article>
    <section className="page-cta"><h2>Ready for your<br/><span>next chapter online?</span></h2><p>Tell us what you have in mind. Let’s find the right way forward.</p><Link className="primary-button" to="/go-redirect-hcj-art-contact">Get in touch <ArrowUpRight size={18} aria-hidden="true" /></Link></section>
  </main>;
}
