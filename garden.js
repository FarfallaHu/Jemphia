'use strict';
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),cl=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t,step=(x,a=0,b=1)=>{let t=cl((x-a)/(b-a));return t*t*(3-2*t)},TAU=2*Math.PI,{sin,cos}=Math,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// Use direct, keyboard-accessible actions on the hosted preview, where
// outbound anchors are rewritten after load. Keep native links in production.
const previewShop=location.hostname.endsWith('.chatgpt.site');
const storeUrl='https://www.etsy.com/shop/JemphiaJewelry';
function setEtsy(link,url){
 if(previewShop)link.dataset.etsy=url;
 else link.href=url;
}
if(previewShop)for(const link of all('a[data-etsy]')){
 setEtsy(link,storeUrl+(link.id==='shopGems'?'?section_id=61975320':''));
 link.removeAttribute('href');
 link.setAttribute('role','link');
 link.tabIndex=0;
 const follow=()=>link.id==='shopGems'?location.assign(link.dataset.etsy):window.open(link.dataset.etsy,'_blank','noopener');
 link.addEventListener('click',follow);
 link.addEventListener('auxclick',e=>{if(e.button===1)follow()});
 link.addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.repeat){e.preventDefault();link.click()}});
}
const menu=$('#menu');$('#index').onclick=()=>menu.showModal();menu.onclick=e=>{if(e.target.closest('.modes'))return;if(e.target.closest('a,button')||e.offsetX>menu.clientWidth)menu.close()};
const intro=$('#home'),art=$('#journey'),sky=$('#departure'),gift=$('#gift'),worlds=all('.editorial a');
const img=i=>{let a=new Image();a.src='seq/'+i+'.webp';return a},previews=Array.from({length:7},(_,i)=>img(i)),data=[],cache=new Map(),loading=[];
async function load(i){
 if(loading[i]||data[i])return;loading[i]=true;
 try{const response=await fetch('seq/'+i+'.bin');if(!response.ok)throw Error('Missing sequence');const buf=await response.arrayBuffer(),v=new DataView(buf),frames=[];for(let p=0;p<buf.byteLength;){let n=v.getUint32(p,true);p+=4;frames.push(new Blob([buf.slice(p,p+n)],{type:'image/webp'}));p+=n}data[i]=frames;read(i,0)}
 catch{
  // Keep the static preview visible. Do not retry a missing file every frame.
  window.addEventListener('online',()=>{loading[i]=false;load(i)},{once:true})
 }
}
function read(i,f){
 if(f<0||f>95)return;const key=i*100+f;if(cache.has(key))return cache.get(key);
 if(!data[i]?.[f])return;
 let im=new Image(),url=URL.createObjectURL(data[i][f]);im.onload=im.onerror=()=>URL.revokeObjectURL(url);im.src=url;cache.set(key,im);
 if(cache.size>(innerWidth<=760?16:27))cache.delete(cache.keys().next().value);return im
}
let good=[];
function pic(i,f){let j=i===6?Math.round(f):((Math.round(f)%96)+96)%96,a=read(i,j);if(a?.naturalWidth)good[i]=a;return good[i]||previews[i]}
function image(c,im,x,y,s,rot=0,alpha=1,flip=false,filter='none'){
 if(!im?.naturalWidth||alpha<=.001)return;c.save();c.globalAlpha=alpha;c.translate(x,y);c.rotate(rot);if(flip)c.scale(1,-1);if(filter!=='none')c.filter=filter;c.drawImage(im,-s/2,-s/2,s,s);c.restore()
}
const surfaces=all('canvas').map(el=>({el,c:el.getContext('2d')}));
function resize(){for(let o of surfaces){let d=Math.min(2,devicePixelRatio,2600/Math.max(o.el.clientWidth,o.el.clientHeight,1));o.w=o.el.clientWidth;o.h=o.el.clientHeight;o.el.width=o.w*d;o.el.height=o.h*d;o.c.setTransform(d,0,0,d,0,0)}}
resize();addEventListener('resize',()=>{resize();lastImage=null});
function light(c,x,y,r,rgba){if(r<.1)return;let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,rgba);g.addColorStop(1,rgba.startsWith('#')?rgba.slice(0,7)+'00':rgba.replace(/,[^,]+$/,',0)'));c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)}
function glint(c,x,y,r,t){c.save();c.translate(x,y);c.rotate(t);c.globalCompositeOperation='lighter';light(c,0,0,r*.7,'#ffd48e99');for(let k=0;k<4;k++){c.rotate(Math.PI/2);c.beginPath();c.moveTo(-r*.04,0);c.lineTo(0,r*(k%2?.63:1));c.lineTo(r*.04,0);c.fillStyle='#fff9dd';c.fill()}c.restore()}
let px=0,py=0,mx=0,my=0;
addEventListener('pointermove',e=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5});
const jewelPhoto=new Image();
const outline=new Path2D('M76 387C94 187 299 78 553 72C810 74 964 186 975 355Q980 427 958 490Q1039 507 1043 555L1049 680Q1045 739 994 768L758 885Q657 893 650 828L643 740C330 751 112 669 81 481Z M149 443C243 568 449 588 595 578Q686 580 693 611L834 539Q831 493 854 462Q887 418 902 367C811 172 265 161 149 443Z');
const facet=new Path2D('M697 721Q711 666 737 653L976 543Q992 537 1025 561L1030 708L1002 749L758 870Q736 876 707 859Z');
const layer=document.createElement('canvas');layer.width=1100;layer.height=940;
jewelPhoto.onload=()=>{let ctx=layer.getContext('2d');ctx.clip(outline,'evenodd');ctx.drawImage(jewelPhoto,-880,-1400,2888,3850)};
function jewel(c,x,y,s,rot,lift,alpha=1,shine=1){
 c.save();c.translate(x,y);c.rotate(rot);c.scale(s/1100,s/1100);c.translate(-550,-470);
 c.globalAlpha=alpha;c.shadowColor='#5e101e48';c.shadowBlur=s*.062;c.shadowOffsetY=s*.054;c.shadowOffsetX=s*.018;c.drawImage(layer,0,0);c.shadowColor='transparent';
 if(lift>0){
 let g=c.createLinearGradient(730,580,912,815);['#5a311a','#d4a865','#ffefbd','#915736'].forEach((v,i)=>g.addColorStop(i/3,v));c.fillStyle=g;c.fill(facet);
 c.translate(-258*lift,-825*lift);c.translate(866,705);c.rotate(.44*lift);c.scale(1+lift*.23,1+lift*.23);c.translate(-866,-705);c.globalAlpha=shine;c.clip(facet);c.drawImage(layer,0,0)}
 c.restore();
}
// Both shots share one pinned viewport. The petal travels in front of their cut.
const moth=$('#moth'),wingL=moth.children[0],wingR=moth.children[2],studio=$('#creation'),halo=$('#halo');
const garden=$('#awakening'),photoLayer=$('.photo'),petal=$('#petal');

let flight=-10,attract=0,angleOffset=0,grip=null,lastImage,rotation=.37,base=.37;
moth.onclick=()=>{if(reduce)$('#light').scrollIntoView();else flight=performance.now()/1000};
moth.onpointerenter=()=>attract=1;
moth.onpointerleave=()=>attract=0;
function adjust(value){angleOffset=cl(base+value)-base}
studio.onpointerdown=e=>{grip=[e.clientX,angleOffset];studio.setPointerCapture(e.pointerId)};
studio.onpointermove=e=>{if(grip)adjust(grip[1]+(e.clientX-grip[0])/Math.min(innerWidth*.8,720))};
studio.onlostpointercapture=()=>grip=null;
studio.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){adjust(angleOffset+(e.key==='ArrowRight'?1:-1)*5/95);e.preventDefault()}};
$('#prev').onclick=()=>adjust(angleOffset-8/95);
$('#next').onclick=()=>adjust(angleOffset+8/95);

let departing=false,exitPhase=0;
function fly(w,h,t,p,dt){
 // Finish the flight even if scrolling stops. Leave a dead band for trackpad bounce.
 if(p>=.765)departing=true;
 else if(p<.715)departing=false;
 exitPhase=reduce?+departing:cl(exitPhase+dt*(departing?1.45:-1.8));
 moth.hidden=exitPhase===1;
 if(moth.hidden)return;
 const lift=exitPhase*exitPhase;
 const m=w<=760&&h>w,leave=step(p,.025,.32),arc=step(p,.24,.59),settle=step(p,.57,.81);
 const u=cl((t-flight)/2.35),dance=sin(u*Math.PI)**2;
 let x=(m?.245:.465)+leave*(m?.48:.36)-arc*(m?.34:.29)+settle*(m?.32:.31);
 let y=(m?.49:.303)-.11*sin(leave*Math.PI)+leave*(m?.058:.076)-arc*(m?.12:.076)+.14*sin(arc*Math.PI);
 x+=dance*(x>.59?-.19:.18)+mx*.047+.008*sin(t*1.45);
 y+=dance*.12+.06*sin(u*TAU)+my*.045+.01*cos(t*1.85);
 x+=lift*(m?.62:.42)+.026*sin(exitPhase*Math.PI);
 y+=.036*sin(exitPhase*TAU)-.64*lift;
 const size=Math.min(w*(m?.29:.149),h*(m?.149:.23))*(1+.28*sin(leave*Math.PI)+.62*sin(arc*Math.PI)-.31*settle);
 const beat=(.5+.5*sin(t*4.85+1.24*sin(t*1.85)+p*23+dance*14+exitPhase*11))**1.8;
 const flap=reduce?17:8+(46+attract*15)*beat;
 const bank=34+10*sin(t*.84)+44*leave-121*arc+88*settle+36*dance+12*sin(exitPhase*TAU);
 moth.style.width=size+'px';
 moth.style.transform='translate3d('+x*w+'px,'+y*h+'px,0) translate(-50%,-50%) rotate('+bank+'deg) perspective(690px) rotateX(22deg) rotateY('+(-12+10*mx)+'deg)';
 wingL.style.transform='rotateY('+flap+'deg)';
 wingR.style.transform='rotateY('+(-flap)+'deg)';
 moth.style.setProperty('--glow',(.1+beat*.34+attract*.2).toFixed(2));
}
// Pass the camera behind the broad centre of a single peony petal at shot .48.
function curtain(h,p){
 const travel=step(p,.305,.648);
 petal.hidden=travel===0||travel===1||reduce;
 moth.classList.toggle("over-petal",!petal.hidden);
 if(petal.hidden)return;
 const x=-16+3.5*sin(travel*TAU);
 petal.style.transform='translate3d('+x+'%,'+(mix(1.04,-2.16,travel)*h)+'px,0)';
}
// The original 96 frames stay intact. Match ruby chroma to photos 3–5
// at constant Rec.601 luma; leave neutrals, white glints and yellow gold alone.
function rubyTone(bytes){
 for(let k=0;k<bytes.length;k+=4){
  const r=bytes[k],g=bytes[k+1],b=bytes[k+2],chroma=r-g;
  if(chroma<=8||b<=g||r<=b)continue;
  const weight=Math.min(1,(chroma-8)/18,(r-b)/12,(b-g)/6);
  const blue=(.23*chroma-(b-g))*.9*weight;
  const red=Math.min(chroma*.18*weight,255-r,(.587*g-.114*blue)/.299);
  bytes[k]=r+red;
  bytes[k+1]=g-(.299*red+.114*blue)/.587;
  bytes[k+2]=b+blue;
 }
}
const rubyBuffer=document.createElement('canvas');
function renderRuby(im,buffer){
 const w=im.naturalWidth,h=im.naturalHeight;
 if(buffer.width!==w||buffer.height!==h){buffer.width=w;buffer.height=h}
 const ctx=buffer.getContext('2d',{willReadFrequently:true});
 ctx.drawImage(im,0,0);
 try{
  const frame=ctx.getImageData(0,0,w,h);
  rubyTone(frame.data);
  ctx.putImageData(frame,0,0);
 }catch(error){if(error.name!=='SecurityError')throw error}
 return buffer;
}
function film({w,h,c},p,dt){
 base=.37+.21*step(p,.55,1);
 const target=cl(base+angleOffset);
 rotation=mix(rotation,target,reduce?1:1-Math.exp(-dt*17));
 const i=Math.round(rotation*95),im=read(6,i);
 for(let k=1;k<=3;k++){read(6,i+k);read(6,i-k)}
 const current=im?.naturalWidth?im:lastImage||previews[6];
 const m=w<=760&&h>w,x=w*(m?.5:.681),y=h*(m?.58:.515),s=Math.min(w*(m?1.08:.544),h*(m?.6:.88));
 if(current.naturalWidth&&current!==lastImage){
  if(!lastImage){
   studio.style.setProperty('--frame-radius',s*.497+'px');
   studio.style.setProperty('--frame-x',x+'px');
   studio.style.setProperty('--frame-y',y+'px');
  }
  c.clearRect(0,0,w,h);c.drawImage(renderRuby(current,rubyBuffer),x-s/2,y-s/2,s,s);lastImage=current;
 }
 halo.style.setProperty('--turn',(rotation*250-125)+'deg');
 $('#degree').textContent=String(i+1).padStart(2,'0')+'　/　96';
}
function opening(p,t,dt){
 if(p===null){moth.hidden=true;return}
 const {w,h,c}=surfaces[0],m=w<=760&&h>w;
 const shot=reduce?(p<.47?0:1):p;
 const cut=shot>=.48, zoom=step(shot,0,.5),title=1-step(shot,.032,.19);
 garden.style.visibility=cut?'hidden':'visible';garden.inert=shot>.17;
 art.style.visibility=cut?'visible':'hidden';art.inert=shot<.56;
 intro.style.setProperty('--progress',p);
 if(!cut){
  const scale=1.022+zoom*(m?.14:w/h<1?.14:.24);
  photoLayer.style.transform='translate3d('+mx*1.65+'%,'+my*1.45+'%,0) scale('+scale+')';
  const heading=$('#awakening article');
  heading.style.opacity=title;heading.style.transform='translateY('+(-42*(1-title))+'px)';
  $('#awakening .foot').style.opacity=1-step(shot,.01,.096);
  $('#awakening .foot').inert=shot>.095;
  c.clearRect(0,0,w,h);
  // The reflection stays anchored to the bezel as the camera pushes closer.
  const ph=h*(m?.71:1),k=Math.max(w/1672,ph/941);
  const portrait=w>760&&w/h<=1.2,pos=m?.77:portrait?.69:.66,ox=w*(m?.54:portrait?.59:.69),oy=ph*(m?.60:.62);
  const gx=ox+((w-1672*k)*pos+1240*k-ox)*scale+w*mx*.0165;
  const gy=h-ph+oy+((ph-941*k)/2+516*k-oy)*scale+ph*my*.0145;
  c.globalCompositeOperation='lighter';
  if(!reduce){
   const pulse=.42*Math.max(0,sin(t*1.37))**22+.65*sin(Math.PI*step(p,.14,.34))**4;
   light(c,gx,gy,Math.min(w,h)*.118,'rgba(255,184,102,'+pulse*.62+')');
   light(c,gx,gy,Math.min(w,h)*.018,'rgba(255,241,194,'+pulse+')');
   light(c,(mx+.5)*w,(my+.5)*h,w*.15,'#ffcc9020');
  }
 }
 if(shot<.48){angleOffset=0;rotation=.37}
 if(shot>.32)film(surfaces[1],shot,dt);
 art.style.setProperty('--start',step(shot,.55,.707));
 $('#phrase').style.opacity=step(shot,.65,.76);
 curtain(h,shot);
 fly(w,h,t,shot,dt);
}
const cuts=['Radiant','Oval','Pear','Marquise','Emerald','Round'],hues=[351,188,335,39,160,264];
let selected=-1,lastFocus=0,zoom=0,turn=0,orbit=0,grab=null,drift=0,hover=-1,shade=0,spots=[],mouseX=-1,mouseY=-1;
const cv=$('#cosmos'),tool=$('#controls'),detail=$('#detail');
function button(parent,label,f){let b=document.createElement('button');b.textContent=label;b.onclick=f;parent.append(b);return b}
function color(i){shade=i;all('#colors button').forEach((b,j)=>{b.classList.toggle('on',i===j);b.setAttribute('aria-pressed',i===j)})}
function focusOn(i){if(i>=0){const link=$('#match');link.hidden=i>1;link.replaceChildren(i?'See the Cocktail ring':'See the East–West ring', $('#giftBuy b').cloneNode(true));link.onclick=()=>choose(i?3:variant);lastFocus=i;load(i);turn=0;color(i);$('#cutNo').textContent='Cut study　/　0'+(i+1);$('#detail h2').textContent=cuts[i]}selected=i;detail.hidden=i<0;tool.hidden=i>=0;drift=0;hover=-1}
cuts.forEach((n,i)=>{let b=button($('#cuts'),n,()=>{focusOn(i);$('#return').focus({preventScroll:true})});b.onpointerenter=()=>hover=i;b.onpointerleave=()=>hover=-1;let a=button($('#colors'),'',()=>color(i));a.style.background='linear-gradient(130deg,#fff,hsl('+hues[i]+' 72% 50%),#140c20)';a.setAttribute('aria-label',['Red','Blue','Pink','Champagne','Green','Violet'][i])});
$('#return').onclick=()=>{const index=selected;focusOn(-1);$('#cuts').children[index]?.focus({preventScroll:true})};$('#more').onclick=()=>focusOn((selected+1)%6);
addEventListener('keydown',e=>{if(selected<0)return;if(e.key==='Escape')focusOn(-1);if(e.key==='ArrowRight')turn+=3;if(e.key==='ArrowLeft')turn-=3});
function hit(e){let r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;return spots.findIndex(s=>Math.hypot(s.x-x,s.y-y)<Math.max(24,s.r*.43))}
cv.onpointerdown=e=>{grab={x:e.clientX,start:e.clientX,which:hit(e)};drift=0;cv.setPointerCapture(e.pointerId)};
cv.onpointermove=e=>{if(!grab){hover=hit(e);cv.style.cursor=selected<0&&hover>=0?'zoom-in':'grab';return}let d=e.clientX-grab.x;grab.x=e.clientX;if(selected>=0)turn+=d*96/Math.min(520,cv.clientWidth);else orbit+=d*.007;drift=d};
cv.onpointerup=e=>{if(grab&&selected<0&&Math.abs(grab.start-e.clientX)<7&&grab.which>=0)focusOn(grab.which);grab=null};
cv.onpointercancel=cv.onlostpointercapture=()=>grab=null;
function cosmos({w,h,c},t,p,dt){
 let night=step(p,.04,.38),lift=step(p,.16,.44),spread=step(p,.4,.72),phone=w<761;
 cv.parentElement.classList.toggle('dark',night>.53);
 $('.haze').style.opacity=night;$('.prelude').style.opacity=(1-zoom)*(1-.9*sin(night*Math.PI));tool.style.opacity=spread;tool.inert=spread<.5;cv.style.pointerEvents=spread<.45?'none':'auto';
 if(selected>=0&&p<.57)focusOn(-1);
 zoom=mix(zoom,selected<0?0:1,reduce?1:1-Math.exp(-dt*6));
 if(!grab&&Math.abs(drift)>.1){drift*=Math.exp(-dt*9);if(selected>=0)turn+=drift*.13;else orbit+=drift*.004}
 c.clearRect(0,0,w,h);let x=w/2,y=h*(phone?.46:.49),s=Math.min(w*.94,h*.78),m=Math.min(h,w),rx=w*(phone?.34:.335),ry=h*(phone?.213:.237)-spread*Math.max(0,Math.min(h*.1,(790-h)*.19));
 c.save();c.globalAlpha=night;
 for(let j=1;j<360;j++){let a=j*73.44,r=(j*.61803+p*.56+t*.009)%1;let X=x+cos(a)*r*w*.83+mx*r*45,Y=y+sin(a)*r*h*.86+my*r*45;
 c.fillStyle='rgba(255,236,205,'+(.09+.63*r*sin(t+j)**2)+')';c.beginPath();c.arc(X,Y,r*1.3+.2,0,TAU);c.fill()}
 c.globalAlpha=spread*(1-zoom);for(let j=-1;j<=1;j++){c.strokeStyle=j?'#ffedda13':'#ffedda3b';c.beginPath();c.ellipse(x,y,rx*spread,ry*spread,j*.18,0,TAU);c.lineWidth=.72;c.stroke()}c.restore();
 if(lift<1)jewel(c,x,y+s*.09+lift*s*.36,s*.63,.10,lift,1-step(lift,.26,.95),1-step(lift,.52,.99));
 let list=[];
 for(let i=0;i<6;i++){
 let a=orbit+i*TAU/5+.4+t*.046,sel=i===lastFocus?zoom:0,f=i===0?1:step(p,.39+i*.031,.56+i*.031),z=sin(a),k=hover===i?1.15:1;
 let X=x+(i?cos(a)*rx*f:0),Y=y+(i?z*ry*f:s*.178*(1-lift))+spread*sin(t*.84+i*2)*5;
 let size=i?Math.min(w*.217,h*.18)*(1+z*.18)*f:mix(s*.414,m*.32,spread);
 spots[i]={x:X,y:Y,r:size};
 let radius=mix(size*k,Math.min(w*.79,h*.56),sel);
 let opacity=(i?1:step(lift,.52,.99))*f*(lastFocus===i?1:1-zoom);if(opacity<.005)continue;
 let angle=i===0?48*sin(Math.PI*lift):0;
 if(sel>.03)angle=turn;else if(i===0)angle+=spread*3*sin(t*.88);
 let frame=i===0||sel>.03?pic(i,angle):previews[i];
 list.push({i,x:mix(X,x,sel),y:mix(Y,.354*h,sel),r:radius,frame,opacity,spin:(.2*sin(t*.6+i)+.25*cos(i*3.4))*spread*(1-sel),filter:sel>.12&&shade!==i?'hue-rotate('+(hues[shade]-hues[i])+'deg)':'none'})
 }
 list.sort((a,b)=>a.r-b.r).forEach(q=>{let{x,y,r,i,opacity}=q;
 if(spread>.01){c.save();c.globalAlpha=opacity*spread;light(c,x,y,r*.93,'hsla('+hues[i]+',85%,65%,.15)');c.restore()}
 image(c,q.frame,x,y,r,q.spin,opacity,false,q.filter);
 if(opacity>.9&&spread>.92)glint(c,x+r*.18,y-r*.2,r*.15*cl(sin(t*1.8+i*5))**32,t*.17)
 })
}
const films=$('#films'),chapterButtons=all('#chapters button'),motion=$('#motion');
const stories=[
 {file:'duo',id:0,title:'Toi <i>et Moi</i>',copy:'Padparadscha & green sapphire',wash:'#f7e0d7'},
 {file:'alex',id:1,title:'East–<i>West</i>',copy:'Radiant-cut alexandrite',wash:'#f6ede0'},
 {file:'aqua',id:3,title:'The <i>Cocktail</i>',copy:'Paraíba blue sapphire',wash:'#e3f5f3'}
];
let storyIndex=0,playingIndex=-1,paused=reduce;
const clips=stories.map(({file},i)=>{
 const video=document.createElement('video');
 video.muted=true;video.loop=true;video.playsInline=true;video.preload='none';
 video.className=file;$('#world').append(video);
 chapterButtons[i].onclick=()=>{
  const range=films.offsetHeight-films.firstElementChild.offsetHeight;
  scrollTo({top:films.offsetTop+range*[.08,.5,.92][i],behavior:reduce?'instant':'smooth'});
 };
 return video
});
function storyRing(){return stories[storyIndex].id}
function prepareStory(i){
 storyIndex=i;
 const story=stories[i];
 $('#design').innerHTML=story.title;
 $('#subtitle').textContent=story.copy;
 setEtsy($('#storyBuy'),listings[storyRing()]);
 films.style.setProperty('--wash',story.wash);
 clips.forEach((m,j)=>{
  m.classList.toggle('active',j===i);
  chapterButtons[j].setAttribute('aria-pressed',String(j===i));
  if(j!==i)m.pause()
 });
}
function playback(){
 const m=clips[storyIndex];
 motion.textContent=paused?'▷':'Ⅱ';
 motion.setAttribute('aria-label',paused?'Play film':'Pause film');
 if(paused||document.hidden||playingIndex<0){m.pause();return}
 m.play().catch(()=>{if(m===clips[playingIndex]&&!document.hidden&&!paused&&m.paused){paused=true;playback()}});
}
motion.onclick=()=>{paused=!paused;playback()};
document.addEventListener('visibilitychange',playback);
$('#discover').onclick=()=>choose(storyRing());
function updateStories(p){
 if(p===null){
  if(playingIndex>=0){clips[playingIndex].pause();playingIndex=-1}
  return
 }
 const i=Math.min(2,Math.floor(p*3));
 if(i===playingIndex)return;
 const m=clips[i];
 if(!m.src){m.poster=stories[i].file+'.webp';m.src=stories[i].file+'.mp4'}
 playingIndex=i;prepareStory(i);playback()
}

const photos=[[10,9,11],[0,1,2],[3,4,5],[6,7,8]],names=['Toi <i>et Moi</i>','East–<i>West</i>','East–<i>West</i>','The <i>Cocktail</i>'],v=$('#rings video'),photo=$('#photo');
const listings=[
  "https://www.etsy.com/listing/4638412051/710-tcw-toi-et-moi-lab-padparadscha",
  "https://www.etsy.com/listing/4638994384/193-carat-color-change-lab-alexandrite",
  "https://www.etsy.com/listing/4638995989/2-carat-pigeon-blood-lab-ruby-east-west",
  "https://www.etsy.com/listing/4638912701/940-ct-lab-paraiba-blue-sapphire"
];
let ring=2,variant=2,prepared=false;
function activeChoice(button,active){
 button.classList.toggle('on',active);button.setAttribute('aria-pressed',String(active))
}
function view(j){
 inspect(false);$('#original').hidden=j===3;v.pause();v.hidden=j!==3;$('#enlarge').hidden=!v.hidden;
 all('#views button').forEach((b,k)=>activeChoice(b,k===j));
 if(j===3){v.src=ring+'.mp4';v.play().catch(()=>{});return}
 const file=photos[ring][j];
 photo.srcset=file+'-800.webp 800w, '+file+'-1600.webp 1600w';
 photo.src=file+'.jpg';$('#original').href=photo.src;photo.alt=$('#title').textContent+' — '+$('#tone').textContent;photo.classList.remove('zoom');if(!reduce)photo.animate([{opacity:.2},{opacity:1}],420)
}
function choose(k){
 ring=k;
 $('#ringGuide').href=["toi-et-moi-sapphire-ring.html","east-west-alexandrite-ring.html","east-west-ruby-ring.html","paraiba-blue-sapphire-ring.html"][k];
 for(const link of [$('#listing'),$('#giftBuy')])setEtsy(link,listings[k]);
 if(!prepared){
  prepared=true;
  $('#giftPhoto').style.setProperty('--gift-image',innerWidth<=760?'url(gift-small.webp)':'url(gift.webp)');
  $('#real').setAttribute('href','1-1600.webp');
  all('#box image[data-src]').forEach(el=>el.setAttribute('href',el.dataset.src));
 }
 if(k===1||k===2)variant=k;
 $('#title').innerHTML=names[k];$('#tone').textContent=['Lab-grown padparadscha & green sapphire','Radiant cut · Lab-grown alexandrite','Radiant cut · Lab-grown ruby','Lab-grown Paraíba blue sapphire'][k];$('#variants').hidden=k===0||k===3;
 all('#designs button').forEach((b,j)=>activeChoice(b,j===[0,1,1,2][k]));
 all('#variants button').forEach((b,j)=>activeChoice(b,j===k-1));view(0);
 $('#keepsake').innerHTML=k===1?'<use href="#ring" transform="translate(197 138) scale(.4)"/>':'<image x="-340" y="-570" width="1125" height="1500" clip-path="url(#clip'+k+')" transform="translate(197 '+(k===3?121:146)+') scale(.4)" href="'+photos[k][0]+'-1600.webp"/>'
}
worlds.forEach(a=>a.onclick=()=>choose(+a.dataset.ring));
all('#views button').forEach((b,j)=>b.onclick=()=>view(j));
all('#designs button').forEach((b,j)=>b.onclick=()=>choose([0,variant,3][j]));
all('#variants button').forEach((b,j)=>b.onclick=()=>choose(j+1));

const glass=$('#lens'),panel=$('#enlarge');
function inspect(on){panel.classList.toggle('active',on);panel.setAttribute('aria-pressed',on);if(on)glass.style.backgroundImage='url("'+photo.src+'")'}
function loupe(e){
 let b=panel.getBoundingClientRect(),w=photo.offsetWidth*1.55,h=photo.offsetHeight*1.55,x=e.clientX-b.x,y=e.clientY-b.y;
 if(!e.detail&&e.type==='click'){x=b.width/2;y=b.height/2}
 glass.style.left=x+'px';glass.style.top=y+'px';glass.style.backgroundSize=w+'px '+h+'px';glass.style.backgroundPosition=(glass.clientWidth/2-w/2-(x-b.width/2)*1.55)+'px '+(glass.clientHeight/2-h/2-(y-b.height/2)*1.55)+'px';
}
let lensStart;
panel.onpointerdown=e=>{lensStart=[e.clientX,e.clientY];if(panel.classList.contains('active'))panel.setPointerCapture(e.pointerId)};
panel.onclick=e=>{if(e.detail&&lensStart&&Math.hypot(e.clientX-lensStart[0],e.clientY-lensStart[1])>9)return;inspect(!panel.classList.contains('active'));loupe(e)};
panel.onpointermove=e=>{if(panel.classList.contains('active'))loupe(e)};
const compactCollection=matchMedia('(max-width:760px)');
worlds.forEach((a,i)=>{
 let film=document.createElement('video');film.src=[0,1,3][i]+'.mp4';film.muted=true;film.playsInline=true;film.loop=true;film.preload='none';film.setAttribute('aria-hidden','true');a.firstElementChild.append(film);
 const start=()=>{if(!compactCollection.matches&&!reduce&&!navigator.connection?.saveData)film.play().then(()=>{if(!film.paused)film.classList.add('running')}).catch(()=>{})},stop=()=>{film.pause();film.classList.remove('running')};
 compactCollection.addEventListener('change',stop);
 a.onpointerenter=a.onfocus=start;a.onpointerleave=a.onblur=stop;
 new IntersectionObserver(([e])=>{if(!e.isIntersecting)stop();},{threshold:.46}).observe(a)
});
const links=all('.folio a');
const portraits=['peony.webp','seq/6.webp','9-1600.webp','seq/1.webp','6-1600.webp','gift.webp','duo.webp','alex.webp'].map((src,i)=>{
 const frame=document.createElement('div'), im=new Image();
 frame.className='portrait';im.alt='';im.dataset.src=src;
 frame.append(im);$('#menu aside').append(frame);
 links[i].onpointerenter=links[i].onfocus=()=>preview(i);
 return frame;
});
function preview(i){
 portraits.forEach((frame,j)=>{
  const im=frame.firstElementChild;
  if(i===j&&!im.src){
   if(j===1)im.onload=()=>{
    frame.append(renderRuby(im,document.createElement('canvas')));
    im.hidden=true;
   };
   im.src=im.dataset.src;
   if([0,6,7].includes(i))frame.style.setProperty('--scene','url("'+im.dataset.src+'")');
  }
  frame.classList.toggle('show',i===j);
  links[j].classList.toggle('show',i===j);
 });
 menu.dataset.preview=String(i+1);
}
$('#index').onclick=()=>{menu.showModal();preview(0)};
const topBar=$('header');
 prepareStory(0);
 for(const link of [$('#listing'),$('#giftBuy')])setEtsy(link,listings[2]);
function scrollHeader(){topBar.classList.toggle('away',scrollY>innerHeight*.15)}
addEventListener('scroll',scrollHeader);scrollHeader();

// Load downstream photography only on approach or explicit navigation.
function prepareProducts(){if(!prepared)choose(ring)}
new IntersectionObserver(([entry],observer)=>{
 if(entry.isIntersecting){prepareProducts();observer.disconnect()}
},{rootMargin:'80%'}).observe($('#rings'));
const unwrap=$('#unwrap'),giftLabel=unwrap.querySelector('span');
$('#aboutLink').onclick=()=>$('#about').showModal();
let giftP=0,unwrapped=false;
function box(p){
 giftP=p;const fade=step(p,.02,.39),rise=step(p,.36,.77),pop=step(p,.57,.93);
 $('#giftPhoto').style.opacity=1-fade;$('#box').style.opacity=fade;
 $('#cap').style.transform='translate('+(-65*rise)+'px,'+(-252*rise)+'px) rotate('+(-16*rise)+'deg)';$('#cap').style.opacity=1-step(rise,.53,1);
 $('#keepsake').style.opacity=step(rise,.05,.33);$('#keepsake').style.transform='translateY('+(-128*pop)+'px) scale('+(1+.5*pop)+') rotate('+(10*pop)+'deg)';
 if(unwrapped!==(p>.52)){
  unwrapped=p>.52;
  giftLabel.textContent=unwrapped?'Wrap again':'Open the box';
  unwrap.setAttribute('aria-expanded',String(unwrapped))
 }
}
unwrap.onclick=()=>scrollTo({top:gift.offsetTop+(giftP>.52?0:gift.offsetHeight-gift.firstElementChild.offsetHeight),behavior:reduce?'instant':'smooth'});
v.addEventListener('error',()=>{if(!v.hidden)view(0)});
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)v.pause()}).observe($('#rings'));
const petalFallback=()=>{petal.style.visibility='hidden'};
petal.onerror=petalFallback;
if(petal.complete&&!petal.naturalWidth)petalFallback();
for(const el of all('img[srcset], #photo'))el.addEventListener('error',()=>{
 if(el.hasAttribute('srcset'))el.removeAttribute('srcset')
});

const darkPanels=[$('#worlds'),sky,$('#rings .copy'),$('footer')];
function menuOverDark(){
 const x=innerWidth*.05+24;
 return darkPanels.some(el=>{
  const r=el.getBoundingClientRect();
  return r.left<=x&&r.right>x&&r.top<=35&&r.bottom>35;
 });
}
let last=0;
function render(now){
 requestAnimationFrame(render);let t=reduce?0:now/1000,dt=Math.min(.07,(now-last)/1000);last=now;
 mx=mix(mx,reduce?0:px,.06);my=mix(my,reduce?0:py,.06);
 const progress=el=>{let r=el.getBoundingClientRect();return r.bottom<0||r.top>innerHeight?null:cl(-r.top/(r.height-el.firstElementChild.offsetHeight))};
 let a=progress(intro),p=progress(sky),g=progress(gift);
 opening(a,t,dt);
 updateStories(progress(films));
 const dusk=document.documentElement.dataset.theme==='night' && a!==null && a<.27;
 intro.classList.toggle('opening-night',dusk);
 topBar.classList.toggle('night',document.documentElement.dataset.theme==='night'?dusk||menuOverDark():p!==null&&p>.21&&sky.getBoundingClientRect().bottom>35);
 if(a!==null && a>.07)load(6);
 if(sky.getBoundingClientRect().top<innerHeight*1.5){load(0);if(!jewelPhoto.src)jewelPhoto.src='4-1600.webp'}
 if(p!==null)cosmos(surfaces[2],t,p,dt);
 if(g!==null){prepareProducts();box(g)}
 if(!reduce)worlds.forEach((el,i)=>{let r=el.getBoundingClientRect(),u=compactCollection.matches?0:step(r.top/innerHeight,.52,1.12);el.firstElementChild.style.transform='translateY('+u*(i+1)*26+'px)';el.firstElementChild.style.clipPath='inset(0 0 '+u*70+'% 0)'})
}
requestAnimationFrame(render);
