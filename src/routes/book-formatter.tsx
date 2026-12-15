import { createFileRoute } from '@tanstack/react-router';
import { ContentPage, pageHead } from '../components/content-page';
import content from '../content/book-formatter.md?raw';
export const Route = createFileRoute('/book-formatter')({
  head: () => pageHead('Book Formatting & Editing', 'Professional book design, formatting and Amazon KDP publishing services.'),
  component: Page,
});
function Page() { return <ContentPage title='Book Formatting & Editing' content={content} className='book-formatter'/>; }
