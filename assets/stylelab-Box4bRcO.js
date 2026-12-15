const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./RoomEnvironment-D913svc4.js","./three.module-C39vRwXi.js"])))=>i.map(i=>d[i]);
import{P as pt,C as K,F as gt,E as me,d as De,O as pe,R as Rt,S as Ce,a as kt,l as Nt}from"./character-BRfYujP-.js";import{h as O,g as Ae,V as A,a3 as tt,R as we,a4 as Me,a5 as Se,s as V,a6 as H,a7 as W,a8 as At,a9 as _e,aa as Ue,ab as nt,ac as rt,ad as zt,d as G,ae as Vt,af as Ot,ag as It,a2 as Je,ah as Ft,ai as Lt,aj as Bt,m as jt,t as xt,ak as lt,c as I,J as Ee,b as ct,al as ut,am as Ht,an as Wt,C as Gt,S as Zt,W as qt,A as Qt,K as Yt,N as $t,r as Xt,M as ge,v as Kt,u as Jt,H as ei,G as ti,o as ii,P as ai,q as dt,j as ft,i as ht,ao as si,I as oi,O as ni}from"./three.module-C39vRwXi.js";import{O as ri}from"./OrbitControls-CQ2LwYqV.js";const li="modulepreload",ci=function(i,e){return new URL(i,e).href},vt={},ui=function(e,t,a){let s=Promise.resolve();if(t&&t.length>0){let f=function(u){return Promise.all(u.map(m=>Promise.resolve(m).then(g=>({status:"fulfilled",value:g}),g=>({status:"rejected",reason:g}))))};const c=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),v=l?.nonce||l?.getAttribute("nonce");s=f(t.map(u=>{if(u=ci(u,a),u in vt)return;vt[u]=!0;const m=u.endsWith(".css"),g=m?'[rel="stylesheet"]':"";if(a)for(let p=c.length-1;p>=0;p--){const M=c[p];if(M.href===u&&(!m||M.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${g}`))return;const h=document.createElement("link");if(h.rel=m?"stylesheet":li,m||(h.as="script"),h.crossOrigin="",h.href=u,v&&h.setAttribute("nonce",v),document.head.appendChild(h),m)return new Promise((p,M)=>{h.addEventListener("load",p),h.addEventListener("error",()=>M(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(c){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=c,window.dispatchEvent(l),!l.defaultPrevented)throw c}return s.then(c=>{for(const l of c||[])l.status==="rejected"&&r(l.reason);return e().catch(r)})},Re={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new A},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ae},cameraProjectionMatrixInverse:{value:new Ae},cameraWorldMatrix:{value:new Ae},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new O(-1,-1,-1)},sceneBoxMax:{value:new O(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},ke={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Xe={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function di(i=5){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=fi(e),a=t.length,s=new Uint8Array(a*4);for(let c=0;c<a;++c){const l=t[c],v=2*Math.PI*l/a,f=new O(Math.cos(v),Math.sin(v),0).normalize();s[c*4]=(f.x*.5+.5)*255,s[c*4+1]=(f.y*.5+.5)*255,s[c*4+2]=127,s[c*4+3]=255}const r=new tt(s,e,e);return r.wrapS=we,r.wrapT=we,r.needsUpdate=!0,r}function fi(i){const e=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),t=e*e,a=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let c=1;c<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),a[s*e+r]!==0){r-=2,s++;continue}else a[s*e+r]=c++;r++,s--}return a}const Ne={defines:{SAMPLES:16,SAMPLE_VECTORS:Mt(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new A},cameraProjectionMatrixInverse:{value:new Ae},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Mt(i,e,t){const a=hi(i,e,t);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const c=a[r];s+=`vec3(${c.x}, ${c.y}, ${c.z})${r<i-1?",":")"}`}return s}function hi(i,e,t){const a=[];for(let s=0;s<i;s++){const r=2*Math.PI*e*s/i,c=Math.pow(s/(i-1),t);a.push(new O(Math.cos(r),Math.sin(r),c))}return a}class vi{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let a,s,r;const c=.5*(Math.sqrt(3)-1),l=(e+t)*c,v=Math.floor(e+l),f=Math.floor(t+l),u=(3-Math.sqrt(3))/6,m=(v+f)*u,g=v-m,h=f-m,p=e-g,M=t-h;let P,y;p>M?(P=1,y=0):(P=0,y=1);const w=p-P+u,T=M-y+u,b=p-1+2*u,C=M-1+2*u,_=v&255,U=f&255,o=this.perm[_+this.perm[U]]%12,n=this.perm[_+P+this.perm[U+y]]%12,d=this.perm[_+1+this.perm[U+1]]%12;let x=.5-p*p-M*M;x<0?a=0:(x*=x,a=x*x*this._dot(this.grad3[o],p,M));let S=.5-w*w-T*T;S<0?s=0:(S*=S,s=S*S*this._dot(this.grad3[n],w,T));let E=.5-b*b-C*C;return E<0?r=0:(E*=E,r=E*E*this._dot(this.grad3[d],b,C)),70*(a+s+r)}noise3d(e,t,a){let s,r,c,l;const f=(e+t+a)*.3333333333333333,u=Math.floor(e+f),m=Math.floor(t+f),g=Math.floor(a+f),h=1/6,p=(u+m+g)*h,M=u-p,P=m-p,y=g-p,w=e-M,T=t-P,b=a-y;let C,_,U,o,n,d;w>=T?T>=b?(C=1,_=0,U=0,o=1,n=1,d=0):w>=b?(C=1,_=0,U=0,o=1,n=0,d=1):(C=0,_=0,U=1,o=1,n=0,d=1):T<b?(C=0,_=0,U=1,o=0,n=1,d=1):w<b?(C=0,_=1,U=0,o=0,n=1,d=1):(C=0,_=1,U=0,o=1,n=1,d=0);const x=w-C+h,S=T-_+h,E=b-U+h,te=w-o+2*h,ie=T-n+2*h,ae=b-d+2*h,se=w-1+3*h,oe=T-1+3*h,R=b-1+3*h,q=u&255,Q=m&255,Y=g&255,be=this.perm[q+this.perm[Q+this.perm[Y]]]%12,ye=this.perm[q+C+this.perm[Q+_+this.perm[Y+U]]]%12,Te=this.perm[q+o+this.perm[Q+n+this.perm[Y+d]]]%12,Pe=this.perm[q+1+this.perm[Q+1+this.perm[Y+1]]]%12;let F=.6-w*w-T*T-b*b;F<0?s=0:(F*=F,s=F*F*this._dot3(this.grad3[be],w,T,b));let L=.6-x*x-S*S-E*E;L<0?r=0:(L*=L,r=L*L*this._dot3(this.grad3[ye],x,S,E));let B=.6-te*te-ie*ie-ae*ae;B<0?c=0:(B*=B,c=B*B*this._dot3(this.grad3[Te],te,ie,ae));let j=.6-se*se-oe*oe-R*R;return j<0?l=0:(j*=j,l=j*j*this._dot3(this.grad3[Pe],se,oe,R)),32*(s+r+c+l)}noise4d(e,t,a,s){const r=this.grad4,c=this.simplex,l=this.perm,v=(Math.sqrt(5)-1)/4,f=(5-Math.sqrt(5))/20;let u,m,g,h,p;const M=(e+t+a+s)*v,P=Math.floor(e+M),y=Math.floor(t+M),w=Math.floor(a+M),T=Math.floor(s+M),b=(P+y+w+T)*f,C=P-b,_=y-b,U=w-b,o=T-b,n=e-C,d=t-_,x=a-U,S=s-o,E=n>d?32:0,te=n>x?16:0,ie=d>x?8:0,ae=n>S?4:0,se=d>S?2:0,oe=x>S?1:0,R=E+te+ie+ae+se+oe,q=c[R][0]>=3?1:0,Q=c[R][1]>=3?1:0,Y=c[R][2]>=3?1:0,be=c[R][3]>=3?1:0,ye=c[R][0]>=2?1:0,Te=c[R][1]>=2?1:0,Pe=c[R][2]>=2?1:0,F=c[R][3]>=2?1:0,L=c[R][0]>=1?1:0,B=c[R][1]>=1?1:0,j=c[R][2]>=1?1:0,ot=c[R][3]>=1?1:0,ze=n-q+f,Ve=d-Q+f,Oe=x-Y+f,Ie=S-be+f,Fe=n-ye+2*f,Le=d-Te+2*f,Be=x-Pe+2*f,je=S-F+2*f,He=n-L+3*f,We=d-B+3*f,Ge=x-j+3*f,Ze=S-ot+3*f,qe=n-1+4*f,Qe=d-1+4*f,Ye=x-1+4*f,$e=S-1+4*f,ne=P&255,re=y&255,le=w&255,ce=T&255,Dt=l[ne+l[re+l[le+l[ce]]]]%32,Ct=l[ne+q+l[re+Q+l[le+Y+l[ce+be]]]]%32,_t=l[ne+ye+l[re+Te+l[le+Pe+l[ce+F]]]]%32,Ut=l[ne+L+l[re+B+l[le+j+l[ce+ot]]]]%32,Et=l[ne+1+l[re+1+l[le+1+l[ce+1]]]]%32;let ue=.6-n*n-d*d-x*x-S*S;ue<0?u=0:(ue*=ue,u=ue*ue*this._dot4(r[Dt],n,d,x,S));let de=.6-ze*ze-Ve*Ve-Oe*Oe-Ie*Ie;de<0?m=0:(de*=de,m=de*de*this._dot4(r[Ct],ze,Ve,Oe,Ie));let fe=.6-Fe*Fe-Le*Le-Be*Be-je*je;fe<0?g=0:(fe*=fe,g=fe*fe*this._dot4(r[_t],Fe,Le,Be,je));let he=.6-He*He-We*We-Ge*Ge-Ze*Ze;he<0?h=0:(he*=he,h=he*he*this._dot4(r[Ut],He,We,Ge,Ze));let ve=.6-qe*qe-Qe*Qe-Ye*Ye-$e*$e;return ve<0?p=0:(ve*=ve,p=ve*ve*this._dot4(r[Et],qe,Qe,Ye,$e)),27*(u+m+g+h+p)}_dot(e,t,a){return e[0]*t+e[1]*a}_dot3(e,t,a,s){return e[0]*t+e[1]*a+e[2]*s}_dot4(e,t,a,s,r){return e[0]*t+e[1]*a+e[2]*s+e[3]*r}}class k extends pt{constructor(e,t,a=512,s=512,r,c,l){super(),this.width=a,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=di(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Me(this.width,this.height,{type:Se}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new V({defines:Object.assign({},Re.defines),uniforms:W.clone(Re.uniforms),vertexShader:Re.vertexShader,fragmentShader:Re.fragmentShader,blending:H,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new At,this.normalMaterial.blending=H,this.pdMaterial=new V({defines:Object.assign({},Ne.defines),uniforms:W.clone(Ne.uniforms),vertexShader:Ne.vertexShader,fragmentShader:Ne.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new V({defines:Object.assign({},ke.defines),uniforms:W.clone(ke.uniforms),vertexShader:ke.vertexShader,fragmentShader:ke.fragmentShader,blending:H}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new V({uniforms:W.clone(K.uniforms),vertexShader:K.vertexShader,fragmentShader:K.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:rt,blendDst:Ue,blendEquation:_e,blendSrcAlpha:nt,blendDstAlpha:Ue,blendEquationAlpha:_e}),this.blendMaterial=new V({uniforms:W.clone(Xe.uniforms),vertexShader:Xe.vertexShader,fragmentShader:Xe.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:zt,blendSrc:rt,blendDst:Ue,blendEquation:_e,blendSrcAlpha:nt,blendDstAlpha:Ue,blendEquationAlpha:_e}),this._fsQuad=new gt(null),this._originalClearColor=new G,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),c!==void 0&&this.updateGtaoMaterial(c),l!==void 0&&this.updatePdMaterial(l)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e!==void 0?(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1):(this.depthTexture=new Vt,this.depthTexture.format=Ot,this.depthTexture.type=It,this.normalRenderTarget=new Me(this.width,this.height,{minFilter:Je,magFilter:Je,type:Se,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const a=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=a,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=a,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Mt(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,a){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case k.OUTPUT.Off:break;case k.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=a.texture,this.copyMaterial.blending=H,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case k.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=H,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case k.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=H,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case k.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case k.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=H,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case k.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=a.texture,this.copyMaterial.blending=H,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,a,s,r){e.getClearColor(this._originalClearColor);const c=e.getClearAlpha(),l=e.autoClear;e.setRenderTarget(a),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=l,e.setClearColor(this._originalClearColor),e.setClearAlpha(c)}_renderOverride(e,t,a,s,r){e.getClearColor(this._originalClearColor);const c=e.getClearAlpha(),l=e.autoClear;e.setRenderTarget(a),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=l,e.setClearColor(this._originalClearColor),e.setClearAlpha(c)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(a){(a.isPoints||a.isLine||a.isLine2)&&a.visible&&(a.visible=!1,t.push(a))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new vi,a=e*e*4,s=new Uint8Array(a);for(let c=0;c<e;c++)for(let l=0;l<e;l++){const v=c,f=l;s[(c*e+l)*4]=(t.noise(v,f)*.5+.5)*255,s[(c*e+l)*4+1]=(t.noise(v+e,f)*.5+.5)*255,s[(c*e+l)*4+2]=(t.noise(v,f+e)*.5+.5)*255,s[(c*e+l)*4+3]=(t.noise(v+e,f+e)*.5+.5)*255}const r=new tt(s,e,e,Ft,Lt);return r.wrapS=we,r.wrapT=we,r.needsUpdate=!0,r}}k.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const mi={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class J extends pt{constructor(e,t=1,a,s){super(),this.strength=t,this.radius=a,this.threshold=s,this.resolution=e!==void 0?new A(e.x,e.y):new A(256,256),this.clearColor=new G(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);this.renderTargetBright=new Me(r,c,{type:Se}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const m=new Me(r,c,{type:Se});m.texture.name="UnrealBloomPass.h"+u,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);const g=new Me(r,c,{type:Se});g.texture.name="UnrealBloomPass.v"+u,g.texture.generateMipmaps=!1,this.renderTargetsVertical.push(g),r=Math.round(r/2),c=Math.round(c/2)}const l=mi;this.highPassUniforms=W.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new V({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const v=[6,10,14,18,22];r=Math.round(this.resolution.x/2),c=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(v[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new A(1/r,1/c),r=Math.round(r/2),c=Math.round(c/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const f=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=f,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=W.clone(K.uniforms),this.blendMaterial=new V({uniforms:this.copyUniforms,vertexShader:K.vertexShader,fragmentShader:K.fragmentShader,blending:Bt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new G,this._oldClearAlpha=1,this._basic=new jt,this._fsQuad=new gt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let a=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(a,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(a,s),this.renderTargetsVertical[r].setSize(a,s),this.separableBlurMaterials[r].uniforms.invSize.value=new A(1/a,1/s),a=Math.round(a/2),s=Math.round(s/2)}render(e,t,a,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const c=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=a.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let v=0;v<this.nMips;v++)this._fsQuad.material=this.separableBlurMaterials[v],this.separableBlurMaterials[v].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[v].uniforms.direction.value=J.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[v]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[v].uniforms.colorTexture.value=this.renderTargetsHorizontal[v].texture,this.separableBlurMaterials[v].uniforms.direction.value=J.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[v]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[v];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(a),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=c}_getSeparableBlurMaterial(e){const t=[],a=e/3;for(let s=0;s<e;s++)t.push(.39894*Math.exp(-.5*s*s/(a*a))/a);return new V({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new A(.5,.5)},direction:{value:new A(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;
					}
					gl_FragColor = vec4( diffuseSum, 1.0 );
				}`})}_getCompositeMaterial(e){return new V({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}J.BlurDirectionX=new A(1,0);J.BlurDirectionY=new A(0,1);class pi{constructor(e,t={}){this.enabled=!0;const a=t.defaultThickness!==void 0?t.defaultThickness:.003,s=new G().fromArray(t.defaultColor!==void 0?t.defaultColor:[0,0,0]),r=t.defaultAlpha!==void 0?t.defaultAlpha:1,c=t.defaultKeepAlive!==void 0?t.defaultKeepAlive:!1,l={},v=60,f={},u={},m={outlineThickness:{value:a},outlineColor:{value:s},outlineAlpha:{value:r}},g=["#include <common>","#include <uv_pars_vertex>","#include <displacementmap_pars_vertex>","#include <fog_pars_vertex>","#include <morphtarget_pars_vertex>","#include <skinning_pars_vertex>","#include <logdepthbuf_pars_vertex>","#include <clipping_planes_pars_vertex>","uniform float outlineThickness;","vec4 calculateOutline( vec4 pos, vec3 normal, vec4 skinned ) {","	float thickness = outlineThickness;","	const float ratio = 1.0;","	vec4 pos2 = projectionMatrix * modelViewMatrix * vec4( skinned.xyz + normal, 1.0 );","	vec4 norm = normalize( pos - pos2 );","	return pos + norm * thickness * pos.w * ratio;","}","void main() {","	#include <uv_vertex>","	#include <beginnormal_vertex>","	#include <morphnormal_vertex>","	#include <skinbase_vertex>","	#include <skinnormal_vertex>","	#include <begin_vertex>","	#include <morphtarget_vertex>","	#include <skinning_vertex>","	#include <displacementmap_vertex>","	#include <project_vertex>","	vec3 outlineNormal = - objectNormal;","	gl_Position = calculateOutline( gl_Position, outlineNormal, vec4( transformed, 1.0 ) );","	#include <logdepthbuf_vertex>","	#include <clipping_planes_vertex>","	#include <fog_vertex>","}"].join(`
`),h=["#include <common>","#include <fog_pars_fragment>","#include <logdepthbuf_pars_fragment>","#include <clipping_planes_pars_fragment>","uniform vec3 outlineColor;","uniform float outlineAlpha;","void main() {","	#include <clipping_planes_fragment>","	#include <logdepthbuf_fragment>","	gl_FragColor = vec4( outlineColor, outlineAlpha );","	#include <tonemapping_fragment>","	#include <colorspace_fragment>","	#include <fog_fragment>","	#include <premultiplied_alpha_fragment>","}"].join(`
`);function p(){return new V({type:"OutlineEffect",uniforms:W.merge([lt.fog,lt.displacementmap,m]),vertexShader:g,fragmentShader:h,side:xt})}function M(o){let n=l[o.uuid];return n===void 0&&(n={material:p(),used:!0,keepAlive:c,count:0},l[o.uuid]=n),n.used=!0,n.material}function P(o){const n=M(o);return f[n.uuid]=o,_(n,o),n}function y(o){const n=o.geometry,d=n!==void 0&&n.attributes.normal!==void 0;return o.isMesh===!0&&o.material!==void 0&&d===!0}function w(o){if(y(o)!==!1){if(Array.isArray(o.material))for(let n=0,d=o.material.length;n<d;n++)o.material[n]=P(o.material[n]);else o.material=P(o.material);u[o.uuid]=o.onBeforeRender,o.onBeforeRender=b}}function T(o){if(y(o)!==!1){if(Array.isArray(o.material))for(let n=0,d=o.material.length;n<d;n++)o.material[n]=f[o.material[n].uuid];else o.material=f[o.material.uuid];o.onBeforeRender=u[o.uuid]}}function b(o,n,d,x,S){const E=f[S.uuid];E!==void 0&&C(S,E)}function C(o,n){const d=n.userData.outlineParameters;o.uniforms.outlineAlpha.value=n.opacity,d!==void 0&&(d.thickness!==void 0&&(o.uniforms.outlineThickness.value=d.thickness),d.color!==void 0&&o.uniforms.outlineColor.value.fromArray(d.color),d.alpha!==void 0&&(o.uniforms.outlineAlpha.value=d.alpha)),n.displacementMap&&(o.uniforms.displacementMap.value=n.displacementMap,o.uniforms.displacementScale.value=n.displacementScale,o.uniforms.displacementBias.value=n.displacementBias)}function _(o,n){if(o.name==="invisible")return;const d=n.userData.outlineParameters;o.fog=n.fog,o.toneMapped=n.toneMapped,o.premultipliedAlpha=n.premultipliedAlpha,o.displacementMap=n.displacementMap,d!==void 0?(n.visible===!1?o.visible=!1:o.visible=d.visible!==void 0?d.visible:!0,o.transparent=d.alpha!==void 0&&d.alpha<1?!0:n.transparent,d.keepAlive!==void 0&&(l[n.uuid].keepAlive=d.keepAlive)):(o.transparent=n.transparent,o.visible=n.visible),(n.wireframe===!0||n.depthTest===!1)&&(o.visible=!1),n.clippingPlanes&&(o.clipping=!0,o.clippingPlanes=n.clippingPlanes,o.clipIntersection=n.clipIntersection,o.clipShadows=n.clipShadows),o.version=n.version}function U(){let o;o=Object.keys(f);for(let n=0,d=o.length;n<d;n++)f[o[n]]=void 0;o=Object.keys(u);for(let n=0,d=o.length;n<d;n++)u[o[n]]=void 0;o=Object.keys(l);for(let n=0,d=o.length;n<d;n++){const x=o[n];l[x].used===!1?(l[x].count++,l[x].keepAlive===!1&&l[x].count>v&&delete l[x]):(l[x].used=!1,l[x].count=0)}}this.render=function(o,n){if(this.enabled===!1){e.render(o,n);return}const d=e.autoClear;e.autoClear=this.autoClear,e.render(o,n),e.autoClear=d,this.renderOutline(o,n)},this.renderOutline=function(o,n){const d=e.autoClear,x=o.matrixWorldAutoUpdate,S=o.background,E=e.shadowMap.enabled;o.matrixWorldAutoUpdate=!1,o.background=null,e.autoClear=!1,e.shadowMap.enabled=!1,o.traverse(w),e.render(o,n),o.traverse(T),U(),o.matrixWorldAutoUpdate=x,o.background=S,e.autoClear=d,e.shadowMap.enabled=E},this.setSize=function(o,n){e.setSize(o,n)}}}const gi={name:"HorizontalTiltShiftShader",uniforms:{tDiffuse:{value:null},h:{value:1/512},r:{value:.35}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float h;
		uniform float r;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			float hh = h * abs( r - vUv.y );

			sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * hh, vUv.y ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * hh, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * hh, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * hh, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * hh, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * hh, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * hh, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * hh, vUv.y ) ) * 0.051;

			gl_FragColor = sum;

		}`},xi={name:"VerticalTiltShiftShader",uniforms:{tDiffuse:{value:null},v:{value:1/512},r:{value:.35}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float v;
		uniform float r;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			float vv = v * abs( r - vUv.y );

			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * vv ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * vv ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * vv ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * vv ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * vv ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * vv ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * vv ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * vv ) ) * 0.051;

			gl_FragColor = sum;

		}`};function Mi(i){const e=new Uint8Array(i.length*4);i.forEach((a,s)=>e.set([a,a,a,255],s*4));const t=new tt(e,i.length,1);return t.minFilter=t.magFilter=Je,t.needsUpdate=!0,t}function mt({boards:i=!0,tone:e=210}={}){const a=document.createElement("canvas");a.width=a.height=512;const s=a.getContext("2d"),r=s.createImageData(512,512);for(let l=0;l<512;l++)for(let v=0;v<512;v++){const f=(l*512+v)*4;let u=e+(Math.random()-.5)*26;if(i){const m=Math.floor(v/32);u+=m*37%11-5,v%32===0&&(u-=28),u+=Math.sin(l*.09+m)*3}r.data[f]=r.data[f+1]=r.data[f+2]=Math.max(0,Math.min(255,u)),r.data[f+3]=255}s.putImageData(r,0,0);const c=new Gt(a);return c.colorSpace=Zt,c.wrapS=c.wrapT=we,c.anisotropy=8,c}function Si(i,e=.25){return i.onBeforeCompile=t=>{t.uniforms.triScale={value:e},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vTriPos; varying vec3 vTriN;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vTriPos = (modelMatrix * vec4(transformed,1.0)).xyz; vTriN = normalize(mat3(modelMatrix) * objectNormal);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vTriPos; varying vec3 vTriN; uniform float triScale;`).replace("#include <map_fragment>",`
        vec3 bw = pow(abs(vTriN), vec3(4.0)); bw /= (bw.x + bw.y + bw.z);
        vec4 tx = texture2D(map, vTriPos.zy * triScale) * bw.x + texture2D(map, vTriPos.xz * triScale) * bw.y + texture2D(map, vTriPos.xy * triScale) * bw.z;
        diffuseColor *= tx;`)},i.defines={...i.defines||{},USE_UV:""},i}const St={uniforms:{tDiffuse:{value:null},resolution:{value:new A(1,1)},time:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    #define R 6
    uniform sampler2D tDiffuse; uniform vec2 resolution; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
    void main(){
      vec2 px = 1.0 / resolution;
      vec3 m[4]; vec3 s[4];
      for (int k = 0; k < 4; k++) { m[k] = vec3(0.0); s[k] = vec3(0.0); }
      for (int j = -R; j <= R; j++) for (int i = -R; i <= R; i++) {
        vec3 c = texture2D(tDiffuse, vUv + vec2(float(i), float(j)) * px).rgb;
        if (i <= 0 && j <= 0) { m[0] += c; s[0] += c * c; }
        if (i >= 0 && j <= 0) { m[1] += c; s[1] += c * c; }
        if (i <= 0 && j >= 0) { m[2] += c; s[2] += c * c; }
        if (i >= 0 && j >= 0) { m[3] += c; s[3] += c * c; }
      }
      float n = float((R + 1) * (R + 1));
      float best = 1e9; vec3 col = vec3(0.0);
      for (int k = 0; k < 4; k++) {
        vec3 mu = m[k] / n; vec3 v = abs(s[k] / n - mu * mu);
        float sv = v.r + v.g + v.b;
        if (sv < best) { best = sv; col = mu; }
      }
      // paper grain + warm wash + soft vignette
      float grain = hash(floor(vUv * resolution / 2.0)) * 0.06 + hash(floor(vUv * resolution / 9.0)) * 0.05;
      float l = dot(col, vec3(0.299, 0.587, 0.114));
      col = mix(vec3(l), col, 1.18);                               // a little more saturated, like gouache
      col = mix(col, col * vec3(1.05, 1.0, 0.9), 0.6) * (0.95 + grain);
      float vig = smoothstep(0.95, 0.35, distance(vUv, vec2(0.5)));
      col *= mix(0.82, 1.0, vig);
      gl_FragColor = vec4(col, 1.0);
    }`},wi={uniforms:{tDiffuse:{value:null},levels:{value:7}},vertexShader:St.vertexShader,fragmentShader:`uniform sampler2D tDiffuse; uniform float levels; varying vec2 vUv;
    void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb; c = pow(c, vec3(1.0/2.2)); c = floor(c * levels + 0.5) / levels; gl_FragColor = vec4(pow(c, vec3(2.2)), 1.0); }`},it={toon:{name:"A · Sunlit Toon",blurb:"Cel-shaded, ink outlines, saturated and sunny. Anime-style open-world look.",palette:{concrete:"#efe6d2",concrete_shade:"#c9bea8",glass:"#3f86b8",mullion:"#e3d8c2",paving:"#e6dcc6",skylight:"#58a9d6",grass:"#7cc95a",path:"#f1e7d2",trunk:"#efe9dc",leaves:"#5aa84a",leaves2:"#8bc24f",ground:"#a8c76b"},sky:["#5fb4f0","#cdeaff"],fog:"#cdeaff",exposure:1,toneMapping:ut,sun:{color:"#fff4dd",intensity:2.6,dir:[.6,1,.45]},hemi:{sky:"#cfe8ff",ground:"#a3b56a",intensity:1.3},make:(i,e)=>new Ht({color:i,gradientMap:e.grad3,vertexColors:e.vertexColors}),setup(i){i.grad3=Mi([90,175,255]);const e=new pi(i.renderer,{defaultThickness:.0055,defaultColor:[.12,.1,.12],defaultAlpha:1});return{render:()=>e.render(i.scene,i.camera)}}},diorama:{name:"B · Pastel Diorama",blurb:"Flat-shaded low-poly, soft pastel palette, ambient occlusion and tilt-shift. Feels like a tiny model campus.",palette:{concrete:"#f3e9da",concrete_shade:"#d9cbb8",glass:"#8cc7c9",mullion:"#efe3cf",paving:"#efe2cf",skylight:"#9fd3d6",grass:"#a9d18e",path:"#f7eddc",trunk:"#f1e7da",leaves:"#7fb78a",leaves2:"#b5d68a",ground:"#bcd59a"},sky:["#9fd0e8","#fbe9d7"],fog:"#f5e7d8",exposure:1,toneMapping:Ee,sun:{color:"#fff1e0",intensity:2.8,dir:[-.5,.9,.7]},hemi:{sky:"#fff6ee",ground:"#b9c9a0",intensity:1.6},make:(i,e)=>new ct({color:i,flatShading:!0,vertexColors:e.vertexColors}),setup(i){const e=new me(i.renderer);e.addPass(new De(i.scene,i.camera));const t=new k(i.scene,i.camera,i.w,i.h);t.updateGtaoMaterial({radius:2.5,distanceExponent:1.5,scale:1.4}),e.addPass(t);const a=new Ce(gi),s=new Ce(xi);return a.uniforms.h.value=1.6/i.w,s.uniforms.v.value=1.6/i.h,a.uniforms.r.value=s.uniforms.r.value=.5,e.addPass(a),e.addPass(s),e.addPass(new pe),{render:()=>e.render(),composer:e}}},painterly:{name:"C · Painterly",blurb:"Soft brushy shapes, warm golden light, paper grain. A living illustration.",palette:{concrete:"#e9d9bf",concrete_shade:"#b9a68c",glass:"#4f7f95",mullion:"#d8c6a8",paving:"#e2cfae",skylight:"#77a7bb",grass:"#8fb35a",path:"#ead7b5",trunk:"#e6dcc8",leaves:"#5f8f4a",leaves2:"#9aa94e",ground:"#a7ab64"},sky:["#7eb2d8","#f7d9a8"],fog:"#f2d8b0",exposure:1.05,toneMapping:Ee,sun:{color:"#ffd59a",intensity:3.4,dir:[-.8,.55,.35]},hemi:{sky:"#bcd7f0",ground:"#a08a5a",intensity:1.1},make:(i,e)=>new I({color:i,roughness:.85,vertexColors:e.vertexColors}),setup(i){const e=new me(i.renderer);e.addPass(new De(i.scene,i.camera));const t=new k(i.scene,i.camera,i.w,i.h);e.addPass(t),e.addPass(new pe);const a=new Ce(St);return a.uniforms.resolution.value.set(i.w*i.renderer.getPixelRatio(),i.h*i.renderer.getPixelRatio()),e.addPass(a),{render:()=>e.render(),composer:e}}},pixel:{name:"D · Retro Pixel 3D",blurb:"Chunky pixels, crisp edge highlights, limited palette. Nostalgic and very fast on a laptop.",palette:{concrete:"#d8cdb4",concrete_shade:"#9c917f",glass:"#2f5a78",mullion:"#c7bba2",paving:"#c9bc9f",skylight:"#4c84a6",grass:"#5f9c44",path:"#d9cba9",trunk:"#d7cdbb",leaves:"#3f7a3a",leaves2:"#6f9a3a",ground:"#7d9a4e"},sky:["#4d8fd1","#bfe0f5"],fog:"#bfe0f5",exposure:1,toneMapping:ut,sun:{color:"#fff2d6",intensity:2.6,dir:[.7,.9,.3]},hemi:{sky:"#cfe6ff",ground:"#7a8a50",intensity:1.2},make:(i,e)=>new ct({color:i,flatShading:!0,vertexColors:e.vertexColors}),setup(i){i.renderer.setPixelRatio(1);const e=new me(i.renderer);e.addPass(new Rt(4,i.scene,i.camera,{normalEdgeStrength:.35,depthEdgeStrength:.45}));const t=new Ce(wi);return e.addPass(t),e.addPass(new pe),{render:()=>e.render(),composer:e}}},stylized:{name:"E · Stylized Realism",blurb:"Board-formed concrete, reflective glass, ambient occlusion and bloom. Brutalism done properly, but still stylized.",palette:{concrete:"#d9d2c4",concrete_shade:"#aaa293",glass:"#233c4b",mullion:"#c7bfb0",paving:"#cfc7b6",skylight:"#3c6176",grass:"#6e9a45",path:"#d6cfbf",trunk:"#d4cbbb",leaves:"#5b7a48",leaves2:"#7b8a52",ground:"#869558"},sky:["#6aa6dc","#dcebf5"],fog:"#dcebf5",exposure:.95,toneMapping:Ee,sun:{color:"#fff0dc",intensity:3.6,dir:[.55,.75,.6]},hemi:{sky:"#d4e6f8",ground:"#8a8060",intensity:.7},env:!0,make(i,e){return e.role==="glass"||e.role==="skylight"?new Wt({color:i,roughness:.05,metalness:.1,clearcoat:1,envMapIntensity:1.6}):e.role==="concrete"||e.role==="concrete_shade"||e.role==="mullion"||e.role==="paving"?(e.tex||=mt(),e.texPave||=mt({boards:!1,tone:215}),Si(new I({color:i,map:e.role==="paving"?e.texPave:e.tex,roughness:.92}),e.role==="paving"?.12:.22)):new I({color:i,roughness:.8,vertexColors:e.vertexColors})},setup(i){const e=new me(i.renderer);e.addPass(new De(i.scene,i.camera));const t=new k(i.scene,i.camera,i.w,i.h);return t.updateGtaoMaterial({radius:3,distanceExponent:1.2,scale:1.2}),e.addPass(t),e.addPass(new J(new A(i.w,i.h),.25,.6,.92)),e.addPass(new pe),{render:()=>e.render(),composer:e}}},clay:{name:"F · Architect’s Maquette",blurb:"White clay model with a single accent colour. Very clean, and it shows off the architecture.",palette:{concrete:"#f4f1ec",concrete_shade:"#e2ddd5",glass:"#9cc3d9",mullion:"#ece8e1",paving:"#ebe6de",skylight:"#9cc3d9",grass:"#e8e4dc",path:"#f6f3ee",trunk:"#efebe4",leaves:"#c9dcc0",leaves2:"#d8e6c4",ground:"#e4dfd6"},sky:["#e9eef3","#f7f5f2"],fog:"#f4f2ee",exposure:1,toneMapping:Ee,sun:{color:"#ffffff",intensity:2.6,dir:[.45,.8,.55]},hemi:{sky:"#ffffff",ground:"#d8d3ca",intensity:1.7},make:(i,e)=>new I({color:i,roughness:.95,vertexColors:e.vertexColors}),setup(i){const e=new me(i.renderer);e.addPass(new De(i.scene,i.camera));const t=new k(i.scene,i.camera,i.w,i.h);return t.updateGtaoMaterial({radius:4,distanceExponent:1,scale:1.6}),e.addPass(t),e.addPass(new pe),{render:()=>e.render(),composer:e}}}},Z=new URLSearchParams(location.search),wt=it[Z.get("style")]?Z.get("style"):"toon",D=it[wt],bt=Z.get("view")||"hero";Z.has("clean")&&document.body.classList.add("clean");const et={hero:{pos:[58,7,92],target:[0,17,0],fov:50},aerial:{pos:[115,95,140],target:[0,8,-5],fov:40},close:{pos:[27,1.8,42],target:[4,22,0],fov:62},walk:{pos:[3,2.2,118],target:[0,15,0],fov:55}},N=new qt({antialias:!0});N.setPixelRatio(Math.min(devicePixelRatio,2));N.setSize(innerWidth,innerHeight);N.shadowMap.enabled=!0;N.shadowMap.type=Qt;N.toneMapping=D.toneMapping;N.toneMappingExposure=D.exposure;document.body.prepend(N.domElement);const z=new Yt,at=et[bt]||et.hero,ee=new $t(at.fov,innerWidth/innerHeight,.5,3e3);ee.position.set(...at.pos);const st=new ri(ee,N.domElement);st.target.set(...at.target);st.update();{const i=new Xt(1500,32,16),e=new V({side:xt,depthWrite:!1,fog:!1,uniforms:{top:{value:new G(D.sky[0])},bottom:{value:new G(D.sky[1])}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 1.6, 0.0, 1.0); gl_FragColor = vec4(mix(bottom, top, h), 1.0); }"});e.userData.outlineParameters={visible:!1},z.add(new ge(i,e))}z.fog=new Kt(D.fog,260,1100);const $=new Jt(D.sun.color,D.sun.intensity);$.position.set(...D.sun.dir).normalize().multiplyScalar(200);$.castShadow=!0;$.shadow.mapSize.set(4096,4096);Object.assign($.shadow.camera,{left:-130,right:130,top:130,bottom:-130,near:10,far:500});$.shadow.bias=-3e-4;$.shadow.normalBias=.4;z.add($);z.add(new ei(D.hemi.sky,D.hemi.ground,D.hemi.intensity));const xe=(i,e)=>(i.userData.role=e,i),X=new ti;z.add(X);{const i=new ge(new ii(900,64),new I);i.rotation.x=-Math.PI/2,i.position.y=-.31,i.receiveShadow=!0,X.add(xe(i,"ground"));const e=new ge(new ai(220,220),new I);e.rotation.x=-Math.PI/2,e.position.y=-.3,e.receiveShadow=!0,X.add(xe(e,"grass"));const t=new ge(new dt(9,.3,260),new I);t.position.set(0,-.2,160),t.receiveShadow=!0,X.add(xe(t,"path"));const a=new ge(new dt(200,.3,5),new I);a.position.set(0,-.2,75),a.receiveShadow=!0,X.add(xe(a,"path"))}{let i=7;const e=()=>(i=i*16807%2147483647)/2147483647,t=[];for(;t.length<170;){const u=e()*Math.PI*2,m=62+e()*120,g=Math.cos(u)*m,h=Math.sin(u)*m;if(!(Math.abs(g)<9&&h>0)&&!(Math.abs(h-75)<5)){{const p=Math.max(0,Math.min(1,(g*58+h*92)/11828));if(Math.hypot(g-58*p,h-92*p)<16)continue}Math.abs(g)<34&&Math.abs(h-52)<10||t.push([g,h,.8+e()*.5,e()<.8?"euc":"leaf",e()*6.28])}}const a=new ft(.17,.34,11,6);a.translate(0,5.5,0);const s=new ht(2.6,0);s.scale(1,.8,1);const r=new ft(.22,.32,3.4,6);r.translate(0,1.7,0);const c=new ht(3,1),l=(u,m,g,h)=>{const p=new oi(u,new I,m.length),M=new ni;m.forEach((P,y)=>{h(M,P),M.updateMatrix(),p.setMatrixAt(y,M.matrix)}),p.castShadow=p.receiveShadow=!0,X.add(xe(p,g))},v=t.filter(u=>u[3]==="euc"),f=t.filter(u=>u[3]==="leaf");l(a,v,"trunk",(u,[m,g,h,,p])=>{u.position.set(m,-.3,g),u.scale.set(h,h,h),u.rotation.set(0,p,.04)});for(const[u,m,g,h]of[[0,11.5,0,1],[1,9.6,1.6,.75],[2,9.2,-1.5,.7]])l(s,v,u===1?"leaves2":"leaves",(p,[M,P,y,,w])=>{p.position.set(M+Math.cos(w)*g*y,-.3+m*y,P+Math.sin(w)*g*y),p.scale.setScalar(y*h),p.rotation.set(0,w+u,0)});l(r,f,"trunk",(u,[m,g,h,,p])=>{u.position.set(m,-.3,g),u.scale.setScalar(h),u.rotation.set(0,p,0)}),l(c,f,"leaves2",(u,[m,g,h,,p])=>{u.position.set(m,-.3+5*h,g),u.scale.setScalar(h),u.rotation.set(0,p,0)})}const bi=[[{shirt:"#182b49",backpack:"#ffcd00",hat:"#ffcd00"},2,62,.2],[{shirt:"#d64b3a",pants:"#2f5d8a",skin:"#e0b48f",hair:"#c5462b",backpack:"#2fa35a"},-3,70,2.9],[{shirt:"#ffcd00",pants:"#182b49",skin:"#8d5a3b",backpack:null},6,85,-2.6],[{shirt:"#6b3f5e",skin:"#5e3b27",hair:"#d6d6d6",backpack:null},14,40,1.2]];for(const[i,e,t,a]of bi){const s=kt(i);s.root.position.set(e,.25,t),s.root.rotation.y=a,s.animate(.3,2),z.add(s.root)}const yt={renderer:N,scene:z,camera:ee,w:innerWidth,h:innerHeight},Tt=D.setup(yt),Ke=new Map;function yi(i){i.traverse(e=>{if(!e.isMesh||e.material?.isShaderMaterial)return;const t=e.material,a=e.userData.role||t.name||"",s=D.palette[a]||"#"+t.color.getHexString(),r=!!t.vertexColors,c=`${a}|${s}|${r}`;if(!Ke.has(c)){const l=D.make(new G(s),{...yt,role:a,vertexColors:r});l.name=a,Ke.set(c,l)}e.material=Ke.get(c),e.castShadow=!0,e.receiveShadow=!0})}if(D.env){const{RoomEnvironment:i}=await ui(async()=>{const{RoomEnvironment:t}=await import("./RoomEnvironment-D913svc4.js");return{RoomEnvironment:t}},__vite__mapDeps([0,1]),import.meta.url),e=new si(N);z.environment=e.fromScene(new i,.04).texture,z.environmentIntensity=.35}const Ti=await Nt("models/geisel.glb");z.add(Ti.scene);yi(z);const Pt=document.getElementById("bar");for(const[i,e]of Object.entries(it)){const t=document.createElement("button");t.textContent=e.name,i===wt&&(t.className="on"),t.onclick=()=>{Z.set("style",i),location.search=Z},Pt.appendChild(t)}for(const i of Object.keys(et)){const e=document.createElement("button");e.textContent=i,i===bt&&(e.className="on"),e.onclick=()=>{Z.set("view",i),location.search=Z},Pt.appendChild(e)}document.getElementById("label").innerHTML=`<b>${D.name}</b>${D.blurb}`;addEventListener("resize",()=>{ee.aspect=innerWidth/innerHeight,ee.updateProjectionMatrix(),N.setSize(innerWidth,innerHeight),Tt.composer?.setSize(innerWidth,innerHeight)});N.setAnimationLoop(()=>{st.update(),Tt.render()});window.lab={scene:z,camera:ee,renderer:N};window.labReady=!0;
