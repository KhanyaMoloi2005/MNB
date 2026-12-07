import type { ImageMetadata } from 'astro';

import sideTippers from '../assets/photos/side-tippers-hd.jpg';
import sideTipperDetail from '../assets/photos/side-tipper-detail.jpg';
import truckFleetDay from '../assets/photos/truck-fleet-day-hd.jpg';
import truckNight from '../assets/photos/truck-night.jpg';
import truckHighway from '../assets/photos/truck-highway.jpg';
import adtHaul from '../assets/photos/adt-haul-hd.jpg';
import adtLowbed from '../assets/photos/adt-lowbed.jpg';
import excavatorLowbed from '../assets/photos/excavator-lowbed-hd.jpg';
import loaderStockpile from '../assets/photos/loader-stockpile.jpg';
import haulTruckCoal from '../assets/photos/haul-truck-coal.jpg';
import electrical from '../assets/photos/electrical-maintenance.jpg';
import roofing from '../assets/photos/roofing.jpg';
import siteSupervision from '../assets/photos/site-supervision.jpg';
import earthworks from '../assets/photos/earthworks-aerial.jpg';
import excavatorCrusher from '../assets/photos/excavator-crusher.jpg';
import rebarCrew from '../assets/photos/rebar-crew.jpg';
import towers from '../assets/photos/towers-construction.jpg';

export interface Capability {
  title: string;
  text: string;
  icon: string;
}

export interface Photo {
  src: ImageMetadata;
  alt: string;
  /** CSS object-position for wide crops */
  position?: string;
  /** use the taller 3:2 frame on the service page intro, for near-square photos */
  tall?: boolean;
}

export interface Service {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  icon: string;
  tagline: string;
  headline: string;
  summary: string;
  intro: string[];
  hero: Photo;
  card: Photo;
  gallery: Photo[];
  capabilities: Capability[];
  industries: string[];
  seoTitle: string;
  seoDescription: string;
}

export const services: Service[] = [
  {
    slug: 'logistics-transport',
    number: '01',
    title: 'Logistics & Transport',
    shortTitle: 'Logistics',
    icon: 'truck',
    tagline: 'Bulk haulage and materials transport, planned around your operation.',
    headline: 'Moving materials safely, efficiently and on schedule',
    summary:
      'Bulk haulage of aggregates, coal, chrome, sand, stone and building materials, with flatbed, tipper and site-to-site transport.',
    intro: [
      'Material needs to arrive on time, in the right quantity and with a clear record of every load. MNB Projects provides bulk haulage and general materials transport for mining, construction and industrial clients.',
      'We plan each assignment around the client’s loading points, site rules and delivery windows, and we keep you informed with load tracking and reporting. Where specialised equipment is needed, such as moving heavy plant, we coordinate it through trusted partner carriers so you still deal with one contractor.',
    ],
    hero: { src: sideTippers, alt: 'Side-tipper haulage trucks parked at a materials yard', position: 'center 27%' },
    card: { src: sideTipperDetail, alt: 'Side-tipper trailers lined up for bulk material haulage' },
    gallery: [
      { src: truckFleetDay, alt: 'Line of truck tractors parked at a depot' },
      { src: truckNight, alt: 'Truck arriving at a site gate at night' },
      { src: truckHighway, alt: 'Truck travelling on a highway through open country' },
    ],
    capabilities: [
      {
        title: 'Bulk haulage',
        text: 'Transport of aggregates, coal, chrome, sand, stone and building materials between sources, stockpiles and sites.',
        icon: 'package',
      },
      {
        title: 'Flatbed & tipper transport',
        text: 'Flatbed transport for palletised and general loads, and tipper transport for loose bulk materials.',
        icon: 'truck',
      },
      {
        title: 'Site-to-site transportation',
        text: 'Moving materials and supplies between project sites, yards and laydown areas to keep work on schedule.',
        icon: 'route',
      },
      {
        title: 'Mine-to-port & siding',
        text: 'Haulage from mine to port and to rail sidings, planned around loading schedules and site access rules.',
        icon: 'mountain',
      },
      {
        title: 'Plant relocation',
        text: 'Moving heavy plant and equipment through partner carriers with the right low-bed and abnormal-load capability.',
        icon: 'excavator',
      },
      {
        title: 'Load tracking & reporting',
        text: 'Load tracking and reporting so clients can see what has moved, where and when.',
        icon: 'clipboard-list',
      },
    ],
    industries: ['mining', 'infrastructure', 'industrial'],
    seoTitle: 'Logistics & Transport: Bulk Haulage & Materials Transport',
    seoDescription:
      'Bulk haulage of aggregates, coal, chrome, sand, stone and building materials. Flatbed and tipper transport, site-to-site, mine-to-port and siding transport with load tracking and reporting.',
  },
  {
    slug: 'plant-hire',
    number: '02',
    title: 'Plant Hire',
    shortTitle: 'Plant Hire',
    icon: 'excavator',
    tagline: 'Earthmoving and site equipment, wet or dry, short-term or long-term.',
    headline: 'The right equipment on site when you need it',
    summary:
      'TLBs, excavators, graders, rollers, front-end loaders, tipper trucks and water carts on wet or dry hire, short-term or long-term.',
    intro: [
      'The right machine on site at the right time keeps a project moving. MNB Projects supplies earthmoving and site equipment for construction, civil, mining and maintenance work.',
      'Hire can be arranged with or without operators, for a single task or for a longer period. Each arrangement is agreed in writing up front, so both parties know what is covered: operators, fuel, servicing and time on site.',
    ],
    hero: { src: adtHaul, alt: 'Articulated dump trucks hauling material along a site road', position: 'center 70%', tall: true },
    card: { src: adtLowbed, alt: 'Articulated dump truck loaded on a low-bed trailer' },
    gallery: [
      { src: excavatorLowbed, alt: 'Excavator loaded on a low-bed trailer for transport to site' },
      { src: loaderStockpile, alt: 'Front-end loader working at a stockpile' },
      { src: haulTruckCoal, alt: 'Articulated haul truck working at a coal stockpile' },
    ],
    capabilities: [
      { title: 'TLBs', text: 'Tractor-loader-backhoes for trenching, loading, backfilling and general site work.', icon: 'tractor' },
      { title: 'Excavators', text: 'Excavators for bulk excavation, trenching, loading and material handling.', icon: 'excavator' },
      { title: 'Graders', text: 'Motor graders for road construction, haul road upkeep and surface preparation.', icon: 'sliders-horizontal' },
      { title: 'Rollers', text: 'Compaction rollers for layer works, roads, platforms and hardstands.', icon: 'layers' },
      { title: 'Front-end loaders', text: 'Loaders for stockpile management, loading trucks and moving material.', icon: 'shovel' },
      { title: 'Tipper trucks', text: 'Tipper trucks for moving spoil, aggregates and fill on and between sites.', icon: 'truck' },
      { title: 'Water carts', text: 'Water carts for dust suppression, compaction moisture and site water supply.', icon: 'droplets' },
    ],
    industries: ['mining', 'infrastructure', 'government', 'property'],
    seoTitle: 'Plant Hire: Wet & Dry Hire of Earthmoving Equipment',
    seoDescription:
      'Wet and dry plant hire of TLBs, excavators, graders, rollers, front-end loaders, tipper trucks and water carts, on short-term or long-term arrangements.',
  },
  {
    slug: 'maintenance',
    number: '03',
    title: 'Maintenance',
    shortTitle: 'Maintenance',
    icon: 'wrench',
    tagline: 'Keeping facilities, sites and roads safe, functional and compliant.',
    headline: 'Protecting the value and performance of your assets',
    summary:
      'Facility and building maintenance, roofing, painting, plumbing, electrical coordination, paving, fencing, and road and site maintenance.',
    intro: [
      'Assets cost less and perform better when they are looked after. MNB Projects maintains buildings, facilities, roads and sites for property owners, industrial operators and public-sector clients.',
      'We handle one-off repairs and longer planned maintenance contracts. One point of contact coordinates the trades involved, from roofing and plumbing to grading and drainage, and reports on the work done.',
    ],
    hero: { src: electrical, alt: 'Technician in a hard hat working on an electrical installation' },
    card: { src: electrical, alt: 'Technician in a hard hat working on an electrical installation' },
    gallery: [
      { src: roofing, alt: 'Roof inspection and repair on a building' },
      { src: siteSupervision, alt: 'Supervisor overseeing excavation work on site' },
      { src: electrical, alt: 'Electrical maintenance being carried out on a distribution board' },
    ],
    capabilities: [
      { title: 'Facility & building maintenance', text: 'General upkeep and repair of commercial, industrial and public buildings.', icon: 'building-2' },
      { title: 'Roofing & painting', text: 'Roof repairs, waterproofing and interior and exterior painting.', icon: 'paint-roller' },
      { title: 'Plumbing', text: 'Plumbing repairs, maintenance and replacement of fittings and pipework.', icon: 'droplets' },
      { title: 'Electrical coordination', text: 'Coordinating electrical work with suitably qualified electrical contractors.', icon: 'zap' },
      { title: 'Paving & fencing', text: 'Installing and repairing paving, kerbing, and security and boundary fencing.', icon: 'fence' },
      { title: 'Road & site maintenance', text: 'Keeping access roads, haul roads, yards and laydown areas in working order.', icon: 'cone' },
      { title: 'Grading & pothole repairs', text: 'Re-grading gravel roads and repairing potholes and damaged road surfaces.', icon: 'sliders-horizontal' },
      { title: 'Drainage clearing', text: 'Clearing stormwater channels, culverts and drains to prevent flooding and damage.', icon: 'droplets' },
      { title: 'Planned maintenance contracts', text: 'Scheduled maintenance programmes with agreed scopes, frequencies and reporting.', icon: 'clipboard-list' },
    ],
    industries: ['government', 'property', 'industrial', 'mining'],
    seoTitle: 'Maintenance: Facility, Building, Road & Site Maintenance',
    seoDescription:
      'Facility and building maintenance, roofing, painting, plumbing, electrical coordination, paving, fencing, road and site maintenance, grading, pothole repairs, drainage clearing and planned maintenance contracts.',
  },
  {
    slug: 'construction',
    number: '04',
    title: 'Construction',
    shortTitle: 'Construction',
    icon: 'hard-hat',
    tagline: 'Civil works and building construction, delivered safely and to specification.',
    headline: 'Civil and building works with one accountable contractor',
    summary:
      'Civil engineering works, access roads, hardstands, stormwater, bulk earthworks, small bridges and culverts, and building construction and refurbishment.',
    intro: [
      'MNB Projects delivers civil engineering works and building projects for mining, industrial, commercial, residential and public-sector clients.',
      'We work to the client’s design and specification, keep safety and quality central, and draw on our own logistics and plant hire divisions to keep materials and equipment moving. Clients have one accountable contractor from site establishment to handover.',
    ],
    hero: { src: earthworks, alt: 'Aerial view of bulk earthworks with excavators and dozers' },
    card: { src: excavatorCrusher, alt: 'Excavator loading a mobile crusher on a construction site' },
    gallery: [
      { src: excavatorCrusher, alt: 'Excavator feeding a mobile crushing plant' },
      { src: rebarCrew, alt: 'Construction crew fixing reinforcement steel on a concrete slab' },
      { src: towers, alt: 'Multi-storey buildings under construction with tower cranes' },
    ],
    capabilities: [
      { title: 'Civil engineering works', text: 'General civil works including site preparation, services and associated structures.', icon: 'hard-hat' },
      { title: 'Access roads', text: 'Building gravel and surfaced access roads for sites, mines and developments.', icon: 'route' },
      { title: 'Hardstands', text: 'Compacted and surfaced platforms for plant, storage, parking and laydown areas.', icon: 'layers' },
      { title: 'Stormwater infrastructure', text: 'Stormwater channels, pipes, inlets and attenuation works.', icon: 'droplets' },
      { title: 'Bulk earthworks', text: 'Cut-and-fill, excavation, placement and compaction for platforms and terraces.', icon: 'mountain' },
      { title: 'Small bridges & culverts', text: 'Building small bridges, culverts and drainage crossings.', icon: 'landmark' },
      { title: 'Commercial, industrial & residential', text: 'Building construction for commercial, industrial and residential projects.', icon: 'building-2' },
      { title: 'Building refurbishments', text: 'Renovating, upgrading and refurbishing existing buildings and facilities.', icon: 'hammer' },
    ],
    industries: ['infrastructure', 'government', 'property', 'mining', 'industrial'],
    seoTitle: 'Construction: Civil Engineering Works & Building Construction',
    seoDescription:
      'Civil engineering works, access roads, hardstands, stormwater infrastructure, bulk earthworks, small bridges and culverts, commercial, industrial and residential construction, and building refurbishments.',
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
