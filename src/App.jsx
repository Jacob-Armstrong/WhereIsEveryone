import { useState, useEffect, useCallback } from "react";

import Header from "./components/header/Header.jsx";
import Map from "./components/map/Map.jsx";
import FormArea from "./components/formarea/FormArea.jsx";

import "./App.css";

function App() {
  const [cities, setCities] = useState([]);

  // Fetch locations from the Netlify Function (backed by Neon)
  const getLocations = useCallback(async () => {
    try {
      const res = await fetch("/api/locations");
      const contentType = res.headers.get("content-type") || "";

      if (!res.ok || !contentType.includes("application/json")) {
        console.error("Error fetching locations:", await res.text());
        return;
      }

      const data = await res.json();

      // Normalize numeric fields (pg returns NUMERIC as strings)
      const normalized = data.map((r) => ({
        ...r,
        latitude: r.latitude !== null && r.latitude !== undefined ? Number(r.latitude) : r.latitude,
        longitude: r.longitude !== null && r.longitude !== undefined ? Number(r.longitude) : r.longitude,
      }));

      setCities(normalized);
    } catch (err) {
      console.error("Error fetching locations:", err);
    }
  }, []);

  // Fetch once on load
  useEffect(() => {
    getLocations();
  }, [getLocations]);

  return (
    <div className="main">
      <Header />
      <Map cities={cities} />
      <FormArea onAdded={getLocations} />
    </div>
  );
}

export default App;