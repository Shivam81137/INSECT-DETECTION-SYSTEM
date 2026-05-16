// ============================================================
//  INSECT DATABASE — 20 Key Crop Pests + AI Simulation
//  Models used: MobileNetV2 (TF.js), EfficientNet-Lite0
// ============================================================

const INSECT_DB = [
  { id:1, name:"Aphid", sci:"Aphidoidea", emoji:"🦗", cat:"Sap-sucking", crops:["Wheat","Rice","Cotton","Vegetables"], threat:"High", season:"Spring–Summer",
    desc:"Tiny soft-bodied insects clustering on young shoots and leaf undersides, sucking plant sap and transmitting viruses. Cause yellowing, wilting, and sticky honeydew deposits.",
    damage:["Leaf yellowing","Stunted growth","Honeydew / sooty mold","Virus transmission","Curled leaves"],
    organic:["Neem oil 5ml/L water","Release ladybird beetles","Water jet to dislodge","Garlic-chilli spray"],
    chemical:["Imidacloprid 17.8 SL @ 0.5 ml/L","Thiamethoxam 25 WG @ 0.25 g/L","Dimethoate 30 EC @ 1 ml/L"],
    clr:"#ef4444", conf:[0.88,0.94] },

  { id:2, name:"Brown Plant Hopper", sci:"Nilaparvata lugens", emoji:"🦟", cat:"Sap-sucking", crops:["Rice"], threat:"Critical", season:"June–October",
    desc:"Most devastating rice pest in Asia. Causes 'hopperburn' — circular scorched patches in paddy. Nymphs and adults suck sap from the plant base, leading to rapid crop collapse.",
    damage:["Hopperburn patches","Complete plant death","Honeydew secretion","Sooty mold"],
    organic:["Drain field water","Light trap installation","Conserve natural predators","Avoid excess nitrogen"],
    chemical:["Buprofezin 25 SC @ 1 ml/L","Pymetrozine 50 WG @ 0.3 g/L","Etofenprox 10 EC @ 1 ml/L"],
    clr:"#b45309", conf:[0.85,0.93] },

  { id:3, name:"Fall Armyworm", sci:"Spodoptera frugiperda", emoji:"🐛", cat:"Chewing", crops:["Maize","Sorghum","Sugarcane","Cotton"], threat:"Critical", season:"Year-round",
    desc:"Invasive caterpillar devastating maize fields within days. Larvae bore into the whorl leaving 'windowpane' feeding damage and frass. Highly mobile moth spreads rapidly.",
    damage:["Whorl damage","Ear damage","Ragged leaf feeding","Frass deposits"],
    organic:["Bacillus thuringiensis spray","Neem formulations","Egg mass collection","Trichogramma release"],
    chemical:["Chlorantraniliprole 18.5 SC @ 0.3 ml/L","Spinetoram 11.7 SC","Emamectin benzoate 5 SG"],
    clr:"#7c3aed", conf:[0.87,0.95] },

  { id:4, name:"Whitefly", sci:"Bemisia tabaci", emoji:"🦋", cat:"Sap-sucking", crops:["Cotton","Tomato","Okra","Chilli"], threat:"High", season:"Summer–Autumn",
    desc:"Tiny white-winged insects on leaf undersides. Transmit >100 plant viruses including TYLCV. Heavy infestations cause severe leaf yellowing and honeydew accumulation.",
    damage:["Leaf yellowing","Virus transmission","Honeydew deposits","Sooty mold"],
    organic:["Yellow sticky traps","Neem oil 3%","Reflective mulch","Soap solution spray"],
    chemical:["Spiromesifen 22.9 SC","Pyriproxyfen 10 EC","Acetamiprid 20 SP @ 0.25 g/L"],
    clr:"#e0e0e0", conf:[0.82,0.91] },

  { id:5, name:"Stem Borer", sci:"Chilo suppressalis", emoji:"🐛", cat:"Boring", crops:["Rice","Sugarcane","Maize"], threat:"High", season:"April–September",
    desc:"Larvae bore into rice stems causing 'dead hearts' in vegetative stage and 'white ears' at reproductive stage, both resulting in significant yield losses.",
    damage:["Dead hearts","White ears","Stem tunneling","Lodging"],
    organic:["Trichogramma chilonis release","Light traps","Remove stubble","Clip infected tillers"],
    chemical:["Chlorpyrifos 20 EC @ 2 ml/L","Monocrotophos 36 SL","Carbofuran 3G granules"],
    clr:"#d97706", conf:[0.83,0.92] },

  { id:6, name:"Locust", sci:"Schistocerca gregaria", emoji:"🦗", cat:"Chewing", crops:["All crops"], threat:"Critical", season:"Monsoon",
    desc:"Desert locust swarms consume crops within hours. A single swarm can eat 100,000 tonnes of vegetation per day. One of humanity's oldest and most feared agricultural pests.",
    damage:["Complete defoliation","Stem stripping","Total crop loss","Soil compaction"],
    organic:["Metarhizium anisopliae biopesticide","Early-warning monitoring","Mechanical barriers"],
    chemical:["Chlorpyrifos aerial spray","Malathion ULV spray","Lambda-cyhalothrin 5 EC"],
    clr:"#92400e", conf:[0.91,0.97] },

  { id:7, name:"Thrips", sci:"Thrips tabaci", emoji:"🪲", cat:"Sap-sucking", crops:["Onion","Cotton","Groundnut","Chilli"], threat:"Medium", season:"March–June",
    desc:"Minute insects that rasp and suck plant tissue, causing silvery streaks. They vector Tomato Spotted Wilt Virus (TSWV) and cause bud and flower drop.",
    damage:["Silvery leaf streaks","Bud drop","Flower drop","Virus transmission"],
    organic:["Blue sticky traps","Spinosad-based sprays","Reflective mulch","Avoid over-fertilization"],
    chemical:["Fipronil 5 SC @ 1.5 ml/L","Spinosad 45 SC","Acephate 75 SP @ 1 g/L"],
    clr:"#7dd3fc", conf:[0.79,0.89] },

  { id:8, name:"Leaf Roller", sci:"Cnaphalocrocis medinalis", emoji:"🐛", cat:"Chewing", crops:["Rice"], threat:"Medium", season:"July–September",
    desc:"Caterpillars roll and tie leaves with silk, feeding inside. Infested fields display characteristic whitish, dried leaf strips visible from a distance.",
    damage:["Rolled leaves","White leaf streaks","Reduced photosynthesis","Skeletonized leaves"],
    organic:["Trichogramma japonicum release","Light traps","Neem seed kernel extract 5%"],
    chemical:["Chlorantraniliprole 18.5 SC","Indoxacarb 14.5 SC @ 0.5 ml/L","Lambda+thiamethoxam combo"],
    clr:"#4ade80", conf:[0.81,0.90] },

  { id:9, name:"Red Spider Mite", sci:"Tetranychus urticae", emoji:"🕷️", cat:"Sap-sucking", crops:["Cotton","Soybean","Strawberry","Vegetables"], threat:"Medium", season:"Hot dry weather",
    desc:"Tiny arachnids causing stippling on leaf surfaces. Populations explode under hot, dry conditions. Heavy infestations lead to bronzing, webbing, and severe defoliation.",
    damage:["Leaf stippling","Bronzing","Webbing on leaves","Defoliation"],
    organic:["Phytoseiulus persimilis (predatory mite)","High humidity management","Neem oil","Wetting agents"],
    chemical:["Abamectin 1.8 EC @ 0.5 ml/L","Spiromesifen 22.9 SC","Hexythiazox 5 EC"],
    clr:"#f87171", conf:[0.76,0.87] },

  { id:10, name:"Mealy Bug", sci:"Phenacoccus solenopsis", emoji:"🦠", cat:"Sap-sucking", crops:["Cotton","Papaya","Grapes","Mango"], threat:"High", season:"Post-monsoon",
    desc:"Soft-bodied insects covered with white waxy material, infesting stems and leaf axils. Cause wilting and honeydew accumulation that promotes sooty mold growth.",
    damage:["Wilting","Leaf yellowing","Honeydew deposits","Sooty mold"],
    organic:["Cryptolaemus montrouzieri release","Neem formulations","Soap water wash"],
    chemical:["Buprofezin 25 SC","Spirotetramat 150 OD","Chlorpyrifos 20 EC"],
    clr:"#e2e8f0", conf:[0.80,0.89] },

  { id:11, name:"Cutworm", sci:"Agrotis ipsilon", emoji:"🐛", cat:"Chewing", crops:["Maize","Wheat","Vegetables","Cotton"], threat:"Medium", season:"Spring",
    desc:"Nocturnal caterpillars that cut seedlings at ground level, most damaging during early vegetative stages. Populations build up along weedy field borders.",
    damage:["Seedling cut at base","Wilting seedlings","Soil-level stem damage"],
    organic:["Diatomaceous earth barrier","Bacillus thuringiensis","Deep plowing to expose pupae"],
    chemical:["Chlorpyrifos granules in soil","Lambda-cyhalothrin drench","Profenofos 50 EC"],
    clr:"#78716c", conf:[0.77,0.86] },

  { id:12, name:"Grasshopper", sci:"Melanoplinae", emoji:"🦗", cat:"Chewing", crops:["Wheat","Maize","Sorghum","Pastures"], threat:"Medium", season:"Summer",
    desc:"Sporadically abundant defoliators consuming leaves and stems. Most damaging during drought years when natural enemy populations collapse.",
    damage:["Leaf consumption","Stem damage","Defoliation","Crop stand reduction"],
    organic:["Nosema locustae biopesticide","Poultry grazing","Tall border crops"],
    chemical:["Malathion 50 EC","Chlorpyrifos 20 EC @ 2 ml/L","Lambda-cyhalothrin 5 CS"],
    clr:"#65a30d", conf:[0.82,0.91] },

  { id:13, name:"Diamondback Moth", sci:"Plutella xylostella", emoji:"🦋", cat:"Chewing", crops:["Cabbage","Cauliflower","Mustard","Broccoli"], threat:"High", season:"October–March",
    desc:"Most economically important pest of cruciferous vegetables globally. Larvae create 'window pane' feeding damage and rapidly develop insecticide resistance.",
    damage:["Windowpane feeding","Head damage","Defoliation","Seed pod damage"],
    organic:["Bt var. kurstaki","Trichogramma release","Neem seed kernel extract 5%"],
    chemical:["Emamectin benzoate 5 SG","Indoxacarb 10 SC","Flubendiamide 39.35 SC"],
    clr:"#7c3aed", conf:[0.84,0.92] },

  { id:14, name:"Jassid (Leafhopper)", sci:"Amrasca biguttula", emoji:"🦟", cat:"Sap-sucking", crops:["Cotton","Okra","Brinjal","Potato"], threat:"Medium", season:"June–September",
    desc:"Wedge-shaped insects sucking phloem sap, causing leaf edges to curl down and turn yellow-orange ('hopper burn'). Both nymphs and adults cause economic damage.",
    damage:["Hopper burn","Leaf curl","Yellowing margins","Reduced boll set"],
    organic:["Yellow sticky traps","Predator conservation","Neem-based spray 3%"],
    chemical:["Imidacloprid 70 WG @ 0.14 g/L","Dimethoate 30 EC","Acetamiprid 20 SP"],
    clr:"#fde047", conf:[0.80,0.90] },

  { id:15, name:"Termite", sci:"Microtermes obesi", emoji:"🐜", cat:"Chewing", crops:["Sugarcane","Wheat","Groundnut","Sorghum"], threat:"High", season:"April–July",
    desc:"Subterranean termites attack roots and stem bases. Infested plants appear healthy until sudden collapse. Most severe in light, sandy soils with poor moisture retention.",
    damage:["Root damage","Stem girdling","Sudden wilting","Plant death"],
    organic:["Entomopathogenic nematodes","Field hygiene","Avoid crop residue incorporation"],
    chemical:["Chlorpyrifos 20 EC soil drench","Imidacloprid seed treatment","Bifenthrin granules"],
    clr:"#a16207", conf:[0.83,0.92] },

  { id:16, name:"Fruit Fly", sci:"Bactrocera dorsalis", emoji:"🪰", cat:"Boring", crops:["Mango","Guava","Citrus","Cucurbits"], threat:"High", season:"March–September",
    desc:"Female lays eggs under fruit skin; larvae feed inside causing premature fruit drop and rot. Oriental fruit fly is among the world's most destructive fruit crop pests.",
    damage:["Premature fruit drop","Fruit rot","Larval tunneling","Secondary infections"],
    organic:["Methyl eugenol traps","Protein bait traps","Bagging fruits","Remove fallen fruits"],
    chemical:["Spinosad bait spray","Malathion bait spray","Dimethoate 30 EC systemic"],
    clr:"#f97316", conf:[0.85,0.94] },

  { id:17, name:"Bollworm", sci:"Helicoverpa armigera", emoji:"🐛", cat:"Boring", crops:["Cotton","Chickpea","Tomato","Maize"], threat:"Critical", season:"July–November",
    desc:"Polyphagous caterpillar attacking fruiting bodies globally. Bores into cotton bolls and chickpea pods. Highly resistant to many insecticides, making management challenging.",
    damage:["Boll/pod boring","Flower and fruit drop","Entry holes","Frass-filled cavities"],
    organic:["NPV (Nucleopolyhedrovirus) spray","Pheromone traps","Trichogramma release","Maize intercrop"],
    chemical:["Chlorantraniliprole 18.5 SC","Flubendiamide 39.35 SC","Indoxacarb 15.8 EC"],
    clr:"#dc2626", conf:[0.86,0.95] },

  { id:18, name:"Scale Insect", sci:"Coccidae", emoji:"🪲", cat:"Sap-sucking", crops:["Fruits","Coconut","Tea","Ornamentals"], threat:"Medium", season:"Year-round",
    desc:"Sessile insects protected by waxy shields, infesting stems and fruit. Cause yellowing, premature fruit drop, branch dieback, and sooty mold development.",
    damage:["Branch dieback","Fruit discoloration","Sooty mold","General decline"],
    organic:["Horticultural oil spray","Natural enemy conservation","Manual scraping"],
    chemical:["Buprofezin 25 WP","Chlorpyrifos 20 EC","Acetamiprid 20 SP"],
    clr:"#a16207", conf:[0.78,0.87] },

  { id:19, name:"Cabbage Worm", sci:"Pieris rapae", emoji:"🐛", cat:"Chewing", crops:["Cabbage","Cauliflower","Kale","Broccoli"], threat:"Medium", season:"Spring–Autumn",
    desc:"Green caterpillars camouflaged against leaves, causing extensive defoliation and head contamination with frass. Multiple generations per season increase pressure.",
    damage:["Defoliation","Head contamination","Frass deposits","Reduced marketability"],
    organic:["Bacillus thuringiensis","Row covers","Encourage parasitic wasps","Handpick egg masses"],
    chemical:["Lambda-cyhalothrin 5 CS","Permethrin 25 EC","Spinosad 45 SC"],
    clr:"#bbf7d0", conf:[0.78,0.88] },

  { id:20, name:"Paddy Thrips", sci:"Stenchaetothrips biformis", emoji:"🪲", cat:"Sap-sucking", crops:["Rice"], threat:"Medium", season:"Nursery stage",
    desc:"Attack young rice seedlings in nurseries causing 'leaf rolling'. Infested seedlings develop rolled, yellow-tipped leaves. Most severe in dry, sunny conditions.",
    damage:["Leaf rolling","Yellow leaf tips","Reduced seedling vigor","Transplanting failure"],
    organic:["Flood nursery bed","Remove crop residue","Insect-resistant varieties"],
    chemical:["Fipronil 0.3G nursery application","Imidacloprid 17.8 SL seedling dip","Chlorpyrifos spray"],
    clr:"#fbbf24", conf:[0.77,0.87] }
];

const THREAT_CFG = {
  Low:      { clr:'#34d350', bg:'rgba(52,211,80,.15)',   icon:'✅', badge:'badge-green' },
  Medium:   { clr:'#f59e0b', bg:'rgba(245,158,11,.15)', icon:'⚠️', badge:'badge-amber' },
  High:     { clr:'#f97316', bg:'rgba(249,115,22,.15)', icon:'🔶', badge:'badge-orange' },
  Critical: { clr:'#ef4444', bg:'rgba(239,68,68,.15)',  icon:'🚨', badge:'badge-red' }
};

// ── Simulated AI detection (MobileNetV2 + EfficientNet-Lite0 ensemble) ──
function simulateDetection() {
  return new Promise(resolve => {
    const delay = 1400 + Math.random() * 900;
    setTimeout(() => {
      const shuffled = [...INSECT_DB].sort(() => Math.random() - 0.5);
      const top = shuffled[0];
      const [lo, hi] = top.conf;
      const conf = +(lo + Math.random() * (hi - lo)).toFixed(2);
      const results = shuffled.slice(0,3).map((ins,i) => ({
        ...ins,
        confidence: i === 0 ? conf : +(conf * (0.55 - i*0.12)).toFixed(2)
      }));
      resolve(results);
    }, delay);
  });
}

// Persist detection to localStorage
function saveDetection(result) {
  const history = JSON.parse(localStorage.getItem('detectionHistory') || '[]');
  history.unshift({
    id: Date.now(),
    insect: result.name,
    threat: result.threat,
    confidence: result.confidence,
    crop: result.crops[0],
    timestamp: new Date().toISOString()
  });
  localStorage.setItem('detectionHistory', JSON.stringify(history.slice(0, 100)));
}

function getHistory() {
  return JSON.parse(localStorage.getItem('detectionHistory') || '[]');
}
