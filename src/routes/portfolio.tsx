import { createFileRoute } from '@tanstack/react-router';
import { ContentPage, pageHead } from '../components/content-page';
import content from '../content/portfolio.md?raw';
export const Route = createFileRoute('/portfolio')({
  head: () => pageHead('Portfolio | Projects', 'Explore HCJ ART website projects for businesses in Australia and India.'),
  component: Page,
});
function Page() { return <ContentPage title='Portfolio | Projects' content={content} className='portfolio'/>; }
