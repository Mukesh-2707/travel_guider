import React, { useState } from 'react';
import { useTravel } from '../context/TravelContext';
import { fetchItinerary } from '../services/api';

export default function SearchBox() {
  const { requestData, setRequestData, setResult } = useTravel();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const data = await fetchItinerary(requestData);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch itinerary');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 14, maxWidth: 760, margin: '0 auto', background: '#f9faff', borderRadius: 18, padding: 20, border: '1px solid #e2e6ff' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 12 }}>
        <label style={{ fontWeight: 700, color: '#4e5aad' }}>WHERE TO? (ADD MULTIPLE)</label>
        <input
          value={requestData.destination}
          onChange={(e) => setRequestData({ ...requestData, destination: e.target.value })}
          placeholder="e.g. Tokyo (Press Enter)"
          required
          style={{ padding: '13px 15px', borderRadius: 12, border: '1px solid #dce4ff' }}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <div>
          <label style={{ fontWeight: 700, color: '#4e5aad' }}>DEPART FROM?</label>
          <input
            value={requestData.departure || ''}
            onChange={(e) => setRequestData({ ...requestData, departure: e.target.value })}
            placeholder="e.g. London"
            style={{ width: '100%', padding: '13px 15px', borderRadius: 12, border: '1px solid #dce4ff', marginTop: 6 }}
          />
        </div>
        <div>
          <label style={{ fontWeight: 700, color: '#4e5aad' }}>DURATION?</label>
          <input
            type="number"
            min="1"
            value={requestData.days}
            onChange={(e) => setRequestData({ ...requestData, days: Number(e.target.value) || 1 })}
            placeholder="e.g. 5 Days"
            style={{ width: '100%', padding: '13px 15px', borderRadius: 12, border: '1px solid #dce4ff', marginTop: 6 }}
          />
        </div>
      </div>

      <div style={{ background: 'white', borderRadius: 12, border: '1px solid #dce4ff', padding: 12 }}>
        <strong style={{ color: '#4359b4' }}>☰ Advanced Settings</strong>

        <label style={{ display: 'block', marginTop: 12, color: '#4a5ea0', fontWeight: 700 }}>Special Requests (optional)</label>
        <input
          value={requestData.specialRequests || ''}
          onChange={(e) => setRequestData({ ...requestData, specialRequests: e.target.value })}
          placeholder="e.g. No spicy food..."
          style={{ width: '100%', marginTop: 6, borderRadius: 10, border: '1px solid #dce4ff', padding: '10px' }}
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
          <div>
            <label style={{ color: '#4a5ea0', fontWeight: 700 }}>Transport Mode</label>
            <select
              value={requestData.transportMode}
              onChange={(e) => setRequestData({ ...requestData, transportMode: e.target.value })}
              style={{ width: '100%', marginTop: 6, borderRadius: 10, border: '1px solid #dce4ff', padding: '10px' }}
            >
              <option>Public Transport</option>
              <option>Private Car</option>
              <option>Flight</option>
              <option>Train</option>
            </select>
          </div>

          <div>
            <label style={{ color: '#4a5ea0', fontWeight: 700 }}>Budget</label>
            <select
              value={requestData.budget}
              onChange={(e) => setRequestData({ ...requestData, budget: e.target.value })}
              style={{ width: '100%', marginTop: 6, borderRadius: 10, border: '1px solid #dce4ff', padding: '10px' }}
            >
              <option>Standard</option>
              <option>Economy</option>
              <option>Luxury</option>
              <option>Premium</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
          <div>
            <label style={{ color: '#4a5ea0', fontWeight: 700 }}>Pacing</label>
            <select
              value={requestData.pacing}
              onChange={(e) => setRequestData({ ...requestData, pacing: e.target.value })}
              style={{ width: '100%', marginTop: 6, borderRadius: 10, border: '1px solid #dce4ff', padding: '10px' }}
            >
              <option>Balanced</option>
              <option>Relaxed</option>
              <option>Active</option>
              <option>Fast</option>
            </select>
          </div>
          <div>
            <label style={{ color: '#4a5ea0', fontWeight: 700 }}>Layover (optional)</label>
            <input
              value={requestData.layover || ''}
              onChange={(e) => setRequestData({ ...requestData, layover: e.target.value })}
              placeholder="e.g. 10h stop in Dubai"
              style={{ width: '100%', marginTop: 6, borderRadius: 10, border: '1px solid #dce4ff', padding: '10px' }}
            />
          </div>
        </div>

        <label style={{ display: 'block', marginTop: 12, color: '#4a5ea0', fontWeight: 700 }}>Hotel Preference (optional)</label>
        <input
          value={requestData.hotelPreference || ''}
          onChange={(e) => setRequestData({ ...requestData, hotelPreference: e.target.value })}
          placeholder="e.g. Hilton Osaka"
          style={{ width: '100%', marginTop: 6, borderRadius: 10, border: '1px solid #dce4ff', padding: '10px' }}
        />

        <label style={{ display: 'block', marginTop: 12, color: '#4a5ea0', fontWeight: 700 }}>Travel Style</label>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 8 }}>
          {['Foodie', 'Instagrammable', 'Nature', 'Shopping', 'Low Budget', 'Couple', 'Luxury', 'History', 'Relaxing', 'Adventure', 'Cultural', 'Nightlife', 'Solo', 'Family Friendly', 'Romantic', 'Backpacking', 'Art & Design', 'Beach Lover', 'Road Trip', 'Hiking', 'Wildlife', 'Eco Travel', 'Wellness & Spa', 'Festival & Events', 'Photography', 'Urban Explorer', 'Snow & Ski', 'Cruise', 'Local Experiences'].map((style) => {
            const selected = requestData.travelStyle?.includes(style);
            return (
              <button
                key={style}
                type="button"
                onClick={() => {
                  const styles = requestData.travelStyle || [];
                  if (styles.includes(style)) {
                    setRequestData({ ...requestData, travelStyle: styles.filter((v) => v !== style) });
                  } else {
                    setRequestData({ ...requestData, travelStyle: [...styles, style] });
                  }
                }}
                style={{
                  border: '1px solid #bdc8ea',
                  borderRadius: 20,
                  background: selected ? '#4f62e0' : '#f7f9ff',
                  color: selected ? 'white' : '#6080b5',
                  padding: '7px 12px',
                  cursor: 'pointer'
                }}
              >
                {style}
              </button>
            );
          })}
        </div>
      </div>

      <button style={{ borderRadius: 14, padding: '14px 20px', background: '#101844', color: 'white', border: 'none', fontWeight: 700, fontSize: 16, cursor: 'pointer' }} type="submit" disabled={loading}>
        {loading ? 'Generating...' : 'Generate Trip'}
      </button>

      {error && <div style={{ color: '#d34848', fontWeight: 600 }}>{error}</div>}
    </form>
  );
}
