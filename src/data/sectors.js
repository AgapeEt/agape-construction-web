// Helper — builds a gallery path array for a project folder + slug
const gallery = (folder, slug, count) =>
  Array.from({ length: count }, (_, i) =>
    `/sectors/${folder}/${slug}-${String(i + 1).padStart(2, '0')}.jpg`
  );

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
      'Typology': 'Leisure & Recreation',
      'Scope': 'Full Finishing & Stone Cladding',
      'Status': 'Completed',
      'Location': 'Ethiopia'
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
    id: 'padre-office',
    image: '/sectors/Project_02_Padre_Office_Renovation/padre-cover.jpg',
    gallery: gallery('Project_02_Padre_Office_Renovation', 'padre', 8),
    icon: 'Layout',
    title: 'Padre Office Renovation',
    description: 'A crisp commercial office renovation delivering large-format porcelain flooring, smooth painted walls, recessed LED-panel ceilings and frameless glazed partitions. The result is a bright, contemporary workspace finished to a clean corporate standard, with printed glass feature walls carrying the tenant’s branding.',
    highlights: [
      'Large-format polished porcelain floor tiling',
      'Smooth skim-plastered walls with premium paint',
      'Recessed LED-panel suspended ceilings',
      'Frameless glazed partition walls with printed graphics'
    ],
    specs: {
      'Typology': 'Commercial Office',
      'Scope': 'Interior Fit-out & Renovation',
      'Status': 'Completed',
      'Location': 'Addis Ababa'
    },
    technicalScope: [
      {
        title: 'Floor Preparation & Tiling',
        details: 'Screeding and leveling the slab before laying large-format polished porcelain tiles with minimal grout joints and dark skirting details.'
      },
      {
        title: 'Wall & Ceiling Finishing',
        details: 'Skim plastering to a smooth Level finish, recessed LED-panel ceilings and multi-coat premium paint throughout the workspace.'
      },
      {
        title: 'Glazed Partitions',
        details: 'Installing frameless glazed partition walls with slim aluminium framing and printed branded film to divide meeting and open-plan zones.'
      }
    ],
    metrics: {
      'Finish Quality': 95,
      'Surface Flatness': 94,
      'Lighting Integration': 92,
      'Handover Condition': 96
    },
    materials: [
      'Large-Format Polished Porcelain Tiles',
      'Recessed LED Panel Light Fittings',
      'Slim Aluminium & Glass Partitions',
      'Premium Low-VOC Wall Paints'
    ]
  },
  {
    id: 'gift-real-estate',
    image: '/sectors/Project_03_Gift_Real_Estate_Renovation/gift-cover.jpg',
    gallery: gallery('Project_03_Gift_Real_Estate_Renovation', 'gift', 7),
    icon: 'Columns',
    title: 'Gift Real Estate — Residential Renovation',
    description: 'A three-year full-scope residential renovation for Gift Real Estate at Ayat Phase 3 — structural works through to premium stone finishes including granite stairs, marble sills, quartz, and terrazzo. Agape delivered the complete envelope and interior package to a refined residential standard.',
    highlights: [
      'Formwork, rebar and concrete structural works',
      'HCB walls, plastering, gypsum and paint finishes',
      'Ceramic tiling, granite stairs, marble window & door sills',
      'Quartz and terrazzo premium surface finishes'
    ],
    specs: {
      'Client': 'Gift Real Estate',
      'Typology': 'Residential',
      'Scope': 'Structural & Full Finishing',
      'Period': 'Sep 2020 – Jun 2023',
      'Status': 'Completed',
      'Location': 'Ayat Phase 3, Addis Ababa'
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
    id: 'ayzon-clinic',
    image: '/sectors/Project_04_Ayzon_Boutique_Clinic/ayzon-cover.jpg',
    gallery: gallery('Project_04_Ayzon_Boutique_Clinic', 'ayzon', 10),
    icon: 'Layout',
    title: 'Ayzon Boutique Clinic',
    description: 'An interior fit-out for a boutique medical clinic, built around bespoke gypsum ceilings with curved feature bulkheads and concealed cove lighting. Agape delivered the partitioning, ceiling systems, glazing interface and premium wall finishes to create a calm, contemporary clinical environment.',
    highlights: [
      'Bespoke gypsum board ceilings with curved feature bulkheads',
      'Concealed cove and LED lighting details',
      'Metal-stud partitioning to clinical layouts',
      'Full-height glazed facade interface and paint finishes'
    ],
    specs: {
      'Typology': 'Healthcare / Clinic',
      'Scope': 'Interior Fit-out',
      'Status': 'Under Construction',
      'Location': 'Addis Ababa'
    },
    technicalScope: [
      {
        title: 'Ceiling Systems',
        details: 'Framing and boarding suspended gypsum ceilings with curved oval bulkheads and hidden cove channels for indirect lighting.'
      },
      {
        title: 'Partitioning',
        details: 'Metal-stud partition walls forming consulting rooms and circulation, insulated for acoustic privacy.'
      },
      {
        title: 'Finishing & Glazing Interface',
        details: 'Skim plastering, paint systems and neat detailing where partitions meet the full-height glazed facade.'
      }
    ],
    metrics: {
      'Ceiling Detailing': 96,
      'Finish Quality': 93,
      'Lighting Integration': 94,
      'Layout Precision': 92
    },
    materials: [
      'Gypsum Board & Curved Bulkhead Sections',
      'Concealed LED Cove Lighting',
      'Galvanized Steel Stud Framing',
      'Premium Washable Wall Paints'
    ]
  },
  {
    id: 'chaka-project',
    image: '/sectors/Project_05_Chaka_Project/chaka-cover.jpg',
    gallery: gallery('Project_05_Chaka_Project', 'chaka', 6),
    icon: 'HardHat',
    title: 'Etoile — Chaka Project',
    description: 'Works at the Chaka New Palace site in Kotebe for Etoile General Contractor — torch-applied membrane waterproofing, masonry retaining walls, manhole brick work, and full HCB packages with plastering and chiseling across the assigned structures.',
    highlights: [
      'Torch-applied membrane waterproofing systems',
      'Retaining wall masonry construction',
      'Manhole brick work and ditch works',
      'HCB installation, plastering and chiseling'
    ],
    specs: {
      'Client': 'Etoile General Contractor',
      'Typology': 'Civil & Finishing',
      'Scope': 'Waterproofing, Masonry & Block Work',
      'Period': 'Sep 2022 – Ongoing',
      'Status': 'Ongoing',
      'Location': 'Chaka New Palace, Kotebe'
    },
    technicalScope: [
      {
        title: 'Waterproofing',
        details: 'Torch-applied bituminous membrane waterproofing to below-grade slabs and wet-exposure structures across the site.'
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
    id: 'defense-project',
    image: '/sectors/Project_06_Defense_Project/defense-cover.jpg',
    gallery: gallery('Project_06_Defense_Project', 'defense', 8),
    icon: 'Layers',
    title: 'Etoile — Defense Project',
    description: 'A finishing package at the Chaka New Palace site for Etoile General Contractor — waterproofing, masonry, and a full interior finishing scope including gypsum plastering, quartz, ceramic, skirting, and terrazzo tile, completing landscaped single-storey pavilions beside the main palace grounds.',
    highlights: [
      'Membrane waterproofing and retaining wall masonry',
      'HCB installation, plastering and chiseling',
      'Gypsum plastering with quartz surface finishes',
      'Ceramic, skirting and terrazzo tile works'
    ],
    specs: {
      'Client': 'Etoile General Contractor',
      'Typology': 'Institutional Finishing',
      'Scope': 'Full Finishing Package',
      'Period': 'Jun 2023 – Apr 2025',
      'Status': 'Completed',
      'Location': 'Chaka New Palace, Kotebe'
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
    id: 'beszawit-residence',
    image: '/sectors/Project_07_Beszawit_Residence_Renovation/beszawit-cover.jpg',
    gallery: gallery('Project_07_Beszawit_Residence_Renovation', 'beszawit', 5),
    icon: 'FileCode',
    title: 'Mrs. Beszawit — Residence Renovation',
    description: 'A private residence renovation combining natural stone facade cladding with a tiled pitched roof and a generous covered porch. Agape delivered the stonework, roofing, plastering, gypsum ceilings and full interior finishing to transform the villa into a warm, contemporary family home.',
    highlights: [
      'Natural stone facade cladding to all elevations',
      'Tiled pitched roof works with timber-lined eaves',
      'Plastering and gypsum board ceilings',
      'Full interior finishing and paint systems'
    ],
    specs: {
      'Client': 'Mrs. Beszawit',
      'Typology': 'Private Residence',
      'Scope': 'Renovation & Finishing',
      'Status': 'Under Construction',
      'Location': 'Addis Ababa'
    },
    technicalScope: [
      {
        title: 'Facade Stone Cladding',
        details: 'Coursed natural stone cladding across the villa elevations with dressed corners and reveals around openings.'
      },
      {
        title: 'Roofing',
        details: 'Tiled pitched roof with hip detailing and timber-lined eaves over the entrance porch and living wings.'
      },
      {
        title: 'Interior Finishing',
        details: 'Plastering, gypsum ceilings, tiling and paint systems throughout the renovated interior.'
      }
    ],
    metrics: {
      'Stone Cladding Quality': 95,
      'Finish Quality': 94,
      'Roofing Execution': 93,
      'Client Satisfaction': 96
    },
    materials: [
      'Natural Stone Cladding',
      'Roof Tiles & Timber Eaves Lining',
      'Gypsum Board Ceiling Systems',
      'Premium Interior Paints'
    ]
  },
  {
    id: 'arada-mall',
    image: '/sectors/Project_08_Arada_Luxury_Mall/arada-cover.jpg',
    gallery: gallery('Project_08_Arada_Luxury_Mall', 'arada', 5),
    icon: 'GalleryVertical',
    title: 'Arada Luxury Mall',
    description: 'A large-scale luxury retail development beside the Adwa Museum in Piassa — a multi-level mall crowned by a triangulated space-frame glazed atrium roof. Agape’s package covers precision screed work to 2mm tolerance, gypsum systems, ceramic tiling, stone masonry, and brick work across the retail floors.',
    highlights: [
      'Screed work executed to 2mm precision',
      'HCB installation, plastering and chiseling',
      'Gypsum plastering and gypsum board systems',
      'Ceramic tiling, stone masonry and brick work'
    ],
    specs: {
      'Client': 'Arada Luxury Mall',
      'Typology': 'Retail / Mixed-Use',
      'Scope': 'Screed, Masonry & Finishing',
      'Period': 'Mar 2025 – Ongoing',
      'Status': 'Ongoing',
      'Location': 'Piassa (next to Adwa Museum)'
    },
    technicalScope: [
      {
        title: 'Precision Substrates',
        details: 'Floor screed works held to a 2mm precision tolerance for large-format retail floor finishes.'
      },
      {
        title: 'Wall & Ceiling Systems',
        details: 'HCB block work, gypsum plastering and gypsum board assemblies across retail units and atrium edges.'
      },
      {
        title: 'Feature Masonry',
        details: 'Stone masonry and brick work feature surfaces with ceramic tiling throughout the concourse.'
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
    id: 'ged-apartment',
    image: null,
    icon: 'FileCode',
    title: 'GED PLC — B+G+10 Mixed-Use Apartment',
    description: 'Newly commenced finishing package for GED PLC on a basement plus ground plus ten storey mixed-use apartment at Sealitemihiret, Jacrose — HCB installation, plastering and gypsum plastering across the residential and commercial floors.',
    highlights: [
      'HCB installation across all storeys',
      'Cement plastering package',
      'Gypsum plastering to paint-ready finish',
      'Mixed-use residential and commercial floors'
    ],
    specs: {
      'Client': 'GED PLC',
      'Typology': 'Mixed-Use (B+G+10)',
      'Scope': 'Block Work & Plastering',
      'Period': 'Sep 2025 – Ongoing',
      'Status': 'Ongoing',
      'Location': 'Sealitemihiret, Jacrose'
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
  },
  {
    id: 'yanet-dental',
    image: '/sectors/Project_10_Yanet_Dental_Renovation/yanet-cover.jpg',
    gallery: gallery('Project_10_Yanet_Dental_Renovation', 'yanet', 2),
    icon: 'Brush',
    title: 'Yanet Dental Laboratory — Renovation',
    description: 'An interior renovation and fit-out for Yanet Dental Laboratory — partitioning, gypsum ceilings, hygienic flooring, paint systems and branded signage installation, creating a clean, well-lit clinical workspace.',
    highlights: [
      'Clinical-grade partitioning and layouts',
      'Gypsum ceilings with recessed lighting',
      'Hygienic flooring and washable paint',
      'Branded dimensional signage installation'
    ],
    specs: {
      'Client': 'Yanet Dental Laboratory',
      'Typology': 'Dental Laboratory',
      'Scope': 'Interior Renovation & Fit-out',
      'Status': 'Completed',
      'Location': 'Addis Ababa'
    },
    technicalScope: [
      {
        title: 'Partitioning & Layout',
        details: 'Forming lab and consulting zones with metal-stud partitions to a hygienic clinical layout.'
      },
      {
        title: 'Ceilings & Lighting',
        details: 'Suspended gypsum ceilings with recessed fittings for bright, shadow-free working light.'
      },
      {
        title: 'Finishes & Signage',
        details: 'Washable paint systems, hygienic flooring and installation of the dimensional branded signage.'
      }
    ],
    metrics: {
      'Finish Quality': 94,
      'Hygiene Standard': 95,
      'Lighting Quality': 93,
      'Handover Condition': 96
    },
    materials: [
      'Metal-Stud Partition Systems',
      'Gypsum Ceiling Boards',
      'Hygienic Flooring & Washable Paints',
      'Dimensional Signage Lettering'
    ]
  },
  {
    id: 'waryt-building',
    image: '/sectors/Project_11_Waryt_Building/waryt-cover.jpg',
    gallery: gallery('Project_11_Waryt_Building', 'waryt', 3),
    icon: 'Layout',
    title: 'Nasew Real Estate — Waryt Building (G+14)',
    description: 'High-rise finishing works on the 14-storey Waryt Building at Lebu Mebrat for Nasew Real Estate — full HCB installation, plastering, chiseling, and gypsum plastering across all floors of the reinforced-concrete tower.',
    highlights: [
      'HCB block installation across 14 storeys',
      'Cement plastering to high-rise tolerances',
      'Chiseling and surface preparation works',
      'Full gypsum plastering package'
    ],
    specs: {
      'Client': 'Nasew Real Estate',
      'Typology': 'High-Rise Residential (G+14)',
      'Scope': 'Block Work & Plastering',
      'Period': 'Apr 2021 – Jun 2023',
      'Status': 'Completed',
      'Location': 'Lebu Mebrat, Addis Ababa'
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
  }
];
