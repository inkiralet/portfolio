precision highp float;varying vec2 uv;uniform float t;uniform int m;uniform vec2 cam;uniform vec2 res;
float h(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}
float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
mat2 rot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
vec3 hue(float x){return clamp(abs(fract(x+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);}
vec3 pal(float k){vec3 a=vec3(1.,.12,.15),b=vec3(1.,.15,.7),c=vec3(.55,.15,1.),d=vec3(.12,.3,1.);
return k<.33?mix(a,b,k/.33):k<.66?mix(b,c,(k-.33)/.33):mix(c,d,(k-.66)/.34);}
vec3 star(vec2 q,float fi,float k,float px){vec2 s=q*2.2;vec2 cl=floor(s);float pick=h(cl+fi*13.);if(pick<.925)return vec3(0.);
float tw=pow(.5+.5*sin(t*(2.5+pick*3.)+pick*60.),3.);vec2 g=floor((fract(s)-.5)*px+.5);float ax=abs(g.x),ay=abs(g.y);
float len=1.+floor(tw*px*.3);float sp=0.;
if(ax==0.&&ay<=len)sp=1.-ay/(len+1.);if(ay==0.&&ax<=len)sp=max(sp,1.-ax/(len+1.));
if(m>=1&&ax==ay&&ax<=floor(len*.5))sp=max(sp,.7-ax/(len+1.));
float core=ax+ay==0.?1.:0.;vec3 tint=normalize(mix(hue(h(cl*1.7)),pal(clamp(k+.15,0.,1.)),.4)+.05)*1.2;
return vec3(1.)*core*1.6+tint*sp*1.8*(.4+.6*tw);}
void main(){vec2 px=floor(uv*res)+.5;vec2 p=(px/res*2.-1.)*vec2(.75,1.);float spx=res.x/72.*14.;
vec3 col=vec3(0.);float acc=0.;const int L=12;
for(int i=0;i<L;i++){float fi=float(i);float z=1.+fi*.5;float k=fi/float(L-1);
vec2 o=p+cam*(1.-1./z)*.35;float rr=length(o*vec2(1./.75,1.));
float inner=mix(.82,.05,pow(k,.8));float mask=step(inner+.08,rr+.1*n(o*6.+fi));
mat2 R=rot(t*.035*(1.+fi*.25)+fi);vec2 q=R*(p*z+cam*(z-1.)*.35);
if(i>=3){vec3 s=star(q,fi,k,spx);float w=dot(s,vec3(.33));if(w>0.){col+=s/sqrt(z)*(1.-acc);acc+=min(w,1.)*(1.-acc)*.6;}}
float v=n(q*3.+vec2(fi*3.,0.))+.3*n(q*7.-fi+t*.1);
float a=step(.64,v)*.55*mask;
float band=.5+.5*cos((fi-1.)*2.0944);vec3 c=pal(k);c=mix(c,vec3(.75,.05,.12),band*band*.25*(1.-k));
c*=.9/sqrt(z);c+=pal(fract(k+.3))*.15*step(.85,v);
col+=c*a*(1.-acc);acc+=a*(1.-acc);if(acc>.98)break;}
float r=length(p);col+=(vec3(.02,.01,.07)+vec3(.05,.02,.12)*(1.-r))*(1.-acc);
col=floor(col*6.+.5)/6.;gl_FragColor=vec4(col,1.);}