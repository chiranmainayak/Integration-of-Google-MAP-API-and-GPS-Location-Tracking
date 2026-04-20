 Map.js
import React, { useEffect, useRef } from "react";

function Map() {
  const mapRef = useRef(null);// Creates a reference to the <div> where map will be displayed

  useEffect(() => {        // Runs once after component loads (because of [] dependency)

    // Get GPS Location
    navigator.geolocation.getCurrentPosition((position) => {
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      // Create Map
      const map = new window.google.maps.Map(mapRef.current, { // Creates map inside mapRef div

        center: { lat, lng },// Centers map at user's location
        zoom: 12, // medium zoom level
      });

      // Add Marker -creates a marker (pin 📍) on the map
      new window.google.maps.Marker({
        position: { lat, lng },
        map,
      });
    });
  }, []);

  return (
    <div>
      <h2>My Location</h2>
      <div ref={mapRef} style={{ height: "400px", width: "100%" }} />
    </div>
  );
}

export default Map;
