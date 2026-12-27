import type { LatLng } from 'leaflet'
import type { markers } from './markers'

type Marker = (typeof markers)[number]

export const findNearestMarker = (center: Pick<LatLng, 'distanceTo'>, points: readonly Marker[]) => {
  let nearest: { marker: Marker; distance: number } | undefined
  for (const marker of points) {
    const distance = center.distanceTo(marker)
    if (!nearest || distance < nearest.distance) {
      nearest = { marker, distance }
    }
  }
  return nearest
}
