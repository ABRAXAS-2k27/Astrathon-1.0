// Ray-traced black hole (light bending around a Schwarzschild hole), white on black.
const FS = `precision highp float;
uniform vec2 c; uniform float R,t,al;
float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),
  mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noise(p);p=p*2.13+7.1;a*=.5;}return s/.9375;}
void main(){
 vec2 uv=(gl_FragCoord.xy-c)/R*2.598; // shadow is exactly R pixels
 uv=mat2(.993,-.12,.12,.993)*uv;
 vec3 f=vec3(0.,-.139,-.99), p=vec3(uv.x,0.,0.)+vec3(0.,.99,-.139)*uv.y-f*30., v=f;
 vec3 L=cross(p,v); float h2=dot(L,L), col=0., a=0., near=99.; bool in_=false;
 for(int i=0;i<260;i++){
  float r2=dot(p,p), r=sqrt(r2); near=min(near,r);
  if(r<1.){in_=true;break;}
  if(r>34.&&dot(p,v)>0.)break;
  float dt=clamp((r-.8)*.07,.02,1.5);
  v-=1.5*h2*p/(r2*r2*r)*dt;
  vec3 q=p+v*dt;
  if(p.y*q.y<0.){
   vec3 x=mix(p,q,p.y/(p.y-q.y)); float d=length(x.xz);
   if(d>2.5&&d<13.){
    float g=atan(x.z,x.x)-t*7./pow(d,1.5)+d*.35;
    vec2 k=vec2(cos(g),sin(g));
    float n=fbm(vec3(k*2.2,d*3.2)), fine=fbm(vec3(k*5.,d*9.));
    float gas=pow(n,2.2)*2.6+pow(fine,3.)*2.;
    float b=sqrt(.5/(d-1.)); // orbital speed as a fraction of c
    float D=sqrt(1.-b*b)/(1.-b*dot(normalize(vec3(-x.z,0.,x.x)),-normalize(v)));
    float shift=pow(D*sqrt(1.-1./d),2.6); // Doppler beaming and gravitational redshift
    float edge=smoothstep(2.5,3.1,d)*smoothstep(13.,6.5,d);
    float I=(.12+gas)*edge*pow(3./d,1.9)*shift*1.9;
    col+=(1.-a)*I; a+=(1.-a)*clamp(edge*(.25+gas),0.,.93);
   }
  }
  p=q;
 }
 if(!in_){ // background stars, bent by the same gravity
  vec3 s=normalize(v)*70., i=floor(s); float m=h(i);
  if(m>.975) col+=(1.-a)*smoothstep(.3,0.,length(fract(s)-.5))*(m-.975)*36.;
  col+=(1.-a)*.22*exp(-(near-1.5)*2.2); // soft glow round the photon ring
 } else a=1.;
 col=clamp(col*(2.51*col+.03)/(col*(2.43*col+.59)+.14),0.,1.); // filmic tone curve
 col=clamp(col+(h(vec3(gl_FragCoord.xy,1.))-.5)/255.,0.,1.); // no banding
 gl_FragColor=vec4(vec3(col),max(a,col))*al;
}`;

export default function blackHole(over) {
  const cv = document.createElement("canvas");
  cv.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none";
  const gl = cv.getContext("webgl");
  if (!gl) return { draw() {}, remove() {} };
  const pr = gl.createProgram();
  [[gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"], [gl.FRAGMENT_SHADER, FS]].forEach(([type, src]) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(pr, s);
  });
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const u = (n) => gl.getUniformLocation(pr, n);
  const c = u("c"), R = u("R"), t = u("t"), al = u("al");
  over.after(cv);
  return {
    draw(x, y, radius, time, alpha) {
      const d = Math.min(devicePixelRatio || 1, innerWidth < 700 ? 1 : 1.5);
      const w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; gl.viewport(0, 0, w, h); }
      gl.uniform2f(c, x * d, h - y * d);
      gl.uniform1f(R, radius * d); gl.uniform1f(t, time); gl.uniform1f(al, alpha);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    remove() { cv.remove(); },
  };
}
