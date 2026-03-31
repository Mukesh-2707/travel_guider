import React, { useState } from 'react';

export default function MapView({ destination }) {
  const [mapSource, setMapSource] = useState('google');
  if (!destination) return null;

  const query = encodeURIComponent(`${destination} travel route`);
  const googleUrl = `https://www.google.com/maps?q=${query}&output=embed`;
  const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=77.5%2C12.8%2C78.3%2C13.5&layer=mapnik`; 

  return (
    <div style={{ border: '1px solid #d4dbf5', borderRadius: 14, overflow: 'hidden', background: '#f8faff', marginTop: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 10, background: '#edf3ff' }}>
        <span style={{ fontWeight: 600, color: '#2d448f' }}>Navigation map for {destination}</span>
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setMapSource('google')} style={{ borderRadius: 8, padding: '7px 12px', border: mapSource === 'google' ? '2px solid #2f50d1' : '1px solid #c5cfe7', background: '#fff', cursor: 'pointer' }}>Google</button>
          <button onClick={() => setMapSource('osm')} style={{ borderRadius: 8, padding: '7px 12px', border: mapSource === 'osm' ? '2px solid #2f50d1' : '1px solid #c5cfe7', background: '#fff', cursor: 'pointer' }}>OSM</button>
        </div>
      </div>

      <div style={{ height: 360 }}>
        <iframe
          title="Destination Map"
          width="100%"
          height="100%"
          frameBorder="0"
          style={{ border: 0 }}
          src={mapSource === 'google' ? googleUrl : osmUrl}
          allowFullScreen
          loading="lazy"
        />
      </div>

      <div style={{ padding: 10, borderTop: '1px solid #d6def6', color: '#3b4e95' }}>
        <p style={{ margin: 4 }}>Full map shows direct destination route and local area. Click your preferred map vendor above fine-grained route info.</p>
        <p style={{ margin: 4 }}>If a full external route is required, click the Google Maps button on booking above.</p>
      </div>
    </div>
  );
}

