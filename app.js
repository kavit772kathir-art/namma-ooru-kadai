"use strict";
const TEXT = {
  ta:{
    brand:"நம்ம ஊர் கடை",tag:"உங்க தெரு கடைகள், உங்க கையில்",search:"கடை அல்லது பொருள் தேடுங்க",browse:"கடைகளைத் தேடலாம்",all:"எல்லாம்",offers:"ஆஃபர்கள்",favourites:"பிடித்தவை",
    home:"முகப்பு",allShops:"எல்லா கடைகள்",count:"கடைகள்",noResults:"கடை கிடைக்கவில்லை",noResultsHint:"வேறு பெயர் அல்லது வகையைத் தேடிப் பாருங்கள்.",
    open:"திறந்திருக்கு",closed:"மூடியிருக்கு",hoursUnknown:"நேரம் குறிப்பிடப்படவில்லை",call:"அழை",copy:"எண் நகலெடு",copied:"எண் copy ஆச்சு",directions:"வழிகாட்டி",whatsapp:"WhatsApp",share:"Share",
    favourite:"பிடித்தது",addFavourite:"பிடித்ததில் சேர்",removeFavourite:"பிடித்ததிலிருந்து நீக்கு",addTitle:"உங்கள் கடையைச் சேர்க்க வேண்டுமா?",addDesc:"கடை விவரங்களை எங்களுக்கு WhatsApp-ல் அனுப்புங்கள்.",
    addShop:"＋ என் கடையைச் சேர்",menu:"மெனு",language:"🌐 தமிழ் / English",light:"☀️ Light mode",dark:"🌙 Dark mode",shareApp:"↗ App-ஐ பகிர்",
    note:"கடை விவரங்கள் மாறியிருக்கலாம். செல்லும் முன் தொலைபேசியில் உறுதிப்படுத்தவும்.",shareText:"நம்ம ஊர் கடை app பாருங்க 👉 ",
    report:"தவறான தகவலை தெரிவி",added:"பிடித்த கடைகளில் சேர்க்கப்பட்டது",removed:"பிடித்த கடைகளிலிருந்து நீக்கப்பட்டது"
  },
  en:{
    brand:"Namma Ooru Kadai",tag:"Your street's shops in your hand",search:"Search shop or item",browse:"Explore local shops",all:"All",offers:"Offers",favourites:"Favourites",
    home:"Home",allShops:"All shops",count:"shops",noResults:"No shops found",noResultsHint:"Try another shop name or category.",
    open:"Open",closed:"Closed",hoursUnknown:"Hours not provided",call:"Call",copy:"Copy number",copied:"Number copied",directions:"Directions",whatsapp:"WhatsApp",share:"Share",
    favourite:"Favourite",addFavourite:"Add to favourites",removeFavourite:"Remove favourite",addTitle:"Own a local shop?",addDesc:"Send your shop details to us on WhatsApp.",
    addShop:"＋ Add your shop",menu:"Menu",language:"🌐 தமிழ் / English",light:"☀️ Light mode",dark:"🌙 Dark mode",shareApp:"↗ Share app",
    note:"Shop information may change. Please call to confirm before visiting.",shareText:"Check out Namma Ooru Kadai 👉 ",
    report:"Report incorrect information",added:"Added to favourites",removed:"Removed from favourites"
  }
};

// Existing shop entries retained from the supplied version.
// Hours and offers are only shown where the original data supplied them.
const SHOPS = [
 ["KATHIR MENS WEAR",["ஆடை","Clothing"],"T shirt dress துணி",9,22,["3 shirt வாங்கினால் 2 shirt","Buy 3 shirts get 2 shirts"],"7708659089","",1],
 ["SMART Bazaar",["சூப்பர் மார்க்கெட்","Supermarket"],"மளிகை grocery",0,0,0,"18008910001","24, Valarmathi Bus Stop, Municipal Office Rd, Noyyal, Tiruppur 641604"],
 ["DMart - Bharathi Nagar",["சூப்பர் மார்க்கெட்","Supermarket"],"மளிகை grocery",0,0,0,"04212255541","Bharathi Nagar, Ammapalayam, Avinashi - Tiruppur Rd, Tiruppur 641652"],
 ["Kovai Pazhamudir Nilayam",["காய்கறி, பழம்","Fruits & Veg"],"vegetables fruits",0,0,0,"04214337079","Miller Complex, 326, PN Rd, PSS Colony, Tiruppur 641602"],
 ["Bawa Medical Mart",["மருந்து","Medical"],"medical மருந்து",0,0,0,"9944134488","139 SH 172, Noyyal, Tiruppur 641604"],
 ["Subham Super Mart",["மளிகை","Grocery"],"grocery மளிகை",0,0,0,"9994616785","Uthukuli Road, Vavipalayam, Tiruppur 641666"],
 ["Sruthi Maligai",["மளிகை","Grocery"],"grocery மளிகை",0,0,0,"9894015526","SottaMedu, Vallipuram, Tiruppur 638103"],
 ["Sangeetha Mobiles",["மொபைல்","Mobiles"],"mobile phone",0,0,0,"08041017527","No.94A, Kumaran Road, Tiruppur 641601"],
 ["Reliance Digital",["எலக்ட்ரானிக்ஸ்","Electronics"],"electronics TV fridge",0,0,0,"08071889737","No.346 & 347, Kumaran Road, Tiruppur 641601"],
 ["Poorvika Mobiles",["மொபைல்","Mobiles"],"mobile phone",0,0,0,"8754555855","No.141 & 143, Dharapuram Main Road, Opp. Usha Theatre, Tiruppur 641604"],
 ["Sathya Agencies",["எலக்ட்ரானிக்ஸ்","Electronics"],"electronics TV fridge",0,0,0,"7708068985","No.343, Kamaraj Road, Palladam Main Road, Tiruppur 641604"],
 ["Anantha Departmental Stores",["டிபார்ட்மெண்ட் ஸ்டோர்","Department Store"],"department store",0,0,0,"8524977777","No.2/653-B, SR Nagar, Mangalam Road, Opp. Kumaran College, Tiruppur 641687"],
 ["Croma",["எலக்ட்ரானிக்ஸ்","Electronics"],"electronics TV fridge",0,0,0,"9035654636","No.617, Avinashi Road, Gandhinagar, Velampalayam, Tiruppur 641603"],
 ["TCM - The Chennai Mobiles",["மொபைல்","Mobiles"],"mobile phone",0,0,0,"9944011911","No.49, Tiruppur 641604"],
 ["NAB Garments",["ஆடை","Clothing"],"garments dress துணி",0,0,0,"7449274432","55, Mullai Nagar, Karumarapalayam, Tiruppur 641607",0,"9943094943"],
 ["Supreme Mobiles",["மொபைல்","Mobiles"],"phone recharge",0,0,0,"","Harvey Road, Tiruppur"]
];

const ICONS={"Clothing":"👕","Supermarket":"🛒","Fruits & Veg":"🥬","Medical":"💊","Grocery":"🍚","Mobiles":"📱","Electronics":"📺","Department Store":"🏬"};
let sortAZ=false,recentOnly=false;
function readRecent(){try{const r=JSON.parse(localStorage.getItem("recent")||"[]");return Array.isArray(r)?r:[]}catch(_){return []}}
function addRecent(name){try{localStorage.setItem("recent",JSON.stringify([name,...readRecent().filter(n=>n!==name)].slice(0,5)))}catch(_){}}
const APP_URL = "https://kavit772kathir-art.github.io/namma-ooru-kadai/";
const $ = id => document.getElementById(id);
const state = {lang:localStorage.getItem("lang")==="en"?"en":"ta",category:"",view:"all",query:"",favourites:readFavourites(),theme:localStorage.getItem("appTheme")||"dark"};
let toastTimer;
function readFavourites(){try{return JSON.parse(localStorage.getItem("fav")||"[]").filter(x=>typeof x==="string")}catch(_){return []}}
function saveFavourites(){try{localStorage.setItem("fav",JSON.stringify(state.favourites))}catch(_){}}
function tr(key){return TEXT[state.lang][key]||key}
function toast(message){$("toast").textContent=message;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").textContent="",2600)}
function safeText(value){return String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))}
function phoneForTel(number){return String(number||"").replace(/[^\d+]/g,"")}
function shopIsOpen(shop){
  const open=shop[3],close=shop[4];
  if(!open||!close)return null;
  const hour=new Date().getHours();
  return open<close ? hour>=open&&hour<close : hour>=open||hour<close;
}
function shopAddress(shop){return shop[7]||""}
function shopPhone(shop){return shop[6]||""}
function addShopMessage(){
  return state.lang==="ta"
   ?"என் கடையை நம்ம ஊர் கடையில் சேர்க்கவும்.\nகடை பெயர்:\nவகை:\nதொலைபேசி:\nமுகவரி:\nதிறக்கும் நேரம்:\nOffer:"
   :"Please add my shop to Namma Ooru Kadai.\nShop name:\nCategory:\nPhone:\nAddress:\nOpening hours:\nOffer:";
}
function renderStaticText(){
  $("brandTitle").textContent=tr("brand");
  $("brandTag").textContent=tr("tag");
  $("search").placeholder=tr("search");
  $("search").setAttribute("aria-label",tr("search"));
  $("browseTitle").textContent=tr("browse");
  $("addTitle").textContent=tr("addTitle");
  $("addDesc").textContent=tr("addDesc");
  $("addShop").textContent=tr("addShop");
  $("addShop").href="https://wa.me/?text="+encodeURIComponent(addShopMessage());
  $("dataNote").textContent=tr("note");
  $("menuTitle").textContent=tr("menu");
  $("languageBtn").textContent=tr("language");
  $("themeBtn").textContent=state.theme==="dark"?tr("light"):tr("dark");
  $("shareAppBtn").textContent=tr("shareApp");
  $("navHome").textContent=tr("home");
  $("navOffers").textContent=tr("offers");
  $("navFavourites").textContent=tr("favourites");
  $("navAllText").textContent=tr("allShops");
}
function renderCategories(){
  const categories=[...new Set(SHOPS.map(s=>s[1][state.lang==="ta"?0:1]))];
  const items=[["",tr("all")],["*",tr("offers")],...categories.map(c=>[c,c])];
  $("categories").innerHTML=items.map(([value,label])=>`<button class="chip" data-category="${safeText(value)}" aria-pressed="${state.category===value}">${ICONS[(SHOPS.find(s=>s[1][state.lang==="ta"?0:1]===value)||[0,[]])[1][1]]||""} ${safeText(label)}</button>`).join("");
}
function renderFilters(){
  $("filters").innerHTML="";
  const isFav=state.view==="favourites";
  const isOffers=state.view==="offers";
  if(isFav||isOffers){
    const b=document.createElement("button");
    b.className="filter-btn";b.textContent=isFav? "☆ "+tr("favourites"):"％ "+tr("offers");
    b.setAttribute("aria-pressed","true");
    b.addEventListener("click",()=>{state.view="all";updateView()});
    $("filters").appendChild(b);
  }
  addToggle("🔤 A–Z",sortAZ,()=>{sortAZ=!sortAZ});
  addToggle(state.lang==="ta"?"🕘 சமீபத்தில் பார்த்தவை":"🕘 Recently viewed",recentOnly,()=>{recentOnly=!recentOnly});
}
function addToggle(text,on,fn){
  const b=document.createElement("button");b.className="filter-btn";b.textContent=text;
  b.setAttribute("aria-pressed",String(on));b.addEventListener("click",()=>{fn();renderFilters();renderList()});
  $("filters").appendChild(b);
}
function filteredShops(){
  let list=matchingShops();
  if(recentOnly){const r=readRecent();list=list.filter(s=>r.includes(s[0])).sort((a,b)=>r.indexOf(a[0])-r.indexOf(b[0]))}
  if(sortAZ)list=[...list].sort((a,b)=>a[0].localeCompare(b[0]));
  return list;
}
function matchingShops(){
  const q=state.query.trim().toLocaleLowerCase();
  return SHOPS.filter(shop=>{
    const category=shop[1][state.lang==="ta"?0:1];
    const text=[shop[0],...shop[1],shop[2],shop[7],shop[6],shop[9]||""].join(" ").toLocaleLowerCase();
    const categoryMatch=!state.category||state.category==="*" ? true : category===state.category;
    const offerMatch=state.category!=="*"||Boolean(shop[5]);
    const viewMatch=state.view==="favourites"?state.favourites.includes(shop[0]):state.view==="offers"?Boolean(shop[5]):true;
    return categoryMatch&&offerMatch&&viewMatch&&(!q||text.includes(q));
  });
}
function renderCard(shop){
  const name=safeText(shop[0]),category=safeText(shop[1][state.lang==="ta"?0:1]);
  const address=shopAddress(shop),phone=shopPhone(shop),extraPhone=shop[9]||"";
  const isFav=state.favourites.includes(shop[0]),open=shopIsOpen(shop);
  const status=open===null?tr("hoursUnknown"):open?tr("open"):tr("closed");
  const statusClass=open===null?"unknown":open?"open":"closed";
  const offer=shop[5]?safeText(shop[5][state.lang==="ta"?0:1]):"";
  const mapUrl=address?"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(shop[0]+", "+address):"";
  const wa=shop[8]&&phone?"https://wa.me/91"+phone.replace(/\D/g,""):"";
  const shareText=shop[0]+(address?"\n"+address:"")+(phone?"\n"+phone:"")+"\n"+APP_URL;
  return `<article class="shop-card">
    <div class="card-head">
      <div><h3>${name}</h3><span class="category-label">${category}</span></div>
      <button class="fav-btn" data-fav="${name}" aria-pressed="${isFav}" aria-label="${isFav?tr("removeFavourite"):tr("addFavourite")}">${isFav?"★ "+tr("favourite"):"☆ "+tr("favourite")}</button>
    </div>
    <div class="status ${statusClass}">${open===null?"◷":"●"} ${status}${shop[3]&&shop[4]?" · "+shop[3]+":00 – "+shop[4]+":00":""}</div>
    ${address?`<p class="shop-meta">⌖ ${safeText(address)}</p>`:""}
    ${phone?`<p class="shop-meta">☎ ${safeText(phone)}</p>`:""}
    ${extraPhone?`<p class="shop-meta">☎ ${safeText(extraPhone)}</p>`:""}
    ${offer?`<div class="offer">✦ ${offer}</div>`:""}
    <div class="actions">
      ${phone?`<a class="action primary" href="tel:${safeText(phoneForTel(phone))}">☎ ${tr("call")}</a>`:""}
      ${phone?`<button class="action" data-copy="${safeText(phone)}">▣ ${tr("copy")}</button>`:""}
      ${wa?`<a class="action" href="${wa}" target="_blank" rel="noopener">◉ ${tr("whatsapp")}</a>`:""}
      ${mapUrl?`<a class="action" href="${mapUrl}" target="_blank" rel="noopener">⌖ ${tr("directions")}</a>`:""}
      <button class="action wide" data-share="${safeText(shareText)}">↗ ${tr("share")}</button>
      <a class="action wide" href="mailto:nammaoorukadai.app@gmail.com?subject=${encodeURIComponent("Wrong shop information: "+shop[0])}">⚑ ${tr("report")}</a>
    </div>
  </article>`;
}
function renderList(){
  const shops=filteredShops();
  $("shopCount").textContent=shops.length+" "+tr("count");
  if(!shops.length){
    $("list").innerHTML=`<div class="empty"><strong>${tr("noResults")}</strong>${tr("noResultsHint")}</div>`;
  }else $("list").innerHTML=shops.map(renderCard).join("");
  $("clearSearch").hidden=!state.query;
}
function updateView(){
  renderStaticText();renderCategories();renderFilters();renderList();
  document.querySelectorAll(".nav-item").forEach(b=>b.setAttribute("aria-pressed",String(
    b.id==="navAll" ? false : b.dataset.view===state.view
  )));
}
async function copyText(value){
  try{await navigator.clipboard.writeText(value);toast(tr("copied"))}
  catch(_){
    const el=document.createElement("textarea");el.value=value;el.style.position="fixed";el.style.opacity="0";document.body.appendChild(el);el.select();
    try{document.execCommand("copy");toast(tr("copied"))}catch(e){toast(value)}el.remove();
  }
}
async function shareText(value){
  try{
    if(navigator.share)await navigator.share({title:"Namma Ooru Kadai",text:value});
    else{await copyText(value);toast(tr("copied"))}
  }catch(e){if(e.name!=="AbortError")toast(value)}
}
function openMenu(show){
  $("drawer").classList.toggle("show",show);$("backdrop").classList.toggle("show",show);
  $("drawer").setAttribute("aria-hidden",String(!show));$("menuOpen").setAttribute("aria-expanded",String(show));
}
function applyTheme(theme){
  state.theme=theme==="light"?"light":"dark";
  document.documentElement.dataset.theme=state.theme;
  try{localStorage.setItem("appTheme",state.theme)}catch(_){}
  $("themeBtn").textContent=state.theme==="dark"?tr("light"):tr("dark");
  const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=state.theme==="dark"?"#0b1713":"#f4f3ed";
}
function setLanguage(lang){
  state.lang=lang==="en"?"en":"ta";
  try{localStorage.setItem("lang",state.lang)}catch(_){}
  state.category="";updateView();
}
function bindEvents(){
  $("search").addEventListener("input",e=>{state.query=e.target.value;renderList()});
  $("clearSearch").addEventListener("click",()=>{$("search").value="";state.query="";renderList();$("search").focus()});
  $("categories").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;state.category=b.dataset.category;renderCategories();renderList()});
  $("list").addEventListener("click",e=>{
    const used=e.target.closest(".action"),card=e.target.closest(".shop-card");
    if(used&&card)addRecent(card.querySelector("h3").textContent);
    const fav=e.target.closest("[data-fav]");
    if(fav){
      const name=fav.dataset.fav,index=state.favourites.indexOf(name);
      if(index>=0){state.favourites.splice(index,1);toast(tr("removed"))}
      else{state.favourites.push(name);toast(tr("added"))}
      saveFavourites();renderList();return;
    }
    const copy=e.target.closest("[data-copy]");if(copy){copyText(copy.dataset.copy);return}
    const share=e.target.closest("[data-share]");if(share)shareText(share.dataset.share);
  });
  document.querySelectorAll(".nav-item").forEach(b=>b.addEventListener("click",()=>{
    state.view=b.dataset.view;state.category="";updateView();$("list").scrollIntoView({behavior:"smooth",block:"start"});
  }));
  $("menuOpen").addEventListener("click",()=>openMenu(true));
  $("menuClose").addEventListener("click",()=>openMenu(false));
  $("backdrop").addEventListener("click",()=>openMenu(false));
  $("languageBtn").addEventListener("click",()=>{setLanguage(state.lang==="ta"?"en":"ta");openMenu(false)});
  $("themeBtn").addEventListener("click",()=>applyTheme(state.theme==="dark"?"light":"dark"));
  $("shareAppBtn").addEventListener("click",()=>shareText(tr("shareText")+APP_URL));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")openMenu(false)});
}
function init(){
  $("year").textContent=new Date().getFullYear();
  applyTheme(state.theme);bindEvents();updateView();
}
init();
