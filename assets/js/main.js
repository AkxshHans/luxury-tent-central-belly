(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches,body=document.body;
const done=()=>$("#loader").classList.add("done");
setTimeout(done,1400);
const G=window.gsap;let lenis;
if(window.Lenis&&!reduce){lenis=new Lenis({lerp:.085});if(G){lenis.on("scroll",ScrollTrigger.update);G.ticker.add(t=>lenis.raf(t*1000));G.ticker.lagSmoothing(0)}else{const r=t=>{lenis.raf(t);requestAnimationFrame(r)};requestAnimationFrame(r)}}
const go=el=>lenis?lenis.scrollTo(el,{duration:1.6}):el.scrollIntoView({behavior:reduce?"auto":"smooth"});
const setTab=k=>{$$(".tabs:not(.cf) button").forEach(b=>b.classList.toggle("on",b.dataset.t===k));$$(".tp").forEach(p=>p.classList.toggle("on",p.dataset.p===k))};
$$(".tabs:not(.cf) button").forEach(b=>b.onclick=()=>setTab(b.dataset.t));
const closeMenu=()=>{body.classList.remove("menuopen");$("#burger").setAttribute("aria-expanded","false");lenis&&lenis.start()};
$$('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const t=$(a.getAttribute("href"));if(!t)return;e.preventDefault();if(a.dataset.tab)setTab(a.dataset.tab);closeMenu();document.activeElement.blur();$(".dd").classList.remove("open");go(t)}));
$("#burger").onclick=()=>{const o=body.classList.toggle("menuopen");$("#burger").setAttribute("aria-expanded",o);if(lenis)o?lenis.stop():lenis.start()};
$(".chev").onclick=()=>$(".dd").classList.toggle("open");

/* nav, floating button, chapter marks */
let last=0;const nav=$("#nav"),flt=$("#float"),ind=$$("#ind a"),chs=$$("[data-ch]"),panels=$(".panels"),lights=$("#lights");
const onScroll=()=>{const y=scrollY,h=innerHeight;
 nav.classList.toggle("solid",y>40);
 nav.classList.toggle("hide",y>h*.7&&y>last&&!body.classList.contains("menuopen"));
 flt.classList.toggle("show",y>h*.7&&nav.classList.contains("hide")&&$("#contact").getBoundingClientRect().top>h*.5);
 last=y;
 let c=1;chs.forEach(s=>{if(s.getBoundingClientRect().top<h*.5)c=+s.dataset.ch});ind.forEach((a,i)=>a.classList.toggle("on",i===c-1));
 const r=lights.getBoundingClientRect();$("#ind").style.visibility=(y<h*.6||(r.top<h*.5&&r.bottom>h*.5))?"hidden":"";
};
addEventListener("scroll",onScroll,{passive:true});onScroll();

let ac,master;
/* hero slides */
const sl=$$("#slides img");let si=0;if(!reduce)setInterval(()=>{if(scrollY>innerHeight)return;sl[si].classList.remove("on");si=(si+1)%sl.length;sl[si].classList.add("on")},5500);

/* soft ambient sound */
$("#sound").onclick=function(){const on=this.getAttribute("aria-pressed")!=="true";this.setAttribute("aria-pressed",on);$("small",this).textContent=on?"On":"Off";
 if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=0;master.connect(ac.destination);
  [174.61,220,261.63,329.63].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();o.frequency.value=f;g.gain.value=.2;l.frequency.value=.05+i*.031;lg.gain.value=.17;l.connect(lg).connect(g.gain);o.connect(g).connect(master);o.start();l.start()})}
 ac.resume();master.gain.setTargetAtTime(on?.07:0,ac.currentTime,.7)};

/* films */
const vids=$$("video",$("main")),seenV=new Set();
const sync=()=>{const film=!$("#vb").hidden;vids.forEach(v=>{seenV.has(v)&&!film&&!document.hidden&&!reduce?v.play().catch(()=>{}):v.pause()});if(ac)film?ac.suspend():ac.resume()};
const vo=new IntersectionObserver(es=>{es.forEach(x=>x.isIntersecting?seenV.add(x.target):seenV.delete(x.target));sync()},{threshold:.2});
vids.forEach(v=>{v.muted=true;vo.observe(v)});
document.addEventListener("visibilitychange",sync);

const vb=$("#vb"),bv=$("video",vb);
const film=n=>{vb.hidden=false;bv.src="assets/video/"+n+".mp4";bv.poster="assets/img/p-"+n+".jpg";const c=$(`.play[data-v="${n}"]`).closest("figure");$("p",vb).textContent=[$("h3",c).textContent,$("small",c).textContent].filter(Boolean).join("  |  ");sync();bv.play().catch(()=>{});lenis&&lenis.stop();body.style.overflow="hidden";$("button",vb).focus()};
const unfilm=()=>{if(vb.hidden)return;bv.pause();bv.removeAttribute("src");bv.load();vb.hidden=true;body.style.overflow="";lenis&&lenis.start();sync()};
$$(".play").forEach(b=>b.onclick=()=>film(b.dataset.v));$("button",vb).onclick=unfilm;
addEventListener("keydown",e=>e.key==="Escape"&&unfilm());

/* tents: vertical scroll drives the row sideways, on every screen */
const hz=$(".hz"),pin=$(".pin"),track=$("#track");let span=0;
const move=()=>{if(reduce)return;const x=Math.max(0,Math.min(span,-hz.getBoundingClientRect().top));track.style.transform=`translate3d(${-x}px,0,0)`};
const measure=()=>{if(reduce)return;span=Math.max(0,track.scrollWidth-pin.clientWidth);hz.style.height=pin.offsetHeight+span+"px";move();window.ScrollTrigger&&ScrollTrigger.refresh()};
addEventListener("scroll",move,{passive:true});let rz,lastW=0;
addEventListener("resize",()=>{clearTimeout(rz);rz=setTimeout(measure,150)});
addEventListener("load",measure);document.fonts&&document.fonts.ready.then(measure);measure();
track.addEventListener("focusin",e=>{const c=e.target.closest(".end,.card");if(c&&span)scrollTo(0,hz.offsetTop+Math.min(span,c.offsetLeft))});

/* accordion */
const its=$$(".it"),ai=$$("#accimg img");
its.forEach((it,i)=>$("button",it).onclick=()=>{its.forEach((o,j)=>{o.classList.toggle("open",j===i);$("button",o).setAttribute("aria-expanded",j===i)});ai.forEach((m,j)=>m.classList.toggle("on",i===j));setTimeout(()=>G&&ScrollTrigger.refresh(),850)});

/* testimonials */
const q=$$(".quotes blockquote"),d=$$(".dots button");let qi=0,qt;
const show=i=>{qi=i;q.forEach((e,j)=>e.classList.toggle("on",i===j));d.forEach((e,j)=>e.classList.toggle("on",i===j));clearInterval(qt);if(!reduce)qt=setInterval(()=>show((qi+1)%q.length),7000)};
d.forEach((b,i)=>b.onclick=()=>show(i));show(0);

/* gallery + lightbox + film */
$$(".filters button").forEach(b=>b.onclick=()=>{$$(".filters button").forEach(x=>x.classList.toggle("on",x===b));$$(".g").forEach(g=>g.classList.toggle("off",b.dataset.f!=="all"&&g.dataset.c!==b.dataset.f));G&&ScrollTrigger.refresh()});
const lb=$("#lb"),li=$("img",lb),lp=$("p",lb);let list=[],n=0,auto;
const put=i=>{n=(i+list.length)%list.length;li.src=list[n].src;li.alt=list[n].alt;lp.textContent=list[n].alt};
const open=(l,i,play)=>{list=l;lb.hidden=false;put(i);lenis&&lenis.stop();body.style.overflow="hidden";if(play)auto=setInterval(()=>put(n+1),3200);$(".x",lb).focus()};
const shut=()=>{lb.hidden=true;clearInterval(auto);body.style.overflow="";lenis&&lenis.start()};
$$(".g").forEach(g=>g.onclick=()=>{const v=$$(".g:not(.off)");open(v.map(x=>$("img",x)),v.indexOf(g))});
$("#watch").onclick=()=>film("maiyan");
$$(".zoom").forEach((z,i)=>z.onclick=()=>open($$(".zoom img"),i));
$(".x",lb).onclick=shut;$(".pv",lb).onclick=()=>{clearInterval(auto);put(n-1)};$(".nx",lb).onclick=()=>{clearInterval(auto);put(n+1)};
addEventListener("keydown",e=>{if(e.key==="Escape"){lb.hidden||shut();closeMenu()}if(!lb.hidden&&e.key==="ArrowRight")put(n+1);if(!lb.hidden&&e.key==="ArrowLeft")put(n-1)});

/* inquiry form */
$("#form").onsubmit=e=>{e.preventDefault();const f=new FormData(e.target),txt=[...f].map(([k,v])=>k+": "+(v||"-")).join("\n");
 location.href="mailto:Inquiry@luxurytentscentralvalley.com?subject="+encodeURIComponent("Event inquiry from "+f.get("Name"))+"&body="+encodeURIComponent(txt);
 $("#fnote").textContent="If your email app did not open, write to Inquiry@luxurytentscentralvalley.com or call +1 559-326-8230."};

/* string lights that switch on with scroll */
const cv=$("#bulbs"),cx=cv.getContext("2d"),lit=$("#litimg");let W,H,p=0,seen=false;
const size=()=>{const r=Math.min(devicePixelRatio,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*r;cv.height=H*r;cx.setTransform(r,0,0,r,0,0)};
size();addEventListener("resize",size);
const glow=document.createElement("canvas");glow.width=glow.height=64;{const g=glow.getContext("2d"),rg=g.createRadialGradient(32,32,0,32,32,32);rg.addColorStop(0,"rgba(255,240,200,1)");rg.addColorStop(.14,"rgba(255,205,120,.75)");rg.addColorStop(1,"rgba(255,170,70,0)");g.fillStyle=rg;g.fillRect(0,0,64,64)}
const draw=t=>{cx.clearRect(0,0,W,H);const per=Math.max(9,Math.round(W/70)),rows=3,total=per*rows,on=Math.min(1,p*1.7)*total;let k=0;
 for(let r=0;r<rows;r++){const y0=H*(.05+r*.085),sag=H*(.07+r*.012);cx.beginPath();for(let x=0;x<=W;x+=12){const u=x/W,y=y0+Math.sin(u*Math.PI)*sag+(r%2?u:1-u)*24;x?cx.lineTo(x,y):cx.moveTo(x,y)}cx.strokeStyle="rgba(230,215,190,.28)";cx.lineWidth=1;cx.stroke();
  for(let i=0;i<per;i++,k++){const u=(i+.5)/per,x=u*W,y=y0+Math.sin(u*Math.PI)*sag+(r%2?u:1-u)*24+7;if(k<on){const f=.88+.12*Math.sin(t/420+k*2.3),s=42*f;cx.globalAlpha=f;cx.drawImage(glow,x-s/2,y-s/2,s,s);cx.globalAlpha=1}else{cx.beginPath();cx.arc(x,y,2.4,0,7);cx.fillStyle="rgba(230,215,190,.35)";cx.fill()}}}};
const tick=t=>{if(seen){const r=lights.getBoundingClientRect();p=reduce?1:Math.max(0,Math.min(1,-r.top/(r.height-innerHeight)));const e=Math.min(1,p*1.35);lit.style.filter=`brightness(${.16+e*.84}) saturate(${.5+e*.55})`;$("#litlab").textContent=e>.9?"The evening is yours":"Scroll to light the evening";draw(t)}requestAnimationFrame(tick)};
new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(lights);requestAnimationFrame(tick);

/* scroll reveals */
if(!G||reduce)return;G.registerPlugin(ScrollTrigger);
G.from(".hc>*",{y:34,opacity:0,duration:1.4,stagger:.16,ease:"power3.out",delay:1.3});
$$("h2.split").forEach(h=>{h.setAttribute("aria-label",h.textContent);h.innerHTML=h.textContent.split(" ").map(w=>`<span aria-hidden="true" style="display:inline-block;overflow:hidden;vertical-align:top;padding:0 .05em .26em 0;margin:0 -.05em -.26em 0"><span style="display:inline-block">${w}</span></span>`).join(" ");
 G.from($$("span>span",h),{yPercent:110,duration:1.2,stagger:.07,ease:"power4.out",scrollTrigger:{trigger:h,start:"top 90%"}})});
$$(".rv").forEach(e=>G.from(e,{y:36,opacity:0,duration:1.2,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 92%"}}));
const arch=$(".arch path");const len=3200;G.fromTo(arch,{strokeDasharray:len,strokeDashoffset:len},{strokeDashoffset:0,ease:"none",scrollTrigger:{trigger:".archwrap",start:"top 80%",end:"center 40%",scrub:1}});
G.to(".hc",{yPercent:-14,opacity:0,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom 25%",scrub:true}});
G.to("#slides",{yPercent:14,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:true}});
G.fromTo(".split-art .par",{yPercent:-6},{yPercent:6,ease:"none",scrollTrigger:{trigger:".split-art",scrub:true}});
const mm=G.matchMedia();
mm.add("(min-width: 901px)",()=>{
 $$("[data-par]").forEach(e=>G.fromTo(e,{y:-e.dataset.par},{y:+e.dataset.par,ease:"none",scrollTrigger:{trigger:".note",scrub:1}}));
 [[".d2",70],[".d4",-60],[".d8",-80],[".d5",40]].forEach(([s,y])=>G.fromTo(s,{y},{y:-y,ease:"none",scrollTrigger:{trigger:s,start:"top bottom",end:"bottom top",scrub:1}}));
});
G.fromTo(".pv img",{xPercent:0},{xPercent:-14,ease:"none",scrollTrigger:{trigger:".pano",start:"top bottom",end:"bottom top",scrub:true}});
$$(".col figure").forEach(f=>G.from($("img",f),{clipPath:"inset(100% 0 0 0)",scale:1.15,duration:1.5,ease:"power4.out",scrollTrigger:{trigger:f,start:"top 88%"}}));
$$(".panel").forEach(s=>{G.fromTo($(".media img",s),{scale:1.14},{scale:1,ease:"none",scrollTrigger:{trigger:s,start:"top bottom",end:"top top",scrub:true}})});
addEventListener("load",()=>{ScrollTrigger.sort();ScrollTrigger.refresh()});
/* catalog: filter, pick pieces, send to the inquiry form */
$$(".cf button").forEach(b=>b.onclick=()=>{$$(".cf button").forEach(x=>{x.classList.toggle("on",x===b);x.setAttribute("aria-pressed",x===b)});$$(".cgroup").forEach(c=>c.classList.toggle("off",b.dataset.k!=="all"&&c.dataset.k!==b.dataset.k));window.ScrollTrigger&&ScrollTrigger.refresh()});
const picks=new Set(),tray=$("#tray"),note=$("#form textarea"),PRE="I would like to rent: ";
$$(".ask").forEach(b=>b.onclick=()=>{const n=b.dataset.item,on=!picks.has(n);on?picks.add(n):picks.delete(n);b.setAttribute("aria-pressed",on);b.textContent=on?"Added \u2713":"Add to inquiry";b.closest(".it-c").classList.toggle("sel",on);
 tray.hidden=!picks.size;$("span",tray).textContent=picks.size+(picks.size===1?" piece":" pieces")+" selected";
 const rest=note.value.split("\n").filter(l=>!l.startsWith(PRE)).join("\n").trim();note.value=[rest,picks.size?PRE+[...picks].join("; "):""].filter(Boolean).join("\n")});
$("button",tray).onclick=()=>go($("#contact"));
})();
