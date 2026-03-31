import React, { useMemo, useState } from 'react';
import { useTravel } from '../context/TravelContext';
import MapView from '../components/MapView';

export default function Result() {
  const { result, setResult, requestData } = useTravel();
  const [activeMode, setActiveMode] = useState('Plan');

  const itinerary = useMemo(() => (result?.itinerary || []), [result]);

  if (!result) return null;

  const bookingOptions = [
    { type: 'Flight', price: 9500 * Math.max(1, requestData.days), action: 'flight' },
    { type: 'Train', price: 2600 * Math.max(1, requestData.days), action: 'train' },
    { type: 'Bus', price: 1299 * Math.max(1, requestData.days), action: 'bus' }
  ];

  const onBook = (option) => {
    const msg = `${option.type} booked from ${requestData.departure || 'your city'} to ${result.destination} for ₹${option.price.toLocaleString('en-IN')}.`;
    alert(msg);
    setResult({ ...result, booking: [`${option.type} ticket reserved`, `₹${option.price.toLocaleString('en-IN')} charged`], estimatedCostINR: option.price});
    window.open(`https://www.google.com/flights?hl=en#flt=${(requestData.departure||'DEL')}.${result.destination}.2024-12-01`, '_blank');
  };

  const mapsQuery = encodeURIComponent(`${result.destination} tourist route`);

  return (
    <section style={{ margin: '20px 0', display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 20, alignItems: 'start' }}>
      <div style={{ background: '#fff', borderRadius: 24, boxShadow: '0 16px 40px rgba(23, 30, 89, 0.14)', padding: 24 }}>
        <div style={{ marginBottom: 12, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ margin: 0, fontSize: 30, color: '#2231a9' }}>{result.destination} Trip Plan — {requestData.preferences.length > 0 ? requestData.preferences.join(', ') : 'All styles'}</h2>
          <p style={{ margin: 0, color: '#4f5fad' }}>Day {requestData.days}</p>
        </div>

        <div style={{ marginBottom: 12, display: 'flex', gap: 10 }}>
          {['Plan', 'Info', 'Survival', 'Budget'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveMode(tab)}
              style={{ padding: '8px 13px', borderRadius: 10, border: activeMode === tab ? '2px solid #4a64d8' : '1px solid #c2cdf2', background: activeMode === tab ? '#e9eeff' : '#fff', fontWeight: 600, cursor: 'pointer' }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div style={{ marginBottom: 16, background: '#eef2ff', borderRadius: 14, padding: '12px 16px' }}>
          <strong>Travel Tip:</strong> Use the map view to verify your route, and choose the cheapest booking option for each leg.
        </div>

        <div style={{ marginBottom: 16 }}>
          <h3 style={{ margin: 0 }}>Booking options (INR)</h3>
          {bookingOptions.map((option) => (
            <div key={option.type} style={{ marginTop: 8, border: '1px solid #dde2f7', display: 'grid', gridTemplateColumns: '1fr auto auto', borderRadius: 10, padding: 10, alignItems: 'center' }}>
              <div>
                <strong>{option.type}</strong> - Approx. ₹{option.price.toLocaleString('en-IN')} for {requestData.days} day(s)
              </div>
              <button
                onClick={() => onBook(option)}
                style={{ marginRight: 8, background: '#2f50d1', border: 'none', color: '#fff', padding: '8px 12px', borderRadius: 8, cursor: 'pointer' }}
              >
                Book
              </button>
              <button
                onClick={() => window.open(`https://www.google.com/maps/search/${mapsQuery}`, '_blank')}
                style={{ background: '#fff', border: '1px solid #2f50d1', color: '#2f50d1', padding: '8px 12px', borderRadius: 8, cursor: 'pointer' }}
              >
                Route in Google Maps
              </button>
            </div>
          ))}
        </div>

        <div style={{ marginBottom: 16 }}>
          <h3>Itinerary</h3>
          <ul>
            {itinerary.map((item, idx) => (
              <li key={idx} style={{ marginBottom: 8, cursor: 'pointer' }} onClick={() => alert(item)}>{item}</li>
            ))}
          </ul>
        </div>

        <div style={{ marginBottom: 16 }}>
          <h3>Trip Budget Estimation (INR)</h3>
          {result.budgetBreakdown ? (
            <div style={{ border: '1px solid #d7d8e5', borderRadius: 10, padding: 12, background: '#f9faff' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8 }}>
                <div>Transport:</div>
                <div>₹{result.budgetBreakdown.transport.toLocaleString('en-IN')}</div>
                <div>Accommodation:</div>
                <div>₹{result.budgetBreakdown.accommodation.toLocaleString('en-IN')}</div>
                <div>Food:</div>
                <div>₹{result.budgetBreakdown.food.toLocaleString('en-IN')}</div>
                <div>Activities:</div>
                <div>₹{result.budgetBreakdown.activities.toLocaleString('en-IN')}</div>
                <div>Miscellaneous:</div>
                <div>₹{result.budgetBreakdown.miscellaneous.toLocaleString('en-IN')}</div>
                <div style={{ fontWeight: 'bold', borderTop: '1px solid #ccc', paddingTop: 8 }}>Total Estimated Cost:</div>
                <div style={{ fontWeight: 'bold', borderTop: '1px solid #ccc', paddingTop: 8 }}>₹{result.budgetBreakdown.total.toLocaleString('en-IN')}</div>
              </div>
              <p style={{ marginTop: 12, fontSize: 14, color: '#555' }}>Estimates are based on {requestData.budget} budget level for {requestData.days} day(s). Actual costs may vary.</p>
            </div>
          ) : (
            <p>Budget estimation not available.</p>
          )}
        </div>

        {result.booking && <div style={{ background: '#f4f7ff', padding: 12, borderRadius: 10, border: '1px solid #d9e4ff' }}>
          <h4 style={{ margin: '0 0 6px' }}>Booking summary</h4>
          <p style={{ margin: '6px 0' }}>Estimated cost: ₹{(result.estimatedCostINR || 0).toLocaleString('en-IN')}</p>
          {result.booking.map((line, k) => <p key={k} style={{ margin: '4px 0' }}>{line}</p>)}
        </div>}
      </div>

      <div style={{ background: '#fff', borderRadius: 24, border: '1px solid #dde2f7', padding: 18, boxShadow: '0 13px 30px rgba(16, 26, 104, 0.08)' }}>
        <h3 style={{ marginTop: 0 }}>Map & Route</h3>
        <MapView destination={result.destination} />
      </div>
    </section>
  );
}

