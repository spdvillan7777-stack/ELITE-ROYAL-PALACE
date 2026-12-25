const $=id=>document.getElementById(id);
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x21151c);
const host=$('scene');
const camera=new THREE.PerspectiveCamera(68,1,.1,600);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.6)); renderer.shadowMap.enabled=true;
renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.outputColorSpace=THREE.SRGBColorSpace;
host.appendChild(renderer.domElement);
const gold=new THREE.MeshStandardMaterial({color:0xd4a34d,metalness:.65,roughness:.27});
const marble=new THREE.MeshStandardMaterial({color:0x292329,roughness:.25,metalness:.18});
const cream=new THREE.MeshStandardMaterial({color:0xf0d9af,roughness:.6});
const velvet=new THREE.MeshStandardMaterial({color:0x641c32,roughness:.85});
const facade=new THREE.MeshStandardMaterial({color:0xbca17d,roughness:.65});
const glow=new THREE.MeshStandardMaterial({color:0xffe0a1,emissive:0xffa63c,emissiveIntensity:1.4});
function mesh(geo,mat,x,y,z,parent=scene){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function box(x,y,z,a,b,c,mat,p=scene){return mesh(new THREE.BoxGeometry(a,b,c),mat,x,y,z,p);}
function cyl(x,y,z,a,b,h,mat,p=scene){return mesh(new THREE.CylinderGeometry(a,b,h,24),mat,x,y,z,p);}
box(0,-.12,0,16,.24,22,marble); box(0,5.2,0,16,.25,22,cream);
for(const x of [-8,8]){box(x,.55,0,.25,1.1,22,velvet);box(x,4.65,0,.25,1.1,22,velvet);}box(0,2.6,-11,16,5.2,.25,velvet);// Front wall with an actual doorway, not a solid wall.
for(const x of [-4.8,4.8]){box(x,.55,11,6.4,1.1,.25,velvet);box(x,4.65,11,6.4,1.1,.25,velvet);}
box(0,4.25,11,3.2,1.9,.25,velvet);
const doors=[];
for(const side of [-1,1]){
 const hinge=new THREE.Group();hinge.position.set(side*1.55,0,11.05);scene.add(hinge);doors.push(hinge);
 const cx=-side*.77;
 box(cx,1.65,0,1.52,3.3,.16,marble,hinge);
 box(cx,1.65,.10,1.30,2.95,.06,gold,hinge);
 box(cx,1.65,.15,1.16,2.78,.06,velvet,hinge);
 cyl(-side*1.30,1.5,.26,.045,.045,.65,gold,hinge);
 box(side*1.7,1.8,11.18,.24,3.6,.32,gold);
}
box(0,3.55,11.2,3.7,.25,.4,gold);
// Exterior forecourt, entry path, illuminated sign and landscaped garden.
const grass=new THREE.MeshStandardMaterial({color:0x294b32,roughness:1});
const leaf=new THREE.MeshStandardMaterial({color:0x426b39,roughness:.9});
const bark=new THREE.MeshStandardMaterial({color:0x67452d,roughness:1});
box(0,-.24,17,34,.3,15,grass);box(0,-.06,16,4,.12,10,marble);
for(const side of [-1,1]){
 box(side*2.12,.02,16,.08,.08,10,gold);
 for(let k=0;k<4;k++){
  const x=side*(5.2+(k%2)*2.4),z=13.3+k*2.1;
  cyl(x,.85,z,.16,.23,1.7,bark);
  mesh(new THREE.SphereGeometry(1.05,16,12),leaf,x,2,z);
  mesh(new THREE.SphereGeometry(.65,14,10),leaf,x+.5,2.5,z);
 }
 for(let k=0;k<12;k++){
  const x=side*(2.7+(k%3)*.55),z=12.3+Math.floor(k/3)*1.65;
  cyl(x,.18,z,.035,.035,.36,leaf);
  mesh(new THREE.SphereGeometry(.16,10,8),new THREE.MeshStandardMaterial({color:k%2?0xe88ba4:0xf5c45d}),x,.4,z);
 }
 for(let k=0;k<4;k++){
  const x=side*2.3,z=12.7+k*2.1;
  cyl(x,.35,z,.055,.07,.7,gold);mesh(new THREE.SphereGeometry(.13,12,10),glow,x,.76,z);
 }
}
const signCanvas=document.createElement('canvas');signCanvas.width=1024;signCanvas.height=256;
const ctx=signCanvas.getContext('2d');ctx.fillStyle='#21130d';ctx.fillRect(0,0,1024,256);ctx.strokeStyle='#e8bd66';ctx.lineWidth=12;ctx.strokeRect(10,10,1004,236);ctx.fillStyle='#ffe1a0';ctx.textAlign='center';ctx.font='bold 90px Georgia';ctx.fillText('ELITE RESTAURANT',512,120);ctx.font='36px Georgia';ctx.fillText('ROYAL PALACE',512,190);
const signTex=new THREE.CanvasTexture(signCanvas);signTex.colorSpace=THREE.SRGBColorSpace;
const signMat=new THREE.MeshStandardMaterial({map:signTex,emissiveMap:signTex,emissive:0xffffff,emissiveIntensity:.65});
box(0,4.35,11.22,7.4,1.55,.22,gold);mesh(new THREE.PlaneGeometry(7.1,1.4),signMat,0,4.35,11.35);
// Warm entrance glazing and a visible WELCOME SIR greeting plaque.
const entranceGlass=new THREE.MeshPhysicalMaterial({color:0x8ecbd8,transparent:true,opacity:.42,roughness:.12,metalness:.18});
for(const x of [-6.3,-4.7,4.7,6.3]){box(x,2.25,11.18,1.05,2.9,.12,gold);box(x,2.25,11.27,.82,2.62,.08,entranceGlass);box(x,2.25,11.33,.035,2.55,.035,glow);}
const welcomeCanvas=document.createElement('canvas');welcomeCanvas.width=640;welcomeCanvas.height=180;const wc=welcomeCanvas.getContext('2d');wc.fillStyle='#21130d';wc.fillRect(0,0,640,180);wc.strokeStyle='#e8bd66';wc.lineWidth=10;wc.strokeRect(6,6,628,168);wc.fillStyle='#ffe1a0';wc.font='bold 78px Georgia';wc.textAlign='center';wc.textBaseline='middle';wc.fillText('WELCOME SIR',320,94);const welcomeTex=new THREE.CanvasTexture(welcomeCanvas);welcomeTex.colorSpace=THREE.SRGBColorSpace;mesh(new THREE.PlaneGeometry(3.2,.9),new THREE.MeshBasicMaterial({map:welcomeTex}),-3.4,1.9,11.38);

for(const x of [-6,-4,4,6]){box(x,2.3,11.18,.95,3.1,.15,gold);box(x,2.3,11.28,.77,2.85,.12,marble);}
// City skyline and parking court
const citySceneryStart=scene.children.length;
const cityMats=[0x526078,0x75566a,0x466b70,0x806448,0x675b87,0x3f705b,0x8a5550,0x777b85,0x9a7658,0x49627f].map(color=>new THREE.MeshStandardMaterial({color,roughness:.82}));
const windowMat=new THREE.MeshStandardMaterial({color:0xffdc91,emissive:0xffa43b,emissiveIntensity:.7});
// A broad 360-degree city grid: varied blocks, towers, lit windows and rooftop details.
const citySnowCaps=[];
let buildingIndex=0;
for(let gx=-5;gx<=5;gx++)for(let gz=-5;gz<=5;gz++){
 const x=gx*23+11.5+(gz%2)*2.5, z=gz*24;
 if(Math.abs(x)<28 && Math.abs(z)<29)continue;
 if(Math.abs(z-39)<14)continue; // keep the main avenue clear
 const h=9+((buildingIndex*13+Math.abs(gx*7+gz*11))%29), w=8+(buildingIndex%3)*1.6, d=8+((buildingIndex+1)%3)*1.5;
 const mat=cityMats[buildingIndex%cityMats.length];
 box(x,h/2,z,w,h,d,mat);box(x,h+.12,z,w+.25,.24,d+.25,gold);
 const snowCap=box(x,h+.29,z,w+.35,.12,d+.35,cream);snowCap.visible=false;citySnowCaps.push(snowCap);
 for(let y=2;y<h-1;y+=1.65){
  for(let j=-2;j<=2;j++){
   box(x+j*w*.17,y,z-d/2-.045,w*.105,.82,.07,windowMat);
   box(x+j*w*.17,y,z+d/2+.045,w*.105,.82,.07,windowMat);
  }
  for(let j=-2;j<=2;j++){
   box(x-w/2-.045,y,z+j*d*.17,.07,.82,d*.105,windowMat);
   box(x+w/2+.045,y,z+j*d*.17,.07,.82,d*.105,windowMat);
  }
 }
 // balconies, roof equipment and glowing crown lights
 for(let yy=3;yy<h-1;yy+=3.3)box(x,yy,z-d/2-.32,w*.9,.12,.42,gold);
 box(x,h+.35,z,w*.42,.45,d*.42,cityMats[(buildingIndex+3)%cityMats.length]);
 const beacon=mesh(new THREE.SphereGeometry(.18,8,6),glow,x,h+.75,z);beacon.castShadow=false;
 buildingIndex++;
}
const cityScenery=scene.children.slice(citySceneryStart);
// A connected city road grid continues beyond the restaurant in every direction.
const cityRoadMat=new THREE.MeshStandardMaterial({color:0x242a31,roughness:1,metalness:0});
for(let gx=-4;gx<=4;gx++){
 const rx=gx*23;
 box(rx,-.13,0,5.4,.12,270,cityRoadMat);
 for(let z=-125;z<=125;z+=18){box(rx,-.055,z, .16,.025,5.2,glow);}
}
for(let gz=-5;gz<=5;gz++){
 const rz=gz*24-12;
 box(0,-.13,rz,260,.12,5.4,cityRoadMat);
 for(let x=-120;x<=120;x+=18){box(x,-.055,rz,5.2,.025,.16,glow);}
}
box(0,-.25,27,65,.2,9,marble);
// Wide multi-lane main road in front of the restaurant.
const roadMat=new THREE.MeshStandardMaterial({color:0x252a30,roughness:1,metalness:0});
box(0,-.19,39,100,.16,15,roadMat);
for(let x=-48;x<50;x+=8)box(x,-.095,39,.0+4,.025,.12,glow);
// Raised sidewalks, crossings and warm street lamps around the busy road.
box(0,-.02,30.8,100,.18,1.2,cream);
box(0,-.02,47.1,100,.18,1.2,cream);
for(let x=-44;x<=44;x+=8){
 box(x,-.08,32.2,.9,.025,5.2,cream);
 const pole=cyl(x,2.5,31.7,.07,.09,5,gold);pole.castShadow=true;
 box(x,5.05,31.7,.55,.12,.7,glow);
 const lamp=new THREE.PointLight(0xffd18b,9,9,2);lamp.position.set(x,4.9,31.7);scene.add(lamp);
}

const carPaint=[0x87313c,0x385c84,0xb9b5aa,0x272d37].map(color=>new THREE.MeshStandardMaterial({color,metalness:.55,roughness:.25}));
const glass=new THREE.MeshStandardMaterial({color:0x243b4a,metalness:.55,roughness:.2});
const rubber=new THREE.MeshStandardMaterial({color:0x17171a});
// Removed the decorative cars directly in front of the entrance so no car appears as the doors open. Road traffic and side parking remain.
// Wall fountain, basin and water streams
const water=new THREE.MeshStandardMaterial({color:0x53a8bd,metalness:.35,roughness:.18,transparent:true,opacity:.8});
box(-6,1.4,12.1,3.1,2.8,.35,gold);box(-6,1.4,12.32,2.8,2.5,.16,marble);
box(-6,.22,12.9,3.3,.44,1.4,gold);box(-6,.46,12.9,3,.08,1.15,water);
for(let j=0;j<3;j++)box(-6,2.15-j*.7,12.55,2.35,.09,.38,gold);
const streams=[];for(let i=0;i<30;i++){let x=-7.15+i*.078;const m=box(x,1.3,12.68,.045,1.65,.035,water);streams.push(m);}
// Busy street traffic: cars, bikes and a delivery lorry move along the main road.
const traffic=[];
function makeVehicle(type,x,z,direction,speed,color,axis='x'){
 const g=new THREE.Group();g.position.set(x,.02,z);g.rotation.y=axis==='z'?(direction>0?Math.PI/2:-Math.PI/2):(direction>0?Math.PI:0);scene.add(g);
 const paint=new THREE.MeshStandardMaterial({color,metalness:.35,roughness:.35});
 if(type==='lorry'){box(0,.75,0,2.3,1.25,4.2,paint,g);box(0,1.8,.25,2.2,1,1.45,glass,g);}
 else if(type==='bike'){box(0,.58,0,.42,.55,1.55,paint,g);cyl(0,.34,-.62,.34,.34,.16,rubber,g).rotation.z=Math.PI/2;cyl(0,.34,.62,.34,.34,.16,rubber,g).rotation.z=Math.PI/2;box(0,1.05,-.05,.32,.55,.35,cream,g);}
 else{box(0,.55,0,1.75,.65,3.2,paint,g);box(0,1.02,.1,1.48,.55,1.65,glass,g);}
 if(type!=='bike')for(const dx of [-.92,.92])for(const dz of [-1.05,1.05]){const w=cyl(dx,.3,dz,.31,.31,.16,rubber,g);w.rotation.z=Math.PI/2;}
 traffic.push({g,speed,direction,type,axis,origin:axis==='x'?x:z});
}
for(let i=0;i<7;i++)makeVehicle('car',-38+i*12,35,1,.075+(i%3)*.018,carPaint[i%4].color.getHex());
for(let i=0;i<5;i++)makeVehicle('car',38-i*14,43,-1,.07+(i%2)*.02,carPaint[(i+1)%4].color.getHex());
makeVehicle('bike',-28,37,1,.13,0xd6a12c);makeVehicle('bike',22,41,-1,.12,0x3e6a9a);makeVehicle('lorry',-44,35,1,.045,0x9b4b35);
// Traffic is confined to the two lanes of the main road, outside the hotel.
// Larger covered parking garage tucked beneath the restaurant's side podium.
const parkingDeck=new THREE.MeshStandardMaterial({color:0x34343a,roughness:.9});
box(-25,3.1,18,36,.35,27,parkingDeck);box(-25,5.9,18,36,.28,27,facade);
for(const x of [-42,-36,-30,-24,-18,-12,-8])box(x,4.5,4.45,.16,2.5,.16,gold);
for(let row=0;row<4;row++)for(let i=0;i<10;i++){
 const x=-41+i*3.35,z=7+row*6.1;const g=new THREE.Group();g.position.set(x,.22,z);scene.add(g);const paint=carPaint[(i+row)%carPaint.length];
 box(0,.55,0,1.65,.62,2.85,paint,g);box(0,.98,.05,1.36,.48,1.42,glass,g);
 for(const dx of [-.84,.84])for(const dz of [-.88,.88]){const w=cyl(dx,.3,dz,.27,.27,.14,rubber,g);w.rotation.z=Math.PI/2;}
 box(0,.08,0,2.15,.08,3.55,gold,g);
}
// Parking entrance arrows and illuminated P sign.
box(-25,.18,34,34,.12,2.2,marble);box(-25,2.1,4.3,2.5,1.2,.18,gold);
// Sun and moon are visible in the outdoor sky.
const sunMat=new THREE.MeshBasicMaterial({color:0xffe19a,fog:false});
const moonMat=new THREE.MeshBasicMaterial({color:0xdde8ff,fog:false});
const sun=mesh(new THREE.SphereGeometry(2.2,24,16),sunMat,-9,12,4);
const moon=mesh(new THREE.SphereGeometry(1.7,24,16),moonMat,9,13,4);moon.visible=false;
// Large soft cloud banks; monsoon rain falls from the clouds across the city.
const cloudGroup=new THREE.Group();scene.add(cloudGroup);
const cloudMat=new THREE.MeshStandardMaterial({color:0xe2e7eb,roughness:1,transparent:true,opacity:.88});
for(let i=0;i<18;i++){const cg=new THREE.Group();const x=(i%6-2.5)*34,z=-85+Math.floor(i/6)*82,y=38+(i%4)*3;for(let j=0;j<5;j++){const puff=mesh(new THREE.SphereGeometry(4.2+(j%2)*1.2,12,8),cloudMat,(j-2)*3.5,(j%2)*1.2,0,cg);puff.scale.y=.55;}cg.position.set(x,y,z);cloudGroup.add(cg);}
const starMat=new THREE.MeshBasicMaterial({color:0xffffff});const stars=[];
for(let i=0;i<260;i++){const st=mesh(new THREE.SphereGeometry(.16+Math.random()*.12,6,4),starMat,(Math.random()-.5)*230,48+Math.random()*55,-100+Math.random()*200);st.visible=false;stars.push(st);}
// A small passenger plane crosses the night sky with blinking navigation lights.
const plane=new THREE.Group();scene.add(plane);
const planeMat=new THREE.MeshStandardMaterial({color:0xe5e8ec,metalness:.35,roughness:.4});
box(0,0,0,.55,.55,5.2,planeMat,plane);box(0,.05,0,9,.12,1.15,planeMat,plane);box(0,.55,2,3.1,.1,.65,planeMat,plane);box(0,.15,-2.25,2.2,.1,.7,planeMat,plane);
const planeRed=new THREE.PointLight(0xff3333,5,9);planeRed.position.set(-4.4,0,0);plane.add(planeRed);const planeGreen=new THREE.PointLight(0x33ff88,5,9);planeGreen.position.set(4.4,0,0);plane.add(planeGreen);
plane.position.set(-100,62,-75);plane.rotation.y=Math.PI/2;

const skyLight=new THREE.DirectionalLight(0xffe0a1,2);skyLight.position.set(-10,18,25);scene.add(skyLight);
let season='summer';const weather=[];const weatherMat=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.78});
// Weather particles cover the whole visible city, not only the restaurant entrance.
for(let i=0;i<1100;i++){const m=mesh(new THREE.SphereGeometry(.055,5,4),weatherMat,0,0,0);m.castShadow=false;weather.push({m,x:Math.random()*240-120,z:Math.random()*260-130,y:Math.random()*55+5});m.visible=false;}
const snowGround=box(0,-.205,0,260,.025,280,new THREE.MeshStandardMaterial({color:0xe8f0f5,roughness:1}));snowGround.visible=false;
const cityGround=box(0,-.24,0,260,.025,280,new THREE.MeshStandardMaterial({color:0x405344,roughness:1}));
function setSeason(s){season=s;snowGround.visible=s==='winter';cityGround.material.color.setHex(s==='spring'?0x56734b:s==='winter'?0x7d8b91:s==='monsoon'?0x35454b:0x405344);citySnowCaps.forEach(cap=>cap.visible=s==='winter');cityRoadMat.roughness=s==='monsoon'?.22:1;cityRoadMat.metalness=s==='monsoon'?.22:0;roadMat.roughness=s==='monsoon'?.2:1;roadMat.metalness=s==='monsoon'?.25:0;weatherMat.color.setHex(s==='monsoon'?0x9ac8e0:s==='winter'?0xf4fbff:0xffffff);weather.forEach(({m})=>{m.visible=s==='winter'||s==='monsoon';m.scale.set(.9,s==='monsoon'?18:1.4,.9);});cloudGroup.visible=!night;cloudGroup.children.forEach(c=>c.visible=true);updateSky();}
function updateSky(){scene.background.setHex(night?0x101a38:season==='monsoon'?0x718699:season==='winter'?0xbad7e9:season==='spring'?0x9bc8dd:0x87bce0);sun.visible=!night&&season!=='monsoon';moon.visible=night;stars.forEach(st=>st.visible=night);plane.visible=night;cloudGroup.visible=!night;skyLight.intensity=night?.25:season==='monsoon'?.7:season==='winter'?1.15:1.8;skyLight.color.setHex(night?0x9bbaff:0xffe0a1);}
$('summer').onclick=()=>setSeason('summer');$('winter').onclick=()=>setSeason('winter');$('monsoon').onclick=()=>setSeason('monsoon');$('spring').onclick=()=>setSeason('spring');
const porch=new THREE.PointLight(0xffce83,65,16,2);porch.position.set(0,4.7,13);scene.add(porch);

for(let z=-9;z<=9;z+=3){for(const x of [-7.75,7.75]){cyl(x,2.5,z,.18,.24,5,gold);cyl(x,.18,z,.34,.34,.35,gold);cyl(x,4.85,z,.34,.34,.3,gold);box(x,2.7,z+1.4,.1,3.5,2.25,marble);}}
for(let x=-6;x<=6;x+=3){box(x,2.7,-10.8,2.5,3.8,.12,marble);box(x,4.6,-10.65,2.6,.08,.12,gold);}
for(const x of [-4,0,4]){cyl(x,4.85,-2,.045,.045,.7,gold);const ring=mesh(new THREE.TorusGeometry(.75,.06,12,40),gold,x,4.45,-2);ring.rotation.x=Math.PI/2;for(let i=0;i<10;i++){const a=i*Math.PI/5;mesh(new THREE.SphereGeometry(.12,12,10),glow,x+.75*Math.cos(a),4.3,-2+.75*Math.sin(a));}}
const ambient=new THREE.HemisphereLight(0xffe7c4,0x412938,1.6);scene.add(ambient);
const lights=[];for(const z of [-7,0,7]){const l=new THREE.PointLight(0xffcb84,75,18,2);l.position.set(0,4.4,z);scene.add(l);lights.push(l);}
const tops=[]; const indicators=[]; const tableTopById={}; const tableIndicatorById={}; const tablePlaques=[];
const plaqueFree=(()=>{const c=document.createElement('canvas');c.width=512;c.height=160;const q=c.getContext('2d');q.fillStyle='#20171a';q.fillRect(0,0,512,160);q.strokeStyle='#50e58d';q.lineWidth=12;q.strokeRect(6,6,500,148);q.fillStyle='#50e58d';q.font='bold 66px Arial';q.textAlign='center';q.textBaseline='middle';q.fillText('FREE',256,82);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
const plaqueBooked=(()=>{const c=document.createElement('canvas');c.width=512;c.height=160;const q=c.getContext('2d');q.fillStyle='#20171a';q.fillRect(0,0,512,160);q.strokeStyle='#ff6262';q.lineWidth=12;q.strokeRect(6,6,500,148);q.fillStyle='#ff6262';q.font='bold 66px Arial';q.textAlign='center';q.textBaseline='middle';q.fillText('BOOKED',256,82);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;})();
// Keep the central entrance walkway clear: move the front-centre table away from the doorway.
const diningPositions=[[-5.1,8],[0,4.5],[5.1,8],[-5.1,2],[5.1,2],[-5.1,-4],[0,-4],[5.1,-4]];
function addDiningTable(id,x,y,z){
 const group=new THREE.Group();group.position.set(x,y,z);scene.add(group);
 const top=cyl(0,1,0,1.0,1.0,.16,cream,group);top.userData.table=id;tops.push(top);tableTopById[id]=top;
 const im=new THREE.MeshStandardMaterial({color:0x999999,emissive:0x222222});
 const ring=mesh(new THREE.TorusGeometry(1.04,.065,10,40),im,0,1.1,0,group);ring.rotation.x=Math.PI/2;ring.userData.table=id;indicators[id-1]=im;tableIndicatorById[id]=im;
 cyl(0,.52,0,.16,.24,.9,gold,group);cyl(0,.08,0,.55,.6,.12,gold,group);
 for(let j=0;j<4;j++){const a=j*Math.PI/2,cx=Math.sin(a)*1.38,cz=Math.cos(a)*1.38;const chair=new THREE.Group();chair.position.set(cx,0,cz);chair.rotation.y=a;group.add(chair);box(0,.57,0,.68,.18,.68,velvet,chair);box(0,1.02,.3,.68,.85,.15,velvet,chair);for(const xx of [-.25,.25])for(const zz of [-.25,.25])cyl(xx,.28,zz,.03,.04,.55,gold,chair);}
 const sign=mesh(new THREE.PlaneGeometry(.8,.24),new THREE.MeshBasicMaterial({map:plaqueFree,side:THREE.DoubleSide}),x,y+1.58,z+1.0);tablePlaques[id-1]=sign;
}
for(let f=1;f<=4;f++){const y=[0,5.3,8.55,11.8][f-1];diningPositions.forEach(([x,z],i)=>addDiningTable((f-1)*8+i+1,x,y,z));}
const floorWindowGlass=new THREE.MeshPhysicalMaterial({color:0x9fd7e8,transparent:true,opacity:.34,roughness:.08,metalness:.18,side:THREE.DoubleSide});
// Three upper dining floors above the ground-floor dining hall.
const roofMat=new THREE.MeshStandardMaterial({color:0x33242b,roughness:.4});
const balconyGlass=new THREE.MeshStandardMaterial({color:0x96b9c2,transparent:true,opacity:.38,metalness:.2});
for(let floor=1;floor<=3;floor++){
 const y=5.3+(floor-1)*3.25;
 box(0,y+.12,0,16.6,.24,22.5,gold);
 // Window openings: solid sills and lintels only, with a clear side landing.
 for(const z of [-10.9,10.9]){
  box(0,y+.42,z,16,.6,.2,facade);box(0,y+3.02,z,16,.35,.2,facade);
 }
 for(const side of [-1,1]){
  box(side*7.9,y+.42,-1.3,.2,.6,19.4,facade);
  box(side*7.9,y+3.02,-1.3,.2,.35,19.4,facade);
 }
 box(0,y+.26,0,15.7,.08,21.7,marble);
 for(const x of [-6,-3,0,3,6]){
  box(x,y+1.65,11.08,2.1,2.55,.08,floorWindowGlass);
  for(const dx of [-1.05,0,1.05])box(x+dx,y+1.65,11.13,.06,2.55,.08,gold);
  for(const dy of [.38,2.92])box(x,y+dy,11.13,2.15,.07,.08,gold);
 }
 for(const x of [-7.8,7.8])box(x,y+1.6,11.3,.32,3.1,.32,glow);
}
// Panoramic windows on dining floors 1–4.
function addSideWindows(y){
 for(const side of [-1,1])for(const z of [-8,-4,0,4,8]){
  for(const dz of [-1.15,1.15])box(side*8.16,y+1.7,z+dz,.13,2.65,.08,gold);
  for(const dy of [-1.3,1.3])box(side*8.16,y+1.7+dy,z,.13,.08,2.35,gold);
  box(side*8.24,y+1.7,z,.07,2.42,2.12,floorWindowGlass);
  box(side*8.29,y+1.7,z,.05,2.42,.055,gold);
 }
}
// Ground-floor front windows beside the entrance, plus side windows on every dining level.
for(const x of [-6.1,-3.25,3.25,6.1]){
 for(const dx of [-1.1,1.1])box(x+dx,2.65,11.17,.08,2.65,.14,gold);
 for(const dy of [-1.3,1.3])box(x,2.65+dy,11.17,2.25,.08,.14,gold);
 box(x,2.65,11.08,2.04,2.42,.07,floorWindowGlass);
 box(x,2.65,11.02,.055,2.42,.05,gold);
}
for(const y of [0,5.3,8.55,11.8])addSideWindows(y);
const roofY=15.08;
const roofPanels=new THREE.Group();scene.add(roofPanels);
const roofLeft=box(-4.25,roofY,0,8.5,.28,23,roofMat,roofPanels);
const roofRight=box(4.25,roofY,0,8.5,.28,23,roofMat,roofPanels);


box(0,roofY+.16,11.5,17,.13,.2,glow);
box(0,roofY+1.1,11.35,16.6,.09,.1,gold);
box(0,roofY+.6,11.35,16.4,.85,.05,balconyGlass);
for(const side of [-1,1]){
 box(side*8.25,roofY+1.1,0,.1,.09,22.5,gold);
 box(side*8.25,roofY+.6,0,.05,.85,22.5,balconyGlass);
}
// Panoramic glass elevator shaft replacing all stairs.
const playFloorY=18.8;
const levels=[0,0,5.42,8.67,11.92,18.8];
const liftGlass=new THREE.MeshPhysicalMaterial({color:0x9ed7e7,transparent:true,opacity:.16,roughness:.08,metalness:.15,side:THREE.DoubleSide});
const liftFrame=new THREE.MeshStandardMaterial({color:0xc69a4f,metalness:.75,roughness:.22});
const liftX=10.55,liftZ=1.2;
for(const x of [liftX-1.65,liftX+1.65])for(const z of [liftZ-1.65,liftZ+1.65]){
 const post=cyl(x,11.5,z,.12,.12,23,liftFrame);post.castShadow=true;
}
for(const y of [0,5.3,8.55,11.8,15.08,17,playFloorY,playFloorY+4.2]){
 box(liftX,y,liftZ,3.35,.12,3.35,liftFrame);
 for(const z of [liftZ-1.65,liftZ+1.65])box(liftX,y+1.45,z,3.2,.08,.08,liftFrame);
}
for(const x of [liftX-1.65,liftX+1.65])box(x,11.5,liftZ, .07,23,.07,liftFrame);
for(const z of [liftZ-1.65,liftZ+1.65])box(liftX,11.5,z,3.25,22.95,.045,liftGlass);
for(const x of [liftX-1.65,liftX+1.65])box(x,11.5,liftZ, .045,22.95,3.25,liftGlass);
const liftCabin=new THREE.Group();scene.add(liftCabin);
box(0,.12,0,2.8,.18,2.8,marble,liftCabin);
for(const x of [-1.35,1.35])box(x,1.45,0,.08,2.8,2.7,liftGlass,liftCabin);
box(0,1.45,-1.35,2.7,2.8,.08,liftGlass,liftCabin);
box(0,2.85,0,2.8,.12,2.8,liftFrame,liftCabin);
const liftDoorLeft=new THREE.Group(),liftDoorRight=new THREE.Group();liftCabin.add(liftDoorLeft,liftDoorRight);
box(-.325,1.45,1.34,.65,2.8,.07,liftGlass,liftDoorLeft);box(-.325,1.45,1.39,.035,2.7,.05,liftFrame,liftDoorLeft);
box(.325,1.45,1.34,.65,2.8,.07,liftGlass,liftDoorRight);box(.325,1.45,1.39,.035,2.7,.05,liftFrame,liftDoorRight);

const liftGlow=new THREE.PointLight(0xffd68c,8,8,2);liftGlow.position.set(0,2.5,0);liftCabin.add(liftGlow);
liftCabin.position.set(liftX,0,liftZ);
// Scenic mountain ridge beyond the palace; layered, irregular silhouettes.
const ridgeMats=[0x586b78,0x485e62,0x354e46].map(color=>new THREE.MeshStandardMaterial({color,flatShading:true,roughness:1}));
for(let row=0;row<3;row++)for(let i=0;i<13;i++){
 const x=-90+i*15+(row%2)*7,z=-65+row*12,h=19+((i*13+row*7)%19)-row*3;
 const peak=mesh(new THREE.ConeGeometry(17+row*2,h,5,1),ridgeMats[row],x,h/2-1,z);
 peak.rotation.y=i*.73;
 if(row===0){const cap=mesh(new THREE.ConeGeometry(4.2,h*.22,5),cream,x,h*.89-1,z);cap.rotation.y=i*.73;}
}
// Rooftop LED strips and festoon lights.
const led=new THREE.MeshStandardMaterial({color:0x54e8ff,emissive:0x20bfff,emissiveIntensity:2});
const ledGold=new THREE.MeshStandardMaterial({color:0xffc568,emissive:0xff9b26,emissiveIntensity:2});
for(const x of [-8.15,8.15])box(x,roofY+.3,0,.09,.12,22.7,led);
for(const z of [-11.3,11.3])box(0,roofY+.3,z,16.3,.12,.09,led);
for(let x=-7;x<=7;x+=1){
 box(x,roofY+3.02,-3,.07,.08,10,ledGold);
 for(const z of [-7,-3,1])mesh(new THREE.SphereGeometry(.11,8,6),ledGold,x,roofY+2.88,z);
}
const roofLight=new THREE.PointLight(0x58cfff,35,18,2);roofLight.position.set(0,roofY+2,5);scene.add(roofLight);
// Fifth floor: a separate funky neon PLAY STATION lounge above the four dining floors.
box(0,playFloorY,0,21,.32,23,new THREE.MeshStandardMaterial({color:0x17152b,metalness:.25,roughness:.5}));
for(const x of [-10.4,10.4])box(x,playFloorY+2,0,.25,4,23,facade);
box(0,playFloorY+2,-11.4,21,.25,4,facade);box(0,playFloorY+2,11.4,21,.25,4,facade);
// Panoramic glass windows on the fifth-floor Play Station lounge.
for(const x of [-7,-3.5,0,3.5,7]){
 box(x,playFloorY+2,11.17,2.65,2.65,.14,gold);
 box(x,playFloorY+2,11.08,2.42,2.42,.07,floorWindowGlass);
}
for(const side of [-1,1])for(const z of [-8,-4,0,4,8]){
 box(side*10.42,playFloorY+2,z,.13,2.6,2.4,gold);
 box(side*10.33,playFloorY+2,z,.07,2.38,2.18,floorWindowGlass);
}
const arcadeNeon=new THREE.MeshStandardMaterial({color:0xff42d6,emissive:0xff20c8,emissiveIntensity:2.2});
for(const x of [-10,10])box(x,playFloorY+4.1,0,.12,.12,22,arcadeNeon);
for(const z of [-11,11])box(0,playFloorY+4.1,z,20,.12,.12,led);
const psCanvas=document.createElement('canvas');psCanvas.width=1024;psCanvas.height=256;const psctx=psCanvas.getContext('2d');psctx.fillStyle='#160d2b';psctx.fillRect(0,0,1024,256);psctx.strokeStyle='#ff3bd4';psctx.lineWidth=14;psctx.strokeRect(10,10,1004,236);psctx.fillStyle='#7df9ff';psctx.textAlign='center';psctx.font='bold 112px Arial';psctx.fillText('PLAY STATION',512,164);const psTex=new THREE.CanvasTexture(psCanvas);psTex.colorSpace=THREE.SRGBColorSpace;mesh(new THREE.PlaneGeometry(9,2.25),new THREE.MeshBasicMaterial({map:psTex,transparent:true}),0,playFloorY+3.1,11.28);
for(let i=0;i<8;i++){const x=-7.5+(i%4)*5,z=-5+Math.floor(i/4)*9;box(x,playFloorY+.7,z,2.2,1.4,1.1,marble);box(x,playFloorY+1.5,z-.52,2.2,.15,.08,arcadeNeon);}
// Exterior facade lighting.
for(const x of [-7.5,7.5])for(const z of [-8,2])box(x,roofY+1.55,z,.16,3,.16,gold);
for(const z of [-8,2])box(0,roofY+3.05,z,15.3,.18,.2,gold);
for(let x=-7;x<=7;x+=1)box(x,roofY+3.12,-3,.12,.12,10,gold);

// Lifelike stylised guests and moving waiters, placed on multiple floors.
const skinMat=new THREE.MeshStandardMaterial({color:0xc58a65,roughness:.9});
const serverMat=new THREE.MeshStandardMaterial({color:0xf1eee6,roughness:.85});
const apronMat=new THREE.MeshStandardMaterial({color:0x54202d,roughness:.9});
const trouserMat=new THREE.MeshStandardMaterial({color:0x252936,roughness:.9});
const guestMats=[0x314d70,0x7c3344,0x43634a,0x8a6740].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.85}));
const walkers=[];
function makePerson(x,y,z,server=false,shirtIndex=0,seated=false){
 const g=new THREE.Group();g.position.set(x,y,z);scene.add(g);
 const shirt=server?serverMat:guestMats[shirtIndex%guestMats.length];
 const torso=mesh(new THREE.CapsuleGeometry(.24,.55,4,8),shirt,0,1.18,0,g);torso.scale.set(1,.95,.7);
 mesh(new THREE.SphereGeometry(.19,12,10),skinMat,0,1.78,0,g);
 // Hair, neck, arms, hands and legs.
 mesh(new THREE.SphereGeometry(.195,12,8),trouserMat,0,1.88,-.025,g).scale.set(1,.48,1);
 cyl(0,1.55,0,.07,.07,.13,skinMat,g);
 const limbs=[];
 for(const side of [-1,1]){
  const arm=new THREE.Group();arm.position.set(side*.28,1.43,0);g.add(arm);
  const upper=mesh(new THREE.CylinderGeometry(.075,.09,.48,8),shirt,0,-.22,0,arm);
  const hand=mesh(new THREE.SphereGeometry(.075,8,6),skinMat,0,-.48,.02,arm);limbs.push(arm);
  const leg=new THREE.Group();leg.position.set(side*.12,seated?.78:.82,seated?.12:0);g.add(leg);
  if(seated){
   leg.rotation.x=Math.PI/2;
   mesh(new THREE.CylinderGeometry(.085,.10,.58,8),trouserMat,0,-.22,0,leg);
   mesh(new THREE.BoxGeometry(.16,.10,.28),marble,0,-.52,.07,leg);
  }else{
   mesh(new THREE.CylinderGeometry(.085,.10,.55,8),trouserMat,0,-.25,0,leg);
   mesh(new THREE.BoxGeometry(.16,.10,.28),marble,0,-.55,.07,leg);
  }
  limbs.push(leg);
 }
 if(server){
  box(0,1.1,.19,.34,.58,.035,apronMat,g);
  // Serving tray held out in one hand with a few covered dishes.
  const tray=mesh(new THREE.CylinderGeometry(.29,.29,.035,20),gold,.48,1.22,.12,g);
  for(let i=0;i<3;i++)mesh(new THREE.SphereGeometry(.09,10,8),cream,.36+i*.12,1.31,.12,g);
  g.userData.tray=tray;
 }
 walkers.push({g,limbs,server,phase:Math.random()*6.28,baseY:y,route:null});return g;
}
// Guests sit beside dining tables, not in the entrance or walking aisles.
// Each seated guest is positioned at a chair around a real table.
for(const [x,z,shade] of [[1.38,4.5,0],[-3.72,2,1],[6.48,2,2],[-6.48,-4,3],[1.38,-4,1],[6.48,-4,0]]){
 const guest=makePerson(x,0,z,false,shade,true);guest.rotation.y=Math.PI;
}
for(const floorY of [5.3,8.55,11.8]){
 for(const [x,z,shade] of [[-3.72,8,1],[6.48,-4,2]]){
  const guest=makePerson(x,floorY,z,false,shade,true);guest.rotation.y=Math.PI;
 }
}
// Waiters use the side service aisles. The centre entrance and guest tables stay clear.
for(const side of [-1,1]){
 makePerson(side*6.35,0,-5,true,0);
 const w=walkers[walkers.length-1];w.route=[[side*6.35,-5],[side*6.35,-1],[side*6.35,5],[side*6.35,-5]];w.routeIndex=1;w.target=w.route[0];
}
// One waiter per upper dining floor, walking only along the side aisle.
for(const level of [5.3,8.55,11.8,playFloorY]){
 for(const side of [-1,1]){
  makePerson(side*6.45,level, -5,true,side===-1?0:1);
  const w=walkers[walkers.length-1];w.route=[[side*6.45,-5],[side*6.45,0],[side*6.45,6],[side*6.45,-5]];w.routeIndex=1;w.target=w.route[0];
 }
}

let yaw=0,pitch=0,fov=68,night=false;camera.position.set(0,1.7,21);camera.rotation.order='YXZ';
function resize(){const w=host.clientWidth,h=host.clientHeight;renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix();}new ResizeObserver(resize).observe(host);resize();
const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
let table360=null, hotelOrbit=null;
function setCityVisible(visible){cityScenery.forEach(o=>o.visible=visible);}

function openTable360(id){
 hotelOrbit=null;setCityVisible(true);
 if(id===33)return;
 const target=new THREE.Vector3();tableTopById[id].getWorldPosition(target);target.y+=.75;
 const floor=Math.ceil(id/8);$('table360Title').textContent='TABLE '+(((id-1)%8)+1)+' · FLOOR '+floor+' · 360° VIEW';
 $('table360Info').textContent='Drag the scene to look around. The camera slowly rotates automatically.';
 $('table360Panel').hidden=false;table360={target,angle:0,radius:4.6,height:1.55};travel=null;
}
function closeTable360(){table360=null;$('table360Panel').hidden=true;}
$('closeTable360').addEventListener('click',closeTable360);
function pick(e){const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(tops);if(hit.length){const id=hit[0].object.userData.table;selectTable(id);openTable360(id);}}
let drag=null,moved=false;
host.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};moved=false;host.setPointerCapture(e.pointerId);});
host.addEventListener('pointermove',e=>{if(!drag)return;let dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.abs(dx)+Math.abs(dy)>2)moved=true;if(hotelOrbit){hotelOrbit.auto=false;$('orbitPause').textContent='Play orbit';hotelOrbit.angle-=dx*.008;hotelOrbit.height=Math.max(12,Math.min(42,hotelOrbit.height+dy*.06));}else{yaw-=dx*.005;pitch=Math.max(-1.2,Math.min(1.2,pitch-dy*.005));}drag={x:e.clientX,y:e.clientY};});
host.addEventListener('pointerup',e=>{if(drag&&!moved)pick(e);drag=null;});host.addEventListener('pointercancel',()=>drag=null);
function zoom(n){if(hotelOrbit){hotelOrbit.radius=Math.max(30,Math.min(75,hotelOrbit.radius+n*1.5));return;}fov=Math.max(35,Math.min(90,fov+n));camera.fov=fov;camera.updateProjectionMatrix();}
host.addEventListener('wheel',e=>{e.preventDefault();zoom(e.deltaY>0?4:-4);},{passive:false});
$('left').onclick=()=>{if(hotelOrbit)hotelOrbit.angle-=Math.PI/6;else yaw+=Math.PI/6;};$('right').onclick=()=>{if(hotelOrbit)hotelOrbit.angle+=Math.PI/6;else yaw-=Math.PI/6;};$('zoomIn').onclick=()=>zoom(-5);$('zoomOut').onclick=()=>zoom(5);
let walk=[];
let travel=null,doorOpen=0,doorTarget=0;
function go(x,z,open){hotelOrbit=null;setCityVisible(true);walk=[];doorTarget=open?1:0;travel={from:camera.position.clone(),to:new THREE.Vector3(x,1.7,z),start:performance.now()};yaw=0;pitch=0;zoom(68-fov);}
$('enter').onclick=()=>{const welcome=$('managerWelcome');if(!welcome.hidden)return;doorTarget=1;setTimeout(()=>go(0,8.8,true),650);setTimeout(()=>{welcome.hidden=false;$('startSelfTour').focus();},2250);};
$('startSelfTour').onclick=()=>{$('managerWelcome').hidden=true;$('status').textContent='Manager introduction complete. Explore the hotel using the 360° view and floor 1–5 buttons.';};
$('outside').onclick=()=>{doorTarget=1;go(0,21,true);};
function viewFrom(pos,look){hotelOrbit=null;setCityVisible(true);travel={from:camera.position.clone(),to:new THREE.Vector3(...pos),start:performance.now(),look:new THREE.Vector3(...look)};zoom(68-fov);}
$('overview').onclick=()=>{walk=[];travel=null;closeTable360();setCityVisible(false);hotelOrbit={angle:.35,radius:Math.min(75,Math.max(42,32/Math.min(1,camera.aspect))),height:23,auto:true};$('orbitPause').textContent='Pause orbit';$('status').textContent='Hotel 360° · Auto tour. Drag to rotate, use + / − to zoom, or pause the tour.';};
$('orbitPause').onclick=()=>{if(!hotelOrbit){$('overview').click();return;}hotelOrbit.auto=!hotelOrbit.auto;$('orbitPause').textContent=hotelOrbit.auto?'Pause orbit':'Play orbit';};
$('reset').onclick=()=>{doorTarget=0;yaw=0;pitch=0;zoom(68-fov);viewFrom([0,1.7,21],[0,2,0]);};

// Floor selection: the lift opens, carries the camera, then opens at the chosen floor.
let liftRide=null,liftDoorOpen=0,liftDoorTarget=0;
function liftFloor(target){
 const floorY=levels[target];$('floorNo').value=String(target<=4?target:5);if(typeof refreshTables==='function')refreshTables();
 const entry=new THREE.Vector3(liftX,1.7,liftZ+2.9);
 travel={from:camera.position.clone(),to:entry,start:performance.now(),look:new THREE.Vector3(liftX,2,liftZ)};
 travel.done=()=>{liftDoorTarget=1;setTimeout(()=>{liftDoorTarget=0;travel={from:camera.position.clone(),to:new THREE.Vector3(liftX,floorY+1.7,liftZ+.15),start:performance.now(),duration:3200,look:new THREE.Vector3(liftX,floorY+1.7,liftZ-3),liftRide:true};},650);};
 liftCabin.position.y=0;window.currentFloorTarget=floorY;
}
for(let f=1;f<=5;f++)$('floor'+f).onclick=()=>liftFloor(f);
$('focusTable').onclick=()=>{if(!selected){$('status').textContent='Choose a free table first.';return;}const floor=selected===33?5:Math.ceil(selected/8);liftFloor(floor);if(selected!==33){const p=new THREE.Vector3();tableTopById[selected].getWorldPosition(p);setTimeout(()=>{travel={from:camera.position.clone(),to:new THREE.Vector3(p.x,levels[floor]+1.7,p.z+3),start:performance.now(),look:p};},800);}};
$('light').onclick=()=>{night=!night;updateSky();ambient.intensity=night?.45:1.6;lights.forEach(l=>l.intensity=night?40:75);};
$('full').onclick=()=>{if(!document.fullscreenElement)document.querySelector('.tour').requestFullscreen?.();else document.exitFullscreen?.();};
updateSky();
let lastFrame=performance.now();
function animate(){requestAnimationFrame(animate);const frameNow=performance.now(),deltaSeconds=Math.min(.05,(frameNow-lastFrame)/1000);lastFrame=frameNow;const now=frameNow*.001;if(hotelOrbit){if(hotelOrbit.auto&&!drag)hotelOrbit.angle+=deltaSeconds*.18;camera.position.set(Math.sin(hotelOrbit.angle)*hotelOrbit.radius,hotelOrbit.height,Math.cos(hotelOrbit.angle)*hotelOrbit.radius);const d=new THREE.Vector3(0,11,0).sub(camera.position);yaw=Math.atan2(-d.x,-d.z);pitch=Math.atan2(d.y,Math.hypot(d.x,d.z));}if(table360&&!drag){table360.angle+=deltaSeconds*.32;camera.position.set(table360.target.x+Math.sin(table360.angle)*table360.radius,table360.target.y+table360.height,table360.target.z+Math.cos(table360.angle)*table360.radius);const d=table360.target.clone().sub(camera.position);yaw=Math.atan2(-d.x,-d.z);pitch=Math.atan2(d.y,Math.hypot(d.x,d.z));}weather.forEach(({m,x,z,y})=>{if(m.visible){const speed=season==='monsoon'?22:8;m.position.set(x+Math.sin(now*.5+y)*.3,5+((y-now*speed+70)%70),z);}});cloudGroup.position.x=Math.sin(now*.075)*28;cloudGroup.position.z=Math.cos(now*.055)*18;streams.forEach((m,i)=>{m.scale.y=.96+.04*Math.sin(now*5+i);});if(travel){let t=Math.min(1,(performance.now()-travel.start)/(travel.duration||1400));let e=t*t*(3-2*t);camera.position.lerpVectors(travel.from,travel.to,e);if(travel.liftRide)liftCabin.position.y=Math.max(0,camera.position.y-1.7);if(travel.look){const d=travel.look.clone().sub(camera.position);yaw=Math.atan2(-d.x,-d.z);pitch=Math.atan2(d.y,Math.hypot(d.x,d.z));}if(t===1){const done=travel.done,ride=travel.liftRide;travel=null;if(done)done();else if(ride){liftCabin.position.y=window.currentFloorTarget;liftDoorTarget=1;setTimeout(()=>{const exit=new THREE.Vector3(0,window.currentFloorTarget+1.7,8.2);travel={from:camera.position.clone(),to:exit,start:performance.now(),look:new THREE.Vector3(0,window.currentFloorTarget+1.6,3)};setTimeout(()=>{liftDoorTarget=0;},1500);},650);}}}
 doorOpen+=(doorTarget-doorOpen)*.09;doors[0].rotation.y=-doorOpen*1.5;doors[1].rotation.y=doorOpen*1.5;
 liftDoorOpen+=(liftDoorTarget-liftDoorOpen)*.14;liftDoorLeft.position.x=-liftDoorOpen*.67;liftDoorRight.position.x=liftDoorOpen*.67;

 if(plane.visible){plane.position.x+=.13;if(plane.position.x>120)plane.position.x=-120;plane.position.z=-75+Math.sin(now*.12)*12;planeRed.intensity=3+Math.abs(Math.sin(now*4))*5;planeGreen.intensity=3+Math.abs(Math.sin(now*4+1))*5;}
 
 traffic.forEach(v=>{const key=v.axis==='z'?'z':'x';v.g.position[key]+=v.speed*v.direction*(deltaSeconds*60);if(v.g.position[key]>130)v.g.position[key]=-130;if(v.g.position[key]<-130)v.g.position[key]=130;});
 walkers.forEach((w,i)=>{w.phase+=.075;if(w.server)w.limbs.forEach((limb,j)=>{limb.rotation.x=Math.sin(w.phase+(j%2)*Math.PI)*.42;});if(w.route&&w.route.length){
  if(w.target){
   const dx=w.target[0]-w.g.position.x,dz=w.target[1]-w.g.position.z,dist=Math.hypot(dx,dz);
   if(dist>.14){w.g.position.x+=dx/dist*.018;w.g.position.z+=dz/dist*.018;w.g.rotation.y=Math.atan2(dx,dz);}
   else{w.routeIndex=(w.routeIndex||0)%w.route.length;w.target=w.route[w.routeIndex++];}
  }
 }});camera.rotation.set(pitch,yaw,0,'YXZ');renderer.render(scene,camera);}animate();
$('booking').onsubmit=async e=>{e.preventDefault();try{const res=await fetch('/book',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:$('name').value,day:$('day').value,slot:$('slot').value,guests:$('guests').value,table:$('table').value,floor:$('floorNo').value})});const data=await res.json();$('status').textContent=res.ok?'Booking confirmed! ID: '+data.id:data.error;if(res.ok&&data.ticket_url){const a=document.createElement('a');a.href=data.ticket_url;a.textContent=' View booking ticket →';a.style.color='#f0c77e';$('status').appendChild(a);}await refreshTables();}catch(e){$('status').textContent='Server connection failed.';}};
let cart=[];function showCart(){$('cart').textContent=cart.length?cart.map(x=>x.name).join(', ')+' | Total ₹'+cart.reduce((a,x)=>a+x.price,0):'Empty';}
document.querySelectorAll('.add').forEach(b=>b.onclick=()=>{cart.push({id:Number(b.dataset.id),name:b.dataset.name,price:Number(b.dataset.price)});showCart();});$('clear').onclick=()=>{cart=[];showCart();};
let booked=new Set(),selected=0,ready=false,version=0;
function floorTableIds(){const f=Number($('floorNo').value);return f===5?[33]:Array.from({length:8},(_,i)=>(f-1)*8+i+1);}
function populateTableOptions(){const f=Number($('floorNo').value),sel=$('table');sel.replaceChildren();if(f===5){const o=document.createElement('option');o.value='33';o.textContent='PLAY STATION · Fifth floor';sel.appendChild(o);$('guests').max='8';}else{for(const n of floorTableIds()){const o=document.createElement('option');o.value=String(n);o.textContent='Table '+(((n-1)%8)+1)+' · Floor '+f;sel.appendChild(o);}$('guests').max='8';}selected=0;paintTables();}
function selectTable(n){if(!ready){$('status').textContent='Choose a date and time first.';return;}if(booked.has(Number(n))){$('status').textContent='This booking is already reserved.';return;}selected=Number(n);$('table').value=String(n);$('status').textContent=n===33?'Play Station · Floor 5 selected. Fill details and confirm.':'Table '+(((n-1)%8)+1)+' · Floor '+$('floorNo').value+' selected. Fill details and confirm.';paintTables();}
function paintTables(){
 for(let id=1;id<=32;id++){const mat=tableIndicatorById[id];if(!mat)continue;const c=!ready?0x888888:booked.has(id)?0xf04444:0x20db76;mat.color.setHex(c);mat.emissive.setHex(c);mat.emissiveIntensity=selected===id?1.1:.45;const plaque=tablePlaques[id-1];if(plaque){plaque.material.map=ready&&booked.has(id)?plaqueBooked:plaqueFree;plaque.material.needsUpdate=true;}}
 const map=$('tableMap');map.replaceChildren();for(const n of floorTableIds()){const b=document.createElement('button');b.type='button';b.className=!ready?'neutral':booked.has(n)?'occupied':'available';b.textContent=n===33?'PLAY STATION · '+(!ready?'Choose date':booked.has(n)?'Booked':'Free'):'Table '+(((n-1)%8)+1)+' · '+(!ready?'Choose date':booked.has(n)?'Booked':'Free')+(selected===n?' ✓':'');b.disabled=!ready||booked.has(n);b.onclick=()=>selectTable(n);map.appendChild(b);}
}
async function refreshTables(){const v=++version;ready=false;selected=0;populateTableOptions();if(!$('day').value)return;try{const floor=Number($('floorNo').value);const r=await fetch('/availability?'+new URLSearchParams({day:$('day').value,slot:$('slot').value,floor}));if(!r.ok)throw Error();const rows=await r.json();if(v!==version)return;booked=new Set(rows.map(Number));ready=true;if(floor===5&&!booked.has(33)){selected=33;$('table').value='33';}paintTables();}catch(e){if(v===version)$('status').textContent='Availability load failed. Try again.';}}
$('day').min=new Date(Date.now()-new Date().getTimezoneOffset()*60000).toISOString().slice(0,10);
$('day').addEventListener('change',refreshTables);$('slot').addEventListener('change',refreshTables);$('floorNo').addEventListener('change',refreshTables);$('table').addEventListener('change',()=>selectTable(Number($('table').value)));
$('booking').addEventListener('submit',e=>{if(!ready||!selected||booked.has(selected)){e.preventDefault();e.stopImmediatePropagation();$('status').textContent='Select a free table or Play Station booking first.';}},true);
$('bookPlayStation').onclick=()=>{$('floorNo').value='5';refreshTables();$('reserve').scrollIntoView({behavior:'smooth'});};
$('floorNo').addEventListener('change',()=>{const f=Number($('floorNo').value);if(f>=1&&f<=5){} });
populateTableOptions();refreshTables();
setInterval(()=>{if(ready&&!document.hidden){refreshTables();}},10000);
// Procedural 3D food models, each in a separate rotatable scene.
let dishRenderer,dishScene,dishCamera,dishGroup,dishYaw=0,dishPitch=.45,dishZoom=5,dishDrag=null,dishActive=false;
const foodMats={};function foodMat(c){if(!foodMats[c])foodMats[c]=new THREE.MeshStandardMaterial({color:c,roughness:.6});return foodMats[c];}
function foodBall(x,y,z,sx,sy,sz,c){const m=mesh(new THREE.SphereGeometry(1,12,10),foodMat(c),x,y,z,dishGroup);m.scale.set(sx,sy,sz);return m;}
function foodModel(id,model){
 if(dishGroup){dishScene.remove(dishGroup);dishGroup.traverse(o=>{if(o.geometry)o.geometry.dispose();});}
 dishGroup=new THREE.Group();dishScene.add(dishGroup);
 cyl(0,0,0,1.35,1.22,.12,cream,dishGroup);const rim=mesh(new THREE.TorusGeometry(1.22,.025,8,64),gold,0,.08,0,dishGroup);rim.rotation.x=Math.PI/2;
 if(model==='tikka'){for(let i=0;i<6;i++){const a=i*Math.PI/3,x=.62*Math.cos(a),z=.62*Math.sin(a);const cube=box(x,.32,z,.42,.43,.42,foodMat(0xe68b32),dishGroup);cube.rotation.y=a;for(let k=0;k<3;k++){const stripe=box(x-.12+k*.12,.54,z,.035,.012,.36,foodMat(0x75401e),dishGroup);stripe.rotation.y=a;}}}
 if(model==='rice'){foodBall(0,.24,0,.88,.32,.88,0xdba84b);for(let i=0;i<95;i++){const a=i*2.399,r=.82*Math.sqrt((i+.5)/95);const x=r*Math.cos(a),z=r*Math.sin(a);foodBall(x,.29+.26*(1-r/.95),z,.12,.035,.045,i%4===0?0xf5e1a1:0xf4b953);} }
 if(model==='risotto'){foodBall(0,.23,0,.9,.27,.9,0xe6ca8e);for(let i=0;i<7;i++){const a=i*2.4,r=.55*Math.sqrt(i/7),x=r*Math.cos(a),z=r*Math.sin(a);cyl(x,.48,z,.07,.07,.2,foodMat(0xc3a176),dishGroup);foodBall(x,.6,z,.25,.13,.23,0x8b6546);}}
 if(model==='mousse'){cyl(0,.32,0,.72,.82,.48,foodMat(0x603122),dishGroup);for(let i=0;i<6;i++){const a=i*Math.PI/3;foodBall(.42*Math.cos(a),.61,.42*Math.sin(a),.18,.12,.18,0x87513a);}foodBall(0,.75,0,.18,.2,.18,0xb52d40);}
 const alt=id%3, orange=0xd66c28, green=0x53934c, red=0xb82c27, creamC=0xf2d79a;
 if(model==='corn'){for(let i=0;i<30;i++){const a=i*2.4,r=.8*Math.sqrt(i/30);foodBall(r*Math.cos(a),.22,r*Math.sin(a),.17,.14,.14,0xe9b635);}}
 if(model==='roll'||model==='naan'){for(let i=0;i<4;i++){const x=(i%2-.5)*.7,z=(Math.floor(i/2)-.5)*.7;const m=foodBall(x,.23,z,model==='roll'?.48:.57,.15,model==='roll'?.22:.38,0xd5a055);m.rotation.y=.35;}}
 if(['soup','cream','curry','dal'].includes(model)){cyl(0,.22,0,.9,.65,.34,cream,dishGroup);cyl(0,.4,0,.82,.82,.03,foodMat(model==='cream'?creamC:model==='dal'?0x653b28:orange),dishGroup);for(let i=0;i<9;i++){const a=i*2.4,r=.5*Math.sqrt(i/9);foodBall(r*Math.cos(a),.46,r*Math.sin(a),.12,.07,.12,model==='curry'?creamC:green);}}
 if(model==='pizza'){cyl(0,.19,0,1,1,.22,foodMat(0xc58a42),dishGroup);cyl(0,.32,0,.87,.87,.04,foodMat(0xe8bd68),dishGroup);for(let i=0;i<12;i++){const a=i*2.4,r=.72*Math.sqrt(i/12);foodBall(r*Math.cos(a),.39,r*Math.sin(a),.17,.05,.15,i%2?red:green);}}
 if(model==='pasta'){foodBall(0,.22,0,.86,.22,.86,id===14?creamC:orange);for(let i=0;i<28;i++){const a=i*2.4,r=.72*Math.sqrt(i/28);const m=cyl(r*Math.cos(a),.4,r*Math.sin(a),.09,.09,.3,foodMat(id===14?creamC:orange),dishGroup);m.rotation.z=1.1;m.rotation.y=a;}}
 if(model==='jamun'||model==='icecream'){for(let i=0;i<3;i++){const a=i*2.094;foodBall(.46*Math.cos(a),.38,.46*Math.sin(a),.38,.35,.38,model==='jamun'?0x88421d:id===20?0xe5a0a4:creamC);}}
 if(model==='drink'){const c=id===21?0xf3a326:id===22?0xe38b9f:id===23?0x9cc35c:0x79503a;cyl(0,.55,0,.48,.38,.95,foodMat(c),dishGroup);cyl(0,1.04,0,.46,.46,.04,cream,dishGroup);}
 for(let i=0;i<5;i++){const a=i*1.2;foodBall(.94*Math.cos(a),.13,.94*Math.sin(a),.13,.04,.07,0x418447);}
}
function initDish(){
 if(dishRenderer)return;
 dishScene=new THREE.Scene();dishScene.background=new THREE.Color(0x211719);dishCamera=new THREE.PerspectiveCamera(42,1,.1,50);
 dishRenderer=new THREE.WebGLRenderer({antialias:true});dishRenderer.setPixelRatio(Math.min(devicePixelRatio,1.5));dishRenderer.outputColorSpace=THREE.SRGBColorSpace;$('dishScene').appendChild(dishRenderer.domElement);
 dishScene.add(new THREE.HemisphereLight(0xffe8cc,0x55404a,2));const l=new THREE.DirectionalLight(0xffe3b5,2.5);l.position.set(3,6,4);dishScene.add(l);
 new ResizeObserver(()=>{const el=$('dishScene'),w=el.clientWidth,h=el.clientHeight;if(w&&h){dishRenderer.setSize(w,h);dishCamera.aspect=w/h;dishCamera.updateProjectionMatrix();}}).observe($('dishScene'));
 const el=$('dishScene');el.addEventListener('pointerdown',e=>{dishDrag={x:e.clientX,y:e.clientY};el.setPointerCapture(e.pointerId);});el.addEventListener('pointermove',e=>{if(!dishDrag)return;dishYaw+=(e.clientX-dishDrag.x)*.01;dishPitch=Math.max(-.3,Math.min(1.35,dishPitch+(e.clientY-dishDrag.y)*.01));dishDrag={x:e.clientX,y:e.clientY};});['pointerup','pointercancel'].forEach(ev=>el.addEventListener(ev,()=>dishDrag=null));
 el.addEventListener('wheel',e=>{e.preventDefault();dishZoom=Math.max(3,Math.min(8,dishZoom+Math.sign(e.deltaY)*.3));},{passive:false});
 function renderDish(){requestAnimationFrame(renderDish);if(!dishActive)return;dishCamera.position.set(dishZoom*Math.sin(dishYaw)*Math.cos(dishPitch),.3+dishZoom*Math.sin(dishPitch),dishZoom*Math.cos(dishYaw)*Math.cos(dishPitch));dishCamera.lookAt(0,.2,0);dishRenderer.render(dishScene,dishCamera);}renderDish();
}
document.querySelectorAll('.viewDish').forEach(b=>b.onclick=()=>{$('dishViewer').hidden=false;initDish();$('dishTitle').textContent=b.dataset.name;dishYaw=0;dishPitch=.55;dishZoom=4.5;foodModel(Number(b.dataset.id),b.dataset.model);dishActive=true;$('dishViewer').scrollIntoView({behavior:'smooth',block:'center'});});
$('dishClose').onclick=()=>{dishActive=false;$('dishViewer').hidden=true;};

$('category').onchange=()=>{document.querySelectorAll(".menu article").forEach(a=>a.hidden=!!$("category").value&&a.dataset.category!==$("category").value);};
// Table preview: focus the selected free table from the reservation panel.
const preview=document.createElement('button');preview.type='button';preview.textContent='Open selected table · 360°';
$('tableMap').after(preview);preview.onclick=()=>{if(!selected){$('status').textContent='Select a free table first.';return;}if(selected===33){$('status').textContent='Play Station room is on Floor 5.';liftFloor(5);return;}const floor=Math.ceil(selected/8),id=selected;liftFloor(floor);setTimeout(()=>openTable360(id),900);$('tour').scrollIntoView({behavior:'smooth'});};
let orderPoll=null;
$('placeOrder').onclick=async()=>{
 if(!cart.length){$('orderStatus').textContent='Add dishes first.';return;}
 $('placeOrder').disabled=true;
 try{const r=await fetch('/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({table:$('orderTable').value,items:cart.map(x=>x.id)})});const d=await r.json();if(!r.ok)throw Error(d.error);cart=[];showCart();if(orderPoll)clearInterval(orderPoll);const update=async()=>{try{const res=await fetch('/orders/'+d.id);const info=await res.json();$('orderStatus').textContent='Order #'+d.id+' · ₹'+d.total+' · '+info.status;if(info.status==='Ready to serve')clearInterval(orderPoll);}catch(e){$('orderStatus').textContent='Status unavailable. Refresh to try again.';}};await update();orderPoll=setInterval(update,4000);}catch(e){$('orderStatus').textContent=e.message||'Order failed.';}finally{$('placeOrder').disabled=false;}
};

// Play Station mini-games (standalone arcade block).
const tableParam=new URLSearchParams(location.search).get('table');
if(tableParam && /^(?:[1-9]|[12][0-9]|3[0-2])$/.test(tableParam))$('orderTable').value=tableParam;
