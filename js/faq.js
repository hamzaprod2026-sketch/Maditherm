window.initFaq=function(){
 document.querySelectorAll(".accordion-trigger").forEach(btn=>btn.addEventListener("click",()=>{
   const item=btn.closest(".accordion-item"),panel=item.querySelector(".accordion-panel"),open=btn.getAttribute("aria-expanded")==="true";
   btn.setAttribute("aria-expanded",String(!open));item.classList.toggle("is-open",!open);
   panel.style.maxHeight=!open?panel.scrollHeight+"px":"0px";
 }));
};
