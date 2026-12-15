import sys
from reportlab.pdfgen import canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.utils import ImageReader

FD = '/tmp/tpl/templates-v3.1/fonts/'
pdfmetrics.registerFont(TTFont('Head', FD+'OpenSans-SemiCondensedExtraBold.ttf'))
pdfmetrics.registerFont(TTFont('Bold', FD+'OpenSans-Bold.ttf'))
pdfmetrics.registerFont(TTFont('Body', FD+'OpenSans-Regular.ttf'))
pdfmetrics.registerFont(TTFont('Grad', FD+'Graduate-Regular.ttf'))

CREAM='#F5F1E8'; BG='#1F282F'; TAN='#F4D8B3'; NAVY='#36475F'; COPPER='#C86A2C'; SLATE='#4D596F'; CHAR='#1F282F'
PATCH='/tmp/work/bison-patch-cutout.png'
STONEY='/mnt/user-data/uploads/ac982629-stoneys-logo-transparent.png'
W, H = 72.0, 36.0  # inches
I = 72.0           # pt per inch
CAP = 0.714        # Open Sans cap height / em

class B:
    def __init__(s, path, bleed=0.0, guides=False):
        s.b = bleed; s.guides = guides
        s.c = canvas.Canvas(path, pagesize=((W+2*bleed)*I, (H+2*bleed)*I))
        s.c.setTitle('Bison Baseball Club dugout banner 72x36 in, slate')
        s.c.setFillColor(BG); s.c.rect(0,0,(W+2*bleed)*I,(H+2*bleed)*I,stroke=0,fill=1)
    def X(s,x): return (x+s.b)*I
    def Y(s,y): return (H-y+s.b)*I   # y from top, inches
    def width(s, text, font, size_in, track):
        n=len(text); sz=size_in*I
        return (pdfmetrics.stringWidth(text,font,sz) + track*sz*(n-1))/I
    def text(s, text, font, size_in, color, x, y_base, align='left', track=0.0):
        """size_in = font size (em) in inches; y_base = baseline from top"""
        c=s.c; sz=size_in*I; w=s.width(text,font,size_in,track)
        if align=='center': x -= w/2
        elif align=='right': x -= w
        c.setFillColor(color); c.setFont(font, sz)
        c.drawString(s.X(x), s.Y(y_base), text, charSpace=track*sz)
        return w
    def fit_size(s, text, font, width_in, track):
        return width_in / s.width(text, font, 1.0, track)
    def rect(s, x,y,w,h, fill=None, stroke=None, lw=0, dash=None):
        c=s.c
        if fill: c.setFillColor(fill)
        if stroke: c.setStrokeColor(stroke); c.setLineWidth(lw*I)
        c.setDash([d*I for d in dash]) if dash else c.setDash([])
        c.rect(s.X(x), s.Y(y+h), w*I, h*I, stroke=1 if stroke else 0, fill=1 if fill else 0)
        c.setDash([])
    def line(s, x1,y1,x2,y2,color,lw):
        c=s.c; c.setStrokeColor(color); c.setLineWidth(lw*I); c.setLineCap(0)
        c.line(s.X(x1),s.Y(y1),s.X(x2),s.Y(y2))
    def image_fit(s, path, x,y,w,h, align='center'):
        ir=ImageReader(path); iw,ih=ir.getSize(); r=iw/ih
        if w/h > r: dw,dh = h*r, h
        else: dw,dh = w, w/r
        dx = x+(w-dw)/2 if align=='center' else (x if align=='left' else x+w-dw)
        dy = y+(h-dh)/2
        s.c.drawImage(ir, s.X(dx), s.Y(dy+dh), dw*I, dh*I, mask='auto')
        return dx,dy,dw,dh
    def label_rule(s, text, cx, y_mid, x0, x1, size=0.85, color=CREAM, rule=COPPER, gap=0.9, track=0.16):
        """centered label with copper rules running out to x0/x1"""
        w = s.width(text,'Head',size,track)
        s.text(text,'Head',size,color,cx,y_mid+size*CAP/2,align='center',track=track)
        s.line(x0,y_mid,cx-w/2-gap,y_mid,rule,0.09)
        s.line(cx+w/2+gap,y_mid,x1,y_mid,rule,0.09)
    def placeholder(s, x,y,w,h, title, sub, big=True):
        lw = 0.10 if big else 0.08
        s.rect(x,y,w,h, fill=CREAM)
        ins = 0.45 if big else 0.32
        s.rect(x+ins,y+ins,w-2*ins,h-2*ins, stroke=SLATE, lw=lw, dash=[0.55,0.35] if big else [0.4,0.28])
        cx=x+w/2; cy=y+h/2
        t1 = 0.95 if big else 0.62
        t2 = 0.45 if big else 0.34
        gap = 0.35 if big else 0.22
        tot = t1*CAP + gap + t2*CAP
        s.text(title,'Head',t1,SLATE,cx,cy-tot/2+t1*CAP,align='center',track=0.08)
        s.text(sub,'Bold',t2,SLATE,cx,cy+tot/2,align='center',track=0.12)
    def guides_overlay(s, safe=2.0):
        c=s.c
        # trim line, safe zone, grommets (corners + every 24in on long edges, mid short edges)
        s.rect(0,0,W,H, stroke='#D93A3A', lw=0.05)
        s.rect(safe,safe,W-2*safe,H-2*safe, stroke='#2A7BD9', lw=0.05, dash=[0.4,0.3])
        pts=[(x,y) for x in (1,24,48,71) for y in (1,35)] + [(1,18),(71,18)]
        for (gx,gy) in pts:
            c.setStrokeColor('#D93A3A'); c.setLineWidth(0.06*I); c.setFillColor('#FFFFFF')
            c.circle(s.X(gx), s.Y(gy), 0.5*I, stroke=1, fill=0)
        s.text('SAFE ZONE: 2 IN FROM TRIM. GROMMETS 1 IN IN FROM EDGE, CORNERS + EVERY 24 IN (10 TOTAL)','Bold',0.4,'#2A7BD9',W/2,1.35,align='center',track=0.05)
    def save(s):
        if s.guides: s.guides_overlay()
        s.c.showPage(); s.c.save()

def layout_A(b):
    M=2.5  # outer margin
    # --- header: patch + club name
    ph = 10.0; py = 2.6
    dx,dy,dw,dh = b.image_fit(PATCH, M, py, 20, ph, align='left')
    tx0 = dx+dw+2.2; tx1 = W-M
    title='BISON BASEBALL CLUB'; tr=0.045
    sz = b.fit_size(title,'Head',tx1-tx0,tr)
    cap = sz*CAP
    kick='DENVER NABA  ·  2027 SEASON'; ks=0.9
    # vertical stack: kicker / gap / title / gap / rule
    stack = ks*CAP + 1.0 + cap + 1.2 + 0.14
    top = py + (ph-stack)/2
    b.text(kick,'Head',ks,COPPER,tx0,top+ks*CAP,track=0.2)
    yb = top+ks*CAP+1.0+cap
    b.text(title,'Head',sz,CREAM,tx0,yb,track=tr)
    b.line(tx0, yb+1.2, tx0+9, yb+1.2, COPPER, 0.16)
    b.text('DENVERBISONBASEBALL.COM','Head',0.62,TAN,tx1,yb+1.2+0.62*CAP/2,align='right',track=0.22)
    # --- sponsors
    y_lab = 14.3
    b.label_rule('THANK YOU TO OUR SPONSORS', W/2, y_lab, M, W-M)
    sy=15.6; sh=9.6; g=2.0; sw=(W-2*M-3*g)/4
    for i in range(4):
        x=M+i*(sw+g)
        if i==0:
            b.rect(x,sy,sw,sh, fill=CREAM)
            b.image_fit(STONEY, x+0.7, sy+0.7, sw-1.4, sh-1.4)
        else:
            b.placeholder(x,sy,sw,sh,'SPONSOR LOGO',f'PLACEHOLDER  ·  SPOT {i+1}')
    # --- supporters
    y_lab2 = 27.0
    b.label_rule('SUPPORTERS', W/2, y_lab2, M, W-M, size=0.75)
    uy=28.2; uh=5.3; ug=1.5; uw=(W-2*M-4*ug)/5
    for i in range(5):
        b.placeholder(M+i*(uw+ug),uy,uw,uh,'SUPPORTER',f'NAME OR LOGO  ·  {i+1}',big=False)

def layout_B(b):
    M=2.5
    # left column: patch over stacked wordmark
    lx0, lx1 = M, 24.0
    cw = lx1-lx0
    dx,dy,dw,dh = b.image_fit(PATCH, lx0, 3.0, cw, 13.5)
    w1='BISON'; tr1=0.06
    s1=b.fit_size(w1,'Head',cw,tr1)
    y1 = 3.0+13.5+1.6+s1*CAP
    b.text(w1,'Head',s1,CREAM,lx0+cw/2,y1,align='center',track=tr1)
    w2='BASEBALL CLUB'; tr2=0.16
    s2=b.fit_size(w2,'Head',cw,tr2)
    y2=y1+1.1+s2*CAP
    b.text(w2,'Head',s2,COPPER,lx0+cw/2,y2,align='center',track=tr2)
    b.line(lx0+cw/2-3, y2+1.3, lx0+cw/2+3, y2+1.3, COPPER, 0.16)
    b.text('DENVER NABA  ·  2027 SEASON','Head',0.62,TAN,lx0+cw/2,y2+2.6+0.62*CAP,align='center',track=0.2)
    # divider
    vx=26.25
    b.line(vx, M+0.5, vx, H-M-0.5, COPPER, 0.12)
    # right: 2x2 sponsors
    rx0, rx1 = 28.5, W-M
    rw = rx1-rx0
    b.label_rule('THANK YOU TO OUR SPONSORS', rx0+rw/2, M+0.35, rx0, rx1)
    g=1.6; sw=(rw-g)/2; sh=9.2; sy0=M+1.7
    k=0
    for r in range(2):
        for cc in range(2):
            x=rx0+cc*(sw+g); y=sy0+r*(sh+g)
            if k==0:
                b.rect(x,y,sw,sh, fill=CREAM); b.image_fit(STONEY, x+0.8, y+0.8, sw-1.6, sh-1.6)
            else: b.placeholder(x,y,sw,sh,'SPONSOR LOGO',f'PLACEHOLDER  ·  SPOT {k+1}')
            k+=1
    yl = sy0+2*sh+g+1.35
    b.label_rule('SUPPORTERS', rx0+rw/2, yl, rx0, rx1, size=0.75)
    ug=1.0; uw=(rw-4*ug)/5; uy=yl+1.15; uh=H-M-uy
    for i in range(5):
        b.placeholder(rx0+i*(uw+ug),uy,uw,uh,'SUPPORTER',f'NAME / LOGO · {i+1}',big=False)

if __name__=='__main__':
    which, out = sys.argv[1], sys.argv[2]
    bleed=float(sys.argv[3]) if len(sys.argv)>3 else 0.0
    guides = len(sys.argv)>4 and sys.argv[4]=='guides'
    b=B(out,bleed,guides)
    {'A':layout_A,'B':layout_B}[which](b)
    b.save()
