import {readFileSync} from 'node:fs';
function verifyFrozen149(records) {
  function assert(x,m){if(!x)throw Error(m)}
  function gcd(a,b){a=a<0n?-a:a;while(b){const c=a%b;a=b;b=c}return a}
  function f(n,d=1n){n=BigInt(n);d=BigInt(d);assert(d!==0n,"zero denominator");if(d<0n){n=-n;d=-d}const g=gcd(n,d);return [n/g,d/g]}
  function parse(s){const a=String(s).split("/");return f(a[0],a[1]??"1")}
  const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),sub=(a,b)=>f(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]);
  const cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,eq=(a,b)=>cmp(a,b)===0, min=(a,b)=>cmp(a,b)<0?a:b,max=(a,b)=>cmp(a,b)>0?a:b,show=a=>a[1]===1n?String(a[0]):a.join("/");
  const Z=f(0),O=f(1),two=f(2),three=f(3),half=f(1,2),third=f(1,3),D=f(2943,50000),rho=sub(O,D),tau=f(1,1000000),left=f(1,60),right=f(1,16);
  const midpoint=(a,b)=>div(add(a,b),two);
  const ceil=a=>{assert(cmp(a,Z)>=0,"negative ceiling");return f((a[0]+a[1]-1n)/a[1])};
  const linesMap=new Map();function insert(p,q){linesMap.set(show(p)+","+show(q),[p,q])}
  insert(third,Z);for(let i=0;i<=60;i++){insert(Z,f(i));insert(third,f(-i,3));insert(half,f(-i,2));insert(O,f(-i))}
  const lines=[...linesMap.values()], ev=(l,a)=>add(l[0],mul(l[1],a)),same=(l,m)=>eq(l[0],m[0])&&eq(l[1],m[1]);
  function params(a,b){const low=cmp(b,third)<=0;return [ceil(div(low?b:sub(O,mul(two,b)),a)),low?ceil(div(sub(O,mul(three,b)),a)):Z]}
  let periodCount=0,phaseChecks=0,intervalOrderChecks=0;
  function verifyPeriod(lo,hi,j,bound,id){
    const mid=midpoint(lo,hi),L=[O,f(-j-1)],U=[O,f(-j)],lmid=ev(L,mid),umid=ev(U,mid),point=eq(lo,hi),ends=point?[lo]:[lo,hi];
    for(const a of ends)assert(cmp(a,ev(L,a))<0&&cmp(ev(L,a),ev(U,a))<0&&cmp(ev(U,a),half)<0,`${id} window`);
    let relevant=[L,U];
    for(const x of lines){
      if(same(x,L)||same(x,U))continue;
      const v=ev(x,mid),cl=cmp(v,lmid),cu=cmp(v,umid);
      if(point){if(cl>0&&cu<0)relevant.push(x);continue;}
      assert(cl!==0&&cu!==0,`${id} interior equality at boundary`);
      if(cl<0){for(const a of ends)assert(cmp(ev(x,a),ev(L,a))<=0,`${id} line enters from below`);}
      else if(cu>0){for(const a of ends)assert(cmp(ev(x,a),ev(U,a))>=0,`${id} line enters from above`);}
      else relevant.push(x);
    }
    relevant.sort((x,y)=>cmp(ev(x,mid),ev(y,mid)));
    if(point)relevant=relevant.filter((x,i)=>i===0||!eq(ev(x,mid),ev(relevant[i-1],mid)));
    else for(let i=1;i<relevant.length;i++){
      assert(cmp(ev(relevant[i-1],mid),ev(relevant[i],mid))<0,`${id} interior crossing`);
      for(const a of ends){assert(cmp(ev(relevant[i-1],a),ev(relevant[i],a))<=0,`${id} order changes`);intervalOrderChecks++;}
    }
    function check(line,k,h){
      assert(cmp(k,Z)>0,`${id} k=0`);
      for(const a of ends){
        const b=ev(line,a),num=sub(add(b,mul(h,a)),mul(rho,sub(O,b))),z=add(O,div(num,mul(k,a)));
        assert(cmp(z,bound)<=0,`${id} bound ${show(z)} > ${show(bound)}`);phaseChecks++;
      }
    }
    for(let i=0;i<relevant.length;i++){const line=relevant[i];check(line,...params(mid,ev(line,mid)));if(i>0){const b=midpoint(ev(relevant[i-1],mid),ev(line,mid));check(line,...params(mid,b));}}
    periodCount++;
  }
  const opens=records.filter(x=>x.kind==="open").sort((a,b)=>cmp(parse(a.lo),parse(b.lo))),points=records.filter(x=>x.kind==="point").sort((a,b)=>cmp(parse(a.lo),parse(b.lo)));
  assert(records.length===177&&opens.length===88&&points.length===89,"row counts");
  assert(eq(parse(opens[0].lo),left)&&eq(parse(opens.at(-1).hi),right),"coverage endpoints");
  for(let i=0;i<opens.length;i++){const a=parse(opens[i].lo),b=parse(opens[i].hi);assert(cmp(a,b)<0,"open positive length");if(i>0)assert(eq(a,parse(opens[i-1].hi)),"gap/overlap");assert(eq(a,parse(points[i].lo))&&eq(b,parse(points[i+1].lo)),"point coverage");}
  for(const p of points)assert(eq(parse(p.lo),parse(p.hi)),"point not singleton");
  const minima={open:null,point:null};
  for(const rec of records){
    const lo=parse(rec.lo),hi=parse(rec.hi),m=f(rec.m),h0=parse(rec.h0),lambda=parse(rec.slope),t=parse(rec.worst_t),n=rec.periods.length,id=rec.kind+" "+rec.lo+" "+rec.hi;
    assert(Number.isInteger(rec.m)&&rec.m>=1&&n>0&&new Set(rec.periods).size===n&&cmp(lambda,Z)>=0,id+" periods/slope");
    for(const a of [lo,hi])assert(cmp(a,sub(O,mul(m,a)))<0,id+" m");
    assert(cmp(add(h0,mul(f(n),lambda)),O)>=0,id+" saturation");
    for(let i=0;i<n;i++){const j=rec.periods[i];assert(Number.isInteger(j)&&j>=1&&j<rec.m,id+" j");verifyPeriod(lo,hi,j,add(h0,mul(f(i),lambda)),id+" j="+j);}
    const target=max(rho,min(O,add(h0,mul(m,lambda))));assert(eq(t,target),id+" minimizer");
    const gap=sub(sub(div(mul(t,t),two),mul(t,h0)),mul(lambda,add(mul(sub(t,rho),m),div(tau,lo))));
    assert(cmp(gap,Z)>0&&eq(gap,parse(rec.gap)),id+" gap");
    minima[rec.kind]=minima[rec.kind]===null?gap:min(gap,minima[rec.kind]);
  }
  const smallLower=div(sub(O,div(add(mul(f(3,4),D),tau),sub(f(3,16),mul(two,left)))),two);
  const smallHigh=max(div(add(mul(f(3,4),D),mul(two,left)),add(f(1,4),left)),div(add(mul(f(9,16),D),left),add(f(1,8),left)));
  const smallGap=sub(smallLower,smallHigh);
  assert(eq(smallGap,f(343931,62900000))&&cmp(smallGap,Z)>0,"small anchor");
  assert(cmp(mul(f(3,4),D),half)<0&&cmp(mul(f(9,16),D),f(1,8))<0,"monotonicity premises");
  const eta=sub(f(16,17),mul(rho,add(O,f(1,200*16*16))));
  assert(eq(eta,f(787231,43520000000))&&cmp(eta,Z)>0,"eta");
  return {records:records.length,open:opens.length,point:points.length,periodCount,phaseChecks,intervalOrderChecks,openMin:show(minima.open),pointMin:show(minima.point),smallGap:show(smallGap),etaMin:show(eta),verdict:"PASS frozen exact certificate rows; no search or optimizer"};
}
const path=process.argv[2]??new URL('./archive/originals/certificates149.json',import.meta.url);
console.log(JSON.stringify(verifyFrozen149(JSON.parse(readFileSync(path,'utf8'))),null,2));
