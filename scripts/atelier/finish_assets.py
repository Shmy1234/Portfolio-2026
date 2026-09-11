"""Finish actual Blender renders as pigment-on-paper posters and fingerprint assets."""
from __future__ import annotations
import argparse, hashlib, json
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter, ImageEnhance, ImageOps

ALT = {
 'atelier-desk': 'An original miniature artist’s studio: laptop, hinged notebook, paint palette, lamp and Toronto skyline.',
 'accessigo': 'Watercolor concept illustration of a campus entrance; not an evaluated or certified building.',
 'sec-document-copilot': 'Watercolor research desk with filing pages, a magnifier and a citation thread.',
 'skillsnap': 'Watercolor résumé sheets and an illustrated feedback stamp.',
 'pathfinder': 'Watercolor paper grid with a route winding around small obstacles.',
 'trial-of-knight': 'Watercolor knight beside a storybook portal and floating platforms.',
 'dungeon-runner': 'Watercolor dungeon arch with a small knight, friendly slime and torchlight.',
 'acrylic-easel': 'A three-dimensional artist’s easel with thick, sculpted acrylic paint strokes.',
 'sketchbook': 'An open spiral sketchbook with a mountain drawing on cotton paper.'
}

def digest(path):
 return hashlib.sha256(path.read_bytes()).hexdigest()

def main(root):
 source=root/'assets/source/atelier'; web=root/'public/atelier'; web.mkdir(parents=True,exist_ok=True)
 exports=json.loads((source/'exports.json').read_text()); catalog={}
 for index,(slug,item) in enumerate(exports.items()):
  im=Image.open(root/item['render']).convert('RGBA')
  hero=slug=='atelier-desk'
  w,h=(1440,1100) if hero else (1000,625)
  im=im.resize((w,h),Image.Resampling.LANCZOS)
  if not hero:
   # Original diorama becomes an illustration: pooled pigment, soft paper and fine graphite contour.
   rng=np.random.default_rng(index+260911)
   noise=rng.normal(0,1.2,(h,w,1)); base=np.zeros((h,w,3))+np.array([243,235,217])
   paper=Image.fromarray(np.uint8(np.clip(base+noise,0,255)),'RGB').convert('RGBA')
   wash=Image.new('RGBA',(w,h)); a=np.asarray(im.getchannel('A').filter(ImageFilter.GaussianBlur(28)),dtype=np.float32)
   wash.putalpha(Image.fromarray(np.uint8(a*.21)))
   wash.paste((144,164,145,0),(0,0,w,h)); wash.putalpha(Image.fromarray(np.uint8(a*.20)))
   paper=Image.alpha_composite(paper,wash)
   rgb=ImageEnhance.Color(im.convert('RGB')).enhance(.72)
   rgb=ImageEnhance.Contrast(rgb).enhance(.88)
   rgb=Image.blend(rgb,rgb.filter(ImageFilter.SMOOTH_MORE),.30)
   rgb.putalpha(im.getchannel('A')); im=Image.alpha_composite(paper,rgb)
   ar=np.asarray(im.convert('RGB'),dtype=np.float32)
   # Texture stays in the artwork; never behind small body text.
   im=Image.fromarray(np.uint8(np.clip(ar+noise*.8,0,255)),'RGB')
  temp=web/f'{slug}.webp'; im.save(temp,'WEBP',quality=88 if hero else 86,method=6)
  sha=digest(temp); final=web/f'{slug}.{sha[:12]}.webp';temp.replace(final)
  poster={'src':'/atelier/'+final.name,'width':w,'height':h,'bytes':final.stat().st_size,'sha256':sha,'alt':ALT[slug],'status':'ready'}
  catalog[slug]={'poster':poster,'model':{**item['model'],'status':'ready'},'source':item['source'],'authoringVersion':item['authoringVersion']}
 # A tiny original grain tile is reused as a static painted-paper material, never an animated filter.
 grain=Image.open(source/'textures/paper.png').convert('RGB').resize((256,256));temp=web/'paper-grain.webp';grain.save(temp,'WEBP',quality=70)
 sha=digest(temp);dest=web/f'paper-grain.{sha[:12]}.webp';temp.replace(dest)
 result={'schemaVersion':2,'requirementsRevision':2,'creator':'Original atelier asset production for Sahil Regonda',
  'license':'Original project assets; see assets/source/atelier/PROVENANCE.md',
  'renderer':'Blender 4.5.3 LTS, Cycles CPU; original procedural image textures',
  'exhibits':catalog,'paper':{'src':'/atelier/'+dest.name,'bytes':dest.stat().st_size,'sha256':sha}}
 (root/'src/lib/atelier/catalog.generated.json').write_text(json.dumps(result,indent=2)+'\n')
 manifest=root/'public/art/atelier/manifest.json';manifest.parent.mkdir(parents=True,exist_ok=True);manifest.write_text(json.dumps(result,indent=2)+'\n')
 # Remove only obsolete, generated fingerprint files in this dedicated asset directory.
 keep={Path(a[t]['src']).name for a in catalog.values() for t in ['model','poster']}|{dest.name}
 for old in web.iterdir():
  if old.is_file() and old.suffix in {'.glb','.webp'} and old.name not in keep: old.unlink()
 print(json.dumps({k:{'glb':v['model']['bytes'],'poster':v['poster']['bytes'],'triangles':v['model']['triangles'],'primitives':v['model']['primitives']} for k,v in catalog.items()},indent=2))

if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--root',type=Path,default=Path(__file__).resolve().parents[2]);a=p.parse_args();main(a.root.resolve())
