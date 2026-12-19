import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '../components/content-page';
import { BookFormattingPage } from '../components/book-formatting-page';
import content from '../content/book-formatter.md?raw';
export const Route = createFileRoute('/book-formatter')({
  head: () => pageHead('Book Formatting & Editing', 'Professional book design, formatting and Amazon KDP publishing services.'),
  component: Page,
});
function Page() { return <BookFormattingPage content={content}/>; }
