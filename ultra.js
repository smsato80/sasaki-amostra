/* SatoTech Ultra - Sasaki Cars - modulos isolados, somente #view-site. Demo Conecta+ (#view-aios / iframe) intocada. */
(function(){
"use strict";
window.__ultraErrors=[];
var reduced=false;
try{reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){}
function root(){return document.getElementById("view-site");}
function run(name,fn){
  try{
    if(window.__ULTRA_FORCE_FAIL__===name){throw new Error("forced-failure:"+name);}
    fn();
  }catch(err){window.__ultraErrors.push(name+":"+(err&&err.message?err.message:String(err)));}
}

/* B1 - Split reveal palavra por palavra nos titulos da amostra */
run("split",function(){
  var r=root(); if(!r) return;
  var heads=r.querySelectorAll("h1,h2");
  heads.forEach(function(h){
    if(h.querySelector(".ultra-w")) return;
    var words=h.textContent.trim().split(/\s+/);
    if(!words.length||words.length>14) return;
    h.textContent="";
    words.forEach(function(w,i){
      var outer=document.createElement("span"); outer.className="ultra-w";
      var inner=document.createElement("span"); inner.className="ultra-wi";
      inner.textContent=w; inner.style.transitionDelay=(i*70)+"ms";
      outer.appendChild(inner); h.appendChild(outer);
      if(i<words.length-1) h.appendChild(document.createTextNode(" "));
    });
    h.classList.add("ultra-split","ultra-pre");
    if(reduced){h.classList.remove("ultra-pre");h.classList.add("ultra-in");}
  });
});

/* E1 - Revela no caminho: secoes, cartoes e titulos da amostra */
var revealState={io:null};
run("reveal",function(){
  var r=root(); if(!r) return;
  var els=[].slice.call(r.querySelectorAll("section,.stat,.rev,.card,h1,h2"));
  els=els.filter(function(el){return !el.closest("#view-aios");});
  els.forEach(function(el){el.classList.add("ultra-rv","ultra-pre");});
  function show(el){el.classList.remove("ultra-pre");el.classList.add("ultra-in");}
  if(reduced||!("IntersectionObserver" in window)){els.forEach(show);return;}
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(en){if(en.isIntersecting){show(en.target);io.unobserve(en.target);}});
  },{threshold:0});
  revealState.io=io;
  els.forEach(function(el){io.observe(el);});
  function sweep(){
    els.forEach(function(el){
      var b=el.getBoundingClientRect();
      if(b.top<window.innerHeight&&b.bottom>0) show(el);
    });
  }
  sweep();
  window.addEventListener("load",sweep);
  setTimeout(sweep,1800); setTimeout(sweep,4000);
  setTimeout(function(){els.forEach(show);},6500);
});

/* C4 - Vidro sobre Foto: camada de vidro decorativa sobre a foto do hero */
run("glass",function(){
  var r=root(); if(!r) return;
  var hero=r.querySelector(".hero-img"); if(!hero) return;
  if(hero.querySelector(".ultra-glass")) return;
  var g=document.createElement("div");
  g.className="ultra-glass"; g.setAttribute("aria-hidden","true");
  hero.appendChild(g);
});

/* A8 - Cards a Deriva: apenas confirma presenca dos cartoes (animacao e CSS) */
run("drift",function(){
  var r=root(); if(!r) return;
  var stats=r.querySelectorAll(".stats .stat");
  if(!stats.length) throw new Error("no-stat-cards");
  document.documentElement.classList.add("ultra-drift-on");
});
})();
