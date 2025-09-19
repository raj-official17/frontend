import React, { useState, useEffect } from 'react';
import ReactMapGL, { Marker, Popup } from 'react-map-gl';
import './App.css';

const API_URL = 'http://localhost:5000/api/alerts';
const MAPBOX_TOKEN = 'YOUR_MAPBOX_API_KEY'; // Replace with your Mapbox token

function App() {
  const [alerts, setAlerts] = useState([]);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [viewport, setViewport] = useState({
    latitude: 20.5937, // Centered on India
    longitude: 78.9629,
    zoom: 5,
  });

  const fetchAlerts = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setAlerts(data);
    } catch (error) {
      console.error('Error fetching alerts:', error);
    }
  };

  useEffect(() => {
    fetchAlerts();
    const interval = setInterval(fetchAlerts, 10000); // Fetch data every 10 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard-container">
      <div className="map-container">
        <ReactMapGL
          {...viewport}
          width="100%"
          height="100%"
          mapStyle="mapbox://styles/mapbox/streets-v11"
          onViewportChange={setViewport}
          mapboxApiAccessToken={MAPBOX_TOKEN}
        >
          {alerts.map((alert, index) => (
            <Marker
              key={index}
              latitude={alert.lat}
              longitude={alert.lon}
            >
              <div
                className="marker-icon"
                onClick={() => setSelectedAlert(alert)}
              />
            </Marker>
          ))}

          {selectedAlert && (
            <Popup
              latitude={selectedAlert.lat}
              longitude={selectedAlert.lon}
              closeButton={true}
              closeOnClick={false}
              onClose={() => setSelectedAlert(null)}
              anchor="top"
            >
              <div>
                <h4>Broken Conductor Alert</h4>
                <p>Device ID: {selectedAlert.device_id}</p>
                <p>Location: {selectedAlert.lat}, {selectedAlert.lon}</p>
                <p>Time: {new Date(selectedAlert.timestamp).toLocaleString()}</p>
              </div>
            </Popup>
          )}
        </ReactMapGL>
      </div>

      <div className="alert-list-container">
        <h3>Recent Alerts</h3>
        <ul className="alert-list">
          {alerts.map((alert, index) => (
            <li key={index}>
              <strong>Device {alert.device_id}</strong> - 
              <span> {new Date(alert.timestamp).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;