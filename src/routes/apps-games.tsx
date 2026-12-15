import { createFileRoute } from '@tanstack/react-router';
import { ContentPage, pageHead } from '../components/content-page';
import content from '../content/apps-games.md?raw';
export const Route = createFileRoute('/apps-games')({
  head: () => pageHead('Apps & Games', 'Explore Candy Blast 3, Android games and UI UX work from HCJ ART.'),
  component: Page,
});
function Page() { return <ContentPage title='Apps & Games' content={content} className='apps-games'/>; }
