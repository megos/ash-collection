import assert from 'node:assert/strict'
import test from 'node:test'
import { findNearestMarker } from '../src/nearest.ts'

const center = { distanceTo: point => Math.hypot(point.lat, point.lng) }

test('returns the nearest marker and its distance without reordering the list', () => {
  const nearest = { name: 'A', lat: 3, lng: 4 }
  const markers = Object.freeze([{ name: 'B', lat: 6, lng: 0 }, nearest, { name: 'C', lat: 1, lng: 7 }])
  assert.deepEqual(findNearestMarker(center, markers), { marker: nearest, distance: 5 })
})

test('keeps the first exact match when multiple markers share the center', () => {
  const first = { name: 'A', lat: 0, lng: 0 }
  const second = { name: 'B', lat: 0, lng: 0 }
  assert.deepEqual(findNearestMarker(center, [first, second]), { marker: first, distance: 0 })
})

test('returns no result for an empty list', () => {
  assert.equal(findNearestMarker(center, []), undefined)
})
