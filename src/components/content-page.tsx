import ReactMarkdown from 'react-markdown';
import { Link } from '@tanstack/react-router';

export function pageHead(title: string, description: string) {
  return { meta: [{ title: `${title} - HCJ ART Services` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} - HCJ ART Services` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
export function ContentPage({ title, content, className = '' }: { title: string; content: string; className?: string }) {
  return <main id="content" className={`content-page ${className}`}><div className="page-label"><Link to="/">Home</Link><span>/</span><span>{title}</span></div><article className="original-content"><ReactMarkdown components={{
    img: ({src,alt}) => <img src={src} alt={alt || title} loading="lazy" width="1200" height="800" />,
    a: ({href,children}) => {
      if(href?.startsWith('https://hcjart.com/')) {
        const path = new URL(href).pathname.replace(/\/$/, '') || '/';
        if(path === '/books') return <Link to="/books">{children}</Link>;
        if(path === '/book-formatter') return <Link to="/book-formatter">{children}</Link>;
        if(path === '/go-redirect-hcj-art-contact') return <Link to="/go-redirect-hcj-art-contact">{children}</Link>;
      }
      return <a href={href} target="_blank" rel="noreferrer">{children}</a>;
    }
  }}>{content}</ReactMarkdown></article></main>;
}
