import type { Map as LeafletMap } from 'leaflet'
import { useRef } from 'react'
import { MapContainer, TileLayer } from 'react-leaflet'
import { InfoButton } from './InfoButton'
import 'leaflet/dist/leaflet.css'
import 'react-leaflet-cluster/dist/assets/MarkerCluster.css'
import 'react-leaflet-cluster/dist/assets/MarkerCluster.Default.css'
import './App.css'
import { AshCollectionMarkers } from './AshCollectionMarkers'
import { customIcon } from './icon'
import { markers } from './markers'
import { findNearestMarker } from './nearest'

function App() {
  const mapRef = useRef<LeafletMap>(null)

  const showNearest = () => {
    const map = mapRef.current
    if (!map) return
    const nearest = findNearestMarker(map.getCenter(), markers)
    if (!nearest) return

    const { marker, distance } = nearest
    const label = document.createElement('span')
    label.textContent = `${marker.name}（検索地点から直線で約${Math.round(distance)} m）`
    map.setView(marker, map.getMaxZoom(), { animate: false })
    map.openPopup(label, marker, { offset: customIcon.options.popupAnchor })
  }

  return (
    <div className="App">
      <MapContainer ref={mapRef} center={[31.5967656, 130.5552324]} zoom={13} className="map-root">
        <TileLayer
          attribution='<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noreferrer noopener">地理院タイル</a> '
          url="https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png"
        />
        <AshCollectionMarkers />
      </MapContainer>
      <button type="button" className="nearest-button" onClick={showNearest}>
        地図の中心から最寄りの置場を探す
      </button>
      <InfoButton />
    </div>
  )
}

export default App
