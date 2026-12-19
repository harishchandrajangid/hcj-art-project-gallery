import { useEffect } from 'react';
import { canTrack, onConsentChange } from '../lib/consent';

export function GoogleTagManager() {
  useEffect(() => {
    let active = true;
    const sync = async () => {
      // A container may contain both analytics and advertising tags.
      const permitted = (await canTrack('analytics')) && (await canTrack('advertising'));
      if (!active) return;
      const globals = window as unknown as { dataLayer: unknown[]; gtag?: (...args: unknown[]) => void; 'gtm-disable-GTM-W3LRTZD7'?: boolean };
      globals['gtm-disable-GTM-W3LRTZD7'] = !permitted;
      if (!permitted || document.getElementById('hcj-google-tag-manager')) return;
      globals.dataLayer = globals.dataLayer || [];
      globals.gtag = function () { globals.dataLayer.push(arguments); };
      globals.gtag('set', 'developer_id.dZjgwMW', true);
      globals.gtag('js', new Date());
      globals.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      const script = document.createElement('script');
      script.id = 'hcj-google-tag-manager';
      script.async = true;
      script.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-W3LRTZD7';
      document.head.appendChild(script);
    };
    void sync();
    const unsubscribe = onConsentChange(() => { void sync(); });
    return () => { active = false; unsubscribe(); };
  }, []);
  return null;
}