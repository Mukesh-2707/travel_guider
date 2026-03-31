import React from 'react';

export default function ItineraryCard({ itinerary }) {
  if (!itinerary || itinerary.length === 0) {
    return <p>No itinerary planned yet.</p>;
  }

  return (
    <div style={{ marginTop: 20, padding: 16, border: '1px solid #ddd', borderRadius: 8 }}>
      <h3>Suggested itinerary</h3>
      <ul>
        {itinerary.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
