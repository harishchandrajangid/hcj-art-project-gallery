import type { ReactNode } from 'react';

export function PageBanner({ title, description, children }: { title: ReactNode; description: string; children?: ReactNode }) {
  return <header className="reference-page-banner"><h1>{title}</h1><div className="banner-bottom"><div><p>{description}</p>{children}</div><a href="#page-details" className="reference-explore">Explore more <span aria-hidden="true">↓</span></a></div></header>;
}