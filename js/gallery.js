window.initGallery=function(){
 const items=[...document.querySelectorAll(".gallery-item")],filters=document.querySelectorAll(".filter-btn"),box=document.getElementById("lightbox");
 filters.forEach(btn=>btn.addEventListener("click",()=>{filters.forEach(x=>x.classList.remove("active"));btn.classList.add("active");items.forEach(x=>x.hidden=btn.dataset.filter!=="all"&&x.dataset.category!==btn.dataset.filter);}));
 if(!box)return;let visible=()=>items.filter(x=>!x.hidden),index=0;
 const show=()=>{let list=visible();if(!list.length)return;index=(index+list.length)%list.length;box.querySelector("img").src=list[index].dataset.image;box.classList.add("open");box.setAttribute("aria-hidden","false");};
 const close=()=>{box.classList.remove("open");box.setAttribute("aria-hidden","true");};
 items.forEach(item=>item.addEventListener("click",()=>{index=visible().indexOf(item);show();}));
 box.querySelector(".lightbox-close").addEventListener("click",close);
 box.querySelector(".lightbox-prev").addEventListener("click",()=>{index--;show();});
 box.querySelector(".lightbox-next").addEventListener("click",()=>{index++;show();});
 box.addEventListener("click",e=>{if(e.target===box)close();});
 document.addEventListener("keydown",e=>{if(!box.classList.contains("open"))return;if(e.key==="Escape")close();if(e.key==="ArrowLeft"){index--;show();}if(e.key==="ArrowRight"){index++;show();}});
};
