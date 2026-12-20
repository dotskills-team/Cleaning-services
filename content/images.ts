import type { SiteImage } from "@/lib/types";

/**
 * Local photos in public/images — no external image dependency.
 *
 * Professional image pass: every page has its own unique, service-matched
 * photo (cleaning action where the service is an action, recognisable Dubai
 * imagery for areas). No image is reused across pages; the secondary-* set
 * is only for in-article figures. Alts describe the actual scene.
 * Sources: Pexels (free licence) — see README image credits note.
 * Resolve through `getImage()` in lib/content.ts, never import directly.
 */
export const images: Record<string, SiteImage> = {
  "area-al-barsha": {
    src: "/images/area-al-barsha.jpg",
    alt: "Dubai towers along Sheikh Zayed Road at sunset",
  },
  "area-arabian-ranches": {
    src: "/images/area-arabian-ranches.jpg",
    alt: "Luxury modern Dubai villa with swimming pool and palm trees",
  },
  "area-business-bay": {
    src: "/images/area-business-bay.jpg",
    alt: "Business Bay towers and Dubai Canal illuminated at night",
  },
  "area-downtown": {
    src: "/images/area-downtown.jpg",
    alt: "Aerial view of Downtown Dubai and Burj Khalifa under a clear sky",
  },
  "area-dubai-hills": {
    src: "/images/area-dubai-hills.jpg",
    alt: "Aerial view of a premium Dubai villa community with pools and greenery",
  },
  "area-dubai-marina": {
    src: "/images/area-dubai-marina.jpg",
    alt: "Dubai Marina towers and canal at sunrise in Dubai",
  },
  "area-jumeirah": {
    src: "/images/area-jumeirah.jpg",
    alt: "Burj Al Arab seen from Jumeirah beach in Dubai",
  },
  "area-jvc": {
    src: "/images/area-jvc.jpg",
    alt: "Premium Dubai apartment building with balconies and palm trees",
  },
  "area-mirdif": {
    src: "/images/area-mirdif.jpg",
    alt: "Aerial view of a leafy suburban villa community in Dubai",
  },
  "area-palm-jumeirah": {
    src: "/images/area-palm-jumeirah.jpg",
    alt: "Aerial view of Palm Jumeirah fronds and Atlantis in Dubai",
  },
  "guide-before-moving": {
    src: "/images/guide-before-moving.jpg",
    alt: "Packed cardboard moving boxes in a bright apartment before moving out",
  },
  "guide-company-vs-app": {
    src: "/images/guide-company-vs-app.jpg",
    alt: "Woman sitting on a sofa at home looking at her smartphone",
  },
  "guide-deposit": {
    src: "/images/guide-deposit.jpg",
    alt: "Three people inspecting an empty unfurnished apartment room",
  },
  "guide-diy-vs-pro": {
    src: "/images/guide-diy-vs-pro.jpg",
    alt: "Household cleaning supplies including spray bottles and detergent containers arranged on a trolley in sunlight",
  },
  "guide-dust": {
    src: "/images/guide-dust.jpg",
    alt: "Feather duster cleaning dust from a pendant lamp beside a round mirror",
  },
  "guide-frequency": {
    src: "/images/guide-frequency.jpg",
    alt: "Tidy modern living room with a grey sectional sofa and sunlight through sheer curtains",
  },
  "guide-how-long": {
    src: "/images/guide-how-long.jpg",
    alt: "Woman mopping the tiled floor of a large bright open-plan kitchen and dining room",
  },
  "guide-limescale": {
    src: "/images/guide-limescale.jpg",
    alt: "Gloved hands spraying cleaning solution onto a bathroom tap over a basin",
  },
  "guide-pets-children": {
    src: "/images/guide-pets-children.jpg",
    alt: "Couple sitting on a clean wooden floor playing with their dog in a bright living room",
  },
  "guide-prepare": {
    src: "/images/guide-prepare.jpg",
    alt: "Woman clearing and tidying a dining table in a bright modern kitchen",
  },
  "guide-seasonal": {
    src: "/images/guide-seasonal.jpg",
    alt: "Sandstorm cloud rolling over the Dubai skyline and coastline",
  },
  "guide-vs-maid": {
    src: "/images/guide-vs-maid.jpg",
    alt: "Professional cleaner in black gloves machine-cleaning a dark grey fabric sofa with a yellow rotary cleaning machine",
  },
  "guide-who-pays": {
    src: "/images/guide-who-pays.jpg",
    alt: "Hands passing a set of apartment keys from one person to another",
  },
  "guide-worth-it": {
    src: "/images/guide-worth-it.jpg",
    alt: "Spotless premium living room with a marble feature wall and sectional sofa in daylight",
  },
  "hero-banner": {
    src: "/images/hero-banner.jpg",
    alt: "Bright spotless luxury living room with beige and white sofas, sheer curtains and sunlight streaming through floor-to-ceiling windows",
  },
  "home-areas": {
    src: "/images/home-areas.jpg",
    alt: "Dubai skyline at dusk with the Burj Khalifa rising above Downtown towers under a purple and orange sky",
  },
  "home-villa": {
    src: "/images/home-villa.jpg",
    alt: "Modern Dubai villa with a rectangular swimming pool, palm trees and a landscaped garden",
  },
  "pillar": {
    src: "/images/pillar.jpg",
    alt: "Two professional cleaners in orange overalls vacuuming and mopping a bright modern living room",
  },
  "support-about": {
    src: "/images/support-about.jpg",
    alt: "Dubai skyline and Burj Khalifa silhouetted at sunset over the water",
  },
  "support-guides": {
    src: "/images/support-guides.jpg",
    alt: "Cleaner mopping the floor of a bright modern home",
  },
  "support-reviews": {
    src: "/images/support-reviews.jpg",
    alt: "Spotless elegant living room with sofa and round coffee table in daylight",
  },
  "t1-areas": {
    src: "/images/t1-areas.jpg",
    alt: "Aerial view of Dubai Marina towers and turquoise canal lined with moored yachts",
  },
  "t1-choosing-company": {
    src: "/images/t1-choosing-company.jpg",
    alt: "Smiling professional cleaner in a dark uniform holding a spray bottle indoors",
  },
  "t1-deep-cleaning": {
    src: "/images/t1-deep-cleaning.jpg",
    alt: "Gloved hands holding a blue sponge and a spray bottle while deep cleaning a countertop",
  },
  "t1-home-cleaning": {
    src: "/images/t1-home-cleaning.jpg",
    alt: "A woman wearing yellow gloves dusting shelves in a stylish living room",
  },
  "t1-move-in": {
    src: "/images/t1-move-in.jpg",
    alt: "A couple unpacking cardboard boxes in the living room of their new apartment",
  },
  "t1-move-out": {
    src: "/images/t1-move-out.jpg",
    alt: "Empty bright apartment living room with a tiled floor and large balcony windows",
  },
  "t1-post-construction": {
    src: "/images/t1-post-construction.jpg",
    alt: "Newly fitted kitchen during renovation with tools and materials on the floor and a worker in the background",
  },
  "t1-prices": {
    src: "/images/t1-prices.jpg",
    alt: "Professional cleaner in orange overalls wringing a cloth into a bucket in a bright modern kitchen",
  },
  "t1-property-managers": {
    src: "/images/t1-property-managers.jpg",
    alt: "Modern white apartment building with an outdoor swimming pool and palm trees under a blue sky",
  },
  "t1-same-day": {
    src: "/images/t1-same-day.jpg",
    alt: "A woman vacuuming a patterned rug in a stylish living room, seen from above",
  },
  "t2-ac-duct": {
    src: "/images/t2-ac-duct.jpg",
    alt: "Technician servicing a large outdoor air-conditioning unit",
  },
  "t2-after-renovation": {
    src: "/images/t2-after-renovation.jpg",
    alt: "Industrial vacuum cleaner and renovation debris on the wooden floor of a newly renovated room during post-renovation cleaning",
  },
  "t2-apartment": {
    src: "/images/t2-apartment.jpg",
    alt: "Premium apartment living room with beige sofas, staircase and large windows",
  },
  "t2-bathroom": {
    src: "/images/t2-bathroom.jpg",
    alt: "Yellow-gloved hands spraying detergent on a walk-in shower glass panel",
  },
  "t2-carpet": {
    src: "/images/t2-carpet.jpg",
    alt: "Professional in protective gear steam-cleaning a patterned carpet",
  },
  "t2-checklist": {
    src: "/images/t2-checklist.jpg",
    alt: "Organised cleaning supplies flat lay with gloves, sponges, cloth and spray bottle",
  },
  "t2-deep-price": {
    src: "/images/t2-deep-price.jpg",
    alt: "Cleaner in orange overalls wiping glass doors in a premium open-plan kitchen and dining area",
  },
  "t2-disinfection": {
    src: "/images/t2-disinfection.jpg",
    alt: "Blue-gloved hands disinfecting a white surface with spray and a cloth",
  },
  "t2-dust": {
    src: "/images/t2-dust.jpg",
    alt: "Yellow-gloved hand dusting a round bathroom mirror and light fittings with a feather duster",
  },
  "t2-end-of-tenancy": {
    src: "/images/t2-end-of-tenancy.jpg",
    alt: "Hands handing over a set of house keys at property handover",
  },
  "t2-kitchen": {
    src: "/images/t2-kitchen.jpg",
    alt: "Gloved hand wiping a gas stove and oven control panel in a tiled kitchen",
  },
  "t2-landlord-packages": {
    src: "/images/t2-landlord-packages.jpg",
    alt: "Modern residential apartment towers against a blue sky",
  },
  "t2-mattress": {
    src: "/images/t2-mattress.jpg",
    alt: "Freshly made premium bed with white linen and cushions in a hotel-style bedroom",
  },
  "t2-mould": {
    src: "/images/t2-mould.jpg",
    alt: "Condensation droplets on glass being sprayed during bathroom humidity cleaning",
  },
  "t2-moveout-checklist": {
    src: "/images/t2-moveout-checklist.jpg",
    alt: "Inspector in a hard hat and hi-vis vest kneeling to check the skirting board and floor vent in an empty room",
  },
  "t2-moveout-price": {
    src: "/images/t2-moveout-price.jpg",
    alt: "Empty modern apartment kitchen with wood-effect worktops and white cabinets",
  },
  "t2-packages": {
    src: "/images/t2-packages.jpg",
    alt: "Professional cleaning kit with spray bottle and wooden caddy on a shelf",
  },
  "t2-post-handover": {
    src: "/images/t2-post-handover.jpg",
    alt: "Brand-new bright living room with staircase, sofa and wall-mounted television",
  },
  "t2-sofa": {
    src: "/images/t2-sofa.jpg",
    alt: "Vacuum nozzle cleaning a patterned cushion on a dark sofa",
  },
  "t2-vacant-unit": {
    src: "/images/t2-vacant-unit.jpg",
    alt: "Vacant bright apartment room with polished wood flooring and large windows",
  },
  "t2-villa": {
    src: "/images/t2-villa.jpg",
    alt: "Modern luxury villa exterior with glass balconies and landscaped frontage",
  },
  "t2-what-is-deep": {
    src: "/images/t2-what-is-deep.jpg",
    alt: "Yellow-gloved hand detail-cleaning a soapy round mirror with a sponge",
  },
  "secondary-window-cleaning": {
    src: "/images/secondary-window-cleaning.jpg",
    alt: "Cleaner in gloves wiping window shutters in a bright home",
  },
  "secondary-disinfecting": {
    src: "/images/secondary-disinfecting.jpg",
    alt: "Gloved hands spraying and wiping a white surface",
  },
  "secondary-bathroom": {
    src: "/images/secondary-bathroom.jpg",
    alt: "White bathroom with a freestanding bath and vessel sink",
  },
  "secondary-kitchen": {
    src: "/images/secondary-kitchen.jpg",
    alt: "White kitchen with an island, pendant lights and a marble splashback",
  },
  "secondary-bedroom": {
    src: "/images/secondary-bedroom.jpg",
    alt: "Calm white bedroom with a neatly made bed and bedside lamps",
  },
  "secondary-living": {
    src: "/images/secondary-living.jpg",
    alt: "Living room with a cream corner sofa and a wall clock",
  },
  "secondary-villa-terrace": {
    src: "/images/secondary-villa-terrace.jpg",
    alt: "Villa terrace with a pool, a palm tree and floor-to-ceiling glass",
  },
  "secondary-dining": {
    src: "/images/secondary-dining.jpg",
    alt: "Dining room with green velvet chairs and a round mirror",
  },
  "secondary-kitchen-island": {
    src: "/images/secondary-kitchen-island.jpg",
    alt: "Kitchen with a white island, wooden stools and black pendant lights",
  },
  "secondary-supplies": {
    src: "/images/secondary-supplies.jpg",
    alt: "Amber spray bottles and a scrubbing brush beside a sink",
  },
};

export function getImage(key: string): SiteImage {
  return images[key] ?? images["pillar"];
}
