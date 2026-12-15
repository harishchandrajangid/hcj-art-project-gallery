import ReactMarkdown from 'react-markdown';
import { Link } from '@tanstack/react-router';
import { useRef } from 'react';
import { PageBanner } from './page-banner';

export function pageHead(title: string, description: string) {
  return { meta: [{ title: `${title} - HCJ ART Services` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} - HCJ ART Services` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}

function MarkdownBlock({ content, title, priority = false }: { content: string; title: string; priority?: boolean }) {
  const prioritySource = priority ? content.match(/!\[[^\]]*\]\(([^)]+)\)/)?.[1] : undefined;
  const dialog = useRef<HTMLDialogElement>(null);
  const selectedImage = useRef<HTMLImageElement>(null);
  // Consecutive images share a gallery, while the original Markdown remains untouched.
  const grouped = content.replace(/(!\[[^\]]*\]\([^)]+\))\n\s*\n(?=!\[)/g, '$1\n');
  return <><ReactMarkdown components={{
    img: ({src,alt}) => <button className="image-preview" type="button" aria-label={`Enlarge ${alt || title + ' image'}`} onClick={(event) => { event.preventDefault(); event.stopPropagation(); if (selectedImage.current && src) { selectedImage.current.src = src; selectedImage.current.alt = alt || title; dialog.current?.showModal(); } }}><img src={src} alt={alt || title} loading={src === prioritySource ? "eager" : "lazy"} fetchPriority={src === prioritySource ? "high" : "auto"} width="1200" height="800"/><span>View image ↗</span></button>,
    p: ({ children }) => <div className="markdown-paragraph">{children}</div>,
    a: ({href,children}) => {
      if(href?.startsWith('https://hcjart.com/')) {
        const path = new URL(href).pathname.replace(/\/$/, '') || '/';
        if(path === '/') return <Link to="/">{children}</Link>;
        if(path === '/books') return <Link to="/books">{children}</Link>;
        if(path === '/book-formatter') return <Link to="/book-formatter">{children}</Link>;
        if(path === '/go-redirect-hcj-art-contact') return <Link to="/go-redirect-hcj-art-contact">{children}</Link>;
      }
      return <a href={href} target="_blank" rel="noreferrer">{children}</a>;
    }
  }}>{grouped}</ReactMarkdown><dialog ref={dialog} className="image-dialog" aria-label="Image preview" onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}><button type="button" aria-label="Close image preview" className="dialog-close" onClick={() => dialog.current?.close()}>✕</button><img ref={selectedImage} alt="" width="1200" height="800"/></dialog></>;
}

export function ContentPage({ title, content, className = '' }: { title: string; content: string; className?: string }) {
  const bookCards = className === 'book-formatter';
  const sections = bookCards
    ? content.split(/(?<=\[View Book\]\([^\n]+\))\s*\n/).filter((section) => section.trim())
    : content.split(className === 'books' ? /(?=^### )/m : /(?=^## )/m).filter((section) => section.trim());
  return <main id="content" className={`content-page ${className}`}><PageBanner title={<>{title}:<br/>Creativity Meets<br/>Innovation</>} description={`Explore HCJ ART’s ${title.toLowerCase()} and creative solutions.`}/><article id="page-details" className="original-content section-grid">{sections.map((section, index) => <section className={`content-panel ${index === 0 ? 'lead-panel' : ''} ${section.length > 1600 ? 'wide-panel' : ''}`} key={index}><MarkdownBlock content={section} title={title} priority={index === 0}/></section>)}</article><section className="page-cta"><h2>Let’s create<br/><span>something remarkable.</span></h2><Link className="primary-button" to="/go-redirect-hcj-art-contact">Get in touch <span>→</span></Link></section></main>;
}
