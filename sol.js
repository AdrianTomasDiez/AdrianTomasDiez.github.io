// Dibuja el sol de Demiurgo y el cielo de detrás. Devuelve pinta(tiempo, carga, encendido, segundosDesdeLaExplosion), o null si el navegador no puede
function creaSol(cv) {
  const g = cv.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' });
  if (!g) return null;
  const frag = `precision highp float;
uniform vec2 R; uniform vec3 S; uniform float T,V,E,X;
float h(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
vec3 h3(vec3 p){ return vec3(h(p),h(p+37.7),h(p+71.3)); }
float n(vec3 x){ vec3 i=floor(x),f=fract(x); f=f*f*(3.-2.*f); vec2 o=vec2(0,1);
  return mix(mix(mix(h(i),h(i+o.yxx),f.x),mix(h(i+o.xyx),h(i+o.yyx),f.x),f.y),mix(mix(h(i+o.xxy),h(i+o.yxy),f.x),mix(h(i+o.xyy),h(i+o.yyy),f.x),f.y),f.z); }
float fb(vec3 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*n(p); p=p*2.03+7.1; a*=.5; } return s; }
float fc(vec3 p){ return .6*n(p)+.3*n(p*2.1+3.)+.1*n(p*4.3+8.); }
vec3 placas(vec3 x){ vec3 b=floor(x),f=fract(x); float a=9.,c=9.,id=0.;   // distancia a la placa, a la vecina, y número de placa
  for(int k=-1;k<=1;k++) for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec3 q=vec3(i,j,k),o=q+h3(b+q)-f; float d=dot(o,o); if(d<a){ c=a; a=d; id=h(b+q+5.5); } else if(d<c) c=d; }
  return vec3(sqrt(a),sqrt(c),id); }
vec3 fuego(float t){ t=clamp(t,0.,1.3); return vec3(1.75*pow(t,.75),1.12*pow(t,1.9),.62*pow(t,4.2)); }
void main(){
  vec2 px=gl_FragCoord.xy,p=(px-S.xy)/S.z,u=px/R.y; float r=length(p); vec2 d=p/max(r,.001); float o=max(r-1.,0.),viva=max(V*.75,E);
  float a0=fc(vec3(u*2.4+4.,T*.01)),a1=fb(vec3(u*1.7+a0*1.1,T*.012)),a2=fb(vec3(u*2.3+9.-a0,T*.016));
  vec3 c=vec3(.014,.013,.055)+vec3(.26,.06,.36)*pow(a1,3.4)*1.5+vec3(.03,.12,.34)*pow(a2,3.4)*1.4;
  for(int i=0;i<2;i++){ float k=i==0?46.:20.; vec2 e=u*k,m=floor(e); vec3 z=h3(vec3(m,float(i)*9.+2.)); float w=length(fract(e)-.2-z.xy*.6); c+=smoothstep(.055,.0,w)*step(.62,z.z)*(.5+.5*sin(T*(.6+z.x*1.8)+z.y*40.))*mix(vec3(.65,.78,1.),vec3(1.,.86,.7),z.x)*1.1; }
  c+=vec3(1.,.27,.08)*(V*.30+E*.62)*exp(-o*(1.25-.45*E))*(.25+1.3*a1);
  float ra=fb(vec3(d*2.1,o*.75-T*.16)),rb=n(vec3(d*8.,o*1.3-T*.42));
  c+=vec3(1.,.40,.10)*exp(-o*(6.5-3.6*E-1.4*V))*(.30+2.3*ra*rb+.5*ra)*(.05+V*.75+E*1.05);
  c+=vec3(1.,.66,.26)*smoothstep(0.,.16,ra*(.10+.30*E)*viva*(.5+rb)-o)*1.1*viva;
  if(r<1.){
    float z=sqrt(1.-r*r),g=T*.06,al,re,e,gr,q; vec3 N=vec3(p,z),s=vec3(cos(g)*N.x+sin(g)*N.z,N.y,cos(g)*N.z-sin(g)*N.x);
    vec3 v=placas(s*2.15+.42*vec3(n(s*3.1),n(s*3.1+5.),n(s*3.1+9.))); e=v.y-v.x;
    al=fb(s*5.5); re=fb(s*5.5+vec3(-.10,.12,.06))-al;
    float di=clamp(dot(N,normalize(vec3(-.55,.6,.55)))*.95-re*4.2,0.,1.4);
    vec3 pi=mix(vec3(.085,.07,.10),vec3(.33,.23,.21),al)*(.16+di)*(.35+.65*smoothstep(0.,.22,e));
    float fl=fb(s*3.2+vec3(0.,0.,T*.10)+1.7*fc(s*2.2+T*.07)),gn=n(s*17.+vec3(0.,T*.5,0.));
    fl=smoothstep(.22,.80,fl); vec3 la=fuego(.20+fl*(.78+.20*E)+(gn-.5)*.16);
    float an=(.045+.20*V)*(.45+1.1*n(s*5.3)); gr=smoothstep(an,an*.2,e);
    pi+=vec3(1.,.24,.05)*exp(-e*9.)*(.10+V*1.05)*(.8+.2*sin(T*2.));
    q=clamp((E*1.5-v.z)/.35,0.,1.); q=smoothstep(0.,1.,q+(1.-e)*q*.6);
    la*=mix(.38+.10*sin(T*1.7)+V*1.05,1.12,E)*mix(.62+.5*z,.80+.30*z,E);
    vec3 su=mix(pi,la,max(gr,q)); su+=vec3(1.,.42,.12)*pow(1.-z,2.6)*(.05+viva*1.25+E*1.1);
    c=mix(c,su,smoothstep(1.,1.-2.2/S.z,r));
  }
  if(X>=0.){ float w=1.+4.2*(1.-exp(-X*1.5)),b=w-r+.06*(ra-.5); c+=vec3(1.,.70,.38)*(exp(-pow(b*17.,2.))*1.5+step(0.,b)*step(1.,r)*exp(-b*3.2)*.30)*exp(-X*1.5); c+=vec3(1.,.74,.42)*exp(-X*3.8)*(.12+3.*exp(-o*1.5)); }
  c=1.-exp(-c*1.45); c+=(h(vec3(px,mod(T,9.)))-.5)/170.;
  gl_FragColor=vec4(mix(vec3(.043,.039,.169),c,smoothstep(0.,.2,px.y/R.y)),1.);
}`;
  const p = g.createProgram();
  for (const [t, f] of [[g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'], [g.FRAGMENT_SHADER, frag]]) {
    const s = g.createShader(t); g.shaderSource(s, f); g.compileShader(s); g.attachShader(p, s);
    if (!g.getShaderParameter(s, g.COMPILE_STATUS)) { console.warn(g.getShaderInfoLog(s)); return null; }
  }
  g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) return null;
  g.useProgram(p); g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
  g.enableVertexAttribArray(0); g.bindAttribLocation(p, 0, 'a'); g.vertexAttribPointer(g.getAttribLocation(p, 'a'), 2, g.FLOAT, false, 0, 0);
  const u = Object.fromEntries([...'RSTVEX'].map(k => [k, g.getUniformLocation(p, k)]));
  return (W, H, k, radio, t, v, e, x) => {
    const w = Math.round(W * k), al = Math.round(H * k); if (cv.width !== w || cv.height !== al) { cv.width = w; cv.height = al; g.viewport(0, 0, w, al); }
    g.uniform2f(u.R, w, al); g.uniform3f(u.S, w / 2, al * .58, radio * k); g.uniform1f(u.T, t); g.uniform1f(u.V, v); g.uniform1f(u.E, e); g.uniform1f(u.X, x); g.drawArrays(g.TRIANGLES, 0, 3);
  };
}
