// SmaTaste demo engine: sample menu, visible scoring rules, kitchen forecast.
// No model and no network. Every reason shown on screen is a rule that fired here.
(function (root) {
  const SPICE = ["None", "Mild", "Medium", "Hot", "Very hot"];
  const SPICE_NOTE = [
    "No chilli at all. Herbs, citrus and salt do the work.",
    "A slight tingle that leaves the original flavour alone.",
    "Clearly there, never the main event.",
    "You notice it with every bite.",
    "Bring it on. Sichuan pepper and scotch bonnet welcome.",
  ];
  // [ingredient, grams per portion]
  const DISHES = [
    { id: "chicken", name: "Chicken, avocado and leaf salad", cuisine: "british", spice: 0, diet: "meat", has: [], tags: ["light", "protein", "fresh"], kcal: 430, protein: 38, fibre: 7, price: 6.2, desc: "Grilled thigh, soft avocado and a sharp lemon dressing.", items: [["Chicken thigh", 150], ["Mixed leaves", 80], ["Avocado", 60]], art: ["#BACC76", "#F2C38B", "#7E9A3B", "#E8F0BC", "#D6E68A", "#FBD87B"] },
    { id: "salmon", name: "Miso salmon, greens and rice", cuisine: "japanese", spice: 1, diet: "fish", has: ["fish", "soy"], tags: ["protein", "warm", "gentle"], kcal: 620, protein: 38, fibre: 6, price: 7.4, desc: "Soft greens, short-grain rice and ginger.", items: [["Salmon fillet", 130], ["Rice", 90], ["Tenderstem", 80]], art: ["#F29B76", "#F7F4F2", "#7E9A3B", "#FFC9B5", "#4F3422", "#DBD5C9"] },
    { id: "dal", name: "Coconut lentil dal", cuisine: "indian", spice: 2, diet: "vegan", has: [], tags: ["fibre", "warm", "gentle", "comfort"], kcal: 510, protein: 22, fibre: 14, price: 5.3, desc: "Slow-cooked red lentils, lime and coriander.", items: [["Red lentils", 90], ["Coconut milk", 100], ["Rice", 70]], art: ["#FBD87B", "#E8A33D", "#F7F4F2", "#7E9A3B", "#F2C38B", "#FBD87B"] },
    { id: "tofu", name: "Mapo tofu with mushrooms", cuisine: "chinese", spice: 4, diet: "vegan", has: ["soy", "gluten"], tags: ["protein", "warm", "bold"], kcal: 540, protein: 28, fibre: 8, price: 5.9, desc: "Silken tofu and Sichuan pepper over rice.", items: [["Silken tofu", 180], ["Mushrooms", 90], ["Rice", 90]], art: ["#C4502E", "#F7F4F2", "#8A5A3C", "#E8733D", "#F7F4F2", "#4F3422"] },
    { id: "pasta", name: "Tomato and white bean pasta", cuisine: "italian", spice: 0, diet: "vegan", has: ["gluten"], tags: ["fibre", "warm", "comfort"], kcal: 640, protein: 24, fibre: 13, price: 5.4, desc: "Slow tomato sauce, beans and basil.", items: [["Rigatoni", 110], ["White beans", 80], ["Tomatoes", 140]], art: ["#D9583B", "#FBD87B", "#F7F4F2", "#7E9A3B", "#D9583B", "#F2C38B"] },
    { id: "pumpkin", name: "Roast pumpkin grain bowl", cuisine: "middle", spice: 1, diet: "vegetarian", has: ["dairy", "gluten"], tags: ["fibre", "warm", "light"], kcal: 480, protein: 18, fibre: 12, price: 5.8, desc: "Pearl barley, toasted seeds and tahini yoghurt.", items: [["Pumpkin", 160], ["Pearl barley", 70], ["Kale", 50]], art: ["#F0A04B", "#DBD5C9", "#55702B", "#FBD87B", "#F0A04B", "#F7F4F2"] },
    { id: "jerk", name: "Jerk chicken, rice and peas", cuisine: "caribbean", spice: 4, diet: "meat", has: [], tags: ["protein", "warm", "bold"], kcal: 680, protein: 40, fibre: 9, price: 6.8, desc: "Scotch bonnet, allspice and charred lime.", items: [["Chicken thigh", 170], ["Rice", 90], ["Kidney beans", 50]], art: ["#8A4B2A", "#F7F4F2", "#A23B2A", "#7E9A3B", "#D98A4B", "#DBD5C9"] },
    { id: "chickpea", name: "Harissa chickpea salad", cuisine: "middle", spice: 3, diet: "vegan", has: [], tags: ["light", "fibre", "fresh", "bold"], kcal: 420, protein: 17, fibre: 13, price: 5.2, desc: "Warm chickpeas, cucumber, mint and lemon.", items: [["Chickpeas", 120], ["Mixed leaves", 60], ["Tomatoes", 80]], art: ["#E8733D", "#D6E68A", "#F2C38B", "#C4502E", "#7E9A3B", "#E8F0BC"] },
  ];
  const SIDES = [
    { id: "tenderstem", name: "Tenderstem with lemon", price: 1.6, for: ["fibre"], has: [] },
    { id: "beans", name: "Edamame and sea salt", price: 1.8, for: ["protein"], has: ["soy"] },
    { id: "slaw", name: "Crunchy fennel slaw", price: 1.4, for: ["light"], has: [] },
  ];
  const DRINKS = [
    { id: "water", name: "Sparkling water", price: 0.9, for: ["light"] },
    { id: "mint", name: "Fresh mint tea", price: 1.2, for: ["fibre"] },
    { id: "lemonade", name: "Cloudy lemonade", price: 1.7, for: ["protein"] },
  ];
  const CUISINES = [["italian", "Italian"], ["chinese", "Chinese"], ["japanese", "Japanese"], ["indian", "Indian"], ["caribbean", "Caribbean"], ["middle", "Middle Eastern"], ["british", "British"]];
  const DIETS = [["all", "Everything"], ["vegetarian", "Vegetarian"], ["vegan", "Vegan"]];
  const AVOID = [["gluten", "Gluten"], ["dairy", "Dairy"], ["soy", "Soy"], ["fish", "Fish"]];
  const MOODS = [["low", "Low"], ["flat", "Flat"], ["fine", "Fine"], ["good", "Good"], ["great", "Great"]];
  const LABEL = Object.fromEntries(CUISINES);

  const INIT = {
    view: "spice", onboarded: false, spice: 1, cuisines: ["italian"], diet: "all", avoid: [],
    mood: "fine", after: "meetings", goal: "fibre", skipped: [], learned: [], chat: [], draft: "",
    tray: null, slot: "12:15", order: null, log: [], moods: {},
  };

  const allowed = (s, d) =>
    !d.has.some((h) => s.avoid.includes(h)) &&
    (s.diet === "all" || d.diet === "vegan" || (s.diet === "vegetarian" && d.diet === "vegetarian"));

  // Heat the diner set, moved by what they said after earlier meals.
  const heat = (s) => Math.max(0, Math.min(4, s.spice + s.learned.reduce((a, l) => a + (l.heat || 0), 0)));

  function score(s, d) {
    const r = [], add = (w, why) => r.push({ w, why }), h = heat(s), has = (t) => d.tags.includes(t);
    if (s.goal === "fibre" && has("fibre")) add(3, `You asked for more fibre. This has ${d.fibre} g.`);
    if (s.goal === "protein" && has("protein")) add(3, `You asked for more protein. This has ${d.protein} g.`);
    if (s.goal === "light" && has("light")) add(3, `You asked for something light. This is ${d.kcal} kcal.`);
    if (s.cuisines.includes(d.cuisine)) add(2, `You like ${LABEL[d.cuisine]} food.`);
    if (Math.abs(d.spice - h) <= 1) add(2, d.spice === h ? (h ? `The heat is ${SPICE[h].toLowerCase()}, just as you like it.` : "No chilli, just as you like it.") : `The heat is close to your level, ${SPICE[h].toLowerCase()}.`);
    if (d.spice > h + 1) add(-3 * (d.spice - h - 1), `Hotter than you like.`);
    if (s.mood === "low" && has("comfort")) add(2, "You feel low today, so it leans familiar.");
    if (s.mood === "flat" && has("fresh")) add(2, "A flat day can use something fresh.");
    if (s.mood === "great" && has("bold") && d.spice <= h + 1) add(2, "Good day. A bolder flavour fits.");
    if (s.after === "meetings" && has("light")) add(1.5, "Meetings this afternoon, so nothing heavy.");
    if (s.after === "desk" && has("fibre")) add(1.5, "A desk afternoon, so slow energy.");
    if (s.after === "feet" && has("protein")) add(1.5, "You are on your feet later, so more protein.");
    s.learned.forEach((l) => {
      if (l.dish === d.id) add(l.w, l.w > 0 ? "You loved this last time." : "You did not enjoy this last time.");
      if (l.tag && has(l.tag)) add(l.w, "You said a recent lunch was too heavy.");
    });
    return { ...d, reasons: r.sort((a, b) => b.w - a.w), score: r.reduce((a, x) => a + x.w, 0) };
  }
  const recommend = (s) => {
    const all = DISHES.filter((d) => allowed(s, d)).map((d) => score(s, d)).sort((a, b) => b.score - a.score);
    const left = all.filter((d) => !s.skipped.includes(d.id));
    return left.length ? left : all;
  };
  const extras = (s) => ({
    side: (SIDES.find((x) => x.for.includes(s.goal) && !x.has.some((h) => s.avoid.includes(h))) || SIDES[0]).id,
    drink: (DRINKS.find((x) => x.for.includes(s.goal)) || DRINKS[0]).id,
  });

  // Plain keyword reading of what the diner types. Returns the changes and what was understood.
  function understand(s, text) {
    const t = " " + text.toLowerCase() + " ", p = {}, got = [];
    const no = (w) => new RegExp(`(no|not|without|avoid|less|allergic to|free of)\\s+(\\w+\\s+)?(${w})|(${w})[- ]free`).test(t);
    const avoid = new Set(s.avoid);
    [["gluten", "gluten|wheat"], ["dairy", "dairy|milk|cheese"], ["soy", "soy|tofu"], ["fish", "fish|salmon"]].forEach(([k, w]) => {
      if (no(w)) { avoid.add(k); got.push(`no ${k}`); }
    });
    if (avoid.size !== s.avoid.length) p.avoid = [...avoid];
    if (no("spicy|spice|heat|chilli|hot") || /\bmild\b/.test(t)) { p.spice = /\bless\b/.test(t) ? Math.max(0, heat(s) - 1) : (/\bmild\b/.test(t) ? 1 : 0); got.push("less heat"); }
    else if (/\b(spicy|spicier|hot|hotter|chilli|bold)\b/.test(t)) { p.spice = 4; got.push("more heat"); }
    if (/\b(protein|gym|training|workout)\b/.test(t)) { p.goal = "protein"; got.push("more protein"); }
    else if (/\b(light|lighter|small|salad|fresh)\b/.test(t)) { p.goal = "light"; got.push("something light"); }
    else if (/\b(fibre|fiber|veg|vegetables|greens|filling|gut)\b/.test(t)) { p.goal = "fibre"; got.push("more fibre"); }
    if (/\bvegan\b/.test(t)) { p.diet = "vegan"; got.push("vegan"); }
    else if (/\b(vegetarian|veggie|meat[- ]free|no meat)\b/.test(t)) { p.diet = "vegetarian"; got.push("vegetarian"); }
    if (/\b(sad|low|rough|bad day|comfort|stressed|tired)\b/.test(t)) { p.mood = "low"; got.push("a rough day"); }
    else if (/\b(happy|great|celebrate)\b/.test(t)) { p.mood = "great"; got.push("a good day"); }
    if (/\bmeetings?\b/.test(t)) { p.after = "meetings"; got.push("meetings later"); }
    const c = CUISINES.filter(([k, l]) => t.includes(l.toLowerCase()));
    if (c.length) { p.cuisines = c.map((x) => x[0]); got.push(c.map((x) => x[1]).join(" and ") + " food"); }
    if (p.spice !== undefined) p.learned = s.learned.filter((l) => !l.heat);
    if (got.length) p.skipped = [];
    return { patch: p, got };
  }

  // Kitchen side. Sample share of covers per dish and sample stock in kg.
  const SHARE = { chicken: 0.2, salmon: 0.13, dal: 0.12, tofu: 0.08, pasta: 0.17, pumpkin: 0.1, jerk: 0.12, chickpea: 0.08 };
  const STOCK = { "Chicken thigh": 9, "Mixed leaves": 7, Avocado: 2, "Salmon fillet": 6, Rice: 22, Tenderstem: 1.5, "Red lentils": 6, "Coconut milk": 2, "Silken tofu": 5, Mushrooms: 4.5, Rigatoni: 3, "White beans": 5, Tomatoes: 12, Pumpkin: 11, "Pearl barley": 1, Kale: 2, "Kidney beans": 3, Chickpeas: 1.5 };
  function forecast(covers, buffer, order) {
    const need = {};
    DISHES.forEach((d) => {
      const n = covers * SHARE[d.id] + (order && order.dish === d.id ? 1 : 0);
      d.items.forEach(([k, g]) => { need[k] = (need[k] || 0) + (n * g) / 1000; });
    });
    return Object.keys(need).map((k) => {
      const want = need[k] * (1 + buffer / 100);
      return { name: k, need: want, stock: STOCK[k], buy: Math.max(0, want - STOCK[k]), spare: Math.max(0, STOCK[k] - want), yours: !!order && DISHES.find((d) => d.id === order.dish).items.some((i) => i[0] === k) };
    }).sort((a, b) => b.buy - a.buy || b.spare - a.spare);
  }
  const TREND = { fibre: [58, 71], light: [49, 52], protein: [66, 61], bold: [31, 44] };
  const TREND_LABEL = { fibre: "More fibre", light: "Lighter plates", protein: "More protein", bold: "Bolder heat" };
  function trend(order, log) {
    return Object.entries(TREND).map(([k, [was, now]]) => ({
      k, label: TREND_LABEL[k], was, now: now + (order && order.goal === k ? 1 : 0) + log.filter((l) => l.rate === "mild" && k === "bold").length,
      yours: !!order && order.goal === k,
    })).sort((a, b) => (b.now - b.was) - (a.now - a.was));
  }
  const IDEAS = [
    { id: "i1", name: "Tomato, mushroom and barley stew", tags: ["fibre"], uses: ["Tomatoes", "Mushrooms"], note: "Holds well on the counter for the late lunch crowd." },
    { id: "i2", name: "Charred pumpkin with chilli and beans", tags: ["bold", "fibre"], uses: ["Pumpkin", "White beans"], note: "Serve the chilli oil on the side so mild eaters can join." },
    { id: "i3", name: "Rice noodle salad with leaves and tofu", tags: ["light"], uses: ["Mixed leaves", "Silken tofu"], note: "Quick to plate. No extra oven time." },
    { id: "i4", name: "Peri chicken and rice tray", tags: ["protein", "bold"], uses: ["Rice", "Chicken thigh"], note: "One tray, two heat levels." },
  ];
  function ideas(fc, tr) {
    const spare = Object.fromEntries(fc.map((f) => [f.name, f.spare]));
    return IDEAS.map((i) => {
      const up = tr.filter((t) => i.tags.includes(t.k) && t.now > t.was), used = i.uses.filter((u) => spare[u] > 0.5);
      return { ...i, score: up.reduce((a, t) => a + (t.now - t.was), 0) + used.reduce((a, u) => a + Math.min(10, spare[u] * 1.5), 0),
        why: [...up.map((t) => `${t.label} is up from ${t.was} to ${t.now} requests per 100 diners.`), ...used.map((u) => `Uses ${spare[u].toFixed(1)} kg of spare ${u.toLowerCase()}.`)] };
    }).sort((a, b) => b.score - a.score);
  }

  root.SmaTaste = { SPICE, SPICE_NOTE, DISHES, SIDES, DRINKS, CUISINES, DIETS, AVOID, MOODS, LABEL, INIT, heat, recommend, extras, understand, forecast, trend, ideas };
})(typeof window === "undefined" ? globalThis : window);
