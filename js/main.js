/* =========================================================
   Sai Prasad portfolio — all editable content is at the top
   ========================================================= */
{
document.documentElement.classList.add("js");

/* ---------- 1. EDIT YOUR CONTENT HERE ---------- */

// Client names shown in the "Brands I've worked with" row
const clients = ["GRV IT Solutions", "Adoro Multimedia", "Vyuooha Tattoo Studio", "Techkeymonk", "PS Marketing", "Twin Golden Cafe"];

// "What brings you here?" — one card per visitor intent. href = where the card takes them.
const intents = [
  { want: "I need more customers", text: "Your work is good. You just need more people to know it. Let's fill your calendar.", href: "#services", cta: "See how I help" },
  { want: "I want to rank on Google Maps", text: "When someone nearby searches for what you sell, your shop should be the first they see.", href: "#ranking", cta: "How Maps ranking works" },
  { want: "I need a website that brings enquiries", text: "Not just a pretty page: a fast site that ranks, earns trust and gets people to message you.", href: "#services", cta: "Web development" },
  { want: "I want to learn digital marketing", text: "Start from zero or level up. Learn from live client work, not just slides.", href: "#training", cta: "Join a batch" },
];

// Customer pain points: what they feel, and what I do about it
const pains = [
  { feel: "“I open early, close late, and the phone still doesn't ring.”",
    why: "Customers nearby are searching for you right now, but they find your competitor on Google Maps first.",
    fix: "I fix your Google Business Profile, reviews and local listings so you show up where people decide." },
  { feel: "“People visit my website and just… leave.”",
    why: "The site is slow, confusing on mobile, or doesn't answer the one question the visitor came with.",
    fix: "I rebuild pages around what your customers actually need to hear, with one clear next step." },
  { feel: "“I spend on ads every month and don't know what I get back.”",
    why: "Without tracking and the right audience, ad money leaks to people who were never going to buy.",
    fix: "I set up proper tracking and tune Google and Meta ads every week around real leads." },
  { feel: "“My competitor shows up in ChatGPT. I don't.”",
    why: "AI tools recommend brands they clearly understand and see mentioned across the web.",
    fix: "I make your business a clear, trusted entity that AI answers can name and recommend." },
  { feel: "“I don't have time to post every day.”",
    why: "Quiet pages make customers wonder if you're still open, and Google notices inactivity too.",
    fix: "I handle daily posts, reels and Google updates so your brand stays alive while you run the business." },
  { feel: "“Marketing people talk in jargon. I just want results.”",
    why: "You shouldn't need to understand algorithms to grow your business.",
    fix: "I explain everything in plain words and report what matters: calls, messages, visits and sales." },
];

// Certificates (images are in assets/certificates/)
const certs = [
  { title: "SEO Mastery Program", org: "Growth Scraper", date: "Completed March 2026",
    img: "assets/certificates/seo-mastery-program-growth-scraper.webp" },
  { title: "Certificate in Digital Marketing", org: "NextGen Solutions (ISO 9001:2015)", date: "Dec 2025 – Mar 2026 · Grade A",
    img: "assets/certificates/digital-marketing-certificate-nextgen-solutions.webp" },
  { title: "Advanced Digital Marketing with AI", org: "Infossel AI Academy", date: "Aug 2025 – Oct 2025",
    img: "assets/certificates/advanced-digital-marketing-infossel-ai-academy.webp" },
];

const icons = {
  search: '<path d="M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-4.3-4.3"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 4l-4 16"/>',
  pen: '<path d="M4 20h4L19 9l-4-4L4 16v4ZM14 6l4 4"/>',
  web: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M3 8h18M8 21h8M12 18v3"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z"/>',
};

// Services: "for" = the visitor's intent in their own words
const services = [
  { icon: "pin", name: "Local SEO & Google Maps", for: "For you if: nearby customers can't find you",
    text: "Be the first name people see when they search “near me” in Coimbatore or your city.",
    items: ["Google Business Profile setup & daily posts", "Reviews that build trust, with replies", "Justdial, Bing & local listings"] },
  { icon: "search", name: "SEO", for: "For you if: you want customers without paying for every click",
    text: "Rank on Google for the exact words your buyers type when they're ready to buy.",
    items: ["Keyword & pain-point research", "On-page and technical SEO", "Quality backlinks & monthly reports"] },
  { icon: "spark", name: "GEO & AI search ranking", for: "For you if: you want to be the answer AI gives",
    text: "Get your business named when people ask ChatGPT, Gemini, Perplexity or Google AI Overviews for a recommendation.",
    items: ["AI visibility check", "Entity building & schema", "Answer-first content & FAQs"] },
  { icon: "chart", name: "Google & Meta Ads", for: "For you if: you need leads this month, not next year",
    text: "Ads that reach people ready to buy, with every rupee tracked back to a call, message or sale.",
    items: ["Campaign strategy & setup", "Creatives, audiences & keywords", "Weekly tuning & lead tracking"] },
  { icon: "web", name: "Web development", for: "For you if: your website isn't bringing enquiries",
    text: "Fast, mobile-first websites that answer your customer's questions and make it easy to contact you.",
    items: ["Business, portfolio & landing pages", "SEO-ready structure & schema", "WhatsApp, forms & tracking built in"] },
  { icon: "code", name: "Website SEO", for: "For you if: you have a site but Google ignores it",
    text: "Fix what's holding your site back: speed, structure and the signals Google checks first.",
    items: ["Full site audit & Core Web Vitals", "Internal links & schema", "Pages rewritten around intent"] },
  { icon: "pen", name: "Content marketing", for: "For you if: you want customers to trust you before they call",
    text: "Posters, reels and blogs that answer real customer questions and show the people behind your brand.",
    items: ["Monthly content calendar", "Posters, videos & blogs", "Content built on customer questions"] },
  { icon: "chat", name: "Social media management", for: "For you if: you have no time to post",
    text: "Daily posting and replies across Instagram, Facebook and Google so your brand never goes quiet.",
    items: ["Daily posts & stories", "Reels & short videos", "Comments, DMs & reviews handled"] },
];

// Client work cards. Put a real result in "result", e.g. "Top 3 on Google Maps for 'tattoo studio Coimbatore'".
const projects = [
  { name: "GRV IT Solutions", type: "IT services company",
    text: "Helping an IT company look as capable online as it is in real life, with clear monthly reports so the team always knows what's working.",
    tags: ["SEO", "Google Business Profile", "Meta Ads", "Social media", "Reporting"], result: "" },
  { name: "Adoro Multimedia", type: "Multimedia & animation institute, Coimbatore",
    text: "Reaching students who dream of a creative career, through daily content and local search that brings in admission enquiries.",
    tags: ["SEO", "Local SEO", "Meta Ads", "Daily content", "Backlinks"], result: "" },
  { name: "Vyuooha Tattoo Studio", type: "Tattoo studio, Coimbatore",
    text: "Showing the artistry and care behind every tattoo, so people searching in Coimbatore feel safe choosing this studio.",
    tags: ["Local SEO", "Website SEO", "Social media", "Ads", "Content"], result: "" },
  { name: "Techkeymonk", type: "Client",
    text: "Full-service digital marketing across search, social and ads to grow visibility and enquiries.",
    tags: ["SEO", "Social media", "Ads", "Content"], result: "" },
  { name: "PS Marketing", type: "Client",
    text: "Full-service digital marketing to build a stronger brand and steady flow of enquiries.",
    tags: ["SEO", "Local SEO", "Social media", "Ads", "Content"], result: "" },
  { name: "Twin Golden Cafe", type: "Café",
    text: "Turning “cafe near me” searches into guests at the table, with Google Maps, photos and posts that make people hungry.",
    tags: ["Local SEO", "Google Business Profile", "Social media", "Ads", "Content"], result: "" },
];

// Advanced ranking factors (2026). you = what it means for the business owner, in plain words.
const factors = [
  { cat: "Entity & trust", name: "Entity SEO", text: "Google ranks things, not just keywords. I make your business a clear entity: the same name, address, phone and links everywhere, with schema and sameAs links so Google's Knowledge Graph and AI models know exactly who you are.", you: "Google stops guessing who you are and starts recommending you." },
  { cat: "Entity & trust", name: "E-E-A-T (Experience first)", text: "Experience, expertise, authority and trust. I add real photos, your story, case studies, credentials and reviews as proof that real people with real skill are behind the business.", you: "Customers and Google both see you're the real deal." },
  { cat: "Entity & trust", name: "Brand signals & mentions", text: "People searching your name, mentions on other websites and active social profiles all show Google your brand is real and trusted.", you: "The more people talk about you, the higher you climb." },
  { cat: "Content", name: "Search intent & pain points", text: "Every page answers what the searcher actually wants: to buy, compare or learn. I write around your customers' real worries and questions, in the words they type when they need you.", you: "Visitors feel understood, so they stay and contact you." },
  { cat: "Content", name: "Topical authority", text: "Covering your topic completely with connected pages, not random one-off posts, so Google sees you as the go-to source in your field and area.", you: "You become the expert Google trusts for your service." },
  { cat: "Content", name: "Information gain", text: "Original insight other pages don't have: your process, prices, local knowledge, results and real photos. Unique content beats copied content, especially in AI answers.", you: "Your real experience becomes your ranking advantage." },
  { cat: "Content", name: "Content freshness", text: "Regular updates to services, photos, posts and FAQs so Google and AI tools see your business as active and current.", you: "Customers know you're open, active and ready." },
  { cat: "AI search", name: "AI Overviews & GEO citations", text: "Answer-first sections, clear facts and FAQs written as short, quotable blocks so Google AI Overviews, ChatGPT, Gemini and Perplexity can cite your business.", you: "When someone asks AI for a recommendation, it names you." },
  { cat: "AI search", name: "Structured data (schema)", text: "LocalBusiness, Service, FAQ, Review and Article schema so search engines and AI read your details correctly and show rich results.", you: "Your hours, ratings and answers show right in search." },
  { cat: "Technical", name: "Core Web Vitals", text: "Fast loading (LCP), quick response to taps (INP) and a stable layout (CLS), measured on mobile, because Google indexes the mobile version first.", you: "Nobody leaves because your site was slow." },
  { cat: "Technical", name: "Secure, mobile-first site", text: "HTTPS, no annoying pop-ups and an easy mobile layout. The page-experience basics every ranking site needs.", you: "Visitors feel safe and comfortable on your site." },
  { cat: "Technical", name: "Crawling & indexing", text: "Clean site structure, sitemaps, canonical tags, internal links and fixed errors so every important page gets found.", you: "Every page you pay for actually shows up on Google." },
  { cat: "Local", name: "Local pack: relevance, distance, prominence", text: "Google Maps ranks you on how well your profile matches the search, how close you are and how well-known you are. I optimise categories, services, posts, photos and Q&A.", you: "More calls, direction requests and walk-ins." },
  { cat: "Local", name: "Reviews & citations", text: "A steady flow of genuine reviews with thoughtful replies, plus consistent listings on Justdial, Bing Places and local directories.", you: "New customers trust you before they even call." },
  { cat: "Authority", name: "Quality backlinks", text: "Relevant links from trusted local and industry websites, never spam. Links still build authority and help AI recognise your brand.", you: "Respected websites vouch for you, and Google listens." },
];

const steps = [
  ["We talk", "You tell me about your business, your customers and what keeps you up at night. No jargon, no pressure."],
  ["I dig in", "I audit your website, Google profile, ads and competitors to find exactly what's holding you back."],
  ["Your plan", "A simple plan in plain words: what we'll do, why, what it costs and what to expect."],
  ["We grow", "SEO, content, profiles and campaigns go live, and I tune them every week."],
  ["You see it", "Monthly reports on what changed: calls, messages, rankings, visits and leads."],
];

const topics = ["SEO from basics to advanced", "Local SEO & Google Business Profile", "Google Ads", "Meta Ads",
  "Social media marketing", "Content & Canva", "GEO & AI tools", "Analytics & reporting", "Getting your first clients"];

// FAQ: written as the questions people really ask (also published as FAQ schema)
const faqs = [
  ["Why is my business not showing on Google Maps?", "Usually it's an incomplete or unverified Google Business Profile, the wrong categories, few reviews, inconsistent listings, or a competitor who simply posts and updates more. All of these can be fixed."],
  ["Why are my competitors ranking above me?", "They often have a clearer entity (consistent name, address and phone everywhere), more reviews, better pages for what customers search, and more mentions and links from other sites. I find the exact gaps and close them."],
  ["How long until I see results?", "Google Maps and ads can bring calls within weeks. SEO usually shows movement in 2–3 months and steady leads in 4–6 months, depending on your competition."],
  ["What is GEO or AI search ranking?", "GEO (generative engine optimisation) helps your business get named when people ask ChatGPT, Gemini, Perplexity or Google AI Overviews for recommendations. It uses clear entity information, answer-first content, schema markup and brand mentions on trusted sites."],
  ["I'm a small business. Will this work for me?", "Yes. Small and local businesses often grow fastest, because Google Maps and local search reward businesses that show up consistently, and most competitors don't."],
  ["I don't understand marketing. Is that a problem?", "Not at all. That's my job. I explain everything in simple words and only report what matters to you: calls, messages, visits and sales."],
  ["Do you work with businesses outside Coimbatore?", "Yes. I work with businesses across India and remotely, over WhatsApp, calls and video meetings."],
  ["How much do your services cost?", "It depends on your goals and your competition. Message me on WhatsApp and I'll share a clear quote after a free first look at your business."],
];

// REAL testimonials only. The section appears when this list has items.
// Example: { quote: "…", name: "Name", role: "Owner, Company" }
const testimonials = [];

/* ---------- 2. RENDER ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

$("#clientList").innerHTML = clients.map(c => `<li class="rv">${esc(c)}</li>`).join("");

$("#certGrid").innerHTML = certs.map((c, i) => `
  <button class="cert rv" data-i="${i}" aria-label="View ${esc(c.title)} certificate">
    <span class="cert-img"><img src="${esc(c.img)}" alt="${esc(c.title)} certificate from ${esc(c.org)}" loading="lazy"></span>
    <span class="cert-text"><b>${esc(c.title)}</b><span>${esc(c.org)}</span><small>${esc(c.date)}</small></span>
  </button>`).join("");
const viewer = $("#viewer"), vImg = $("#viewerImg");
$("#certGrid").addEventListener("click", e => {
  const b = e.target.closest(".cert"); if (!b) return;
  const c = certs[+b.dataset.i]; vImg.src = c.img; vImg.alt = c.title + " certificate";
  if (viewer.showModal) viewer.showModal(); else viewer.setAttribute("open", "");
});
$("#viewerClose").addEventListener("click", () => viewer.close());
viewer.addEventListener("click", e => { if (e.target === viewer) viewer.close(); });

$("#svcGrid").innerHTML = services.map(s => `
  <article class="svc rv">
    <div class="ic"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[s.icon]}</svg></div>
    <p class="svc-for">${esc(s.for)}</p>
    <h3>${esc(s.name)}</h3>
    <p>${esc(s.text)}</p>
    <ul>${s.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>
  </article>`).join("");

$("#workGrid").innerHTML = projects.map(p => `
  <article class="proj rv">
    <div class="proj-top"><small>${esc(p.type)}</small><h3>${esc(p.name)}</h3></div>
    <div class="proj-body">
      <p>${esc(p.text)}</p>
      <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <p class="result">${p.result ? "Result: <b>" + esc(p.result) + "</b>" : "Result: add the real number for this client"}</p>
    </div>
  </article>`).join("");

$("#painGrid").innerHTML = pains.map(p => `
  <article class="pain rv">
    <h3>${esc(p.feel)}</h3>
    <p>${esc(p.why)}</p>
    <p class="pain-fix"><b>What I do:</b> ${esc(p.fix)}</p>
  </article>`).join("");

$("#intentGrid").innerHTML = intents.map(i => `
  <a class="intent rv" href="${esc(i.href)}">
    <h3>${esc(i.want)}</h3>
    <p>${esc(i.text)}</p>
    <span>${esc(i.cta)} →</span>
  </a>`).join("");

const cats = ["All", ...new Set(factors.map(f => f.cat))];
$("#factorFilter").innerHTML = cats.map((c, i) => `<button class="ff" aria-pressed="${i === 0}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
const renderFactors = c => {
  $("#factorGrid").innerHTML = factors.filter(f => c === "All" || f.cat === c).map(f => `
    <article class="factor"><small>${esc(f.cat)}</small><h3>${esc(f.name)}</h3><p>${esc(f.text)}</p><p class="you"><b>For you:</b> ${esc(f.you)}</p></article>`).join("");
};
renderFactors("All");
$("#factorFilter").addEventListener("click", e => {
  const b = e.target.closest(".ff"); if (!b) return;
  $("#factorFilter").querySelectorAll(".ff").forEach(x => x.setAttribute("aria-pressed", x === b));
  renderFactors(b.dataset.c);
});

$("#steps").innerHTML = steps.map(([h, p], i) => `<li class="rv"><em>${i + 1}</em><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join("");
$("#topics").innerHTML = topics.map(t => `<li>${esc(t)}</li>`).join("");
$("#faqList").innerHTML = faqs.map(([q, a], i) => `<details class="rv"${i === 0 ? " open" : ""}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");

const faqLd = document.createElement("script");
faqLd.type = "application/ld+json";
faqLd.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage",
  mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });
document.head.appendChild(faqLd);

if (testimonials.length) {
  $("#testimonials").hidden = false;
  $("#tGrid").innerHTML = testimonials.map(t => `<figure class="t-card"><p>“${esc(t.quote)}”</p><b>${esc(t.name)}</b><span>${esc(t.role)}</span></figure>`).join("");
}
$("#year").textContent = new Date().getFullYear();

/* ---------- 3. SMOOTH SCROLL ---------- */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
let lenis = null;
if (window.Lenis && !reduce) {
  lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
  const id = a.getAttribute("href");
  const el = id === "#top" ? document.body : document.querySelector(id);
  if (!el) return;
  e.preventDefault();
  closeMenu();
  if (lenis) lenis.scrollTo(id === "#top" ? 0 : el, { offset: -90 });
  else el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}));

/* ---------- 4. NAV ---------- */
const burger = $("#burger"), menu = $(".nav nav"), nav = $("#nav");
function closeMenu() { burger.setAttribute("aria-expanded", "false"); menu.classList.remove("open"); }
burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") !== "true";
  burger.setAttribute("aria-expanded", open); menu.classList.toggle("open", open);
});
let lastY = 0;
addEventListener("scroll", () => {
  const y = scrollY;
  nav.classList.toggle("hide", y > lastY && y > 400 && !menu.classList.contains("open"));
  lastY = y;
}, { passive: true });

/* ---------- 5. REVEAL + COUNTERS ---------- */
const els = document.querySelectorAll(".rv");
if ("IntersectionObserver" in window && !reduce) {
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target;
    const sibs = [...el.parentElement.children].filter(c => c.classList.contains("rv"));
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 70 + "ms";
    el.classList.add("in"); io.unobserve(el);
  }), { threshold: .12, rootMargin: "0px 0px -40px 0px" });
  els.forEach(el => io.observe(el));

  const counters = document.querySelectorAll(".count");
  const co = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, to = +el.dataset.to, t0 = performance.now();
    const tick = now => { const p = Math.min(1, (now - t0) / 1400); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); co.unobserve(el);
  }), { threshold: .5 });
  counters.forEach(c => { c.textContent = "0"; co.observe(c); });
} else {
  els.forEach(el => el.classList.add("in"));
}

/* ---------- 6. CONTACT FORM ---------- */
const form = $("#form"), msg = $("#formMsg");
form.addEventListener("submit", async e => {
  e.preventDefault();
  let ok = true;
  form.querySelectorAll("[required]").forEach(f => {
    const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
    f.setAttribute("aria-invalid", bad); if (bad) ok = false;
  });
  if (!ok) { msg.className = "form-msg err"; msg.textContent = "Please fill in your name, a valid email and a message."; return; }
  if (!form.getAttribute("action")) {
    msg.className = "form-msg err";
    msg.textContent = "The form isn't connected yet. Please email saiprasadnatarajan2608@gmail.com or WhatsApp +91 63821 37050.";
    return;
  }
  try {
    const res = await fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
    if (!res.ok) throw 0;
    form.reset(); msg.className = "form-msg ok"; msg.textContent = "Thanks! I'll get back to you within a day.";
  } catch { msg.className = "form-msg err"; msg.textContent = "Couldn't send. Please email or WhatsApp me instead."; }
});
}
