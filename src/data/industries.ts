import type { ImageMetadata } from 'astro';

import openPit from '../assets/photos/open-pit-mine.jpg';
import haulTruckCoal from '../assets/photos/haul-truck-coal.jpg';
import earthworks from '../assets/photos/earthworks-aerial.jpg';
import siteTeam from '../assets/photos/site-team-slab.jpg';
import towers from '../assets/photos/towers-construction.jpg';
import industrialPlant from '../assets/photos/industrial-plant.jpg';

export interface Industry {
  id: string;
  title: string;
  shortTitle: string;
  icon: string;
  image: { src: ImageMetadata; alt: string };
  summary: string;
  body: string;
  support: { service: string; text: string }[];
}

export const industries: Industry[] = [
  {
    id: 'mining',
    title: 'Mining & Resources',
    shortTitle: 'Mining',
    icon: 'pickaxe',
    image: { src: openPit, alt: 'Open-pit mine with haul trucks and excavators working on benches' },
    summary: 'Haulage, plant and site services that keep mining operations productive.',
    body: 'Mining operations depend on materials moving reliably, haul roads staying in good condition and equipment being available when it is needed. MNB Projects supports mines and resource companies with services that can be combined under one contract.',
    support: [
      { service: 'logistics-transport', text: 'Bulk haulage of coal, chrome and aggregates, plus mine-to-port and siding transport.' },
      { service: 'plant-hire', text: 'Loaders, excavators, graders, water carts and tippers on wet or dry hire.' },
      { service: 'maintenance', text: 'Haul road grading, drainage clearing and site maintenance.' },
      { service: 'construction', text: 'Access roads, hardstands, stormwater and bulk earthworks.' },
    ],
  },
  {
    id: 'infrastructure',
    title: 'Infrastructure & Civil Engineering',
    shortTitle: 'Infrastructure & Civil',
    icon: 'construction',
    image: { src: earthworks, alt: 'Earthmoving equipment carrying out bulk earthworks on a civil site' },
    summary: 'Earthworks, roads and stormwater capacity for civil contractors and project owners.',
    body: 'Civil projects need earthworks, roads and drainage built in the right order, with equipment and materials arriving when the programme calls for them. MNB Projects can work as a direct contractor or as a dependable subcontractor to main contractors.',
    support: [
      { service: 'construction', text: 'Bulk earthworks, access roads, hardstands, stormwater, small bridges and culverts.' },
      { service: 'plant-hire', text: 'Earthmoving and compaction equipment to add capacity on site.' },
      { service: 'logistics-transport', text: 'Delivery of aggregates, sand, stone and building materials, site to site.' },
    ],
  },
  {
    id: 'government',
    title: 'Government & Municipalities',
    shortTitle: 'Government & Municipal',
    icon: 'landmark',
    image: { src: siteTeam, alt: 'Construction team reviewing work on a large public infrastructure site' },
    summary: 'Responsive maintenance and infrastructure services for public assets.',
    body: 'Municipalities and government departments look after roads, stormwater systems and public buildings that communities rely on every day. MNB Projects offers maintenance and construction services built around accountability, clear reporting and local employment.',
    support: [
      { service: 'maintenance', text: 'Pothole repairs, grading, drainage clearing, and facility and building maintenance.' },
      { service: 'construction', text: 'Access roads, stormwater infrastructure, culverts and building refurbishments.' },
      { service: 'plant-hire', text: 'Equipment for municipal works programmes, with or without operators.' },
    ],
  },
  {
    id: 'property',
    title: 'Property Development',
    shortTitle: 'Property Development',
    icon: 'building-2',
    image: { src: towers, alt: 'Property development under construction with tower cranes' },
    summary: 'From site preparation to building works and ongoing maintenance.',
    body: 'Developers need sites prepared, services and roads installed, and buildings delivered and kept in good condition. MNB Projects supports residential, commercial and mixed-use developments across the project lifecycle.',
    support: [
      { service: 'construction', text: 'Earthworks, internal roads, stormwater, and commercial and residential construction.' },
      { service: 'plant-hire', text: 'TLBs, excavators, rollers and tippers for site preparation.' },
      { service: 'maintenance', text: 'Planned maintenance, paving, fencing, roofing and painting after handover.' },
    ],
  },
  {
    id: 'industrial',
    title: 'Industrial & Commercial',
    shortTitle: 'Industrial & Commercial',
    icon: 'factory',
    image: { src: industrialPlant, alt: 'Industrial processing plant with pipework and equipment' },
    summary: 'Keeping plants, yards and commercial facilities operating without disruption.',
    body: 'Industrial and commercial operators need contractors who understand operating sites: permits, safety inductions and keeping disruption to a minimum. MNB Projects supports factories, plants, warehouses and commercial properties.',
    support: [
      { service: 'maintenance', text: 'Facility and building maintenance and planned maintenance contracts.' },
      { service: 'logistics-transport', text: 'Materials transport and site-to-site movements.' },
      { service: 'construction', text: 'Hardstands, yard extensions, industrial buildings and refurbishments.' },
    ],
  },
];

export const extraIndustryImage = { src: haulTruckCoal, alt: 'Haul truck working at a coal stockpile' };
