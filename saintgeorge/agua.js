// Portada: agua de las Cataratas en movimiento que termina en la pileta del hotel
window.AGUA=(cv,base,chico)=>{
const g=cv.getContext('webgl',{alpha:true,antialias:false,powerPreference:'high-performance'});if(!g)return null;
const V='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',F=`precision highp float;
uniform sampler2D C,M,H,N;uniform vec4 rc,rh;uniform vec3 vc,vh;uniform vec2 R;uniform float t,a,k,d;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,q=.5;for(int i=0;i<4;i++){s+=q*n(p);p=p*2.03+vec2(7.1,3.7);q*=.5;}return s/.94;}
vec3 S(vec2 p){vec2 u=(p-rc.xy)/rc.zw;return texture2D(C,vec2(u.x,u.y)).rgb;}
void main(){vec2 f=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y)/d;vec3 c;
if(k<.5){vec2 p=vc.xy+f*vc.z;vec3 m=texture2D(M,p/vec2(3500.,2534.)).rgb;
 vec2 fl=vec2(0.,34.)*m.r+vec2(-26.,9.)*m.g*(1.-m.r);float o=n(p*vec2(.007,.002)),q=fract(t*.95+o),q2=fract(q+.5),w=abs(2.*q-1.);
 c=mix(S(p-fl*q),S(p-fl*q2),w);
 float l=n(vec2(p.x*.16+n(p*.01)*3.,(p.y-t*330.)*.013))*.6+n(vec2(p.x*.42,(p.y-t*430.)*.03))*.4;c+=m.r*(l-.5)*mix(.1,.34,clamp((1.9-vc.z)*.8,0.,1.));
 float b=fb(p*.0052+vec2(t*.05,t*.16))*m.b;c=mix(c,vec3(.95,.975,1.),clamp(b*1.05-.12,0.,.8));
}else{vec2 p=vh.xy+f*vh.z;float m=texture2D(N,p/vec2(2000.,1335.)).r;
 vec2 o=vec2(n(vec2(p.x*.022+t*.35,p.y*.16-t*.9))-.5,n(vec2(p.x*.03-t*.3,p.y*.2+t*.7))-.5)*vec2(15.,5.)*m;c=texture2D(H,(p+o-rh.xy)/rh.zw).rgb;
 float s=n(vec2(p.x*.05+t*.8,p.y*.33-t*1.1))*n(vec2(p.x*.07-t*.6,p.y*.4+t));c+=m*smoothstep(.42,.7,s)*vec3(.5,.55,.5);}
 if(a>.001){float q=fb(f*.0042*vec2(1.,1.25)+vec2(t*.03,-t*.11));float z=smoothstep(1.-a*1.55,1.55-a*1.55,q);c=mix(c,mix(vec3(.9,.95,.985),vec3(1.),q),z);}
 gl_FragColor=vec4(c,1.);}`;
const sh=(y,s)=>{const o=g.createShader(y);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw g.getShaderInfoLog(o);return o},P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,V));g.attachShader(P,sh(g.FRAGMENT_SHADER,F));g.linkProgram(P);g.useProgram(P);
g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.bindAttribLocation(P,0,'a');const la=g.getAttribLocation(P,'a');g.enableVertexAttribArray(la);g.vertexAttribPointer(la,2,g.FLOAT,false,0,0);
const U={};for(const n of['C','M','H','N','rc','rh','vc','vh','R','t','a','k','d'])U[n]=g.getUniformLocation(P,n);
const tx=(i,im)=>{const t=g.createTexture();g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,im);for(const[p,v]of[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]])g.texParameteri(g.TEXTURE_2D,p,v)};
const ca=u=>new Promise((s,n)=>{const i=new Image;i.onload=()=>s(i);i.onerror=n;i.src=base+u});const q=chico?'_m':'';
g.uniform1i(U.C,0);g.uniform1i(U.M,1);g.uniform1i(U.H,2);g.uniform1i(U.N,3);g.uniform4f(U.rc,...(chico?[350,0,1600,2534]:[0,0,3500,2534]));g.uniform4f(U.rh,...(chico?[380,0,1000,1335]:[0,0,2000,1335]));
const A={listo:false,hotel:false,tam(w,h,d){cv.width=Math.round(w*d);cv.height=Math.round(h*d);g.viewport(0,0,cv.width,cv.height);g.uniform2f(U.R,cv.width,cv.height);g.uniform1f(U.d,d)},
 pinta(t,vc,vh,k,a){g.uniform1f(U.t,t);g.uniform3f(U.vc,...vc);g.uniform3f(U.vh,...vh);g.uniform1f(U.k,k);g.uniform1f(U.a,a);g.drawArrays(g.TRIANGLES,0,3)}};
A.va=Promise.all([ca('img/cat'+q+'.webp'),ca('img/mc.webp')]).then(([c,m])=>{tx(0,c);tx(1,m);A.listo=true;return Promise.all([ca('img/frente'+q+'.webp'),ca('img/mh.webp')])}).then(([h,n])=>{tx(2,h);tx(3,n);A.hotel=true});
return A};
