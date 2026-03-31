import React from 'react';

const navItems = ['Plan Trip', 'Destinations', 'About', 'Contact'];

export default function Navbar() {
  return (
    <header style={{ background: 'white', padding: '14px 26px', boxShadow: '0 5px 20px rgba(24, 58, 120, 0.12)', position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: 1140, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 10, background: '#5667ff', display: 'grid', placeItems: 'center', color: 'white', fontWeight: 700 }}>
            ✈
          </div>
          <strong style={{ fontSize: 20, color: '#2e3fbd' }}>AriaTrip AI</strong>
        </div>
        <nav style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          {navItems.map((item) => (
            <a key={item} href="#" style={{ fontWeight: 700, color: '#4f5dfc', textDecoration: 'none' }}>
              {item}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
