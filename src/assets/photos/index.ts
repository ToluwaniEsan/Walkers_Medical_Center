// Photo slots for the site. Every slot starts as `null` and renders a
// placeholder. To add a real photo, drop the file in this folder and import it:
//
//   import hero from './home-hero.jpg';
//   ...
//   'home-hero': hero,
//
// Real WMC photos only. No identifiable patients without written consent.
import type { ImageMetadata } from 'astro';
import receptionStaff from './reception-staff.jpg';
import annexBuilding from './annex-building.jpg';
import labMicroscope from './lab-microscope.jpg';
import pharmacyRoom from './pharmacy-room.jpg';
import pharmacyShelves1 from './pharmacy-shelves-1.jpg';
import pharmacyShelves2 from './pharmacy-shelves-2.jpg';

export const photos = {
  'home-hero': receptionStaff,
  'home-outreach': null,
  'home-about-2': null,
  'home-lab': labMicroscope,
  'booking': annexBuilding,
  'contact-form': receptionStaff,
  'about-who-we-are': annexBuilding,
  'about-gallery-1': annexBuilding,
  'about-gallery-2': pharmacyRoom,
  'about-gallery-3': labMicroscope,
  'about-gallery-4': pharmacyShelves1,
  'about-gallery-5': pharmacyShelves2,
  'about-gallery-6': receptionStaff,
  'services-hero': null,
  'services-featured': null,
  'contact-hero': receptionStaff,
  'lab-header': labMicroscope,
  'outreach-gallery-1': null,
  'outreach-gallery-2': null,
  'outreach-gallery-3': null,
  'outreach-gallery-4': null,
  'outreach-gallery-5': null,
  'outreach-gallery-6': null,
} satisfies Record<string, ImageMetadata | null>;

export type PhotoSlot = keyof typeof photos;
