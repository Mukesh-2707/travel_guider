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
    <form onSubmit={onSubmit} style={{ display: 'grid', gap: 12, maxWidth: 520, margin: '0 auto' }}>
      <input
        value={requestData.departure}
        onChange={(e) => setRequestData({ ...requestData, departure: e.target.value })}
        placeholder="Departure City (e.g. Mumbai)"
        required
      />
      <input
        value={requestData.destination}
        onChange={(e) => setRequestData({ ...requestData, destination: e.target.value })}
        placeholder="Destination (e.g. Goa)"
        required
      />
      <input
        type="number"
        min="1"
        value={requestData.days}
        onChange={(e) => setRequestData({ ...requestData, days: Number(e.target.value) || 1 })}
      />
      <select
        value={requestData.transportMode}
        onChange={(e) => setRequestData({ ...requestData, transportMode: e.target.value })}
      >
        <option value="flight">Flight</option>
        <option value="train">Train</option>
        <option value="bus">Bus</option>
      </select>
      <select
        value={requestData.budget}
        onChange={(e) => setRequestData({ ...requestData, budget: e.target.value })}
      >
        <option value="Standard">Standard</option>
        <option value="Premium">Premium</option>
        <option value="Budget">Budget</option>
      </select>
      <select
        multiple
        value={requestData.preferences}
        onChange={(e) => {
          const values = Array.from(e.target.selectedOptions, (opt) => opt.value);
          setRequestData({ ...requestData, preferences: values });
        }}
      >
        <option value="culture">Culture</option>
        <option value="food">Food</option>
        <option value="adventure">Adventure</option>
      </select>
      <input
        value={requestData.specialRequests}
        onChange={(e) => setRequestData({ ...requestData, specialRequests: e.target.value })}
        placeholder="Special requests (e.g. window seat, vegetarian)"
      />
      <button type="submit" disabled={loading}>{loading ? 'Planning...' : 'Plan Trip & Estimate'}</button>
      {error && <div style={{ color: 'red' }}>{error}</div>}
    </form>
  );
}
