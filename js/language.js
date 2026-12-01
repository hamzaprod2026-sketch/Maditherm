(function(){
  const saved = localStorage.getItem("maditherm-lang");
  window.MADI_LANG = saved === "en" ? "en" : "fr";
  window.t = function(){ return window.MADI[window.MADI_LANG]; };
  window.setLanguage = function(lang){
    window.MADI_LANG = lang === "en" ? "en" : "fr";
    localStorage.setItem("maditherm-lang", window.MADI_LANG);
    document.documentElement.lang = window.MADI_LANG;
    if(window.renderPage) window.renderPage();
  };
  document.addEventListener("DOMContentLoaded",()=>{document.documentElement.lang=window.MADI_LANG;});
})();
