(function(){
  var t=document.querySelector(".navtoggle");
  var m=document.getElementById("menu");
  if(!t||!m){return;}
  function setOpen(o){m.classList.toggle("open",o);t.setAttribute("aria-expanded",o?"true":"false");t.textContent=o?"Close":"Menu";}
  t.addEventListener("click",function(){setOpen(!m.classList.contains("open"));});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"){setOpen(false);}});
  m.addEventListener("click",function(e){if(e.target.tagName==="A"){setOpen(false);}});
})();
