import { createFileRoute } from '@tanstack/react-router';
import { ContentPage, pageHead } from '../components/content-page';
import content from '../content/books.md?raw';
export const Route = createFileRoute('/books')({
  head: () => pageHead('Books by Harish', 'From Love to Lessons: The Road Ahead, by Harish Chandra Jangid.'),
  component: Page,
});
function Page() { return <ContentPage title='Books by Harish' content={content} className='books'/>; }
