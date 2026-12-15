import { createFileRoute } from '@tanstack/react-router';
import { ContentPage, pageHead } from '../components/content-page';
import content from '../content/ai-project.md?raw';
export const Route = createFileRoute('/ai-project')({
  head: () => pageHead('AI Project', 'Discover HCJ ART’s upcoming AI-powered conversational app for iOS.'),
  component: Page,
});
function Page() { return <ContentPage title='AI Project' content={content} className='ai-project'/>; }
