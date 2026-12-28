# adds Q (exact times of every quoted passage) to timing.js and repairs "Mau-Mau. Revanche."
import json,re,difflib
d=json.load(open('voice.json'));W=d['words'];S=d['sentences']
n=lambda s:re.sub(r'[^a-zäöüß0-9]','',s.lower())
A=open('script.txt').read().split();B=[w[2] for w in W];m={}
for a,b,c in difflib.SequenceMatcher(None,[n(x) for x in A],[n(x) for x in B],autojunk=False).get_matching_blocks():
    for k in range(c): m[a+k]=b+k
def near(i,e):
    if i in m: return W[m[i]][e]
    j=i
    while j not in m: j+=(-1 if e else 1)
    # words between two heard neighbours share the gap
    l=i
    while l not in m: l-=1
    r=i
    while r not in m: r+=1
    a,b=W[m[l]][1],W[m[r]][0];k=(i-l-1+e)/(r-l-1)
    return a+(b-a)*k
Q=[];st=None
for i,w in enumerate(A):
    if '„' in w: st=i
    if '“' in w:
        a,b=near(st,0),near(i,1)
        Q.append([round(a,2),round(b,2)]);st=None
i=next(k for k,s in enumerate(S) if s[2]=='Mau-Mau.')
rev=next(w for w in W if w[2].startswith('Prém'));bl=next(w for w in W if w[2].startswith('Blumen') and w[0]>rev[0])
S[i][1]=round(rev[0]-.05,2);S[i+1][0]=round(rev[0],2);S[i+1][1]=round(rev[1],2);S[i+2][0]=round(bl[0],2)
f=lambda x:json.dumps(x,ensure_ascii=False)
open('timing.js','w').write(f'export const S={f(S)}\nexport const W={f(W)}\nexport const LENGTH={d["length"]}\nexport const Q={f(Q)}\n')
print(len(Q),Q[:6],S[i:i+3],[q for q in Q if q[1]-q[0]<.15 or q[1]-q[0]>9])
