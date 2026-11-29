import{t as e}from"./gsap-CSS7q31_.js";import{C as t,E as n,S as r,T as i,_ as a,a as o,b as s,c,f as l,k as u,n as d,o as f,p,r as m,s as h,t as g,u as _,v}from"./OrbitControls-ChX9X87P.js";function y({seed:e=Date.now(),size:t=32,segments:n=180,maxHeight:r=9,peakCount:i=5}={}){let a=ee(e),s=[];for(let e=0;e<i;e++)s.push({x:b(-.4,.4,a),z:b(-.4,.4,a),radius:b(.16,.32,a),height:b(.65,1,a)});let c=(n+1)*(n+1),l=new Float32Array(c*3),u=new Float32Array(c),d=new Uint32Array(n*n*6),p=new Float32Array(c*2),m=0;function h(e,t){let n=0;for(let r of s){let i=(e-r.x)/r.radius,a=(t-r.z)/r.radius,o=i*i+a*a,s=Math.exp(-o*2.2)*r.height;n=Math.max(n,s)}return n}function g(t,n){let i=1-S(.38,1,Math.sqrt(t*t+n*n)),a=w(t*3.2,n*3.2,e,5),o=w(t*11,n*11,e+1e3,3),s=T(t*4.5,n*4.5,e+2e3,4),c=h(t,n),l=(.28+a*.55)*i,u=s*.18*i,d=c*.38*i,f=(o-.5)*.12*i;return Math.max(0,l+u+d+f-.12)**1.25*r}let _=0;for(let e=0;e<=n;e++)for(let i=0;i<=n;i++){let a=i/n*2-1,o=e/n*2-1,s=g(a,o),c=t/2*a,d=t/2*o,f=_*3;l[f]=c,l[f+1]=s,l[f+2]=d,u[_]=s/r,p[_*2]=i/n,p[_*2+1]=e/n,m=Math.max(m,s),_++}let v=0;for(let e=0;e<n;e++)for(let t=0;t<n;t++){let r=e*(n+1)+t,i=r+1,a=r+n+1,o=a+1;d[v++]=r,d[v++]=a,d[v++]=i,d[v++]=i,d[v++]=a,d[v++]=o}let y=new f;return y.setAttribute(`position`,new o(l,3)),y.setAttribute(`uv`,new o(p,2)),y.setAttribute(`aElevation`,new o(u,1)),y.setIndex(new o(d,1)),y.computeVertexNormals(),y.computeBoundingBox(),y.computeBoundingSphere(),{geometry:y,seed:e,vertexCount:c,maxElevation:m}}function ee(e){let t=e>>>0;return function(){t+=0x6d2b79f5;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function b(e,t,n){return e+n()*(t-e)}function x(e,t,n){let r=Math.imul(e,374761393)+Math.imul(t,668265263)+Math.imul(n|0,0x55fdc781);return r=Math.imul(r^r>>>13,0x4bf19f61),r^=r>>>16,(r>>>0)/0xffffffff}function S(e,t,n){let r=a.clamp((n-e)/(t-e),0,1);return r*r*(3-2*r)}function C(e,t,n){let r=Math.floor(e),i=Math.floor(t),o=r+1,s=i+1,c=S(0,1,e-r),l=S(0,1,t-i),u=x(r,i,n),d=x(o,i,n),f=x(r,s,n),p=x(o,s,n),m=a.lerp(u,d,c),h=a.lerp(f,p,c);return a.lerp(m,h,l)}function w(e,t,n,r=5){let i=0,a=.5,o=1,s=0;for(let c=0;c<r;c++)i+=C(e*o,t*o,n+c*100)*a,s+=a,a*=.5,o*=2;return i/s}function T(e,t,n,r=4){let i=w(e,t,n,r);return 1-Math.abs(i*2-1)}function te({lowColor:e=2369579,middleColor:t=4541006,highColor:n=7830912,roughness:r=.92,metalness:i=.03}={}){let a={uRevealHeight:{value:-1},uRevealSoftness:{value:.65},uScanColor:{value:new h(0xcbd4dc)}},o=new s({color:0xffffff,roughness:r,metalness:i,side:0});return o.onBeforeCompile=r=>{r.uniforms.uLowColor={value:new h(e)},r.uniforms.uMiddleColor={value:new h(t)},r.uniforms.uHighColor={value:new h(n)},r.uniforms.uRevealHeight=a.uRevealHeight,r.uniforms.uRevealSoftness=a.uRevealSoftness,r.uniforms.uScanColor=a.uScanColor,r.vertexShader=r.vertexShader.replace(`#include <common>`,`
            #include <common>

            attribute float aElevation;

            varying float vElevation;
            varying float vTerrainWorldY;
            `),r.vertexShader=r.vertexShader.replace(`#include <begin_vertex>`,`
            #include <begin_vertex>

            vElevation = aElevation;

            // Unique name: avoids collision with Three.js chunks.
            vTerrainWorldY = (modelMatrix * vec4(transformed, 1.0)).y;
            `),r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`
            #include <common>

            uniform vec3 uLowColor;
            uniform vec3 uMiddleColor;
            uniform vec3 uHighColor;

            uniform float uRevealHeight;
            uniform float uRevealSoftness;

            uniform vec3 uScanColor;

            varying float vElevation;
            varying float vTerrainWorldY;
            `),r.fragmentShader=r.fragmentShader.replace(`#include <color_fragment>`,`
            #include <color_fragment>

            // TERRAIN COLOR GRADIENT

            float lowerBlend = smoothstep(
                0.05,
                0.55,
                vElevation
            );

            float upperBlend = smoothstep(
                0.55,
                0.95,
                vElevation
            );

            vec3 terrainColor = mix(
                uLowColor,
                uMiddleColor,
                lowerBlend
            );

            terrainColor = mix(
                terrainColor,
                uHighColor,
                upperBlend
            );

            diffuseColor.rgb *= terrainColor;

            // TERRAIN REVEAL

            float revealDistance =
                uRevealHeight - vTerrainWorldY;

            if (revealDistance < 0.0) {
                discard;
            }

            // SCAN EDGE

            float scanEdge = 1.0 - smoothstep(
                0.0,
                uRevealSoftness,
                revealDistance
            );

            diffuseColor.rgb = mix(
                diffuseColor.rgb,
                uScanColor,
                scanEdge * 0.22
            );
            `),o.userData.shader=r},o.userData.revealUniforms=a,o}var E=document.querySelector(`#mountain-scene`),D=document.querySelector(`#mountain-canvas`),O=document.querySelector(`#mountain-vertices`),k=document.querySelector(`#mountain-seed`),ne=document.querySelector(`#regenerate-mountain`),re=document.querySelector(`#reset-mountain`);if(!E||!D)throw Error(`Mountain scene elements not found.`);var A=new d({canvas:D,antialias:!0,powerPreference:`high-performance`});A.setPixelRatio(Math.min(window.devicePixelRatio,2)),A.outputColorSpace=i,A.toneMapping=4,A.toneMappingExposure=1.1,A.shadowMap.enabled=!0,A.shadowMap.type=1;var j=new n;j.background=new h(526344),j.fog=new _(526344,40,100);var M=new r(40,1,.1,200),N=new u(15,6,19);new u(24,19,28),new u(0,1,0);var P=new u(0,3,0);M.position.copy(N);var F=new g(M,A.domElement);F.enableDamping=!0,F.dampingFactor=.05,F.enablePan=!1,F.minDistance=10,F.maxDistance=65,F.minPolarAngle=.2,F.maxPolarAngle=Math.PI*.48,F.target.copy(P),F.update();var I=new m(0xffffff,0);j.add(I);var L=new p(0xffffff,1053206,0);j.add(L);var R=new c(0xffffff,0);R.position.set(-18,30,16),R.castShadow=!0,R.shadow.mapSize.set(2048,2048),R.shadow.camera.left=-25,R.shadow.camera.right=25,R.shadow.camera.top=25,R.shadow.camera.bottom=-25,R.shadow.camera.near=.1,R.shadow.camera.far=80,R.shadow.normalBias=.035,j.add(R);var z=new c(0xc5d3e0,0);z.position.set(20,12,-20),j.add(z);var B=new c(0xffffff,0);B.position.set(0,18,25),j.add(B);var V=new t(120,120),H=new s({color:526602,roughness:.95,metalness:.02}),U=new v(V,H);U.rotation.x=-Math.PI/2,U.position.y=-.12,U.receiveShadow=!0,j.add(U);var W=new l;j.add(W);var G=null,K=null,q=null;function J(){return Math.floor(Math.random()*0xffffffff)>>>0}var Y=J();function ie(){I.intensity=0,L.intensity=0,R.intensity=0,z.intensity=0,B.intensity=0}function ae(t){q&&q.kill(),ie();let n=G.material.userData.revealUniforms;n.uRevealHeight.value=t+1,G.scale.y=.001,window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?(G.scale.y=1,I.intensity=.45,L.intensity=1.1,R.intensity=2.8,z.intensity=1,B.intensity=1.4,F.enabled=!0,F.update()):(q=e.timeline({}),q.to(G.scale,{y:1.04,duration:4,ease:`power3.out`},0),q.to(G.scale,{y:1,duration:.8,ease:`power2.out`},3.8),q.to(F.target,{x:P.x,y:P.y,z:P.z,duration:5,ease:`power3.inOut`},0),q.to(I,{intensity:.45,duration:2.5},.3),q.to(L,{intensity:1.1,duration:2.8},.4),q.to(R,{intensity:2.8,duration:3},.2),q.to(z,{intensity:1,duration:2.8},.5),q.to(B,{intensity:1.4,duration:3},.8))}function X(e){q&&=(q.kill(),null),G&&=(W.remove(G),G.geometry.dispose(),G.material.dispose(),null);let t=y({seed:e,size:32,segments:180,maxHeight:9,peakCount:5}),n=te();G=new v(t.geometry,n),G.castShadow=!0,G.receiveShadow=!0,W.add(G),K=t.seed,O&&(O.textContent=t.vertexCount.toLocaleString(`es-AR`)),k&&(k.textContent=K),ae(t.maxElevation)}ne?.addEventListener(`click`,()=>{let e=J();for(;e===K;)e=J();X(e)}),re?.addEventListener(`click`,()=>{X(Y)});function Z(){let e=E.clientWidth,t=E.clientHeight;e&&t&&(M.aspect=e/t,M.updateProjectionMatrix(),A.setSize(e,t,!1))}var Q=new ResizeObserver(Z);Q.observe(E),X(Y),Z();function $(){requestAnimationFrame($),F.update(),A.render(j,M)}$(),window.addEventListener(`pagehide`,()=>{q&&q.kill(),Q.disconnect(),F.dispose(),G&&(G.geometry.dispose(),G.material.dispose()),V.dispose(),H.dispose(),A.dispose()},{once:!0});