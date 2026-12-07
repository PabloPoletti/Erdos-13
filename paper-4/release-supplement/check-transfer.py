from fractions import Fraction as Q
from math import ceil
from hashlib import sha256
assert Q(7,12)**5 > Q(1,16)
assert Q(12,5)**5 < 81
EXPECTED = {
    13: (356,Q(16907,311886120000),10241167794678821780587501853726765883038,143376349125503504928225025952174722362532),
    14: (378,Q(7843,193616640000),50787296341753023078382530412177981093847,761809445126295346175737956182669716407705),
    15: (400,Q(5627,182250000000),228230038259555978514941382082661183490315,3651680612152895656239062113322578935845040),
}
for r in (13,14,15):
    c=Q(1,r+1); E=200*r**3; s=Q(1,r)+Q(1,E)
    rho=1-c-Q(1,200*r*r); eta=c-rho*s; delta=Q(1,2*r*r*(r+1)); T=128*r*r*(r+1); nloc=10**6*r*E
    g=Q(r-3,(r+1)*(r**3-r*r-2)); h=g-Q(1,E); eps=min(eta/3,delta/2,h/8)
    L=max(nloc,2*T,2*E+1,ceil((2*E+1)/h)); C=1
    while C**5<L:C+=1
    assert (C-1)**5<L<=C**5
    n1=ceil(max(L,3*(E+1)/(2*eta),4*(2*E+1)/delta,4*(2*E+1)/h,(4*C/h)**5))
    M=ceil(max(3*n1/(2*eta),60*(1/eta+2))); N=(r+1)*M
    assert n1*h>=4*(2*E+1) and n1*h**5>= (4*C)**5
    assert (Q(r-1,r)*Q(2,3)-Q(1,2))*M>Q(r-1,r)/eta
    assert (C,eps,M,N)==EXPECTED[r]
    assert 0<rho*s<c and 0<h<c and L>=nloc and L>=2*T
    for k in range(2,r):
        x=Q((r+1)*(k-1),r*k)
        vk=Q(k*k,r*k*k+(k-1)*(r+1))
        assert 0<x<1 and c-vk>=g and c*k*k/(k-1)>Q(k-1,r)
    print('r=',r,'L=',L,'C=',C,'eta=',eta,'h=',h,'eps=',eps)
    print('n1=',n1,'M=',M,'N=',N,'digits=',len(str(N)), 'hash=',sha256(str(N).encode()).hexdigest())
print("PASS power-transfer arithmetic and all three exact thresholds")
