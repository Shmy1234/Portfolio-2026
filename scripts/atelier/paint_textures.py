"""Original, deterministic pigment textures. No downloaded artwork or fonts are bundled.
Run with ordinary Python before build_models.py; requires Pillow and numpy.
"""
from __future__ import annotations
import argparse
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

PALETTE = {
    'paper': '#f4ead5', 'wood': '#a16942', 'navy': '#203e54',
    'clay': '#b55b3d', 'ochre': '#d6a442', 'teal': '#54877e',
    'sage': '#7c8b64', 'stone': '#c9b89a', 'ceramic': '#e5dfcc',
    'blue': '#759db4', 'violet': '#8c839e', 'rose': '#cf8b79',
}

def pigment(name: str, color: str, folder: Path, seed: int) -> None:
    rng = np.random.default_rng(seed)
    n = 256
    field = np.zeros((n, n), dtype=np.float32)
    for size, strength in [(5, .07), (17, .025), (53, .012)]:
        a = Image.fromarray(rng.integers(0, 256, (size, size), dtype=np.uint8))
        field += (np.asarray(a.resize((n,n), Image.Resampling.BICUBIC),dtype=float)/255-.5)*strength
    y, x = np.mgrid[:n,:n]/n
    ridge = np.sin(x*133 + np.sin(y*13)*1.6)*.008 + np.sin((x+y*.24)*45)*.011
    field += ridge + rng.normal(0, .004, (n,n))
    base = np.array([int(color[i:i+2],16)/255 for i in (1,3,5)])
    rgb = np.clip(base[None,None,:] + field[:,:,None],0,1)
    Image.fromarray((rgb*255).astype(np.uint8)).save(folder/f'{name}.png', optimize=True)
    # A tangent-space normal texture, rather than a Blender-only procedural bump node.
    dx = np.gradient(field,axis=1)*7
    dy = np.gradient(field,axis=0)*7
    normal = np.stack((-dx,-dy,np.ones_like(dx)),axis=2)
    normal /= np.linalg.norm(normal,axis=2,keepdims=True)
    Image.fromarray(((normal*.5+.5)*255).astype(np.uint8)).resize((128,128),Image.Resampling.LANCZOS).save(folder/f'{name}-normal.png',optimize=True)

def font(size: int, serif: bool=False):
    choices = (["/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf"] if serif else ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"])
    for path in choices:
        if Path(path).exists(): return ImageFont.truetype(path,size)
    return ImageFont.load_default(size=size)

def painted_skyline(folder: Path) -> None:
    w,h=720,540
    rng=np.random.default_rng(93)
    im=Image.new('RGB',(w,h),'#e8d8ba'); d=ImageDraw.Draw(im)
    for yy in range(h):
        t=yy/h
        d.line((0,yy,w,yy),fill=(int(232-21*t),int(218-22*t),int(196-19*t)))
    d.ellipse((470,75,545,150),fill='#e8bb6c')
    for layer in range(3):
        c=['#b5bcba','#819896','#617e81'][layer]
        for x in range(-15,w,35):
            ht=int(rng.integers(35,125))+layer*12
            d.rectangle((x,345-ht+layer*10,x+int(rng.integers(20,42)),385),fill=c)
    # A modest stylized Toronto observation tower. Concept illustration, not a photo.
    d.polygon([(333,120),(336,68),(339,120),(346,340),(326,340)],fill='#59747d')
    d.ellipse((318,145,354,157),fill='#536973'); d.rectangle((332,110,341,160),fill='#607c85')
    for y in range(370,520,9):
        for x in range(0,w,50):
            d.line((x,y,x+int(rng.integers(15,80)),y+int(rng.integers(-3,4))),fill=rng.choice(['#b9c2b8','#9cafaa','#d5c9ac']),width=4)
    im=im.filter(ImageFilter.GaussianBlur(.65))
    a=np.asarray(im).astype(float)+rng.normal(0,1.4,(h,w,1))
    Image.fromarray(np.uint8(np.clip(a,0,255))).save(folder/'skyline.png',optimize=True)

def make(root: Path) -> None:
    folder=root/'assets/source/atelier/textures'; folder.mkdir(parents=True,exist_ok=True)
    for i,(name,color) in enumerate(PALETTE.items()): pigment(name,color,folder,100+i)
    painted_skyline(folder)
    screen=Image.open(folder/'paper.png').resize((720,480))
    d=ImageDraw.Draw(screen)
    d.text((53,42),'A GOOD IDEA',font=font(25),fill='#aa583b')
    d.text((48,90),'is only the',font=font(58,True),fill='#203e54')
    d.text((48,161),'beginning.',font=font(65,True),fill='#203e54')
    d.line((54,272,403,272),fill='#b55b3d',width=8)
    for i,(s,c) in enumerate([('Sketch.','#54877e'),('Build.','#b55b3d'),('Refine.','#203e54')]):
        d.text((55+i*192,344),s,font=font(30,True),fill=c)
    d.rectangle((570,47,652,129),outline='#203e54',width=4)
    d.line((582,108,604,75,623,105,641,63),fill='#b55b3d',width=5)
    screen.save(folder/'screen.png',optimize=True)
    report=Image.open(folder/'paper.png').resize((512,640)); d=ImageDraw.Draw(report)
    d.text((48,46),'10–K',font=font(73,True),fill='#203e54')
    d.line((48,144,455,144),fill='#b55b3d',width=5)
    d.text((49,172),'ANNUAL REPORT',font=font(20),fill='#203e54')
    for i in range(10):
        y=235+i*24
        d.rectangle((50,y,420-(i%3)*45,y+5),fill='#8b9690')
    for col in range(5):
        d.rectangle((62+col*78,540-col*16,95+col*78,590),fill=['#54877e','#c8b48a','#b55b3d','#203e54','#8c839e'][col])
    report.save(folder/'report.png',optimize=True)
    resume=Image.open(folder/'paper.png').resize((512,640)); d=ImageDraw.Draw(resume)
    d.ellipse((49,48,129,128),fill='#c0b49a'); d.text((154,63),'THE NEXT',font=font(26,True),fill='#203e54');d.text((154,96),'CHAPTER',font=font(26,True),fill='#203e54')
    for i in range(13):
        y=180+i*29
        d.rectangle((50,y,422-(i%4)*34,y+7),fill='#b55b3d' if i%4==0 else '#8b9690')
    resume.save(folder/'resume-art.png',optimize=True)
    notebook=Image.open(folder/'paper.png').resize((640,480)); d=ImageDraw.Draw(notebook)
    for y in range(24,480,28): d.line((24,y,620,y),fill='#dbd0b9',width=1)
    d.line((48,18,48,462),fill='#c8a590',width=2)
    points=[(85,344),(166,209),(194,260),(291,103),(385,280),(446,189),(557,345)]
    d.line(points,fill='#64808b',width=4);d.line([(166,209),(174,257),(194,260),(221,223),(291,103),(299,200),(385,280)],fill='#9aa8a4',width=2)
    d.text((346,369),'Make room for ideas.',font=font(19,True),fill='#536d78')
    notebook.save(folder/'notebook.png',optimize=True)

if __name__=='__main__':
    parser=argparse.ArgumentParser(); parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]); args=parser.parse_args(); make(args.root)
