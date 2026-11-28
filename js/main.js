var $=function(s){return document.querySelector(s)};
function show(id){document.querySelectorAll('.screen').forEach(function(s){s.classList.toggle('on',s.id===id)})}
function fill(el,p,i){if(p.src)el.style.backgroundImage='url('+p.src+')';else{el.textContent=p.e;el.style.background='hsl('+(i*67%360)+',70%,85%)'}}
function modal(p,i,t,c){var m=$('#mi');m.style.backgroundImage='';m.textContent='';if(p){m.style.display='grid';fill(m,p,i)}else m.style.display='none';$('#mt').textContent=t;$('#mb').innerHTML=c;$('#m1').classList.add('on')}
$('#mx').onclick=function(){$('#m1').classList.remove('on')};
$('#ttl').textContent=CONFIG.title;$('#sub').textContent=CONFIG.sub;$('#lt').textContent=CONFIG.letterTitle;$('#lb').innerHTML=CONFIG.letter;

// ---- draggable, drifting photos in the pond
var bubs=[],pw=$('#pw'),spots=[[26,24],[68,20],[44,46],[20,64],[74,60]];
CONFIG.pondPhotos.forEach(function(p,i){var el=document.createElement('button');el.className='bub';fill(el,p,i);el.setAttribute('aria-label',p.t);el.style.animationDelay=(i*.7)+'s';
  var b={el:el,x:0,y:0,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5,drag:false,moved:0,i:i,p:p,fx:spots[i%5][0]/100,fy:spots[i%5][1]/100};
  el.onpointerdown=function(e){b.drag=true;b.moved=0;b.sx=e.clientX;b.sy=e.clientY;b.ox=b.x;b.oy=b.y;el.setPointerCapture(e.pointerId)};
  el.onpointermove=function(e){if(!b.drag)return;var dx=e.clientX-b.sx,dy=e.clientY-b.sy;b.moved=Math.max(b.moved,Math.abs(dx)+Math.abs(dy));b.x=b.ox+dx;b.y=b.oy+dy;clamp(b)};
  el.onpointerup=function(){if(!b.drag)return;b.drag=false;if(b.moved<8)modal(p,i,p.t,p.c);else{b.vx=(Math.random()-.5)*.5;b.vy=(Math.random()-.5)*.5}};
  pw.appendChild(el);bubs.push(b)});
function clamp(b){var w=pw.clientWidth,h=pw.clientHeight;b.x=Math.max(45,Math.min(w-45,b.x));b.y=Math.max(55,Math.min(h-55,b.y))}
var placed=false;
function drift(){if($('#app').classList.contains('on')){var w=pw.clientWidth,h=pw.clientHeight;
  if(!placed&&w){bubs.forEach(function(b){b.x=b.fx*w;b.y=b.fy*h});placed=true}
  bubs.forEach(function(b){if(!b.drag){b.x+=b.vx;b.y+=b.vy;if(b.x<45||b.x>w-45)b.vx*=-1;if(b.y<55||b.y>h-55)b.vy*=-1;clamp(b)}b.el.style.left=b.x+'px';b.el.style.top=b.y+'px'})}
  requestAnimationFrame(drift)}drift();

// ---- envelope
$('#env').onclick=function(){this.classList.toggle('open');$('#letterbox').classList.toggle('on')};

// ---- swipe photo stack
var order=CONFIG.photos.map(function(_,i){return i});
function render(){var st=$('#stack');st.innerHTML='';
  order.slice(0,4).reverse().forEach(function(idx,k,arr){var p=CONFIG.photos[idx],depth=arr.length-1-k;
    var c=document.createElement('div');c.className='pc';c.style.transform='translateY('+depth*6+'px) rotate('+((idx%2?1:-1)*depth*2.5)+'deg)';
    c.innerHTML='<div class="im"></div><b></b>';fill(c.firstChild,p,idx);c.lastChild.textContent=p.t;if(!depth)drag(c);st.appendChild(c)})}
function drag(c){var sx=0,dx=0,on=false;
  c.onpointerdown=function(e){on=true;sx=e.clientX;c.style.transition='none';c.setPointerCapture(e.pointerId)};
  c.onpointermove=function(e){if(!on)return;dx=e.clientX-sx;c.style.transform='translateX('+dx+'px) rotate('+dx/18+'deg)'};
  c.onpointerup=function(){if(!on)return;on=false;c.style.transition='transform .35s';
    if(Math.abs(dx)>70){c.style.transform='translateX('+(dx>0?400:-400)+'px) rotate('+(dx>0?30:-30)+'deg)';setTimeout(function(){order.push(order.shift());render()},300)}else c.style.transform='none';dx=0}}
render();

// ---- bouquet
var cols=['#d7263d','#f46036','#ff9f1c','#e8468c','#c1121f'],f='';
[[100,55,30],[62,82,24],[138,82,24],[80,112,22],[122,112,22],[100,92,20]].forEach(function(p,i){
  f+='<line x1="'+p[0]+'" y1="'+p[1]+'" x2="100" y2="150" stroke="#3b7a4b" stroke-width="3"/>';
  for(var k=0;k<8;k++)f+='<ellipse cx="'+p[0]+'" cy="'+(p[1]-p[2]*.55)+'" rx="'+p[2]*.28+'" ry="'+p[2]*.55+'" fill="'+cols[(i+k)%5]+'" opacity=".9" transform="rotate('+k*45+' '+p[0]+' '+p[1]+')"/>';
  f+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+p[2]*.2+'" fill="#ffd166"/>'});
$('#flw').innerHTML=f;
$('#tuck').onclick=function(){modal(null,0,CONFIG.bouquetTitle,CONFIG.bouquet)};

// ---- songs
var activeAudio=null,activePlay=null;
CONFIG.songs.forEach(function(s){var d=document.createElement('div');d.className='song';d.style.background=s.c;
  var art=document.createElement('div');art.className='art';art.setAttribute('aria-hidden','true');
  if(s.art)art.style.backgroundImage='url("'+s.art+'")';else art.textContent='♪';
  var info=document.createElement('div');info.className='song-info';
  var title=document.createElement('b');title.textContent=s.t;
  var artist=document.createElement('span');artist.textContent=s.a;
  var status=document.createElement('span');status.className='song-status';status.setAttribute('role','status');
  info.appendChild(title);info.appendChild(artist);
  info.appendChild(status);
  var play=document.createElement('button');play.textContent=s.audio?'▶':'♪';
  var audio=s.audio?new Audio(s.audio):null;
  function resetButton(){play.textContent='▶';play.setAttribute('aria-label','Play '+s.t)}
  function playbackError(){resetButton();status.textContent='Audio tidak bisa diputar. Periksa file: '+s.audio;if(activeAudio===audio){activeAudio=null;activePlay=null}}
  if(audio){
    audio.preload='none';play.setAttribute('aria-label','Play '+s.t);
    play.onclick=function(){
      status.textContent='';
      if(activeAudio&&activeAudio!==audio){activeAudio.pause();if(activePlay){activePlay.textContent='▶';activePlay.setAttribute('aria-label','Play')}}
      if(audio.paused){
        activeAudio=audio;activePlay=play;
        var request=audio.play();if(request&&request.catch)request.catch(playbackError);
      }else audio.pause();
    };
    audio.addEventListener('play',function(){play.textContent='❚❚';play.setAttribute('aria-label','Pause '+s.t)});
    audio.addEventListener('pause',function(){if(activeAudio===audio){resetButton();activeAudio=null;activePlay=null}});
    audio.addEventListener('ended',function(){resetButton();if(activeAudio===audio){activeAudio=null;activePlay=null}});
    audio.addEventListener('error',playbackError);
  }else{
    play.disabled=true;play.setAttribute('aria-label','Add an audio file for '+s.t);play.title='Tambahkan properti audio di js/config.js';
  }
  d.appendChild(art);d.appendChild(info);d.appendChild(play);
  $('#songs').appendChild(d)});
if(CONFIG.songs.some(function(s){return !s.audio})){var hint=document.createElement('p');hint.className='song-hint';hint.textContent='Untuk memutar lagu, tambahkan file audio dan path-nya di js/config.js.';$('#songs').appendChild(hint)}

// ---- illustrated map (drawn in SVG, no tiles needed)
(function(){var m=$('#map'),r='';
  var pts=CONFIG.pins.map(function(p){return[p.x*3,p.y*2.7]});
  var route='M'+pts.map(function(q){return q[0]+' '+q[1]}).join(' L');
  m.innerHTML='<svg viewBox="0 0 300 270" preserveAspectRatio="none"><defs><pattern id="g" width="30" height="27" patternUnits="userSpaceOnUse"><path d="M30 0H0V27" fill="none" stroke="#fff" stroke-opacity=".35"/></pattern></defs>'
  +'<rect width="300" height="270" fill="#bfe3ef"/><rect width="300" height="270" fill="url(#g)"/>'
  +'<path d="M-5 30 C40 10 90 45 130 35 C180 25 215 70 208 112 C200 155 160 165 150 205 C140 245 90 272 -5 268Z" fill="#e9e5c8" stroke="#c4bb90" stroke-width="3"/>'
  +'<path d="M215 170 C245 150 290 165 296 196 C302 226 262 248 236 238 C208 226 198 190 215 170Z" fill="#e9e5c8" stroke="#c4bb90" stroke-width="3"/>'
  +'<path d="M20 100 C60 120 70 170 40 230" fill="none" stroke="#a9d5a0" stroke-width="10" stroke-linecap="round" opacity=".6"/>'
  +'<path d="'+route+'" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity=".95"/>'
  +'<path d="'+route+'" fill="none" stroke="#e8468c" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round" stroke-linejoin="round"/>'
  +'<text x="224" y="58" font-size="13" font-style="italic" font-weight="700" fill="#4f8398">open sea</text><text x="58" y="255" font-size="12" font-weight="700" fill="#77704f">mainland</text>'
  +'<text x="268" y="24" font-size="17" font-weight="700" fill="#2b1a24">N</text><path d="M270 29 L264 46 L270 42 L276 46Z" fill="#2b1a24"/></svg>';
  CONFIG.pins.forEach(function(p){var ph=CONFIG.mapPhotos[p.p],wrap=document.createElement('div');wrap.className='map-location';wrap.style.left=p.x+'%';wrap.style.top=p.y+'%';
    var d=document.createElement('button');d.className='pin';fill(d,ph,p.p);d.setAttribute('aria-label',p.place);d.onclick=function(){modal(ph,p.p,p.place,ph.c)};
    var label=document.createElement('span');label.className='place-name';label.textContent=p.place;
    wrap.appendChild(d);wrap.appendChild(label);m.appendChild(wrap)});
  var key=document.createElement('div');key.className='map-key';key.innerHTML='<span><i></i> Memory route</span><span><b></b> Location</span>';m.parentElement.appendChild(key)})();

// ---- cover: fishbowl with fish that leap out
(function(){
var c=$('#tank'),x=c.getContext('2d'),W,H,dpr=Math.min(devicePixelRatio||1,2),B,fs=[],ps=[],jp=null,run=true,last=performance.now(),bub=[];
function rs(){W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);var R=Math.min(W*.44,H*.28);B={cx:W/2,cy:H*.5,R:R,wl:H*.5-R*.5}}
rs();addEventListener('resize',rs);
var fc=['#ff7a1a','#ffd23f','#ff4d6d','#4cc9f0','#f8f9fa','#ff9ecb','#9b5de5','#ffb347','#7bdff2'];
for(var i=0;i<9;i++)fs.push({x:B.cx+(Math.random()-.5)*B.R,y:B.wl+35+Math.random()*(B.R*.8),sp:.02+Math.random()*.035,s:8+Math.random()*7,c:fc[i],p:Math.random()*6,d:Math.random()<.5?1:-1,j:null});
for(i=0;i<12;i++)bub.push({x:Math.random(),y:Math.random(),r:2+Math.random()*3,v:.00004+Math.random()*.00005});
function fish(X,Y,s,col,d,t,p,rot){x.save();x.translate(X,Y);x.rotate(rot||0);x.scale(d,1);x.fillStyle=col;x.beginPath();x.ellipse(0,0,s*1.4,s*.7,0,0,6.3);x.fill();var w=Math.sin(t/120+p)*3;x.beginPath();x.moveTo(-s*1.2,0);x.lineTo(-s*2.2,-s*.7+w);x.lineTo(-s*2.2,s*.7+w);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(s*.7,-s*.15,s*.17,0,6.3);x.fill();x.fillStyle='#222';x.beginPath();x.arc(s*.75,-s*.15,s*.08,0,6.3);x.fill();x.restore()}
function splash(X,Y,n,pw){for(var i=0;i<n;i++){var a=-1.57+(Math.random()-.5)*2,v=(2+Math.random()*4)*(pw||1);ps.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*1.5,l:1,r:2+Math.random()*3})}}
function go(){if(jp)return;var n=performance.now(),hw=Math.sqrt(B.R*B.R-(B.wl-B.cy)*(B.wl-B.cy))*.6;jp={t0:n};
 fs.forEach(function(f,i){var x0=Math.max(B.cx-hw,Math.min(B.cx+hw,f.x));
  f.j={t0:n+i*110,x0:x0,dx:(Math.random()-.5)*B.R*1.1,Hh:B.wl*(.8+Math.random()*.4),dur:1900+Math.random()*700,ph:Math.random()*6,wob:8+Math.random()*16,spin:Math.random()<.4?(Math.random()<.5?1:-1):0,sp:false,end:false}})}
function pos(j,u){return[j.x0+j.dx*u+Math.sin(u*9+j.ph)*j.wob*Math.sin(u*Math.PI),B.wl-4*j.Hh*u*(1-u)]}
function frame(t){if(!run)return;var dt=Math.min(t-last,50);last=t;x.clearRect(0,0,W,H);
var cx=B.cx,cy=B.cy,R=B.R,wl=B.wl;
x.fillStyle='rgba(65,157,171,.2)';x.beginPath();x.arc(cx,cy,R,0,6.3);x.fill();
x.save();x.beginPath();x.arc(cx,cy,R-3,0,6.3);x.clip();
var g=x.createLinearGradient(0,wl,0,cy+R);g.addColorStop(0,'#8fdcea');g.addColorStop(1,'#2b8aa8');x.fillStyle=g;x.fillRect(cx-R,wl,R*2,cy+R-wl);
var by=cy+R*.8;
x.strokeStyle='#2f9e5a';x.lineWidth=4;x.lineCap='round';var px=cx+R*.55;x.beginPath();x.moveTo(px,by);x.quadraticCurveTo(px+Math.sin(t/600)*10,by-R*.4,px+Math.sin(t/700)*12,wl+30);x.stroke();
x.fillStyle='#3cb371';for(var k=0;k<6;k++){x.beginPath();x.ellipse(px+Math.sin(t/650+k)*(4+k*1.5)*(k%2?1:-1),by-18-k*R*.11,11,4,k%2?.6:-.6,0,6.3);x.fill()}
var cxs=cx+R*.12;x.fillStyle='#d8c9b0';x.strokeStyle='#8a7a62';x.lineWidth=2;x.fillRect(cxs-24,by-46,48,46);x.strokeRect(cxs-24,by-46,48,46);
[-24,-8,8].forEach(function(o){x.fillRect(cxs+o,by-58,16,12);x.strokeRect(cxs+o,by-58,16,12)});
x.fillStyle='#6b5a44';x.beginPath();x.arc(cxs,by-14,9,Math.PI,0);x.lineTo(cxs+9,by);x.lineTo(cxs-9,by);x.fill();
for(k=0;k<18;k++){x.fillStyle='#f4efe6';x.strokeStyle='#9a8f80';x.lineWidth=1.5;x.beginPath();x.arc(cx-R*.85+k*(R*1.7/17),by+6+Math.abs(Math.sin(k*2.3))*9,8+(k%3)*1.5,0,6.3);x.fill();x.stroke()}
x.fillStyle='rgba(255,255,255,.65)';bub.forEach(function(b){b.y-=b.v*dt;if(b.y<0)b.y=1;x.beginPath();x.arc(cx-R*.5+b.x*R,wl+b.y*(by-wl),b.r,0,6.3);x.fill()});
fs.forEach(function(f){if(f.j&&t>=f.j.t0&&!f.j.end)return;var fy=f.y+Math.sin(t/800+f.p)*6,dy=fy-cy,hw=Math.sqrt(Math.max(R*R-dy*dy,0))-34;
 f.x+=f.sp*dt*f.d;if(f.x>cx+hw){f.x=cx+hw;f.d=-1}if(f.x<cx-hw){f.x=cx-hw;f.d=1}fish(f.x,fy,f.s,f.c,f.d,t,f.p)});
x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2;x.beginPath();for(var q=-R;q<=R;q+=6){var yy=wl+Math.sin(q/16+t/300)*2;q===-R?x.moveTo(cx+q,yy):x.lineTo(cx+q,yy)}x.stroke();
x.restore();
fs.forEach(function(f){var j=f.j;if(!j||t<j.t0||j.end)return;var u=(t-j.t0)/j.dur;if(!j.sp){j.sp=true;splash(j.x0,wl,16,1.2)}
 if(u>=1){j.end=true;var e=pos(j,1);f.x=Math.max(cx-R*.6,Math.min(cx+R*.6,e[0]));splash(e[0],wl,18,1.2);return}
 var a=pos(j,u),b=pos(j,Math.min(u+.01,1)),rot=Math.atan2(b[1]-a[1],b[0]-a[0])+j.spin*u*12.5;
 if(a[1]<wl&&Math.random()<.5)ps.push({x:a[0],y:a[1],vx:(Math.random()-.5)*1.5,vy:Math.random()*1.2,l:.8,r:1.5+Math.random()*2.5});
 fish(a[0],a[1],f.s*1.4,f.c,1,t,f.p,rot)});
x.strokeStyle='#78c5cc';x.lineWidth=9;x.beginPath();x.arc(cx,cy,R,0,6.3);x.stroke();
x.strokeStyle='#2b1a24';x.lineWidth=2;x.beginPath();x.arc(cx,cy,R+5,0,6.3);x.stroke();x.beginPath();x.arc(cx,cy,R-5,0,6.3);x.stroke();
x.fillStyle='#d8c9a0';x.strokeStyle='#2b1a24';x.lineWidth=2.5;x.beginPath();(x.roundRect||x.rect).call(x,cx-R*.5,cy-R-12,R,22,10);x.fill();x.stroke();
x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(cx-R*.55,cy-R*.35,6,R*.25,.4,0,6.3);x.fill();
x.fillStyle='#e8d3a0';x.strokeStyle='#2b1a24';x.beginPath();(x.roundRect||x.rect).call(x,cx-R*.4,cy+R+6,R*.8,12,6);x.fill();x.stroke();
ps=ps.filter(function(p){return p.l>0});ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.vy+=.2;p.l-=.02;x.fillStyle='rgba(190,235,255,'+Math.max(p.l,0)+')';x.beginPath();x.arc(p.x,p.y,p.r||3,0,6.3);x.fill()});
if(jp&&t-jp.t0>3500){run=false;show('app');startPond();return}
requestAnimationFrame(frame)}
requestAnimationFrame(frame);
c.onclick=go;$('#go').onclick=go;
})();

// ---- pond fish
function startPond(){var c=$('#pond'),x=c.getContext('2d'),W,H,fish=[],dpr=Math.min(devicePixelRatio||1,2);
  function rs(){W=c.clientWidth;H=c.clientHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)}rs();addEventListener('resize',rs);
  var fc=['#ff7a1a','#ffd23f','#ff4d6d','#4cc9f0','#f8f9fa'];
  for(var i=0;i<12;i++)fish.push({x:Math.random()*W,y:Math.random()*H,v:.4+Math.random()*.8,s:7+Math.random()*8,c:fc[i%5],p:Math.random()*6,d:Math.random()<.5?1:-1});
  var rd=matchMedia('(prefers-reduced-motion:reduce)').matches;
  (function loop(t){x.clearRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.06)';for(var k=0;k<5;k++){x.beginPath();x.arc(W*(.2+k*.2),H*.3+Math.sin(t/1500+k)*14,50+k*8,0,6.3);x.fill()}
    fish.forEach(function(f){if(!rd){f.x+=f.v*f.d;f.y+=Math.sin(t/700+f.p)*.4}if(f.x>W+30)f.x=-30;if(f.x<-30)f.x=W+30;
      x.save();x.translate(f.x,f.y);x.scale(f.d,1);x.fillStyle=f.c;x.beginPath();x.ellipse(0,0,f.s*1.4,f.s*.7,0,0,6.3);x.fill();
      x.beginPath();x.moveTo(-f.s*1.2,0);x.lineTo(-f.s*2.2,-f.s*.7+Math.sin(t/120+f.p)*3);x.lineTo(-f.s*2.2,f.s*.7+Math.sin(t/120+f.p)*3);x.fill();
      x.fillStyle='#fff';x.beginPath();x.arc(f.s*.7,-f.s*.15,f.s*.17,0,6.3);x.fill();x.restore()});
    requestAnimationFrame(loop)})(0)}
