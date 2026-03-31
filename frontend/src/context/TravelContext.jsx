import { createContext, useContext, useState } from 'react';

const TravelContext = createContext();

export function TravelProvider({ children }) {
  const [requestData, setRequestData] = useState({
    destination: '',
    departure: '',
    days: 1,
    preferences: [],
    specialRequests: '',
    transportMode: 'Public Transport',
    budget: 'Standard',
    pacing: 'Balanced',
    layover: '',
    hotelPreference: '',
    travelStyle: []
  });
  const [result, setResult] = useState(null);

  const resumeTrip = () => {
    const resumeRequest = {
      destination: 'tirupati',
      departure: 'chennai',
      days: 1,
      preferences: ['culture'],
      specialRequests: 'No spicy food',
      transportMode: 'Public Transport',
      budget: 'Standard',
      pacing: 'Balanced',
      layover: '10h stop in Dubai',
      hotelPreference: 'Hilton Osaka',
      travelStyle: ['Cultural', 'Wellness & Spa']
    };
    setRequestData(resumeRequest);
    setResult({
      destination: 'tirupati',
      itinerary: [
        'Day 1: Visit Tirumala Venkateswara Temple',
        'Day 1: Hotel Bhimas Deluxe for lunch',
        'Day 1: Explore local market and sunset viewpoint'
      ]
    });
  };
  return (
    <TravelContext.Provider value={{ requestData, setRequestData, result, setResult, resumeTrip }}>
      {children}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  return useContext(TravelContext);
}
