/* Study guides, part C (binder and notes events). page 1 = quick reference for the front of the binder;
   page 0 = shown on the site only. */
window.GUIDES = window.GUIDES || {};
Object.assign(window.GUIDES, {

  circuitlab: {
    what: 'Quick Reference',
    summary: 'Know the circuit laws cold, set up the math the same way every time, and recognize symbols, gates and the people behind electricity. Notes of any size are allowed, so build a binder you can search fast.',
    sections: [
      { id: 'ohm', title: 'Current, voltage, resistance and Ohm\'s law', page: 1,
        must: 'V = I x R. Know every unit and how to rearrange it.',
        blocks: [
          ['t', ['Quantity', 'Unit', 'Symbol'],
            ['Voltage', 'volt (V)', 'V'],
            ['Current', 'ampere (A)', 'I'],
            ['Resistance', 'ohm (Ω)', 'R'],
            ['Power', 'watt (W)', 'P'],
            ['Energy', 'joule (J)', 'E']],
          ['b', '**Ohm\'s law:** V = IR, so I = V/R and R = V/I.',
            '**Prefixes:** kilo 10^3, milli 10^-3, micro 10^-6, mega 10^6.',
            '**AC vs DC:** DC flows one way (batteries). AC reverses (wall outlets). The "war of the currents" was Edison (DC) vs Tesla and Westinghouse (AC).']
        ] },
      { id: 'series', title: 'Series and parallel circuits', page: 1,
        must: 'Series: resistances add and current is the same. Parallel: voltage is the same and currents add.',
        blocks: [
          ['t', ['', 'Series', 'Parallel'],
            ['Current', 'Same everywhere', 'Splits, then adds'],
            ['Voltage', 'Splits', 'Same on each branch'],
            ['Resistance', 'R1 + R2 + ...', '1/R = 1/R1 + 1/R2'],
            ['One bulb out', 'All go out', 'Others stay on']],
          ['b', 'Two equal resistors in parallel: half. Two different: product over sum (R1 x R2) / (R1 + R2).']
        ] },
      { id: 'power', title: 'Power and energy', page: 1,
        must: 'P = IV = I^2 R = V^2 / R, and energy = power x time.',
        blocks: [
          ['b', '**Power:** P = IV. **Energy:** E = Pt (joules if t in seconds, kWh for bills).',
            'Brighter bulb = more power. In series the bigger resistor gets more power; in parallel the smaller one does.']
        ] },
      { id: 'static', title: 'Static electricity and Coulomb\'s law', page: 2,
        must: 'Like charges repel; force falls with the square of distance.',
        blocks: [
          ['b', '**Coulomb:** F = kq1q2 / r^2, k = 9 x 10^9. Double the distance and force is 1/4.',
            'Charging: friction, contact, induction. Conductors move charge freely; insulators do not.']
        ] },
      { id: 'devices', title: 'Switches, fuses, breakers, diodes and LEDs', page: 2,
        must: 'A fuse breaks the circuit when current is too high; a diode passes current one way.',
        blocks: [
          ['b', '**Battery symbol:** a long line (positive) and a short line (negative). **Resistor:** zigzag.',
            '**Fuse:** a wire that melts at too much current. **Breaker:** a switch that trips and can be reset.',
            '**Diode and LED:** current flows only in one direction. An LED needs a resistor to limit current.']
        ] },
      { id: 'logic', title: 'Logic gates and binary', page: 2,
        must: 'AND needs both inputs; OR needs one; NOT flips.',
        blocks: [
          ['t', ['A', 'B', 'AND', 'OR', 'NAND', 'XOR'],
            ['0', '0', '0', '0', '1', '0'],
            ['0', '1', '0', '1', '1', '1'],
            ['1', '0', '0', '1', '1', '1'],
            ['1', '1', '1', '1', '0', '0']],
          ['b', '**De Morgan:** NOT(A AND B) = NOT A OR NOT B. **Binary:** 1, 2, 4, 8, 16. 101 = 5.']
        ] }
    ]
  },

  dynamicplanet: {
    what: 'Quick Reference',
    summary: 'This year is Earth\'s fresh waters: where it is, how it moves, what it carves and leaves behind, and how climate and geology control it. Expect maps, graphs and landform ID, and fill-in answers that need exact spelling.',
    sections: [
      { id: 'cycle', title: 'Hydrologic cycle and water budgets', page: 1,
        must: 'Water moves between ocean, air, ice, land and groundwater; residence time = volume / flow.',
        blocks: [
          ['b', '**Processes:** evaporation, transpiration, condensation, precipitation, runoff, infiltration, percolation, sublimation.',
            '**Water budget:** precipitation = evapotranspiration + runoff + change in storage.',
            '**Residence time** = volume / flux. About 97% of Earth\'s water is salty; of fresh water, most is in ice, then groundwater.']
        ] },
      { id: 'climate', title: 'Climate controls on fresh water', page: 1,
        must: 'Temperature, air circulation and mountains decide where rain and snow fall.',
        blocks: [
          ['b', '**Orographic lift:** air rises over mountains, cools, rains on the windward side. The leeward side is a **rain shadow**.',
            '**Monsoons, ENSO, jet streams** and ocean currents shift rainfall. Snowpack is stored fresh water that melts in spring.']
        ] },
      { id: 'basin', title: 'Drainage basins and stream networks', page: 1,
        must: 'A basin collects all the water that drains to one outlet.',
        blocks: [
          ['b', '**Divide** separates basins. **Stream order:** two same-order streams join to make the next order. **Drainage patterns:** dendritic (branching), radial, trellis, rectangular.',
            '**Drainage density** is stream length divided by basin area.']
        ] },
      { id: 'fluvial', title: 'Stream sediment, channels and landforms', page: 1,
        must: 'Fast water erodes, slow water deposits; meanders and deltas record that balance.',
        blocks: [
          ['t', ['Landform', 'Where and why'],
            ['Cut bank', 'Outside of a bend, fast water erodes'],
            ['Point bar', 'Inside of a bend, slow water deposits'],
            ['Oxbow lake', 'Cut-off meander loop'],
            ['Natural levee', 'Ridge of flood sediment beside channel'],
            ['Floodplain', 'Flat valley floor flooded'],
            ['Delta', 'Fan where river enters standing water'],
            ['Alluvial fan', 'Fan where mountain stream hits flat land'],
            ['Knickpoint', 'Sudden steepening, like a waterfall']],
          ['b', '**Loads:** bed load (rolls), suspended load (floats), dissolved load. **Sinuosity** = channel length / valley length. **Braided** = many shifting channels with lots of sediment.']
        ] },
      { id: 'flood', title: 'Streamflow and floods', page: 2,
        must: 'Hydrographs show how fast a stream rises and falls after rain.',
        blocks: [
          ['b', '**Discharge** Q = area x velocity. A **100-year flood** has a 1% chance in any year. **Lag time** is between peak rain and peak flow; urban areas have short lag and high peaks.']
        ] },
      { id: 'ground', title: 'Groundwater and karst', page: 2,
        must: 'Porosity is the empty space; permeability is how well water moves.',
        blocks: [
          ['b', '**Water table:** top of the saturated zone. **Aquifer:** rock that yields water. **Confined** aquifers lie between impermeable layers (artesian pressure).',
            '**Karst:** acidic water dissolves limestone into sinkholes, caves and springs. **Darcy:** flow is proportional to permeability and slope.']
        ] },
      { id: 'lakes', title: 'Lakes and wetlands', page: 2,
        must: 'Lakes stratify and turn over; wetlands filter and store water.',
        blocks: [
          ['b', '**Stratification:** warm epilimnion on top, thermocline, cold hypolimnion. Water is densest near 4 C, so lakes turn over in spring and fall.',
            '**Origins:** glacial, tectonic, volcanic, oxbow. **Eutrophic** lakes are nutrient rich with algae; **oligotrophic** lakes are clear.']
        ] },
      { id: 'record', title: 'Geologic record of water', page: 2,
        must: 'Sediment and landforms record past water flow.',
        blocks: [
          ['b', 'Mud cracks (drying), ripple marks and cross-bedding (flowing water), channel deposits and terraces, lake sediments (varves), evaporites (dried lakes).']
        ] }
    ]
  },

  meteorology: {
    what: 'Quick Reference',
    summary: 'This year is severe weather and storms: thunderstorms, tornadoes, hurricanes, derechos and winter storms. At least half of the test uses data like radar, station models, hodographs and Stuve diagrams, so practice reading them. Your binder needs a US map with state names.',
    sections: [
      { id: 'scales', title: 'Scales and definitions', page: 1, topic: 'factors',
        must: 'Know the EF scale, the Saffir-Simpson scale and how to tell a watch from a warning.',
        blocks: [
          ['t', ['EF', 'Gust (mph)', 'Cat', 'Wind (mph)'],
            ['EF0', '65 to 85', '1', '74 to 95'],
            ['EF1', '86 to 110', '2', '96 to 110'],
            ['EF2', '111 to 135', '3 (major)', '111 to 129'],
            ['EF3', '136 to 165', '4', '130 to 156'],
            ['EF4', '166 to 200', '5', '157 or more'],
            ['EF5', 'over 200', '', '']],
          ['b', '**Severe thunderstorm:** winds 58 mph or more and/or hail 1 inch or more. **Watch:** conditions are favorable. **Warning:** happening or about to.',
            '**Blizzard:** winds 35 mph or more and visibility under 1/4 mile for 3 hours. **Derecho:** long-lived line of damaging straight-line winds.',
            '**Storm surge** is water pushed ashore by a hurricane; it depends on wind, pressure, coast shape and tide.']
        ] },
      { id: 'tools', title: 'Observation technologies', page: 1,
        must: 'Know what each tool measures.',
        blocks: [
          ['b', '**ASOS and mesonets:** surface stations. **Radiosonde:** balloon measuring temperature, humidity, wind. **Buoys, aircraft.**',
            '**Satellite:** visible (clouds in daytime), infrared (cloud-top temperature, day and night; colder = higher), water vapor (moisture in the mid and upper air).',
            '**Radar reflectivity:** rain and hail intensity (dBZ). **Velocity:** green toward the radar, red away. **Correlation coefficient:** low values flag debris (tornado debris ball).',
            '**Features:** hook echo, bow echo, tornadic vortex signature (TVS), debris ball.']
        ] },
      { id: 'data', title: 'Reading weather data', page: 2,
        must: 'Decode METAR, interpret hodographs and Stuve diagrams, and use models carefully.',
        blocks: [
          ['b', '**METAR** 28012G20KT: wind from 280 degrees at 12 knots, gusting 20. 10SM = 10 miles visibility. FEW040 = few clouds at 4000 ft. 08/M02 = temperature 8 C, dew point minus 2 C. A3002 = 30.02 inHg.',
            '**Hodograph:** wind speed and direction at each height; a long, curved path means strong shear.',
            '**Stuve:** if a lifted parcel stays warmer than the environment, it is unstable and keeps rising. Dry adiabatic rate is 9.8 C/km; moist is about 6 C/km.',
            '**Models:** compare several runs with observations.']
        ] },
      { id: 'factors', title: 'What makes severe weather', page: 2,
        must: 'Moisture, instability, lift and wind shear.',
        blocks: [
          ['b', '**Ingredients:** warm moist air, instability, a lifting trigger (fronts, drylines), shear.',
            '**Dryline:** moist/dry boundary on the Plains. **Atmospheric river:** narrow band of moisture. **Jet stream** supplies lift and shear.',
            '**Lake effect:** cold air over warm open lake water. **Nor\'easter:** coastal storm with heavy snow and wind. **Ice storm:** freezing rain.']
        ] },
      { id: 'clouds', title: 'Clouds and storm types', page: 2,
        must: 'Know cloud features and storm types.',
        blocks: [
          ['b', '**Cumulonimbus** has an anvil top. **Mammatus:** pouches under an anvil. **Shelf cloud:** arc on the leading edge. **Wall cloud:** lowered rotating base under a supercell.',
            '**Types:** single cell, multicell, squall line, supercell. **Lightning:** ice crystals, graupel and supercooled water collide in strong updrafts.',
            '**Hurricane life cycle:** invest, depression, tropical storm, hurricane, major hurricane. Parts: eye, eyewall, spiral bands.']
        ] },
      { id: 'cases', title: 'Historic events on the list', page: 2, topic: 'factors',
        must: 'You do not memorize them, but know the types.',
        blocks: [
          ['b', '**Hurricanes:** Galveston 1900, Andrew 1992, Katrina 2005, Sandy 2012, Ida 2021, Ian 2022, Hilary 2023, Helene 2024, Erin 2025, Melissa 2025.',
            '**Others:** Blizzard of 1888, Dust Bowl, Xenia tornado 1974, April 2011 tornado outbreaks, Great Flood of 1993, Storm of the Century 1993.']
        ] }
    ]
  },

  remotesensing: {
    what: 'Quick Reference',
    summary: 'This year is observing Earth from space. About a third of the test is concepts (light, sensors, orbits, resolution) and two thirds is reading images and data from named satellites. Practice interpreting false-color images and radar.',
    sections: [
      { id: 'light', title: 'Properties of light', page: 1,
        must: 'Know the spectrum, c = wavelength x frequency, and Wien\'s law.',
        blocks: [
          ['b', '**Spectrum (long to short wavelength):** radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Visible is about 400 to 700 nm.',
            '**Wave equation:** c = λν (c = 3 x 10^8 m/s). Longer wavelength, lower frequency.',
            '**Wien:** hotter objects peak at shorter wavelength, λmax = b / T (b = 2.9 x 10^-3 m K). **Stefan-Boltzmann:** power rises with T^4. **Inverse square:** double the distance, a quarter of the irradiance.',
            '**Snell:** n1 sin θ1 = n2 sin θ2; light bends toward the normal in a denser material.',
            '**Reflection, absorption, scattering, polarization.** Healthy plants reflect near-infrared and absorb red.']
        ] },
      { id: 'sensors', title: 'Passive and active sensors', page: 1,
        must: 'Passive uses existing light or heat; active sends its own signal.',
        blocks: [
          ['b', '**Passive:** optical (UV, visible, near and shortwave IR) and thermal IR.',
            '**Active:** radar backscatter, synthetic aperture radar (SAR), interferometric SAR (InSAR) for ground motion, radar altimetry.',
            '**Radar altimetry range** = c x t / 2 (t is round trip). Smooth water looks dark in radar, rough surfaces bright.']
        ] },
      { id: 'orbits', title: 'Satellite orbits', page: 1,
        must: 'Match the orbit to its job.',
        blocks: [
          ['t', ['Orbit', 'Altitude', 'Use'],
            ['Low Earth (LEO)', '160 to 2000 km', 'Landsat, Sentinel, Terra'],
            ['Medium Earth (MEO)', '2000 to 35,786 km', 'Navigation (GPS)'],
            ['Geostationary', '35,786 km, equator', 'GOES weather']],
          ['b', '**Polar** orbits cross the poles and scan the whole Earth; **sun-synchronous** orbits pass at the same local time. **Geosynchronous** matches Earth\'s rotation; geostationary is also over the equator. **Kepler\'s third law:** higher orbit, longer period (P^2 is proportional to a^3).']
        ] },
      { id: 'resolution', title: 'Image resolution', page: 1,
        must: 'Four kinds: spatial, temporal, spectral, radiometric.',
        blocks: [
          ['b', '**Spatial:** ground size of a pixel (Landsat 30 m). **Temporal:** revisit time (Landsat 16 days). **Spectral:** number and width of bands. **Radiometric:** sensitivity and signal-to-noise.']
        ] },
      { id: 'images', title: 'Interpreting images and satellites', page: 2,
        must: 'Know the satellite list and common band combinations.',
        blocks: [
          ['t', ['Satellite', 'Note'],
            ['Landsat 5-9', '30 m, 16 days; OLI/TM/ETM+'],
            ['Sentinel-2', '10 m optical, about 5 days'],
            ['Sentinel-1', 'Radar (SAR)'],
            ['Terra', 'MODIS (daily), ASTER'],
            ['SRTM', 'Radar elevation (DEM)'],
            ['ECOSTRESS', 'Thermal IR, plant stress'],
            ['GOES', 'Geostationary weather']],
          ['b', '**Natural color:** water dark blue, vegetation green. **Color infrared:** near-IR shown as red, so healthy vegetation is bright red and water is dark. Shortwave IR shows burn scars and moisture. Thermal IR shows surface temperature.']
        ] }
    ]
  },

  rocksminerals: {
    what: 'Quick Reference',
    summary: 'You identify rocks and minerals from the 2027 National List and describe them by properties. Between 30% and 50% of points are identification; the rest is concepts, graphs and data. Keep your annotated National List with your binder.',
    sections: [
      { id: 'minerals', title: 'Mineral properties and identification', page: 1,
        must: 'A mineral is natural, inorganic, solid, with a definite composition and crystal structure.',
        blocks: [
          ['t', ['Mohs', 'Mineral', 'Test'],
            ['1', 'Talc', 'Very soft'],
            ['2', 'Gypsum', 'Fingernail 2.5'],
            ['3', 'Calcite', 'Copper coin 3.5'],
            ['4', 'Fluorite', ''],
            ['5', 'Apatite', 'Glass 5.5'],
            ['6', 'Orthoclase', 'Steel file 6.5'],
            ['7', 'Quartz', ''],
            ['8-10', 'Topaz, corundum, diamond', 'Hardest']],
          ['b', '**Properties:** color, streak (powder color), luster (metallic vs nonmetallic), hardness, cleavage vs fracture, specific gravity, tenacity.',
            '**Other:** calcite fizzes in acid, magnetite is magnetic, halite tastes salty (do not taste on the test).']
        ] },
      { id: 'igneous', title: 'Igneous rocks', page: 1,
        must: 'Slow cooling makes big crystals; fast cooling makes small ones.',
        blocks: [
          ['t', ['Silica', 'Intrusive', 'Extrusive'],
            ['Felsic', 'Granite', 'Rhyolite'],
            ['Intermediate', 'Diorite', 'Andesite'],
            ['Mafic', 'Gabbro', 'Basalt'],
            ['Ultramafic', 'Peridotite', '']],
          ['b', '**Bowen:** olivine first, quartz last. **Obsidian:** glass. **Pumice:** frothy and floats.']
        ] },
      { id: 'sedimentary', title: 'Sedimentary rocks', page: 1,
        must: 'Clastic from pieces, chemical from dissolved minerals, organic from living things.',
        blocks: [
          ['b', '**Clastic by grain size:** conglomerate (rounded gravel), breccia (angular), sandstone, siltstone, shale.',
            '**Chemical:** limestone (fizzes), rock salt, gypsum, chert. **Organic:** coal, coquina.',
            'Layers (bedding), ripples and fossils record the past.']
        ] },
      { id: 'metamorphic', title: 'Metamorphic rocks', page: 1,
        must: 'Heat and pressure change a rock without melting it.',
        blocks: [
          ['t', ['Parent', 'Becomes'],
            ['Shale', 'Slate, phyllite, schist, gneiss'],
            ['Limestone', 'Marble (non-foliated)'],
            ['Sandstone', 'Quartzite (non-foliated)'],
            ['Granite', 'Gneiss']],
          ['b', '**Foliated** = aligned layers. **Regional** covers large areas (mountain building). **Contact** is near hot magma.']
        ] },
      { id: 'list', title: 'Crystal systems and habits', page: 2, topic: 'minerals',
        must: 'Crystal systems describe a mineral\'s internal shape.',
        blocks: [
          ['b', '**Crystal systems:** cubic, tetragonal, orthorhombic, hexagonal, trigonal, monoclinic, triclinic.',
            '**Habits** include acicular (needles), bladed, botryoidal (grape-like), cubic, dendritic. Check the rule book for the full list.']
        ] }
    ]
  },

  thermodynamics: {
    what: 'Quick Reference',
    summary: 'The written test covers temperature, phases and the gas law, heat transfer, processes and engines, the laws, and six historic scientists. The math is arithmetic and algebra only. You also build a device that heats water under a lamp.',
    sections: [
      { id: 'systems', title: 'Systems, temperature, scales and units', page: 1,
        must: 'Temperature is intensive; the zeroth law makes it measurable.',
        blocks: [
          ['b', '**System types:** open (matter and energy), closed (energy only), isolated (neither).',
            '**Intensive** (temperature, pressure, density) do not depend on amount. **Extensive** (mass, volume, energy) do.',
            '**Zeroth law:** if A and B are each in equilibrium with C, they are in equilibrium with each other.',
            '**Scales:** K = C + 273.15. F = 1.8C + 32. Heat units: joule, calorie (4.184 J), kcal, BTU.']
        ] },
      { id: 'phases', title: 'Phases, latent heat and the ideal gas law', page: 1,
        must: 'Heat changes temperature OR phase, not both at once.',
        blocks: [
          ['b', '**Sensible heat** changes temperature: Q = mcΔT. **Latent heat** changes phase: Q = mL.',
            '**Water:** L fusion 334 J/g, L vaporization 2260 J/g.',
            '**Ideal gas:** PV = nRT, R = 8.314 J/mol K. Constant T: P and V are inverse (Boyle). Phase diagrams show triple point and critical point.']
        ] },
      { id: 'transfer', title: 'Heat transfer, conductivity and specific heat', page: 1,
        must: 'Conduction, convection and radiation.',
        blocks: [
          ['t', ['Material', 'c (J/g C)'],
            ['Water', '4.18'],
            ['Ice', '2.09'],
            ['Aluminum', '0.90'],
            ['Iron', '0.45'],
            ['Copper', '0.385']],
          ['b', '**Conduction:** contact; metals conduct best. **Convection:** moving fluid. **Radiation:** no medium needed; dark surfaces absorb and emit best.',
            '**Specific heat** is the energy to warm 1 g by 1 C. Water\'s is high.']
        ] },
      { id: 'laws', title: 'Processes, engines, efficiency and the laws', page: 2,
        must: 'Energy is conserved; heat flows hot to cold; no engine is perfect.',
        blocks: [
          ['t', ['Process', 'Constant'],
            ['Isothermal', 'Temperature'],
            ['Isobaric', 'Pressure'],
            ['Isochoric', 'Volume'],
            ['Adiabatic', 'No heat transfer']],
          ['b', '**First law:** ΔU = Q - W. **Second law:** entropy of an isolated system does not decrease. **Efficiency** = work out / heat in. **Carnot:** 1 - Tc/Th (Kelvin).']
        ] },
      { id: 'history', title: 'Historic scientists', page: 2,
        must: 'Match each scientist to the idea.',
        blocks: [
          ['t', ['Name', 'Known for'],
            ['Kelvin', 'Absolute temperature scale'],
            ['Joseph Black', 'Latent heat, specific heat'],
            ['Joule', 'Heat and work are equivalent'],
            ['Carnot', 'Ideal engine efficiency'],
            ['Planck', 'Quantum, blackbody radiation'],
            ['Clausius', 'Entropy, second law'],
            ['Boltzmann, Maxwell', 'Statistical view of gases']]
        ] }
    ]
  }
});
if (typeof module !== 'undefined') module.exports = window.GUIDES;
