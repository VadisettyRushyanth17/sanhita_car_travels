import type { PackageCategory, TravelPackage } from '../types';

/**
 * Travel packages starting from Vijayawada.
 * Prices are indicative planning estimates in INR. Final quotations depend on
 * dates, vehicle, distance, tolls, and driver allowance.
 */
export const PACKAGES: TravelPackage[] = [
  {
    id: 'vijayawada-city-tour',
    name: 'Vijayawada City Tour',
    headline: 'Temples, the Krishna River & City Highlights',
    category: 'Family Trips',
    image: '/images/dest-vijayawada.jpg',
    imageAlt: 'Hilltop temple and Krishna River at sunset in Vijayawada',
    duration: '1 Day',
    daysCount: 1,
    startingLocation: 'Vijayawada',
    mainDestinations: [
      'Kanaka Durga Temple',
      'Prakasam Barrage',
      'Gandhi Hill',
      'Bhavani Island',
      'Mogalrajapuram Caves',
    ],
    suggestedVehicleIds: ['sedan-dzire', 'muv-ertiga', 'innova-crysta'],
    indicativeStartPrice: 2200,
    priceNote: 'Indicative Sedan full-day estimate. Entry tickets, parking & tolls extra.',
    overview:
      'A relaxed full-day sightseeing trip through Vijayawada’s temples, riverfront, and hill viewpoints, paced for families.',
    highlights: [
      'Darshan stop at Kanaka Durga Temple on Indrakeeladri',
      'Krishna River and Prakasam Barrage drive',
      'Gandhi Hill, Bhavani Island, or Mogalrajapuram Caves as time allows',
      'Door-to-door pickup from home, hotel, airport, or railway station',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Vijayawada Sightseeing',
        description:
          'Pickup from your location in Vijayawada. Visit Kanaka Durga Temple, drive along Prakasam Barrage, then continue to Gandhi Hill, Bhavani Island, or the Mogalrajapuram cave shrines before an evening drop.',
      },
    ],
    inclusions: ['Private AC cab for the scheduled day', 'Driver service', 'Flexible local sightseeing stops'],
    exclusions: ['Temple offerings, park tickets & boat rides', 'Parking fees & tolls', 'Meals & personal expenses'],
    importantInfo: [
      'Temple and park timings change on festival days — share your preferred start time when you enquire.',
      'The stop order can be adjusted around traffic and darshan queues.',
    ],
  },
  {
    id: 'kanaka-durga-temple-tour',
    name: 'Kanaka Durga Temple Tour',
    headline: 'A Comfortable Darshan on Indrakeeladri Hill',
    category: 'Temple Tours',
    image: '/images/dest-vijayawada.jpg',
    imageAlt: 'Kanaka Durga Temple hill above the Krishna River in Vijayawada',
    duration: 'Half Day',
    daysCount: 1,
    startingLocation: 'Vijayawada',
    mainDestinations: ['Kanaka Durga Temple', 'Indrakeeladri Hill', 'Krishna River viewpoint'],
    suggestedVehicleIds: ['hatchback-swift', 'sedan-dzire', 'muv-ertiga'],
    indicativeStartPrice: 1200,
    priceNote: 'Indicative half-day local estimate. Subject to confirmation.',
    overview:
      'A simple family transfer from anywhere in Vijayawada to Sri Kanaka Durga Temple, with waiting time while you complete darshan.',
    highlights: [
      'Pickup from home, hotel, airport, or Vijayawada Junction',
      'Waiting time during temple darshan',
      'Comfortable cars for elders and children',
      'Easy to extend into a Prakasam Barrage or Gandhi Hill stop',
    ],
    itinerary: [
      {
        day: 'Half Day',
        title: 'Kanaka Durga Visit & Return',
        description:
          'Morning or evening pickup, drive to Indrakeeladri, wait while the family completes darshan, and drop back in the city.',
      },
    ],
    inclusions: ['Private cab pickup, wait & return drop', 'Driver assistance'],
    exclusions: ['Darshan tickets, special entry & offerings', 'Parking fees', 'Extra waiting hours'],
    importantInfo: [
      'Darshan timings and dress guidelines are set by the temple. We provide transport only.',
    ],
  },
  {
    id: 'mangalagiri-temple-tour',
    name: 'Mangalagiri Temple Tour',
    headline: 'Lakshmi Narasimha Swamy Darshan near Vijayawada',
    category: 'Temple Tours',
    image: '/images/dest-yadagirigutta.jpg',
    imageAlt: 'Hilltop temple tower in warm morning light',
    duration: 'Half Day',
    daysCount: 1,
    startingLocation: 'Vijayawada',
    mainDestinations: ['Mangalagiri Lakshmi Narasimha Temple', 'Panakala Narasimha Swamy'],
    suggestedVehicleIds: ['sedan-dzire', 'muv-ertiga', 'innova-crysta'],
    indicativeStartPrice: 1600,
    priceNote: 'Indicative half-day to full-day estimate depending on wait time.',
    overview:
      'A short, well-used pilgrimage from Vijayawada to the Narasimha temples at Mangalagiri, suitable for families and small groups.',
    highlights: [
      'Direct drive toward Mangalagiri Hill',
      'Patient waiting during darshan',
      'Optional stop in Mangalagiri town',
      'Sedan, Ertiga, or Innova for larger families',
    ],
    itinerary: [
      {
        day: 'Half Day',
        title: 'Mangalagiri Pilgrimage',
        description:
          'Pickup in Vijayawada, drive to Mangalagiri, wait through darshan at Lakshmi Narasimha Swamy Temple, and return the same day.',
      },
    ],
    inclusions: ['Private AC cab for the round trip', 'Driver waiting time within the booked slot'],
    exclusions: ['Temple tickets & offerings', 'Parking', 'Meals'],
    importantInfo: [
      'Hill access and festival crowds can extend the visit. Tell us if you are travelling with elders.',
    ],
  },
  {
    id: 'undavalli-kondapalli-tour',
    name: 'Undavalli & Kondapalli Tour',
    headline: 'Caves, a Hill Fort & the Krishna Riverbank',
    category: 'Weekend Getaways',
    image: '/images/dest-srisailam.jpg',
    imageAlt: 'Historic stone walls among green hills',
    duration: '1 Day',
    daysCount: 1,
    startingLocation: 'Vijayawada',
    mainDestinations: ['Undavalli Caves', 'Kondapalli Fort', 'Kondapalli village'],
    suggestedVehicleIds: ['sedan-dzire', 'suv-scorpio', 'muv-ertiga', 'innova-crysta'],
    indicativeStartPrice: 2800,
    priceNote: 'Indicative Sedan full-day estimate. Entry tickets and parking extra.',
    overview:
      'A same-day heritage drive from Vijayawada covering the rock-cut Undavalli Caves and the hill fort at Kondapalli.',
    highlights: [
      'Undavalli Caves and the reclining Vishnu sculpture',
      'Kondapalli Fort hill climb and viewpoints',
      'Optional stop for Kondapalli wooden toys',
      'Comfortable return to Vijayawada by evening',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Caves and Fort',
        description:
          'Morning pickup in Vijayawada. Visit Undavalli Caves first, continue to Kondapalli Fort, allow time for the village craft shops if you wish, and return to the city.',
      },
    ],
    inclusions: ['Private AC cab & driver', 'Pickup and drop within Vijayawada'],
    exclusions: ['Cave and fort entry tickets', 'Parking', 'Meals & guide fees'],
    importantInfo: [
      'Both sites involve steps. Wear comfortable footwear, especially with children or seniors.',
    ],
  },
  {
    id: 'amaravati-heritage-tour',
    name: 'Amaravati Heritage Tour',
    headline: 'Krishna River Heritage, a Short Drive from the City',
    category: 'Outstation Travel',
    image: '/images/dest-konark.jpg',
    imageAlt: 'Carved sandstone temple detail in golden light',
    duration: '1 Day',
    daysCount: 1,
    startingLocation: 'Vijayawada',
    mainDestinations: ['Amaravati Stupa site', 'Amaralingeswara Swamy Temple', 'Krishna riverbank'],
    suggestedVehicleIds: ['sedan-dzire', 'muv-ertiga', 'innova-crysta'],
    indicativeStartPrice: 3200,
    priceNote: 'Indicative full-day estimate. Museum tickets and parking extra.',
    overview:
      'A calm heritage day from Vijayawada to Amaravati for the Buddhist remains, the Shiva temple, and the Krishna riverbank.',
    highlights: [
      'Ancient Amaravati stupa and museum area',
      'Amaralingeswara Swamy Temple',
      'Unhurried riverside stop',
      'Easy to combine with Undavalli on the way',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Amaravati Day Trip',
        description:
          'Depart Vijayawada after breakfast, visit the Amaravati heritage site and temple, pause by the river, and return by evening. Undavalli can be added if the group wants a longer day.',
      },
    ],
    inclusions: ['Private vehicle and driver for the day', 'Flexible photo and refreshment stops'],
    exclusions: ['Entry tickets', 'Parking & tolls', 'Meals'],
    importantInfo: [
      'Museum hours vary. Share your date so the plan can be set around opening times.',
    ],
  },
  {
    id: 'machilipatnam-beach-trip',
    name: 'Machilipatnam Beach Trip',
    headline: 'A Coastal Day Out from Vijayawada',
    category: 'Beach Trips',
    image: '/images/dest-vizag-beach.jpg',
    imageAlt: 'Coastal road beside the sea',
    duration: '1 Day',
    daysCount: 1,
    startingLocation: 'Vijayawada',
    mainDestinations: ['Machilipatnam Beach', 'Machilipatnam town'],
    suggestedVehicleIds: ['sedan-dzire', 'muv-ertiga', 'innova-crysta'],
    indicativeStartPrice: 3800,
    priceNote: 'Indicative round-trip planning estimate. Tolls and parking extra.',
    overview:
      'A same-day family drive from Vijayawada to the Machilipatnam coast for beach time and a relaxed return.',
    highlights: [
      'Highway drive toward the coast',
      'Time at Machilipatnam Beach',
      'Room in the schedule for lunch in town',
      'Return to Vijayawada the same evening',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Vijayawada to Machilipatnam',
        description:
          'Morning pickup in Vijayawada, drive to Machilipatnam, spend the afternoon at the beach or in town, and return by night.',
      },
    ],
    inclusions: ['Private AC cab for the round trip', 'Experienced highway driver'],
    exclusions: ['Meals', 'Parking & tolls', 'Boat or activity tickets'],
    importantInfo: [
      'Beach conditions depend on weather and tide. We can shift the day if the forecast is poor.',
    ],
  },
  {
    id: 'annavaram-temple-tour',
    name: 'Annavaram Temple Tour',
    headline: 'Satyanarayana Swamy Darshan from Vijayawada',
    category: 'Temple Tours',
    image: '/images/dest-annavaram.jpg',
    imageAlt: 'Sacred hilltop temple entrance overlooking green Andhra Pradesh hills',
    duration: '1 Day',
    daysCount: 1,
    startingLocation: 'Vijayawada',
    mainDestinations: ['Annavaram Satyanarayana Swamy Temple'],
    suggestedVehicleIds: ['sedan-dzire', 'muv-ertiga', 'innova-crysta'],
    indicativeStartPrice: 5500,
    priceNote: 'Indicative round-trip planning estimate. Tolls, parking & driver allowance extra.',
    overview:
      'A same-day pilgrimage from Vijayawada to Sri Veera Venkata Satyanarayana Swamy Temple on Ratnagiri Hill.',
    highlights: [
      'Highway drive from Vijayawada',
      'Waiting time for darshan or a family vratham',
      'Spacious cars for elders',
      'Early-morning start on request',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Annavaram Pilgrimage',
        description:
          'Early pickup in Vijayawada, drive to Annavaram, wait while you complete darshan and prasadam, then return the same day.',
      },
    ],
    inclusions: ['Private AC cab for the round trip', 'Highway driver'],
    exclusions: ['Temple tickets, vratham fees & prasadam', 'Tolls, parking & driver allowance', 'Meals'],
    importantInfo: [
      'Darshan and vratham slots are handled by the temple. We arrange the car and waiting time only.',
    ],
  },
  {
    id: 'tirupati-temple-trip',
    name: 'Tirupati Temple Trip',
    headline: 'Multi-Day Road Travel from Vijayawada to Tirupati',
    category: 'Temple Tours',
    image: '/images/dest-tirupati.jpg',
    imageAlt: 'Carved South Indian temple tower glowing above Tirumala hills at sunrise',
    duration: '2–3 Days',
    daysCount: 3,
    startingLocation: 'Vijayawada',
    mainDestinations: ['Tirupati', 'Srikalahasti Temple', 'Padmavathi Ammavari Temple'],
    suggestedVehicleIds: ['innova-crysta', 'muv-ertiga', 'tempo-traveller'],
    indicativeStartPrice: 14500,
    priceNote: 'Indicative multi-day estimate from Vijayawada. Final quote follows your dates and route.',
    overview:
      'Comfortable private-car travel from Vijayawada for families planning Tirupati, Padmavathi Ammavari Temple, and Srikalahasti.',
    highlights: [
      'Pickup anywhere in Vijayawada',
      'Local transfers around Tirupati and Srikalahasti',
      'Vehicles suited to elderly pilgrims',
      'Planned rest stops on the highway',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Vijayawada to Tirupati',
        description:
          'Depart Vijayawada with meal and refreshment halts. Arrive in Tirupati and rest at your hotel.',
      },
      {
        day: 'Day 2',
        title: 'Tirumala & Local Temples',
        description:
          'Transfer toward your pre-booked Tirumala visit, then Padmavathi Ammavari Temple if time allows. Darshan is booked by guests.',
      },
      {
        day: 'Day 3',
        title: 'Srikalahasti & Return',
        description:
          'Optional morning visit to Sri Kalahasteeswara Temple, then the return drive to Vijayawada.',
      },
    ],
    inclusions: ['Private AC touring vehicle & driver', 'Door-to-door pickup and drop in Vijayawada'],
    exclusions: ['Darshan tickets, accommodation & meals', 'Ghat permits, tolls, parking & driver allowance'],
    importantInfo: [
      'Tirumala darshan and rooms must be booked by pilgrims on the official temple portals.',
    ],
  },
  {
    id: 'srisailam-temple-tour',
    name: 'Srisailam Temple Tour',
    headline: 'Nallamala Forest Drive from Vijayawada',
    category: 'Temple Tours',
    image: '/images/dest-srisailam.jpg',
    imageAlt: 'Ancient stone temple nestled in green Nallamala hills near a river',
    duration: '2–3 Days',
    daysCount: 2,
    startingLocation: 'Vijayawada',
    mainDestinations: ['Srisailam Mallikarjuna Temple', 'Nallamala Forest Drive', 'Srisailam Dam Viewpoint'],
    suggestedVehicleIds: ['sedan-dzire', 'muv-ertiga', 'innova-crysta'],
    indicativeStartPrice: 9800,
    priceNote: 'Indicative planning estimate from Vijayawada. Forest fees, tolls and stay extra.',
    overview:
      'A pilgrimage from Vijayawada through the Nallamala hills to Mallikarjuna Swamy Temple at Srisailam.',
    highlights: [
      'Forest ghat drive from the Vijayawada side',
      'Srisailam dam and valley viewpoints',
      'Time for temple darshan arranged by the family',
      'Suitable for families and small groups',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Vijayawada to Srisailam',
        description:
          'Depart Vijayawada within forest-gate hours, with scenic halts on the Nallamala approach. Check in to your own accommodation.',
      },
      {
        day: 'Day 2',
        title: 'Temple Visit & Return',
        description:
          'Visit Mallikarjuna Swamy Temple and nearby viewpoints, then begin the return toward Vijayawada. A third day can be added for a slower pace.',
      },
    ],
    inclusions: ['Private AC vehicle & ghat-experienced driver'],
    exclusions: ['Forest check-post fees, tolls & parking', 'Stay, food & temple tickets', 'Driver allowance'],
    importantInfo: [
      'Nallamala gates restrict night movement. Departures are planned inside the allowed hours.',
    ],
  },
  {
    id: 'hyderabad-trip',
    name: 'Hyderabad Trip',
    headline: 'City Break or One-Way Drop on NH65',
    category: 'Outstation Travel',
    image: '/images/dest-hyderabad.jpg',
    imageAlt: 'Illuminated Charminar monument at twilight in Hyderabad',
    duration: '1–3 Days',
    daysCount: 2,
    startingLocation: 'Vijayawada',
    mainDestinations: ['Hyderabad', 'Charminar', 'Optional Yadagirigutta'],
    suggestedVehicleIds: ['sedan-dzire', 'muv-ertiga', 'innova-crysta'],
    indicativeStartPrice: 6500,
    priceNote: 'Indicative one-day or one-way planning baseline. Multi-day quotes follow your stay.',
    overview:
      'Private car travel between Vijayawada and Hyderabad for family visits, business, or a short city break, with Yadagirigutta available as an added temple stop.',
    highlights: [
      'One-way drops or round trips',
      'Optional Yadagirigutta darshan on the way',
      'Airport and railway connections in either city',
      'Sedan through Tempo Traveller for groups',
    ],
    itinerary: [
      {
        day: 'Day 1',
        title: 'Vijayawada to Hyderabad',
        description:
          'Pickup in Vijayawada and a highway drive to Hyderabad, with meal stops. Add Yadagirigutta if the family wants a temple halt.',
      },
      {
        day: 'Optional extra days',
        title: 'Local use or return',
        description:
          'Keep the car for Hyderabad sightseeing or weddings, then return to Vijayawada, or end as a one-way drop.',
      },
    ],
    inclusions: ['Private vehicle and driver for the booked days', 'Door pickup in Vijayawada'],
    exclusions: ['Tolls, parking & state permits if applicable', 'Hotels & meals', 'Monument tickets'],
    importantInfo: [
      'One-way and round-trip rates differ. Share the drop city so the quotation matches the route.',
    ],
  },
  {
    id: 'customized-family-tour',
    name: 'Customized Family Tour',
    headline: 'Build a Route from Vijayawada',
    category: 'Customized Tours',
    image: '/images/dest-hyderabad.jpg',
    imageAlt: 'Evening city lights representing a custom multi-stop journey',
    duration: 'Flexible (1–7+ Days)',
    daysCount: 3,
    startingLocation: 'Vijayawada',
    mainDestinations: ['Vijayawada temples', 'Mangalagiri', 'Tirupati', 'Srisailam', 'Hyderabad', 'Your stops'],
    suggestedVehicleIds: ['sedan-dzire', 'muv-ertiga', 'innova-crysta', 'tempo-traveller'],
    indicativeStartPrice: 3500,
    priceNote: 'Indicative per-day planning baseline. Final quote follows your exact route.',
    overview:
      'Weddings, family visits, temple circuits, or a mix of Vijayawada sightseeing and outstation stops — share the dates and we will quote the car.',
    highlights: [
      'Pickup and drop across Vijayawada and nearby towns',
      'Sedan, SUV, Ertiga, Innova Crysta, or Tempo Traveller',
      'Pace set for children and seniors',
      'Direct coordination on WhatsApp or phone',
    ],
    itinerary: [
      {
        day: 'Custom',
        title: 'Built Around Your Schedule',
        description:
          'List the cities, temples, dates, and passenger count. The team replies with a route plan and a clear quotation from Vijayawada.',
      },
    ],
    inclusions: ['Dedicated private vehicle & driver', 'Multi-stop route flexibility'],
    exclusions: ['Tolls, parking & permits', 'Accommodation, entry fees & meals', 'Driver allowance'],
    importantInfo: [
      'You receive a written breakdown before confirming. Nothing is booked automatically from this website.',
    ],
  },
];

export const PACKAGE_CATEGORIES: ('All' | PackageCategory)[] = [
  'All',
  'Temple Tours',
  'Family Trips',
  'Weekend Getaways',
  'Hill Station Trips',
  'Beach Trips',
  'Outstation Travel',
  'Customized Tours',
];
