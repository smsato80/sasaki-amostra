/* Rede de seguranca externa SatoTech Ultra: forca o estado final de todos os reveals.
   Arquivo separado e minimo: funciona mesmo se o ultra.js falhar por completo. */
(function(){
  function force(){document.documentElement.classList.add("ultra-force");}
  setTimeout(force,7000);
  window.addEventListener("load",function(){setTimeout(force,7000);});
})();
