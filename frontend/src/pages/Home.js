import React from 'react';
import SearchBox from '../components/SearchBox';

export default function Home() {
  return (
    <section style={{ padding: 24 }}>
      <h1>AI Travel Planner</h1>
      <p>Enter your destination and preferences to generate an itinerary.</p>
      <SearchBox />
    </section>
  );
}
