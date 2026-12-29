(function(){
"use strict";
const id=new URLSearchParams(location.search).get("yemek"),y=YEMEKLER.find(x=>x.id===id),app=document.getElementById("app");
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined&&text!==null)n.textContent=text;return n};
if(!y){document.title="Tarif bulunamadı | Van Yemek Rehberi";const main=el("main","not-found");main.append(el("span","not-found-mark","L."),el("h1","","Bu tarif henüz soframızda yok."),el("p","","Aradığın sayfa bulunamadı veya bağlantı değişmiş olabilir."));const a=el("a","button button-dark","Tariflere dön ↗");a.href="index.html";main.append(a);app.append(main);return}
document.title=y.ad+" | Van Yemek Rehberi";const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=y.ozet;
const header=el("header","detail-header"),container=el("div","container detail-header-inner"),brand=el("a","brand");brand.href="index.html";brand.classList.add("brand-van");brand.innerHTML='<img src="images/van-yemek-rehberi-logo.png" alt="Van Yemek Rehberi logosu"><span class="van-brand-title">Van Yemek Rehberi<small>VAN MUTFAĞI · YAŞAYAN KÜLTÜR</small></span>';
const back=el("a","back-link","← Tüm tarifler");back.href="index.html";container.append(brand,back);header.append(container);app.append(header);
const hero=el("section","detail-hero"),heroInner=el("div","container detail-hero-inner"),crumb=el("div","eyebrow eyebrow-light");crumb.innerHTML='<span class="eyebrow-line"></span> '+y.bolge.toLocaleUpperCase("tr");const title=el("h1","",y.ad),desc=el("p","detail-lead",y.ozet),facts=el("div","facts detail-facts");
[y.bolge,...y.rozetler].forEach(t=>facts.append(el("span","",t)));
const art=el("div","detail-art");art.className="detail-art detail-art-"+(YEMEKLER.indexOf(y)%3);
if(y.gorsel && y.gorselEk){
  art.classList.add("has-gallery");
  const gallery=el("div","detail-photo-gallery");
  [y.gorsel,y.gorselEk].forEach((src,i)=>{const photo=el("img","detail-food-photo");photo.src=src;photo.alt=y.ad+" yemeği, fotoğraf "+(i+1);photo.loading="lazy";photo.decoding="async";photo.addEventListener("error",()=>photo.remove(),{once:true});gallery.append(photo)});
  art.append(gallery);
}else if(y.gorsel){
  art.classList.add("has-photo");
  const photo=el("img","detail-food-photo");photo.src=y.gorsel;photo.alt=y.ad+" yemeğinin fotoğrafı";photo.loading="lazy";photo.decoding="async";
  photo.addEventListener("error",()=>{photo.remove();art.classList.add("photo-missing");art.append(el("span","detail-photo-pending","YEMEK FOTOĞRAFI EKLENECEK"))},{once:true});art.append(photo);
}else{
  art.classList.add("photo-missing");
  art.append(el("span","detail-art-label","YEMEK FOTOĞRAFI"));
  art.append(el("span","detail-photo-pending","YEMEK FOTOĞRAFI EKLENECEK"));
  if(!y.model3d) art.append(el("span","detail-art-title",y.ad),el("span","detail-art-number",String(YEMEKLER.indexOf(y)+1).padStart(2,"0")));
}
heroInner.append(crumb,title,desc,facts,art);hero.append(heroInner);app.append(hero);
if(y.model3d){
  const modelSection=el("section","model-section");
  const modelWrap=el("div","container model-wrap");
  const modelHeading=el("div","model-section-heading");
  modelHeading.append(el("div","eyebrow","ETKİLEŞİMLİ 3D MODEL"),el("h2","","Menemeni 3 boyutlu incele"),el("p","","Modeli sürükleyerek döndürebilir, yakınlaştırarak farklı açılardan inceleyebilirsin."));
  const stage=el("div","model-stage");
  const viewer=el("model-viewer","food-model");
  viewer.setAttribute("src",y.model3d);
  viewer.setAttribute("alt",y.ad+" 3D modeli");
  viewer.setAttribute("camera-controls","");
  viewer.setAttribute("touch-action","pan-y");
  viewer.setAttribute("auto-rotate","");
  viewer.setAttribute("rotation-per-second","18deg");
  viewer.setAttribute("shadow-intensity","1");
  viewer.setAttribute("exposure","1");
  viewer.setAttribute("ar","");
  viewer.setAttribute("loading","eager");
  stage.append(viewer,el("span","model-hint","SÜRÜKLE: DÖNDÜR · İKİ PARMAK: YAKINLAŞTIR"));
  modelWrap.append(modelHeading,stage);modelSection.append(modelWrap);app.append(modelSection);
}
const intro=el("section","detail-intro section-pad"),introGrid=el("div","container intro-grid"),introMain=el("div","intro-copy");introMain.append(el("div","eyebrow eyebrow-dark", "TARİFİN HİKÂYESİ"),el("h2","",y.ad+" nedir?"));y.giris.forEach(t=>introMain.append(el("p","",t)));
if(y.id.endsWith("keledos") && y.gorselEk){
  const kurutBox=el("div","kurut-reference");
  const kurutToggle=el("button","kurut-toggle","Kurut görselini göster +");
  kurutToggle.type="button";kurutToggle.setAttribute("aria-expanded","false");
  const kurutFigure=el("figure","kurut-figure");kurutFigure.hidden=true;
  const kurutPhoto=el("img","kurut-reference-photo");kurutPhoto.src=y.gorselEk;kurutPhoto.alt="Keledoşta kullanılan kurut";kurutPhoto.loading="lazy";
  const kurutCaption=el("figcaption","","Keledoşta kullanılan kurut");
  kurutFigure.append(kurutPhoto,kurutCaption);
  kurutToggle.addEventListener("click",()=>{const open=kurutFigure.hidden;kurutFigure.hidden=!open;kurutToggle.setAttribute("aria-expanded",String(open));kurutToggle.textContent=open?"Kurut görselini gizle −":"Kurut görselini göster +"});
  kurutBox.append(kurutToggle,kurutFigure);introMain.append(kurutBox);
}
const quote=el("blockquote","recipe-quote",y.alinti);introGrid.append(introMain,quote);intro.append(introGrid);app.append(intro);
const recipe=el("section","recipe-section section-pad");recipe.id="tarif";const recipeWrap=el("div","container"),heading=el("div","recipe-heading");heading.append(el("div","eyebrow eyebrow-dark","MUTFAĞA GİR"),el("h2","","Evde "+y.ad+" tarifi"),el("p","",y.tarifNot));
const controls=el("div","serving-control");controls.append(el("span","","PORSİYON"));const minus=el("button","stepper","−"),count=el("strong","serving-count","4"),plus=el("button","stepper","+");minus.type=plus.type="button";controls.append(minus,count,plus);heading.append(controls);recipeWrap.append(heading);
const recipeGrid=el("div","recipe-grid-detail"),ingredients=el("aside","ingredients-panel"),ingTop=el("div","ingredients-top");ingTop.append(el("div","eyebrow eyebrow-light","ALIŞVERİŞ LİSTESİ"),el("h3","","Malzemeler"));const progress=el("div","ingredient-progress");progress.append(el("span","","Hazırlanan malzeme"),el("b","","0/"+y.malzemeler.length));const bar=el("div","progress-track");bar.append(el("i",""));ingredients.append(ingTop,progress,bar);const ul=el("ul","ingredient-list");let serving=4;const checks=[];
function amount(original){const ratio=serving/4;return original.replace(/(\d+(?:[.,]\d+)?)/,m=>{const n=parseFloat(m.replace(",","."))*ratio;return Number.isInteger(n)?String(n):String(Math.round(n*10)/10).replace(".",",")})}
function updateAmounts(){[...ul.children].forEach((li,i)=>{li.querySelector(".ingredient-amount").textContent=amount(y.malzemeler[i][1])});count.textContent=serving}
y.malzemeler.forEach((m,i)=>{const li=el("li","ingredient-item"),label=el("label","ingredient-label"),cb=document.createElement("input");cb.type="checkbox";const fake=el("span","checkmark");label.append(cb,fake,el("span","ingredient-name",m[0]));const amt=el("b","ingredient-amount",m[1]);li.append(label,amt);ul.append(li);checks.push(cb);cb.addEventListener("change",()=>updateProgress())});
function updateProgress(){const n=checks.filter(c=>c.checked).length;progress.querySelector("b").textContent=n+"/"+checks.length;bar.firstChild.style.width=(n/checks.length*100)+"%"}
ingredients.append(ul);minus.addEventListener("click",()=>{serving=Math.max(1,serving-1);updateAmounts()});plus.addEventListener("click",()=>{serving=Math.min(20,serving+1);updateAmounts()});
const method=el("div","method-panel"),methodHead=el("div","method-head");methodHead.append(el("div","eyebrow eyebrow-dark","ADIM ADIM"),el("h3","","Hazırlanışı"));const cook=el("button","button button-outline","Pişirme modunu başlat ↗");cook.type="button";methodHead.append(cook);method.append(methodHead);
const steps=el("ol","method-steps");y.adimlar.forEach((s,i)=>{const li=el("li","method-step"),num=el("span","step-number",String(i+1).padStart(2,"0")),content=el("div","step-content");content.append(el("h4","",s[0]),el("p","",s[1]));li.append(num,content);steps.append(li)});method.append(steps);
recipeGrid.append(ingredients,method);recipeWrap.append(recipeGrid);recipe.append(recipeWrap);app.append(recipe);
const story=el("section","story-section section-pad");story.id="hikaye";const storyWrap=el("div","container story-wrap");storyWrap.append(el("div","eyebrow eyebrow-light","KÜLTÜREL MİRAS"),el("h2","",y.hikayeBaslik),el("p","story-intro",y.hikayeGiris));const timeline=el("div","story-grid");y.hikaye.forEach((h,i)=>{const card=el("article","story-card");card.append(el("span","story-index","0"+(i+1)),el("h3","",h[0]),el("p","",h[1]));timeline.append(card)});storyWrap.append(timeline);story.append(storyWrap);app.append(story);
const serve=el("section","serving-section section-pad");serve.id="servis";const serveWrap=el("div","container");serveWrap.append(el("div","eyebrow eyebrow-dark","SOFRAYA GETİR"),el("h2","","Servis önerileri"));const serveGrid=el("div","serving-grid");y.servis.forEach((s,i)=>{const c=el("article","serving-card");c.append(el("span","serving-icon",i===0?"✳":"＋"),el("h3","",s[0]),el("p","",s[1]));serveGrid.append(c)});serveWrap.append(serveGrid);serve.append(serveWrap);app.append(serve);
const footer=el("footer","site-footer"),fw=el("div","container footer-inner"),fbrand=brand.cloneNode(true);const footline=el("span","","Her tarifin bir hikâyesi var.");fw.append(fbrand,footline,el("span","","© 2026 Van Yemek Rehberi"));footer.append(fw);app.append(footer);
let cookMode=false;const overlay=el("div","cook-overlay");overlay.hidden=true;const panel=el("div","cook-panel"),close=el("button","cook-close","×");close.type="button";const cookProgress=el("div","cook-progress-label","PİŞİRME MODU");const cookTitle=el("h2","","");const cookText=el("p","","");const cookNav=el("div","cook-navigation"),prev=el("button","button button-outline","← Önceki"),next=el("button","button button-dark","Sonraki adım →");prev.type=next.type="button";cookNav.append(prev,next);panel.append(close,cookProgress,cookTitle,cookText,cookNav);overlay.append(panel);document.body.append(overlay);let stepIndex=0;
function showStep(){cookProgress.textContent="ADIM "+(stepIndex+1)+" / "+y.adimlar.length;cookTitle.textContent=y.adimlar[stepIndex][0];cookText.textContent=y.adimlar[stepIndex][1];prev.disabled=stepIndex===0;next.textContent=stepIndex===y.adimlar.length-1?"Tamamla ✓":"Sonraki adım →"}
function closeCook(){overlay.hidden=true;document.body.classList.remove("cook-open")}
cook.addEventListener("click",()=>{stepIndex=0;showStep();overlay.hidden=false;document.body.classList.add("cook-open")});close.addEventListener("click",closeCook);overlay.addEventListener("click",e=>{if(e.target===overlay)closeCook()});prev.addEventListener("click",()=>{stepIndex=Math.max(0,stepIndex-1);showStep()});next.addEventListener("click",()=>{if(stepIndex<y.adimlar.length-1){stepIndex++;showStep()}else closeCook()});document.addEventListener("keydown",e=>{if(e.key==="Escape")closeCook()});
})();