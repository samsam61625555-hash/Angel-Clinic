const PH='919426212285',RM=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>document.querySelector(s);
const SV=[['Sexual Health Consultation','Professional consultation regarding male sexual health concerns and related questions.','M12 3v18M3 12h18'],
['Private Consultation','A comfortable setting where patients can discuss personal concerns privately.','M6 11V8a6 6 0 0112 0v3M5 11h14v10H5z'],
['Men’s Health','Consultation focused on concerns related to men’s sexual and reproductive health.','M12 21s-8-5-8-11a4.5 4.5 0 018-2.7A4.5 4.5 0 0120 10c0 6-8 11-8 11z'],
['Health Assessment','Discussion of symptoms and health history to help determine appropriate next steps.','M4 5h16v14H4zM8 10h8M8 14h5'],
['Confidential Care','Patient privacy and respectful communication as core parts of every consultation.','M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'],
['Appointment Support','Easy Call or WhatsApp assistance (9426212285) to check appointment availability.','M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z']];
$('#sg').innerHTML=SV.map(s=>`<div class="card tilt"><svg viewBox="0 0 24 24"><path d="${s[2]}"/></svg><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
$('#s').innerHTML=SV.map(s=>`<option>${s[0]}</option>`).join('');
$('#dir').href='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent('Angel Sexcure Clinic, 9/Shalin Complex, Near Eva Mall, Manjalpur, Vadodara, Gujarat');
/* form */
const di=$('#d');di.min=new Date(Date.now()-new Date().getTimezoneOffset()*6e4).toISOString().slice(0,10);
function get(){const v={n:$('#n').value.trim(),p:$('#ph').value.replace(/[\s-]/g,''),d:di.value,t:$('#t').value,s:$('#s').value},e=$('#er');e.textContent='';
 if(!v.n)return e.textContent='Enter the patient name.',null;
 if(!/^(\+?91)?[6-9]\d{9}$/.test(v.p))return e.textContent='Enter a valid 10-digit phone number.',null;
 if(!v.d)return e.textContent='Choose a preferred date.',null;
 if(!v.t||v.t<'11:00'||v.t>'20:00')return e.textContent='Choose a time between 11:00 AM and 8:00 PM.',null;return v}
const fmt=t=>{let[h,m]=t.split(':');h=+h;return(h%12||12)+':'+m+(h<12?' AM':' PM')};
const msg=v=>`Hello Dr. Himanshu Oza, I would like to request an appointment.%0AName: ${encodeURIComponent(v.n)}%0APhone: ${encodeURIComponent(v.p)}%0ADate: ${v.d}%0ATime: ${fmt(v.t)}%0AService: ${encodeURIComponent(v.s)}`;
const wa=v=>window.open(`https://wa.me/${PH}?text=${msg(v)}`,'_blank','noopener');
$('#wa').onclick=()=>{const v=get();if(v)wa(v)};
$('#f').onsubmit=e=>{e.preventDefault();const v=get();if(!v)return;const o=$('#ok');o.style.display='block';
 o.innerHTML=`<b>Request ready, ${v.n.replace(/[<>&]/g,'')}.</b> ${v.d} at ${fmt(v.t)} for ${v.s}. Send it on WhatsApp so the clinic can confirm availability, or call 9426212285.<br><br><a class="btn w" id="go" href="#">Send on WhatsApp</a>`;
 $('#go').onclick=ev=>{ev.preventDefault();wa(v)}};
/* motion */
gsap.registerPlugin(ScrollTrigger);
if(!RM){
 gsap.from('.ln>span',{yPercent:110,duration:1.2,ease:'power4.out',stagger:.15,delay:.1});
 gsap.from('#bd',{y:20,opacity:0,duration:.8});gsap.from('.rv',{y:24,opacity:0,duration:.9,stagger:.12,delay:.5});
 gsap.from('#arch',{clipPath:'inset(100% 0 0 0)',duration:1.6,ease:'power3.inOut'});
 const st=$('#stage');addEventListener('pointermove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;
  gsap.to('#arch',{rotateY:x*14,rotateX:-y*10,duration:.8,overwrite:'auto'});
  document.querySelectorAll('[data-d]').forEach(el=>gsap.to(el,{x:x*el.dataset.d,y:y*el.dataset.d,duration:1}))});
 document.querySelectorAll('.tilt').forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateY(-6px)`};c.onpointerleave=()=>c.style.transform=''});
 gsap.from('.why .card',{y:60,rotateX:-25,opacity:0,stagger:.12,duration:1,scrollTrigger:{trigger:'.why',start:'top 80%'}});
 gsap.from('#services .tilt',{y:80,opacity:0,stagger:.1,duration:1,scrollTrigger:{trigger:'#sg',start:'top 80%'}});
 gsap.from('.qr',{scale:.9,opacity:0,stagger:.2,duration:1,scrollTrigger:{trigger:'.qrs',start:'top 80%'}});
}
const secs=[...document.querySelectorAll('section')];let cur='';function bgSync(){const y=innerHeight*.5;let hit=secs[0];secs.forEach(s=>{if(s.getBoundingClientRect().top<=y)hit=s});if(hit.dataset.bg!==cur){cur=hit.dataset.bg;document.body.style.backgroundColor=cur}}
addEventListener('scroll',bgSync,{passive:true});addEventListener('resize',bgSync);bgSync();
/* 3D */
try{const cv=$('#gl'),R=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));
 const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(45,1,.1,50);C.position.z=8;
 S.add(new THREE.AmbientLight(0xffffff,.8));const L=new THREE.DirectionalLight(0xffffff,1.1);L.position.set(3,4,5);S.add(L);
 const m=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.3,metalness:.25},o)),em=m(0x0f8a6c),tl=m(0x1aa38a),wh=m(0xf4fbf8,{metalness:0});
 const cross=new THREE.Group();[[1.6,.5],[.5,1.6]].forEach(a=>cross.add(new THREE.Mesh(new THREE.BoxGeometry(a[0],a[1],.5),em)));
 const cap=new THREE.Group(),c1=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.8,32),tl),c2=new THREE.Mesh(new THREE.CylinderGeometry(.35,.35,.8,32),wh);c1.position.y=.4;c2.position.y=-.4;
 [[.4,tl],[-.4,wh]].forEach(a=>{const s=new THREE.Mesh(new THREE.SphereGeometry(.35,32,16),a[1]);s.position.y=a[0]*2;cap.add(s)});cap.add(c1,c2);cap.scale.setScalar(1.3);
 const st=new THREE.Group();const arc=new THREE.Mesh(new THREE.TorusGeometry(.9,.07,16,48,Math.PI*1.3),m(0x5b8fd6));arc.rotation.z=Math.PI*1.35;const ch=new THREE.Mesh(new THREE.TorusGeometry(.32,.12,16,32),m(0xc9d6d3,{metalness:.8}));ch.position.set(0,-1,0);st.add(arc,ch);
 const pts=[];[[-2,0],[-1,0],[-.7,.2],[-.4,-.3],[0,1.2],[.4,-.9],[.7,.1],[1,0],[2,0]].forEach(p=>pts.push(new THREE.Vector3(p[0]*.7,p[1]*.7,0)));
 const hb=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),80,.05,8),tl);
 const O=[[cross,3.2,1.3,.6],[cap,-3.4,2.4,.7],[st,3.3,3.6,.6],[hb,-2.6,4.8,.7],[cross.clone(),-3.3,6.2,.6],[cap.clone(),3.4,7.4,.7]];
 O.forEach(o=>S.add(o[0]));
 const rs=()=>{R.setSize(innerWidth,innerHeight,false);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()};rs();addEventListener('resize',rs);
 const clk=new THREE.Clock();(function f(){requestAnimationFrame(f);const t=clk.getElapsedTime(),a=scrollY/innerHeight,k=innerWidth<860?.45:1;
  O.forEach((o,i)=>{const g=o[0];g.position.set(o[1]*k,(o[2]-a)*6.63*o[3]+Math.sin(t+i)*.15,0);const sp=RM?0:1;g.rotation.y=t*.5*sp+a*1.5;g.rotation.x=Math.sin(t*.6+i)*.3*sp+a*.4});
  R.render(S,C)})();
 const gl=$('#gl');ScrollTrigger.create({trigger:'#about',start:'top 85%',onEnter:()=>gsap.to(gl,{opacity:1,duration:1}),onLeaveBack:()=>gsap.to(gl,{opacity:0,duration:.6})});
}catch(e){console.warn('3D unavailable',e)}
