/* ===== Your content: edit this part ===== */
const SITE_NAME = "frs_shots";
// Gallery photos: add photos: ["images/a.jpg", "images/b.jpg"] to a collection.
// Add image: "images/photo.jpg" to any item to replace its placeholder colour.
// Where the web-sized photos are. For R2, change this to your r2.dev or domain address.
const PHOTO_DIR = "https://pub-c196f5b20f56425f951f4bf3dc789aa9.r2.dev/";
const inFolder = (folder, files) => files.map(f => PHOTO_DIR + folder + "/" + f);
const COLLECTIONS = [
  {title:"Pre-Convo: Fifiy and Friends", type:"Pre-Convo", date:"Convocation", colors:["#C2DED1","#354259"],
   image: PHOTO_DIR + "Pre-Convo Fifiy & Friends/50-DSC06973.jpg",
  photos: inFolder("Pre-Convo Fifiy & Friends", [
    "1-DSC06654.jpg",
    "2-DSC06656.jpg",
    "3-DSC06669.jpg",
    "4-DSC06684.jpg",
    "5-DSC06701.jpg",
    "6-DSC06710.jpg",
    "7-DSC06715.jpg",
    "8-DSC06721.jpg",
    "10-DSC06723.jpg",
    "11-DSC06727.jpg",
    "12-DSC06731.jpg",
    "13-DSC06771.jpg",
    "14-DSC06775.jpg",
    "15-DSC06780.jpg",
    "16-DSC06781.jpg",
    "18-DSC06793.jpg",
    "19-DSC06797.jpg",
    "20-DSC06803.jpg",
    "21-DSC06825.jpg",
    "22-DSC06831.jpg",
    "23-DSC06832.jpg",
    "25-DSC06847.jpg",
    "27-DSC06856.jpg",
    "28-DSC06862.jpg",
    "31-DSC06877.jpg",
    "32-DSC06882.jpg",
    "35-DSC06898.jpg",
    "38-DSC06919.jpg",
    "41-DSC06931.jpg",
    "43-DSC06941.jpg",
    "44-DSC06946.jpg",
    "45-DSC06949.jpg",
    "46-DSC06952.jpg",
    "47-DSC06956.jpg",
    "48-DSC06961.jpg",
    "49-DSC06964.jpg",
    "50-DSC06973.jpg",
    "51-DSC06982.jpg",
    "52-DSC06987.jpg",
    "54-DSC06995.jpg",
    "56-DSC07003.jpg",
    "57-DSC07005.jpg",
    "58-DSC07015.jpg",
    "59-DSC07026.jpg",
    "60-DSC07113.jpg",
    "61-DSC07149.jpg",
    "62-DSC07158.jpg",
    "63-DSC07170.jpg",
    "64-DSC07171.jpg",
    "65-DSC07174.jpg"
  ])
  },
  {title:"Post-Convo: Fifiy", type:"Post-Convo", date:"Convocation", colors:["#ECE5C7","#354259"],
  image: PHOTO_DIR + "Post-Convo Fifiy/8-DSC06347.jpg",
  photos: inFolder("Post-Convo Fifiy", [
    "1-DSC06316.jpg",
    "2-DSC06321.jpg",
    "3-DSC06327.jpg",
    "4-DSC06332.jpg",
    "5-DSC06334.jpg",
    "6-DSC06340.jpg",
    "7-DSC06341.jpg",
    "8-DSC06347.jpg",
    "9-DSC06349.jpg",
    "10-DSC06351.jpg",
    "12-DSC06357.jpg",
    "15-DSC06364.jpg",
    "16-DSC06368.jpg",
    "17-DSC06369.jpg",
    "18-DSC06377.jpg",
    "19-DSC06381.jpg",
    "20-DSC06387.jpg",
    "21-DSC06390.jpg",
    "22-DSC06392.jpg",
    "23-DSC06395.jpg",
    "25-DSC06402.jpg",
    "26-DSC06410.jpg",
    "27-DSC06416.jpg",
    "28-DSC06418.jpg",
    "29-DSC06425.jpg",
    "30-DSC06427.jpg",
    "31-DSC06431.jpg",
    "32-DSC06437.jpg",
    "33-DSC06452.jpg",
    "34-DSC06466.jpg",
    "35-DSC06470.jpg",
    "36-DSC06474.jpg",
    "37-DSC06487.jpg",
    "38-DSC06507.jpg",
    "39-DSC06519.jpg",
    "40-DSC06541.jpg",
    "41-DSC06544.jpg",
    "42-DSC06551.jpg",
    "43-DSC06561.jpg",
    "45-DSC06568.jpg",
    "46-DSC06575.jpg",
    "47-DSC06580.jpg",
    "48-DSC06582.jpg",
    "49-DSC06592.jpg",
    "50-DSC06597.jpg",
    "51-DSC06599.jpg",
    "53-DSC06602.jpg",
    "54-DSC06617.jpg",
    "56-DSC06632.jpg"
  ])
  },
  {title:"Post-Convo: Rania", type:"Post-Convo", date:"Convocation", colors:["#CDC2AE","#354259"],
  image: PHOTO_DIR + "Post-Convo Rania/14-DSC06158.jpg",
  photos: inFolder("Post-Convo Rania", [
    "1-DSC06096.jpg",
    "3-DSC06101.jpg",
    "4-DSC06116.jpg",
    "5-DSC06119.jpg",
    "6-DSC06123.jpg",
    "7-DSC06126.jpg",
    "8-DSC06130.jpg",
    "9-DSC06132.jpg",
    "10-DSC06135.jpg",
    "11-DSC06145.jpg",
    "12-DSC06147.jpg",
    "13-DSC06151.jpg",
    "14-DSC06158.jpg",
    "15-DSC06160.jpg",
    "16-DSC06163.jpg",
    "17-DSC06171.jpg",
    "18-DSC06212.jpg",
    "19-DSC06216.jpg",
    "20-DSC06220.jpg",
    "21-DSC06223.jpg",
    "22-DSC06226.jpg",
    "23-DSC06228.jpg",
    "24-DSC06229.jpg",
    "25-DSC06254.jpg",
    "26-DSC06256.jpg",
    "27-DSC06258.jpg",
    "28-DSC06260.jpg",
    "30-DSC06263.jpg",
    "31-DSC06264.jpg",
    "32-DSC06269.jpg",
    "33-DSC06272.jpg",
    "34-DSC06277.jpg",
    "35-DSC06279.jpg",
    "36-DSC06282.jpg",
    "37-DSC06307.jpg"
  ])
  },
  {title:"NxGV Challenge (Bootcamp)", type:"Corporate", date:"Corporate", colors:["#C2DED1","#354259"],
  image: PHOTO_DIR + "NxGV Challenge Bootcamp/19-DSC03843.jpg",
  photos: inFolder("NxGV Challenge Bootcamp", [
    "7-DSC03879.jpg",
    "9-DSC03872.jpg",
    "14-DSC03855.jpg",
    "15-DSC03853.jpg",
    "16-DSC03852.jpg",
    "17-DSC03845.jpg",
    "18-DSC03844.jpg",
    "19-DSC03843.jpg",
    "22-DSC03833.jpg",
    "24-DSC03820.jpg",
    "25-DSC03812.jpg",
    "26-DSC03810.jpg",
    "27-DSC03806.jpg",
    "28-DSC03804.jpg",
    "29-DSC03801.jpg",
    "32-DSC03792.jpg",
    "34-DSC03785.jpg",
    "35-DSC03782.jpg",
    "36-DSC03781.jpg",
    "37-DSC03776.jpg",
    "38-DSC03775.jpg",
    "39-DSC03768.jpg",
    "41-DSC03744.jpg",
    "43-DSC03737.jpg",
    "44-DSC03735.jpg",
    "45-DSC03722.jpg",
    "46-DSC03721.jpg",
    "48-DSC03703.jpg",
    "51-DSC03680.jpg",
    "52-DSC03673.jpg",
    "53-DSC03670.jpg",
    "55-DSC03662.jpg",
    "57-DSC03652.jpg",
    "58-DSC03647.jpg",
    "59-DSC03638.jpg",
    "61-DSC03634.jpg",
    "62-DSC03631.jpg",
    "63-DSC03628.jpg",
    "64-DSC03619.jpg",
    "65-DSC03613.jpg",
    "68-DSC03607.jpg",
    "70-DSC03593.jpg",
    "71-DSC03590.jpg",
    "72-DSC03586.jpg",
    "73-DSC03583.jpg",
    "74-DSC03577.jpg",
    "75-DSC03569.jpg",
    "77-DSC03548.jpg",
    "80-DSC03542.jpg",
    "85-DSC03516.jpg",
    "86-DSC03514.jpg",
    "88-DSC03502.jpg",
    "89-DSC03501.jpg",
    "90-DSC03499.jpg",
    "92-DSC03497.jpg",
    "93-DSC03496.jpg",
    "98-DSC03477.jpg",
    "102-DSC03469.jpg",
    "103-DSC03468.jpg",
    "104-DSC03462.jpg",
    "105-DSC03459.jpg",
    "106-DSC03453.jpg",
    "108-DSC03438.jpg",
    "110-DSC03436.jpg"
  ])
  },
  {title:"NxGV Challenge", type:"Corporate", date:"Corporate", colors:["#C2DED1","#354259"],
  image: PHOTO_DIR + "NxGV Challenge/46-DSC01537.jpg",
  photos: inFolder("NxGV Challenge", [
    "1-DSC00750.jpg",
    "1-DSC01801.jpg",
    "1-DSC04590.jpg",
    "2-DSC00754.jpg",
    "2-DSC01809.jpg",
    "2-DSC04720.jpg",
    "3-DSC00790.jpg",
    "3-DSC01814.jpg",
    "3-DSC04762.jpg",
    "4-DSC00802.jpg",
    "4-DSC01828.jpg",
    "4-DSC04862.jpg",
    "5-DSC00814.jpg",
    "5-DSC01834.jpg",
    "5-DSC04863.jpg",
    "6-DSC00846.jpg",
    "6-DSC01846.jpg",
    "6-DSC04866.jpg",
    "7-DSC00852.jpg",
    "7-DSC01978.jpg",
    "7-DSC04873.jpg",
    "8-DSC00864.jpg",
    "8-DSC02017.jpg",
    "8-DSC04884.jpg",
    "9-DSC00866.jpg",
    "9-DSC02034.jpg",
    "9-DSC04896.jpg",
    "10-DSC00871.jpg",
    "10-DSC02074.jpg",
    "10-DSC04898.jpg",
    "11-DSC00890.jpg",
    "11-DSC02251.jpg",
    "11-DSC04940.jpg",
    "12-DSC00894.jpg",
    "12-DSC02325.jpg",
    "12-DSC04966.jpg",
    "13-DSC00907.jpg",
    "13-DSC02344.jpg",
    "13-DSC04971.jpg",
    "14-DSC00930.jpg",
    "14-DSC02347.jpg",
    "14-DSC04996.jpg",
    "15-DSC00954.jpg",
    "15-DSC02359.jpg",
    "15-DSC05036.jpg",
    "16-DSC00979.jpg",
    "16-DSC02370.jpg",
    "16-DSC05074.jpg",
    "17-DSC01026.jpg",
    "17-DSC02376.jpg",
    "17-DSC05100.jpg",
    "18-DSC01030.jpg",
    "18-DSC02489.jpg",
    "18-DSC05141.jpg",
    "19-DSC01046.jpg",
    "19-DSC02756.jpg",
    "19-DSC05239.jpg",
    "20-DSC01091.jpg",
    "20-DSC02765.jpg",
    "20-DSC05270.jpg",
    "21-DSC01099.jpg",
    "21-DSC02938.jpg",
    "21-DSC05296.jpg",
    "22-DSC01122.jpg",
    "22-DSC03313.jpg",
    "22-DSC05306.jpg",
    "23-DSC01126.jpg",
    "23-DSC03676.jpg",
    "23-DSC05310.jpg",
    "24-DSC01130.jpg",
    "24-DSC03748.jpg",
    "24-DSC05336.jpg",
    "25-DSC01142.jpg",
    "25-DSC03821.jpg",
    "25-DSC05341.jpg",
    "26-DSC01154.jpg",
    "26-DSC03980.jpg",
    "26-DSC05348.jpg",
    "27-DSC01159.jpg",
    "27-DSC04065.jpg",
    "27-DSC05360.jpg",
    "28-DSC01170.jpg",
    "28-DSC04095.jpg",
    "28-DSC05364.jpg",
    "29-DSC01174.jpg",
    "29-DSC04102.jpg",
    "29-DSC05368.jpg",
    "30-DSC01244.jpg",
    "30-DSC04231.jpg",
    "30-DSC05399.jpg",
    "31-DSC01256.jpg",
    "31-DSC04277.jpg",
    "31-DSC05406.jpg",
    "32-DSC01258.jpg",
    "32-DSC04389.jpg",
    "32-DSC05421.jpg",
    "33-DSC01264.jpg",
    "33-DSC04398.jpg",
    "33-DSC05441.jpg",
    "34-DSC01273.jpg",
    "34-DSC04403.jpg",
    "34-DSC05453.jpg",
    "35-DSC01278.jpg",
    "35-DSC04414.jpg",
    "35-DSC05467.jpg",
    "36-DSC01295.jpg",
    "36-DSC04436.jpg",
    "36-DSC05477.jpg",
    "37-DSC01308.jpg",
    "37-DSC04443.jpg",
    "37-DSC05489.jpg",
    "38-DSC01320.jpg",
    "38-DSC04478.jpg",
    "38-DSC05494.jpg",
    "39-DSC01326.jpg",
    "39-DSC04483.jpg",
    "39-DSC05499.jpg",
    "40-DSC01343.jpg",
    "40-DSC04510.jpg",
    "40-DSC05512.jpg",
    "41-DSC01362.jpg",
    "41-DSC04538.jpg",
    "41-DSC05514.jpg",
    "42-DSC01373.jpg",
    "42-DSC04547.jpg",
    "42-DSC05528.jpg",
    "43-DSC01382.jpg",
    "43-DSC04567.jpg",
    "43-DSC05536.jpg",
    "44-DSC01449.jpg",
    "44-DSC05542.jpg",
    "45-DSC01529.jpg",
    "45-DSC05548.jpg",
    "46-DSC01537.jpg",
    "46-DSC05552.jpg",
    "47-DSC01538.jpg",
    "47-DSC05557.jpg",
    "48-DSC01545.jpg",
    "48-DSC05582.jpg",
    "49-DSC01613.jpg",
    "49-DSC05598.jpg",
    "50-DSC01720.jpg",
    "50-DSC05609.jpg",
    "51-DSC01767.jpg",
    "51-DSC05617.jpg",
    "52-DSC01789.jpg",
    "52-DSC05625.jpg",
    "53-DSC05644.jpg",
    "54-DSC05645.jpg",
    "55-DSC05660.jpg",
    "56-DSC05677.jpg",
    "57-DSC05702.jpg",
    "58-DSC05703.jpg",
    "59-DSC05717.jpg",
    "60-DSC05853.jpg",
    "61-DSC05881.jpg",
    "62-DSC05891.jpg",
    "63-DSC05895.jpg",
    "64-DSC05897.jpg",
    "65-DSC05902.jpg",
    "66-DSC05910.jpg",
    "67-DSC05920.jpg",
    "68-DSC05928.jpg",
    "69-DSC05935.jpg",
    "70-DSC05936.jpg",
    "71-DSC05938.jpg",
    "72-DSC05941.jpg",
    "73-DSC05950.jpg",
    "74-DSC05966.jpg",
    "75-DSC05981.jpg",
    "76-DSC05999.jpg",
    "77-DSC06000.jpg",
    "78-DSC06008.jpg"
  ])
  },
//   {title:"Raya '26", type:"Portraits", date:"Portraits", colors:["#ECE5C7","#354259"],
//   image:"images/Raya '26/DSC09971.jpg",
//   photos: [
//   "images/Raya '26/DSC00002.jpg",
//   "images/Raya '26/DSC00003.jpg",
//   "images/Raya '26/DSC00007.jpg",
//   "images/Raya '26/DSC00013.jpg",
//   "images/Raya '26/DSC00014.jpg",
//   "images/Raya '26/DSC00017.jpg",
//   "images/Raya '26/DSC00019.jpg",
//   "images/Raya '26/DSC00020.jpg",
//   "images/Raya '26/DSC00023.jpg",
//   "images/Raya '26/DSC00024.jpg",
//   "images/Raya '26/DSC00026.jpg",
//   "images/Raya '26/DSC00034.jpg",
//   "images/Raya '26/DSC00039.jpg",
//   "images/Raya '26/DSC00044.jpg",
//   "images/Raya '26/DSC00048.jpg",
//   "images/Raya '26/DSC00050.jpg",
//   "images/Raya '26/DSC09843.jpg",
//   "images/Raya '26/DSC09846.jpg",
//   "images/Raya '26/DSC09849.jpg",
//   "images/Raya '26/DSC09852.jpg",
//   "images/Raya '26/DSC09853.jpg",
//   "images/Raya '26/DSC09854.jpg",
//   "images/Raya '26/DSC09860.jpg",
//   "images/Raya '26/DSC09864.jpg",
//   "images/Raya '26/DSC09865.jpg",
//   "images/Raya '26/DSC09875.jpg",
//   "images/Raya '26/DSC09884.jpg",
//   "images/Raya '26/DSC09885.jpg",
//   "images/Raya '26/DSC09886.jpg",
//   "images/Raya '26/DSC09889.jpg",
//   "images/Raya '26/DSC09891.jpg",
//   "images/Raya '26/DSC09893.jpg",
//   "images/Raya '26/DSC09894.jpg",
//   "images/Raya '26/DSC09898.jpg",
//   "images/Raya '26/DSC09900.jpg",
//   "images/Raya '26/DSC09908.jpg",
//   "images/Raya '26/DSC09915.jpg",
//   "images/Raya '26/DSC09918.jpg",
//   "images/Raya '26/DSC09919.jpg",
//   "images/Raya '26/DSC09920.jpg",
//   "images/Raya '26/DSC09921.jpg",
//   "images/Raya '26/DSC09922.jpg",
//   "images/Raya '26/DSC09925.jpg",
//   "images/Raya '26/DSC09926.jpg",
//   "images/Raya '26/DSC09927.jpg",
//   "images/Raya '26/DSC09928.jpg",
//   "images/Raya '26/DSC09938.jpg",
//   "images/Raya '26/DSC09945.jpg",
//   "images/Raya '26/DSC09947.jpg",
//   "images/Raya '26/DSC09948.jpg",
//   "images/Raya '26/DSC09950.jpg",
//   "images/Raya '26/DSC09953.jpg",
//   "images/Raya '26/DSC09964.jpg",
//   "images/Raya '26/DSC09966.jpg",
//   "images/Raya '26/DSC09971.jpg",
//   "images/Raya '26/DSC09973.jpg",
//   "images/Raya '26/DSC09974.jpg",
//   "images/Raya '26/DSC09975.jpg",
//   "images/Raya '26/DSC09976.jpg",
//   "images/Raya '26/DSC09980.jpg",
//   "images/Raya '26/DSC09981.jpg",
//   "images/Raya '26/DSC09986.jpg",
//   "images/Raya '26/DSC09991.jpg",
//   "images/Raya '26/DSC09995.jpg",
//   "images/Raya '26/DSC09996.jpg",
//   "images/Raya '26/DSC09998.jpg"
// ]
//   },
//   {title:"KL Holiday", type:"Portraits", date:"Portraits", colors:["#ECE5C7","#354259"],
//   image:"images/KL Holiday/18-DSC03985.jpg",
//   photos: [
//   "images/KL Holiday/1-DSC03909.jpg",
//   "images/KL Holiday/2-DSC03912.jpg",
//   "images/KL Holiday/3-DSC03933.jpg",
//   "images/KL Holiday/4-DSC03936.jpg",
//   "images/KL Holiday/5-DSC03938.jpg",
//   "images/KL Holiday/6-DSC03940.jpg",
//   "images/KL Holiday/7-DSC03943.jpg",
//   "images/KL Holiday/8-DSC03947.jpg",
//   "images/KL Holiday/9-DSC03951.jpg",
//   "images/KL Holiday/10-DSC03953.jpg",
//   "images/KL Holiday/11-DSC03964.jpg",
//   "images/KL Holiday/12-DSC03968.jpg",
//   "images/KL Holiday/13-DSC03970.jpg",
//   "images/KL Holiday/14-DSC03974.jpg",
//   "images/KL Holiday/15-DSC03975.jpg",
//   "images/KL Holiday/16-DSC03979.jpg",
//   "images/KL Holiday/17-DSC03982.jpg",
//   "images/KL Holiday/18-DSC03985.jpg",
//   "images/KL Holiday/19-DSC03991.jpg",
//   "images/KL Holiday/20-DSC03995.jpg",
//   "images/KL Holiday/21-DSC03997.jpg",
//   "images/KL Holiday/22-DSC04000.jpg",
//   "images/KL Holiday/23-DSC04002.jpg",
//   "images/KL Holiday/24-DSC04010.jpg",
//   "images/KL Holiday/25-DSC04012.jpg",
//   "images/KL Holiday/26-DSC04015.jpg",
//   "images/KL Holiday/27-DSC04016.jpg",
//   "images/KL Holiday/28-DSC04019.jpg",
//   "images/KL Holiday/29-DSC04020.jpg",
//   "images/KL Holiday/30-DSC04029.jpg",
//   "images/KL Holiday/31-DSC04030.jpg",
//   "images/KL Holiday/32-DSC04034.jpg",
//   "images/KL Holiday/33-DSC04041.jpg",
//   "images/KL Holiday/34-DSC04044.jpg",
//   "images/KL Holiday/35-DSC04047.jpg",
//   "images/KL Holiday/36-DSC04050.jpg",
//   "images/KL Holiday/37-DSC04051.jpg",
//   "images/KL Holiday/38-DSC04053.jpg",
//   "images/KL Holiday/39-DSC04054.jpg",
//   "images/KL Holiday/40-DSC04057.jpg"
// ]
//   }
];

/* ===== Site behaviour ===== */
const $ = s => document.querySelector(s);
const art = c => c.image ? `url("${c.image}")`
  : `radial-gradient(circle at 70% 30%,${c.colors[0]},transparent 55%),linear-gradient(160deg,${c.colors[0]},${c.colors[1]})`;
const el = (tag, cls) => Object.assign(document.createElement(tag), {className: cls || ""});

$(".logo").textContent = $("h1").textContent = SITE_NAME;
$("footer").textContent = `© ${new Date().getFullYear()} ${SITE_NAME}`;

let toastTimer;
function toast(msg){
  ($("dialog")?.open ? $("dialog") : document.body).append($(".toast"));
  $(".toast").textContent = msg;
  $(".toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $(".toast").classList.remove("show"), 2500);
}

// Menu
const header = $("header"), toggle = $(".toggle");
function setMenu(open){
  header.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.textContent = open ? "Close" : "Menu";
}
toggle.onclick = () => setMenu(!header.classList.contains("open"));
document.addEventListener("keydown", e => { if(e.key === "Escape") setMenu(false); });
document.querySelectorAll("nav a").forEach(a => a.onclick = e => {
  setMenu(false);
  if(a.dataset.soon){ e.preventDefault(); toast(a.dataset.soon); }
});
const onScroll = () => {
  header.classList.toggle("solid", scrollY > 60);
  const inGallery = $("#photography").getBoundingClientRect().top < innerHeight / 2;
  document.querySelectorAll("nav a").forEach((a,i) => {
    if(i === (inGallery ? 1 : 0)) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
  });
};
addEventListener("scroll", onScroll); onScroll();

// Cover slideshow
let current = 0, timer;
const slides = COLLECTIONS.map((c,i) => {
  const slide = el("div","slide"); slide.style.backgroundImage = art(c); $("#slides").append(slide);
  const dot = el("button"); dot.setAttribute("aria-label",`Show ${c.title}`);
  dot.onclick = () => { show(i); play(); }; $(".dots").append(dot);
  return {slide, dot};
});
function show(n){
  current = n;
  slides.forEach((s,i) => { s.slide.classList.toggle("on", i===n); s.dot.setAttribute("aria-pressed", i===n); });
}
function play(){
  clearInterval(timer);
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches) timer = setInterval(() => show((current+1)%slides.length), 5000);
}
show(0); play();

// Collection grid and filters
function render(type){
  $(".grid").replaceChildren(...COLLECTIONS.filter(c => type==="All" || c.type===type).map(c => {
    const card = el("button","card");
    card.innerHTML = `<span class="cover"><span></span></span><h3></h3><p></p>`;
    card.querySelector(".cover span").style.backgroundImage = art(c);
    card.querySelector("h3").textContent = c.title;
    card.querySelector("p").textContent = c.date;
    card.onclick = () => { location.hash = slug(c.title); };
    return card;
  }));
  document.querySelectorAll(".filters button").forEach(b => b.setAttribute("aria-pressed", b.textContent===type));
}
["All", ...new Set(COLLECTIONS.map(c => c.type))].forEach(t => {
  const b = el("button"); b.textContent = t; b.onclick = () => render(t); $(".filters").append(b);
});
render("All");

// Gallery page
function slug(t){ return t.toLowerCase().replace(/[^a-z0-9]+/g,"-"); }
let photos = [], index = 0;
function photoNode(p){
  if(p.src) return Object.assign(el("img"), {src:p.src, alt:p.alt, loading:"lazy"});
  const d = el("div","ph");
  d.style.cssText = `--r:${p.r};aspect-ratio:${p.r};background:${p.bg}`;
  d.setAttribute("role","img"); d.setAttribute("aria-label",p.alt);
  return d;
}
function openPhoto(i){
  index = (i + photos.length) % photos.length;
  $("#stage").replaceChildren(photoNode(photos[index]));
  $("#count").textContent = `${index+1} of ${photos.length}`;
  if(!$("dialog").open) $("dialog").showModal();
}
function fillGallery(c){
  const ratios = [1.5,.75,1.5,1,.75,1.5,.75,1.5,1];
  const list = c.photos || ratios.map(() => null);
  photos = list.map((src,i) => ({src: src?.view || src, r:ratios[i%9], alt:`${c.title}, photo ${i+1}`,
    bg:`radial-gradient(circle at ${20+i*9}% ${70-i*6}%,${c.colors[0]},transparent 60%),linear-gradient(${i*40}deg,${c.colors[0]},${c.colors[1]})`}));
  $("#gallery .bg").style.backgroundImage = art(c);
  $("#gallery h2").textContent = c.title;
  $("#gallery .hero-text p").textContent = c.date;
  $(".bar span").textContent = `${photos.length} photos`;
  $(".photos").replaceChildren(...photos.map((p,i) => {
    const item = el("div","item"), open = el("button","open");
    open.append(photoNode(p)); open.onclick = () => openPhoto(i);
    item.append(open); return item;
  }));
}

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
  const hash = location.hash.slice(1);
  const c = COLLECTIONS.find(c => slug(c.title) === hash);
  $("dialog").close();
  $("#home-view").hidden = !!c;
  $("#gallery").hidden = !c;
  if(c) fillGallery(c);
  const target = !c && hash && document.getElementById(hash);
  if(target) target.scrollIntoView({behavior:"instant"});
  else scrollTo({top:0, behavior:"instant"});
  onScroll();
}
addEventListener("hashchange", route); route();
