const API_BASE = import.meta.env.VITE_API_URL || '/api';

export async function fetchItinerary({ destination, days, preferences }) {
  const response = await fetch(`${API_BASE}/travel/plan`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ destination, days: Number(days), preferences })
  });
  if (!response.ok) {
    throw new Error(`API error ${response.status}`);
  }
  return response.json();
}
