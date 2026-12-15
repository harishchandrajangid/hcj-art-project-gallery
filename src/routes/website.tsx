import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '../components/content-page';
import { WebsitePage } from '../components/website-page';
import content from '../content/website.md?raw';
export const Route = createFileRoute('/website')({
  head: () => pageHead('Web Design', 'Custom website design, hosting and digital solutions from HCJ ART.'),
  component: Page,
});
function Page() { return <WebsitePage content={content}/>; }
