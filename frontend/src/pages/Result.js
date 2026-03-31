import React from 'react';
import { useTravel } from '../context/TravelContext';
import ItineraryCard from '../components/ItineraryCard';
import MapView from '../components/MapView';

function pickTransportOptions(destination, days) {
  const options = [
    { type: 'Flight', price: 9500 * days, duration: '2-6 hrs' },
    { type: 'Train', price: 2600 * days, duration: '4-14 hrs' },
    { type: 'Bus', price: 1399 * days, duration: '6-16 hrs' }
  ];

  return options.map((o, idx) => ({ ...o, key: `${destination}-${idx}` }));
}

export default function Result() {
  const { result, requestData } = useTravel();

  if (!result) {
    return null;
  }

  const transportOptions = pickTransportOptions(result.destination, requestData.days || 1);
  const minCost = Math.min(...transportOptions.map((opt) => opt.price));
  const maxCost = Math.max(...transportOptions.map((opt) => opt.price));

  return (
    <section style={{ padding: 24 }}>
      <h2 style={{ marginBottom: 8 }}>Trip to {result.destination}</h2>
      <p>
        Departure: <strong>{requestData.departure || 'Not set'}</strong>, Travel by <strong>{requestData.transportMode || 'flight'}</strong>, Budget <strong>{requestData.budget || 'Standard'}</strong>
      </p>

      <div style={{ marginBottom: 16, border: '1px solid #dbe0f5', borderRadius: 12, padding: 14, background: '#f9faff' }}>
        <h3 style={{ marginTop: 0 }}>Recommended ticket options (₹ INR)</h3>
        {transportOptions.map((optimal) => (
          <div key={optimal.key} style={{ display: 'grid', gridTemplateColumns: '1fr auto', alignItems: 'center', padding: '6px 0', borderBottom: '1px dashed #e0e6f7' }}>
            <div>
              <strong>{optimal.type}</strong> — {optimal.duration}
            </div>
            <div>
              ₹{optimal.price.toLocaleString('en-IN')}
            </div>
            <button
              onClick={() => alert(`${optimal.type} booked for ₹${optimal.price.toLocaleString('en-IN')} from ${requestData.departure || 'your city'} to ${result.destination}`)}
              style={{ marginTop: 4, padding: '5px 10px', borderRadius: 7, border: '1px solid #3a56e4', background: '#eaf0ff', color: '#1f3f95', cursor: 'pointer' }}
            >
              Book {optimal.type}
            </button>
          </div>
        ))}
        <p style={{ margin: '12px 0 0', color: '#3755a6' }}>Estimated range: ₹{minCost.toLocaleString('en-IN')} - ₹{maxCost.toLocaleString('en-IN')} for {requestData.days} day(s).</p>
      </div>

      <ItineraryCard itinerary={result.itinerary} />
      <MapView destination={result.destination} />

      {result.booking && (
        <div style={{ marginTop: 20, border: '1px solid #d7d8e5', borderRadius: 9, padding: 12, background: '#fff' }}>
          <h3>Backend booking summary</h3>
          {result.booking.map((line, idx) => (
            <p key={idx} style={{ margin: '4px 0' }}>{line}</p>
          ))}
          <p><strong>Total estimated cost: ₹{(result.estimatedCostINR || 0).toLocaleString('en-IN')}</strong></p>
        </div>
      )}
    </section>
  );
}
