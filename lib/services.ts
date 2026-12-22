// Search pages for each service (/services/<slug>). Plain facts only: no prices, years, guarantees or
// accreditations until the client confirms them. Wording needs the client's approval before launch.
export type ServicePage = {
  h1: string; title: string; description: string; intro: string;
  includes: string[]; cost: string[]; faqs: { q: string; a: string }[]; related: string[];
};

export const SERVICE_PAGES: Record<string, ServicePage> = {
  "repairs-and-maintenance": {
    h1: "Property repairs and maintenance in London",
    title: "Property Repairs & Maintenance London",
    description: "Property repairs and maintenance for homes, landlords and businesses in London and surrounding areas. Small jobs welcome. Request a quote.",
    intro: "Small faults become expensive when they are left. We take on everyday repairs and maintenance for homeowners, landlords and businesses, from a single sticking door to a list of jobs across a property.",
    includes: ["Doors, locks, handles and hinges", "Minor plumbing and electrical faults", "Plaster patching, sealing and making good", "Fencing, gates and external repairs", "End of tenancy repair lists", "Planned maintenance for rented and commercial property"],
    cost: ["How many jobs can be done in one visit", "Parts and materials needed", "Access, parking and working hours", "Whether it is urgent"],
    faqs: [
      { q: "Do you take on small repair jobs?", a: "Yes. No job is too small. Tell us what needs doing and we will let you know how we can help." },
      { q: "Can you work from a list of repairs?", a: "Yes. Send the full list with photos if you have them, so the right trades and materials can be planned together." },
    ],
    related: ["plumbing-and-heating", "electrical", "carpentry-and-joinery"],
  },
  "plumbing-and-heating": {
    h1: "Plumbing and heating in London",
    title: "Plumbers & Heating Engineers London",
    description: "Leaks, installations, boilers, heating works and servicing in London and surrounding areas, carried out by appropriately qualified trades.",
    intro: "From a dripping pipe to a new heating system, we arrange plumbing and heating work with appropriately qualified trades and agree the cost before work begins.",
    includes: ["Leaks, blockages and pipework repairs", "Taps, toilets, showers and radiators", "Boiler repairs, servicing and replacement", "Heating system installation and upgrades", "Hot water cylinders", "Plumbing for kitchens and bathrooms"],
    cost: ["The type and age of the system", "Whether pipework needs moving", "Parts and boiler model chosen", "Access to pipes under floors or behind walls"],
    faqs: [
      { q: "Who can work on a gas boiler?", a: "Gas work in the UK must be carried out by a Gas Safe registered engineer. Ask to see the engineer's Gas Safe card and check it covers the appliance." },
      { q: "Do landlords need a gas safety certificate?", a: "Yes. In England, landlords must have gas appliances they provide checked every 12 months and give tenants a copy of the record." },
    ],
    related: ["bathroom-fitting", "kitchen-fitting", "repairs-and-maintenance"],
  },
  "electrical": {
    h1: "Electricians in London",
    title: "Electricians London: Repairs, Rewiring & Upgrades",
    description: "Electrical repairs, fault finding, rewiring, upgrades and installations in London and surrounding areas. Request a quote.",
    intro: "We arrange electrical repairs, fault finding and installations for homes, rentals and business premises, with certification provided where required.",
    includes: ["Fault finding and repairs", "Sockets, switches and lighting", "Consumer unit replacement", "Partial and full rewiring", "Electrical work for kitchens, bathrooms and extensions", "Inspection and testing for rented property"],
    cost: ["Size of the property", "Age and condition of the existing wiring", "Whether walls and floors need opening up", "Certification and testing required"],
    faqs: [
      { q: "How often do rented homes need an electrical inspection?", a: "In England, private landlords need an Electrical Installation Condition Report at least every five years, or sooner if the report says so." },
      { q: "Does electrical work need certification?", a: "Some work in homes, such as a new circuit or consumer unit, is covered by Building Regulations (Part P) and should be certified." },
    ],
    related: ["repairs-and-maintenance", "kitchen-fitting", "renovations-and-refurbishments"],
  },
  "kitchen-fitting": {
    h1: "Kitchen fitting in London",
    title: "Kitchen Fitters London",
    description: "Complete kitchen installations in London and surrounding areas: units, worktops, plumbing, electrics and finishing, managed start to finish.",
    intro: "A new kitchen involves several trades in a tight space. We coordinate the strip out, plumbing, electrics, fitting and finishing so you are not chasing each one.",
    includes: ["Removing the old kitchen", "Units, worktops, sinks and appliances", "Plumbing and electrical alterations", "Tiling and splashbacks", "Flooring and decorating", "Waste removal"],
    cost: ["Size and layout of the kitchen", "Whether plumbing, gas or electrics move", "Units and worktop material", "Condition of walls and floor once stripped out"],
    faqs: [
      { q: "Can I supply my own units and appliances?", a: "Tell us what you have chosen or are considering when you request a quote, so the fitting can be planned around it." },
      { q: "What should I send for a kitchen quote?", a: "Photos of the current kitchen, rough measurements, any plan from your supplier and your postcode." },
    ],
    related: ["flooring", "electrical", "plumbing-and-heating"],
  },
  "bathroom-fitting": {
    h1: "Bathroom fitting in London",
    title: "Bathroom Fitters London",
    description: "Complete bathroom installations in London and surrounding areas, including plumbing, tiling, electrics and finishing. Request a quote.",
    intro: "Bathrooms fail when waterproofing and pipework are rushed. We manage the whole installation, from strip out to the final seal.",
    includes: ["Removing the old suite and tiles", "Baths, showers, basins and toilets", "Waterproofing and tiling", "Extractor fans and lighting", "Heated towel rails", "Ensuites and cloakrooms"],
    cost: ["Size of the room and amount of tiling", "Whether the layout changes", "Fittings chosen", "Hidden damp or floor damage"],
    faqs: [
      { q: "Can you move the toilet or shower?", a: "Often, yes. It depends on where the waste pipe can run and the fall it needs, which is checked before the work is priced." },
      { q: "Do bathrooms need ventilation?", a: "Yes. Good extraction prevents damp and mould, and new bathrooms need to meet Building Regulations for ventilation." },
    ],
    related: ["plumbing-and-heating", "flooring", "painting-and-decorating"],
  },
  "painting-and-decorating": {
    h1: "Painters and decorators in London",
    title: "Painters & Decorators London",
    description: "Interior and exterior painting and decorating in London and surrounding areas, for homes, rentals and business premises.",
    intro: "A lasting finish depends on preparation. We decorate single rooms, whole properties and exteriors, including turnarounds between tenancies.",
    includes: ["Walls, ceilings and woodwork", "Filling, sanding and preparation", "Exterior masonry and timber", "Wallpapering", "Repainting between tenancies", "Commercial premises"],
    cost: ["Area to be painted", "Condition of the surfaces", "Height and access for exteriors", "Whether rooms are furnished"],
    faqs: [
      { q: "Do you decorate between tenancies?", a: "Yes. Send us the date the property is empty and the date it needs to be ready." },
      { q: "Who moves the furniture?", a: "Tell us what will be in the rooms when you request a quote so it can be allowed for." },
    ],
    related: ["flooring", "carpentry-and-joinery", "repairs-and-maintenance"],
  },
  "flooring": {
    h1: "Flooring installation in London",
    title: "Flooring Fitters London: Laminate, Vinyl, LVT & Wood",
    description: "Laminate, vinyl, LVT and engineered wood flooring installation and replacement in London and surrounding areas.",
    intro: "A floor is only as good as what is under it. We remove the old covering, prepare the subfloor and fit the new one.",
    includes: ["Laminate", "Vinyl and luxury vinyl tile (LVT)", "Engineered wood", "Lifting old flooring", "Subfloor levelling and repairs", "Thresholds, trims and skirting"],
    cost: ["Floor area and room shapes", "Flooring material", "Subfloor preparation needed", "Moving furniture and disposing of old flooring"],
    faqs: [
      { q: "Which flooring suits kitchens and bathrooms?", a: "Vinyl and LVT cope well with water. Laminate and engineered wood need more care in wet rooms." },
      { q: "Do flats have rules on hard flooring?", a: "Some leases restrict hard floors or require sound insulation underneath. Check your lease before ordering." },
    ],
    related: ["carpentry-and-joinery", "painting-and-decorating", "kitchen-fitting"],
  },
  "carpentry-and-joinery": {
    h1: "Carpentry and joinery in London",
    title: "Carpenters & Joiners London",
    description: "Doors, skirting, fitted storage and general carpentry and joinery in London and surrounding areas.",
    intro: "From hanging one door to fitted storage, we take on the woodwork that makes a property look finished.",
    includes: ["Internal and external doors", "Skirting and architrave", "Fitted wardrobes, shelving and storage", "Stair and banister repairs", "Boxing in pipework", "Timber repairs"],
    cost: ["Off the shelf or made to measure", "Type of timber or board", "Condition of frames and walls", "Painting or finishing required"],
    faqs: [
      { q: "Can you build storage for awkward spaces?", a: "Yes. Alcoves and under stairs are common. Photos and rough measurements help us understand the space." },
      { q: "Do flats need fire doors?", a: "Some flats and shared houses do. If your door is a fire door, it should be replaced like for like with the correct rated door and fittings." },
    ],
    related: ["painting-and-decorating", "flooring", "repairs-and-maintenance"],
  },
  "outdoor-and-landscaping": {
    h1: "Outdoor works and landscaping in London",
    title: "Patios, Fencing, Decking & Landscaping London",
    description: "Patios, paving, fencing, decking and general outdoor improvements in London and surrounding areas.",
    intro: "We handle the practical side of gardens and outside space, from a new fence to a full patio.",
    includes: ["Patios and paving", "Fencing and gates", "Decking", "Paths and steps", "Drainage for paved areas", "Clearance and general external works"],
    cost: ["Area and access to the garden", "Materials chosen", "Ground levels and drainage", "Waste removal"],
    faqs: [
      { q: "Do I need planning permission for a fence?", a: "Often not, but height limits apply, commonly 2 metres, or 1 metre next to a highway. Listed buildings and conservation areas can differ, so check with your council." },
      { q: "Does paving a front garden need permission?", a: "It can, if the surface does not let water drain. Permeable paving usually avoids this." },
    ],
    related: ["carpentry-and-joinery", "extensions", "repairs-and-maintenance"],
  },
  "renovations-and-refurbishments": {
    h1: "Property renovation and refurbishment in London",
    title: "Property Renovation & Refurbishment London",
    description: "Home and property renovations in London and surrounding areas, with the work and trades managed from start to finish.",
    intro: "Renovations go wrong in the gaps between trades. We plan the order of work and coordinate the trades, so you have one point of contact.",
    includes: ["Whole home and flat refurbishment", "Kitchens and bathrooms", "Rewiring and replumbing", "Plastering, flooring and decorating", "Void and between tenancy refurbishment", "Commercial refurbishment"],
    cost: ["Size and age of the property", "Structural changes", "Level of finish", "Surprises found once work is opened up"],
    faqs: [
      { q: "Do you visit before quoting?", a: "If we need to see the job in person before quoting, we will arrange a visit with you." },
      { q: "Is permission needed to remove a wall?", a: "Removing a load bearing wall needs Building Regulations approval, and leasehold flats usually need the freeholder's consent too." },
    ],
    related: ["extensions", "loft-conversions", "kitchen-fitting"],
  },
  "extensions": {
    h1: "House extensions in London",
    title: "House Extension Builders London",
    description: "Single and double storey, kitchen and side extensions in London and surrounding areas. Tell us about your plans.",
    intro: "Extensions need planning, structure and finishing to line up. We coordinate the build and the trades through to completion.",
    includes: ["Single storey rear extensions", "Double storey extensions", "Kitchen extensions", "Side and side return extensions", "Internal fit out and finishing"],
    cost: ["Floor area and number of storeys", "Ground conditions, drains and foundations", "Glazing and roof design", "Access for materials and skips"],
    faqs: [
      { q: "Do I need planning permission for an extension?", a: "Some extensions fall under permitted development and others need planning permission. It depends on size, position and the property, so check with your council before building." },
      { q: "Do extensions need Building Regulations approval?", a: "Yes. Building Regulations apply even where planning permission is not needed. A shared wall may also need a party wall agreement." },
    ],
    related: ["loft-conversions", "renovations-and-refurbishments", "kitchen-fitting"],
  },
  "loft-conversions": {
    h1: "Loft conversions in London",
    title: "Loft Conversions London",
    description: "Loft conversions in London and surrounding areas, designed to create more usable space in your home. Request a quote.",
    intro: "A loft conversion can add a bedroom or workspace without losing garden. We coordinate the structure, services and finishing.",
    includes: ["Rooflight and dormer conversions", "Floor strengthening and structural steel", "Staircases", "Insulation and fire protection", "Electrics, heating and ensuites", "Plastering and decorating"],
    cost: ["Type of conversion and roof shape", "Head height", "Whether an ensuite is included", "Structural work needed"],
    faqs: [
      { q: "Is my loft suitable for conversion?", a: "Head height, roof structure and space for a staircase decide it. Around 2.2 metres from joist to ridge is a common rule of thumb." },
      { q: "Do loft conversions need approval?", a: "Building Regulations approval is required. Planning permission may also be needed, especially for flats and conservation areas." },
    ],
    related: ["extensions", "renovations-and-refurbishments", "electrical"],
  },
};
