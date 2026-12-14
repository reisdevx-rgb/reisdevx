import { useEffect, useMemo, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame, useLoader, useThree, type ThreeEvent } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import phoneScreenUrl from '@/assets/reisdevx-instagram-optimized.svg';

function roundedShape(w: number, h: number, r: number) {
  const x = w / 2, y = h / 2;
  return new THREE.Shape().moveTo(-x+r,-y).lineTo(x-r,-y)
    .quadraticCurveTo(x,-y,x,-y+r).lineTo(x,y-r)
    .quadraticCurveTo(x,y,x-r,y).lineTo(-x+r,y)
    .quadraticCurveTo(-x,y,-x,y-r).lineTo(-x,-y+r)
    .quadraticCurveTo(-x,-y,-x+r,-y);
}

const REST_ROTATION = new THREE.Euler(0, -.12, 0);
const REST_QUATERNION = new THREE.Quaternion().setFromEuler(REST_ROTATION);
const RETURN_DELAY_MS = 1500;
const RETURN_DURATION_MS = 450;

function PhoneModel() {
  const texture = useLoader(THREE.TextureLoader, phoneScreenUrl);
  const gl = useThree(s => s.gl);
  const group = useRef<THREE.Group>(null);
  const drag = useRef<{id:number,x:number,y:number}|null>(null);
  const returnAt = useRef<number | null>(null);
  const returnFrom = useRef(new THREE.Quaternion());

  const scheduleReturn = () => {
    if (!drag.current) return;
    drag.current = null;
    if (!group.current || group.current.quaternion.angleTo(REST_QUATERNION) < .001) {
      returnAt.current = null;
      return;
    }
    returnFrom.current.copy(group.current.quaternion);
    returnAt.current = performance.now() + RETURN_DELAY_MS;
  };

  useFrame(() => {
    const model = group.current;
    const start = returnAt.current;
    if (!model || drag.current || start === null) return;
    const elapsed = performance.now() - start;
    if (elapsed < 0) return;
    const t = Math.min(1, elapsed / RETURN_DURATION_MS);
    const eased = t * t * (3 - 2 * t);
    model.quaternion.slerpQuaternions(returnFrom.current, REST_QUATERNION, eased);
    if (t === 1) {
      model.quaternion.copy(REST_QUATERNION);
      returnAt.current = null;
    }
  });
  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = Math.min(16, gl.capabilities.getMaxAnisotropy());
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = true;
    texture.needsUpdate = true;
  }, [texture, gl]);
  const geometry = useMemo(() => {
    const body = new THREE.ExtrudeGeometry(roundedShape(3.18,5.9,.37), {depth:.18,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:8,curveSegments:24});
    const glass = new THREE.ShapeGeometry(roundedShape(3.13,5.85,.34),24);
    const screen = new THREE.ShapeGeometry(roundedShape(2.99,5.70,.30),24);
    const uv=screen.attributes.uv;
    const pos=screen.attributes.position;
    for(let i=0;i<uv.count;i++) uv.setXY(i,pos.getX(i)/2.99+.5,pos.getY(i)/5.70+.5);
    uv.needsUpdate=true;
    return {body,glass,screen};
  },[]);
  useEffect(()=>()=>{geometry.body.dispose();geometry.glass.dispose();geometry.screen.dispose()},[geometry]);
  const down=(e:ThreeEvent<PointerEvent>)=>{
    if(drag.current || (e.pointerType==='mouse' && e.button!==0))return;
    e.stopPropagation();
    returnAt.current = null;
    drag.current={id:e.pointerId,x:e.clientX,y:e.clientY};
    (e.target as unknown as {setPointerCapture(id:number):void}).setPointerCapture(e.pointerId);
  };
  const move=(e:ThreeEvent<PointerEvent>)=>{
    const d=drag.current;
    if(!d||d.id!==e.pointerId||!group.current)return;
    e.stopPropagation();
    group.current.rotation.y+=(e.clientX-d.x)*.009;
    group.current.rotation.x=THREE.MathUtils.clamp(group.current.rotation.x+(e.clientY-d.y)*.006,-.65,.65);
    d.x=e.clientX;d.y=e.clientY;
  };
  const up=(e:ThreeEvent<PointerEvent>)=>{
    if(drag.current?.id!==e.pointerId)return;
    scheduleReturn();
    e.stopPropagation();
    const t=e.target as unknown as {hasPointerCapture(id:number):boolean;releasePointerCapture(id:number):void};
    if(t.hasPointerCapture(e.pointerId))t.releasePointerCapture(e.pointerId);
  };
  // Native cancellation also covers a browser taking over a vertical touch scroll.
  useEffect(()=>{
    const reset=()=>{scheduleReturn()};
    gl.domElement.addEventListener('pointercancel',reset);
    gl.domElement.addEventListener('lostpointercapture',reset);
    window.addEventListener('blur',reset);
    return()=>{gl.domElement.removeEventListener('pointercancel',reset);gl.domElement.removeEventListener('lostpointercapture',reset);window.removeEventListener('blur',reset)};
  },[gl]);
  return (
    <group ref={group} rotation={[0,-.12,0]} onPointerDown={down} onPointerMove={move} onPointerUp={up}>
      <mesh geometry={geometry.body}>
        <meshStandardMaterial color="#65717e" metalness={.95} roughness={.27}/>
      </mesh>
      <mesh geometry={geometry.glass} position={[0,0,.219]}>
        <meshBasicMaterial color="#020305"/>
      </mesh>
      <mesh geometry={geometry.screen} position={[0,0,.223]}>
        <meshBasicMaterial map={texture} toneMapped={false}/>
      </mesh>
      <mesh position={[1.63,.7,.09]}>
        <boxGeometry args={[.035,.58,.10]}/>
        <meshStandardMaterial color="#586370" metalness={.9} roughness={.25}/>
      </mesh>
      {[-.02,.62].map(y=><mesh key={y} position={[-1.63,y,.09]}><boxGeometry args={[.035,.42,.10]}/><meshStandardMaterial color="#586370" metalness={.9} roughness={.25}/></mesh>)}
    </group>
  );
}

export function ThreeDPhone() {
  const [mounted,setMounted]=useState(false);
  const [canvasKey,setCanvasKey]=useState(0);
  useEffect(()=>{setMounted(true)},[]);
  return (
    <div role="img" aria-label="Modelo 3D interativo com representação do Instagram da ReisDevX" className="relative mx-auto aspect-[4/5] w-full max-w-[320px] md:aspect-[3/4] md:max-w-full lg:h-[600px] lg:aspect-auto">
      {mounted&&<Canvas key={canvasKey} dpr={[1.5,3]} style={{touchAction:'pan-y'}} gl={{antialias:true,precision:'highp',powerPreference:'high-performance'}} camera={{position:[0,0,12.2],fov:35}} onCreated={({gl})=>{
        gl.domElement.addEventListener('webglcontextlost',e=>e.preventDefault(),{once:true});
        gl.domElement.addEventListener('webglcontextrestored',()=>setCanvasKey(k=>k+1),{once:true});
      }}>
        <ambientLight intensity={1.2}/>
        <directionalLight position={[5,5,5]} intensity={1.5}/>
        <pointLight position={[-10,-10,-10]} intensity={.6}/>
        <Suspense fallback={null}><PhoneModel/><Environment preset="city"/></Suspense>
      </Canvas>}
    </div>
  );
}
