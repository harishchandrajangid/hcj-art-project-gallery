import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '../components/content-page';
import { HarishBookPage } from '../components/harish-book-page';
import content from '../content/books.md?raw';
export const Route = createFileRoute('/books')({
  head: () => pageHead('Books by Harish', 'From Love to Lessons: The Road Ahead, by Harish Chandra Jangid.'),
  component: Page,
});
function Page() { return <HarishBookPage content={content}/>; }
