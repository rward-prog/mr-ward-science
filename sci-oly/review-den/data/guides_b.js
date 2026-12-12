/* Study guides, part B. Same format as guides_a.js.
   A section may set topic (an event topic id) when its id is different. */
window.GUIDES = window.GUIDES || {};
Object.assign(window.GUIDES, {

  waterquality: {
    what: 'Sample Sheet',
    summary: 'This year is marine and estuary water. The test has four parts: ecology (30%), reef organism ID (30%), water monitoring data (30%) and a salinometer you build and bring (10%). Learn the organism list by common name, and know what each water measurement tells you.',
    sections: [
      { id: 'estuary', title: 'Part I: Marine and estuary ecology', page: 1,
        must: 'An estuary is where river water meets the sea; know food webs, nutrient cycles and how populations grow.',
        blocks: [
          ['b', '**Estuary:** brackish mix of fresh and salt water; nursery for young fish and shellfish. Types by mixing: salt wedge, partially mixed, well mixed (and fjord).',
            '**Open ocean salinity** is about 35 ppt (3.5%).',
            '**Population dynamics:** four processes are births, deaths, immigration and emigration. Exponential growth is J-shaped. Logistic growth is S-shaped and levels off at the carrying capacity.',
            '**Population change** = (births + immigration) - (deaths + emigration).',
            '**Food webs:** producers, consumers, decomposers. About 10% of energy passes to the next level.',
            '**Nutrient cycles:** nitrogen and phosphorus. **Watersheds:** everything on land drains to the water.',
            '**Treatment:** drinking water = coagulation, settling, filtering, disinfecting. Wastewater = primary (solids), secondary (bacteria), tertiary (polish).']
        ] },
      { id: 'pollution', title: 'Applied topics: algal blooms, PFAS, garbage patches', page: 1,
        topic: 'pollution',
        must: 'Extra nutrients feed blooms, blooms die and use up oxygen, and plastics and chemicals build up in the sea.',
        blocks: [
          ['b', '**Harmful algal bloom (HAB):** nutrients (nitrogen, phosphorus) from runoff plus warmth. Some make toxins. When they die, bacteria use up oxygen, causing hypoxia and dead zones.',
            '**Emerging contaminants:** medicines and chemicals such as PFAS ("forever chemicals").',
            '**Five ocean garbage patches** collect in the centers of the big subtropical gyres. Microplastics get eaten and carry toxins up the food chain.',
            '**Sedimentation pollution** clouds the water and smothers corals. **Recently killed coral** looks white or covered in algae. **Harmful species:** invasive and bloom-forming organisms.']
        ] },
      { id: 'reef', title: 'Part II: Coral reef organisms', page: 2,
        must: 'Identify each organism by common name and know what it eats and what it says about reef health.',
        blocks: [
          ['t', ['Organism', 'Know this'],
            ['Hard (stony) coral', 'Builds the reef; algae live inside; bleaches when stressed'],
            ['Crown-of-thorns starfish', 'Eats live coral; outbreaks'],
            ['Triton', 'Snail that eats crown-of-thorns'],
            ['Parrotfish', 'Grazes algae; makes sand'],
            ['Long-spined black urchin', 'Grazes algae; 1980s die-off'],
            ['Pencil urchin', 'Thick blunt spines; grazer'],
            ['Fleshy algae', 'Overgrows coral if grazers are lost'],
            ['Butterfly fish', 'Eats coral polyps; loss signals decline'],
            ['Banded coral shrimp', 'Cleans parasites off fish'],
            ['Grouper, snapper, sweetlips', 'Predators; big ones show a healthy reef'],
            ['Moray eel', 'Crevice ambush predator'],
            ['Lobster', 'Night scavenger and predator'],
            ['Sea cucumber', 'Eats detritus; recycles nutrients'],
            ['Demosponge', 'Filter feeder'],
            ['Giant clam', 'Indo-Pacific; filter feeder with algae']],
          ['b', '**Indo-Pacific also:** barramundi cod, bumphead parrotfish, humphead wrasse. **Atlantic also:** flamingo tongue snail (eats gorgonians), gorgonia (sea fan), Nassau grouper.']
        ] },
      { id: 'indicators', title: 'Part III: Water monitoring and analysis', page: 2,
        must: 'Know what each measurement tells you and how they affect each other.',
        blocks: [
          ['t', ['Measure', 'What it tells you'],
            ['Salinity', 'Salt amount; ocean about 35 ppt'],
            ['pH', 'Ocean about 8.1; falling = acidification'],
            ['Nitrates, phosphates', 'Nutrients; high = bloom risk'],
            ['Turbidity', 'Cloudiness; blocks light'],
            ['Dissolved oxygen', 'Colder water holds more; low = hypoxia'],
            ['Temperature', 'Heat stress, bleaching, less oxygen'],
            ['Fecal coliform', 'Sewage contamination'],
            ['Total solids', 'Dissolved plus suspended material'],
            ['BOD', 'High = lots of decaying organic matter'],
            ['Aragonite saturation', 'Above 1 corals can build; falls with acidification']]
        ] },
      { id: 'salinometer', title: 'Part IV: Salinometer', page: 2,
        topic: 'salinometer',
        must: 'Bring a calibrated device that reads 1 to 10% salt to the nearest 0.1%.',
        blocks: [
          ['b', 'Build it to fit in a 400 to 600 mL beaker with at least 400 mL of salt water. A hydrometer floats higher in saltier water; an electronic one reads conductivity.',
            '**Calibrate** with known salt solutions. Full credit is within 1% at Regionals and 0.5% at State. Bringing it is 5% of the score and an accurate reading is another 5%.']
        ] }
    ]
  },

  crimebusters: {
    what: 'Sample Sheet',
    summary: 'You identify unknown evidence with simple tests, compare it to suspects, and write the analysis. About half the points are powders, metals and liquids; a quarter is the written analysis. Each person may bring a sheet.',
    sections: [
      { id: 'solids', title: 'Powders, metals and liquids', page: 1,
        must: 'Use a few tests (water, vinegar or HCl, iodine, magnet, density) and compare to a known table.',
        blocks: [
          ['t', ['Powder', 'Water', 'Acid', 'Iodine'],
            ['Cornstarch', 'Cloudy, mostly insoluble', 'None', 'Blue-black'],
            ['Baking soda', 'Dissolves', 'Fizzes', 'None'],
            ['Alka-Seltzer', 'Fizzes, dissolves', 'Fizzes', 'None'],
            ['Gelatin', 'Swells, dissolves warm', 'None', 'None'],
            ['White sand', 'Insoluble', 'None', 'None']],
          ['t', ['Metal', 'Density g/cm3', 'Clue'],
            ['Magnesium', '1.74', 'Bubbles fast in acid'],
            ['Aluminum', '2.70', 'Light, silvery'],
            ['Tin', '7.31', 'Soft, silvery'],
            ['Zinc', '7.14', 'Bluish gray'],
            ['Iron', '7.87', 'Magnetic'],
            ['Copper', '8.96', 'Reddish, no acid reaction']],
          ['b', '**Liquids:** lemon juice and vinegar (acids, sour smell), isopropyl alcohol (sharp smell, evaporates fast, floats), household ammonia (base, pungent), water (neutral), hydrogen peroxide 3% (bubbles on contact with a catalyst).'] 
        ] },
      { id: 'hair', title: 'Hair and fibers', page: 1,
        topic: 'hair',
        must: 'Tell animal, vegetable and synthetic fibers apart, and human, dog and cat hair apart.',
        blocks: [
          ['b', '**Animal** (wool, silk): burns slowly, smells like burning hair. **Vegetable** (cotton, linen): burns fast, paper smell, soft ash. **Synthetic** (nylon, polyester): melts into a hard bead.',
            '**Hair:** human has a narrow or missing medulla; dog has a thick medulla with pigment toward the middle; cat has a wide ladder-like medulla. Check your microscope notes.']
        ] },
      { id: 'plastics', title: 'Recyclable plastics', page: 1,
        topic: 'plastics',
        must: 'Use density and the recycling number to identify each plastic.',
        blocks: [
          ['t', ['Plastic', 'No.', 'Density', 'In water'],
            ['PETE', '1', '1.38', 'Sinks'],
            ['HDPE', '2', '0.95', 'Floats'],
            ['PVC', '3', '1.4', 'Sinks'],
            ['LDPE', '4', '0.92', 'Floats'],
            ['PP', '5', '0.90', 'Floats'],
            ['Polystyrene', '6', '1.05', 'Sinks slowly'],
            ['PMMA (acrylic)', 'none', '1.18', 'Sinks']]
        ] },
      { id: 'chroma', title: 'Paper chromatography', page: 2,
        topic: 'chroma',
        must: 'Rf is distance the spot moved divided by distance the solvent moved.',
        blocks: [
          ['b', '**Rf = spot distance / solvent front distance.** Always between 0 and 1.',
            'Draw the start line in pencil, keep it above the solvent. The same dye gives the same Rf in the same conditions, so compare spots across inks or juices.',
            'Dyes that dissolve well and stick less travel farther.']
        ] },
      { id: 'scene', title: 'Crime scene physical evidence', page: 2,
        topic: 'scene',
        must: 'Know fingerprint patterns, how to read spatter, prints, soil and DNA charts.',
        blocks: [
          ['b', '**Fingerprints:** loops (most common), whorls, arches.',
            '**DNA:** electropherogram peaks that line up at the same positions suggest a match.',
            '**Shoe and tire prints:** compare tread; longer, widely spaced steps suggest running.',
            '**Soil:** compare composition on suspect and scene.',
            '**Spatter:** a round drop fell straight; an elongated drop has a tail pointing the direction of travel.']
        ] },
      { id: 'analysis', title: 'The written analysis', page: 2,
        topic: 'analysis',
        must: 'Name the culprit, give the evidence, and explain why each other suspect is out.',
        blocks: [
          ['b', '**Claim:** who did it. **Evidence:** list each clue that links them. **Reasoning:** why it matters.',
            '**Rule out** every other suspect with a specific piece of evidence.',
            'Note limits: what would you test next?']
        ] }
    ]
  },

  foodscience: {
    what: 'Sample Sheet',
    summary: 'The written test covers dairy topics only: what is in milk, casein and whey, lactose, pasteurization, emulsions, freezing point depression, labels and allergens. There are also three lab tasks: ice cream height, curd mass and butter mass.',
    sections: [
      { id: 'macros', title: 'Fats, carbohydrates and proteins in dairy', page: 1,
        must: 'Milk is mostly water, with lactose, fat and protein.',
        blocks: [
          ['t', ['Part of whole milk', 'About'],
            ['Water', '87%'],
            ['Lactose', '4.8%'],
            ['Fat', '3.5 to 4%'],
            ['Protein', '3.3%'],
            ['Minerals', '0.7%']],
          ['b', '**Milk types:** whole about 3.25% fat, 2%, 1%, skim under 0.5%.',
            '**Energy:** fat 9 kcal/g, carbohydrate and protein 4 kcal/g.',
            '**Fats:** triglyceride = glycerol + 3 fatty acids (esterification). Saturated = no C=C double bonds; unsaturated has them. Milk fat is mostly saturated.',
            '**Carbohydrates:** simple (glucose, galactose, fructose, lactose, sucrose) vs complex (starch, glycogen, fiber).',
            '**Vitamins and minerals:** calcium (RDA 1300 mg ages 9 to 18), vitamin D, B12, riboflavin, potassium. Lack of calcium and vitamin D can lead to weak bones.']
        ] },
      { id: 'proteins', title: 'Casein and whey', page: 1,
        must: 'Casein (about 80%) makes curds; whey stays in the liquid.',
        blocks: [
          ['b', 'Proteins are chains of amino acids joined by peptide bonds. Heat or acid **denatures** them.',
            '**Casein** clumps with acid or rennet into curds (cheese). **Whey** stays dissolved.']
        ] },
      { id: 'lactose', title: 'Lactose and lactose intolerance', page: 1,
        must: 'Lactose intolerance is missing lactase, not an allergy.',
        blocks: [
          ['b', '**Lactose** = glucose + galactose, split by lactase.',
            '**Intolerance:** gas and bloating from undigested lactose (digestive). **Milk allergy:** immune reaction to casein or whey (can be serious).',
            '**Lactose-free milk:** lactase added, so it tastes slightly sweeter.',
            '**Non-dairy milks** (soy, almond, oat) are not dairy; protein varies; usually fortified.']
        ] },
      { id: 'processing', title: 'Pasteurization, emulsification and preservation', page: 2,
        must: 'Heat kills microbes, homogenization keeps fat mixed, and cooking changes dairy chemically.',
        blocks: [
          ['t', ['Method', 'Conditions'],
            ['HTST', '72 C for 15 s'],
            ['Vat (LTLT)', '63 C for 30 min'],
            ['UHT', '135 C for a few seconds; shelf stable']],
          ['b', '**Homogenization** breaks fat into tiny droplets so cream does not rise. Milk is an **emulsion**; proteins and phospholipids stop droplets from joining.',
            '**Preservation:** cold, fermentation (yogurt, cheese), drying (powdered milk), evaporation, UHT.',
            '**Cooking:** Maillard browning (sugar + amino acids), caramelization, curdling when too hot or acidic.',
            '**Probiotics:** live bacteria such as Lactobacillus and Streptococcus thermophilus turn lactose into lactic acid to make yogurt.',
            '**Organic dairy:** organic feed, no synthetic growth hormones.']
        ] },
      { id: 'freezing', title: 'Freezing point depression and ice cream', page: 2,
        must: 'Salt makes the ice bath colder than 0 C so the mix can freeze.',
        blocks: [
          ['b', 'Dissolved particles lower the freezing point (colligative property). NaCl splits into two ions, so it works well.',
            'Stir fast so ice crystals stay small and smooth. Air whipped in is called overrun. Sugar also lowers the mix\'s freezing point.',
            '**Scoring:** ice cream score is 0.1 point per mm of height.']
        ] },
      { id: 'labels', title: 'Labels, allergens and nutrition', page: 2,
        must: 'Know the label rules and the major allergens.',
        blocks: [
          ['b', 'Ingredients are listed by weight, from most to least. The Fair Packaging and Labeling Act is enforced by the FDA and FTC.',
            '**Daily Value:** 5% or less is low, 20% or more is high.',
            '**Nine major allergens:** milk, egg, fish, shellfish, tree nuts, peanuts, wheat, soy, sesame.']
        ] },
      { id: 'labs', title: 'Lab tasks', page: 2, topic: 'labs',
        must: 'Make ice cream, curds and butter, and be ready to explain the science.',
        blocks: [
          ['b', '**Curds:** warm milk, add acid, wait, drain through cheesecloth, weigh. Score is your mass / supervisor\'s mass x 10.',
            '**Butter:** shake 150 mL cold heavy cream (about 13 C) until butter forms, drain, weigh. Leftover liquid is buttermilk.']
        ] }
    ]
  },

  solarsystem: {
    what: 'Sample Sheets',
    labels: ['sheet 1 front', 'sheet 1 back', 'sheet 2 front', 'sheet 2 back'],
    summary: 'This year is habitability: which worlds could hold liquid water, energy and the building blocks of life, and how we know. You also need math without a calculator, so know your formulas and practice estimating.',
    sections: [
      { id: 'venus', title: 'Venus', page: 1, topic: 'worlds',
        must: 'A runaway greenhouse effect made Venus hot, and a high D/H ratio shows it lost its water.',
        blocks: [
          ['b', 'Earth-sized. Atmosphere about 96% CO2, surface pressure about 92 bar, clouds of sulfuric acid. Surface about 465 C, hotter than Mercury.',
            '**Runaway greenhouse:** more heat evaporated water, water vapor trapped more heat. Light hydrogen escaped, leaving a high D/H ratio (deuterium is heavy hydrogen).',
            '**Surface:** volcanic plains and rough highlands (tesserae, bright in radar). Craters are spread evenly, so the surface was resurfaced about 0.3 to 1 billion years ago.',
            'Spins backward, 243 days per rotation (longer than its 225-day year). Clouds hide the surface, so radar (Magellan) maps it.',
            '**Missions:** Venus Express, DAVINCI (probe), VERITAS (radar orbiter).']
        ] },
      { id: 'mars', title: 'Mars', page: 1, topic: 'worlds',
        must: 'Mars had liquid water long ago; rocks, minerals and landforms are the evidence.',
        blocks: [
          ['b', 'Gravity 0.38 g; thin CO2 air (about 0.6% of Earth\'s pressure); average about -60 C; no global magnetic field, so solar wind stripped away air (MAVEN measures this).',
            '**Evidence of past water:** river valleys, deltas (Jezero crater), clays, sulfates, carbonates, hematite spherules; ice caps and subsurface ice. Liquid water today only as brines.',
            '**Missions:** Perseverance (Jezero, collects samples), Mars Reconnaissance Orbiter (cameras, spectrometer, radar), MAVEN (atmosphere loss).']
        ] },
      { id: 'ganymede', title: 'Ganymede', page: 1, topic: 'worlds',
        must: 'Largest moon, with its own magnetic field and a likely ocean between ice layers.',
        blocks: [
          ['b', 'Diameter 5268 km (bigger than Mercury). Orbits Jupiter in resonance with Europa and Io.',
            'Magnetic field and aurora behavior point to a salty ocean sandwiched between layers of ice.',
            '**Surface:** dark, old, heavily cratered terrain and bright, younger, grooved terrain.',
            '**Missions:** Galileo (found the field), JUICE (ESA, will orbit Ganymede).']
        ] },
      { id: 'europa', title: 'Europa', page: 1, topic: 'worlds',
        must: 'A global salty ocean under a young ice shell, kept liquid by tidal heating.',
        blocks: [
          ['b', 'Diameter 3122 km. Ice shell tens of km thick over a deep ocean; likely in contact with a rocky seafloor.',
            '**Tidal heating:** resonance with Io and Ganymede keeps its orbit slightly eccentric, so the interior flexes and warms.',
            '**Surface:** few craters (young), cracks (lineae), chaos terrain, possible plumes.',
            '**Evidence:** Galileo magnetometer saw an induced field. **Europa Clipper** will make many flybys with radar and spectrometers.']
        ] },
      { id: 'enceladus', title: 'Enceladus', page: 2, topic: 'worlds',
        must: 'Plumes from the south pole carry ocean water, salts and organics into space.',
        blocks: [
          ['b', 'Diameter 504 km. Plumes erupt from "tiger stripe" fractures and feed Saturn\'s E ring.',
            'Cassini flew through them and found water vapor, salts, silica grains (hot water meeting rock), organics and molecular hydrogen (food for microbes).',
            'A global ocean lies beneath the ice, warmed by tidal heating.']
        ] },
      { id: 'titan', title: 'Titan', page: 2, topic: 'worlds',
        must: 'A thick nitrogen atmosphere with methane rain, lakes and haze; surface is -179 C.',
        blocks: [
          ['b', 'Diameter 5150 km. Pressure about 1.5 bar, about 95% N2 and 5% CH4.',
            '**Methane cycle** (like our water cycle): rain, rivers, lakes (Kraken Mare, Ligeia Mare). Organic haze (tholins) and dunes.',
            'Probably a subsurface water ocean too. Huygens landed in 2005. **Dragonfly** is a rotorcraft that will fly to Titan.']
        ] },
      { id: 'small', title: 'Makemake, Bennu and 67P', page: 2, topic: 'worlds',
        must: 'Small bodies show what the early Solar System was made of and how water and organics may have been delivered.',
        blocks: [
          ['b', '**Makemake:** Kuiper Belt dwarf planet, about 1430 km, methane ice on the surface (found by spectra), very cold, one small moon.',
            '**101955 Bennu:** about 490 m, dark, carbon-rich rubble pile. OSIRIS-REx returned a sample in 2023 with water-bearing minerals and organic molecules (amino acids).',
            '**67P:** comet visited by Rosetta (2014 to 2016) and the Philae lander. Its D/H is about 3 times Earth\'s ocean, so comets like it were probably not the main source of Earth\'s water. Instruments: ROSINA (gas), COSIMA (dust), VIRTIS (IR spectra), RPC (plasma).']
        ] },
      { id: 'extra', title: 'Extrasolar systems', page: 2, topic: 'detect',
        must: 'Know the three named systems and why each is interesting.',
        blocks: [
          ['t', ['System', 'Key fact'],
            ['TRAPPIST-1', 'Red dwarf, 7 Earth-size planets, several in the habitable zone'],
            ['Kepler-452', 'Sun-like star; planet b is a super-Earth with a 385-day year'],
            ['LHS 1140', 'Red dwarf; planet b is a super-Earth in the habitable zone']]
        ] },
      { id: 'hab', title: 'Conditions for habitability', page: 3, topic: 'hab',
        must: 'Life as we know it needs liquid water, energy, chemical building blocks and time.',
        blocks: [
          ['b', '**Temperature and pressure** must allow stable liquids, on the surface or below it.',
            '**Atmosphere** must be held on by gravity and magnetic field.',
            '**Tidal heating** can warm a moon far from its star.',
            '**Chemical disequilibrium** (like methane and oxygen together) means something is actively making them.',
            '**Habitable zone:** the distance where a planet\'s surface could have liquid water.']
        ] },
      { id: 'evid', title: 'Geologic and chemical evidence', page: 3, topic: 'hab',
        must: 'Rock shapes, spectra and isotopes are our clues.',
        blocks: [
          ['b', '**Morphology:** deltas, river valleys, lake beds show past liquid water.',
            '**Spectra:** each material absorbs light at its own wavelengths, so spectra reveal surface and air composition.',
            '**Isotopes:** the D/H ratio helps tell where water came from or if it was lost.',
            '**Delivery:** asteroids and comets bring water and organics to young worlds.']
        ] },
      { id: 'bio', title: 'Basic biology and chemistry', page: 3, topic: 'bio',
        must: 'Know the building blocks of life, forms of water, and the toughest organisms.',
        blocks: [
          ['b', '**Building blocks:** proteins (amino acids), nucleic acids (nucleotides), lipids, carbohydrates.',
            '**Water forms:** liquid, crystalline ice, amorphous ice, brines (salty water with a lower freezing point), clathrates (gas trapped in ice cages).',
            '**Extremophiles:** chemolithoautotrophs get energy from inorganic chemicals and carbon from CO2. Tardigrades survive vacuum and radiation in a dormant state.']
        ] },
      { id: 'detect', title: 'Finding exoplanets', page: 3, topic: 'detect',
        must: 'Four methods: transit, radial velocity, microlensing and direct imaging.',
        blocks: [
          ['t', ['Method', 'How', 'Tells you'],
            ['Transit', 'Star dims as planet crosses', 'Radius (depth is about (Rp/Rs)^2)'],
            ['Radial velocity', 'Star wobbles; Doppler shift', 'Minimum mass'],
            ['Microlensing', 'Planet adds to a lensing flare', 'Distant planets'],
            ['Direct imaging', 'Block starlight, see planet', 'Big, young, far planets']]
        ] },
      { id: 'missions', title: 'Spacecraft and telescopes', page: 4, topic: 'missions',
        must: 'Know what each listed mission did or will do.',
        blocks: [
          ['t', ['Mission', 'Job'],
            ['Venus Express', 'ESA orbiter; Venus atmosphere'],
            ['DAVINCI', 'Probe into the Venus atmosphere'],
            ['VERITAS', 'Radar and IR mapping of Venus'],
            ['Perseverance', 'Mars rover, Jezero samples'],
            ['MRO', 'Mars orbiter; cameras, spectrometer, radar'],
            ['MAVEN', 'Mars atmosphere loss'],
            ['Galileo', 'Jupiter orbiter; Europa, Ganymede'],
            ['Europa Clipper', 'Europa flybys'],
            ['JUICE', 'ESA Ganymede orbiter'],
            ['Cassini-Huygens', 'Saturn; Enceladus, Titan'],
            ['Dragonfly', 'Titan rotorcraft'],
            ['OSIRIS-REx', 'Bennu sample return'],
            ['Rosetta', '67P comet orbiter'],
            ['Kepler', 'Transit planet finder'],
            ['JWST', 'Infrared; planet atmospheres'],
            ['Roman', 'Wide-field IR; microlensing']],
          ['b', '**Design tradeoffs:** mass, power (solar or nuclear), radiation, cost, communication delay.']
        ] },
      { id: 'math', title: 'Math without a calculator', page: 4, topic: 'math',
        must: 'Practice rearranging equations and estimating powers of ten.',
        blocks: [
          ['t', ['Idea', 'Formula'],
            ['Inverse-square', 'flux is proportional to 1/d^2'],
            ['Stefan-Boltzmann', 'flux = sigma x T^4'],
            ['Wien', 'peak wavelength x T = constant'],
            ['Equilibrium T', 'T^4 is proportional to (1 - A) L / d^2'],
            ['Doppler', 'shift / wavelength = v / c'],
            ['Kepler 3', 'P^2 = a^3 (years, AU)'],
            ['Gravity', 'F = G m1 m2 / r^2'],
            ['Escape speed', 'v = sqrt(2GM/R)'],
            ['Tides', 'tidal force is proportional to M / d^3'],
            ['Ideal gas', 'PV = nRT'],
            ['Arrhenius', 'warmer means faster reactions']],
          ['b', '**Handy numbers:** 1 AU = 1.5 x 10^8 km. c = 3 x 10^8 m/s. Earth radius about 6400 km.']
        ] }
    ]
  }
});
if (typeof module !== 'undefined') module.exports = window.GUIDES;
