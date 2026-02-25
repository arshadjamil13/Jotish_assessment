import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useEmployees } from "../context/employeeContext";

function EmployeeMap() {
  const { employees } = useEmployees();

  const [cityCoords, setCityCoords] = useState({}); 

 
  const uniqueCities = [...new Set(employees.map(emp => emp[2]))];
  console.log(uniqueCities)

  useEffect(() => {
    const fetchCoordinates = async () => {
      const newCoords = {};

      for (const city of uniqueCities) {
       
        if (cityCoords[city]) continue;

        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&q=${city}`
          );
          const data = await res.json();

          if (data.length > 0) {
            newCoords[city] = {
              lat: parseFloat(data[0].lat),
              lng: parseFloat(data[0].lon),
            };
          }
        } catch (err) {
          console.error("Geocoding error:", err);
        }
      }

    
      if (Object.keys(newCoords).length > 0) {
        setCityCoords(prev => ({ ...prev, ...newCoords }));
      }
    };

    if (uniqueCities.length) {
      fetchCoordinates();
    }
  }, [employees]); 

  return (
   <>
  <h2 className="text-2xl font-semibold text-gray-800 mb-4 text-center tracking-wide">
    Employees Cities on Map
  </h2>

  <div className="w-full h-[600px] rounded-3xl overflow-hidden 
                  shadow-2xl border border-gray-200 
                  ring-1 ring-gray-100">
    <MapContainer
      center={[20, 0]}
      zoom={2}
      scrollWheelZoom
      className="w-full h-full"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {Object.entries(cityCoords).map(([city, coords], index) => (
        <Marker key={index} position={[coords.lat, coords.lng]}>
          <Popup>
            <div className="text-sm font-semibold text-gray-700">
              {city}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  </div>
</>
  );
}

export default EmployeeMap;