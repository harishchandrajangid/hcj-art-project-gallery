import { Link } from '@tanstack/react-router';
import { ArrowUpRight, BookOpen, Heart, PenLine, Globe } from 'lucide-react';
import { MarkdownBlock } from './content-page';

export function HarishBookPage({ content }: { content: string }) {
  const portrait = content.match(/!\[\]\(([^)]+)\)/)?.[1] ?? '';
  const about = content.split('### About the Book')[1]?.split('### About the Author')[0]?.trim() ?? '';
  const author = content.split('### About the Author')[1]?.split('![]')[0]?.trim().replace(/\n\s*\.\s*$/, '') ?? '';
  const markets = [...(content.split('### Buy on Amazon (Paperback & Kindle)')[1]?.split('### About the Book')[0] ?? '').matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)];
  return <main id="content" className="content-page harish-book-page">
    <header className="page-intro"><h1>Book by Harish</h1><p>A story of relationships, resilience and self-discovery.</p></header>
    <section className="harish-book-spotlight">
      <div className="harish-book-art original-content"><MarkdownBlock content={`![Harish Chandra Jangid](${portrait})`} title="Author portrait" priority /></div>
      <div className="harish-book-lead"><span className="book-kicker">BY HARISH CHANDRA JANGID</span><h2>From Love to Lessons:<br/>The Road Ahead</h2><p className="harish-book-subtitle">The tale of friendship that blew up and burned to ashes, with self-help, relationship and personal growth tips.</p><p>A must-read for anyone seeking love, learning from loss, and understanding the true value of self-worth.</p><a className="primary-button" href="https://www.amazon.com.au/dp/B0DH6292HT" target="_blank" rel="noreferrer">View on Amazon Australia <ArrowUpRight size={18} aria-hidden="true"/></a><a className="harish-book-market-link" href="#marketplaces">Choose another marketplace ↓</a><span className="harish-book-asin">Paperback &amp; Kindle · ASIN B0DH6292HT</span></div>
    </section>
    <section className="harish-book-about"><div><span className="book-kicker"><BookOpen size={20} aria-hidden="true"/> ABOUT THE BOOK</span><h2>Love, loss and the road to self-worth.</h2><div className="original-content"><MarkdownBlock content={about} title="About the book"/></div></div><aside className="harish-book-themes"><Heart size={32} aria-hidden="true"/><h3>At the heart of the story</h3><ul><li>Friendship and relationships</li><li>Finding strength in adversity</li><li>Personal growth and self-discovery</li></ul></aside></section>
    <section id="marketplaces" className="harish-book-marketplaces"><header><span className="book-kicker"><Globe size={20} aria-hidden="true"/> BUY ON AMAZON</span><h2>Find the book in your marketplace.</h2><p>Available on every Amazon marketplace. Check your local listing for formats, current pricing and availability.</p></header><div className="harish-book-market-grid">{markets.map((match) => <a key={match[1]} href={match[2]} target="_blank" rel="noreferrer"><span>{match[1]}</span><ArrowUpRight size={18} aria-hidden="true"/></a>)}</div></section>
    <section className="harish-book-author"><span className="book-kicker"><PenLine size={20} aria-hidden="true"/> ABOUT THE AUTHOR</span><h2>Harish Chandra Jangid</h2><div className="original-content"><MarkdownBlock content={author} title="About Harish"/></div></section>
    <section className="harish-book-service"><BookOpen size={36} aria-hidden="true"/><div><h2>Have a book of your own in mind?</h2><p>Explore book formatting, interior layout and publishing support.</p></div><Link className="primary-button" to="/book-formatter">Book Formatting &amp; Editing <ArrowUpRight size={18} aria-hidden="true"/></Link></section>
  </main>;
}