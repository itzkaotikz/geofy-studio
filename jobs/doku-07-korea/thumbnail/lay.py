import numpy as np, cv2
W,H=1920,1080
def nz(rng,n,f): 
    x=np.arange(n)/f; i=x.astype(int); u=x-i; u=u*u*(3-2*u); g=rng.random(i.max()+3); return g[i]*(1-u)+g[i+1]*u
def scene(seed,sky,layers,sun,base,name):
    rng=np.random.default_rng(seed); yy=np.arange(H)[:,None]/H
    c=np.zeros((H,W,3)); s0,s1=map(np.array,sky); t=np.clip(yy/.58,0,1)[...,None]; c[:]=s0*(1-t)+s1*t
    xx,Y=np.meshgrid(np.arange(W),np.arange(H)); d=np.hypot((xx-sun[0]),(Y-sun[1])*1.25); c+=np.array([1,.90,.70])[None,None]*(.13*np.exp(-(d/560)**2)+.10*np.exp(-(d/190)**2))[...,None]
    n2=lambda f:cv2.resize(rng.random((int(H/f)+3,int(W/f)+3)).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)
    L=len(layers)
    for k,(y0,amp,col) in enumerate(layers):
        q=k/(L-1); r=.55*nz(rng,W,520-190*q)+.27*nz(rng,W,210-60*q)+.12*nz(rng,W,80)+.06*nz(rng,W,30); r=(r-r.min())/(r.max()-r.min()); e=y0*H-amp*H*r**1.25
        e=e-(1.2+5.5*q)*nz(rng,W,3+4*q)-(1+3.5*q)*nz(rng,W,9+6*q)
        a=np.clip((Y-e[None])/1.6+.5,0,1)[...,None]; dep=(Y-e[None])/(H*.30)
        sl=np.gradient(cv2.GaussianBlur(e.astype(np.float32)[None],(0,0),14)[0]); lit=np.clip(.5+sl*np.sign(sun[0]-W/2)*-.0-sl*.55*(1 if sun[0]<W/2 else -1),0,1)
        tex=(.6*n2(14+10*q)+.4*n2(5+3*q)-.5)*(.05+.22*q); lc=np.array(col)*(1+tex[...,None])*(.97+.08*lit[None,:,None])
        mist=np.clip(dep,0,1)**1.15*(.92-.50*q); lc=lc*(1-mist[...,None])+np.array(s1)*1.01*mist[...,None]; c=c*(1-a)+lc*a
    g=cv2.imread(base,cv2.IMREAD_UNCHANGED)[...,:3][...,::-1]/255.
    c+= (rng.random((H,W,1))-.5)*.012
    cv2.imwrite(name,(np.clip(c,0,1)[...,::-1]*255).astype(np.uint8))
    return c
P=[(.52,.20,(.66,.74,.79)),(.57,.19,(.54,.65,.70)),(.62,.17,(.42,.55,.57)),(.68,.15,(.31,.45,.43)),(.76,.13,(.21,.34,.27))]
scene(8,((.55,.70,.82),(.95,.89,.80)),P,(1500,430),'h_f.png','bg1.png')
Q=[(.50,.17,(.68,.76,.80)),(.55,.15,(.56,.67,.70)),(.60,.12,(.44,.57,.56)),(.655,.085,(.33,.47,.41))]
def field(c,h,name):
    g=cv2.imread('h_t.png',cv2.IMREAD_UNCHANGED)[...,:3][...,::-1]/255.; lum=g.mean(2,keepdims=True); g=lum+(g-lum)*.62; g=g*np.array([.80,.92,.86])
    Y=np.arange(H)[:,None,None]; a=np.clip((Y-h)/22,0,1); fog=np.clip(1-(Y-h)/200,0,1)**1.4*.75; sh=cv2.warpPerspective(g,cv2.getPerspectiveTransform(np.float32([[0,725],[W,725],[W,H],[0,H]]),np.float32([[0,h],[W,h],[W,H],[0,H]])),(W,H),borderMode=cv2.BORDER_REPLICATE); sh=sh*(1-fog)+np.array([.90,.87,.80])*fog; c=c*(1-a)+sh*a; cv2.imwrite(name,(np.clip(c,0,1)[...,::-1]*255).astype(np.uint8))
field(scene(23,((.42,.61,.78),(.95,.89,.81)),Q,(420,420),'h_t.png','bg2.png'),700,'bg2.png')
Q2=[(.53,.19,(.64,.73,.78)),(.58,.17,(.52,.64,.68)),(.625,.14,(.40,.54,.54)),(.675,.10,(.29,.43,.38))]
field(scene(41,((.36,.54,.70),(.93,.86,.77)),Q2,(1500,430),'h_t.png','bg1.png'),716,'bg1.png')
