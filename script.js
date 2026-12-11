/* ===== Site behaviour ===== */
const $ = s => document.querySelector(s);
const art = c => c.image ? `url("${c.image}")`
  : `radial-gradient(circle at 70% 30%,${c.colors[0]},transparent 55%),linear-gradient(160deg,${c.colors[0]},${c.colors[1]})`;
const el = (tag, cls) => Object.assign(document.createElement(tag), {className: cls || ""});

$(".logo").textContent = SITE_NAME;
$(".copy").textContent = `© ${new Date().getFullYear()} ${SITE_NAME}`;
$("#about img").src = PHOTO_DIR + "About/DSC00276.JPEG"; // case-sensitive
const slug = t => t.toLowerCase().replace(/[^a-z0-9]+/g,"-");
const ALL = [...COLLECTIONS, ...VIDEO_COLLECTIONS];

// Menu
const header = $("header"), toggle = $(".toggle");
function setMenu(open){
  header.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.textContent = open ? "Close" : "Menu";
}
toggle.onclick = () => setMenu(!header.classList.contains("open"));
document.addEventListener("keydown", e => { if(e.key === "Escape") setMenu(false); });
// Contact scrolls to the footer on whichever page you are on
document.addEventListener("click", e => {
  const a = e.target.closest("a");
  if(a?.closest("nav")) setMenu(false);
  if(a?.getAttribute("href") === "#contact"){ e.preventDefault(); $("#contact").scrollIntoView(); }
});
let page = "home";
const onScroll = () => header.classList.toggle("solid", scrollY > 60 || page === "about");
addEventListener("scroll", onScroll);

// A picture; portrait ones are shown whole instead of cropped
function paint(node, c){
  node.style.backgroundImage = art(c);
  node.classList.remove("tall");
  if(!c.image) return;
  const img = new Image();
  img.onload = () => { if(node.style.backgroundImage.includes(c.image)) node.classList.toggle("tall", img.height > img.width); };
  img.src = c.image;
}

// Cover slideshow
let current = 0, timer, slides = [];
function show(n){
  current = n;
  slides.forEach((s,i) => { s.slide.classList.toggle("on", i===n); s.dot.setAttribute("aria-pressed", i===n); });
}
function play(){
  clearInterval(timer);
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches) timer = setInterval(() => show((current+1)%slides.length), 5000);
}
function buildSlides(items){
  $("#slides").replaceChildren(); $(".dots").replaceChildren();
  slides = items.map((c,i) => {
    const slide = el("div","slide"); paint(slide, c); $("#slides").append(slide);
    const dot = el("button"); dot.setAttribute("aria-label", `Show ${c.title}`);
    dot.onclick = () => { show(i); play(); }; $(".dots").append(dot);
    return {slide, dot};
  });
  show(0); play();
}

// Home, Photography and Videography share one layout
const PAGES = {
  home:        {title:SITE_NAME,     items:ALL,               intro:"Photography and videography. Choose a collection to see the full set.",
                group:c => c.videos ? "Videography" : "Photography"},
  photography: {title:"Photography", items:COLLECTIONS,       intro:"Convocation and corporate event photos.", group:c => c.type},
  videography: {title:"Videography", items:VIDEO_COLLECTIONS, intro:"Montages and social media videos.", group:c => c.type}
};
function fillList({title, items, intro, group}){
  $("h1").textContent = title;
  $("#list .intro").textContent = intro;
  buildSlides(items);
  const render = type => {
    $(".grid").replaceChildren(...items.filter(c => type==="All" || group(c)===type).map(c => {
      const card = el("button","card");
      card.innerHTML = `<span class="cover"><span></span></span><h3></h3><p></p>`;
      paint(card.querySelector(".cover span"), c);
      card.querySelector("h3").textContent = c.title;
      card.querySelector("p").textContent = page === "home" ? `${c.videos ? "Video" : "Photo"} · ${c.date}` : c.date;
      card.onclick = () => { location.hash = slug(c.title); };
      return card;
    }));
    document.querySelectorAll(".filters button").forEach(b => b.setAttribute("aria-pressed", b.textContent===type));
  };
  $(".filters").replaceChildren(...["All", ...new Set(items.map(group))].map(t => {
    const b = el("button"); b.textContent = t; b.onclick = () => render(t); return b;
  }));
  render("All");
}

// Photo viewer
let photos = [], index = 0;
const photoNode = p => Object.assign(el("img"), {src:p.src, alt:p.alt, loading:"lazy"});
function openPhoto(i){
  index = (i + photos.length) % photos.length;
  $("#stage").replaceChildren(photoNode(photos[index]));
  $("#count").textContent = `${index+1} of ${photos.length}`;
  if(!$("dialog").open) $("dialog").showModal();
}

function videoCard(v){
  const card = el("div","video-card");
  if(v.file){
    const video = Object.assign(el("video"), {controls:true, playsInline:true, preload:v.thumb ? "none" : "metadata", src:v.file});
    if(v.thumb) video.poster = v.thumb;
    video.setAttribute("aria-label", v.title || "Video");
    card.append(video);
  } else {
    const site = v.link.includes("tiktok") ? "TikTok" : "Instagram";
    const link = Object.assign(el("a","watch"), {href:v.link, target:"_blank", rel:"noopener", textContent:`▶ Watch on ${site}`});
    if(v.thumb){ link.style.background = `linear-gradient(#0005,#0005), url("${v.thumb}") center/cover`; link.style.color = "#fff"; }
    card.append(link);
  }
  if(v.title) card.append(Object.assign(el("p"), {textContent:v.title}));
  return card;
}

// One collection (photos or videos)
function fillCollection(c){
  paint($("#gallery .bg"), c);
  $("#gallery h2").textContent = c.title;
  $("#gallery .hero-text p").textContent = c.date;
  $(".view").textContent = c.videos ? "View videos" : "View gallery";
  $(".back").href = c.videos ? "#videography" : "#photography";
  photos = (c.photos || []).map((src,i) => ({src, alt:`${c.title}, photo ${i+1}`}));
  $(".bar span").textContent = c.videos ? `${c.videos.length} videos` : `${photos.length} photos`;
  $(".photos").replaceChildren(...photos.map((p,i) => {
    const item = el("div","item"), open = el("button","open");
    open.append(photoNode(p)); open.onclick = () => openPhoto(i);
    item.append(open); return item;
  }));
  $(".video-grid").replaceChildren(...(c.videos || []).map(videoCard));
}
// Only one video plays at a time
document.addEventListener("play", e => document.querySelectorAll("video").forEach(v => { if(v !== e.target) v.pause(); }), true);

$(".view").onclick = () => $("#grid-top").scrollIntoView();
$("#close").onclick = () => $("dialog").close();
$("#prev").onclick = () => openPhoto(index-1);
$("#next").onclick = () => openPhoto(index+1);
$("dialog").addEventListener("keydown", e => {
  if(e.key==="ArrowLeft") openPhoto(index-1);
  if(e.key==="ArrowRight") openPhoto(index+1);
});
let touchX = 0;
$("dialog").addEventListener("touchstart", e => touchX = e.touches[0].clientX, {passive:true});
$("dialog").addEventListener("touchend", e => {
  const dx = e.changedTouches[0].clientX - touchX;
  if(Math.abs(dx) > 50) openPhoto(index + (dx < 0 ? 1 : -1));
});

function route(){
  const hash = location.hash.slice(1) || "home";
  const c = ALL.find(c => slug(c.title) === hash);
  page = c ? (c.videos ? "videography" : "photography") : (PAGES[hash] || hash === "about" ? hash : "home");
  $("dialog").close();
  document.querySelectorAll("video").forEach(v => v.pause());
  $("#gallery").hidden = !c;
  $("#about").hidden = page !== "about";
  $("#list").hidden = !!c || page === "about";
  if(c){ clearInterval(timer); fillCollection(c); }
  else if(PAGES[page]) fillList(PAGES[page]);
  else clearInterval(timer);
  document.querySelectorAll("nav a").forEach(a => {
    if(a.getAttribute("href") === "#"+page) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
  });
  scrollTo({top:0, behavior:"instant"});
  onScroll();
}
addEventListener("hashchange", route); route();
