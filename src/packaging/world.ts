import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

export type BoardPly = 3 | 5 | 7;
export type BoxKind = "rsc" | "mailer" | "tray";
export type CartonSpec = { length:number; width:number; height:number; ply:BoardPly; flute:string; kind:BoxKind; print:string; logo?:string };
const PI=Math.PI;
const mix=(a:number,b:number,t:number)=>a+(b-a)*t;
export const clamp=(x:number,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const smooth=(x:number)=>{x=clamp(x);return x*x*(3-2*x)};
const range=(x:number,a:number,b:number)=>smooth((x-a)/(b-a));

function grainTexture(){
  const canvas=document.createElement("canvas"); canvas.width=512;canvas.height=512;
  const ctx=canvas.getContext("2d")!; const img=ctx.createImageData(512,512);
  let seed=1853;const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
  for(let y=0;y<512;y++)for(let x=0;x<512;x++){
    const i=(y*512+x)*4;
    const noise=(random()-.5)*19+Math.sin(x*.12+y*.08)*2.1+Math.sin(y*.4)*1.3;
    img.data[i]=155+noise;img.data[i+1]=112+noise*.88;img.data[i+2]=67+noise*.76;img.data[i+3]=255;
  }
  ctx.putImageData(img,0,0);
  for(let i=0;i<2500;i++){const x=random()*512,y=random()*512;const v=random();ctx.strokeStyle=v>.5?"rgba(247,222,170,.085)":"rgba(64,38,15,.08)";ctx.lineWidth=.35+random()*.65;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(random()-.5)*9,y+1+random()*7);ctx.stroke()}
  const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t;
}
function edgeTexture(){
  const c=document.createElement("canvas");c.width=512;c.height=96;const x=c.getContext("2d")!;
  x.fillStyle="#5c3d1b";x.fillRect(0,0,512,96);
  x.strokeStyle="#d8ae72";x.lineWidth=11;x.beginPath();
  for(let i=0;i<=512;i++){const y=48+30*Math.sin(i*Math.PI/8);if(i===0)x.moveTo(i,y);else x.lineTo(i,y)}x.stroke();
  x.fillStyle="#dfb982";x.fillRect(0,0,512,9);x.fillRect(0,87,512,9);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.RepeatWrapping;return t;
}
type Materials={kraft:THREE.MeshStandardMaterial;inside:THREE.MeshStandardMaterial;edge:THREE.MeshStandardMaterial;flute:THREE.MeshStandardMaterial;metal:THREE.MeshStandardMaterial;black:THREE.MeshStandardMaterial;rubber:THREE.MeshStandardMaterial;light:THREE.MeshStandardMaterial;texture:THREE.Texture;edgeTexture:THREE.Texture};
function materials():Materials{
  const texture=grainTexture(),edge=edgeTexture();
  return {
    texture,edgeTexture:edge,
    kraft:new THREE.MeshStandardMaterial({map:texture,roughness:.92,metalness:0,bumpMap:texture,bumpScale:.017,color:0xf2e4cb}),
    inside:new THREE.MeshStandardMaterial({map:texture,roughness:.96,bumpMap:texture,bumpScale:.009,color:0xe6cda6}),
    edge:new THREE.MeshStandardMaterial({map:edge,roughness:.92,color:0xf6d1a0}),
    flute:new THREE.MeshStandardMaterial({map:texture,roughness:.89,bumpMap:texture,bumpScale:.012,color:0xf0dfc2,side:THREE.DoubleSide}),
    metal:new THREE.MeshStandardMaterial({color:0x788078,metalness:.8,roughness:.29}),
    black:new THREE.MeshStandardMaterial({color:0x30382e,metalness:.45,roughness:.55}),
    rubber:new THREE.MeshStandardMaterial({color:0x1b211c,metalness:.05,roughness:.72}),
    light:new THREE.MeshStandardMaterial({color:0xa5bd34,emissive:0x465917,emissiveIntensity:.9,roughness:.55}),
  };
}
function geomBox(w:number,h:number,d:number,mat:THREE.Material|THREE.Material[],x=0,y=0,z=0){
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;return m;
}
function paperPanel(w:number,t:number,d:number,m:Materials){
  const mesh=new THREE.Mesh(new RoundedBoxGeometry(w,t,d,2,Math.min(t*.19,.012)),[m.edge,m.edge,m.kraft,m.inside,m.edge,m.edge]);mesh.castShadow=true;mesh.receiveShadow=true;
  return mesh;
}
function markTexture(text:string,color:string,logo?:string){
  const c=document.createElement("canvas");c.width=1024;c.height=512;const ctx=c.getContext("2d")!;
  const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
  const paint=(img?:HTMLImageElement)=>{
    ctx.clearRect(0,0,1024,512);ctx.fillStyle=color;
    if(img){const scale=Math.min(820/img.width,370/img.height);ctx.drawImage(img,(1024-img.width*scale)/2,(512-img.height*scale)/2,img.width*scale,img.height*scale)}
    else if(text){ctx.textAlign="center";ctx.textBaseline="middle";ctx.font="700 100px Arial";ctx.fillText(text,512,214,880);ctx.font="28px Arial";ctx.fillText("PACKAGING SOLUTIONS",512,291)}
    texture.needsUpdate=true;
  };
  paint();
  if(logo){const img=new Image();img.onload=()=>paint(img);img.src=logo}
  return texture;
}
export type CartonModel={root:THREE.Group;fold:(f:number,open:number)=>void;dispose:()=>void};
export function createCarton(spec:CartonSpec,m:Materials,brand="SMART"):CartonModel{
  const root=new THREE.Group();
  const max=Math.max(spec.length,spec.width,spec.height);
  const w=spec.length/max*3.2,d=spec.width/max*3.2,h=spec.height/max*3.2;
  const t=(spec.ply===3?.027:spec.ply===5?.047:.065)*(spec.flute==="E"?.65:spec.flute==="C"?1.2:1);
  const base=paperPanel(w,t,d,m);root.add(base);
  const hinges:THREE.Group[]=[];const flaps:THREE.Group[]=[];
  const configs=[{a:0,x:0,z:d/2,span:w,opposite:d},{a:PI,x:0,z:-d/2,span:w,opposite:d},{a:PI/2,x:w/2,z:0,span:d,opposite:w},{a:-PI/2,x:-w/2,z:0,span:d,opposite:w}];
  let printTexture:THREE.Texture|undefined;let printMaterial:THREE.MeshBasicMaterial|undefined;
  configs.forEach((c,i)=>{
    const frame=new THREE.Group();frame.position.set(c.x,0,c.z);frame.rotation.y=c.a;root.add(frame);
    const hinge=new THREE.Group();frame.add(hinge);hinges.push(hinge);
    const side=paperPanel(c.span-t*.75,t,h,m);side.position.set(0,0,h/2);hinge.add(side);
    // Narrow dark score across the hinged edge, subtle and physically located.
    const score=geomBox(c.span*.965,t*.08,.014,m.inside,0,t*.51,.025);hinge.add(score);
    const fp=new THREE.Group();fp.position.z=h-(i>=2?t*.75:0);hinge.add(fp);flaps.push(fp);
    let flapDepth=spec.kind==="tray"?0:spec.kind==="mailer"?(i===1?d:i===0?.15*d:.20*c.opposite):(i>=2?c.opposite*.39:c.opposite/2);
    if(flapDepth>0){const flap=paperPanel(c.span-t*1.35,t,flapDepth-t*.55,m);flap.position.set(0,0,flapDepth/2);fp.add(flap)}
    if(i===0&&spec.print!=="none"){
      printTexture=markTexture(brand,spec.print==="white"?"#f7e9d1":"#344119",spec.logo);
      printMaterial=new THREE.MeshBasicMaterial({map:printTexture,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,side:THREE.DoubleSide});
      // The outside is the negative local Y face when the panel folds upward.
      const print=new THREE.Mesh(new THREE.PlaneGeometry(c.span*.72,Math.min(h*.56,c.span*.43)),printMaterial);
      print.rotation.x=PI/2;print.position.set(0,-t*.53,h*.53);hinge.add(print);
    }
  });
  // Fold around the four bottom scores. Opening adjusts the top hinges independently.
  const fold=(f:number,open:number)=>{
    const ff=clamp(f);
    hinges.forEach((hinge,i)=>{hinge.rotation.x=-PI/2*ff;const target=spec.kind==="tray"?0:spec.kind==="mailer"?(i===1?mix(-PI/2,1.23,open):mix(-PI/2,.15,open)):mix(-PI/2,i<2?1.03:.78,open);flaps[i].rotation.x=target*ff});
    // Center the unit vertically as the walls rise.
    root.position.y=-h*ff*.5;
  };
  fold(1,1);
  const dispose=()=>{root.traverse(o=>{if(o instanceof THREE.Mesh)o.geometry.dispose()});printMaterial?.dispose();printTexture?.dispose()};
  return {root,fold,dispose};
}

function corrugation(w:number,d:number,amplitude:number,cycles:number,m:Materials){
  const geometry=new THREE.BufferGeometry();const positions:number[]=[],uv:number[]=[],indices:number[]=[];
  const n=cycles*20,rows=4;
  for(let z=0;z<=rows;z++)for(let x=0;x<=n;x++){const u=x/n,v=z/rows;positions.push((u-.5)*w,amplitude*Math.sin(u*cycles*PI*2),(v-.5)*d);uv.push(u*3,v*2)}
  for(let z=0;z<rows;z++)for(let x=0;x<n;x++){const a=z*(n+1)+x,b=a+1,c=a+n+1,e=c+1;indices.push(a,c,b,b,c,e)}
  geometry.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));geometry.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));geometry.setIndex(indices);geometry.computeVertexNormals();
  const mesh=new THREE.Mesh(geometry,m.flute);mesh.castShadow=true;mesh.receiveShadow=true;return mesh;
}
function createBoard(m:Materials){
  const group=new THREE.Group();
  const width=4.5,depth=2.65,amplitude=.14;
  const top=paperPanel(width,.065,depth,m),bottom=paperPanel(width,.065,depth,m),flute=corrugation(width,depth,amplitude,14,m);
  const second=corrugation(width,depth,amplitude*.82,19,m),middle=paperPanel(width,.055,depth,m);
  group.add(top,flute,middle,second,bottom);
  const update=(explode:number,two:number)=>{
    const e=explode;
    top.position.y=mix(.36,.99,e);flute.position.y=mix(.18,.48,e);middle.position.y=0;
    second.position.y=mix(-.18,-.48,e);bottom.position.y=mix(-.36,-.99,e);
    second.visible=two>.04;middle.visible=two>.04;
    if(two<.04){top.position.y=mix(.17,.76,e);flute.position.y=0;bottom.position.y=-top.position.y}
  };
  update(1,1);return {group,update};
}
function cylinder(radius:number,length:number,mat:THREE.Material,x=0,y=0,z=0){
  const c=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,length,64,1,false),mat);c.rotation.z=PI/2;c.position.set(x,y,z);c.castShadow=true;c.receiveShadow=true;return c;
}
function makeRoll(m:Materials,r:number,w:number){
  const roll=new THREE.Group();
  const paper=new THREE.Mesh(new THREE.CylinderGeometry(r,r,w,96,1,true),m.kraft);paper.rotation.z=PI/2;paper.castShadow=true;paper.receiveShadow=true;roll.add(paper);
  const rc=document.createElement("canvas");rc.width=rc.height=512;const cx=rc.getContext("2d")!;cx.fillStyle="#b48048";cx.fillRect(0,0,512,512);for(let j=0;j<100;j++){cx.strokeStyle=j%6===0?"#a57646":"#d0a26b";cx.lineWidth=j%6===0?1.2:.55;cx.beginPath();cx.arc(256,256,54+j*2.02,0,PI*2);cx.stroke()}const rt=new THREE.CanvasTexture(rc);rt.colorSpace=THREE.SRGBColorSpace;const ringMat=new THREE.MeshStandardMaterial({map:rt,roughness:.95,side:THREE.DoubleSide});
  const ring=new THREE.RingGeometry(r*.22,r,96);
  for(const x of [-w/2,w/2]){const surface=new THREE.Mesh(ring,ringMat);surface.rotation.y=PI/2;surface.position.x=x;roll.add(surface);

  }
  const core=cylinder(r*.215,w+.12,m.black);roll.add(core);
  return roll;
}
function createCorrugator(m:Materials){
  const group=new THREE.Group(),moving:THREE.Group[]=[];
  const shaftWidth=3.35;
  const roll=makeRoll(m,1.04,shaftWidth);roll.position.set(0,-.35,-1.70);group.add(roll);
  const smaller=makeRoll(m,.70,shaftWidth);smaller.position.set(0,-.67,.05);group.add(smaller);
  // Open, abstract cutaway of the roller train; no fabricated branded machinery.
  const shelf=geomBox(3.85,.10,3.2,m.black,0,-1.43,.70);group.add(shelf);
  for(const x of [-1.88,1.88]){
    group.add(geomBox(.13,2.1,.14,m.black,x,-.39,.65),geomBox(.13,2.1,.14,m.black,x,-.39,2.05),geomBox(.15,.15,1.55,m.metal,x,.6,1.35));
  }
  const rollers:THREE.Mesh[]=[];
  for(const [i,[y,z]] of [[-.3,.83],[.12,1.28],[-.3,1.72],[.12,2.13]].entries()){
    const c=cylinder(.25,3.42,m.metal,0,y,z);
    if(i===1||i===2){
      // Longitudinally fluted steel surfaces suggest the corrugating pair.
      const g=new THREE.CylinderGeometry(.25,.25,3.42,288,1,false);
      const a=g.attributes.position;
      for(let j=0;j<a.count;j++){const x=a.getX(j),zz=a.getZ(j),r=Math.hypot(x,zz);if(r>.1){const f=1+.075*Math.cos(Math.atan2(zz,x)*48);a.setX(j,x*f);a.setZ(j,zz*f)}}
      g.computeVertexNormals();c.geometry.dispose();c.geometry=g;
    }
    group.add(c);rollers.push(c);
    for(const x of [-1.78,1.78]){
      group.add(cylinder(.14,.19,m.black,x,y,z),cylinder(.29,.12,m.black,x*1.04,y,z),cylinder(.07,.25,m.metal,x*1.05,y,z));
    }
  }
  // Flexible paper feed following a continuous curved path through the rollers.
  const curve=new THREE.CatmullRomCurve3([new THREE.Vector3(0,.55,-1.72),new THREE.Vector3(0,.43,-.82),new THREE.Vector3(0,.18,.10),new THREE.Vector3(0,.10,.75),new THREE.Vector3(0,.12,1.30),new THREE.Vector3(0,.13,1.9),new THREE.Vector3(0,.15,2.7),new THREE.Vector3(0,.02,3.5)]);
  const ps=curve.getPoints(72);const vertices:number[]=[],uvs:number[]=[],idx:number[]=[];
  ps.forEach((p,i)=>{vertices.push(-1.57,p.y,p.z,1.57,p.y,p.z);uvs.push(0,i/16,1,i/16);if(i<ps.length-1){const j=i*2;idx.push(j,j+2,j+1,j+1,j+2,j+3)}});
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(vertices,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(uvs,2));g.setIndex(idx);g.computeVertexNormals();
  const material=m.kraft.clone();material.side=THREE.DoubleSide;material.map=m.texture.clone();material.map.needsUpdate=true;const feed=new THREE.Mesh(g,material);feed.castShadow=true;feed.receiveShadow=true;group.add(feed);
  // A short corrugated sheet emerging from the line.
  const output=corrugation(3.12,1.25,.055,19,m);output.position.set(0,.11,2.78);group.add(output);
  const update=(p:number)=>{roll.rotation.x=p*8;smaller.rotation.x=-p*12;rollers.forEach((r,i)=>{r.rotation.x=p*(i%2?10:-10)});material.map!.offset.y=-p*2.5;output.position.z=2.55+.45*p};
  return {group,update};
}
function softShadow(w:number,d:number,opacity=.5){const c=document.createElement("canvas");c.width=c.height=256;const ctx=c.getContext("2d")!;const g=ctx.createRadialGradient(128,128,0,128,128,128);g.addColorStop(0,"rgba(0,0,0,0.9)");g.addColorStop(.45,"rgba(0,0,0,.52)");g.addColorStop(1,"rgba(0,0,0,0)");ctx.fillStyle=g;ctx.fillRect(0,0,256,256);const t=new THREE.CanvasTexture(c);const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,d),new THREE.MeshBasicMaterial({map:t,transparent:true,opacity,depthWrite:false}));mesh.rotation.x=-PI/2;mesh.position.y=-1.63;return mesh}

type Studio={renderer:THREE.WebGLRenderer;scene:THREE.Scene;camera:THREE.PerspectiveCamera;target:THREE.Vector3;mat:Materials;resize:()=>void;dispose:()=>void;key:THREE.DirectionalLight;rim:THREE.DirectionalLight;floor:THREE.Mesh};
function studio(host:HTMLElement,light=false):Studio{
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:"high-performance"});
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=light?1.0:.93;
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFShadowMap;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.4));renderer.setClearColor(0x000000,0);
  renderer.domElement.setAttribute("aria-hidden","true");host.appendChild(renderer.domElement);
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(32,1,.1,150);
  const pmrem=new THREE.PMREMGenerator(renderer);const envScene=new RoomEnvironment();const env=pmrem.fromScene(envScene,.045);scene.environment=env.texture;scene.environmentIntensity=light?.45:.32;envScene.dispose();pmrem.dispose();
  scene.add(new THREE.HemisphereLight(light?0xf8f2dd:0xf9e5c1,light?0x9e9d8b:0x252e24,light?1.55:.85));
  const key=new THREE.DirectionalLight(0xffe1b9,light?2.7:3.15);key.position.set(-3,6,4);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=4;key.shadow.camera.left=-7;key.shadow.camera.right=7;key.shadow.camera.top=7;key.shadow.camera.bottom=-7;key.shadow.camera.near=.1;key.shadow.camera.far=28;key.shadow.normalBias=.025;key.shadow.bias=-.0002;scene.add(key,key.target);
  const rim=new THREE.DirectionalLight(light?0xfff5db:0xeed098,light?1.4:2.25);rim.position.set(4,3,-3);scene.add(rim,rim.target);
  const fill=new THREE.DirectionalLight(light?0xfff9ef:0x8fba99,light?.7:.48);fill.position.set(5,2,3);scene.add(fill,fill.target);
  // Shadow-receiving plane with transparent background so art-directed CSS provides the studio gradient.
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(120,50),new THREE.ShadowMaterial({opacity:0}));
  floor.rotation.x=-PI/2;floor.position.y=-1.64;floor.receiveShadow=true;scene.add(floor);
  const mat=materials(),target=new THREE.Vector3();
  const resize=()=>{const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h,false)};
  resize();
  const dispose=()=>{scene.traverse(o=>{if(o instanceof THREE.Mesh){o.geometry.dispose();const arr=Array.isArray(o.material)?o.material:[o.material];arr.forEach(m=>m.dispose())}});mat.texture.dispose();mat.edgeTexture.dispose();env.dispose();renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove()};
  return {renderer,scene,camera,target,mat,resize,dispose,key,rim,floor};
}
export type JourneyWorld={render:(p:number,px:number,py:number)=>void;dispose:()=>void;resize:()=>void};
export function makeJourney(host:HTMLElement):JourneyWorld{
  const s=studio(host),{scene,camera,mat,renderer}=s;
  const spec:CartonSpec={length:400,width:310,height:260,ply:5,flute:"BC",kind:"rsc",print:"green"};
  const main=createCarton(spec,mat),folding=createCarton({...spec,print:"none"},mat),finished=createCarton(spec,mat);
  const heroGroup=new THREE.Group(),foldGroup=new THREE.Group(),finalGroup=new THREE.Group();
  heroGroup.add(main.root);foldGroup.add(folding.root);finalGroup.add(finished.root);
  const corr=createCorrugator(mat),board=createBoard(mat);
  const groups=[heroGroup,corr.group,board.group,foldGroup,finalGroup],spacing=10.5;
  groups.forEach((g,i)=>{g.position.x=i*spacing;scene.add(g);const shadow=softShadow(i===1?7:5.8,i===1?6:4.7,.64);shadow.position.x=i*spacing;scene.add(shadow)});
  heroGroup.rotation.y=-.34;heroGroup.position.y=.37;
  corr.group.rotation.y=.1;corr.group.position.y=.05;
  board.group.rotation.y=-.33;board.group.rotation.x=.17;
  foldGroup.rotation.y=-.27;finalGroup.rotation.y=-.21;
  // Camera keyframes move through a single 3D studio; the objects themselves are animated.
  const cams=[{x:4.6,y:4.2,z:9.1,ty:.12},{x:5.7,y:3.85,z:10.25,ty:-.1},{x:3.85,y:2.7,z:9.1,ty:.03},{x:5.7,y:7.7,z:13.1,ty:-.20},{x:4.6,y:2.9,z:8.45,ty:-.05}];
  let cachedP=0,cachedX=0,cachedY=0;
  const render=(p:number,px:number,py:number)=>{
    cachedP=p;cachedX=px;cachedY=py;
    const f=clamp(p)*4,i=Math.min(Math.floor(f),3),u=f-i,travel=range(u,.63,1);
    const k1=cams[i],k2=cams[i+1],center=(i+travel)*spacing;
    const r=(k:keyof typeof k1)=>mix(k1[k],k2[k],travel);
    const portrait=camera.aspect<.92;
    const zoom=portrait?Math.max(1.13,.9/camera.aspect):camera.aspect<1.18?1.1:1;
    camera.position.set(center+r("x")*zoom+px*.22,r("y")*zoom+py*.15,r("z")*zoom);
    camera.lookAt(center,r("ty"),0);
    main.fold(1,mix(.93,1,range(f,0,.55)));heroGroup.rotation.y=-.43+.72*range(f,0,.65);
    corr.update(range(f,.72,1.79));
    board.update(mix(.15,1,range(f,1.65,2.03)),1);
    board.group.rotation.y=-.42+.45*range(f,1.85,2.72);
    const fold=range(f,2.92,3.62);folding.fold(fold,1);
    foldGroup.position.y=mix(-.45,.10,fold);
    finished.fold(1,mix(.8,.38,range(f,3.89,4)));finalGroup.rotation.y=-.24+.40*range(f,3.7,4);
    s.key.position.set(center-3.4,6.5,4.8);s.key.target.position.set(center,0,0);s.rim.position.set(center+4,3,-3);s.rim.target.position.set(center,0,0);
    // Avoid drawing distant stages; during a transition both adjacent objects coexist.
    groups.forEach((g,j)=>g.visible=Math.abs(j-(i+travel))<1.18);
    renderer.render(scene,camera);
  };
  return {render,resize:()=>{s.resize();render(cachedP,cachedX,cachedY)},dispose:()=>s.dispose()};
}
export type LabWorld={render:(yaw:number,pitch:number,open:number)=>void;setSpec:(spec:CartonSpec)=>void;resize:()=>void;dispose:()=>void};
export function makeLab(host:HTMLElement,spec:CartonSpec):LabWorld{
  const s=studio(host,true),{scene,mat,renderer,camera}=s;const modelGroup=new THREE.Group();scene.add(modelGroup,softShadow(5.8,4.6,.30));
  let model=createCarton(spec,mat),yaw=-.2,pitch=.28,open=1;modelGroup.add(model.root);
  const render=(y:number,p:number,o:number)=>{
    yaw=y;pitch=p;open=o;
    model.fold(1,o);modelGroup.rotation.set(0,y,0);
    const zoom=Math.max(1,1.05/camera.aspect);
    const distance=(o>.3?7.9:7.35)*zoom;camera.position.set(distance*.58,Math.max(.9,distance*(p+.17)),distance*.81);camera.lookAt(0,.1,0);
    renderer.render(scene,camera);
  };
  return {render,setSpec:(next)=>{modelGroup.remove(model.root);model.dispose();model=createCarton(next,mat);modelGroup.add(model.root);render(yaw,pitch,open)},resize:()=>{s.resize();render(yaw,pitch,open)},dispose:()=>s.dispose()};
}
