(function(){
  var id=new URLSearchParams(location.search).get("yemek");
  var y=YEMEKLER.find(function(x){return x.id===id});
  var app=document.getElementById("app");
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  if(!y){
    document.title="Yemek bulunamadı";
    var m=el("main","wrap");m.style.padding="5rem 1.4rem";
    m.appendChild(el("h2",null,"Böyle bir yemek bulamadım"));
    var a=el("a",null,"Tüm yemeklere dön");a.href="index.html";m.appendChild(a);
    app.appendChild(m);return;
  }
  var r=document.documentElement.style;
  r.setProperty("--field",y.renk);r.setProperty("--wheat",y.vurgu);
  document.title=y.ad+" | Yemek Rehberi";
  var md=document.querySelector('meta[name=description]');if(md)md.content=y.ozet;

  var hero=el("header","hero"),w=el("div","wrap");
  var nav=el("nav");
  [["index.html","← Tüm yemekler"],["#tarif","Tarif"],["#hikaye","Hikâye"],["#servis","Servis"]].forEach(function(l){
    var a=el("a",null,l[1]);a.href=l[0];nav.appendChild(a)});
  w.appendChild(nav);
  w.appendChild(el("h1",y.ad.length>9?"uzun":"",y.ad));
  w.appendChild(el("p","lead",y.ozet));
  var f=el("div","facts");f.appendChild(el("span",null,y.bolge));
  y.rozetler.forEach(function(t){f.appendChild(el("span",null,t))});
  w.appendChild(f);
  if(y.gorsel){var im=el("img","kapak");im.src=y.gorsel;im.alt=y.ad;im.onerror=function(){im.remove()};w.appendChild(im)}
  hero.appendChild(w);app.appendChild(hero);

  var main=el("main");

  var s1=el("section"),w1=el("div","wrap cols"),p=el("div","prose");
  p.appendChild(el("h2",null,y.ad+" nedir?"));
  y.giris.forEach(function(t){p.appendChild(el("p",null,t))});
  w1.appendChild(p);w1.appendChild(el("p","pull",y.alinti));
  s1.appendChild(w1);main.appendChild(s1);

  var s2=el("section","steps");s2.id="tarif";
  var w2=el("div","wrap");
  w2.appendChild(el("h2",null,"Evde "+y.ad+" tarifi"));
  var tn=el("p","prose",y.tarifNot);w2.appendChild(tn);
  var c2=el("div","cols");c2.style.marginTop="2rem";
  var ing=el("div","ingredients");ing.appendChild(el("h3",null,"Malzemeler"));
  var ul=el("ul");
  y.malzemeler.forEach(function(m){var li=el("li");li.appendChild(el("span",null,m[0]));li.appendChild(el("b",null,m[1]));ul.appendChild(li)});
  ing.appendChild(ul);c2.appendChild(ing);
  var ol=el("ol");
  y.adimlar.forEach(function(a){var li=el("li"),d=el("div");d.appendChild(el("strong",null,a[0]));d.appendChild(document.createTextNode(a[1]));li.appendChild(d);ol.appendChild(li)});
  c2.appendChild(ol);w2.appendChild(c2);s2.appendChild(w2);main.appendChild(s2);

  var s3=el("section","tradition");s3.id="hikaye";
  var w3=el("div","wrap");w3.appendChild(el("h2",null,y.hikayeBaslik));
  w3.appendChild(el("p","prose",y.hikayeGiris));
  var tl=el("div","timeline");
  y.hikaye.forEach(function(h){var d=el("div");d.appendChild(el("h3",null,h[0]));d.appendChild(el("p",null,h[1]));tl.appendChild(d)});
  w3.appendChild(tl);s3.appendChild(w3);main.appendChild(s3);

  var s4=el("section","serve");s4.id="servis";
  var w4=el("div","wrap");w4.appendChild(el("h2",null,"Nasıl servis edilir?"));
  var c4=el("div","cols");
  y.servis.forEach(function(s){var d=el("div");d.appendChild(el("h3",null,s[0]));d.appendChild(el("p",null,s[1]));c4.appendChild(d)});
  w4.appendChild(c4);s4.appendChild(w4);main.appendChild(s4);
  app.appendChild(main);

  var ft=el("footer"),fw=el("div","wrap"),fa=el("a",null,"Tüm yemekler");fa.href="index.html";
  fw.appendChild(fa);ft.appendChild(fw);app.appendChild(ft);
})();
