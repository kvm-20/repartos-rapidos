import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Coordenadas mock por repartidor
const UBICACIONES = {
  'REP-001': { lat: 4.6351, lng: -74.0703, iniciales: 'JP', nombre: 'Juan Pérez',  vehiculo: 'Moto' },
  'REP-002': { lat: 4.6200, lng: -74.0850, iniciales: 'CM', nombre: 'Carlos Mora', vehiculo: 'Bicicleta' },
  'REP-003': { lat: 4.6500, lng: -74.0600, iniciales: 'LP', nombre: 'Luis Parra',  vehiculo: 'Moto' },
};

function makeIcon(iniciales) {
  return L.divIcon({
    className: '',
    html: `<div style="
      background:#534AB7;color:#fff;border-radius:50%;
      width:40px;height:40px;line-height:40px;
      text-align:center;font-size:14px;font-weight:700;
      border:3px solid #fff;box-shadow:0 3px 14px rgba(83,74,183,0.4);
    ">${iniciales}</div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -22],
  });
}

export default function MapaRastreo({ repartidorId }) {
  const ubi = UBICACIONES[repartidorId];

  if (!ubi) {
    return (
      <div className="flex items-center justify-center h-full bg-slate-100 rounded-2xl text-slate-400 text-sm text-center p-6">
        📦 Paquete aún no asignado a un repartidor
      </div>
    );
  }

  return (
    <MapContainer
      center={[ubi.lat, ubi.lng]}
      zoom={14}
      style={{ height: '100%', width: '100%' }}
      className="rounded-2xl"
      zoomControl={false}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap"
        maxZoom={19}
      />
      <Marker position={[ubi.lat, ubi.lng]} icon={makeIcon(ubi.iniciales)}>
        <Popup>
          <strong>{ubi.nombre}</strong><br />
          {ubi.vehiculo === 'Moto' ? '🛵' : '🚲'} {ubi.vehiculo}<br />
          <small>Última ubicación reportada</small>
        </Popup>
      </Marker>
    </MapContainer>
  );
}
