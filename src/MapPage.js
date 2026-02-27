import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix default icon issue with leaflet + webpack
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const cities = [
  { name: 'New York', position: [40.7128, -74.006] },
  { name: 'Los Angeles', position: [34.0522, -118.2437] },
  { name: 'Chicago', position: [41.8781, -87.6298] },
  { name: 'San Francisco', position: [37.7749, -122.4194] },
  { name: 'Miami', position: [25.7617, -80.1918] },
  { name: 'Dallas', position: [32.7767, -96.797] },
  { name: 'Houston', position: [29.7604, -95.3698] },
  { name: 'Phoenix', position: [33.4484, -112.074] },
  { name: 'Philadelphia', position: [39.9526, -75.1652] },
  { name: 'Seattle', position: [47.6062, -122.3321] },
];

const MapPage = () => {
  return (
    <div style={{ height: '100vh', padding: '20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: 20 }}>Employee Cities Map</h2>

      <MapContainer
        center={[39.8283, -98.5795]}
        zoom={4}
        style={{ height: '80%', width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {cities.map((city, idx) => (
          <Marker key={idx} position={city.position}>
            <Popup>{city.name}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapPage;