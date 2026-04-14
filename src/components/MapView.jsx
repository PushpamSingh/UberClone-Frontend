import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

export const MapView = ({ lat, lng }) => {
  const position = [Number(lat), Number(lng)];
console.log(position);

  return (
    <MapContainer
      center={position}
      zoom={15}
      style={{
        height: "100vh",
        width: "100%",
      }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={position}>
        <Popup>Your Location</Popup>
      </Marker>
    </MapContainer>
  );
};
