(function(){
  var nav=document.getElementById("nav"), hamb=document.getElementById("hamb");
  if(!nav||!hamb) return;
  function close(){nav.classList.remove("open");hamb.setAttribute("aria-expanded","false");}
  hamb.addEventListener("click",function(){
    var open=nav.classList.toggle("open");
    hamb.setAttribute("aria-expanded",open?"true":"false");
  });
  document.addEventListener("keydown",function(e){if(e.key==="Escape")close();});
  nav.addEventListener("click",function(e){if(e.target.closest("a"))close();});
})();
