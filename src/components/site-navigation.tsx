import { Link } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import { ChevronDown, Menu, X, Instagram, Linkedin, Globe, Palette, BookOpen, Sprout, LifeBuoy, Mail, Building2, Image, ShieldCheck, FileText, Cookie, Accessibility, List } from 'lucide-react';
import { OriginalIcon } from './original-icon';
import logo from '../assets/hcj-logo.png.asset.json';

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  useEffect(() => setReady(true), []);
  return <header className="site-header">
    <a className="skip-link" href="#content">Skip to content</a>
    <div className="header-main">
      <Link to="/" aria-label="HCJ ART home" className="site-logo"><img src={logo.url} width="90" height="42" alt="HCJ ART" /></Link>
      <nav aria-label="Main navigation" className="desktop-nav">
        <Link to="/" activeProps={{ className: 'active' }} activeOptions={{ exact: true }}>Home</Link>
        <div className="products-menu" onKeyDown={(event) => { if (event.key === 'Escape') { setProductsOpen(false); event.currentTarget.querySelector('button')?.focus(); } }} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setProductsOpen(false); }}><button type="button" aria-expanded={productsOpen} aria-controls="products-panel" onClick={() => setProductsOpen(!productsOpen)}><OriginalIcon name="plus-circle"/>Products <ChevronDown size={12}/></button>{productsOpen && <div id="products-panel" className="products-dropdown" onClick={() => setProductsOpen(false)}><span className="menu-label">EXPLORE HCJ ART</span><a href="https://theartregistry.com.au/" target="_blank" rel="noreferrer">Aboriginal Art | The Art Registry <span>↗</span></a><Link to="/photo-editing">Graphic Design <span>→</span></Link><Link to="/website">Web Design Services <span>→</span></Link><Link to="/apps-games">UI UX <span>→</span></Link><Link to="/books">Book by Harish <span>→</span></Link><Link to="/book-formatter">Book Formatting &amp; Editing <span>→</span></Link><Link to="/company-hcjartholdings">HCJ ART Holdings <span>→</span></Link></div>}</div>
        <Link to="/portfolio"><OriginalIcon name="file-alt"/>Portfolio | Projects</Link><Link to="/website"><OriginalIcon name="gem"/>Web Design</Link><Link to="/ai-project"><OriginalIcon name="atom"/>AI Project</Link><Link to="/go-redirect-hcj-art-contact"><OriginalIcon name="phone-alt"/>Enquiries</Link>
      </nav>
      {ready && <button className="mobile-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>}
    </div>
    <nav aria-label="Services navigation" className="services-nav"><a href="https://theartregistry.com.au/" target="_blank" rel="noreferrer"><OriginalIcon name="circle"/>Aboriginal Art | The Art Registry</a><Link to="/photo-editing"><OriginalIcon name="image"/>Graphic Design</Link><Link to="/website"><OriginalIcon name="globe"/>Web Design Services</Link><Link to="/apps-games"><OriginalIcon name="gamepad"/>UI UX</Link><Link to="/books"><OriginalIcon name="book"/>Book by Harish</Link><Link to="/book-formatter"><OriginalIcon name="book"/>Book Formatting &amp; Editing</Link></nav>
    {open && <nav className="mobile-menu" aria-label="Mobile navigation" onClick={() => setOpen(false)}><Link to="/">Home</Link><Link to="/portfolio">Portfolio | Projects</Link><Link to="/website">Web Design</Link><Link to="/ai-project">AI Project</Link><span className="menu-label">PRODUCTS &amp; SERVICES</span><a href="https://theartregistry.com.au/" target="_blank" rel="noreferrer">Aboriginal Art | The Art Registry ↗</a><Link to="/photo-editing">Graphic Design</Link><Link to="/apps-games">UI UX &amp; Games</Link><Link to="/books">Book by Harish</Link><Link to="/book-formatter">Book Formatting &amp; Editing</Link><Link to="/company-hcjartholdings">HCJ ART Holdings</Link><Link to="/go-redirect-hcj-art-contact">Enquiries</Link></nav>}
  </header>;
}
export function SiteFooter() {
  return <footer className="site-footer"><div className="acknowledgement">The HCJ ART acknowledges the Traditional Owners and Custodians of Country throughout Australia and recognises their continuing connection to land, waters and community. We pay our respects to their cultures and Elders, past and present.</div><div className="footer-columns">
    <div><Link to="/" aria-label="HCJ ART home"><img src={logo.url} width="140" height="65" alt="HCJ ART"/></Link><div className="social-links"><a href="https://instagram.com/arctifyy11" aria-label="Instagram"><Instagram size={18}/></a><a href="https://linkedin.com/company/hcj-art" aria-label="LinkedIn"><Linkedin size={18}/></a></div></div>
    <div><h3>SERVICES</h3><Link to="/website"><Globe aria-hidden="true"/>Web Design</Link><Link to="/photo-editing"><Palette aria-hidden="true"/>Graphics Design</Link><Link to="/book-formatter"><BookOpen aria-hidden="true"/>Book Formatting &amp; Design</Link><a href="https://hcjart.com/nutriva/"><Sprout aria-hidden="true"/>Agri Business</a></div>
    <div><h3>HELP &amp; INFORMATION</h3><Link to="/go-redirect-hcj-art-contact"><LifeBuoy aria-hidden="true"/>Support</Link><Link to="/go-redirect-hcj-art-contact"><Mail aria-hidden="true"/>Contact Us</Link><Link to="/books"><BookOpen aria-hidden="true"/>Book By Harish Chandra Jangid</Link></div>
    <div><h3>OUR COMPANY</h3><Link to="/company-hcjartholdings"><Building2 aria-hidden="true"/>Investors</Link><a href="https://theartregistry.com.au/"><Image aria-hidden="true"/>The Art Registry | Aboriginal Art</a></div>
  </div><div className="footer-bottom"><nav aria-label="Policies"><a href="https://artofleslie.com/customerservice-general-info-policies/privacy-policy/"><ShieldCheck aria-hidden="true"/>Privacy Policy</a><a href="https://artofleslie.com/customerservice-general-info-policies/terms-conditions/"><FileText aria-hidden="true"/>Terms &amp; Conditions</a><a href="https://artofleslie.com/customerservice-general-info-policies/cookie-policies/"><Cookie aria-hidden="true"/>Cookie Policies</a><a href="https://artofleslie.com/accessibility/"><Accessibility aria-hidden="true"/>Accessibility</a><a href="https://artofleslie.com/customerservice-general-info-policies/"><List aria-hidden="true"/>View All Policies</a></nav><span>© Copyright HCJ ART Services</span><span>SAN: 8005440001000310</span></div></footer>;
}
