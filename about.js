/* ===== About page ===== */
// The file name is case-sensitive: it must match R2 exactly.
$("#about img").src = PHOTO_DIR + "About/DSC00276.JPEG";

function markAbout(){
  if(location.hash !== "#about") return;
  header.classList.add("solid");
  document.querySelectorAll("nav a").forEach(a => {
    if(a.hash === "#about") a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
  });
}
function showAbout(){
  const on = location.hash === "#about";
  $("#about").hidden = !on;
  if(on){
    $("#home-view").hidden = true;
    scrollTo({top:0, behavior:"instant"});
    markAbout();
  }
}
addEventListener("hashchange", showAbout);
addEventListener("scroll", markAbout);
showAbout();
