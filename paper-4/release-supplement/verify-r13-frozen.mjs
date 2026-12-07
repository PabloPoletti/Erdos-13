import { readFileSync } from 'node:fs';
import { join } from 'node:path';
function verify(banks){
  function ok(b,s){if(!b)throw Error(s)}
  const abs=x=>x<0n?-x:x;
  function f(a,b=1n){a=BigInt(a);b=BigInt(b);ok(b!==0n,"denom");if(b<0n){a=-a;b=-b}let x=abs(a),y=b;while(y){[x,y]=[y,x%y]}return [a/x,b/x]}
  function parse(x){let a=String(x).split("/");return f(a[0],a[1]??1)}
  const add=(a,b)=>f(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>f(a[0]*b[0],a[1]*b[1]),div=(a,b)=>f(a[0]*b[1],a[1]*b[0]),cmp=(a,b)=>a[0]*b[1]<b[0]*a[1]?-1:a[0]*b[1]>b[0]*a[1]?1:0,eq=(a,b)=>cmp(a,b)===0,le=(a,b)=>cmp(a,b)<=0,lt=(a,b)=>cmp(a,b)<0,min=(a,b)=>le(a,b)?a:b,max=(a,b)=>le(a,b)?b:a,str=a=>a[1]===1n?String(a[0]):a.join("/");
  const floor=a=>Number(a[0]>=0n?a[0]/a[1]:-((-a[0]+a[1]-1n)/a[1])),ceil=a=>-floor(neg(a));
  const Z=f(0),O=f(1),two=f(2),three=f(3),E=f(439400),s=add(f(1,13),div(O,E)),rho=f(219693,236600),tau=f(1,1000000),err=f(1,100000000),sum=a=>a.reduce(add,Z),mid=(a,b)=>div(add(a,b),two);
  const ev=(l,p)=>add(mul(l[0],p),l[1]),shift=(l,k)=>[l[0],add(l[1],f(k))],ls=(a,b)=>[sub(a[0],b[0]),sub(a[1],b[1])],la=(a,b)=>[add(a[0],b[0]),add(a[1],b[1])];
  let bandsCount=0,visitsCount=0,dualCols=0,extRows=0;
  function geom(lo,hi){
    const p=mid(lo,hi),m=floor(lo)-1,ends=[lo,hi],point=eq(lo,hi);
    ok(le(lo,hi)&&m>=2&&le(f(m+1),lo),"domain");
    // Intersections inside 0<u<1 can only change at half-integer p.
    if(!point)ok(le(hi,f(floor(mul(two,lo))+1,2)),"half-cell");
    const lines=[[Z,Z],[Z,O]];
    for(const [n,d] of [[1,1],[2,3],[1,2]]){
      const slope=f(n,d),v=mul(f(n),p);
      for(let k=-floor(v)-1;k<=d-floor(v)+1;k++){
        const l=[slope,f(k,d)],u=ev(l,p);
        if(lt(Z,u)&&lt(u,O))lines.push(l);
      }
    }
    lines.sort((a,b)=>cmp(ev(a,p),ev(b,p))||cmp(a[0],b[0])||cmp(a[1],b[1]));
    const L=[];for(const l of lines){if(L.length&&eq(ev(L.at(-1),p),ev(l,p))){ok(point,"interior collision");L[L.length-1]=l}else L.push(l)}
    for(const q of ends){ok(eq(ev(L[0],q),Z)&&eq(ev(L.at(-1),q),O),"endpoints");for(let i=1;i<L.length;i++)ok(le(ev(L[i-1],q),ev(L[i],q)),"order")}
    const bands=L.slice(0,-1).map(x=>[x,x]).concat(L.slice(0,-1).map((x,i)=>[x,L[i+1]]));
    const H=bands.map(([a,b])=>{
      const u=mid(ev(a,p),ev(b,p)),row=[];
      for(let j=1;j<m;j++){
        const v=add(f(j),u);let h,k,low;
        if(!lt(div(p,two),v)||!lt(v,sub(p,O))){row.push(O);continue}
        low=le(div(mul(two,p),three),v);
        k=low?ceil(sub(p,v)):ceil(sub(mul(two,v),p));
        h=low?ceil(sub(mul(three,v),mul(two,p))):0;
        ok(k>0&&h>=0,"ceil");
        // The lower phase endpoint maximizes the affine expression;
        // the p endpoints then bound it on the full cell.
        let bound=ends.map(q=>add(O,div(add(sub(q,mul(add(O,rho),add(f(j),ev(a,q)))),f(h)),f(k)))).reduce(max);
        row.push(min(O,bound));
      }
      return row;
    });
    bandsCount+=bands.length;visitsCount+=bands.length*(m-1);
    ok(lt(div(hi,mul(f(1000000),E)),err),"lattice error");
    const caps=bands.map(([a,b])=>add(div(ends.map(q=>sub(ev(b,q),ev(a,q))).reduce(max),s),err));
    return {lo,hi,p,m,L,bands,H,caps};
  }
  function coverage(rows,segments){
    let opens=rows.filter(x=>lt(parse(x.lo),parse(x.hi))).map(x=>[parse(x.lo),parse(x.hi)]).sort((a,b)=>cmp(a[0],b[0]));
    let points=rows.filter(x=>eq(parse(x.lo),parse(x.hi))).map(x=>str(parse(x.lo)));
    ok(new Set(points).size===points.length,"duplicate point");
    const ends=new Set(opens.flat().map(str));ok(points.length===ends.size&&points.every(x=>ends.has(x)),"singleton coverage");
    let spans=[];for(const [a,b] of opens){if(spans.length&&eq(spans.at(-1)[1],a))spans.at(-1)[1]=b;else{ok(!spans.length||lt(spans.at(-1)[1],a),"overlap");spans.push([a,b])}}
    ok(JSON.stringify(spans.map(x=>x.map(str)))===JSON.stringify(segments),"parameter coverage");
  }
  function feasible(lo,hi,conds){
    let l=lo,u=hi,ls0=false,us0=false;
    for(const [[a,b],strict] of conds){
      if(eq(a,Z)){if(lt(b,Z)||(strict&&eq(b,Z)))return false;continue}
      const x=div(neg(b),a);
      if(lt(Z,a)){if(lt(l,x)){l=x;ls0=strict}else if(eq(l,x))ls0=ls0||strict}
      else {if(lt(x,u)){u=x;us0=strict}else if(eq(u,x))us0=us0||strict}
    }
    return lt(l,u)||(eq(l,u)&&!ls0&&!us0);
  }
  function extreme(g,i,j,sign){
    const {lo,hi,p,L,bands}=g;const A=L[i],B=j<L.length?L[j]:shift(L[j-L.length+1],1),W=ls(B,A);
    ok(A&&B&&i< L.length-1&&j>i&&j<i+L.length-1,"arc indices");
    ok(lt(Z,ev(W,p))&&le(ev(W,p),O),"arc width");
    const Y=new Set,S=new Set;
    for(let k=0;k<bands.length;k++){
      const [a,b]=bands[k];
      if([0,1].some(z=>[lo,hi].every(q=>le(ev(A,q),ev(shift(a,z),q))&&le(ev(shift(b,z),q),ev(B,q)))))Y.add(k);
      for(let z=floor(lo)-2;z<=ceil(hi)+1;z++){
        const P=[O,f(-z)],low=sign===1?ls(P,W):P,high=sign===1?P:la(P,W);
        let cond=a===b?[[ls(a,low),sign!==1],[ls(high,a),sign===1]]:[[ls(b,low),true],[ls(high,a),true],[ls(b,a),true]];
        cond.push([W,true]);if(feasible(lo,hi,cond)){S.add(k);break}
      }
    }
    extRows++;return {Y,S};
  }
  function verifyRow(rec,type){
    const lo=parse(rec.lo),hi=parse(rec.hi),g=geom(lo,hi),{m,H,caps}=g;
    if(type==="B152"){
      ok(rec.m===m,"period count");const h0=parse(rec.h0),lam=parse(rec.lam);ok(le(Z,lam),"lambda");
      const surplus=sum(H.map((row,j)=>{const hs=[...row].sort(cmp).concat([O]);const a=hs.map((h,i)=>sub(h,mul(f(i),lam))).reduce(max);return mul(caps[j],max(Z,sub(a,h0)))}));
      const q=add(h0,mul(f(m),lam)),t=max(rho,min(O,q));
      const gap=sub(sub(sub(add(sub(div(mul(t,t),two),mul(q,t)),mul(mul(f(m),lam),rho)),mul(mul(lam,tau),hi)),surplus),Z);
      ok(eq(gap,parse(rec.gap))&&lt(Z,gap),"B152 gap "+rec.lo+" "+str(gap));return gap;
    }
    const opts=H.flatMap((row,i)=>{const hs=[...new Set([Z,O,...row.filter(h=>le(Z,h))].map(str))].map(parse).sort(cmp);return hs.map(h=>({i,h,d:row.map(z=>lt(z,h)?1:0)}))});
    const coefficients=Array(opts.length).fill(Z);let rhs=Z;
    for(const [name,w0] of Object.entries(rec.weights)){
      const w=parse(w0);ok(lt(Z,w),"weight");let b,cf;
      if(name==="massMax"){b=O;cf=()=>O}
      else if(name==="massMin"){b=neg(rho);cf=()=>neg(O)}
      else if(name.startsWith("band")){let i=Number(name.slice(4));ok(i>=0&&i<caps.length,"band");b=caps[i];cf=x=>f(x.i===i?1:0)}
      else if(name.startsWith("suffix")){let k=Number(name.slice(6));ok(k>=1&&k<m,"suffix");b=sub(mul(tau,hi),mul(rho,f(k+1)));cf=x=>f(x.d.slice(0,k).reduce((a,b)=>a+b,0)-k-1)}
      else if(name.startsWith("graph")||name.startsWith("tangent")){let graph=name.startsWith("graph"),h=parse(name.slice(graph?5:7));b=div(mul(h,h),two);cf=x=>graph?max(Z,sub(h,x.h)):sub(h,x.h)}
      else if(name.startsWith("ext")){ok(type==="B155","ext type");const z=name.match(/^ext(\d+)_(\d+)_(-?1)_(.+)$/);ok(z,"ext name");const {Y,S}=extreme(g,+z[1],+z[2],+z[3]);b=parse(z[4]);cf=x=>f(Number(Y.has(x.i)&&le(x.h,b))-Number(S.has(x.i)))}
      else if(name==="mixed"){
        ok(type==="B154","mixed type");const wmin=div(sub(lo,f(15)),three),wmax=div(sub(hi,f(15)),three),ymin=sub(lo,f(15)),ymax=div(sub(hi,f(14)),three),R=div(hi,mul(f(13000000),E)),q=min(f(12,1000),sub(sub(wmin,div(sub(O,mul(three,ymin)),f(10))),f(1,10000)));
        ok(eq(q,parse(rec.q))&&lt(Z,q)&&le(mul(f(20),q),mul(f(9),sub(wmin,R)))&&le(mul(f(10),q),f(1,4))&&le(sub(O,mul(three,ymin)),mul(f(10),sub(sub(wmin,q),R)))&&le(mul(f(11),q),sub(O,mul(two,ymax)))&&le(f(1,2),mul(f(11),sub(sub(wmin,q),R))),"mixed physical");
        for(const [i,lower,upper] of [[9,Z,div(sub(g.p,f(15)),three)],[13,sub(g.p,f(15)),div(sub(g.p,f(14)),three)]]){const [a,c]=g.bands[i],k=floor(sub(g.p,mid(ev(a,g.p),ev(c,g.p))));for(const v of [lo,hi,g.p]){const aa=sub(sub(v,ev(c,v)),f(k)),bb=sub(sub(v,ev(a,v)),f(k));ok(eq(aa,i===9?Z:sub(v,f(15)))&&eq(bb,div(sub(v,f(i===9?15:14)),three)),"reflected band")}}
        const i=rec.branch==="holes"?9:13;b=rec.branch==="holes"?add(div(sub(wmax,q),s),f(1,10000000)):Z;ok(["holes","empty"].includes(rec.branch)&&eq(b,parse(rec.cap)),"mixed cap");cf=x=>f(x.i===i?1:0);
      }else throw Error("unknown row "+name);
      rhs=add(rhs,mul(w,b));for(let i=0;i<opts.length;i++)coefficients[i]=add(coefficients[i],mul(w,cf(opts[i])));
    }
    dualCols+=opts.length;const gap=sub(coefficients.reduce(min,Z),rhs);
    ok(eq(gap,parse(rec.gap))&&lt(Z,gap),type+" gap "+rec.lo+" "+str(gap)+" expected "+rec.gap);return gap;
  }
  const result={};
  for(const [type,segments] of [["B152",[["16","85"]]],["B153",[["1685/128","1941/128"],["973/64","16"]]],["B155",[["105/8","1685/128"]]]]){
    const rows=banks[type];coverage(rows,segments);const gaps=rows.map(r=>verifyRow(r,type));result[type]={count:rows.length,minGap:str(gaps.reduce(min))};
  }
  const rows=banks.B154,L=f(1941,128),U=f(973,64),cuts=Array.from({length:4},(_,i)=>add(L,mul(sub(U,L),f(i,3))));
  const expected=cuts.slice(0,-1).flatMap((x,i)=>["holes","empty"].map(b=>str(x)+":"+str(cuts[i+1])+":"+b)).sort();
  ok(JSON.stringify(rows.map(r=>[r.lo,r.hi,r.branch].join(":")).sort())===JSON.stringify(expected),"B154 coverage");
  result.B154={count:rows.length,minGap:str(rows.map(r=>verifyRow(r,"B154")).reduce(min))};
  return {result,bandsCount,visitsCount,dualCols,extRows,verdict:"PASS independent frozen replay, no solver"};
}
const dir=process.argv[2]??'.';
const read=n=>JSON.parse(readFileSync(join(dir,n),'utf8'));
console.log(JSON.stringify(verify({B152:read('rebuild152_13.json'),B153:read('certificates153_scan.json').records,B154:read('rebuild154_13.json'),B155:read('certificates155_13.json').records}),null,2));
