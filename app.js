(function(){
"use strict";
const grid=document.getElementById("recipe-grid"),search=document.getElementById("search"),filters=document.getElementById("filters"),sort=document.getElementById("sort"),empty=document.getElementById("empty");
const favKey="van-yemek-rehberi-favorites-v1";let favorites=new Set();try{const saved=localStorage.getItem(favKey)||localStorage.getItem("lokma-favorites-v1")||"[]";favorites=new Set(JSON.parse(saved));localStorage.setItem(favKey,JSON.stringify([...favorites]))}catch(e){}
const norm=s=>(s||"").toLocaleLowerCase("tr").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ı/g,"i");
function save(){try{localStorage.setItem(favKey,JSON.stringify([...favorites]))}catch(e){}}
function card(y,i){
 const a=document.createElement("article");a.className="recipe-card";a.style.setProperty("--card-index",i);
 const visual=document.createElement("a");visual.className="recipe-visual visual-"+(i%3);visual.href="yemek.html?yemek="+encodeURIComponent(y.id);visual.setAttribute("aria-label",y.ad+" tarifini aç");
 if(y.gorsel){
   visual.classList.add("has-recipe-photo");
   const img=document.createElement("img");img.className="recipe-photo";img.src=y.gorsel;img.alt=y.ad+" yemeğinin fotoğrafı";img.loading="lazy";img.decoding="async";
   img.addEventListener("error",()=>{img.remove();visual.classList.add("photo-missing");const fallback=document.createElement("span");fallback.className="visual-word";fallback.textContent=y.ad;visual.appendChild(fallback);const pending=document.createElement("span");pending.className="photo-pending";pending.textContent="YEMEK GÖRSELİ EKLENECEK";visual.appendChild(pending)},{once:true});visual.appendChild(img);
 }else{
   visual.classList.add("photo-missing");
   const visualText=document.createElement("span");visualText.className="visual-word";visualText.textContent=y.ad;visual.appendChild(visualText);
   const pending=document.createElement("span");pending.className="photo-pending";pending.textContent="YEMEK GÖRSELİ EKLENECEK";visual.appendChild(pending);
 }
 if(!y.gorsel){const visualTag=document.createElement("span");visualTag.className="visual-tag";visualTag.textContent=y.bolge;visual.appendChild(visualTag);}
 const fav=document.createElement("button");fav.className="favorite-btn"+(favorites.has(y.id)?" saved":"");fav.type="button";fav.textContent=favorites.has(y.id)?"♥":"♡";fav.setAttribute("aria-label",favorites.has(y.id)?"Favorilerden çıkar":"Favorilere ekle");fav.setAttribute("aria-pressed",String(favorites.has(y.id)));fav.addEventListener("click",()=>{favorites.has(y.id)?favorites.delete(y.id):favorites.add(y.id);save();render()});visual.appendChild(fav);
 const body=document.createElement("div");body.className="recipe-card-body";
 const meta=document.createElement("div");meta.className="card-meta";meta.innerHTML='<span>YÖRESEL MUTFAK</span><span class="meta-dot">•</span><span>'+String(y.rozetler[0]||"GELENEKSEL TARİF").replace(/[<>]/g,"")+'</span>';
 const h=document.createElement("h3"),link=document.createElement("a");link.href="yemek.html?yemek="+encodeURIComponent(y.id);link.textContent=y.ad;h.appendChild(link);
 const p=document.createElement("p");p.textContent=y.ozet;
 const foot=document.createElement("div");foot.className="card-foot";const region=document.createElement("span");region.textContent=y.bolge;const go=document.createElement("a");go.href=link.href;go.textContent="Tarifi incele ↗";foot.append(region,go);
 body.append(meta,h,p,foot);a.append(visual,body);return a;
}
function render(){
 let q=norm(search.value),items=YEMEKLER.filter(y=>(!q||norm(y.ad+" "+y.bolge+" "+y.ozet).includes(q)));
 if(sort.value==="az")items.sort((a,b)=>a.ad.localeCompare(b.ad,"tr"));
 if(sort.value==="za")items.sort((a,b)=>b.ad.localeCompare(a.ad,"tr"));
 grid.innerHTML="";items.forEach((y,i)=>grid.appendChild(card(y,i)));
 empty.hidden=items.length>0;grid.hidden=items.length===0;
 document.getElementById("recipe-count").textContent=String(YEMEKLER.length).padStart(2,"0");
 document.getElementById("results-label").textContent=items.length+" tarif gösteriliyor";
}
search.addEventListener("input",render);sort.addEventListener("change",render);
document.getElementById("clear-search").addEventListener("click",()=>{search.value="";sort.value="featured";render()});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus()}if(e.key==="Escape"&&document.activeElement===search){search.value="";render()}});
render();
})();