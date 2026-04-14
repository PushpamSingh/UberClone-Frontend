import React, { useEffect, useState } from "react";
import { MapView } from "../components/MapView";

const Homepage = () => {
  const [location, setLocation] = useState({ lat: "", lng: "" });
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setLocation({ lat, lng });
      },
      (err) => {
        console.log(err);
        alert("location denied!");
      },
    );
  }, []);
  return (
    <div>
      <p>user Location</p>

      {location?.lat && location?.lng ? (
        <MapView lat={location.lat} lng={location.lng} />
      ) : (
        <p>Getting location...</p>
      )}
    </div>
  );
};

export default Homepage;
