"""Standalone r14/r15 frozen-bank verifier, adapted from P4-A4.
Usage: python check_r14_r15.py r14-r15
Only the two release JSON banks are read; the mathematical checker is unchanged.
"""
import hashlib
import json
import sys
from collections import Counter
from fractions import Fraction as Q
from math import ceil, floor
from pathlib import Path

TAU = Q(1,10**6)
ERR = Q(1,10**8)
EXPECTED = {
    14: ((110,111), Q(9058829,7056000000), Q(18118099,14112000000),
         Q(149,10000), Q(209137189,1255855574400)),
    15: ((106,107), Q(9551961133,3600000000000), Q(795279181681,24300000000000),
         Q(7,400), Q(56779,187042500)),
}


def require(b, why):
    if not b:
        raise ValueError(why)


def coverage(records, r):
    cuts = []
    intervals = []
    for row in records:
        lo,hi = Q(row['lo']),Q(row['hi'])
        if row['kind']=='point' and lo==hi:
            cuts.append(lo)
        elif row['kind']=='open' and lo<hi and 2*hi<=floor(2*lo)+1:
            intervals.append((lo,hi))
        else:
            raise ValueError(('parameter cell',row))
    cuts.sort()
    require(cuts[0]==r and cuts[-1]==68 and len(set(cuts))==len(cuts)
            and sorted(intervals)==list(zip(cuts,cuts[1:])), 'coverage')
    return len(intervals),len(cuts)


def bands(lo, hi):
    # Store lines by endpoint pair rather than slope. At a parameter singleton
    # this also identifies exactly all coincident lines. Integer offsets below
    # are all and only those that put a knot in (0,1) at the interior sample.
    p=(lo+hi)/2
    knots={(Q(0),Q(0)),(Q(1),Q(1))}
    for n,d in ((1,1),(2,3),(1,2)):
        for t in range(floor(-n*p)+1,ceil(d-n*p)):
            knots.add(((n*lo+t)/d,(n*hi+t)/d))
    knots=sorted(knots,key=sum)
    for l,u in zip(knots,knots[1:]):
        require(sum(l)<sum(u) and all(0<=x<=y<=1 for x,y in zip(l,u)),'phase order')
        yield l,l
        yield l,u


def band_intercept(lo,hi,l,u,m,lam,rho):
    # Check affine extrema at the vertices of the closed band. Equality on
    # a boundary is allowed; on a point/line stratum the sample uses exact ceil.
    p=(lo+hi)/2
    phase=(sum(l)+sum(u))/4
    caps=[Q(1)]
    corners=list(zip((lo,hi),l))+list(zip((lo,hi),u))
    for j in range(1,m):
        v=j+phase
        vertices=[(q,j+y) for q,y in corners]
        if 2*v<=p or v>=p-1:
            require(all(2*w<=q for q,w in vertices) if 2*v<=p
                    else all(w>=q-1 for q,w in vertices),'ineligible stratum')
            caps.append(Q(1))
            continue
        require(all(q<=2*w and w<=q-1 for q,w in vertices),'eligible stratum')
        if 3*v>=2*p:
            k,h=ceil(p-v),ceil(3*v-2*p)
            require(all(3*w>=2*q and k-1<=q-w<=k and h-1<=3*w-2*q<=h
                        for q,w in vertices),'low beta ceilings')
        else:
            k,h=ceil(2*v-p),0
            require(all(3*w<=2*q and k-1<=2*w-q<=k for q,w in vertices),'high beta ceiling')
        require(k>0 and h>=0,'denominator')
        cap=max(1+(q-(1+rho)*w+h)/k for q,w in vertices)
        caps.append(min(Q(1),cap))
    return max(z-i*lam for i,z in enumerate(sorted(caps)))


def tail(D, x):
    l,u=Q(19,80),Q(49,120)
    width=u-l-2*x
    require(x<l<u<Q(1,2) and width>0,'aligned window')
    require(2*l>D*(1-l) and 1-2*u>D*(1-u),'monotonicity')
    lower=(1-(D*(1-l)+TAU)/width)/2
    upper=max((D*(1-l)+2*x)/(l+x),(D*(1-u)+x)/(1-2*u+x))
    return lower-upper


def check(records,r):
    counts,open_gap,point_gap,cut,tail_gap=EXPECTED[r]
    require(coverage(records,r)==counts,'parameter counts')
    E=200*r**3
    s=Q(1,r)+Q(1,E)
    D=Q(1,r+1)+Q(1,200*r*r)
    rho=1-D
    require(0<rho*s<Q(1,r+1) and Q(68,10**6*E)<ERR,'density/lattice')
    margins={}
    ns=Counter()
    for row in records:
        lo,hi=Q(row['lo']),Q(row['hi'])
        m=row['m']
        lam,h0=Q(row['slope']),Q(row['h0'])
        require(isinstance(m,int) and 2<=m and m+1<=lo and lam>=0,'periods/slope')
        excess=Q(0)
        peak=None
        for left,right in bands(lo,hi):
            ns['phase_points' if left==right else 'open_bands']+=1
            z=band_intercept(lo,hi,left,right,m,lam,rho)
            peak=z if peak is None else max(peak,z)
            if r==14:
                width=max(y-x for x,y in zip(left,right))
                excess+=(width/s+ERR)*max(0,z-h0)
        if r==14:
            require(excess==Q(row['excess']),('capacity excess',lo,hi))
        else:
            require(peak==h0,('uniform intercept',lo,hi))
        arg=max(rho,min(Q(1),h0+m*lam))
        gap=arg*arg/2-h0*arg-lam*(m*(arg-rho)+TAU*hi)-excess
        require(arg==Q(row['worst_t']) and gap==Q(row['gap']) and gap>0,('quadratic',lo,hi))
        entry=(gap,lo,hi)
        kind=row['kind']
        margins[kind]=min(entry,margins.get(kind,entry))
    require(margins['open'][0]==open_gap and margins['point'][0]==point_gap,'minima')
    require(Q(1,68)<cut and tail(D,cut)==tail_gap>0 and tail(D,Q(1,68))>=tail_gap,'tail')
    print('r',r,'E',E,'s',s,'rho',rho,'tau',TAU,'open/point',counts,'strata',dict(ns))
    for kind,(g,l,u) in margins.items():
        print(kind,'min',g,'first attaining cell',l,u)
    print('tail: alpha',cut,'gap',tail_gap,'alpha 1/68 gap',tail(D,Q(1,68)),flush=True)



HASHES = {
    14: ('certificates152_capacity.json', '5464592f21d60f0dbff3208019a750dd8db4a2c65f01fc9a869b131a377536d2'),
    15: ('certificates152.json', '2e2d177557dbe6093b10bb7401ea21d76d1c0b17205ef894b41bc7bb208e841c'),
}
def main(directory):
    print('Python', sys.version.split()[0])
    for r, (name, wanted) in HASHES.items():
        data = (directory / name).read_bytes()
        digest = hashlib.sha256(data).hexdigest()
        require(digest == wanted, ('bank SHA256', name))
        print('bank', name, digest, flush=True)
        check(json.loads(data), r)
    print('PASS r14/r15')
if __name__ == '__main__':
    main(Path(sys.argv[1]))
