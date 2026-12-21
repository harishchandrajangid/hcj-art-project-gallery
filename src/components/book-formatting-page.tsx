import { Link } from '@tanstack/react-router';
import { BookOpen, FileText, Heart, Sparkles } from 'lucide-react';
import { MarkdownBlock } from './content-page';

const books = [
  { title: 'All you Needle to Record', type: 'Treatment planner', price: 'A$20.90', images: [30, 29], description: 'A Cosmetic Injectable Logbook & Treatment Planner. Take control of your cosmetic journey and always know what’s in your face.', url: 'https://www.amazon.com.au/All-you-NEEDLE-Record-Treatment/dp/B0FL19M413/', group: 'cosmetic' },
  { title: 'All you Needle to Know', type: 'Cosmetic injectables guide', price: 'A$31.90', images: [31, 27, 28, 26], description: 'Curious about what cosmetic injectables really are and how they work? This clear, honest guide—written by a trusted aesthetic nurse with 30+ years’ experience—helps clients and new injectors make safe, natural, and informed choices.', url: 'https://www.amazon.com.au/All-You-Needle-Know-Injectables/dp/0646715100', group: 'cosmetic' },
  { title: 'The day sound money was found', type: 'Children’s illustrated book', price: 'A$15.39', images: [32, 34, 33, 35, 36], description: 'A heartwarming, thought-provoking tale that introduces children to the basics of inflation, fiat currency, and Bitcoin through the eyes of a curious boy and his trusty dog. A story about honesty, value, and hope for a fairer future.', url: 'https://amzn.asia/d/03XC7uFZ', group: 'children' },
  { title: 'No good cookers', type: 'Fiction', price: 'A$15.40', images: [37, 38, 39, 40], description: 'At that moment, Jelly stepped out from the kitchen, her apron dusted with flour, her smile wide. She saw her parents at the table, witnessed the joy on their faces, and for a moment, the years of burnt toast, missed birthdays, and lonely late nights melted away.', url: 'https://amzn.asia/d/0c7dzP4z', group: 'fiction' },
  { title: 'Secure Your Heart: Navigating Attachment Styles in Modern Dating', type: 'Relationships & personal growth', price: 'A$21.99', images: [41], description: 'Explore attachment styles, modern dating and emotional security. A guide to recognising unhealthy patterns, rebuilding confidence and protecting what matters most: your heart.', url: 'https://amzn.asia/d/0e7uXRuL', group: 'relationships' },
];
const groups = [
  { id: 'cosmetic', title: 'Cosmetic guides & planners', description: 'Practical guides and thoughtfully organised treatment planners.', Icon: FileText },
  { id: 'children', title: 'Children’s books & illustration', description: 'Stories where illustrations and page layout work together.', Icon: Sparkles },
  { id: 'fiction', title: 'Fiction & storytelling', description: 'Clear, comfortable layouts that let the story lead.', Icon: BookOpen },
  { id: 'relationships', title: 'Relationships & personal growth', description: 'Books exploring connection, self-worth and modern dating.', Icon: Heart },
];

export function BookFormattingPage({ content }: { content: string }) {
  const images = [...content.matchAll(/!\[[^\]]*\]\(([^)]+)\)/g)].map(match => match[1]);
  const imageFor = (number: number) => images.find(url => url?.includes(`/hcj-image-${number}.`));
  const intro = content.split('\n\n')[1] ?? '';
  return <main id="content" className="content-page book-formatting-page">
    <header className="page-intro"><h1>Book Formatting &amp; Editing</h1><p>From manuscript to a polished, publish-ready book.</p></header>
    <section className="book-service-intro"><div><span className="book-kicker">BOOK DESIGN &amp; PUBLISHING</span><h2>Every page, thoughtfully prepared.</h2><p>{intro}</p><Link className="primary-button" to="/go-redirect-hcj-art-contact">Discuss your book ↗</Link></div><img src={imageFor(25)} alt="Book formatting and Amazon KDP publishing" width="1200" height="800" fetchPriority="high" /></section>
    <nav className="book-category-nav" aria-label="Book categories">{groups.map(group => <a key={group.id} href={`#${group.id}`}>{group.title}</a>)}</nav>
    {groups.map(({ id, title, description, Icon }) => <section id={id} key={id} className="book-category"><header><Icon aria-hidden="true" size={30}/><div><h2>{title}</h2><p>{description}</p></div></header><div className="book-catalog-grid">{books.filter(book => book.group === id).map(book => <article className="book-catalog-card" key={book.title}><div className="book-details"><span className="book-kicker">{book.type}</span><h3>{book.title}</h3><p>{book.description}</p><div className="book-purchase"><strong>{book.price}</strong><a className="primary-button" href={book.url} target="_blank" rel="noreferrer">View book on Amazon ↗</a></div></div><div className="book-work-gallery original-content" aria-label={`${book.title} images`}><h4>Book images &amp; work samples</h4><p>Select any image to see it in detail.</p>{book.images.map((number, index) => <div className="book-work-image" key={number}><MarkdownBlock content={`![${book.title} — ${index === 0 ? "book cover" : "work sample " + index}](${imageFor(number)})`} title={book.title}/></div>)}</div></article>)}</div></section>)}
    <p className="book-price-note">Prices shown are from the original listings. Check Amazon for current pricing and availability.</p>
    <section className="book-author-callout"><span className="book-kicker">BOOK BY HARISH</span><h2>From Love to Lessons: The Road Ahead</h2><p>A must-read for anyone seeking love, learning from loss, and understanding the true value of self-worth.</p><Link className="primary-button" to="/books">Explore the book ↗</Link></section>
    <section className="page-cta"><h2>Have a manuscript in mind?</h2><p>Let’s talk about your book’s layout, illustrations and publishing requirements.</p><Link className="primary-button" to="/go-redirect-hcj-art-contact">Get in touch ↗</Link></section>
  </main>;
}