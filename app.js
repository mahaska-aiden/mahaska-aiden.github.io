const $ = selector=>document.querySelector(selector);
const all = selector=>Array.from(document.querySelectorAll(selector));
const icon = id=>'<svg class="icon" aria-hidden="true"><use href="#'+id+'"/></svg>';
const logo = name=>'<i class="logo '+name+'" aria-hidden="true"><svg><use href="#'+name+'"/></svg></i>';
const platformNames=['Meta','Shopee','TikTok','Google'];
const chips = (name,showPlace=false,line={})=>'<span class="platforms">'+(line.platforms||platforms[name]).split(' · ').map(p=>'<span class="chip">'+logo(p.split(' ')[0].toLowerCase())+p+'</span>').join('')+(showPlace&&(line.area||places[name])?'<span class="region">'+icon('loc')+(line.area||places[name])+'</span>':'')+'</span>';
const root=document.documentElement,header=$('header'),menu=$('.menu'),theme=$('.theme');
function switchMode(dark){
  root.dataset.theme=dark?'dark':'light';
  theme.setAttribute('aria-pressed',dark);
  theme.innerHTML=icon(dark?'sun':'moon');
  try{localStorage.setItem('maw-theme',root.dataset.theme)}catch{}
}
theme.onclick=()=>switchMode(root.dataset.theme!=='dark');
switchMode(root.dataset.theme==='dark');
function toggleMenu(open){
  header.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label',open?'Tutup navigasi':'Buka navigasi');
  menu.innerHTML=icon(open?'cross':'menu');
}
menu.onclick=()=>toggleMenu(!header.classList.contains('open'));
document.addEventListener('click',e=>{if(header.classList.contains('open')&&!e.composedPath().includes(menu))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){toggleMenu(false);menu.focus()}});
const links=all('nav a'), sections=links.map(a=>$(a.hash));
function onScroll(){
  header.classList.toggle('stuck',scrollY>18);
  let index=0;
  sections.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.36)index=i});
  if(scrollY+innerHeight>=root.scrollHeight-3)index=links.length-1;
  links.forEach((a,i)=>i===index?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
addEventListener('scroll', onScroll,{passive:true});
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const scene=$('.scene');
scene.onpointermove=e=>{
  if(e.pointerType!=='mouse'||motion.matches)return;
  const r=scene.getBoundingClientRect();
  scene.style.setProperty('--dx',((e.clientX-r.left)/r.width-.5)*15+'px');
  scene.style.setProperty('--dy',((e.clientY-r.top)/r.height-.5)*15+'px');
};
scene.onpointerleave=()=>scene.removeAttribute('style');

const dialog=$('dialog'), detail=$('#detail');
function show(kicker,title,body){
  detail.innerHTML='<span class="kind">'+kicker+'</span><h2 id="title">'+title+'</h2>'+body;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $('.close').focus({preventScroll:true});
}
$('.close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
const email='mahaskaaidenwibisono16@gmail.com';
const contactForm=$('#contactTemplate').content.querySelector('form');
const options=Array.from(contactForm.querySelectorAll('[data-choice]'));
const fieldsInForm=contactForm.elements;
function choose(type){
  options.forEach(button=>button.setAttribute('aria-pressed',String(type===button.dataset.choice)));
}
function chosen(){return options.find(b=>b.getAttribute('aria-pressed')==='true')?.dataset.choice||''}
options.forEach(button=>button.onclick=()=>choose(chosen()===button.dataset.choice?'':button.dataset.choice));
all('.contact').forEach(button=>button.onclick=()=>{
  if(button.dataset.type)choose(button.dataset.type);
  show('Kontak','Hubungi saya','');
  detail.append(contactForm);
  dialog.scrollTop=0;
});
function contactText(name,brand,type,note){
  return [
    'Halo Mahaska, saya '+name+(brand?' dari '+brand:'')+'.',
    type?'Saya tertarik dengan kerja sama '+type+'.':'',
    '\n'+note
  ].filter(Boolean).join('\n');
}
function compose(channel){
  for (const input of [fieldsInForm.fullname, fieldsInForm.message]) {
    input.setCustomValidity(input.value.trim()?'':'Kolom ini wajib diisi.');
  }
  if(!contactForm.reportValidity())return;
  const text=contactText(fieldsInForm.fullname.value.trim(),fieldsInForm.brand.value.trim(),chosen(),fieldsInForm.message.value.trim());
  const encoded=encodeURIComponent(text);
  if(channel==='email'){
    window.location.href='mailto:'+email+'?subject='+encodeURIComponent('Kerja sama '+chosen())+'&body='+encoded;
  }else{
    window.open('https://wa.me/6281958209776?text='+encoded,'_blank','noopener,noreferrer');
  }
}
contactForm.oninput=e=>e.target.setCustomValidity('');
contactForm.onsubmit=e=>{e.preventDefault();compose('whatsapp')};
contactForm.querySelector('.mailOption').onclick=()=>compose('email');
const next='<span class="next" aria-hidden="true">›</span>';
const backButton=label=>'<button class="goBack"><span aria-hidden="true">‹</span>'+label+'</button>';
const entry=(name,title,sub)=>'<button class="entryLink">'+mark(name)+'<span class="itemText"><strong>'+title+'</strong><small>'+sub+'</small></span>'+next+'</button>';
function wireBack(back){
  if(!back)return;
  const button=detail.querySelector('.goBack');
  button.onclick=back;
  button.focus({preventScroll:true});
}
function returnPoint(reopen,b){
  const pos=dialog.scrollTop,idx=all('#detail .entryLink').indexOf(b);
  return ()=>{
    reopen();
    dialog.scrollTop=pos;
    all('#detail .entryLink')[idx]?.focus({preventScroll:true});
  };
}
function showProduct(job,item,back,origin){
  const [date,company,role,,,work,kind=0]=job;
  const [name,summary,target,line={}]=item;
  const owner=kind?company:name;
  show(categories[kind]+' · '+date,name,
    backButton(origin||company)+'<div class="itemHead">'+mark(owner)+'<p>'+summary+'</p></div>'+network(kind?company:company+'|'+name)+
    '<h3>Profil audiens</h3><p>'+target+'</p>'+
    '<h3>'+(kind?'Platform':'Platform di '+company)+'</h3>'+chips(company,true,line)+
    '<h3>'+(kind?'Pekerjaan saya untuk klien':'Peran saya di perusahaan')+'</h3><p>'+(line.work||work)+'</p>');
  wireBack(back);
}
function showJob(job,back,origin){
  const [date,name,role,product,target,work,kind=0]=job;
  const items=kind?clientLines[name].slice(1).map(([label,desc,audience,options])=>[label,desc,audience||target,options]):brands[name].map(b=>[b,...catalog[b].slice(1)]);
  show(categories[kind]+' · '+date,name,
    (back?backButton(origin):'')+
    '<p class="jobrole">'+role+'</p>'+chips(name,true)+network(name)+(name==='PT Quantum King Sulaiman'?quantumReport():'')+
    '<h3>'+(name==='Gayo Group'?'Lini usaha':kind?'Produk dan layanan':'Brand perusahaan')+' ('+items.length+')</h3>'+
    '<div class="choices">'+items.map(([label,desc,,line])=>entry(kind?name:label,label,line?.platforms||(kind?'Lihat detail dan target':desc))).join('')+'</div>'+
    '<h3>Fokus pekerjaan</h3><p>'+work+'</p>');
  all('#detail .entryLink').forEach((b,i)=>b.onclick=()=>showProduct(job,items[i],returnPoint(()=>showJob(job,back,origin),b)));
  wireBack(back);
}
// A brand can belong to two employers. Retain the appropriate job period for every detail view.
const uniqueNames=[...Object.keys(catalog),...Object.keys(clientLines)].sort((a,b)=>a.localeCompare(b,'id'));
function browse(query=''){
  show('18 brand · 14 klien freelance','Brand dan klien','<input class="brandSearch" type="search" placeholder="Cari nama, produk, atau PT" aria-label="Cari nama, produk, atau PT"><p class="found" aria-live="polite"></p><div class="choices directory"></div>');
  const input=$('.brandSearch');
  input.value=query;
  function search(){
    const simplify=x=>x.toLowerCase().replace(/[^a-z0-9]/g,'');
    const q=simplify(input.value).replace('properti','property');
    const rows=uniqueNames.map(name=>{
      const matches=jobs.filter(j=>j[1]===name||brands[j[1]]?.includes(name));
      const summary=catalog[name]?.[1]||clientLines[name].slice(1).map(row=>row[0]).join(', ');
      const keywords=catalog[name]?.[2]||clientLines[name].slice(1).map(row=>row[1]).join(' ');
      const owners=[...new Set(matches.map(j=>j[1]))];
      return {name,matches,summary,owners,keywords};
    }).filter(x=>simplify([x.name,x.summary,x.keywords,...x.owners].join(' ')).includes(q));
    $('.found').textContent=rows.length?rows.length+' brand dan klien':'Tidak ada hasil. Coba nama lain.';
    $('.directory').innerHTML=rows.map(({name,summary})=>entry(name,name,summary)).join('');
    all('.directory button').forEach((button,i)=>button.onclick=()=>{
      const {name,matches}=rows[i], restore=returnPoint(()=>browse(input.value),button);
      if(clientLines[name])return showJob(matches[0],restore,'Daftar brand');
      const open=(job,back)=>showProduct(job,[name,...catalog[name].slice(1)],back,matches.length===1?'Daftar brand':'Pilih periode');
      if(matches.length===1)return open(matches[0],restore);
      function periods(){
        show('Pilih periode',name,backButton('Daftar brand')+'<div class="choices">'+matches.map(j=>entry(name,j[1],j[0])).join('')+'</div>');
        all('#detail .entryLink').forEach((b,k)=>b.onclick=()=>open(matches[k],returnPoint(periods,b)));
        wireBack(restore);
      }
      periods();
    });
  }
  input.oninput=search;
  search();
}
$('.browse').onclick=()=>browse();
const timeline=$('#timeline'),filters=all('.filters button'),more=$('.more');
const previewSize=8;
let active=0,expanded=false;
const indicator=document.createElement('i');
indicator.className='indicator';
$('.filters').prepend(indicator);
function moveIndicator(){
  indicator.style.width=filters[active].offsetWidth+'px';
  indicator.style.transform='translateX('+filters[active].offsetLeft+'px)';
}
function render(){
  filters.forEach((b,i)=>b.setAttribute('aria-pressed',active===i));
  moveIndicator();
  const rows=jobs.filter(j=>active===0||active===(j[6]||0)+1);
  const preview=active===0&&!expanded;
  timeline.replaceChildren();
  rows.slice(0,preview?previewSize:rows.length).forEach((job,idx)=>{
    const [date,name,,,,,kind=0]=job;
    const locked=kind===2;
    const row=document.createElement(locked?'div':'button');
    row.className='step'+(!active&&kind?' branch':'')+(locked?' private':'');
    row.classList.toggle('freelance',kind===1);
    row.style.animationDelay=Math.min(idx*30,130)+'ms';
    row.innerHTML='<span class="when"><span class="kind">'+categories[kind]+'</span>'+date+'</span><span class="step-body">'+(locked?'':identity(name))+'<span class="jobText"><span class="step-title">'+name+'</span>'+
      (locked?'<span class="region">Identitas dan detail proyek dirahasiakan.</span>':chips(name))+'</span><span class="'+(locked?'seal':'round')+'">'+icon(locked?'lock':'plus')+'</span></span>';
    if(!locked){row.onclick=()=>showJob(job);row.setAttribute('aria-haspopup','dialog')}
    timeline.append(row);
  });
  more.hidden=active!==0;
  more.setAttribute('aria-expanded',expanded);
  more.innerHTML=preview?icon('layers')+'Lihat semua pengalaman ('+rows.length+')':'Tampilkan lebih sedikit';
}
filters.forEach((b,i)=>b.onclick=()=>{active=i;expanded=false;render()});
more.onclick=()=>{
  expanded=!expanded;render();
  if(!expanded)$('#karier').scrollIntoView();
  else timeline.children[previewSize].focus({preventScroll:true});
};
render();
document.fonts.ready.then(moveIndicator);
addEventListener('resize',()=>{moveIndicator();onScroll();if(innerWidth>940)toggleMenu(false)});
$('.picker').innerHTML=platformNames.map((name,i)=>'<button data-platform="'+i+'" aria-label="'+name+' Ads">'+logo(name.toLowerCase())+'<span>'+name+'<span class="suffix"> Ads</span></span></button>').join('');
function pick(idx){
  const [title,items]=skills[idx];
  $('.specs').innerHTML='<article><h3>'+title+'</h3><dl>'+items.map(([key,value,fullName,example])=>
    '<div'+(fullName?' class="explained"':'')+'><dt>'+key+(fullName?'<span lang="en">'+fullName+'</span>':'')+'</dt><dd>'+value+(example?'<span>'+example+'</span>':'')+'</dd></div>').join('')+'</dl></article>';
  all('.picker button').forEach((b,i)=>b.setAttribute('aria-pressed',idx===i));
}
all('[data-platform]').forEach(el=>el.onclick=()=>pick(+el.dataset.platform));
pick(0);
$('#work').innerHTML=workAreas.map(([title,txt],i)=>'<article><i class="mini">'+icon(['target','pen','chart','people'][i])+'</i><h3>'+title+'</h3><p>'+txt+'</p></article>').join('');
fields.forEach(([title,names])=>{
  const button=document.createElement('button');
  button.className='industry';button.innerHTML=title+icon('plus');
  button.onclick=()=>{
    const matched=jobs.filter(j=>names.includes(j[1]));
    show('Industri',title,'<div class="brandBtns">'+matched.map(j=>'<button>'+j[1]+(matched.filter(r=>r[1]===j[1]).length>1?' · '+j[0]:'')+'</button>').join('')+'</div>');
    all('.brandBtns button').forEach((b,i)=>b.onclick=()=>showJob(matched[i],()=>button.click(),title));
  };
  $('.fields').append(button);
});
onScroll();

// The originals are portrait scans of horizontal certificates.
function scan(a,large=false){
  return '<span class="sheet" style="--ratio:'+(a.height/a.width)+'"><img '+
    (large?'alt="Sertifikat '+a.title+' untuk Mahaska Aiden Wibisono, '+a.issuer+', '+a.year+'"':'loading="lazy" alt=""')+
    ' src="'+a.file+'" width="'+a.width+'" height="'+a.height+'"></span>';
}
const awardGrid=$('.awards');
awards.forEach((a,i)=>{
  const card=document.createElement('button');
  card.className='awardCard';
  card.setAttribute('aria-haspopup','dialog');
  card.innerHTML='<span class="document">'+scan(a)+'</span>'+
    '<span class="awardCopy"><span class="kind">'+icon('award')+a.year+'</span>'+
    '<strong>'+a.title+'</strong><span class="issuer">'+a.issuer+'</span></span>'+
    '<span class="awardOpen">Lihat sertifikat'+icon('plus')+'</span>';
  card.onclick=()=>openAward(i);
  awardGrid.append(card);
});
let currentAward=0;
function openAward(i,refocus){
  currentAward=(i+awards.length)%awards.length;
  const a=awards[currentAward];
  show(a.year+' · '+a.issuer,a.title,
    '<div class="awardView" tabindex="0" aria-label="Gambar sertifikat"><button class="zoomScan" aria-label="Perbesar sertifikat" aria-pressed="false">'+scan(a,true)+'</button></div>'+
    '<div class="awardTools"><button class="round prevAward" aria-label="Sertifikat sebelumnya"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6"/></svg></button>'+
    '<span class="awardCount" aria-live="polite">'+(currentAward+1)+' / '+awards.length+'</span>'+
    '<button class="round nextAward" aria-label="Sertifikat berikutnya"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg></button>'+
    '<button class="magnify">Perbesar</button></div>');
  const viewport=$('.awardView'), zoom=$('.zoomScan'), label=$('.magnify');
  label.onclick=zoom.onclick=()=>{
    const bigger=zoom.getAttribute('aria-pressed')!=='true';
    zoom.setAttribute('aria-pressed',bigger);
    label.textContent=bigger?'Perkecil':'Perbesar';
    zoom.setAttribute('aria-label',label.textContent+' sertifikat');
    viewport.scrollLeft=(viewport.scrollWidth-viewport.clientWidth)/2;
    viewport.scrollTop=(viewport.scrollHeight-viewport.clientHeight)/2;
  };
  $('.prevAward').onclick=()=>openAward(currentAward-1,'.prevAward');
  $('.nextAward').onclick=()=>openAward(currentAward+1,'.nextAward');
  if(refocus)$(refocus).focus({preventScroll:true});
}
dialog.addEventListener('keydown',e=>{
  if(!$('.awardView')||$('.zoomScan').getAttribute('aria-pressed')==='true')return;
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    const next=e.key==='ArrowRight';
    openAward(currentAward+(next?1:-1),next?'.nextAward':'.prevAward');
  }
});

const profiles={"PT Digi Herba Nusantara":[["Instagram","https://www.instagram.com/digiherba.team/"],["Website","https://digiherbanusantara.com/"]],"PT Quantum King Sulaiman":[["Instagram","https://www.instagram.com/lifeatqukis/"],["Website","https://qukis.co.id/"]],"PT Samudra Estetika Perkasa":[],"PT Digi Herba Nusantara|Generos Multivitamin":[["Instagram","https://www.instagram.com/generos_official/"],["TikTok","https://www.tiktok.com/@generos.store?lang=en"],["Website","https://generos.co.id/"],["Shopee","https://shopee.co.id/generosstore?categoryId=100632&entryPoint=ShopByPDP&itemId=21237245624"]],"PT Digi Herba Nusantara|Fluba Anaba":[["Instagram","https://www.instagram.com/fluba.id/"],["TikTok","https://www.tiktok.com/@flubaanaba.id?lang=en"],["Shopee","https://shopee.co.id/flubaanabaofficial"],["Linktree","https://linktr.ee/Fluba.id"]],"PT Digi Herba Nusantara|Cukakamu Kurma":[["Instagram","https://www.instagram.com/cukakamu_id/"],["Website","https://kurma.cukakamu.com/"],["Shopee","https://shopee.co.id/cukakamuofficialstore"]],"PT Digi Herba Nusantara|Arfa Baby Oil":[["Instagram","https://www.instagram.com/arfababyoil.id/"],["TikTok","https://www.tiktok.com/@arfababyoil.id?lang=en"],["Shopee","https://shopee.co.id/arfababyoilofficialstore"],["Linktree","https://linktr.ee/arfanaturalbabyoil.id"]],"PT Digi Herba Nusantara|Ginela":[["Instagram","https://www.instagram.com/ginela.id/"],["Website","https://ginela.id/"]],"PT Digi Herba Nusantara|Ukhtiy Collagen":[["Instagram","https://www.instagram.com/ukhtiy.official/"],["TikTok","https://www.tiktok.com/@ukhtiy_collagen_drink?lang=en"],["Shopee","https://shopee.co.id/shop/7201373"]],"PT Digi Herba Nusantara|Urra":[["Instagram","https://www.instagram.com/urra.official/"],["TikTok","https://www.tiktok.com/@urra.official?lang=en"],["Shopee","https://shopee.co.id/shop/968009221"]],"PT Digi Herba Nusantara|Bemomio":[["Instagram","https://www.instagram.com/bemomio.id/"],["TikTok","https://www.tiktok.com/@bemomio.ai?lang=en"],["Website","https://bemomio.id/"],["Shopee","https://shopee.co.id/bemomio.id"],["Linktree","https://linktr.ee/bemomio.id"]],"PT Digi Herba Nusantara|Montalinu":[["Instagram","https://www.instagram.com/montalinu.id/"]],"PT Digi Herba Nusantara|Daymilk":[["Instagram","https://www.instagram.com/daymilkofficial/"]],"PT Digi Herba Nusantara|Etawaku":[["TikTok","https://www.tiktok.com/@etawakuplatinum?lang=en"],["Website","https://ethos.co.id/produk/etawaku-platinum/"],["Shopee","https://shopee.co.id/shop/869532396"]],"PT Digi Herba Nusantara|Royalflakes":[["TikTok","https://www.tiktok.com/@royalflakes.id?lang=en"]],"PT Quantum King Sulaiman|Generos Multivitamin":[["Instagram","https://www.instagram.com/generos_official/"],["TikTok","https://www.tiktok.com/@generosmultivitamin?lang=en"],["TikTok 2","https://www.tiktok.com/@generos_id?lang=en"],["Website","https://generos.co.id/"],["Shopee","https://shopee.co.id/generosstore?categoryId=100632&entryPoint=ShopByPDP&itemId=21237245624"]],"PT Quantum King Sulaiman|Generos Milk":[["Instagram","https://www.instagram.com/generosmilk.official/"],["TikTok","https://www.tiktok.com/@generosmilk.store?lang=en"],["Shopee","https://shopee.co.id/shop/372347829"]],"PT Quantum King Sulaiman|Bemomio":[["Instagram","https://www.instagram.com/bemomio.id/"],["TikTok","https://www.tiktok.com/@bemomio.ai?lang=en"],["Website","https://bemomio.id/"],["Shopee","https://shopee.co.id/bemomio.id"],["Linktree","https://linktr.ee/bemomio.id"]],"PT Quantum King Sulaiman|Restfull":[["Linktree","https://linktr.ee/restfull_official"]],"PT Samudra Estetika Perkasa|Derma Express":[["Instagram","https://www.instagram.com/derma_express/"],["TikTok","https://www.tiktok.com/@dermaexpress?lang=en"],["Website","https://derma-express.com/home"],["Linktree","https://linktr.ee/dermaexpress"]],"PT Samudra Estetika Perkasa|Derma Express Slim":[["Instagram","https://www.instagram.com/dermaexpress_slim/"],["TikTok","https://www.tiktok.com/@dermaexpress_slim?lang=en"],["Website","https://derma-express.com/home"]],"PT Samudra Estetika Perkasa|Dexskin":[["Instagram","https://www.instagram.com/dexskin.indonesia/"],["TikTok","https://www.tiktok.com/@dexskin.indonesia?lang=en"],["Website","https://derma-express.com/home"],["Shopee","https://shopee.co.id/shop/243650388"],["Linktree","https://linktr.ee/dex_skin"]],"PT Samudra Estetika Perkasa|Dexbaby":[["Instagram","https://www.instagram.com/dexbaby.indonesia/"],["TikTok","https://www.tiktok.com/@dexbaby.indonesia?lang=en"],["Website","https://derma-express.com/home"],["Shopee","https://shopee.co.id/shop/1653715214"]],"Kalunar":[["Instagram","https://www.instagram.com/kalunar_/"],["TikTok","https://www.tiktok.com/@kalunarr?lang=en"],["Shopee","https://shopee.co.id/shop/922545388"]],"AKB Law Firm":[["Instagram","https://www.instagram.com/akb_lawfirm/"],["Website","https://lawfirmakb.com/"],["Linktree","https://linktr.ee/akblawfirm"]],"CV Solusi Surabaya":[["Instagram","https://www.instagram.com/cvsolusisurabaya/"],["Website","https://www.solusisurabaya.com/"]],"The Bridal Workshop":[["Instagram","https://www.instagram.com/thebridalworkshop/"],["TikTok","https://www.tiktok.com/@thebridal.workshop?lang=en"]],"Lupins Market":[["Instagram","https://www.instagram.com/lupinsmarket/"],["TikTok","https://www.tiktok.com/@lupinsmarket?lang=en"],["Shopee","https://shopee.co.id/shop/1624447100"]],"Property Xmarks Paradise":[["Instagram","https://www.instagram.com/xmarks.paradise/"],["TikTok","https://www.tiktok.com/@xmarks.paradise?lang=en"],["Website","https://xaviermarksbali.com/"]],"Gayo Group":[["Instagram Bata Hebel","https://www.instagram.com/batahebel.official/"],["Instagram Gayo Laundry","https://www.instagram.com/gayolaundry/"],["Website","https://gayolaundry.my.canva.site/"]],"Gemini Store Jakarta":[["Instagram","https://www.instagram.com/geministore.jakarta/"],["TikTok","https://www.tiktok.com/@geministore.jakarta?lang=en"],["Shopee","https://shopee.co.id/geministore"],["Linktree","https://linktr.ee/GeminiStoreJakarta"]],"Phonever":[["Instagram","https://www.instagram.com/iphonesecond.jakarta/"],["TikTok","https://www.tiktok.com/@phonever.id?lang=en"]],"MCE Watches":[["Instagram","https://www.instagram.com/mcewatches/"],["TikTok","https://www.tiktok.com/@mcewatches?lang=en"],["Website","https://mcewatches.id/"],["Shopee","https://shopee.co.id/shop/214959217"]],"Ruby Clinic (Ruby Medical Indonesia)":[["Instagram","https://www.instagram.com/rubyclinic_id/"],["Website","https://rubyclinic.kr/"]],"Tweltree":[["Instagram","https://www.instagram.com/tweltree/"],["TikTok","https://www.tiktok.com/@tweltree?lang=en"],["Website","https://tweltree.com/"],["Shopee","https://shopee.co.id/shop/250272430"]],"Property Henry":[["Instagram","https://www.instagram.com/henryinparadise/"]]};
function network(key){
 const links=profiles[key]||[];
 return links.length?'<div class="outbound">'+links.map(([label,url])=>'<a href="'+url.replaceAll('&','&amp;')+'" target="_blank" rel="noopener noreferrer">'+logo(label.split(' ')[0].toLowerCase())+label+' ↗</a>').join('')+'</div>':'';
}
profiles.mahaska=[['Instagram','https://www.instagram.com/mahaska.aiden/'],['Threads','https://www.threads.com/@mahaska.aiden'],['LinkedIn','https://www.linkedin.com/in/mahaska-aiden-wibisono-b901511ab/'],['Facebook','https://web.facebook.com/Mahaskaa/']];
const handles=['mahaska.aiden','@mahaska.aiden','Mahaska Aiden Wibisono','Mahaska Aiden Wibisono'];
$('.heroSocial').innerHTML=profiles.mahaska.map(([name,url],i)=>'<a href="'+url+'" aria-label="'+name+' '+handles[i]+'" target="_blank" rel="noopener noreferrer">'+logo(name.toLowerCase())+'<span>'+handles[i]+'</span></a>').join('');
$('#social').onclick=()=>show('Media sosial','Mahaska Aiden Wibisono',network('mahaska'));
$('#downloads').onclick=()=>show('Dokumen PDF · Desember 2026','Download CV dan Portofolio','<div class="getpdf"><a href="CV_Mahaska_Aiden_Wibisono_2026.pdf" download>Unduh CV <span>1 halaman ↓</span></a><a href="Portofolio_Mahaska_Aiden_Wibisono_2026.pdf" download>Unduh portofolio <span>12 halaman ↓</span></a></div>');
function quantumReport(){
 return `<section class="qcase"><strong>Generos &amp; Generos Milk</strong><small>Maret sampai Juni 2026</small>
<div class="qstats"><div>Estimasi omzet<b>Rp475,55 juta</b></div><div>Rasio total<b>0,91x</b></div></div>
<p>Untuk <b>meningkatkan omzet di Shopee</b>, kami mengintensifkan iklan di media sosial agar lebih banyak calon pembeli mengunjungi toko dan membeli produk Generos dan Generos Milk.</p>
<p>Rasio tertinggi tercapai pada April, dari 0,80x pada Maret menjadi <b>1,10x</b>. Estimasi omzet naik 26,8% saat anggaran turun 7,7%.</p>
<details><summary>Lihat data per bulan</summary>
<table class="monthly"><caption>Dalam juta rupiah. Anggaran sebelum PPN, omzet berupa estimasi.</caption><thead><tr><th>Bulan</th><th>Anggaran</th><th>Omzet</th><th>Rasio</th></tr></thead><tbody>
 <tr><td>Mar</td><td>256,79</td><td>205,88</td><td>0,80x</td></tr>
 <tr class="peak"><td>Apr</td><td>236,96</td><td>261,10</td><td>1,10x</td></tr>
 <tr><td>Mei</td><td>12,91</td><td>3,83</td><td>0,30x</td></tr>
 <tr><td>Jun</td><td>17,09</td><td>4,75</td><td>0,28x</td></tr></tbody>
 <tfoot><tr><th>Total</th><th>523,76</th><th>475,55</th><th>0,91x</th></tr></tfoot></table>
 </details></section>`;
}
function portfolioResults(){
 show('Kinerja iklan · 28 Desember 2026','Estimasi omzet portofolio',`
 <div class="ledger"><div>Full-time <b>Rp 67.229.187.323</b></div><div>Freelance <b>Rp 332.014.566</b></div><div>Estimasi total <b>Rp 67.561.201.889</b></div></div>
 <p>Rp29,66 miliar omzet tercatat dan Rp37,90 miliar proyeksi berdasarkan rata-rata bulanan.</p><details class="audit" open><summary>Full-time</summary>
 <h3>PT Samudra Estetika Perkasa</h3><p>Derma Express Group · Kinerja perusahaan 2026</p>
 <p>Belanja iklan <b>Rp5.992.105.644</b><br>Omzet <b>Rp54.650.019.323</b><br>ROAS <b>9,12x</b></p>
 <p>Kontribusi ke total portofolio · September sampai Desember 2026<br><b>Rp29.326.987.323</b> omzet · <b>10,11x</b> ROAS</p>
 <h3>PT Quantum King Sulaiman</h3><div class="qproj">Proyeksi omzet 16 bulan<b>Rp1.902.200.000</b><small>Maret 2025 sampai Juni 2026<br>Rata-rata Rp118.887.500 per bulan</small></div>${quantumReport()}
 <h3>PT Digi Herba Nusantara</h3><p>Proyeksi omzet tim <b>Rp36 miliar</b><br>Rp1 miliar per bulan × 36 bulan<br>Maret 2022 sampai Februari 2025<br>Dasar perhitungan Rp3 miliar dalam tiga bulan.</p></details>
 <details class="audit" open><summary>Freelance</summary>
 <p>Belanja iklan <b>Rp29.925.802</b><br>Omzet <b>Rp332.014.566</b><br>ROAS <b>11,09x</b></p>
 <p>Beberapa klien memilih untuk merahasiakan omzet mereka.</p></details>`);
}
const clinicList='Bali|Bandung|Batam|Bekasi|Bintaro|Bogor|Cikarang|Cipete|Citra 6|Depok|Lombok|Makassar|Medan|Muara Karang|Palembang|Pekanbaru|Samarinda|Semarang|Serpong|Surabaya|Tawakal|Utan Kayu'.split('|');
function teamBreakdown(){
 show('Pendampingan tim','21 advertiser dan 22 tim cabang',
 '<h3>PT Digi Herba Nusantara</h3><p>Saya membimbing 21 advertiser Meta Ads dalam menetapkan target harian, menguji materi iklan, dan mengevaluasi biaya akuisisi.</p>'+
 '<h3>Derma Express Clinic</h3><p>Saya mendampingi tim di 22 cabang untuk mengelola iklan dan membandingkan hasilnya dengan format laporan yang sama.</p>'+
 '<ol class="clinics">'+clinicList.map(n=>'<li>'+n+'</li>').join('')+'</ol>');
}
const nowID=new Date(Date.now()+7*3600000);
const elapsed=(nowID.getUTCFullYear()-2022)*12+nowID.getUTCMonth()-2;
const careerYears=Math.floor(elapsed/12);
function careerSpan(){
 const current=nowID.toLocaleDateString('id-ID',{month:'long',year:'numeric',timeZone:'UTC'});
 show('Maret 2022 sampai sekarang',careerYears+' tahun'+(elapsed%12?' '+elapsed%12+' bulan':''),
 '<p>Perjalanan saya di digital advertising hingga '+current+'. Pekerjaan yang berjalan bersamaan dihitung satu kali.</p>'+
 '<h3>Full-time</h3>'+jobs.filter(j=>!j[6]).map(j=>'<div class="period"><span class="kind">'+j[0]+'</span><strong>'+j[1]+'</strong><p>'+j[2]+'</p></div>').join('')+
 '<h3>Freelance dan proyek</h3><div class="period"><span class="kind">Juni 2026 hingga sekarang</span><strong>14 klien freelance</strong><p>Fashion, jasa hukum, properti, teknologi, klinik, dan industri lainnya.</p></div><div class="period"><span class="kind">2026</span><strong>Dua proyek dengan identitas klien dirahasiakan</strong></div>');
}
const metricActions=[portfolioResults,()=>browse(),teamBreakdown,careerSpan];
all('.numbers>button').forEach((el,i)=>{el.onclick=metricActions[i];if(i===3)el.querySelector('b').textContent=careerYears+'+'});
$('.results').onclick=portfolioResults;
