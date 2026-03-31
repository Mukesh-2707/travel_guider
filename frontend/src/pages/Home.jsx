import React from 'react';
import SearchBox from '../components/SearchBox.jsx';
import { useTravel } from '../context/TravelContext';

export default function Home() {
  const { resumeTrip } = useTravel();

  return (
    <section style={{ background: 'white', borderRadius: 24, boxShadow: '0 15px 40px rgba(33, 34, 90, 0.12)', padding: 30, margin: '20px 0' }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ margin: 0, fontSize: 38, color: '#3a40c2' }}>AriaTrip AI: Elegant travel, composed by precise algorithms</h1>
        <p style={{ margin: '12px 0 24px', color: '#5f6296', fontSize: 18 }}>Say goodbye to rigid templates, welcome your Aria journey.</p>
      </div>



      <SearchBox />
    </section>
  );
}
