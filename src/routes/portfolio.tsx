import { createFileRoute } from '@tanstack/react-router';
import { pageHead } from '../components/content-page';
import { PortfolioPage } from '../components/portfolio-page';
export const Route = createFileRoute('/portfolio')({
  head: () => pageHead('Portfolio | Projects', 'Explore HCJ ART website projects for businesses in Australia and India.'),
  component: Page,
});
function Page() { return <PortfolioPage/>; }
