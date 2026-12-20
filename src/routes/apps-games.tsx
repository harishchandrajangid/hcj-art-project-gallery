import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '../components/content-page';
import { UiUxPage } from '../components/ui-ux-page';
export const Route = createFileRoute('/apps-games')({
  head: () => pageHead('UI & UX | Apps & Games', 'Explore the Candy Blast 3 interface, game screens and visual design from HCJ ART in a large-image showcase.'),
  component: Page,
});
function Page() { return <UiUxPage/>; }
