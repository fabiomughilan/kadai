import type { Plan, LatLng } from '../types/index';

const today = (h: number, m = 0): Date => {
  const d = new Date();
  d.setHours(h, m, 0, 0);
  return d;
};

const px = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=600`;

export const mockPlans: Plan[] = [
  {
    id: 'p1',
    shop: {
      name: 'Ratna Cafe',
      area: 'Mylapore',
      lat: 13.0335,
      lng: 80.2688,
      photoUrl: px(34324342),
    },
    startsAt: today(18, 30),
    host: { id: 'u1', firstName: 'Ravi' },
    joined: 2,
    limit: 6,
    status: 'open',
    topic: 'Open to new people',
  },
  {
    id: 'p2',
    shop: {
      name: 'Murugan Idli Shop',
      area: 'T. Nagar',
      lat: 13.0392,
      lng: 80.2347,
      photoUrl: px(21575651),
    },
    startsAt: today(19, 0),
    host: { id: 'u2', firstName: 'Meera' },
    joined: 0,
    limit: 4,
    status: 'open',
    topic: 'Quiet table',
  },
  {
    id: 'p3',
    shop: {
      name: 'Vasantha Bhavan',
      area: 'Anna Nagar',
      lat: 13.0859,
      lng: 80.2095,
      photoUrl: px(11833310),
    },
    startsAt: today(20, 15),
    host: { id: 'u3', firstName: 'Arjun' },
    joined: 3,
    limit: 6,
    status: 'open',
    topic: 'Chai & chat',
  },
  {
    id: 'p4',
    shop: {
      name: '1by2 Tea',
      area: 'Anna Nagar',
      lat: 13.0867,
      lng: 80.2122,
      photoUrl: px(34575100),
    },
    startsAt: today(17, 30),
    host: { id: 'u4', firstName: 'Deepa' },
    joined: 1,
    limit: 3,
    status: 'open',
    topic: 'Work from café',
  },
  {
    id: 'p5',
    shop: {
      name: 'Junior Kuppanna Tea Corner',
      area: 'Adyar',
      lat: 13.0062,
      lng: 80.2574,
      photoUrl: px(27626858),
    },
    startsAt: today(18, 0),
    host: { id: 'u5', firstName: 'Suresh' },
    joined: 2,
    limit: 5,
    status: 'open',
    topic: 'Language exchange',
  },
  {
    id: 'p6',
    shop: {
      name: 'Palmgrove Filter Coffee',
      area: 'Nungambakkam',
      lat: 13.0569,
      lng: 80.2425,
      photoUrl: px(11285384),
    },
    startsAt: today(19, 30),
    host: { id: 'u6', firstName: 'Priya' },
    joined: 0,
    limit: 4,
    status: 'open',
    topic: 'Open to new people',
  },
  {
    id: 'p7',
    shop: {
      name: 'Rayars Mess',
      area: 'Mylapore',
      lat: 13.0343,
      lng: 80.2693,
      photoUrl: px(34928366),
    },
    startsAt: today(7, 30),
    host: { id: 'u7', firstName: 'Kumar' },
    joined: 4,
    limit: 4,
    status: 'full',
    topic: 'Morning chai crew',
  },
  {
    id: 'p8',
    shop: {
      name: 'Sri Murugan Tea Stall',
      area: 'Tambaram',
      lat: 12.9254,
      lng: 80.1140,
      photoUrl: px(13612713),
    },
    startsAt: today(21, 0),
    host: { id: 'u8', firstName: 'Anitha' },
    joined: 1,
    limit: 5,
    status: 'open',
    topic: 'Night chai vibes',
  },
];

export const areaCentres: Record<string, LatLng> = {
  'T. Nagar':       { lat: 13.0418, lng: 80.2341 },
  'Mylapore':       { lat: 13.0335, lng: 80.2688 },
  'Anna Nagar':     { lat: 13.0859, lng: 80.2095 },
  'Adyar':          { lat: 13.0067, lng: 80.2574 },
  'Egmore':         { lat: 13.0732, lng: 80.2609 },
  'Nungambakkam':   { lat: 13.0569, lng: 80.2425 },
  'Tambaram':       { lat: 12.9254, lng: 80.1140 },
  'Chromepet':      { lat: 12.9516, lng: 80.1462 },
  'Velachery':      { lat: 12.9815, lng: 80.2209 },
  'Marina Beach':   { lat: 13.0500, lng: 80.2824 },
  'Perambur':       { lat: 13.1148, lng: 80.2371 },
};
