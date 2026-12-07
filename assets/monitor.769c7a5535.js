(function(){
var stage=document.querySelector('.stage');if(!window.THREE||!stage)return;var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,px=0,vis=true;
addEventListener('pointermove',function(e){px=e.clientX/innerWidth-.5});
var cv=document.createElement('canvas');stage.appendChild(cv);var R;
try{R=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true})}catch(e){return}
R.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
var C=new THREE.PerspectiveCamera(40,1,.1,100),S=new THREE.Scene(),G=new THREE.Group();S.add(G);
var teal=0x4FD1C5,gold=0xE3C23A,dim=0x1D6B6B;
function E(geo,x,y,z,col,op,rz){var m=new THREE.LineSegments(new THREE.EdgesGeometry(geo),new THREE.LineBasicMaterial({color:col||teal,transparent:true,opacity:op||.9}));m.position.set(x,y,z);if(rz)m.rotation.z=rz;G.add(m);return m}
function L(pts,col,op){var l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts.map(function(p){return new THREE.Vector3(p[0],p[1],p[2])})),new THREE.LineBasicMaterial({color:col||dim,transparent:true,opacity:op||1}));G.add(l);return l}
G.add(new THREE.GridHelper(44,44,0x1D4B58,0x0F3441));
E(new THREE.CylinderGeometry(.3,.3,24,18),0,.35,0,teal,.9,Math.PI/2);
for(var i=-5;i<=5;i++)E(new THREE.CylinderGeometry(.34,.34,.07,18),i*2.2,.35,0,dim,.9,Math.PI/2);
var sat=new THREE.Vector3(0,8.2,-4.5),rings=[],dots=[],cp=[];
E(new THREE.BoxGeometry(.7,.45,.45),sat.x,sat.y,sat.z,gold,.95);E(new THREE.BoxGeometry(1.5,.04,.55),sat.x-1.25,sat.y,sat.z,gold,.8);E(new THREE.BoxGeometry(1.5,.04,.55),sat.x+1.25,sat.y,sat.z,gold,.8);
for(var a=0;a<=64;a++)cp.push(new THREE.Vector3(Math.cos(a/64*6.2832),Math.sin(a/64*6.2832),0));
var circleGeo=new THREE.BufferGeometry().setFromPoints(cp);
[-8,-4,0,4,8].forEach(function(x,k){
 E(new THREE.CylinderGeometry(.04,.04,1,6),x,.5,1.5,dim,1);E(new THREE.BoxGeometry(.42,.56,.3),x,1.25,1.5,teal,1);E(new THREE.CylinderGeometry(.015,.015,.5,4),x+.18,1.78,1.5,gold,1);
 L([[x,0,1.5],[x,.35,.32]],dim);
 var tip=new THREE.Vector3(x+.18,2.05,1.5);
 for(var r=0;r<2;r++){var ring=new THREE.LineLoop(circleGeo,new THREE.LineBasicMaterial({color:gold,transparent:true,opacity:0}));ring.position.copy(tip);ring.rotation.x=Math.PI/2;ring.userData.ph=(k*.23+r*.5)%1;G.add(ring);rings.push(ring)}
 var mid=new THREE.Vector3((tip.x+sat.x)/2,5.6+Math.abs(k-2)*.3,(tip.z+sat.z)/2),curve=new THREE.QuadraticBezierCurve3(tip,mid,sat);
 G.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)),new THREE.LineBasicMaterial({color:dim,transparent:true,opacity:.6})));
 var dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(9),3));
 var dp=new THREE.Points(dg,new THREE.PointsMaterial({color:gold,size:.14}));dp.frustumCulled=false;G.add(dp);dots.push({p:dp,c:curve,o:k*.17});
});
C.position.set(0,4.2,17);C.lookAt(0,3,0);
function tick(t){rings.forEach(function(r){var s=(t*.5+r.userData.ph)%1;r.scale.setScalar(.15+s*1.6);r.material.opacity=(1-s)*.85});
 dots.forEach(function(d){var a=d.p.geometry.attributes.position.array;for(var j=0;j<3;j++){var u=(t*.22+d.o+j/3)%1,q=d.c.getPoint(u);a[j*3]=q.x;a[j*3+1]=q.y;a[j*3+2]=q.z}d.p.geometry.attributes.position.needsUpdate=true});
 G.rotation.y=Math.sin(t*.12)*.22+px*.3}
function size(){var w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix();G.position.x=w>1000?3.4:0;G.position.y=w>1000?-.4:-.8;G.scale.setScalar(w>1000?1.05:.6);if(reduce){tick(2);R.render(S,C)}}
new ResizeObserver(size).observe(stage);size();
new IntersectionObserver(function(a){vis=a[0].isIntersecting}).observe(stage);
var t0=performance.now();(function loop(n){requestAnimationFrame(loop);if(reduce||!vis)return;tick((n-t0)/1000);R.render(S,C)})(t0);
})();
