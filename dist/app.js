'use strict';
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const icons={
 heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z"/>',
 pin:'<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.6"/>',
 home:'<path d="m3 10 9-7 9 7v11H3Z"/><path d="M9 21v-7h6v7"/>',
 wallet:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18M17 14h1"/>',
 bed:'<path d="M3 18V7m18 11V9M3 15h18M3 11h18v4H3m3-4V8h5v3m2 0V8h5v3M3 18v2m18-2v2"/>',
 bath:'<path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5v-3ZM5 12V6a3 3 0 0 1 6 0v1M6 20l-1 2m13-2 1 2"/>',
 area:'<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M8 16 16 8m-5 0h5v5M8 11v5h5"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16m6-14v16"/>',
 locate:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
 down:'<path d="M12 4v15m-6-6 6 6 6-6"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>'
};
const ico=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(icons[n]||'')+'</svg>';
$$('[data-icon]').forEach(e=>e.innerHTML=ico(e.dataset.icon));
const properties=[
 {id:'chiado',title:'Elegant apartment in Chiado',area:'Chiado',type:'Apartment',mode:'buy',price:485000,beds:2,baths:2,size:108,x:56,y:69,img:'chiado.webp',desc:'A bright, carefully renovated apartment with generous living spaces, high ceilings and classic details. Tall windows frame the character of central Lisbon, with a contemporary kitchen and a quiet principal bedroom.',features:['Renovated interior','Natural light','Equipped kitchen','Elevator']},
 {id:'parque',title:'Contemporary riverside residence',area:'Parque das Nações',type:'Apartment',mode:'buy',price:695000,beds:3,baths:2,size:142,x:84,y:22,img:'parque.webp',desc:'A spacious modern home with wide windows, a light-filled living room and an open-plan kitchen. Designed for everyday comfort, with generous bedrooms and welcoming views towards the river.',features:['River views','Balcony','Parking','Elevator']},
 {id:'alfama',title:'Historic hideaway in Alfama',area:'Alfama',type:'Apartment',mode:'rent',price:1450,beds:1,baths:1,size:62,x:75,y:61,img:'alfama.webp',desc:'An intimate, thoughtfully updated apartment with exposed timber and warm natural materials. Its efficient layout brings character and comfort together in one of Lisbon’s oldest neighbourhoods.',features:['Furnished','Traditional details','Equipped kitchen','Air conditioning']},
 {id:'estrela',title:'A garden townhouse in Estrela',area:'Estrela',type:'Townhouse',mode:'buy',price:890000,beds:4,baths:3,size:205,x:33,y:60,img:'estrela.webp',desc:'A graceful family townhouse arranged around a private garden courtyard. The home pairs generous interior rooms with inviting outdoor space and a calm residential setting.',features:['Private garden','Terrace','Parking','Storage']},
 {id:'principe',title:'Refined city apartment',area:'Príncipe Real',type:'Apartment',mode:'buy',price:565000,beds:2,baths:2,size:118,x:45,y:48,img:'principe.webp',desc:'Subtle finishes and classical proportions create an understated city home. An airy living area, two bedrooms and a carefully designed kitchen make it an inviting place to unwind.',features:['Balcony','Built-in wardrobes','Elevator','Equipped kitchen']},
 {id:'avenidas',title:'Light-filled urban apartment',area:'Avenidas Novas',type:'Apartment',mode:'rent',price:1950,beds:2,baths:2,size:95,x:45,y:21,img:'avenidas.webp',desc:'A warm, sunlit apartment with a spacious reception room and contemporary finishes. A comfortable floor plan with adaptable rooms for work, relaxation and entertaining.',features:['Furnished','Elevator','Air conditioning','Equipped kitchen']},
 {id:'santos',title:'Santos loft with character',area:'Santos',type:'Loft',mode:'rent',price:1850,beds:1,baths:1,size:84,x:36,y:81,img:'santos.webp',desc:'An expressive loft where exposed beams and industrial glazing meet calm contemporary design. The open living and dining space is ideal for a flexible city lifestyle.',features:['Open plan','Furnished','High ceilings','Equipped kitchen']},
 {id:'campo',title:'Spacious family home',area:'Campo de Ourique',type:'Apartment',mode:'buy',price:525000,beds:3,baths:2,size:126,x:20,y:41,img:'campo.webp',desc:'A welcoming three-bedroom home with balanced proportions, wood floors and ample natural light. A comfortable base in a residential neighbourhood with a distinct local feel.',features:['Three bedrooms','Storage','Elevator','Natural light']}
];
const byId=id=>properties.find(p=>p.id===id);
const money=n=>new Intl.NumberFormat('en-IE',{style:'currency',currency:'EUR',maximumFractionDigits:0}).format(n);
const priceText=p=>money(p.price)+(p.mode==='rent'?'<small> / month</small>':'');
const pinPrice=p=>p.mode==='rent'?money(p.price)+'/mo':'€'+Math.round(p.price/1000)+'k';
let saved=new Set();try{saved=new Set(JSON.parse(localStorage.getItem('estatenova-saved')||'[]').filter(id=>byId(id)))}catch{}
const state={mode:'all',area:'',type:'',budget:0,beds:0,sort:'featured',savedOnly:false,layout:'map',active:null,scale:1,dx:0,dy:0};
let visible=properties.slice(),toastTimer;
function notify(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2100)}
function facts(p){return '<div class="facts"><span>'+ico('bed')+p.beds+' bed'+(p.beds!==1?'s':'')+'</span><span>'+ico('bath')+p.baths+' bath'+(p.baths!==1?'s':'')+'</span><span>'+ico('area')+p.size+' m²</span></div>'}
function renderCard(p){return '<article class="property-card'+(state.active===p.id?' selected':'')+'" id="card-'+p.id+'"><div class="property-photo"><button type="button" class="photo-link" data-detail="'+p.id+'" aria-label="View '+p.title+'"><img loading="lazy" src="assets/'+p.img+'" alt="'+p.title+'"></button><span class="listing-label">'+(p.mode==='buy'?'For sale':'For rent')+'</span><button type="button" class="heart-btn'+(saved.has(p.id)?' saved':'')+'" data-save="'+p.id+'" aria-label="'+(saved.has(p.id)?'Remove from saved properties: ':'Save property: ')+p.title+'" aria-pressed="'+saved.has(p.id)+'">'+ico('heart')+'</button></div><div class="property-content"><p class="price">'+priceText(p)+'</p><button class="property-name" type="button" data-detail="'+p.id+'">'+p.title+'</button><p class="location">'+ico('pin')+p.area+', Lisbon · '+p.type+'</p>'+facts(p)+'<div class="card-actions"><button type="button" data-detail="'+p.id+'">View property</button><button type="button" data-locate="'+p.id+'" aria-label="Show '+p.title+' on map">'+ico('pin')+' Map</button></div></div></article>'}
function updateSaved(){ $('#saved-count').textContent=saved.size;$('#saved-button').setAttribute('aria-pressed',String(state.savedOnly));}
function populateBudget(){const prev=Number($('#budget').value);let limits=state.mode==='rent'?[1000,1500,2000,2500,3000]:state.mode==='buy'?[300000,450000,550000,700000,900000,1200000]:[1500,2000,3000,350000,500000,700000,1000000];$('#budget').innerHTML='<option value="">Any budget</option>'+limits.map(v=>'<option value="'+v+'">Up to '+money(v)+(v<10000?' / month':'')+'</option>').join('');if(limits.includes(prev))$('#budget').value=String(prev);else state.budget=0}
function setMode(mode){state.mode=mode;$$('[data-mode]').forEach(b=>{const a=b.dataset.mode===mode;b.classList.toggle('active',a);b.setAttribute('aria-pressed',String(a))});populateBudget();applyFilters()}
function syncFilters(){state.area=$('#area').value;state.type=$('#type').value;state.beds=Number($('#beds').value);state.budget=Number($('#budget').value);state.sort=$('#sort').value;}
function applyFilters(){
 syncFilters();visible=properties.filter(p=>(state.mode==='all'||p.mode===state.mode)&&(!state.area||p.area===state.area)&&(!state.type||p.type===state.type)&&(!state.beds||p.beds>=state.beds)&&(!state.budget||(state.mode==='all'?(state.budget<10000?p.mode==='rent'&&p.price<=state.budget:p.mode==='buy'&&p.price<=state.budget):p.price<=state.budget))&&(!state.savedOnly||saved.has(p.id)));
 if(state.sort==='price-low')visible.sort((a,b)=>a.price-b.price);if(state.sort==='price-high')visible.sort((a,b)=>b.price-a.price);if(state.sort==='size')visible.sort((a,b)=>b.size-a.size);
 if(!visible.some(p=>p.id===state.active))state.active=null;
 $('#results-count').textContent=visible.length+' '+(visible.length===1?'property':'properties')+(state.savedOnly?' saved':' in Lisbon');
 $('#clear').hidden=!(state.mode!=='all'||state.area||state.type||state.beds||state.budget||state.savedOnly||state.sort!=='featured');
 $('#property-list').innerHTML=visible.length?visible.map(renderCard).join(''):'<div class="empty"><h3>No matching homes</h3><p>Try changing your filters'+(state.savedOnly?' or viewing all listings':'')+'.</p><button type="button" class="secondary" data-reset>Clear filters</button></div>';
 renderPins();updateSaved();
}
function resetFilters(){state.mode='all';state.savedOnly=false;state.active=null;['area','type','beds','budget'].forEach(id=>$('#'+id).value='');$('#sort').value='featured';setMode('all');resetMap()}
function toggleSaved(id){if(saved.has(id)){saved.delete(id);notify('Removed from saved properties')}else{saved.add(id);notify('Property saved')}try{localStorage.setItem('estatenova-saved',JSON.stringify([...saved]))}catch{}applyFilters();if($('#detail-dialog').open)renderDetails(id);}
function toggleSavedView(){state.savedOnly=!state.savedOnly;applyFilters();$('#properties').scrollIntoView({behavior:'smooth'})}
function setLayout(mode){state.layout=mode;$('#results-layout').classList.toggle('list-only',mode==='list');$('#map-panel').hidden=mode==='list';$('#list-view').classList.toggle('active',mode==='list');$('#map-view').classList.toggle('active',mode==='map');$('#list-view').setAttribute('aria-pressed',String(mode==='list'));$('#map-view').setAttribute('aria-pressed',String(mode==='map'))}
function renderPins(){ $('#map-pins').innerHTML=visible.map(p=>'<button type="button" class="map-pin'+(state.active===p.id?' active':'')+'" style="left:'+p.x+'%;top:'+p.y+'%" data-pin="'+p.id+'" aria-label="'+p.title+', '+pinPrice(p)+'" aria-pressed="'+(state.active===p.id)+'">'+pinPrice(p)+'</button>').join('');const p=byId(state.active);const popup=$('#map-popup');popup.hidden=!p;if(p)popup.innerHTML='<img src="assets/'+p.img+'" alt=""><div><strong>'+p.title+'</strong><small>'+p.area+' · '+p.beds+' beds · '+p.size+' m²</small><p class="price">'+priceText(p)+'</p><button type="button" class="text-btn" data-detail="'+p.id+'">View property</button></div><button class="close" aria-label="Close map preview" type="button" data-close-popup>'+ico('close')+'</button>';updateMapTransform()}
function selectPin(id,scroll=false){state.active=id;setLayout('map');$$('.property-card').forEach(el=>el.classList.toggle('selected',el.id==='card-'+id));renderPins();if(scroll&&window.innerWidth<851)$('#map-panel').scrollIntoView({behavior:'smooth',block:'start'});}
function closePopup(){state.active=null;$$('.property-card.selected').forEach(e=>e.classList.remove('selected'));renderPins()}
function updateMapTransform(){const win=$('#map-window'),maxX=win.clientWidth*(state.scale-1)/2,maxY=win.clientHeight*(state.scale-1)/2;win.style.touchAction=state.scale>1?'none':'pan-y';state.dx=Math.max(-maxX,Math.min(maxX,state.dx));state.dy=Math.max(-maxY,Math.min(maxY,state.dy));$('#map-world').style.transform='translate('+state.dx+'px,'+state.dy+'px) scale('+state.scale+')';$$('.map-pin').forEach(b=>b.style.transform='translate(-50%,-50%) scale('+(1/state.scale)+')');$('#zoom-in').disabled=state.scale>=2.2;$('#zoom-out').disabled=state.scale<=1;}
function zoom(delta){state.scale=Math.max(1,Math.min(2.2,Math.round((state.scale+delta)*10)/10));updateMapTransform()}
function resetMap(){state.scale=1;state.dx=0;state.dy=0;updateMapTransform()}
function drawMap(){
 const c=$('#map-canvas'),ctx=c.getContext('2d'),W=c.width,H=c.height;
 ctx.fillStyle='#eeeae0';ctx.fillRect(0,0,W,H);
 const coast=[[1000,-60],[900,90],[875,155],[900,225],[878,300],[850,385],[895,455],[870,535],[800,575],[780,650],[690,720],[650,790],[550,837],[430,855],[350,885],[180,920],[0,950],[1000,1000]];
 function polygon(points,color){ctx.fillStyle=color;ctx.beginPath();points.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.closePath();ctx.fill()}
 polygon([[0,25],[160,0],[280,120],[225,195],[90,200],[15,153]],'#dce8d3');
 polygon([[70,260],[170,236],[221,285],[190,343],[83,379],[23,327]],'#d9e7ce');
 polygon([[355,275],[416,255],[488,296],[461,360],[389,356]],'#d6e5cf');
 polygon([[120,480],[181,459],[243,512],[226,580],[133,603],[82,547]],'#d6e5ce');
 polygon([[260,539],[311,507],[359,562],[337,624],[277,628]],'#d7e5d0');
 polygon([[534,110],[603,85],[663,126],[630,203],[556,197]],'#dbe7d2');
 polygon([[715,228],[785,249],[823,302],[759,340],[702,295]],'#d4e4cb');
 // Layered street lines create an original schematic map, not turn-by-turn geography.
 let seed=217;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}
 function line(points,width,color){ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();points.forEach((v,i)=>i?ctx.lineTo(v[0],v[1]):ctx.moveTo(v[0],v[1]));ctx.stroke()}
 const minor=[];
 for(let i=0;i<34;i++){const pts=[];const x=15+i*29;for(let y=-20;y<=960;y+=90)pts.push([x+(rand()-.5)*35+35*Math.sin(y/150+i*.3),y]);minor.push(pts)}
 for(let i=0;i<29;i++){const pts=[];const y=15+i*32;for(let x=-20;x<=1050;x+=100)pts.push([x,y+(rand()-.5)*37+24*Math.sin(x/110+i*.5)]);minor.push(pts)}
 minor.forEach(p=>line(p,6,'#e1dfd4'));minor.forEach(p=>line(p,3.8,'#fffefa'));
 const major=[[[0,150],[185,165],[330,190],[480,241],[585,270],[748,165],[900,101]],[[100,0],[180,179],[205,304],[290,420],[430,470],[560,540],[720,600],[875,700]],[[0,455],[165,420],[325,400],[480,420],[605,480],[750,465],[900,410]],[[0,667],[165,626],[310,640],[420,690],[560,730],[680,715],[835,630]],[[350,0],[365,165],[435,275],[465,405],[510,590],[552,730],[520,900]],[[690,0],[655,190],[688,350],[650,470],[660,610],[690,710]],[[55,920],[220,812],[340,840],[490,825],[645,777],[760,675],[870,581],[890,455],[875,305]]];
 major.forEach(p=>line(p,14,'#dcd7c9'));major.forEach(p=>line(p,10,'#fffefa'));
 polygon(coast,'#c4dce0');line(coast.slice(0,16),3,'#b3c9c8');
 ctx.fillStyle='#96b5bc';ctx.font='italic 25px Georgia';ctx.save();ctx.translate(825,786);ctx.rotate(-.43);ctx.fillText('Rio Tejo',0,0);ctx.restore();
 const labels=[['CAMPO DE OURIQUE',190,339],['AVENIDAS NOVAS',440,145],['PRÍNCIPE REAL',430,395],['ESTRELA',315,517],['CHIADO',560,600],['ALFAMA',754,525],['SANTOS',340,706],['PARQUE DAS NAÇÕES',798,151]];
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 14px Arial';ctx.lineWidth=4;ctx.strokeStyle='#eeeae0';ctx.fillStyle='#78867b';for(const l of labels){ctx.strokeText(l[0],l[1],l[2]);ctx.fillText(l[0],l[1],l[2])}
 ctx.font='bold 22px Arial';ctx.fillStyle='#708278';ctx.strokeText('LISBON',550,338);ctx.fillText('LISBON',550,338);
 ctx.font='12px Arial';ctx.fillStyle='#8c9f87';ctx.fillText('Parque',140,304);ctx.fillText('Jardim',291,594);
 ctx.textAlign='left';ctx.fillStyle='#718277';ctx.font='bold 15px Arial';ctx.fillText('N',22,37);ctx.beginPath();ctx.moveTo(26,46);ctx.lineTo(17,72);ctx.lineTo(26,66);ctx.lineTo(35,72);ctx.closePath();ctx.fill();
}
function renderDetails(id){const p=byId(id);if(!p)return;$('#detail-body').innerHTML='<div class="dialog-head"><h2 id="detail-title">Property details</h2><button class="close" data-close="detail-dialog" aria-label="Close property details">'+ico('close')+'</button></div><img class="detail-img" src="assets/'+p.img+'" alt="'+p.title+'"><div class="detail-main"><p class="eyebrow">'+(p.mode==='buy'?'FOR SALE':'FOR RENT')+' · '+p.type.toUpperCase()+'</p><h3>'+p.title+'</h3><div class="location">'+ico('pin')+p.area+', Lisbon, Portugal</div><div class="price">'+priceText(p)+'</div>'+facts(p)+'<p>'+p.desc+'</p><div class="features">'+p.features.map(f=>'<span>'+f+'</span>').join('')+'</div><div class="detail-actions"><button type="button" class="primary" data-request="'+p.id+'">'+ico('calendar')+' Request a viewing</button><button type="button" class="secondary" data-save="'+p.id+'">'+ico('heart')+(saved.has(p.id)?'Saved · remove':'Save property')+'</button><button type="button" class="secondary" data-locate="'+p.id+'">'+ico('pin')+' Show on map</button></div></div>'}
function openDetails(id){renderDetails(id);if(!$('#detail-dialog').open)$('#detail-dialog').showModal()}
function isoDate(d){return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function openRequest(id){const p=byId(id);if(!p)return;const now=new Date(),tomorrow=new Date(now.getFullYear(),now.getMonth(),now.getDate()+1),maxDate=new Date(now.getFullYear(),now.getMonth(),now.getDate()+60);if($('#detail-dialog').open)$('#detail-dialog').close();
 $('#request-body').innerHTML='<div class="dialog-head"><h2 id="request-title">Request a viewing</h2><button class="close" type="button" data-close="request-dialog" aria-label="Close viewing request">'+ico('close')+'</button></div><div class="request-content"><div class="request-property"><img src="assets/'+p.img+'" alt=""><div><strong>'+p.title+'</strong><small>'+p.area+' · '+money(p.price)+(p.mode==='rent'?' / month':'')+'</small></div></div><form class="request-form" id="viewing-form" data-id="'+id+'"><label>Your name<input name="name" required minlength="2" maxlength="80" autocomplete="off" placeholder="Example name"></label><label>Email address<input name="email" required type="email" maxlength="100" autocomplete="off" placeholder="name@example.com"></label><div class="form-row"><label>Preferred date<input type="date" name="date" required min="'+isoDate(tomorrow)+'" max="'+isoDate(maxDate)+'" value="'+isoDate(tomorrow)+'"></label><label>Preferred time<select name="time" required><option>10:00</option><option>11:30</option><option>14:00</option><option>15:30</option><option>17:00</option></select></label></div><p class="form-note">Preview only. Use example contact details. This form does not send an enquiry, store personal data or book a real appointment.</p><button class="primary" type="submit">Preview viewing request</button></form></div>';$('#request-dialog').showModal()}
function confirmRequest(form){const p=byId(form.dataset.id),data=new FormData(form),date=String(data.get('date')),time=String(data.get('time'));if(!p||!form.reportValidity())return;const dateLabel=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'long',year:'numeric'}).format(new Date(date+'T12:00:00'));$('#request-body').innerHTML='<div class="dialog-head"><h2 id="request-title">Viewing request</h2><button type="button" class="close" data-close="request-dialog" aria-label="Close confirmation">'+ico('close')+'</button></div><div class="confirmation"><div class="confirmation-icon">✓</div><h3>Request prepared</h3><p>Your viewing request preview is ready.</p><dl><div><dt>Property</dt><dd>'+p.title+'</dd></div><div><dt>Date</dt><dd>'+dateLabel+'</dd></div><div><dt>Time</dt><dd>'+time+'</dd></div><div><dt>Reference</dt><dd>EN-'+Math.random().toString(36).slice(2,8).toUpperCase()+'</dd></div></dl><p>No appointment has been booked, and no contact details have been transmitted or stored.</p><button type="button" class="primary" style="margin-top:20px" data-close="request-dialog">Return to properties</button></div>'}
document.addEventListener('click',e=>{const b=e.target.closest('button,a');if(!b)return;const d=b.dataset;
 if(d.mode){setMode(d.mode);return}if(d.nav){state.savedOnly=false;setMode(d.nav);return}if(d.reset!==undefined){resetFilters();return}if(d.detail){openDetails(d.detail);return}if(d.save){toggleSaved(d.save);return}if(d.locate){if($('#detail-dialog').open)$('#detail-dialog').close();selectPin(d.locate,true);return}if(d.pin){selectPin(d.pin);return}if(d.closePopup!==undefined){closePopup();return}if(d.close){$('#'+d.close).close();return}if(d.request){openRequest(d.request);return}
});
$('#filter-form').addEventListener('submit',e=>{e.preventDefault();applyFilters();$('#properties').scrollIntoView({behavior:'smooth'})});
['area','type','budget','beds','sort'].forEach(id=>$('#'+id).addEventListener('change',applyFilters));
$('#clear').addEventListener('click',resetFilters);$('#saved-button').addEventListener('click',toggleSavedView);$('#footer-saved').addEventListener('click',toggleSavedView);
$('#list-view').addEventListener('click',()=>setLayout('list'));$('#map-view').addEventListener('click',()=>setLayout('map'));
$('#zoom-in').addEventListener('click',()=>zoom(.3));$('#zoom-out').addEventListener('click',()=>zoom(-.3));$('#reset-map').addEventListener('click',resetMap);
let drag=null;
$('#map-window').addEventListener('pointerdown',e=>{if(state.scale<=1||e.target.closest('button,.map-popup'))return;drag={x:e.clientX,y:e.clientY,dx:state.dx,dy:state.dy};e.currentTarget.setPointerCapture(e.pointerId);e.currentTarget.classList.add('dragging')});
$('#map-window').addEventListener('pointermove',e=>{if(!drag)return;state.dx=drag.dx+e.clientX-drag.x;state.dy=drag.dy+e.clientY-drag.y;updateMapTransform()});
function finishDrag(){drag=null;$('#map-window').classList.remove('dragging')}
$('#map-window').addEventListener('pointerup',finishDrag);$('#map-window').addEventListener('pointercancel',finishDrag);
window.addEventListener('resize',updateMapTransform);
document.addEventListener('submit',e=>{if(e.target.id==='viewing-form'){e.preventDefault();confirmRequest(e.target)}});
$$('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
drawMap();populateBudget();applyFilters();
