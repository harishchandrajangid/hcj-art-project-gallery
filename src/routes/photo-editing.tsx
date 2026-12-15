import { createFileRoute } from '@tanstack/react-router';
import { ContentPage, pageHead } from '../components/content-page';
import content from '../content/graphics.md?raw';
export const Route = createFileRoute('/photo-editing')({
  head: () => pageHead('Graphic Design', 'Professional photo editing and graphic design by HCJ ART.'),
  component: Page,
});
function Page() { return <ContentPage title='Graphic Design' content={content} className='graphics'/>; }
