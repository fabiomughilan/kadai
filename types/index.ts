export interface LatLng {
  lat: number;
  lng: number;
}

export interface User {
  id: string;
  firstName: string;
  photoUrl?: string;
  area?: string;
}

export interface Shop {
  name: string;
  area: string;
  lat: number;
  lng: number;
  placeId?: string;
  photoUrl?: string;
}

export interface Plan {
  id: string;
  host: User;
  shop: Shop;
  startsAt: Date;
  topic: string;
  limit: number;
  joined: number;
  status: 'open' | 'full' | 'cancelled';
  distanceKm?: number;
}

export interface Message {
  id: string;
  planId: string;
  user: User;
  content: string;
  createdAt: Date;
}

export type RadiusKm = 1 | 3 | 5 | 10;
export type TimeWindow = 'now' | 'evening' | 'all';

export interface DiscoverOptions {
  origin: LatLng;
  radiusKm: RadiusKm;
  window: TimeWindow;
}
