export const sectorsData = [
  {
    id: 'club-house',
    image: '/sectors/Project_01_Club_House/clubhouse-cover.jpg',
    gallery: Array.from({ length: 16 }, (_, i) =>
      `/sectors/Project_01_Club_House/facades-${String(i + 1).padStart(2, '0')}.jpg`
    ),
    icon: 'FileCode',
    title: 'Club House',
    description: 'The club house pairs warm natural sandstone masonry with a floating dark roof canopy carried on a slender steel structure, framing an infinity-edge pool at the heart of the resort. Full-height glazed elevations open the lounge onto the pool terrace, where large-format porcelain paving runs edge to edge between stone-lined landscape borders. Agape executed the complete finishing package — the sandstone cladding envelope, plastering, gypsum board ceilings, ceramic works, steel roof structure, and the paint systems inside and out — delivering a leisure destination that glows like a lantern above the water after dark.',
    highlights: [
      'Natural sandstone masonry cladding across all elevations',
      'Steel-structure floating roof canopy with cantilevered eaves',
      'Infinity pool terrace with large-format porcelain paving',
      'Complete interior finishing — plaster, gypsum board, ceramic and paint'
    ],
    specs: {
      'Project Title': 'Club House',
      'Client': 'Rama Construction — Itaca Textile',
      'Typology': 'Leisure & Recreation',
      'Scope': 'Full Finishing & Stone Cladding',
      'Status': 'Completed',
      'Year': '2017 – 2018',
      'Location': 'Ashegoda, Mekele'
    },
    technicalScope: [
      {
        title: 'Sandstone Cladding Envelope',
        details: 'Coursed natural sandstone masonry laid across the perimeter walls and both principal elevations, with dressed reveals at doorways and full-height wall openings.'
      },
      {
        title: 'Steel Roof Structure',
        details: 'Fabricating and erecting the slender steel columns and cantilevered roof plate that float above the glazed upper lounge, finished with a continuous dark fascia and soffit.'
      },
      {
        title: 'Pool Terrace & Paving',
        details: 'Laying large-format porcelain terrace paving around the infinity pool with stone-edged landscape kerbs, integrated deck lighting, and falls to concealed drainage.'
      },
      {
        title: 'Interior Finishing Package',
        details: 'Plastering, gypsum board ceilings, ceramic works and full paint systems across the lounge, guest wings and service areas.'
      }
    ],
    metrics: {
      'Stone Cladding Quality': 96,
      'Finish Quality': 95,
      'Steel Structure Execution': 93,
      'Client Satisfaction': 97
    },
    materials: [
      'Natural Sandstone Cladding Blocks',
      'Structural Steel Roof Sections',
      'Large-Format Porcelain Terrace Paving',
      'Gypsum Board & Premium Paint Systems'
    ]
  },
  {
    id: 'drywall-plastering',
    image: '/sectors/Project_02_Drywall_Plastering/sector-drywall.png',
    icon: 'Layers',
    title: 'Drywall & Architectural Plastering',
    description: 'We deliver smooth surfaces and durable wall systems. This includes high-grade drywall systems, acoustic partitions, and luxury plaster finishes like Venetian stucco and micro-cement.',
    highlights: [
      'Level 5 finish standard (highest industry rating for smooth walls)',
      'Metal stud partitioning systems with high sound-absorption insulation',
      'Venetian plaster, micro-cement, and customized textured wall panels',
      'Moisture-resistant plasterboard installations for wet zones'
    ],
    specs: {
      'Surface Smoothness': 'Class A / Level 5',
      'Sound Isolation': 'Up to 52 dB STC',
      'Impact Resistance': 'Heavy Duty (ASTM C1629)',
      'Fire Resistance': 'Up to 2 Hours (UL rated)'
    },
    technicalScope: [
      {
        title: 'Substructure Framing',
        details: 'Precision installation of heavy-gauge galvanized steel metal tracks and studs, aligned using advanced laser levels to ensure perfectly plumb walls.'
      },
      {
        title: 'Insulation & boarding',
        details: 'Fitting acoustic and thermal mineral wool insulation followed by high-density, impact-resistant, or moisture-resistant gypsum boards.'
      },
      {
        title: 'Jointing & Skimming',
        details: 'Multi-stage joint taping, compound application, and full-surface skim coating to achieve an absolute Level 5 finish ready for paint.'
      }
    ],
    metrics: {
      'Soundproofing': 95,
      'Durability': 90,
      'Thermal Resistance': 85,
      'Precision Finish': 98
    },
    materials: [
      'High-Density Gypsum Boards (Knauf / Gyproc)',
      'Galvanized Steel Studs (0.6mm thickness)',
      'Acoustic Mineral Wool (Rockwool 80kg/m³)',
      'Premium Italian Venetian Stucco & Micro-cement'
    ]
  },
  {
    id: 'gift-real-estate-renovation',
    image: '/sectors/Project_03_Gift_Real_Estate_Renovation/sector-flooring.png',
    icon: 'Columns',
    title: 'Gift Real Estate — Residential Renovation',
    description: 'A three-year full-scope residential renovation for Gift Real Estate at Ayat Phase 3 — structural works through to premium stone finishes including granite stairs, marble sills, quartz, and terrazzo.',
    highlights: [
      'Formwork, rebar and concrete structural works',
      'HCB walls, plastering, gypsum and paint finishes',
      'Ceramic tiling, granite stairs, marble window & door sills',
      'Quartz and terrazzo premium surface finishes'
    ],
    specs: {
      'Client': 'Gift Real Estate',
      'Location': 'Ayat Phase 3, Addis Ababa',
      'Period': 'Sep 2020 – Jun 2023',
      'Status': 'Completed'
    },
    technicalScope: [
      {
        title: 'Structural Works',
        details: 'Formwork, rebar and concrete execution followed by HCB block walls across the residential blocks.'
      },
      {
        title: 'Wall & Ceiling Finishing',
        details: 'Full plastering, gypsum works and multi-coat paint systems to a uniform residential-grade finish.'
      },
      {
        title: 'Premium Stone Package',
        details: 'Granite stair treads, marble window and door sills, quartz surfaces, terrazzo and ceramic floor tiling.'
      }
    ],
    metrics: {
      'Finish Quality': 95,
      'Scope Coverage': 92,
      'Material Grade': 94,
      'Client Satisfaction': 96
    },
    materials: [
      'Granite Stair Treads & Marble Sills',
      'Quartz & Terrazzo Surface Finishes',
      'Ceramic Floor & Wall Tiles',
      'Gypsum & Premium Paint Systems'
    ]
  },
  {
    id: 'nasew-waryt-building',
    image: null,
    icon: 'Layout',
    title: 'Nasew Real Estate — Waryt Building (G+14)',
    description: 'High-rise finishing works on the 14-storey Waryt Building at Lebu Mebrat for Nasew Real Estate — full HCB installation, plastering, chiseling, and gypsum plastering across all floors.',
    highlights: [
      'HCB block installation across 14 storeys',
      'Cement plastering to high-rise tolerances',
      'Chiseling and surface preparation works',
      'Full gypsum plastering package'
    ],
    specs: {
      'Client': 'Nasew Real Estate',
      'Location': 'Lebu Mebrat, Addis Ababa',
      'Period': 'Apr 2021 – Jun 2023',
      'Status': 'Completed'
    },
    technicalScope: [
      {
        title: 'Block Work',
        details: 'HCB installation floor by floor across the G+14 tower, coordinated with the structural programme.'
      },
      {
        title: 'Plastering Package',
        details: 'Cement plastering with chiseling and preparation to keep tolerances consistent at height.'
      },
      {
        title: 'Gypsum Finishing',
        details: 'Interior gypsum plastering to a paint-ready surface throughout the residential floors.'
      }
    ],
    metrics: {
      'Finish Quality': 93,
      'Schedule Adherence': 91,
      'High-Rise Execution': 95,
      'Client Satisfaction': 94
    },
    materials: [
      'Hollow Concrete Blocks (HCB)',
      'Cement Plaster Systems',
      'Gypsum Plaster Finishes',
      'Surface Preparation Tooling'
    ]
  },
  {
    id: 'etoile-chaka-project',
    image: null,
    icon: 'HardHat',
    title: 'Etoile General Contractor — Chaka Project',
    description: 'Ongoing works at the Chaka New Palace site in Kotebe for Etoile General Contractor — membrane waterproofing, masonry retaining walls, manhole brick work, and full HCB packages.',
    highlights: [
      'Membrane waterproofing systems',
      'Retaining wall masonry construction',
      'Manhole brick work and ditch works',
      'HCB installation, plastering and chiseling'
    ],
    specs: {
      'Client': 'Etoile General Contractor',
      'Location': 'Chaka New Palace, Kotebe',
      'Period': 'Sep 2022 – Ongoing',
      'Status': 'Ongoing'
    },
    technicalScope: [
      {
        title: 'Waterproofing',
        details: 'Membrane waterproofing applied to below-grade and wet-exposure structures across the site.'
      },
      {
        title: 'Masonry Structures',
        details: 'Stone masonry retaining walls and manhole brick work built to civil specifications.'
      },
      {
        title: 'Block & Plaster Package',
        details: 'HCB installation with plastering and chiseling across the assigned structures.'
      }
    ],
    metrics: {
      'Waterproofing Integrity': 96,
      'Masonry Quality': 93,
      'Site Coordination': 92,
      'Safety Compliance': 95
    },
    materials: [
      'Bituminous Waterproofing Membranes',
      'Masonry Stone & Mortar Systems',
      'Clay Brick (Manhole Works)',
      'Hollow Concrete Blocks (HCB)'
    ]
  },
  {
    id: 'etoile-defense-project',
    image: '/sectors/Project_06_Etoile_Defense_Project/sector-ceiling.png',
    icon: 'Layers',
    title: 'Etoile — Defense Project',
    description: 'Two-year finishing package at the Chaka New Palace site — waterproofing, masonry, and a full interior finishing scope including gypsum plastering, quartz, ceramic, skirting, and terrazzo tile.',
    highlights: [
      'Membrane waterproofing and retaining wall masonry',
      'HCB installation, plastering and chiseling',
      'Gypsum plastering with quartz surface finishes',
      'Ceramic, skirting and terrazzo tile works'
    ],
    specs: {
      'Client': 'Etoile General Contractor',
      'Location': 'Chaka New Palace, Kotebe',
      'Period': 'Jun 2023 – Apr 2025',
      'Status': 'Completed'
    },
    technicalScope: [
      {
        title: 'Civil & Waterproofing',
        details: 'Membrane waterproofing, manhole brick work and masonry retaining walls across the project zone.'
      },
      {
        title: 'Wall Systems',
        details: 'HCB installation, cement and gypsum plastering with chiseling and surface preparation.'
      },
      {
        title: 'Interior Finishes',
        details: 'Quartz surfaces, ceramic tiling, skirting details and terrazzo tile floors to specification.'
      }
    ],
    metrics: {
      'Finish Quality': 95,
      'Scope Breadth': 94,
      'Schedule Adherence': 92,
      'Specification Compliance': 96
    },
    materials: [
      'Bituminous Waterproofing Membranes',
      'Gypsum Plaster Systems',
      'Quartz & Ceramic Finishes',
      'Terrazzo Floor Tiles'
    ]
  },
  {
    id: 'etoile-defense-daycare',
    image: '/sectors/Project_07_Etoile_Defense_Daycare/sector-painting.png',
    icon: 'Brush',
    title: 'Defense Project — Daycare Facility',
    description: 'A complete fit-out of the daycare facility at the Chaka New Palace site — electrical works, cementitious waterproofing, ceramic finishes, gypsum plastering, and full decorative paint work.',
    highlights: [
      'Electrical installation works',
      'Cementitious waterproofing in wet areas',
      'Ceramic tiling throughout',
      'Gypsum plastering and decorative paint work'
    ],
    specs: {
      'Client': 'Etoile General Contractor',
      'Location': 'Chaka New Palace, Kotebe',
      'Period': 'Jun 2023 – Apr 2025',
      'Status': 'Completed'
    },
    technicalScope: [
      {
        title: 'Services Installation',
        details: 'Electrical works coordinated with the finishing programme for a child-safe facility.'
      },
      {
        title: 'Wet Area Protection',
        details: 'Cementitious waterproofing to sanitary and wet zones before ceramic installation.'
      },
      {
        title: 'Decorative Finishing',
        details: 'Gypsum plastering and multi-coat paint work to bright, durable, washable finishes.'
      }
    ],
    metrics: {
      'Finish Quality': 94,
      'Safety Standards': 97,
      'Washability & Durability': 93,
      'Handover Condition': 96
    },
    materials: [
      'Cementitious Waterproofing Compounds',
      'Ceramic Wall & Floor Tiles',
      'Gypsum Plaster Systems',
      'Washable Low-VOC Paints'
    ]
  },
  {
    id: 'arada-luxury-mall',
    image: '/sectors/Project_08_Arada_Luxury_Mall/sector-joinery.png',
    icon: 'GalleryVertical',
    title: 'Arada Luxury Mall',
    description: 'Ongoing luxury retail fit-out beside the Adwa Museum in Piassa — precision screed work to 2mm tolerance, gypsum systems, ceramic tiling, stone masonry, and brick work.',
    highlights: [
      'Screed work executed to 2mm precision',
      'HCB installation, plastering and chiseling',
      'Gypsum plastering and gypsum board systems',
      'Ceramic tiling, stone masonry and brick work'
    ],
    specs: {
      'Client': 'Arada Luxury Mall',
      'Location': 'Piassa (next to Adwa Museum)',
      'Period': 'Mar 2025 – Ongoing',
      'Status': 'Ongoing'
    },
    technicalScope: [
      {
        title: 'Precision Substrates',
        details: 'Floor screed works held to a 2mm precision tolerance for large-format retail floor finishes.'
      },
      {
        title: 'Wall & Ceiling Systems',
        details: 'HCB block work, gypsum plastering and gypsum board assemblies across retail units.'
      },
      {
        title: 'Feature Masonry',
        details: 'Stone masonry and brick work feature surfaces with ceramic tiling throughout.'
      }
    ],
    metrics: {
      'Precision Tolerance': 98,
      'Finish Quality': 95,
      'Retail-Grade Detailing': 94,
      'Site Coordination': 92
    },
    materials: [
      'Self-Leveling Screed (2mm tolerance)',
      'Gypsum Board & Plaster Systems',
      'Ceramic & Stone Masonry Finishes',
      'Facing Brick Work'
    ]
  },
  {
    id: 'ged-mixed-use-apartment',
    image: null,
    icon: 'FileCode',
    title: 'GED PLC — B+G+10 Mixed-Use Apartment',
    description: 'Newly commenced finishing package for GED PLC on a basement plus ground plus ten storey mixed-use apartment at Sealitemihiret, Jacrose — HCB installation, plastering and gypsum plastering.',
    highlights: [
      'HCB installation across all storeys',
      'Cement plastering package',
      'Gypsum plastering to paint-ready finish',
      'Mixed-use residential and commercial floors'
    ],
    specs: {
      'Client': 'GED PLC',
      'Location': 'Sealitemihiret, Jacrose',
      'Period': 'Sep 2025 – Ongoing',
      'Status': 'Ongoing'
    },
    technicalScope: [
      {
        title: 'Block Work',
        details: 'HCB installation coordinated floor by floor across the B+G+10 structure.'
      },
      {
        title: 'Plastering',
        details: 'Cement plastering to walls and soffits with consistent tolerances at each level.'
      },
      {
        title: 'Gypsum Finishing',
        details: 'Interior gypsum plastering delivering a smooth, paint-ready finish for fit-out.'
      }
    ],
    metrics: {
      'Finish Quality': 93,
      'Programme Alignment': 92,
      'High-Rise Execution': 94,
      'Safety Compliance': 95
    },
    materials: [
      'Hollow Concrete Blocks (HCB)',
      'Cement Plaster Systems',
      'Gypsum Plaster Finishes',
      'Laser-Levelled Setting-Out Tools'
    ]
  }
];
