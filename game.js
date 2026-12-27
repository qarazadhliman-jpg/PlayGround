import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const canvas=document.querySelector('#game');
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2)); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
const scene=new THREE.Scene(); scene.background=new THREE.Color(0x91cef2); scene.fog=new THREE.Fog(0x91cef2,180,520);
const camera=new THREE.PerspectiveCamera(48,1,.1,1000); camera.position.set(0,9,16);

scene.add(new THREE.HemisphereLight(0xdff4ff,0x71824d,2.4));
const sun=new THREE.DirectionalLight(0xfff1c4,3); sun.position.set(-90,130,60); sun.castShadow=true; sun.shadow.mapSize.set(2048,2048); sun.shadow.camera.left=-150;sun.shadow.camera.right=150;sun.shadow.camera.top=150;sun.shadow.camera.bottom=-150;scene.add(sun);

// Ground and road
const ground=new THREE.Mesh(new THREE.PlaneGeometry(1000,1000),new THREE.MeshStandardMaterial({color:0x78a95e,roughness:1})); ground.rotation.x=-Math.PI/2; ground.receiveShadow=true; scene.add(ground);
const road=new THREE.Mesh(new THREE.PlaneGeometry(16,1000),new THREE.MeshStandardMaterial({color:0x454b50,roughness:.9})); road.rotation.x=-Math.PI/2; road.position.y=.015; road.receiveShadow=true; scene.add(road);
function laneMark(z){const m=new THREE.Mesh(new THREE.PlaneGeometry(.18,5),new THREE.MeshBasicMaterial({color:0xfff4b0}));m.rotation.x=-Math.PI/2;m.position.set(0,z,.03);scene.add(m)}
for(let z=-480;z<500;z+=10) laneMark(z);
[-12,-4,4,12].forEach(x=>{const c=new THREE.Mesh(new THREE.PlaneGeometry(.12,1000),new THREE.MeshBasicMaterial({color:0xe9e2ce}));c.rotation.x=-Math.PI/2;c.position.set(x,.035,0);scene.add(c)});

// Sidewalks and city blocks
for(const side of [-1,1]){
 const walk=new THREE.Mesh(new THREE.PlaneGeometry(12,1000),new THREE.MeshStandardMaterial({color:0xb9b4a5}));walk.rotation.x=-Math.PI/2;walk.position.set(side*14,.025,0);walk.receiveShadow=true;scene.add(walk);
 for(let z=-450;z<470;z+=35){
  if(Math.random()>.15){const w=12,h=7+Math.random()*20,d=20;const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:[0xdac49b,0xaebcbd,0xe1dfd3,0xb99a83][Math.floor(Math.random()*4)],roughness:.85}));b.position.set(side*(38+Math.random()*12),h/2,z+(Math.random()*8));b.castShadow=b.receiveShadow=true;scene.add(b); 
   for(let y=4;y<h-2;y+=5){for(let x=-3;x<=3;x+=3){const win=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2),new THREE.MeshBasicMaterial({color:0x7eb0c4}));win.position.set(b.position.x-side*6.01,y,b.position.z+x);win.rotation.y=side*Math.PI/2;scene.add(win)}}}
 }
}

// Street furniture and trees
for(let z=-400;z<450;z+=28){for(const side of [-1,1]){if(Math.random()>.35){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.25,.35,4,7),new THREE.MeshStandardMaterial({color:0x72513a}));trunk.position.set(side*20,2,z);trunk.castShadow=true;scene.add(trunk);const crown=new THREE.Mesh(new THREE.SphereGeometry(2.5,9,7),new THREE.MeshStandardMaterial({color:0x557c3d}));crown.position.set(side*20,5.2,z);crown.castShadow=true;scene.add(crown)} const lamp=new THREE.Group();const pole=new THREE.Mesh(new THREE.CylinderGeometry(.08,.12,5,8),new THREE.MeshStandardMaterial({color:0x4b5558}));pole.position.y=2.5;lamp.add(pole);const top=new THREE.Mesh(new THREE.BoxGeometry(1.2,.15,.35),new THREE.MeshStandardMaterial({color:0xeedda0,emissive:0xffcc65,emissiveIntensity:.15}));top.position.set(side*.35,5,0);lamp.add(top);lamp.position.set(side*19,0,z+10);scene.add(lamp)}}

// Bus
const bus=new THREE.Group();
function box(w,h,d,c,x=0,y=0,z=0){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color:c,roughness:.7}));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;bus.add(m);return m}
box(3.2,3.2,9,0xe39b13,0,2.4,0); box(3.05,.9,8.7,0xf1b51d,0,4.35,-.05); box(3.15,.18,8.8,0x24343a,0,3.05,-.05);
box(2.9,1.05,8.55,0x7bb0c5,0,4.05,-.05); box(.08,1.1,1.2,0x9ad8ee,-1.58,3.35,-2.8); box(.08,1.1,1.2,0x9ad8ee,1.58,3.35,-2.8);
for(const side of [-1,1])for(const z of [-2.8,-.9,1.0,3]){const w=new THREE.Mesh(new THREE.PlaneGeometry(1.55,.75),new THREE.MeshBasicMaterial({color:0x9ed2df}));w.position.set(side*1.61,3.45,z);w.rotation.y=side*Math.PI/2;bus.add(w)}
for(const x of [-1.15,1.15])for(const z of [-2.8,2.8]){const wh=new THREE.Mesh(new THREE.CylinderGeometry(.65,.65,.35,16),new THREE.MeshStandardMaterial({color:0x202427}));wh.rotation.z=Math.PI/2;wh.position.set(x,.65,z);bus.add(wh)}
box(.22,.18,1.2,0xfff0b0,-1.05,1.5,-4.51);box(.22,.18,1.2,0xfff0b0,1.05,1.5,-4.51);
scene.add(bus);

// Traffic cars
const traffic=[];
function makeCar(z,x,laneColor){const g=new THREE.Group();const body=new THREE.Mesh(new THREE.BoxGeometry(2,1,4),new THREE.MeshStandardMaterial({color:laneColor,roughness:.6}));body.position.y=.8;body.castShadow=true;g.add(body);const top=new THREE.Mesh(new THREE.BoxGeometry(1.7,.8,2),new THREE.MeshStandardMaterial({color:0x9dc1cd}));top.position.y=1.65;top.castShadow=true;g.add(top);for(const sx of [-.75,.75])for(const sz of [-1.25,1.25]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.38,.38,.25,12),new THREE.MeshStandardMaterial({color:0x222}));w.rotation.z=Math.PI/2;w.position.set(sx,.38,sz);g.add(w)}g.position.set(x,0,z);scene.add(g);traffic.push(g)}
makeCar(-35,-4,0xa9c3dc);makeCar(-90,4,0xe86e61);makeCar(-145,-8,0xf1eee3);makeCar(-210,8,0x5e816e);makeCar(-280,-4,0xd1b25a);

// Stops
const stops=[];
for(let z of [-120,170]){const pole=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,4,8),new THREE.MeshStandardMaterial({color:0x4d5d61}));pole.position.set(-11,2,z);pole.castShadow=true;scene.add(pole);const sign=new THREE.Mesh(new THREE.BoxGeometry(1.8,1.1,.12),new THREE.MeshStandardMaterial({color:0x235b78}));sign.position.set(-11,4.2,z);sign.castShadow=true;scene.add(sign);const board=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.7),new THREE.MeshBasicMaterial({color:0x91cce1}));board.position.set(-11,4.2,z+.071);scene.add(board);const seat=new THREE.Mesh(new THREE.BoxGeometry(3,.15,.7),new THREE.MeshStandardMaterial({color:0x6a4a38}));seat.position.set(-11,1,z+2);seat.castShadow=true;scene.add(seat);stops.push(z)}

const keys={};addEventListener('keydown',e=>{keys[e.key]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventEvent?.()});addEventListener('keyup',e=>keys[e.key]=false);
document.querySelectorAll('.key').forEach(k=>{const key=k.dataset.key;const on=e=>{e.preventDefault();keys[key]=true;k.classList.add('on')};const off=e=>{e.preventDefault();keys[key]=false;k.classList.remove('on')};k.addEventListener('pointerdown',on);k.addEventListener('pointerup',off);k.addEventListener('pointerleave',off)});

let started=false,speed=0,steer=0,money=240,stopIndex=0,elapsed=0;
document.querySelector('#startButton').onclick=()=>{started=true;document.querySelector('#start').classList.add('hidden')};
let last=performance.now();
function resize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}addEventListener('resize',resize);resize();

function animate(now){requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.05);last=now;
 if(started){const accel=(keys.ArrowUp||keys.w||keys.W)?18:(keys.ArrowDown||keys.s||keys.S)?-14:0;if(accel)speed+=accel*dt;else speed*=Math.pow(.985,dt*60);speed=Math.max(-8,Math.min(26,speed));const turn=(keys.ArrowLeft||keys.a||keys.A)?1:(keys.ArrowRight||keys.d||keys.D)?-1:0;steer+=(turn-steer)*Math.min(1,dt*5);if(Math.abs(speed)>1)bus.position.x+=steer*Math.abs(speed)*dt*.38;bus.position.x=Math.max(-6.7,Math.min(6.7,bus.position.x));bus.position.z+=speed*dt;bus.position.z=Math.max(-440,Math.min(440,bus.position.z));bus.rotation.z=steer*-0.035;bus.rotation.y=steer*-0.045;
  traffic.forEach((car,i)=>{car.position.z+=((i%2?5:3.5)*dt);if(car.position.z>bus.position.z+260)car.position.z-=650;});
  elapsed+=dt;if(elapsed>300)elapsed=0;
 }
 camera.position.lerp(new THREE.Vector3(bus.position.x*.35,8.5,bus.position.z+17),.08);camera.lookAt(bus.position.x*.15,1.5,bus.position.z-12);
 const km=Math.round(Math.abs(speed)*3.6);document.querySelector('#kmh').textContent=km;document.querySelector('#speedBig').textContent=km;document.querySelector('#needle').style.transform=`rotate(${km/130*220-110}deg)`;
 const mins=(42+Math.floor(elapsed/10))%60;document.querySelector('#clock').textContent=`08:${String(mins).padStart(2,'0')}`;
 const target=stops[stopIndex];if(target!==undefined){const dist=Math.abs(bus.position.z-target);document.querySelector('#progressBar').style.width=Math.max(8,100-dist/3)+'%';if(dist<5&&speed<2){money+=5;stopIndex=(stopIndex+1)%stops.length;document.querySelector('#money').textContent=money;document.querySelector('#missionText').textContent=stopIndex?'Həzi Aslanov dayanacağına gedin':'Növbəti dayanacağa gedin'}}
 renderer.render(scene,camera)}requestAnimationFrame(animate);
