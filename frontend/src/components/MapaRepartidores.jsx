import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { API } from '../services/api';

// ── Mock repartidores con coordenadas ──────
const mockRepartidores = [
  { id: 'REP-001', nombre: 'Juan Pérez',   iniciales: 'JP', lat: 4.6351, lng: -74.0703, vehiculo: 'Moto',      color: '#534AB7' },
  { id: 'REP-002', nombre: 'Carlos Mora',  iniciales: 'CM', lat: 4.6200, lng: -74.0850, vehiculo: 'Bicicleta', color: '#1D9E75' },
  { id: 'REP-003', nombre: 'Luis Parra',   iniciales: 'LP', lat: 4.6500, lng: -74.0600, vehiculo: 'Moto',      color: '#D85A30' },
];

function makeIcon(iniciales, color, size = 36) {
  return L.divIcon({
    className: '',
    html: `<div style="
      background:${color};color:#fff;border-radius:50%;
      width:${size}px;height:${size}px;line-height:${size}px;
      text-align:center;font-size:${Math.round(size*0.38)}px;
      font-weight:700;border:3px solid #fff;
      box-shadow:0 3px 10px rgba(0,0,0,0.35);cursor:pointer;
    ">${iniciales}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -(size / 2)],
  });
}

export default function MapaRepartidores({ height = '360px' }) {
  const [ubicaciones, setUbicaciones] = useState(mockRepartidores);

  // Actualizar posiciones cada 10 segundos (simulado)
  useEffect(() => {
    const tick = () => {
      setUbicaciones(prev =>
        prev.map(r => ({
          ...r,
          lat: r.lat + (Math.random() - 0.5) * 0.002,
          lng: r.lng + (Math.random() - 0.5) * 0.002,
        }))
      );
    };
    const interval = setInterval(tick, 10000);
    return () => clearInterval(interval);
  }, []);

  return (
    <MapContainer
      center={[4.6351, -74.0703]}
      zoom={12}
      style={{ height, width: '100%' }}
      className="rounded-b-xl"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="© OpenStreetMap"
        maxZoom={19}
      />
      {ubicaciones.map(rep => (
        <Marker key={rep.id} position={[rep.lat, rep.lng]} icon={makeIcon(rep.iniciales, rep.color)}>
          <Popup>
            <strong>{rep.nombre}</strong><br />
            {rep.vehiculo === 'Moto' ? '🛵' : '🚲'} {rep.vehiculo}<br />
            <small>Última ubicación reportada</small>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
