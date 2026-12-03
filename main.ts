import fs from"node:fs";
const E=process.env,I=E.MAKEFUN_INPUT_DIR??"/input",O=E.MAKEFUN_OUTPUT_DIR??"/output";
const Y={e:"#CIRC!"},D={e:"#DIV/0!"},A={e:"#N/A"},G={e:"#NUM!"},R={e:"#REF!"},L=Math.floor,M=Math.min,W=Math.max;
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const PR={"=":1,"<>":1,"<":1,">":1,"<=":1,">=":1,"&":2,"+":3,"-":3,"*":4,"/":4,"^":5};
function ps(s){const t=[];let m,i=0;TR.lastIndex=0;while(TR.lastIndex<s.length&&(m=TR.exec(s)))t.push(m);
const is=v=>t[i]&&t[i][5]===v;
const pr=()=>{let a;const x=t[i++];if(!x)throw new Error("e");
if(x[5]==="-"||x[5]==="+")return[4,x[5],pr()];
if(x[1]!==undefined)a=[0,+x[1]];
else if(x[2]!==undefined)a=[0,x[2].slice(1,-1).replaceAll('""','"')];
else if(x[3]!==undefined){const p=x[3].replaceAll("$","").split(":").map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),u=p[0],v=p[1]||u;a=u===v?[1,u[0],u[1]]:[2,M(u[0],v[0]),M(u[1],v[1]),W(u[0],v[0]),W(u[1],v[1])];}
else if(x[4]!==undefined){const w=x[4].toUpperCase();if(!is("("))a=w==="TRUE"?[0,true]:w==="FALSE"?[0,false]:[3,w];else{i++;const g=[];while(!is(")")){g.push(ep(1));if(!is(","))break;i++;}i++;a=[7,w,g];}}
else{a=ep(1);i++;}
while(is("%")){i++;a=[5,"%",a];}
return a;};
const ep=p=>{let a=pr();while(t[i]&&PR[t[i][5]]!==undefined&&PR[t[i][5]]>=p){const o=t[i++][5];a=[6,o,a,ep(PR[o]+1)];}return a;};
return ep(1);}
function wk(n,f){f(n);const k=n[0];if(k===6){wk(n[2],f);wk(n[3],f);}else if(k===7)for(const a of n[2])wk(a,f);else if(k>3)wk(n[2],f);}
const cf=s=>s[0]==="'"?s.slice(1):s==="TRUE"?true:s==="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
function dc(y,m,d){y-=m<=2?1:0;const e=L(y/400),u=y-e*400;const o=L((153*(m+(m>2?-3:9))+2)/5)+d-1;const p=u*365+L(u/4)-L(u/100)+o;return e*146097+p-719468;}
function cd(z){z+=719468;const e=L(z/146097),o=z-e*146097;const u=L((o-L(o/1460)+L(o/36524)-L(o/146096))/365);const p=o-(365*u+L(u/4)-L(u/100));const q=L((5*p+2)/153);const d=p-L((153*q+2)/5)+1;const m=q+(q<10?3:-9);return[u+e*400+(m<=2?1:0),m,d];}
const EP=-25569;
function bd(cs){const m=[];for(const cl of cs){const f=cl[2][0]==="=";cl.f=f;cl.a=f?ps(cl[2].slice(1)):null;cl.v=f?undefined:cf(cl[2]);m[cl[1]*32+cl[0]]=cl;}const h=m.filter(x=>x.f);const ad=(q,c,r)=>{const g=m[r*32+c];if(g&&g.f)q.push(g);};for(const f of h){const q=[];wk(f.a,n=>{if(n[0]===1)ad(q,n[1],n[2]);else if(n[0]===2)for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)ad(q,c,r);});f.dp=q;}const g=new Set();const cy=(f,s,t)=>{for(const z of f.dp){if(z===t)return 1;if(s.has(z))continue;s.add(z);if(cy(z,s,t))return 1;}return 0;};for(const f of h)if(cy(f,new Set([f]),f))g.add(f);
const NU=z=>typeof z==="number"?z:z?+z||0:0;
const ST=z=>z===null?"":typeof z==="string"?z:String(z);
const VL=(c,r)=>{const z=m[r*32+c];if(!z)return null;if(!z.f)return z.v;if(g.has(z))throw Y;if(z.v===undefined)z.v=EV(z.a)??0;return z.v;};
const RC=q=>q[0]===2?q:q[0]===1?[2,q[1],q[2],q[1],q[2]]:null;
const CL=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(VL(c,r));return o;};
const NM=gs=>{const o=[];for(const a of gs){const q=RC(a);if(q)for(const z of CL(q))typeof z==="number"&&o.push(z);else o.push(NU(EV(a)));}return o;};
const LK=(z,l,t)=>{if(t===0)return l.indexOf(z);let f=-1;for(let k=0;k<l.length;k++){const x=l[k];const o=typeof x==="number"&&typeof z==="number"?x-z:String(x)<String(z)?-1:String(x)>String(z)?1:0;if(o<=0)f=k;else break;}return f;};
const IA=a=>Math.trunc(NU(EV(a)));
function PT(a,k){const n=L(NU(EV(a[0])));return cd(n+EP)[k];}
const FF={SUM:a=>NM(a).reduce((s,z)=>s+z,0),AVERAGE:a=>{const x=NM(a);return x.reduce((s,z)=>s+z,0)/x.length;},MIN:a=>{const x=NM(a);return x.length?M(...x):0;},MAX:a=>{const x=NM(a);return x.length?W(...x):0;},COUNT:a=>{let n=0;for(const y of a){const q=RC(y);if(q){for(const z of CL(q))n+=typeof z==="number";}else{const z=EV(y);n+=typeof z==="number";}}return n;},IF:a=>EV(a[0])?EV(a[1]):a.length===3?EV(a[2]):false,VLOOKUP:a=>{const q=RC(a[1]);if(!q)return null;const c=IA(a[2]);const k=FF.MATCH([a[0],[2,q[1],q[2],q[1],q[4]],a[3]]);return VL(q[1]+c-1,q[2]+k-1);},INDEX:a=>{const q=RC(a[0]);if(!q)return null;let r=IA(a[1]),c=1;if(a.length===3)c=IA(a[2]);else if(q[2]===q[4]){c=r;r=1;}if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)throw R;return VL(q[1]+c-1,q[2]+r-1);},MATCH:a=>{const z=EV(a[0]),q=RC(a[1]);if(!q)return null;const t=a[2]!==undefined?Math.sign(IA(a[2])):1;const k=LK(z,CL(q),t);if(k<0)throw A;return k+1;},CONCAT:a=>{let s="";for(const y of a){const q=RC(y);for(const z of q?CL(q):[EV(y)])s+=ST(z);}return s;},LEFT:a=>ST(EV(a[0])).slice(0,a.length===2?IA(a[1]):1),RIGHT:a=>{const t=ST(EV(a[0])),n=a.length===2?IA(a[1]):1;return t.slice(t.length-n);},LEN:a=>ST(EV(a[0])).length,DATE:a=>{const[y,mo,d]=a.map(IA);if(y<1900||y>9999)throw G;const n=y*12+mo-1,yy=L(n/12);return dc(yy,n-yy*12+1,1)+d-1-EP;},YEAR:a=>PT(a,0),MONTH:a=>PT(a,1),DAY:a=>PT(a,2)};
function EV(n){if(!n)return null;const[k,a,b,c]=n;switch(k){case 0:return a;case 1:return VL(a,b);case 2:case 3:return null;case 4:{const z=NU(EV(b));return a==="+"?z:-z||0;}case 5:return NU(EV(b))/100;case 7:{const f=FF[a];if(!f)return null;return f(b);}case 6:return BI(a,EV(b),EV(c));}throw new Error("n");}
function BI(o,a,b){if(o==="&")return ST(a)+ST(b);a=a?.toLowerCase?.()??a;b=b?.toLowerCase?.()??b;if(o==="=")return a==b;if(o==="<>" )return a!=b;if(o==="<")return a<b;if(o===">")return a>b;if(o==="<=")return a<=b;if(o===">=")return a>=b;const x=NU(a),y=NU(b);if(o==="/"&&y===0)throw D;return o==="+"?x+y:o==="-"?x-y:o==="*"?x*y:o==="/"?x/y:Math.pow(x,y);}
return rf=>{try{return VL(rf.charCodeAt(0)-64,+rf.slice(1));}catch(e){if(e===D||e===A||e===G||e===R)return e;if(e!==Y)throw e;return Y;}};}
const fm=z=>z===Y?"#CIRC!":z===D?"#DIV/0!":z===A?"#N/A":z===G?"#NUM!":z===R?"#REF!":typeof z==="string"?JSON.stringify(z):typeof z==="boolean"?z?"TRUE":"FALSE":String(z);
function ew(t){const cs=[];for(const ln of t.split("\n")){if(!ln)continue;const p=ln.split("\t"),q=p[0];cs.push([q.charCodeAt(0)-64,+q.slice(1),p[1],q]);}const sh=bd(cs);return cs.filter(x=>x[2][0]==="=").map(x=>[x[3],fm(sh(x[3]))]);}
const wr=(o,i,t)=>{fs.mkdirSync(o+"/"+i,{recursive:true});fs.writeFileSync(o+"/"+i+"/values.txt",t);};
for(const id of fs.readdirSync(I).sort()){const ls=ew(fs.readFileSync(I+"/"+id+"/workbook.txt","utf8"));const out=ls.length?ls.map(([r,z])=>r+"\t"+z).join("\n")+"\n":"";try{wr(O,id,out);}catch(e){if(!(e.code?.[0]==="E"))throw e;wr("/tmp/output",id,out);}}
