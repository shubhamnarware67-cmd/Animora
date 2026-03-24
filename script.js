const animals = [
    {
        id: 'lion',
        name: 'African Lion',
        sci: 'Panthera leo',
        class: 'mammals',
        classLabel: 'Mammals',
        habitat: '🌿 Savanna, Grassland',
        status: 'Vulnerable',
        statusClass: 'tag-vulnerable',
        img: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=600&q=80',
        heroImg: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?w=1400&q=85',
        desc: 'The apex predator of the African savanna, known for its powerful roar and social pride structure.',
        long1: 'The African Lion (Panthera leo) is one of the most iconic and recognizable animals on Earth. Lions are the only truly social wild cats, living in groups called prides that consist of related females, their offspring, and a small number of male lions.',
        long2: 'Unlike most big cats, lions are apex predators that coordinate complex hunts across open grasslands. The females are the primary hunters, working together to take down large prey like wildebeest, zebra, and buffalo. Males defend the pride\'s territory using their famous roar, which can be heard up to 8 km away.',
        facts: {
            'Weight': '120–250 kg', 'Lifespan': '10–14 years (wild)',
            'Length': 'Up to 2.5m', 'Diet': 'Carnivore',
            'Speed': '80 km/h', 'Region': 'Sub-Saharan Africa'
        },
        conservationStatus: 'Vulnerable'
    },
    {
        id: 'tiger',
        name: 'Bengal Tiger',
        sci: 'Panthera tigris tigris',
        class: 'mammals',
        classLabel: 'Mammals',
        habitat: '🌿 Tropical Forests',
        status: 'Endangered',
        statusClass: 'tag-endangered',
        img: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=600&q=80',
        heroImg: 'https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=1400&q=85',
        desc: 'The largest wild cat in the world, instantly recognized by its bold orange coat with black stripes.',
        long1: 'The Bengal Tiger is the most numerous tiger subspecies and is found primarily in India, with smaller populations in Bangladesh, Nepal, and Bhutan. It is a solitary apex predator that hunts deer, wild boar, and other large mammals.',
        long2: 'Tigers are powerful swimmers and often cool off in pools and streams. Each tiger\'s stripe pattern is unique, much like a human fingerprint. Conservation efforts over the past two decades have led to modest population recovery, though habitat loss and poaching remain critical threats.',
        facts: {
            'Weight': '140–300 kg', 'Lifespan': '8–10 years (wild)',
            'Length': 'Up to 3.1m', 'Diet': 'Carnivore',
            'Speed': '65 km/h', 'Region': 'South Asia'
        },
        conservationStatus: 'Endangered'
    },
    {
        id: 'eagle',
        name: 'Bald Eagle',
        sci: 'Haliaeetus leucocephalus',
        class: 'birds',
        classLabel: 'Birds',
        habitat: '🏔️ Coastal & Rivers',
        status: 'Least Concern',
        statusClass: 'tag-least',
        img: 'https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=600&q=80',
        heroImg: 'https://images.unsplash.com/photo-1611689342806-0863700ce1e4?w=1400&q=85',
        desc: 'The national bird of the United States, with a distinctive white head and a wingspan up to 2.4 metres.',
        long1: 'The Bald Eagle is a powerful bird of prey found throughout North America, primarily near large, open bodies of water with abundant food and old-growth trees for nesting. It is the national bird of the United States and a symbol of freedom.',
        long2: 'Once near extinction due to hunting and pesticide use (particularly DDT), the bald eagle has made a remarkable comeback following conservation efforts and the banning of DDT. The species was removed from the U.S. Endangered Species list in 2007.',
        facts: {
            'Weight': '3–6.3 kg', 'Lifespan': 'Up to 28 years',
            'Wingspan': 'Up to 2.4m', 'Diet': 'Piscivore/Carnivore',
            'Speed': '120–160 km/h dive', 'Region': 'North America'
        },
        conservationStatus: 'Least Concern'
    },
    {
        id: 'dolphin',
        name: 'Bottlenose Dolphin',
        sci: 'Tursiops truncatus',
        class: 'mammals',
        classLabel: 'Mammals',
        habitat: '🌊 Ocean, Coastal Waters',
        status: 'Least Concern',
        statusClass: 'tag-least',
        img: 'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?w=600&q=80',
        heroImg: 'https://images.unsplash.com/photo-1607153333879-c174d265f1d2?w=1400&q=85',
        desc: 'Highly intelligent marine mammals known for acrobatic leaping, echolocation, and complex social bonds.',
        long1: 'Bottlenose dolphins are among the most intelligent animals on Earth. They live in groups called pods of up to several dozen individuals, and use echolocation — a biological sonar system — to navigate and find prey.',
        long2: 'These dolphins are known to exhibit cultural behaviors: some populations use marine sponges as foraging tools. They communicate through a complex system of whistles, clicks, and body language. Individuals have unique signature whistles that function like names.',
        facts: {
            'Weight': '150–650 kg', 'Lifespan': '40–60 years',
            'Length': '2–4m', 'Diet': 'Piscivore',
            'Speed': '35 km/h', 'Region': 'Worldwide oceans'
        },
        conservationStatus: 'Least Concern'
    },
    {
        id: 'leopard',
        name: 'Snow Leopard',
        sci: 'Panthera uncia',
        class: 'mammals',
        classLabel: 'Mammals',
        habitat: '🏔️ Mountain Ranges',
        status: 'Vulnerable',
        statusClass: 'tag-vulnerable',
        img: 'https://images.unsplash.com/photo-1525382455947-f319bc05fb35?w=600&q=80',
        heroImg: 'https://images.unsplash.com/photo-1525382455947-f319bc05fb35?w=1400&q=85',
        desc: 'The ghost of the mountains — elusive, ethereal, and perfectly adapted to life on the roof of the world.',
        long1: 'The Snow Leopard inhabits the rugged mountain ranges of Central Asia, including the Himalayas, Karakoram, and Altai Mountains. Its thick, smoke-grey fur provides camouflage among rocks and snow, earning it the nickname "ghost of the mountains."',
        long2: 'Unlike other big cats, snow leopards cannot roar. Instead they communicate through chuffs, growls, and hisses. Their enormous, padded paws act like natural snowshoes. Their long, thick tails — sometimes as long as their body — help with balance on steep terrain and double as a warm wrap in cold temperatures.',
        facts: {
            'Weight': '22–55 kg', 'Lifespan': '15–18 years',
            'Length': 'Up to 1.3m + tail', 'Diet': 'Carnivore',
            'Altitude': 'Up to 5,400m', 'Region': 'Central Asia'
        },
        conservationStatus: 'Vulnerable'
    },
    {
        id: 'whale',
        name: 'Blue Whale',
        sci: 'Balaenoptera musculus',
        class: 'mammals',
        classLabel: 'Mammals',
        habitat: '🌊 Open Ocean',
        status: 'Endangered',
        statusClass: 'tag-endangered',
        img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80',
        heroImg: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1400&q=85',
        desc: 'The largest animal ever known to have existed on Earth — a living monument to the scale of nature.',
        long1: 'The Blue Whale is the largest animal on the planet, reaching lengths of up to 30 meters and weighing up to 200 tonnes. Despite their massive size, blue whales feed almost exclusively on tiny krill, consuming up to 4 tonnes per day during feeding season.',
        long2: 'Blue whales were nearly hunted to extinction during the 20th century, with populations reduced by up to 99%. They are now protected by international law, but continue to face threats from ship strikes, entanglement in fishing gear, and climate change affecting krill populations.',
        facts: {
            'Weight': 'Up to 200 tonnes', 'Lifespan': '80–90 years',
            'Length': 'Up to 30m', 'Diet': 'Krill (filter feeder)',
            'Heart size': 'Size of a car', 'Region': 'All oceans'
        },
        conservationStatus: 'Endangered'
    },
    {
        id: 'gorilla',
        name: 'Mountain Gorilla',
        sci: 'Gorilla beringei beringei',
        class: 'mammals',
        classLabel: 'Mammals',
        habitat: '🌿 Montane Forests',
        status: 'Endangered',
        statusClass: 'tag-endangered',
        img: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&q=80',
        heroImg: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=1400&q=85',
        desc: 'Our closest great ape relatives, living in tight-knit family groups in the misty mountains of East Africa.',
        long1: 'Mountain Gorillas are found in two isolated groups in the volcanic mountains of Uganda, Rwanda, and the Democratic Republic of Congo. They are our closest relatives after chimpanzees, sharing about 98% of human DNA.',
        long2: 'Mountain gorillas live in family groups led by a dominant silverback male. They are herbivores, spending most of their day foraging for leaves, stems, and fruit. Remarkably, their numbers have actually increased in recent years thanks to intensive conservation efforts — a rare success story.',
        facts: {
            'Weight': '135–220 kg', 'Lifespan': '35–40 years',
            'Height': 'Up to 1.8m', 'Diet': 'Herbivore',
            'Population': '~1,000', 'Region': 'East Africa'
        },
        conservationStatus: 'Endangered'
    },
    {
        id: 'macaw',
        name: 'Scarlet Macaw',
        sci: 'Ara macao',
        class: 'birds',
        classLabel: 'Birds',
        habitat: '🌿 Tropical Rainforest',
        status: 'Least Concern',
        statusClass: 'tag-least',
        img: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=600&q=80',
        heroImg: 'https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=1400&q=85',
        desc: 'A living palette of brilliant reds, blues, and yellows soaring through the Latin American jungle canopy.',
        long1: 'The Scarlet Macaw is one of the most visually stunning parrots in the world. Native to the humid evergreen forests of Central and South America, it can be found from Mexico south to Bolivia and Brazil.',
        long2: 'Scarlet macaws are highly intelligent and form strong pair bonds, mating for life. They are known to engage in clay lick behavior, gathering on riverbanks to consume mineral-rich clay that may help neutralize toxins found in some of the seeds they eat.',
        facts: {
            'Weight': '900–1,100g', 'Lifespan': '40–50 years',
            'Wingspan': 'Up to 1.1m', 'Diet': 'Fruits, seeds, nuts',
            'Intelligence': 'Can mimic speech', 'Region': 'Central/South America'
        },
        conservationStatus: 'Least Concern'
    },
    {
        id: 'komodo',
        name: 'Komodo Dragon',
        sci: 'Varanus komodoensis',
        class: 'reptiles',
        classLabel: 'Reptiles',
        habitat: '🏝️ Indonesian Islands',
        status: 'Endangered',
        statusClass: 'tag-endangered',
        img: 'https://images.unsplash.com/photo-1597408116504-dbb9a0c23a7c?w=600&q=80',
        heroImg: 'https://images.unsplash.com/photo-1597408116504-dbb9a0c23a7c?w=1400&q=85',
        desc: 'The world\'s largest living lizard — a real-life dragon that hunts deer and even water buffalo.',
        long1: 'The Komodo Dragon is the world\'s largest living lizard, reaching up to 3 meters in length and 70 kg in weight. It is found only on a handful of Indonesian islands, including Komodo, Rinca, and Flores.',
        long2: 'Komodo dragons are ambush predators with a lethal combination of venom and bacteria in their saliva. They use their forked tongues to detect the scent of prey from up to 9.5 km away. Females can reproduce through parthenogenesis — producing offspring without fertilization.',
        facts: {
            'Weight': 'Up to 70 kg', 'Lifespan': '30 years',
            'Length': 'Up to 3m', 'Diet': 'Carnivore',
            'Speed': 'Up to 20 km/h', 'Region': 'Komodo Islands, Indonesia'
        },
        conservationStatus: 'Endangered'
    },
    {
        id: 'clownfish',
        name: 'Clownfish',
        sci: 'Amphiprioninae',
        class: 'fish',
        classLabel: 'Fish',
        habitat: '🐚 Coral Reefs',
        status: 'Least Concern',
        statusClass: 'tag-least',
        img: 'https://images.unsplash.com/photo-1544552866-d3ed42536cfd?w=600&q=80',
        heroImg: 'https://images.unsplash.com/photo-1544552866-d3ed42536cfd?w=1400&q=85',
        desc: 'Vivid orange and white fish with a unique symbiotic relationship with sea anemones on coral reefs.',
        long1: 'Clownfish, or anemonefish, are small reef fish famous for their striking orange and white coloring and their remarkable partnership with sea anemones. They are immune to the anemone\'s stinging tentacles due to a protective mucus coat.',
        long2: 'All clownfish are born male. When a dominant female dies, the dominant male changes sex to become female — a process called sequential hermaphroditism. This unique adaptation ensures the breeding pair can always be reconstituted.',
        facts: {
            'Weight': '~250g', 'Lifespan': '6–10 years',
            'Length': '7–15 cm', 'Diet': 'Omnivore',
            'Partner': 'Sea anemone', 'Region': 'Indian & Pacific Oceans'
        },
        conservationStatus: 'Least Concern'
    },
    {
        id: 'monarch',
        name: 'Monarch Butterfly',
        sci: 'Danaus plexippus',
        class: 'insects',
        classLabel: 'Insects',
        habitat: '🌸 Meadows & Forests',
        status: 'Endangered',
        statusClass: 'tag-endangered',
        img: 'https://images.unsplash.com/photo-1444927714506-8492d94b4e3d?w=600&q=80',
        heroImg: 'https://images.unsplash.com/photo-1444927714506-8492d94b4e3d?w=1400&q=85',
        desc: 'Famous for its epic 4,000-km migration across North America, guided only by the sun and magnetic fields.',
        long1: 'The Monarch Butterfly undertakes one of the most spectacular migrations of any animal on Earth — travelling up to 4,000 km from Canada and the United States to overwinter in the oyamel fir forests of central Mexico.',
        long2: 'Monarch populations have declined by more than 80% in recent decades due to habitat loss, pesticide use, and climate change. Their exclusive reliance on milkweed plants for breeding makes them particularly vulnerable to agricultural changes that reduce milkweed availability.',
        facts: {
            'Weight': '0.27–0.75g', 'Lifespan': '6–8 weeks',
            'Wingspan': '8.9–10.2 cm', 'Diet': 'Nectar',
            'Migration': 'Up to 4,000 km', 'Region': 'North & Central America'
        },
        conservationStatus: 'Endangered'
    },
    {
        id: 'axolotl',
        name: 'Axolotl',
        sci: 'Ambystoma mexicanum',
        class: 'amphibians',
        classLabel: 'Amphibians',
        habitat: '💧 Lakes & Canals',
        status: 'Critically Endangered',
        statusClass: 'tag-endangered',
        img: 'https://images.unsplash.com/photo-1586671267731-da2cf3ceeb93?w=600&q=80',
        heroImg: 'https://images.unsplash.com/photo-1586671267731-da2cf3ceeb93?w=1400&q=85',
        desc: 'A remarkable neotenic salamander that retains its juvenile features throughout life and can regenerate limbs.',
        long1: 'The Axolotl is a Mexican salamander known for its extraordinary regenerative abilities — it can regrow entire limbs, heart tissue, and even parts of its brain without scarring. Scientists are actively studying these abilities for potential medical applications.',
        long2: 'Unlike most amphibians, axolotls exhibit neoteny: they reach reproductive maturity without undergoing metamorphosis, retaining their larval characteristics throughout their lives. They are critically endangered in the wild, found only in the lake complex of Xochimilco near Mexico City.',
        facts: {
            'Weight': '60–227g', 'Lifespan': '10–15 years',
            'Length': '15–30 cm', 'Diet': 'Worms, insects, fish',
            'Superpower': 'Full limb regeneration', 'Region': 'Mexico City lakes'
        },
        conservationStatus: 'Critically Endangered'
    }
];

const statusLadder = [
    { label: 'Extinct', color: '#222', text: '#fff' },
    { label: 'Critically Endangered', color: '#8B0000', text: '#fff' },
    { label: 'Endangered', color: '#A33B20', text: '#fff' },
    { label: 'Vulnerable', color: '#D4832A', text: '#fff' },
    { label: 'Near Threatened', color: '#8A8A00', text: '#fff' },
    { label: 'Least Concern', color: '#2C4A2E', text: '#fff' }
];

let currentFilter = 'all';

function showPage(name) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + name).classList.add('active');
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    const map = { home: 0, animals: 1, about: 2, contact: 3 };
    if (map[name] !== undefined) {
        document.querySelectorAll('.nav-link')[map[name]].classList.add('active');
    }
    window.scrollTo(0, 0);
    if (name === 'animals') renderAnimals(currentFilter);
}

function filterAnimals(cat) {
    currentFilter = cat;
    showPage('animals');
    document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.toggle('active', b.textContent.trim().toLowerCase() === cat || (cat === 'all' && b.textContent.trim() === 'All'));
    });
}

function setFilter(btn, cat) {
    currentFilter = cat;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderAnimals(cat);
}

function renderAnimals(filter) {
    const grid = document.getElementById('animals-grid');
    const filtered = filter === 'all' ? animals : animals.filter(a => a.class === filter);
    grid.innerHTML = filtered.map(a => `
    <div class="animal-card" onclick="showAnimal('${a.id}')">
      <div class="animal-card-img">
        <img src="${a.img}" alt="${a.name}" loading="lazy">
      </div>
      <div class="animal-card-body">
        <div class="ac-class">${a.classLabel}</div>
        <div class="ac-name">${a.name}</div>
        <div class="ac-sci">${a.sci}</div>
        <div class="ac-desc">${a.desc}</div>
        <div class="ac-footer">
          <span class="ac-habitat">${a.habitat}</span>
          <span class="card-tag ${a.statusClass}">${a.status}</span>
        </div>
      </div>
    </div>
  `).join('');
}

function showAnimal(id) {
    const a = animals.find(x => x.id === id);
    if (!a) return;

    const factRows = Object.entries(a.facts).map(([k, v]) =>
        `<div class="fact-row"><span class="fact-key">${k}</span><span class="fact-val">${v}</span></div>`
    ).join('');

    const ladder = statusLadder.map(s => {
        const active = s.label === a.conservationStatus || (a.conservationStatus === 'Critically Endangered' && s.label === 'Critically Endangered');
        return `<div class="status-rung ${active ? 'active-status' : 'inactive'}" style="background:${s.color};">
      <div class="status-dot" style="background:${s.text};opacity:0.6"></div>
      <span style="color:${s.text};font-size:0.75rem;">${s.label}</span>
    </div>`;
    }).join('');

    document.getElementById('detail-content').innerHTML = `
    <div class="detail-hero">
      <img src="${a.heroImg}" alt="${a.name}">
      <div class="detail-hero-overlay">
        <div class="detail-breadcrumb">
          <span onclick="showPage('home')">Home</span> &nbsp;/&nbsp;
          <span onclick="showPage('animals')">Animals</span> &nbsp;/&nbsp; ${a.name}
        </div>
        <h1 class="detail-title">${a.name}</h1>
        <div class="detail-sci">${a.sci}</div>
        <div class="detail-tags">
          <span class="card-tag ${a.statusClass}">${a.status}</span>
          <span class="card-tag" style="background:rgba(58,124,165,0.8);color:white;">${a.classLabel}</span>
        </div>
      </div>
    </div>
    <div class="detail-body">
      <div class="detail-text">
        <h2>About the ${a.name}</h2>
        <p>${a.long1}</p>
        <p>${a.long2}</p>
        <h3>Habitat & Distribution</h3>
        <p>This species is found in <strong style="color:var(--cream);">${a.habitat.replace(/[^\w\s,]/g, '').trim()}</strong> environments. ${a.facts['Region'] ? `Its primary range includes <strong style="color:var(--cream);">${a.facts['Region']}</strong>.` : ''}</p>
        <button class="back-btn" onclick="showPage('animals')">← Back to Animals</button>
      </div>
      <div class="detail-sidebar">
        <div class="detail-fact-card">
          <h4>Quick Facts</h4>
          ${factRows}
        </div>
        <div class="conservation-bar">
          <h4>Conservation Status</h4>
          <div class="status-ladder">${ladder}</div>
        </div>
      </div>
    </div>
  `;

    showPage('detail');
}

function handleSubmit() {
    const btn = document.querySelector('.submit-btn');
    btn.textContent = '✓ Message Sent!';
    btn.style.background = '#2C4A2E';
    setTimeout(() => {
        btn.textContent = 'Send Message →';
        btn.style.background = '';
    }, 3000);
}

// Init
renderAnimals('all');
