/* Study guides, part A. Each guide has a summary and sections.
   section: { id (matches an event topic id), title, must (one-line must-know), page (sample sheet page, 0 = site only), blocks }
   blocks:  ['b', 'bullet', ...]  ['p', 'paragraph']  ['t', [headers], [row], [row]...]
   **double asterisks** make bold text. */
window.GUIDES = window.GUIDES || {};
Object.assign(window.GUIDES, {

  anatomy: {
    what: 'Sample Sheet',
    summary: 'Three systems: respiratory, digestive and immune. Know how each one is built, how it works, and what goes wrong. Expect labeling, data (like a spirogram) and case studies, so be ready to explain why, not just name things.',
    sections: [
      { id: 'resp', title: 'Respiratory system', page: 1,
        must: 'Air moves because pressure changes; gas exchange happens in the alveoli; know the lung volumes on a spirogram.',
        blocks: [
          ['b', '**Path:** nose/mouth, pharynx, larynx, trachea, bronchi, bronchioles, alveoli.',
            '**Breathing in:** diaphragm and external intercostals contract, chest volume rises, pressure drops, air flows in (Boyle\'s law). Quiet breathing out is passive.',
            '**Gas exchange:** diffusion down partial-pressure gradients. Alveolar PO2 is about 104 mmHg and PCO2 about 40.',
            '**CO2 transport:** about 70% as bicarbonate, 23% on hemoglobin, 7% dissolved.',
            '**O2 curve:** a right shift (more CO2, more acid, warmer) means hemoglobin unloads more O2, as in exercise. A left shift means it holds tighter.',
            '**Exercise** raises rate and depth of breathing. **High altitude** lowers PO2, so breathing speeds up and over days EPO raises red blood cells.'],
          ['t', ['Volume', 'About', 'Meaning'],
            ['Tidal (TV)', '500 mL', 'One quiet breath'],
            ['Insp. reserve (IRV)', '3000 mL', 'Extra you can breathe in'],
            ['Exp. reserve (ERV)', '1100 mL', 'Extra you can breathe out'],
            ['Residual (RV)', '1200 mL', 'Cannot be exhaled'],
            ['Vital capacity', '4600 mL', 'TV + IRV + ERV'],
            ['Total lung capacity', '5800 mL', 'VC + RV']],
        ] },
      { id: 'dig', title: 'Digestive system', page: 1,
        must: 'Food moves down the alimentary canal while the liver, gallbladder and pancreas add bile and enzymes; know which enzyme digests what.',
        blocks: [
          ['b', '**Path:** mouth, pharynx, esophagus, stomach, duodenum, jejunum, ileum, large intestine, rectum.',
            '**Accessory organs:** salivary glands, liver (makes bile), gallbladder (stores bile), pancreas (enzymes + bicarbonate).',
            '**Four wall layers, inside out:** mucosa, submucosa, muscularis externa, serosa.',
            '**Linings:** esophagus is nonkeratinized stratified squamous (protects from abrasion). Stomach and intestines are simple columnar (secrete and absorb). Villi and microvilli give the small intestine its huge surface area.',
            '**Stomach cells:** parietal = HCl, chief = pepsinogen, goblet = mucus. The pyloric sphincter lets chyme into the duodenum.'],
          ['t', ['Enzyme', 'Where', 'Digests'],
            ['Salivary amylase', 'Mouth', 'Starch'],
            ['Pepsin', 'Stomach', 'Protein'],
            ['Lipase', 'Pancreas', 'Fats'],
            ['Trypsin', 'Duodenum', 'Protein'],
            ['Lactase', 'Brush border', 'Lactose']],
          ['b', '**Bile** is not an enzyme. It emulsifies fat.']
        ] },
      { id: 'dis', topic: 'resp', title: 'Respiratory and digestive diseases', page: 2,
        must: 'For each disease know what is damaged and the main cause.',
        blocks: [
          ['b', '**Asthma:** inflamed, narrowed airways, reversible. **COPD:** chronic bronchitis plus emphysema. **Emphysema:** alveolar walls destroyed. **Pneumonia:** infection fills alveoli. **Sleep apnea:** airway collapses during sleep. **Cystic fibrosis:** CFTR gene, thick mucus.',
            '**Ulcers:** stomach or duodenum lining eaten away (H. pylori, NSAIDs). **Cancers** of the digestive system. **Diarrhea.** **Lactose intolerance:** low lactase. **Hepatitis A, B, C:** liver inflammation. **Appendicitis.**',
            'Obesity raises the risk of GERD, gallstones and fatty liver. Exercise helps gut movement.']
        ] },
      { id: 'imm', title: 'Immune system', page: 2,
        must: 'Innate defenses are fast and general; adaptive defenses are slower, specific, and remember.',
        blocks: [
          ['b', '**Organs:** bone marrow (blood cells, B cell origin), thymus (T cells mature), spleen (filters blood), lymph nodes (filter lymph), skin (barrier).',
            '**Innate:** skin, mucus, stomach acid, tears; neutrophils and macrophages (phagocytes); natural killer cells; complement; interferons; fever; Toll-like receptors spot pathogen patterns.',
            '**Inflammation signs:** redness, heat, swelling, pain.',
            '**Adaptive:** B cells become plasma cells and make antibodies. Helper T (CD4) cells coordinate. Cytotoxic T (CD8) cells kill infected cells. Memory cells make the second response faster and bigger.',
            '**MHC I** is on all nucleated cells. **MHC II** is on antigen-presenting cells.'],
          ['t', ['Antibody', 'Key fact'],
            ['IgG', 'Most common; crosses the placenta'],
            ['IgM', 'First responder'],
            ['IgA', 'Mucus, tears, milk'],
            ['IgE', 'Allergy and parasites'],
            ['IgD', 'B cell receptor']],
          ['t', ['Hypersensitivity', 'Example'],
            ['Type I (IgE, fast)', 'Anaphylaxis, hives'],
            ['Type II (antibody on cells)', 'Myasthenia gravis'],
            ['Type III (immune complexes)', 'Serum sickness, Arthus'],
            ['Type IV (T cells, delayed)', 'Contact dermatitis']],
          ['b', '**Immunodeficiency:** HIV/AIDS (kills CD4 T cells), SCID, CVID. **Autoimmune:** multiple sclerosis, rheumatoid arthritis, Hashimoto thyroiditis, Graves\' disease.']
        ] }
    ]
  },

  botany: {
    what: 'Sample Sheet',
    summary: 'Know the parts of a plant and what each does, how water and sugar move, how photosynthesis works, the major plant groups, and how plants fit into ecosystems, foods and disease.',
    sections: [
      { id: 'structure', title: 'Cells, roots, stems, leaves and flowers', page: 1,
        must: 'Know the six plant parts and the tissues inside them.',
        blocks: [
          ['b', '**Parts:** roots, stems, leaves, flowers, fruit, seeds. Shoot system is above ground and root system is below.',
            '**Plant cell extras:** cell wall (cellulose), chloroplasts, large central vacuole (turgor pressure).',
            '**Tissues:** dermal (epidermis, cuticle, guard cells), ground (parenchyma, collenchyma, sclerenchyma), vascular (xylem, phloem).',
            '**Roots:** taproot or fibrous; root hairs absorb water. **Stems:** nodes carry leaves and buds, internodes are the gaps. Woody stems grow wider from the vascular cambium (tree rings).',
            '**Leaves:** blade, petiole, mesophyll (palisade and spongy), stomata. Simple leaves vs compound; parallel vs net veins.',
            '**Flower:** sepals, petals, stamen (anther + filament), carpel (stigma, style, ovary). Ovary becomes fruit; ovule becomes seed.']
        ] },
      { id: 'transport', title: 'Growth and transport', page: 1,
        must: 'Xylem moves water up; phloem moves sugar around; hormones steer growth.',
        blocks: [
          ['b', '**Xylem:** dead cells, lignin walls, carry water and minerals up. **Phloem:** living sieve tubes and companion cells carry sugar from source to sink.',
            '**Transpiration pull:** water evaporates from leaves, cohesion pulls the column up. Guard cells open and close stomata.',
            '**Water moves** from high to low water potential.',
            '**Growth:** primary (tips, length) and secondary (sides, width). Meristems are the growing regions.'],
          ['t', ['Hormone', 'Job'],
            ['Auxin', 'Elongation, bending toward light'],
            ['Gibberellin', 'Stem growth, germination'],
            ['Cytokinin', 'Cell division'],
            ['Ethylene', 'Ripening gas'],
            ['Abscisic acid', 'Stress, closes stomata']]
        ] },
      { id: 'photo', title: 'Photosynthesis', page: 1,
        must: 'Light energy turns CO2 and water into sugar and oxygen; know where each stage happens.',
        blocks: [
          ['b', '**Equation:** 6CO2 + 6H2O + light makes C6H12O6 + 6O2.',
            '**Light reactions** (thylakoid membranes): light splits water, makes O2, ATP and NADPH.',
            '**Calvin cycle** (stroma): uses ATP and NADPH to fix CO2 into sugar with the enzyme Rubisco.',
            '**Pigments:** chlorophyll absorbs red and blue and reflects green. Carotenoids add yellow and orange.',
            '**Rate depends on:** light, CO2, temperature, water.',
            '**Respiration** is the reverse idea: plants also burn sugar in mitochondria. C4 and CAM plants save water in hot, dry places.']
        ] },
      { id: 'groups', title: 'Plant groups', page: 2,
        must: 'Plants gained vascular tissue, then seeds, then flowers and fruit.',
        blocks: [
          ['t', ['Group', 'Key traits'],
            ['Algae', 'Green, red, brown; no true roots or stems'],
            ['Bryophytes (mosses)', 'No vascular tissue, spores'],
            ['Ferns', 'Vascular, spores, no seeds'],
            ['Gymnosperms', 'Seeds in cones, no flowers'],
            ['Angiosperms', 'Flowers, fruit, seeds']],
          ['t', ['Monocot', 'Dicot'],
            ['1 cotyledon', '2 cotyledons'],
            ['Parallel veins', 'Net veins'],
            ['Flower parts in 3s', 'Parts in 4s or 5s'],
            ['Scattered bundles', 'Ring of bundles'],
            ['Fibrous roots', 'Taproot']],
          ['b', '**Alternation of generations:** a haploid gametophyte and a diploid sporophyte. The sporophyte is dominant in vascular plants.']
        ] },
      { id: 'repro', title: 'Genetics and reproduction', page: 2,
        must: 'Know the flower-to-seed sequence and double fertilization.',
        blocks: [
          ['b', '**Pollination:** pollen lands on the stigma (wind, insects, birds, bats).',
            '**Double fertilization:** one sperm joins the egg (zygote, 2n), the other joins two polar nuclei (endosperm, 3n).',
            '**Seed:** seed coat, embryo, stored food. **Germination** needs water, oxygen and the right temperature.',
            '**Asexual:** runners, bulbs, tubers, cuttings make clones.',
            '**Genetics:** same Mendel rules; polyploidy is common in plants.']
        ] },
      { id: 'evo', title: 'Paleo-botany and plant evolution', page: 2,
        must: 'Plants moved from water to land, and each big step (vascular tissue, seeds, flowers) opened new places to live.',
        blocks: [
          ['b', 'Land plants came from green algae (charophytes).',
            '**Cooksonia** is among the oldest vascular land plant fossils. Coal forests of the Carboniferous were giant club mosses and horsetails.',
            'Seeds let plants reproduce without water. Flowering plants spread widely about 130 million years ago.']
        ] },
      { id: 'eco', title: 'Plants in ecosystems, foods and products', page: 2,
        must: 'Plants drive the carbon, nitrogen and water cycles, and people use them for food, fiber, medicine and more.',
        blocks: [
          ['b', '**Nitrogen cycle:** Rhizobium bacteria in legume root nodules fix N2 into ammonia; other bacteria convert it to nitrate.',
            '**Competition** for light, water and nutrients. **Invasive:** water hyacinth (blocks sunlight, uses up oxygen), kudzu, purple loosestrife.',
            '**GMOs:** Flavr Savr tomato (first GM food), Bt corn, Golden Rice.',
            '**Products:** foods, cotton and flax fibers, rubber, lumber, medicines such as aspirin (willow bark).']
        ] },
      { id: 'disease', title: 'Plant diseases and nutrient deficiencies', page: 2,
        must: 'Where yellowing shows up (old or young leaves) tells you which nutrient is missing.',
        blocks: [
          ['t', ['Sign', 'Likely cause'],
            ['Old leaves yellow first', 'Nitrogen (mobile)'],
            ['Purple leaves', 'Phosphorus'],
            ['Yellow between veins, new leaves', 'Iron'],
            ['Yellow between veins, old leaves', 'Magnesium'],
            ['Brown edges on old leaves', 'Potassium']],
          ['b', 'Diseases: fungi (rusts, powdery mildew, blight), bacteria, viruses (tobacco mosaic).']
        ] }
    ]
  },

  diseasedetectives: {
    what: 'Sample Sheet',
    summary: 'Epidemiology is the study of who gets sick, where and when, and why. You will read data, do quick calculations, design studies, and pick ways to stop an outbreak. Matching a germ to its disease is not tested.',
    sections: [
      { id: 'background', title: 'Background and surveillance', page: 1,
        must: 'Describe a health problem by person, place and time, and know how it spreads.',
        blocks: [
          ['b', '**Epidemiology:** study of how often health problems occur in groups and what causes them. It covers injuries and chronic disease too.',
            '**Descriptive** = person, place, time. **Analytic** = why.',
            '**Triad:** agent, host, environment.',
            '**Chain of infection:** agent, reservoir, exit, transmission (direct or indirect: airborne, vehicle, vector), entry, susceptible host.',
            '**Surveillance:** ongoing collection and analysis of health data. Passive (routine reports), active (health department looks for cases), sentinel, syndromic.',
            '**Terms:** endemic (usual level), epidemic (above usual), outbreak (small epidemic), cluster, pandemic (many countries), sporadic.',
            '**Timing:** incubation period (exposure to symptoms), latent period (exposure to infectious).']
        ] },
      { id: 'outbreak', title: 'Outbreak investigation and study designs', page: 1,
        must: 'Follow the steps, draw an epi curve, and pick the right study design.',
        blocks: [
          ['b', '**Steps:** prepare, confirm the outbreak, verify diagnosis, define and find cases, describe by person/place/time, form hypotheses, test them, more studies, control, communicate.',
            '**Epi curve:** one sharp peak = point source. Plateau = continuous source. Waves one incubation period apart = person-to-person.'],
          ['t', ['Design', 'How it works', 'Measure'],
            ['Cohort', 'Exposed vs unexposed, forward', 'Relative risk'],
            ['Case-control', 'Sick vs healthy, look back', 'Odds ratio'],
            ['Cross-sectional', 'Snapshot', 'Prevalence'],
            ['Trial', 'Researchers assign treatment', 'Compare groups']]
        ] },
      { id: 'calc', title: 'Data and calculations', page: 2,
        must: 'Memorize the formulas and the 2x2 table.',
        blocks: [
          ['t', ['Measure', 'Formula'],
            ['Attack rate', 'ill / exposed x 100'],
            ['Prevalence', 'all cases / population'],
            ['Incidence', 'new cases / population at risk (or person-time)'],
            ['Case fatality', 'deaths / cases x 100'],
            ['Relative risk', '[a/(a+b)] / [c/(c+d)]'],
            ['Odds ratio', '(a x d) / (b x c)']],
          ['b', '**2x2 table:** a = exposed and ill, b = exposed and well, c = unexposed and ill, d = unexposed and well.',
            '**Example:** 30 of 120 picnic guests got sick, so attack rate = 25%.',
            '**Reading RR:** 1 = no link, above 1 = more risk, below 1 = protective.',
            '**Sensitivity** = true positives / all with disease. **Specificity** = true negatives / all without.']
        ] },
      { id: 'prevent', title: 'Disease control and prevention', page: 2,
        must: 'Primary prevention stops disease before it starts; secondary finds it early; tertiary limits harm.',
        blocks: [
          ['b', '**Primary:** vaccines, handwashing, clean water. **Secondary:** screening. **Tertiary:** rehab, treatment to prevent complications.',
            '**Isolation** separates sick people. **Quarantine** separates exposed people who may become sick.',
            '**Herd immunity:** enough immune people protect the rest. Threshold is about 1 - 1/R0.',
            '**Control** targets the weakest link in the chain: the source, the route, or the host.',
            '**Communicate** results clearly to the public.']
        ] }
    ]
  },

  heredity: {
    what: 'Sample Sheet',
    summary: 'Genetics from Mendel to DNA: Punnett squares, pedigrees, cell division, DNA copying, genes making proteins, mutations and population genetics. Most points come from solving problems, so practice the math.',
    sections: [
      { id: 'mendel', title: 'Mendelian genetics and Punnett squares', page: 1,
        must: 'Multiply probabilities gene by gene instead of drawing giant squares.',
        blocks: [
          ['b', '**Laws:** segregation (alleles separate into gametes), independent assortment (genes on different chromosomes sort separately), dominance.',
            '**Monohybrid Aa x Aa:** 1 AA : 2 Aa : 1 aa, phenotype 3 : 1. **Dihybrid AaBb x AaBb:** 9 : 3 : 3 : 1.',
            '**Test cross:** unknown x homozygous recessive. Any recessive offspring means the unknown is heterozygous.',
            '**Probability:** "and" multiplies, "or" adds. Three heterozygous genes make 2^3 = 8 gamete types.',
            '**ABO blood:** type A = IA IA or IA i, B = IB IB or IB i, AB = IA IB, O = ii.',
            '**Beyond simple:** incomplete dominance (red x white = pink), codominance (both show, like AB blood), multiple alleles (ABO: IA, IB, i), sex-linked (X-linked recessive shows more in males).']
        ] },
      { id: 'pedigree', title: 'Pedigrees', page: 1,
        must: 'Unaffected parents with an affected child means recessive.',
        blocks: [
          ['b', 'Square = male, circle = female, filled = affected, half-filled = carrier.',
            '**Recessive:** can skip generations; unaffected parents can have affected children.',
            '**Dominant:** every affected person has an affected parent.',
            '**X-linked recessive:** mostly males; an affected father passes it to all daughters (carriers) and no sons.']
        ] },
      { id: 'cells', title: 'Mitosis, meiosis and karyotypes', page: 1,
        must: 'Mitosis makes 2 identical diploid cells; meiosis makes 4 different haploid cells.',
        blocks: [
          ['b', '**Cell cycle:** G1, S (DNA copied), G2, then mitosis (prophase, metaphase, anaphase, telophase) and cytokinesis.',
            '**Meiosis I:** homologous pairs separate; crossing over in prophase I. **Meiosis II:** sister chromatids separate.',
            '**Nondisjunction** makes the wrong chromosome number: trisomy 21 (47 chromosomes), Turner (45, X), Klinefelter (47, XXY).',
            '**Karyotype:** chromosomes arranged by size in pairs: 22 autosome pairs plus 2 sex chromosomes.']
        ] },
      { id: 'dna', title: 'DNA structure and replication', page: 2,
        must: 'Two antiparallel strands, A with T and G with C, copied semiconservatively.',
        blocks: [
          ['b', '**Nucleotide:** phosphate + deoxyribose + base. A-T (2 H bonds), G-C (3 H bonds). Purines A, G. Pyrimidines C, T (U in RNA).',
            '**Strands run antiparallel**, 5\' to 3\'.',
            '**Replication:** helicase unwinds, primase adds an RNA primer, DNA polymerase adds nucleotides 5\' to 3\', ligase seals gaps. Leading strand is continuous; lagging strand has Okazaki fragments.',
            '**Organization:** DNA wraps histones (nucleosomes, chromatin). Bacteria also have plasmids.']
        ] },
      { id: 'gene', title: 'From gene to protein', page: 2,
        must: 'DNA is transcribed to RNA, and RNA is translated to protein.',
        blocks: [
          ['b', '**Transcription:** RNA polymerase reads the template strand (initiation, elongation, termination). Eukaryotes add a cap and tail and splice out introns.',
            '**Translation:** ribosome reads mRNA codons (3 bases); tRNA anticodons bring amino acids. Start is AUG. Stops are UAA, UAG, UGA.',
            '**Redundant code:** 61 codons code for 20 amino acids.']
        ] },
      { id: 'mutation', title: 'Mutations', page: 2,
        must: 'Know silent, missense, nonsense and frameshift.',
        blocks: [
          ['t', ['Type', 'Effect'],
            ['Silent', 'Same amino acid'],
            ['Missense', 'Different amino acid (sickle cell)'],
            ['Nonsense', 'Stop codon, short protein'],
            ['Frameshift', 'Insert or delete not a multiple of 3']],
          ['b', '**Chromosomal:** deletion, duplication, inversion, translocation.']
        ] },
      { id: 'pop', title: 'Population genetics (Hardy-Weinberg)', page: 2,
        must: 'p + q = 1 and p^2 + 2pq + q^2 = 1.',
        blocks: [
          ['b', '**Steps:** find q from q^2 (take the square root), then p = 1 - q, then carriers = 2pq.',
            '**Example:** q^2 = 0.04, so q = 0.2, p = 0.8, and carriers 2pq = 0.32.',
            '**Assumptions:** large population, random mating, no mutation, no migration, no selection.',
            '**Change comes from:** natural selection, genetic drift, gene flow, mutation.']
        ] }
    ]
  }
});
if (typeof module !== 'undefined') module.exports = window.GUIDES;
