import{E as f,R as c,d as m,O as v,S as p}from"./character-BRfYujP-.js";import{a2 as x,V as g}from"./three.module-C39vRwXi.js";const S={uniforms:{tDiffuse:{value:null},levels:{value:12},pixelSize:{value:3},dither:{value:.85},saturation:{value:1.12},contrast:{value:1.06}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
    uniform sampler2D tDiffuse; uniform float levels; uniform float pixelSize; uniform float dither; uniform float saturation; uniform float contrast;
    varying vec2 vUv;
    float bayer4(vec2 p) {
      int x = int(mod(p.x, 4.0)), y = int(mod(p.y, 4.0));
      int i = x + y * 4;
      int m[16] = int[16](0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5);
      return (float(m[i]) + 0.5) / 16.0 - 0.5;
    }
    void main() {
      vec4 t = texture2D(tDiffuse, vUv);
      vec3 c = t.rgb;
      float l = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(vec3(l), c, saturation);
      c = (c - 0.5) * contrast + 0.5;
      vec2 cell = floor(gl_FragCoord.xy / pixelSize);
      c += bayer4(cell) * dither / levels;
      c = floor(c * levels + 0.5) / levels;
      gl_FragColor = vec4(clamp(c, 0.0, 1.0), t.a);
    }`};class o{constructor(e,i,s,{pixelSize:a=null,levels:r=12,dither:l=.7,saturation:n=1.18,contrast:t=1.08,normalEdge:h=.4,depthEdge:u=.55}={}){this.renderer=e,e.setPixelRatio(1),this.auto=a==null,this.pixelSize=a??o.autoSize(e.domElement.clientHeight||innerHeight),this.composer=new f(e),this.pixelPass=new c(this.pixelSize,i,s,{normalEdgeStrength:h,depthEdgeStrength:u}),this.composer.addPass(this.pixelPass),this.singlePass=new m(i,s),this.composer.addPass(this.singlePass);for(const d of[this.composer.renderTarget1,this.composer.renderTarget2])d.texture.magFilter=x;this.composer.addPass(new v),this.dither=new p(S),Object.assign(this.dither.uniforms.levels,{value:r}),this.dither.uniforms.dither.value=l,this.dither.uniforms.saturation.value=n,this.dither.uniforms.contrast.value=t,this.dither.uniforms.pixelSize.value=this.pixelSize,this.composer.addPass(this.dither),this.apply({normalEdge:h,depthEdge:u})}apply({pixelSize:e,levels:i,dither:s,saturation:a,contrast:r,normalEdge:l,depthEdge:n}={}){const t=this.dither.uniforms;e!==void 0&&(this.auto=!e,this.setPixelSize(e||o.autoSize(this.renderer.domElement.clientHeight||innerHeight))),i!==void 0&&(t.levels.value=i),s!==void 0&&(t.dither.value=s),a!==void 0&&(t.saturation.value=a),r!==void 0&&(t.contrast.value=r),l!==void 0&&(this.pixelPass.normalEdgeStrength=l),n!==void 0&&(this.pixelPass.depthEdgeStrength=n),this.singlePass.enabled=!this.pixelPass.normalEdgeStrength&&!this.pixelPass.depthEdgeStrength,this.pixelPass.enabled=!this.singlePass.enabled,this.resizeTargets()}static autoSize(e=innerHeight){return Math.max(2,Math.min(6,Math.round(e/300)))}setPixelSize(e){this.pixelSize=Math.max(1,Math.min(8,e)),this.pixelPass.setPixelSize(this.pixelSize),this.dither.uniforms.pixelSize.value=this.pixelSize}setSize(e,i){this.renderer.setSize(e,i,!1),this.auto&&this.setPixelSize(o.autoSize(i)),this.resizeTargets()}resizeTargets(){const e=this.renderer.getSize(new g),i=this.singlePass.enabled?this.pixelSize:1;this.composer.setSize(Math.max(1,Math.floor(e.x/i)),Math.max(1,Math.floor(e.y/i)))}render(){this.composer.render()}}export{o as P};
