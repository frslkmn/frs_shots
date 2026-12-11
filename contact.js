/* ===== Contact page ===== */
function markContact(){
  if(location.hash !== "#contact") return;
  header.classList.add("solid");
  document.querySelectorAll("nav a").forEach(a => {
    if(a.hash === "#contact") a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
  });
}
function showContact(){
  const on = location.hash === "#contact";
  $("#contact").hidden = !on;
  if(on){
    $("#home-view").hidden = true;
    scrollTo({top:0, behavior:"instant"});
    markContact();
  }
}
addEventListener("hashchange", showContact);
addEventListener("scroll", markContact);
showContact();
