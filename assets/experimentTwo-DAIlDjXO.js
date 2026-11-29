import{t as e}from"./gsap-CSS7q31_.js";import{D as t,E as n,O as r,S as i,T as a,_ as o,a as s,d as c,f as l,g as u,h as d,k as f,n as p,o as m,s as h,t as g,w as _}from"./OrbitControls-ChX9X87P.js";function v({seed:e=Date.now(),particleDensity:t=120,branchDepth:n=7,rootCount:r=5}={}){let i=y(e),a=[],s=[],c=[],l=new h(0xffffff),u=new h(0xffffff),d=new h(0xffffff);function p(e,t){return e+i()*(t-e)}function m(e,t,n=1){let r=e.x+p(-t,t),i=e.y+p(-t,t),s=e.z+p(-t,t),c=o.clamp((i+.5)/9,0,1),f=new h;c<.55?f.copy(l).lerp(u,c/.55):f.copy(u).lerp(d,(c-.55)/.45),f.multiplyScalar(p(.88,1.08)),a.push({x:r,y:i,z:s,intensity:n,r:f.r,g:f.g,b:f.b})}function g(e,t){s.push(e.x,e.y,e.z,t.x,t.y,t.z)}function _({start:e,direction:n,length:r,radius:i,depth:a,type:o=`branch`}){if(a<=0||r<.15){c.push(e.clone());return}let s=Math.max(5,Math.ceil(r*5)),l=n.clone().normalize(),u=e.clone(),d=[],h=new f(p(-.12,.12),p(-.04,.12),p(-.12,.12));for(let e=0;e<=s;e++){let n=e/s;d.push(u.clone());let a=i*(1-n*.65),o=Math.max(1,Math.ceil(t*r/s));for(let e=0;e<o;e++){let e=new f(p(-a,a),p(-a,a),p(-a,a));m(u.clone().add(e),a*.12,p(.55,1))}if(e<s){let e=l.clone().add(h.clone().multiplyScalar(.08)).normalize(),t=u.clone().add(e.clone().multiplyScalar(r/s));g(u,t),u.copy(t),l.copy(e)}}if(a>1){let e=Math.floor(o===`root`?p(1,2):p(2,3));for(let t=0;t<e;t++){let e=d[Math.floor(p(d.length*.45,d.length*.85))],t=o===`root`?.65:.8;_({start:e,direction:l.clone().add(new f(p(-t,t),o===`root`?p(-.25,.1):p(.1,.65),p(-t,t))).normalize(),length:r*p(.55,.78),radius:i*p(.55,.75),depth:a-1,type:o})}}else c.push(d[d.length-1].clone())}_({start:new f(0,0,0),direction:new f(0,1,0),length:9,radius:.8,depth:n,type:`trunk`});for(let e=0;e<r;e++){let t=e/r*Math.PI*2,n=new f(Math.cos(t)*p(.6,1),p(-.35,-.15),Math.sin(t)*p(.6,1)).normalize();_({start:new f(0,0,0),direction:n,length:p(2.5,4),radius:p(.18,.28),depth:3,type:`root`})}function v(e){let t=p(1.2,2.4)*2,n=p(1,1.8)*2,r=p(1.2,2.4)*2,a=Math.floor(p(2e3,8e3));for(let o=0;o<a;o++){let a=p(0,Math.PI*2),o=Math.acos(p(-1,1)),s=Math.cbrt(i()),c=p(.82,1.18),l=Math.sin(o)*Math.cos(a),u=Math.cos(o),d=Math.sin(o)*Math.sin(a);m(new f(e.x+l*t*s*c,e.y+u*n*s*c,e.z+d*r*s*c),p(.015,.045),p(.45,1))}}for(let e of c)e.y>5.5&&v(e);let b=new Float32Array(a.length*3),x=new Float32Array(a.length),S=new Float32Array(a.length*3);return a.forEach((e,t)=>{let n=t*3;b[n]=e.x,b[n+1]=e.y,b[n+2]=e.z,x[t]=e.intensity,S[n]=e.r,S[n+1]=e.g,S[n+2]=e.b}),{seed:e,particlePositions:b,particleIntensities:x,particleColors:S,connections:new Float32Array(s),particleCount:a.length}}function y(e){let t=e>>>0;return function(){t+=0x6d2b79f5;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function b({size:e=2,pixelRatio:n=Math.min(window.devicePixelRatio,2)}={}){return new t({uniforms:{uSize:{value:e},uPixelRatio:{value:n},uTime:{value:0},uOpacity:{value:.55}},vertexShader:`
            uniform float uSize;
            uniform float uPixelRatio;
            uniform float uTime;

            attribute float aIntensity;
            attribute vec3 aColor;

            varying vec3 vColor;
            varying float vIntensity;
            varying float vFlicker;

            void main() {
                vIntensity = aIntensity;
                vColor = aColor;

                vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
                gl_Position = projectionMatrix * viewPosition;

                float flicker = sin(
                    uTime * 1.2 +
                    position.x * 3.0 +
                    position.y * 2.0 +
                    position.z * 4.0
                );

                vFlicker = 0.92 + flicker * 0.08;

                float perspective = 300.0 / max(1.0, -viewPosition.z);

                gl_PointSize = uSize * uPixelRatio * perspective;
                gl_PointSize *= 0.65 + aIntensity * 0.5;
                gl_PointSize = clamp(gl_PointSize, 1.0, 8.0);
            }
        `,fragmentShader:`
            uniform float uOpacity;

            varying float vIntensity;
            varying float vFlicker;
            varying vec3 vColor;

            void main() {
                
                vec2 centered = gl_PointCoord - vec2(0.5);
                float distanceToCenter = length(centered);

                float core = 1.0 - smoothstep(0.05, 0.22, distanceToCenter);
                float glow = exp(-distanceToCenter * 9.0);

                float alpha = core * 0.55 + glow * 0.18;
                alpha *= vIntensity * vFlicker * uOpacity;

                if (alpha < 0.008) discard;

                gl_FragColor = vec4(vColor, alpha);

                #include <colorspace_fragment>
            }
        `,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,toneMapped:!1})}var x=20261129,S=document.querySelector(`#tree-scene`),C=document.querySelector(`#tree-canvas`),w=document.querySelector(`#tree-status`),T=document.querySelector(`#regenerate-tree`),E=document.querySelector(`#reset-tree`);if(!S||!C)throw Error(`No se encontró el contenedor de la escena del árbol.`);var D=new n;D.background=new h(197379),D.fog=new c(197379,.018);var O=new i(45,S.clientWidth/S.clientHeight,.1,200);O.position.set(13,11,19),O.lookAt(0,4.5,0);var k=new p({canvas:C,antialias:!0,alpha:!1});k.setSize(S.clientWidth,S.clientHeight),k.setPixelRatio(Math.min(window.devicePixelRatio,2)),k.outputColorSpace=a,k.toneMapping=4,k.toneMappingExposure=1.2;var A=new g(O,k.domElement);A.enableDamping=!0,A.dampingFactor=.05,A.enablePan=!1,A.minDistance=7,A.maxDistance=35,A.minPolarAngle=Math.PI/7,A.maxPolarAngle=Math.PI/2.05,A.target.set(0,10,0);var j=b({size:3.2,pixelRatio:k.getPixelRatio()}),M=null,N=x;function P(){M&&=(e.killTweensOf(M.scale),D.remove(M),M.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material!==j&&e.material.dispose()}),null)}function F(t){P();let n=v({seed:t,particleDensity:180,branchDepth:5,rootCount:7});M=new l;let r=new m;r.setAttribute(`position`,new s(n.particlePositions,3)),r.setAttribute(`aIntensity`,new s(n.particleIntensities,1)),r.setAttribute(`aColor`,new s(n.particleColors,3)),r.computeBoundingSphere();let i=new _(r,j);i.frustumCulled=!1,M.add(i);let a=new m;a.setAttribute(`position`,new s(n.connections,3));let o=new d({color:0xffffff,transparent:!0,opacity:.2,depthWrite:!1,blending:2}),c=new u(a,o);M.add(c),M.scale.set(1,.001,1),D.add(M),e.to(M.scale,{y:1,duration:3.5,ease:`power3.out`}),w&&(w.textContent=`${n.particleCount.toLocaleString(`es-AR`)} PARTICLES`),console.log(`Tree generated:`,{seed:n.seed,particles:n.particleCount,connections:n.connections.length/6})}function I(){e.killTweensOf(O.position),e.killTweensOf(A.target),e.to(O.position,{x:13,y:11,z:19,duration:1.2,ease:`power3.out`}),e.to(A.target,{x:0,y:8,z:0,duration:1.2,ease:`power3.out`})}T?.addEventListener(`click`,()=>{N=Math.floor(Math.random()*0x7fffffff),F(N)}),E?.addEventListener(`click`,()=>{N=x,F(x),I()});var L=new ResizeObserver(()=>{let e=S.clientWidth,t=S.clientHeight;e&&t&&(O.aspect=e/t,O.updateProjectionMatrix(),k.setSize(e,t),k.setPixelRatio(Math.min(window.devicePixelRatio,2)),j.uniforms.uPixelRatio.value=k.getPixelRatio())});L.observe(S);var R=new r;function z(){requestAnimationFrame(z),R.update();let e=R.getElapsed();j.uniforms.uTime.value=e,A.update(),k.render(D,O)}F(x),z(),window.addEventListener(`beforeunload`,()=>{L.disconnect(),P(),j.dispose(),A.dispose(),k.dispose()});