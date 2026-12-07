"""P4-A2: rational check with fixed weights. Python 3.10+, standard library.
Usage: python check_a2.py path/to/weights197.json
"""
import json
import sys
from fractions import Fraction as Q
from hashlib import sha256
from itertools import combinations
from math import ceil, lcm
from pathlib import Path

E = 439400
s = Q(1, 13) + Q(1, E)
rho = Q(13, 14) - Q(1, 200*13**2)
tau = Q(1, 10**6)
g, h = Q(862061, 946400), Q(23, 25)
one = (Q(1), Q(0))
zero = (Q(0), Q(0))


def value(line, x):
    return line[0] + x*line[1]


def phase_boundaries(p):
    # Solve p-v integer, 3v-2p integer, 2v-p integer with v=j+u.
    candidates = {zero, one}
    for c, d in ((1, 1), (2, 3), (1, 2)):
        for i in range(-40, 4):
            line = (Q(i, d), Q(c, d))
            if 0 < value(line, p) < 1:
                candidates.add(line)
    return sorted(candidates, key=lambda f: value(f, p))


def band_lines(left, right, ends):
    p = sum(ends)/2
    v0 = (value(left, p)+value(right, p))/2
    visits = []
    for j in range(1, 11):
        v = j+v0
        k = ceil(p-v) if 3*v >= 2*p else ceil(2*v-p)
        c = ceil(3*v-2*p) if 3*v >= 2*p else 0
        lines = []
        for q in ends:
            u0, u1 = value(left, q), value(right, q)
            assert 0 <= u0 <= u1 <= 1
            for u in (u0, u1):
                w = j+u
                if 2*v <= p:
                    assert 2*w <= q
                elif v >= p-1:
                    assert w >= q-1
                else:
                    assert q/2 <= w <= q-1 and k > 0
                    if 3*v >= 2*p:
                        assert 3*w >= 2*q and k-1 <= q-w <= k and c-1 <= 3*w-2*q <= c
                    else:
                        assert 3*w <= 2*q and k-1 <= 2*w-q <= k
            if p/2 < v < p-1:
                lines.append((1+(q+c-(1+rho)*(j+u0))/k, -(1+rho)*(u1-u0)/k))
        visits.append(lines or [one])
    return visits


def arrangement(visits):
    lines = set().union(*visits, [one, (g, 0), (h, 0)])
    cuts = {Q(0), Q(1)}
    for a, b in combinations(lines, 2):
        if a[1] != b[1]:
            x = (b[0]-a[0])/(a[1]-b[1])
            if 0 < x < 1:
                cuts.add(x)
    return sorted(cuts)


def integral(visits, W):
    alpha, beta, gamma, delta = W
    cuts = arrangement(visits)
    area = Q(0)
    for left, right in zip(cuts,cuts[1:]):
        midpoint = (left+right)/2
        key = lambda f: value(f, midpoint)
        caps = sorted((min(one,max(v,key=key),key=key) for v in visits),key=key)
        endpoint_costs = [(Q(0),Q(0))]
        # Rank i charges the first i visits as missing. For ties the earliest
        # rank charges exactly the strict inequalities; later ranks are dominated.
        for i, cap in enumerate(caps+[one]):
            def cost(x):
                z = value(cap,x)
                return alpha+(i-11)*beta+gamma*max(0,g-z)+delta*max(0,h-z)
            endpoint_costs.append((cost(left),cost(right)))
        # On this order interval these functions are affine. Evaluate their
        # minimum on the chord mesh with a single integer denominator.
        den = lcm(*(q.denominator for pair in endpoint_costs for q in pair))
        ends = [(int(a*den),int(b*den)) for a,b in endpoint_costs]
        samples = [min((64-i)*a+i*b for a,b in ends) for i in range(65)]
        assert all(a<=b for a,b in zip(samples,samples[1:])) and samples[-1]<=0
        assert Q(samples[0],64*den) >= -11*beta
        area += (right-left)*Q(2*sum(samples)-samples[0]-samples[-1],2*64*64*den)
    return area,len(cuts)-1


def check_cells(W):
    alpha,beta,gamma,delta = W
    correction = 14*11*beta/(s*E)
    assert correction == Q(1665452942153,5633500000000000)
    domain = [13+Q(i,200) for i in range(26)]
    assert domain[-1]==Q(105,8)
    margins=[]
    for lo,hi in zip(domain,domain[1:]):
        lines=phase_boundaries((lo+hi)/2)
        assert len(lines)==8 and lines[0]==zero and lines[-1]==one
        total=Q(0)
        pieces=0
        for left,right in zip(lines,lines[1:]):
            area,n=integral(band_lines(left,right,(lo,hi)),W)
            width=max(value(right,q)-value(left,q) for q in (lo,hi))
            total+=width*area/s
            pieces+=n
        rhs=alpha*(E+11)/(E+13)+beta*(tau*hi-11*rho)+gamma*g*g/2+delta*h*h/2
        margin=total-correction-rhs
        assert margin>0 and pieces==21
        margins.append(margin)
        print(lo,hi,pieces,margin)
    p=domain[0]
    cuts=[value(f,p) for f in phase_boundaries((domain[0]+domain[1])/2)]
    assert cuts==[0,0,0,0,Q(1,3),Q(1,2),Q(2,3),1]
    best=min(margins)
    assert best==Q(10203676512554210479965809136138041,81404559665679650400000000000000000000)
    print('minimum',best,'attained on',[(str(domain[i]),str(domain[i+1])) for i,x in enumerate(margins) if x==best])
    print('lattice correction',correction)


def tail():
    l,u,D=Q(19,80),Q(49,120),1-rho
    assert 2*l>D*(1-l) and 1-2*u>D*(1-u)
    for x,expected in [(Q(119,10000),Q(1052159597,1301422322200)),(Q(1,85),Q(3553380943,1721594550000))]:
        width=u-l-2*x
        lower=(1-(D*(1-l)+tau)/width)/2
        ub1=(D*(1-l)+2*x)/(l+x)
        ub2=(D*(1-u)+x)/(1-2*u+x)
        assert x<l<u<Q(1,2) and width>0 and lower>0
        assert lower-max(ub1,ub2)==expected>0
        print('tail',x,'width',width,'lower',lower,'upper low/high beta',ub1,ub2,'gap',expected)


if __name__=='__main__':
    path=Path(sys.argv[1])
    data=path.read_bytes()
    print('Python',sys.version.split()[0],'weights SHA256',sha256(data).hexdigest())
    weights=json.loads(data)['weights']
    W=[Q(weights[k]) for k in ('cap','s10','g862061/946400','g23/25')]
    assert len(weights)==4 and min(W)>0 and sum(W)==1
    check_cells(W)
    tail()
