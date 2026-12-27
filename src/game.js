import * as T from './three.module.min.js'
const scene=new T.Scene(),cam=new T.OrthographicCamera(-4,4,8,-8,.1,90)
cam.position.z=25
const renderer=new T.WebGLRenderer({alpha:true,antialias:true})
document.body.append(renderer.domElement)
let width
onresize=()=>{
 width=16*innerWidth/innerHeight
 cam.left=-width/2;cam.right=width/2;cam.updateProjectionMatrix()
 renderer.setPixelRatio(Math.min(devicePixelRatio,2))
 renderer.setSize(innerWidth,innerHeight)
}
onresize()
scene.add(new T.HemisphereLight(0xfffaff,0xff9aba,1.7))
const light=new T.DirectionalLight(0xffebbd,2.3)
light.position.set(-5,9,5);scene.add(light)
const ball=new T.SphereGeometry(1,24,16),rock=new T.CylinderGeometry(.85,1,1,8)
function shape(parent,color,x,y,z,w,h,d,geo=ball,flat=false){
 const mat=flat?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color})
 const m=new T.Mesh(geo,mat)
 m.position.set(x,y,z);m.scale.set(w,h,d);parent.add(m);return m
}
shape(scene,0xffefad,1.65,-2,-12,1.6,1.6,.1,ball,true)
const stars=[]
for(let i=0;i<160;i++){
 const r=.012+Math.random()*.027
 stars.push(shape(scene,0xfff1c7,Math.random()*40-20,Math.random()*11-3,-14,r,r,.01,ball,true))
}
for(let j=0;j<3;j++)for(let i=-12;i<=12;i++){
 const h=1+Math.random()*2.6
 shape(scene,[0xb663a1,0x734693,0x382461][j],i*2,-6-j,-10+j,2.2,h,1,ball,true)
}
const bird=new T.Group();scene.add(bird)
shape(bird,0xff662a,0,0,0,.49,.44,.4)
shape(bird,0xffda67,.09,-.15,.18,.375,.285,.29)
shape(bird,0xffac14,.46,-.035,.22,.215,.09,.13)
shape(bird,0xffffff,.24,.14,.29,.19,.21,.14)
shape(bird,0x241333,.31,.14,.415,.088,.123,.055)
shape(bird,0xffffff,.33,.19,.47,.03,.03,.02)
shape(bird,0xff4866,.07,-.025,.43,.08,.04,.03)
shape(bird,0xff5231,-.15,.4,0,.085,.21,.1).rotation.z=.65
const wing=shape(bird,0xffad17,-.33,-.03,.32,.325,.18,.12)
const gates=[]
for(let i=0;i<10;i++){
 const g=new T.Group();scene.add(g);gates.push(g)
 for(const sign of [-1,1]){
 const tower=new T.Group();tower.position.y=sign*1.85
 if(sign>0)tower.rotation.z=Math.PI
 g.add(tower)
 shape(tower,0x493383,0,-6.2,0,.67,12, .67,rock)
 shape(tower,0x9052bd,0,-.31,0,.78,.49,.78,rock)
 shape(tower,0xffbb44,0,-.08,0,.76,.16,.76,rock)
 shape(tower,0x58fff5,0,-.34,.74,.11,.11,.05,new T.BoxGeometry(1,1,1),true).rotation.z=.785
 }
 g.visible=false
}
const $=s=>document.querySelector(s),title=$('main'),footer=$('footer'),pause=$('#pause'),score=$('#score')
let state='home',v=0,points=0,last=0,record=0,updated=false,deadAt=0
try{record=Number(localStorage.flabbyBest)||0}catch{}
$('#best').textContent=record
function overlay(message,button){
 title.innerHTML=message;$('#play').textContent=button
 title.hidden=footer.hidden=pause.hidden=false
 score.hidden=pause.hidden=true
}
function stop(){
 if(state==='fly'){state='paused';overlay('PAUSED','RESUME')}
}
pause.onclick=stop
document.onvisibilitychange=()=>{if(document.hidden)stop()}
function flap(){
 if(state==='dead'&&performance.now()-deadAt<380)return
 if(state==='home'||state==='dead'){
 points=0;score.textContent=0
 bird.scale.setScalar(1);bird.position.set(-Math.min(width*.21,4),0,0)
 gates.forEach((g,i)=>{
 g.visible=true;g.position.set(bird.position.x+5+i*5.4,i?Math.random()*6-3:0,0);g.passed=false
 })
 }
 title.hidden=footer.hidden=true;pause.hidden=score.hidden=false
 state='fly';v=6.9
}
onpointerdown=e=>{if(e.target!==pause&&e.isPrimary)flap()}
onkeydown=e=>{if(e.repeat)return
 if(e.code==='Space'){e.preventDefault();flap()}
 if(e.code==='Escape')stop()
}
function frame(now){
 const dt=Math.min(.04,(now-last)/1000);last=now
 if(state==='home'){
 bird.scale.setScalar(Math.min(2.55,width*.32));bird.position.y=Math.sin(now*.003)*.16
 }
 if(state==='fly'||state==='home')wing.rotation.z=Math.sin(now*.019)*.64
 if(state==='fly'){
 v-=21*dt;bird.position.y+=v*dt;bird.rotation.z=Math.max(-.85,v*.065)
 let hit=Math.abs(bird.position.y)>7.63
 for(const g of gates){
 g.position.x-=dt*Math.min(5.8,3.25+points*.065)
 const dx=g.position.x-bird.position.x
 if(Math.abs(dx)<1.08&&Math.abs(g.position.y-bird.position.y)>1.49)hit=true
 if(!g.passed&&dx< -1.08){g.passed=true;score.textContent=++points}
 if(g.position.x< -width/2-1.2){g.position.x+=54;g.position.y=Math.random()*6-3;g.passed=false}
 }
 if(hit){
 state='dead';deadAt=now
 record=Math.max(points,record);$('#best').textContent=record
 try{localStorage.flabbyBest=record}catch{}
 overlay('SCORE<br><i>'+points+'</i>','FLY AGAIN')
 if(updated)location.reload()
 }
 }
 renderer.render(scene,cam)
}
renderer.setAnimationLoop(frame)
if('serviceWorker' in navigator){
 const sw=navigator.serviceWorker
 if(sw.controller)sw.oncontrollerchange=()=>{
 updated=true
 if(state==='home'||state==='dead')location.reload()
 }
 sw.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
 const check=()=>reg.update().catch(()=>{})
 setInterval(check,60000);addEventListener('online',check);addEventListener('focus',check)
 }).catch(console.warn)
}
