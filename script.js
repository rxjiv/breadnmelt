(() => {
    // Image files used by the live sandwich preview.
    const assets = {
        "italian-bottom": "assets/ingredient-italian-bottom.webp",
        "italian-top": "assets/ingredient-italian-top.webp",
        "sesame-bottom": "assets/ingredient-sesame-bottom.webp",
        "sesame-top": "assets/ingredient-sesame-top.webp",
        "turkey": "assets/ingredient-turkey.webp",
        "chicken": "assets/ingredient-chicken.webp",
        "beef": "assets/ingredient-beef.webp",
        "provolone": "assets/ingredient-provolone.webp",
        "cheddar": "assets/ingredient-cheddar.webp",
        "lettuce": "assets/ingredient-lettuce.webp",
        "tomato": "assets/ingredient-tomato.webp",
        "pickles": "assets/ingredient-pickles.webp"
    };
    assets["wholewheat-bottom"] = assets["italian-bottom"];
    assets["wholewheat-top"] = assets["italian-top"];
    assets["wrap-bottom"] = assets["lettuce"];
    assets["wrap-top"] = assets["lettuce"];
    assets["flour-white-bottom"] = "assets/ingredient-flour-white-bottom.webp";
    assets["flour-white-top"] = "assets/ingredient-flour-white-top.webp";
    assets["flour-wheat-bottom"] = "assets/ingredient-flour-wheat-bottom.webp";
    assets["flour-wheat-top"] = "assets/ingredient-flour-wheat-top.webp";
    // Transparent ingredient layers and matching selection thumbnails.
    Object.assign(assets, {
    "deluxe-ham": "assets/layer-deluxe-ham.webp",
    "mortadella": "assets/layer-mortadella.webp",
    "genoa-salami": "assets/layer-genoa-salami.webp",
    "pepperoni": "assets/layer-pepperoni.webp",
    "sliced-boiled-egg": "assets/layer-sliced-boiled-egg.webp",
    "pastrami": "assets/layer-pastrami.webp",
    "sweet-capicola": "assets/layer-sweet-capicola.webp",
    "hot-capicola": "assets/layer-hot-capicola.webp",
    "bacon": "assets/layer-bacon.webp",
    "egg-salad": "assets/layer-egg-salad.webp",
    "tuna-salad": "assets/layer-tuna-salad.webp",
    "chicken-salad": "assets/layer-chicken-salad.webp",
    "chickpea-salad": "assets/layer-chickpea-salad.webp",
    "marinated-tofu": "assets/layer-marinated-tofu.webp",
    "american": "assets/layer-american.webp",
    "pepper-jack": "assets/layer-pepper-jack.webp",
    "swiss": "assets/layer-swiss.webp",
    "shredded-parmesan": "assets/layer-shredded-parmesan.webp",
    "fresh-mozzarella": "assets/layer-fresh-mozzarella.webp",
    "vegan-mozzarella": "assets/layer-vegan-mozzarella.webp",
    "onion": "assets/layer-onion.webp",
    "spinach": "assets/layer-spinach.webp",
    "arugula": "assets/layer-arugula.webp",
    "red-cabbage": "assets/layer-red-cabbage.webp",
    "cucumber": "assets/layer-cucumber.webp",
    "sweet-peppers": "assets/layer-sweet-peppers.webp",
    "spicy-peppers": "assets/layer-spicy-peppers.webp",
    "semi-dried-tomatoes": "assets/layer-semi-dried-tomatoes.webp",
    "pickled-jalapeños": "assets/layer-pickled-jalapenos.webp",
    "sour-cream-n’-onion-chips": "assets/layer-sour-cream-n-onion-chips.webp",
    "coleslaw": "assets/layer-coleslaw.webp",
    "olive-salad": "assets/layer-olive-salad.webp",
    "avocado": "assets/layer-avocado.webp",
    "mayo": "assets/layer-mayo.webp",
    "ranch": "assets/layer-ranch.webp",
    "oil-n’-vinegar": "assets/layer-oil-n-vinegar.webp",
    "caesar": "assets/layer-caesar.webp",
    "honey-mustard": "assets/layer-honey-mustard.webp",
    "balsamic-glaze": "assets/layer-balsamic-glaze.webp",
    "russian-dressing": "assets/layer-russian-dressing.webp",
    "spicy-mustard": "assets/layer-spicy-mustard.webp",
    "balsamic-vinaigrette": "assets/layer-balsamic-vinaigrette.webp",
    "mike’s-hot-honey": "assets/layer-mikes-hot-honey.webp",
    "nando’s-peri-peri": "assets/layer-nandos-peri-peri.webp",
    "garlic-aioli": "assets/layer-garlic-aioli.webp",
    "creamy-pesto": "assets/layer-creamy-pesto.webp",
    "chipotle-mayo": "assets/layer-chipotle-mayo.webp",
    "scallion-oil": "assets/layer-scallion-oil.webp",
    "sweet-bbq": "assets/layer-sweet-bbq.webp",
    "horseradish-mayo": "assets/layer-horseradish-mayo.webp",
    "vegan-mayo": "assets/layer-vegan-mayo.webp",
    "vegan-chipotle-mayo": "assets/layer-vegan-chipotle-mayo.webp",
    "salt-&-pepper": "assets/layer-salt-and-pepper.webp"
});
    const thumbAssets = {
        "italian": assets["italian-top"],
        "wholewheat": assets["wholewheat-top"],
        "wrap": assets["lettuce"],
        "doubleMeat": assets["beef"],
        "doubleCheese": assets["cheddar"]
    };
    // Builder options and example prices.
    const groups = [
        { key: 'size', title: 'Choose your size', type: 'radio', options: [
                ['mini', 'Mini', 6.95, null, '6 inches'],
                ['regular', 'Regular', 11.95, null, '9 inches'],
                ['stacked', 'STACKED', 17.95, null, '14 inches'],
                ['flour', 'Flour Wrap', 0, null, 'Tortilla wrap']
            ] },
        { key: 'bread', title: 'Choose your bread', hint: 'White or whole wheat for subs and flour wraps.', type: 'radio', options: [
                ['italian', 'White', 0, 'italian-top'],
                ['wholewheat', 'Whole wheat', 0, 'wholewheat-top']
            ] },
        { key: 'lettuceWrap', title: 'Bread-free option', type: 'checkbox', options: [
                ['wrap', 'Lettuce wrap', 0, 'lettuce']
            ] },
        {
            "key": "proteins",
            "title": "Pick your proteins",
            "type": "checkbox",
            "hint": "Choose as many as you like.",
            "options": [
                [
                    "turkey",
                    "Turkey",
                    1.5,
                    "turkey"
                ],
                [
                    "deluxe-ham",
                    "Deluxe Ham",
                    1.5,
                    "deluxe-ham"
                ],
                [
                    "mortadella",
                    "Mortadella",
                    1.5,
                    "mortadella"
                ],
                [
                    "genoa-salami",
                    "Genoa Salami",
                    1.5,
                    "genoa-salami"
                ],
                [
                    "pepperoni",
                    "Pepperoni",
                    1.5,
                    "pepperoni"
                ],
                [
                    "sliced-boiled-egg",
                    "Sliced Boiled Egg",
                    1.5,
                    "sliced-boiled-egg"
                ],
                [
                    "roast-chicken",
                    "Roast Chicken",
                    2.5,
                    "chicken"
                ],
                [
                    "honey-maple-turkey",
                    "Honey Maple Turkey",
                    2.5,
                    "turkey"
                ],
                [
                    "roast-beef",
                    "Roast Beef",
                    2.5,
                    "beef"
                ],
                [
                    "pastrami",
                    "Pastrami",
                    2.5,
                    "pastrami"
                ],
                [
                    "sweet-capicola",
                    "Sweet Capicola",
                    2.5,
                    "sweet-capicola"
                ],
                [
                    "hot-capicola",
                    "Hot Capicola",
                    2.5,
                    "hot-capicola"
                ],
                [
                    "bacon",
                    "Bacon",
                    2.5,
                    "bacon"
                ],
                [
                    "egg-salad",
                    "Egg Salad",
                    2.5,
                    "egg-salad"
                ],
                [
                    "tuna-salad",
                    "Tuna Salad",
                    2.5,
                    "tuna-salad"
                ],
                [
                    "chicken-salad",
                    "Chicken Salad",
                    2.5,
                    "chicken-salad"
                ],
                [
                    "chickpea-salad",
                    "Chickpea Salad",
                    2.5,
                    "chickpea-salad"
                ],
                [
                    "marinated-tofu",
                    "Marinated Tofu",
                    2.5,
                    "marinated-tofu"
                ]
            ]
        },
        {
            "key": "cheeses",
            "title": "Add your cheeses",
            "type": "checkbox",
            "hint": "Choose as many as you like.",
            "options": [
                [
                    "american",
                    "American",
                    1.25,
                    "american"
                ],
                [
                    "provolone",
                    "Provolone",
                    1.25,
                    "provolone"
                ],
                [
                    "pepper-jack",
                    "Pepper Jack",
                    1.25,
                    "pepper-jack"
                ],
                [
                    "swiss",
                    "Swiss",
                    1.25,
                    "swiss"
                ],
                [
                    "shredded-parmesan",
                    "Shredded Parmesan",
                    1.25,
                    "shredded-parmesan"
                ],
                [
                    "fresh-mozzarella",
                    "Fresh Mozzarella",
                    1.5,
                    "fresh-mozzarella"
                ],
                [
                    "vegan-cheddar",
                    "Vegan Cheddar",
                    1.5,
                    "cheddar"
                ],
                [
                    "vegan-mozzarella",
                    "Vegan Mozzarella",
                    1.5,
                    "vegan-mozzarella"
                ]
            ]
        },
        {
            "key": "toppings",
            "title": "Load up the toppings",
            "type": "checkbox",
            "hint": "Choose as many as you like.",
            "options": [
                [
                    "lettuce",
                    "Lettuce",
                    0,
                    "lettuce"
                ],
                [
                    "tomato",
                    "Tomato",
                    0,
                    "tomato"
                ],
                [
                    "onion",
                    "Onion",
                    0,
                    "onion"
                ],
                [
                    "salt-&-pepper",
                    "Salt & Pepper",
                    0,
                    "salt-&-pepper"
                ],
                [
                    "spinach",
                    "Spinach",
                    0.25,
                    "spinach"
                ],
                [
                    "arugula",
                    "Arugula",
                    0.25,
                    "arugula"
                ],
                [
                    "red-cabbage",
                    "Red Cabbage",
                    0.25,
                    "red-cabbage"
                ],
                [
                    "cucumber",
                    "Cucumber",
                    0.25,
                    "cucumber"
                ],
                [
                    "pickles",
                    "Pickles",
                    0.25,
                    "pickles"
                ],
                [
                    "sweet-peppers",
                    "Sweet Peppers",
                    0.5,
                    "sweet-peppers"
                ],
                [
                    "spicy-peppers",
                    "Spicy Peppers",
                    0.5,
                    "spicy-peppers"
                ],
                [
                    "semi-dried-tomatoes",
                    "Semi Dried Tomatoes",
                    0.5,
                    "semi-dried-tomatoes"
                ],
                [
                    "pickled-jalapeños",
                    "Pickled Jalapeños",
                    0.5,
                    "pickled-jalapeños"
                ],
                [
                    "sour-cream-n’-onion-chips",
                    "Sour Cream N’ Onion Chips",
                    0.5,
                    "sour-cream-n’-onion-chips"
                ],
                [
                    "coleslaw",
                    "Coleslaw",
                    1,
                    "coleslaw"
                ],
                [
                    "olive-salad",
                    "Olive Salad",
                    1,
                    "olive-salad"
                ],
                [
                    "avocado",
                    "Avocado",
                    1,
                    "avocado"
                ]
            ]
        },
        {
            "key": "sauces",
            "title": "Get saucy",
            "type": "checkbox",
            "hint": "Choose as many as you like.",
            "options": [
                [
                    "mayo",
                    "Mayo",
                    0.25,
                    "mayo"
                ],
                [
                    "ranch",
                    "Ranch",
                    0.25,
                    "ranch"
                ],
                [
                    "oil-n’-vinegar",
                    "Oil N’ Vinegar",
                    0.25,
                    "oil-n’-vinegar"
                ],
                [
                    "caesar",
                    "Caesar",
                    0.25,
                    "caesar"
                ],
                [
                    "honey-mustard",
                    "Honey Mustard",
                    0.25,
                    "honey-mustard"
                ],
                [
                    "balsamic-glaze",
                    "Balsamic Glaze",
                    0.25,
                    "balsamic-glaze"
                ],
                [
                    "russian-dressing",
                    "Russian Dressing",
                    0.25,
                    "russian-dressing"
                ],
                [
                    "spicy-mustard",
                    "Spicy Mustard",
                    0.25,
                    "spicy-mustard"
                ],
                [
                    "balsamic-vinaigrette",
                    "Balsamic Vinaigrette",
                    0.25,
                    "balsamic-vinaigrette"
                ],
                [
                    "mike’s-hot-honey",
                    "Mike’s Hot Honey",
                    0.5,
                    "mike’s-hot-honey"
                ],
                [
                    "nando’s-peri-peri",
                    "Nando’s Peri Peri",
                    0.5,
                    "nando’s-peri-peri"
                ],
                [
                    "garlic-aioli",
                    "Garlic Aioli",
                    0.5,
                    "garlic-aioli"
                ],
                [
                    "creamy-pesto",
                    "Creamy Pesto",
                    0.5,
                    "creamy-pesto"
                ],
                [
                    "chipotle-mayo",
                    "Chipotle Mayo",
                    0.5,
                    "chipotle-mayo"
                ],
                [
                    "scallion-oil",
                    "Scallion Oil",
                    0.5,
                    "scallion-oil"
                ],
                [
                    "sweet-bbq",
                    "Sweet BBQ",
                    0.5,
                    "sweet-bbq"
                ],
                [
                    "horseradish-mayo",
                    "Horseradish Mayo",
                    0.5,
                    "horseradish-mayo"
                ],
                [
                    "vegan-mayo",
                    "Vegan Mayo",
                    0.5,
                    "vegan-mayo"
                ],
                [
                    "vegan-chipotle-mayo",
                    "Vegan Chipotle Mayo",
                    0.5,
                    "vegan-chipotle-mayo"
                ]
            ]
        },
        {
    "key": "extras",
    "title": "Stack it higher",
    "type": "checkbox",
    "hint": "Extra portions charged at the listed ingredient price.",
    "options": [
        [
            "doubleMeat",
            "Double selected meats",
            0
        ],
        [
            "doubleCheese",
            "Double selected cheeses",
            0
        ]
    ]
}
    ];
    // Initial selection and reset state.
    const defaults = () => ({ size: 'regular', bread: 'italian', lettuceWrap: [], proteins: [], cheeses: [], toppings: [], sauces: [], extras: [] });
    let state = defaults(), cart = [];
    const $ = id => document.getElementById(id);
    const money = n => '$' + n.toFixed(2);
    // Base pricing is specified in the size options. Flour wrap price is unconfirmed.
    const base = 0;
    const selected = (g, v) => Array.isArray(state[g]) ? state[g].includes(v) : state[g] === v;
    const groupByKey = k => groups.find(x => x.key === k);
    const getOption = (g, v) => groupByKey(g).options.find(x => x[0] === v);
    const optionOrder = (g, v) => groupByKey(g).options.findIndex(x => x[0] === v);
    function sanitizeState() {
        if (state.size === 'flour')
            state.lettuceWrap = [];
        if (!state.proteins.length)
            state.extras = state.extras.filter(x => x !== 'doubleMeat');
        if (!state.cheeses.length)
            state.extras = state.extras.filter(x => x !== 'doubleCheese');
    }
    const cost = () => base + groups.reduce((sum, g) => sum + g.options.filter(o => selected(g.key, o[0])).reduce((n, o) => n + o[2], 0), 0) + (state.extras.includes('doubleMeat') ? state.proteins.reduce((n,v)=>n+getOption('proteins',v)[2],0):0) + (state.extras.includes('doubleCheese') ? state.cheeses.reduce((n,v)=>n+getOption('cheeses',v)[2],0):0);
    // Build the ingredient controls.
    function renderOptions() {
        const root = $('builder-options');
        root.innerHTML = '';
        groups.forEach((g, i) => {
            const fs = document.createElement('fieldset');
            fs.className = 'option-group';
            const legend = document.createElement('legend');
            legend.innerHTML = '<span class="option-number">0' + (i + 1) + '</span>' + g.title;
            fs.append(legend);
            if (g.hint) {
                const p = document.createElement('p');
                p.className = 'option-hint';
                p.textContent = g.hint;
                fs.append(p);
            }
            const grid = document.createElement('div');
            grid.className = 'option-grid';
            g.options.forEach(o => {
                const label = document.createElement('label');
                label.className = 'ingredient-choice';
                const input = document.createElement('input');
                input.type = g.type;
                input.name = g.key;
                input.value = o[0];
                input.checked = selected(g.key, o[0]);
                label.append(input);
                const thumbSrc = thumbAssets[o[0]] || (o[3] ? assets[o[3]] : null);
                if (thumbSrc) {
                    const img = document.createElement('img');
                    img.className = 'ingredient-thumb';
                    img.src = thumbSrc;
                    img.alt = '';
                    label.append(img);
                }
                const text = document.createElement('span');
                text.className = 'opt-text';
                text.textContent = o[1];
                const price = document.createElement('span');
                price.className = 'opt-price';
                price.textContent = g.key === 'size' ? o[4] + ' · ' + (o[0]==='flour'?'Price TBD':money(o[2])) : g.key==='extras'?'Per selected portion':(o[2] ? '+' + money(o[2]) : 'Included');
                text.append(price);
                label.append(text);
                grid.append(label);
                input.addEventListener('change', () => {
                    if (g.type === 'radio') {
                        state[g.key] = o[0];
                    }
                    else {
                        state[g.key] = input.checked ? [...state[g.key], o[0]] : state[g.key].filter(x => x !== o[0]);
                        state[g.key].sort((a, b) => optionOrder(g.key, a) - optionOrder(g.key, b));
                    }
                    sanitizeState();
                    update();
                });
            });
            fs.append(grid);
            if (g.key === 'size') {
                const back = document.createElement('button');
                back.type = 'button';
                back.id = 'switch-subs';
                back.className = 'reset-btn switch-subs';
                back.textContent = '← Switch back to subs';
                back.hidden = true;
                back.addEventListener('click', () => { state.size = 'regular'; update(); });
                fs.append(back);
            }
            root.append(fs);
        });
    }
    function summary() {
        const bread = getOption('bread', state.bread)[1];
        const a = state.size === 'flour' ? [bread + ' flour wrap'] : [getOption('size', state.size)[1] + ' (' + getOption('size', state.size)[4] + ')', state.lettuceWrap.length ? 'Lettuce wrap' : bread + ' bread'];
        if (state.proteins.length) {
            const proteinLabel = state.proteins.map(v => getOption('proteins', v)[1]).join(' + ');
            a.push((state.extras.includes('doubleMeat') ? 'Double ' : '') + proteinLabel);
        }
        else
            a.push('No meat');
        if (state.cheeses.length) {
            const cheeseLabel = state.cheeses.map(v => getOption('cheeses', v)[1]).join(' + ');
            a.push((state.extras.includes('doubleCheese') ? 'Extra ' : '') + cheeseLabel);
        }
        else
            a.push('No cheese');
        state.toppings.forEach(v => a.push(getOption('toppings', v)[1]));
        state.sauces.forEach(v => a.push(getOption('sauces', v)[1]));
        return a.join(' · ');
    }
    const photoRatios = { "italian-bottom": 0.16314199395770393, "italian-top": 0.19469026548672566, "sesame-bottom": 0.1634182908545727, "sesame-top": 0.17664233576642335, "turkey": 0.17888563049853373, "chicken": 0.17761194029850746, "beef": 0.19096209912536444, "provolone": 0.16468842729970326, "cheddar": 0.17391304347826086, "lettuce": 0.22238586156111928, "tomato": 0.16326530612244897, "pickles": 0.15519765739385066, "wholewheat-bottom": 0.16314199395770393, "wholewheat-top": 0.19469026548672566, "wrap-bottom": 0.22238586156111928, "wrap-top": 0.22238586156111928 };
    ['white', 'wheat'].forEach(k => ['bottom', 'top'].forEach(side => { photoRatios['flour-' + k + '-' + side] = 142 / 680; }));
    Object.assign(photoRatios, {
    "deluxe-ham": 0.154412,
    "mortadella": 0.154412,
    "genoa-salami": 0.154412,
    "pepperoni": 0.154412,
    "sliced-boiled-egg": 0.154412,
    "pastrami": 0.154412,
    "sweet-capicola": 0.154412,
    "hot-capicola": 0.154412,
    "bacon": 0.154412,
    "egg-salad": 0.154412,
    "tuna-salad": 0.154412,
    "chicken-salad": 0.154412,
    "chickpea-salad": 0.132353,
    "marinated-tofu": 0.132353,
    "american": 0.132353,
    "pepper-jack": 0.132353,
    "swiss": 0.132353,
    "shredded-parmesan": 0.114706,
    "fresh-mozzarella": 0.132353,
    "vegan-mozzarella": 0.132353,
    "onion": 0.114706,
    "spinach": 0.114706,
    "arugula": 0.114706,
    "red-cabbage": 0.142647,
    "cucumber": 0.142647,
    "sweet-peppers": 0.142647,
    "spicy-peppers": 0.142647,
    "semi-dried-tomatoes": 0.142647,
    "pickled-jalapeños": 0.142647,
    "sour-cream-n’-onion-chips": 0.142647,
    "coleslaw": 0.142647,
    "olive-salad": 0.142647,
    "avocado": 0.147059,
    "mayo": 0.061765,
    "ranch": 0.061765,
    "oil-n’-vinegar": 0.061765,
    "caesar": 0.061765,
    "honey-mustard": 0.061765,
    "balsamic-glaze": 0.061765,
    "russian-dressing": 0.061765,
    "spicy-mustard": 0.061765,
    "balsamic-vinaigrette": 0.061765,
    "mike’s-hot-honey": 0.061765,
    "nando’s-peri-peri": 0.061765,
    "garlic-aioli": 0.061765,
    "creamy-pesto": 0.061765,
    "chipotle-mayo": 0.061765,
    "scallion-oil": 0.061765,
    "sweet-bbq": 0.061765,
    "horseradish-mayo": 0.061765,
    "vegan-mayo": 0.061765,
    "vegan-chipotle-mayo": 0.061765,
    "salt-&-pepper": 0.038235
});
    const SVG_NS = 'http://www.w3.org/2000/svg';
    let previousKeys = new Set();
    // Render and fit the ingredient stack inside the preview.
    function drawSandwich(layers) {
        const root = $('sandwich-stack');
        const svg = document.createElementNS(SVG_NS, 'svg');
        svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
        svg.setAttribute('aria-hidden', 'true');
        const W = 680, pieces = [];
        const lengthFactor = { mini: 6 / 14, regular: 9 / 14, stacked: 1, flour: 9 / 14 }[state.size];
        let height = 0, previousHeight = 0;
        const seen = {};
        layers.forEach((key, index) => {
            const width = W * lengthFactor * (key.startsWith('wrap') ? 1.0 : key === 'lettuce' ? 0.98 : 1);
            const h = width * photoRatios[key];
            // Overlap the photos so the filling is compact and the bread stays visible.
            const isSauce = groupByKey('sauces').options.some(option => option[0] === key) || key === 'salt-&-pepper';
            const overlap = index ? Math.min(previousHeight, h) * (isSauce ? .24 : key.endsWith('-top') ? .40 : .48) : 0;
            const bottom = height - overlap;
            height = bottom + h;
            previousHeight = h;
            pieces.push({ key, width, h, bottom, uid: key + '-' + (seen[key] = (seen[key] || 0) + 1) });
        });
        const padX = 44, padY = 50;
        const frameHeight = Math.max(380, height + 2 * padY);
        svg.setAttribute('viewBox', `${-padX} ${(height - frameHeight) / 2} ${W + 2 * padX} ${frameHeight}`);
        const shadow = document.createElementNS(SVG_NS, 'ellipse');
        shadow.setAttribute('cx', W / 2);
        shadow.setAttribute('cy', height + 10);
        shadow.setAttribute('rx', W * lengthFactor * .44);
        shadow.setAttribute('ry', 12);
        shadow.setAttribute('fill', '#694a36');
        shadow.setAttribute('opacity', '.16');
        svg.append(shadow);
        pieces.forEach(p => {
            const el = document.createElementNS(SVG_NS, 'image');
            el.setAttribute('href', assets[p.key]);
            el.setAttribute('x', (W - p.width) / 2);
            el.setAttribute('y', height - p.bottom - p.h);
            el.setAttribute('width', p.width);
            el.setAttribute('height', p.h);
            el.setAttribute('data-key', p.key);
            el.setAttribute('data-uid', p.uid);
            if (!previousKeys.has(p.uid))
                el.setAttribute('class', 'new-layer');
            svg.append(el);
        });
        previousKeys = new Set(pieces.map(p => p.uid));
        root.replaceChildren(svg);
    }
    function update() {
        sanitizeState();
        document.querySelectorAll('#builder-options input').forEach(i => {
            i.checked = selected(i.name, i.value);
            if (i.name === 'size')
                i.disabled = state.size === 'flour' && i.value !== 'flour';
            if (i.name === 'lettuceWrap')
                i.disabled = state.size === 'flour';
            if (i.name === 'bread') {
                i.disabled = !!state.lettuceWrap.length;
                const img = i.closest('label').querySelector('img');
                if (img) {
                    img.src = state.size === 'flour' ? assets['flour-' + (i.value === 'wholewheat' ? 'wheat' : 'white') + '-top'] : assets[i.value + '-top'];
                    img.style.filter = i.value === 'wholewheat' && state.size !== 'flour' ? 'sepia(.42) saturate(1.15) brightness(.9)' : '';
                }
            }
            if (i.name === 'extras' && i.value === 'doubleMeat')
                i.disabled = !state.proteins.length;
            if (i.name === 'extras' && i.value === 'doubleCheese')
                i.disabled = !state.cheeses.length;
        });
        $('switch-subs').hidden = state.size !== 'flour';
        const breadBase = state.size === 'flour' ? 'flour-' + (state.bread === 'wholewheat' ? 'wheat' : 'white') : state.lettuceWrap.length ? 'wrap' : state.bread;
        document.querySelector('.preview-info h3').textContent = state.size === 'flour' ? 'Your flour wrap' : state.lettuceWrap.length ? 'Your lettuce wrap' : 'Your ' + getOption('size', state.size)[1].toLowerCase() + ' sub';
        const layers = [breadBase + '-bottom'];
        // Use existing ingredient photos; never substitute unrelated food photos.
        const unpictured = [];
        function addIngredients(group, values) {
            values.forEach(v => {
                const option = getOption(group, v);
                if (option[3]) layers.push(option[3]);
                else unpictured.push(option[1]);
            });
        }
        addIngredients('proteins', state.proteins);
        if (state.extras.includes('doubleMeat')) addIngredients('proteins', state.proteins);
        addIngredients('cheeses', state.cheeses);
        if (state.extras.includes('doubleCheese')) addIngredients('cheeses', state.cheeses);
        addIngredients('toppings', state.toppings);
        addIngredients('sauces', state.sauces);
        $('unpictured').textContent = unpictured.length ? 'Also selected (not pictured): ' + [...new Set(unpictured)].join(', ') : '';
        layers.push(breadBase + '-top');
        drawSandwich(layers);
        $('selection-summary').textContent = summary();
        $('sandwich-stage').setAttribute('aria-label', 'Sandwich preview: ' + summary());
        $('live-price').textContent = state.size==='flour' ? 'TBD + '+money(cost()) : money(cost());
        $('add-demo').disabled = state.size==='flour';
        $('preview-count').textContent = String(layers.length).padStart(2, '0') + ' / LAYERS';
    }
    // Render the local demo order.
    function renderCart() {
        const root = $('demo-items');
        root.replaceChildren();
        cart.forEach((item, i) => {
            const row = document.createElement('div');
            row.className = 'demo-item';
            const text = document.createElement('div');
            const title = document.createElement('strong');
            title.textContent = item.title;
            const sub = document.createElement('small');
            sub.textContent = item.summary;
            text.append(title, sub);
            const price = document.createElement('div');
            price.textContent = money(item.price);
            const remove = document.createElement('button');
            remove.type = 'button';
            remove.className = 'reset-btn';
            remove.setAttribute('aria-label', 'Remove custom sub ' + (i + 1));
            remove.textContent = '×';
            remove.addEventListener('click', () => { cart.splice(i, 1); renderCart(); });
            row.append(text, price, remove);
            root.append(row);
        });
        $('demo-order').hidden = !cart.length;
        $('demo-total').textContent = money(cart.reduce((n, x) => n + x.price, 0));
    }
    renderOptions();
    update();
    $('reset-builder').addEventListener('click', () => { state = defaults(); update(); });
    $('add-demo').addEventListener('click', () => { cart.push({ title: document.querySelector('.preview-info h3').textContent, summary: summary(), price: cost() }); renderCart(); });
    $('clear-order').addEventListener('click', () => { cart = []; renderCart(); });
})();
