import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
const catalog=JSON.parse(readFileSync('src/lib/atelier/catalog.generated.json','utf8'));
assert.equal(catalog.requirementsRevision,2);
const expected=['atelier-desk','accessigo','sec-document-copilot','skillsnap','pathfinder','trial-of-knight','dungeon-runner','acrylic-easel','sketchbook'];
assert.deepEqual(Object.keys(catalog.exhibits).sort(),expected.sort());
for(const [id,asset] of Object.entries(catalog.exhibits)) {
 for(const kind of ['model','poster']) {
  const item=asset[kind], file=readFileSync('public'+item.src);
  assert.equal(item.status,'ready');assert.equal(file.length,item.bytes);
  assert.equal(createHash('sha256').update(file).digest('hex'),item.sha256);
  assert.ok(item.src.includes(item.sha256.slice(0,12)),'Every immutable asset must be content-addressed');
  if(kind==='poster'){assert.ok(item.width>0&&item.height>0);assert.ok(file.length<200_000);assert.ok(item.alt.length>20);}
  else {
   assert.equal(file.toString('utf8',0,4),'glTF');assert.equal(file.readUInt32LE(4),2);assert.equal(file.readUInt32LE(8),file.length);
   const length=file.readUInt32LE(12),glb=JSON.parse(file.toString('utf8',20,20+length));
   assert.ok(glb.nodes.some(n=>n.name==='AtelierRoot'));assert.ok(glb.images?.length,'Painted image textures must survive export');
   assert.ok(file.length<=2_100_000);assert.ok(item.triangles<60_000);assert.ok(item.primitives<=65);
   if(id==='atelier-desk') {
    for(const name of ['LaptopLidPivot','NotebookCoverPivot','PaintPalette','BrushSweepPivot','LampFixture']) assert.ok(glb.nodes.some(n=>n.name===name),name);
    assert.ok(glb.animations.length>=2,'Actual Blender animation clips must be delivered');
   }
  }
 }
 const source=readFileSync(asset.source);assert.ok(source.length>100_000,'Actual packed editable Blender source is required');
}
for(const mode of ['SWE','AI']) assert.ok(readFileSync(`public/resume/Sahil-Regonda-${mode}.pdf`).toString('utf8',0,5)==='%PDF-');
console.log('PASS: 9 actual GLBs, 9 packed Blender sources, 9 fingerprinted posters, 2 résumés; hashes, dimensions, budgets, named nodes and clips verified.');
