import { useState } from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import countries from '../content/world-map.json';

export function WorldMap() {
  const [selected, setSelected] = useState('');
  return <section className="world-section" aria-labelledby="world-heading">
    <span className="eyebrow">CREATIVITY WITHOUT BORDERS</span>
    <h2 id="world-heading">Let’s connect. Wherever you are.</h2>
    <p>Explore the world. Drag to move, scroll or pinch to zoom, and select a country.</p>
    <div className="world-map" role="region" aria-label="Interactive world map">
      <TransformWrapper minScale={1} maxScale={6} wheel={{ step: 0.08 }} centerOnInit>
        {({ zoomIn, zoomOut, resetTransform }) => <>
          <div className="map-controls"><button type="button" aria-label="Zoom in" onClick={() => zoomIn()}>+</button><button type="button" aria-label="Zoom out" onClick={() => zoomOut()}>−</button><button type="button" onClick={() => resetTransform()}>Reset map</button></div>
          <TransformComponent wrapperStyle={{ width: '100%', height: '100%' }} contentStyle={{ width: '100%' }}>
            <svg viewBox="0 0 1000 500" aria-label="Countries of the world" className="world-svg">
              {countries.map(country => <path key={country.name} d={country.path ?? ''} className={selected === country.name ? 'country selected' : 'country'} role="button" tabIndex={0} aria-label={`Explore ${country.name}`} aria-pressed={selected === country.name} onClick={() => setSelected(country.name)} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelected(country.name); } }}><title>{country.name}</title></path>)}
            </svg>
          </TransformComponent>
        </>}
      </TransformWrapper>
    </div>
    <div className="map-status" aria-live="polite">{selected ? `${selected} — let’s talk about your next project.` : 'A world of possibilities. One conversation away.'}</div>
    <a className="text-button map-email" href="mailto:harish@hcjart.com">Start a conversation <span>↗</span></a>
    <small className="map-credit">Map data: Natural Earth. Country selection does not indicate an office location.</small>
  </section>;
}
