import { C } from './theme';

export const CATEGORIES = [
  { id: 'sports', label: 'Sports', icon: 'basketball', color: C.red },
  { id: 'music', label: 'Music', icon: 'music-note', color: C.orange },
  { id: 'food', label: 'Food', icon: 'silverware-fork-knife', color: C.green },
  { id: 'art', label: 'Art', icon: 'palette', color: C.blue },
];

export const EVENTS = [
  {
    id: '1', title: 'International Band Music Concert', short: 'International Band Mu...',
    day: '10', month: 'JUNE', date: 'Wed, Apr 28 · 5:30 PM', place: '36 Guild Street London, UK',
    emoji: '🎸', bg: '#FDD9D2', going: '+20 Going', coordinate: { latitude: 51.5074, longitude: -0.1278 },
  },
  {
    id: '2', title: 'Jo Malone London’s Mother’s Day Presents', short: 'Jo Malone London’s Mother’s Day',
    day: '10', month: 'JUNE', date: 'Wed, Apr 28 · 5:30 PM', place: 'Radius Gallery · Santa Cruz, CA',
    emoji: '💐', bg: '#FBD6CF', going: '+20 Going', coordinate: { latitude: 36.9741, longitude: -122.0308 },
  },
  {
    id: '3', title: 'A Virtual Evening of Smooth Jazz', short: 'A Virtual Evening of Smooth Jazz',
    day: '01', month: 'MAY', date: 'Sat, May 1 · 2:00 PM', place: 'Lot 13 · Oakland, CA',
    emoji: '🎻', bg: '#3B1D7A', going: '+12 Going', coordinate: { latitude: 37.8044, longitude: -122.2712 },
  },
  {
    id: '4', title: 'Women’s Leadership Conference 2021', short: 'Women’s Leadership Conference',
    day: '24', month: 'APR', date: 'Sat, Apr 24 · 1:30 PM', place: '53 Bush St · San Francisco, CA',
    emoji: '👩‍💼', bg: '#7A4FA3', going: '+35 Going', coordinate: { latitude: 37.7909, longitude: -122.4005 },
  },
  {
    id: '5', title: 'International Kids Safe Parents Night Out', short: 'International Kids Safe Parents',
    day: '23', month: 'APR', date: 'Fri, Apr 23 · 6:00 PM', place: 'Lot 13 · Oakland, CA',
    emoji: '🧒', bg: '#8FB4F5', going: '+8 Going', coordinate: { latitude: 37.806, longitude: -122.269 },
  },
  {
    id: '6', title: 'Collectivity Plays the Music of Jimi', short: 'Collectivity Plays the Music',
    day: '21', month: 'JUN', date: 'Mon, Jun 21 · 10:00 PM', place: 'Longboard Margarita Bar',
    emoji: '👟', bg: '#A9D3F7', going: '+50 Going', coordinate: { latitude: 37.779, longitude: -122.276 },
  },
  {
    id: '7', title: 'International Gala Music Festival', short: 'International Gala Music Festival',
    day: '25', month: 'APR', date: 'Sun, Apr 25 · 10:15 AM', place: '36 Guild Street London, UK',
    emoji: '🎷', bg: '#2FB5A3', going: '+120 Going', coordinate: { latitude: 51.5155, longitude: -0.088 },
  },
];
