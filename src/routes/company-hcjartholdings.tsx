import { createFileRoute } from '@tanstack/react-router';
import { ContentPage, pageHead } from '../components/content-page';
import content from '../content/company.md?raw';
export const Route = createFileRoute('/company-hcjartholdings')({
  head: () => pageHead('HCJ ART Holdings', 'Investor relations, business development and capital funding from HCJ ART Holdings.'),
  component: Page,
});
function Page() { return <ContentPage title='HCJ ART Holdings' content={content} className='company'/>; }
