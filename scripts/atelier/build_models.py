"""Author and export original, textured Blender exhibits for the interactive atelier.

blender --background --factory-startup --python scripts/atelier/build_models.py -- --root . --overwrite

Every web model is an actual GLB. Every exhibit has an editable, packed .blend.
The material network deliberately uses image textures + Principled/Normal Map,
not compositor/Freestyle effects which disappear during glTF export.
"""
from __future__ import annotations
import argparse
import hashlib
import json
import math
import random
import struct
import sys
from pathlib import Path
import bpy
from mathutils import Vector

P = None
ROOT = None
M = {}
TEX = None
SCENE_ROOT = None
rng = random.Random(260911)

def group(name, parent=None, at=(0,0,0), target=None):
    obj=bpy.data.objects.new(name,None); bpy.context.collection.objects.link(obj)
    obj.parent=parent or SCENE_ROOT; obj.location=at
    if target: obj['interaction']=target
    return obj

def finish(obj,name,mat,parent=None):
    obj.name=name
    if mat: obj.data.materials.append(M[mat] if isinstance(mat,str) else mat)
    obj.parent=parent or P or SCENE_ROOT
    return obj

def box(name,at,size,mat='paper',parent=None,bevel=.022,rot=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=at); obj=bpy.context.object
    obj.dimensions=size; obj.rotation_euler.z=rot
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel:
        mod=obj.modifiers.new('Hand softened edge','BEVEL'); mod.width=bevel; mod.segments=2
        mod=obj.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
    return finish(obj,name,mat,parent)

def ball(name,at,size,mat='paper',parent=None,detail=2):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=detail,radius=1,location=at)
    obj=bpy.context.object; obj.scale=size
    for polygon in obj.data.polygons: polygon.use_smooth=True
    return finish(obj,name,mat,parent)

def rod(name,a,b,r=.025,mat='wood',parent=None,vertices=12,r2=None):
    a,b=Vector(a),Vector(b)
    bpy.ops.mesh.primitive_cone_add(vertices=vertices,radius1=r,radius2=r if r2 is None else r2,depth=(b-a).length,location=(a+b)/2)
    obj=bpy.context.object; obj.rotation_euler=(b-a).to_track_quat('Z','Y').to_euler()
    for face in obj.data.polygons: face.use_smooth=True
    return finish(obj,name,mat,parent)

def line(name,points,r=.01,mat='ink',parent=None,closed=False):
    data=bpy.data.curves.new(name,'CURVE');data.dimensions='3D';data.resolution_u=2
    data.bevel_depth=r;data.bevel_resolution=2
    spline=data.splines.new('POLY');spline.points.add(len(points)-1)
    for point,co in zip(spline.points,points): point.co=(*co,1)
    spline.use_cyclic_u=closed
    obj=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(obj)
    return finish(obj,name,mat,parent)

def loop(name,center,rx,ry,r=.009,mat='ink',plane='xy',parent=None):
    x,y,z=center;points=[]
    for i in range(48):
        a=i*math.tau/48
        if plane=='xy': points.append((x+rx*math.cos(a),y+ry*math.sin(a),z))
        elif plane=='xz': points.append((x+rx*math.cos(a),y,z+ry*math.sin(a)))
        else: points.append((x,y+rx*math.cos(a),z+ry*math.sin(a)))
    return line(name,points,r,mat,parent,True)

def surface(name,at,size,mat,vertical=False,parent=None,angle=0):
    bpy.ops.mesh.primitive_plane_add(size=1,location=at); obj=bpy.context.object
    obj.scale=(size[0],size[1],1)
    if vertical: obj.rotation_euler.x=math.pi/2
    obj.rotation_euler.z=angle
    return finish(obj,name,mat,parent)

def text(name,value,at,size=.10,mat='ink',parent=None,vertical=True):
    data=bpy.data.curves.new(name,'FONT');data.body=value;data.align_x='CENTER';data.size=size;data.extrude=.0008;data.resolution_u=2
    obj=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(obj);obj.location=at
    if vertical:obj.rotation_euler.x=math.pi/2
    return finish(obj,name,mat,parent)

def material(name,color=None,image=None,roughness=.85,normal=True,emission=0):
    mat=bpy.data.materials.new(name);mat.use_nodes=True
    bs=mat.node_tree.nodes.get('Principled BSDF');bs.inputs['Roughness'].default_value=roughness
    bs.inputs['Specular IOR Level'].default_value=.24
    if color:
        if isinstance(color,str):
            rgb=[int(color[i:i+2],16)/255 for i in (1,3,5)]
            rgb=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in rgb]
        else:rgb=color
        bs.inputs['Base Color'].default_value=(*rgb,1);mat.diffuse_color=(*rgb,1)
    if image:
        node=mat.node_tree.nodes.new('ShaderNodeTexImage');node.image=bpy.data.images.load(str(TEX/f'{image}.png'),check_existing=True)
        mat.node_tree.links.new(node.outputs['Color'],bs.inputs['Base Color'])
        if emission:
            mat.node_tree.links.new(node.outputs['Color'],bs.inputs['Emission Color']);bs.inputs['Emission Strength'].default_value=emission
        if normal and (TEX/f'{image}-normal.png').exists():
            n=mat.node_tree.nodes.new('ShaderNodeTexImage');n.image=bpy.data.images.load(str(TEX/f'{image}-normal.png'),check_existing=True);n.image.colorspace_settings.name='Non-Color'
            nm=mat.node_tree.nodes.new('ShaderNodeNormalMap');nm.inputs['Strength'].default_value=.42
            mat.node_tree.links.new(n.outputs['Color'],nm.inputs['Color']);mat.node_tree.links.new(nm.outputs['Normal'],bs.inputs['Normal'])
    if name=='glow':
        bs.inputs['Emission Color'].default_value=(1,.55,.18,1);bs.inputs['Emission Strength'].default_value=.9
    M[name]=mat
    return mat

def reset():
    global M,SCENE_ROOT,P
    bpy.ops.wm.read_factory_settings(use_empty=True);M={};P=None;SCENE_ROOT=None
    bpy.context.preferences.filepaths.save_version=0
    for name in ['paper','wood','navy','clay','ochre','teal','sage','stone','ceramic','blue','violet','rose']:
        material(name,image=name)
    material('ink','#172f3e',normal=False);material('gold','#c6a15b',roughness=.55,normal=False)
    material('glow','#f9d08b',roughness=.6,normal=False);material('white','#fff5df',normal=False)
    for name in ['screen','skyline','report','resume-art','notebook']:
        material(name,image=name,normal=False,emission=.15 if name=='screen' else 0)
    SCENE_ROOT=group('AtelierRoot');SCENE_ROOT.parent=None
    bpy.context.scene.world=bpy.data.worlds.new('Studio daylight');bpy.context.scene.world.use_nodes=True
    bpy.context.scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.60,.68,.73,1)
    bpy.context.scene.world.node_tree.nodes['Background'].inputs[1].default_value=.38


def book(name,x,y,z,w,d,h,color,angle=0,parent=None,title=None):
    g=group(name,parent,at=(x,y,z));g.rotation_euler.z=angle
    box('Book bottom',(0,0,.014),(w,d,.028),color,g,bevel=.014)
    box('Cotton pages',(.014,0,h/2),(w-.055,d-.05,h-.05),'paper',g,bevel=.015)
    box('Book cover',(0,0,h-.014),(w,d,.028),color,g,bevel=.014)
    box('Book spine',(-w/2+.02,0,h/2),(.04,d,h),color,g,.016)
    for yy in [-d/2+.025,d/2-.025]:
        for zz in [h*.28,h*.43,h*.62,h*.76]:
            line('Page edges',[(-w/2+.07,yy,zz),(w/2-.023,yy,zz+.001)],.0018,'stone',g)
    if title:text('Spine title',title,(0,-d/2-.004,h*.33),min(h*.36,.095),'white',g)
    return g


def plant(x,y,z,s=1,parent=None):
    g=group('PaintedPlant',parent,at=(x,y,z));g.scale=(s,s,s)
    rod('Clay pot',(0,0,0),(0,0,.43),.20,'ceramic',g,28,r2=.29)
    loop('Pot rim',(0,0,.43),.285,.285,.015,'stone',parent=g)
    rod('Soil',(0,0,.418),(0,0,.434),.255,'wood',g,24)
    for i in range(9):
        angle=i*2.4;end=(math.cos(angle)*(.35+i*.013),math.sin(angle)*(.35+i*.013),.65+(i%3)*.23)
        line('Stem',[(0,0,.42),(end[0]*.55,end[1]*.55,end[2]*.92),end],.012,'sage',g)
        leaf=ball('Pigment leaf',end,(.11,.26,.042),'teal' if i%3 else 'sage',g)
        leaf.rotation_euler=(.30,-.4,angle-.7)
    return g


def desktop():
    global P
    P=group('Desktop',target='studio')
    box('Oak desktop',(0,0,.06),(4.15,2.28,.13),'wood',bevel=.075)
    for i in range(19):
        yy=-1.06+i*.115
        line('Wood grain',[(-2,yy,.13),(-.8,yy+.013,.134),(.4,yy-.013,.134),(2,yy+.006,.13)],.0025,'stone' if i%3 else 'clay')
    for x in [-1.5,1.5]:box('Short desk foot',(x,.35,-.03),(.40,.68,.11),'navy')
    P=group('BookStack',target='books')
    book('SystemsBook',.99,.45,.14,1.1,.73,.19,'navy',-.08,parent=P,title='SYSTEMS')
    book('ModelsBook',1.03,.43,.33,1.08,.73,.17,'clay',.045,parent=P,title='MODELS')
    book('IdeasBook',1.04,.43,.50,1.03,.71,.16,'teal',-.04,parent=P,title='IDEAS')
    P=group('Laptop',target='laptop',at=(-.20,0,.17))
    box('LaptopDeck',(0,0,.04),(1.76,1.04,.075),'navy',bevel=.045)
    box('Keyboard well',(0,.12,.079),(1.59,.57,.016),'ink',bevel=.02)
    for i in range(5):
        for j in range(12):box('Key',(-.705+j*.128,-.105+i*.108,.094),(.103,.083,.014),'ceramic',bevel=.010)
    box('Track pad',(0,-.365,.082),(.51,.24,.008),'stone',bevel=.02)
    line('Laptop rim',[(-.84,-.48,.083),(.84,-.48,.083),(.86,.46,.083)],.004,'gold')
    lid=group('LaptopLidPivot',P,at=(0,.49,.085),target='laptop')
    box('Laptop lid',(0,0,.56),(1.79,.072,1.15),'ink',lid,.052)
    box('Screen inset',(0,-.039,.57),(1.65,.009,1.0),'ceramic',lid,.022)
    surface('Painted laptop display',(0,-.046,.57),(1.57,.91),'screen',vertical=True,parent=lid)
    ball('Camera',(0,-.043,1.105),(.012,.008,.012),'gold',lid,1)
    lid.rotation_euler.x=.08;lid.keyframe_insert(data_path='rotation_euler',frame=1)
    lid.rotation_euler.x=-1.20;lid.keyframe_insert(data_path='rotation_euler',frame=45)
    lid.animation_data.action.name='LaptopLidStudy';lid.rotation_euler.x=.08
    P=group('PaintPalette',target='palette',at=(.73,-.76,.18))
    pal=ball('Palette',(0,0,0),(.61,.34,.035),'wood',detail=3)
    bpy.ops.mesh.primitive_cylinder_add(vertices=28,radius=.070,depth=.3,location=(.4,-.025,.18))
    # Boolean uses the palette's local translated position after parenting; bake first.
    cutter=bpy.context.object;cutter.location=(1.13,-.785,.18)
    bpy.context.view_layer.update()
    mod=pal.modifiers.new('Thumb aperture','BOOLEAN');mod.object=cutter;mod.operation='DIFFERENCE'
    bpy.context.view_layer.objects.active=pal;bpy.ops.object.modifier_apply(modifier=mod.name);bpy.data.objects.remove(cutter,do_unlink=True)
    for i,c in enumerate(['navy','teal','ochre','clay','white']):
        a=1.1+i*.66;x=.38*math.cos(a);y=.22*math.sin(a)
        ball('Acrylic daub',(x,y,.049),(.085,.065,.036),c)
        for j in range(3):line('Paint ridge',[(x-.055,y-.021+j*.021,.064),(x,y-.025+j*.021,.087),(x+.059,y-.015+j*.021,.061)],.003,c)
    P=group('BrushSweepPivot',at=(0,-.87,.24),target='palette')
    rod('Walnut brush',(-.75,0,0),(.08,.05,.02),.021,'wood')
    rod('Metal ferrule',(.08,.05,.02),(.22,.06,.021),.03,'gold')
    ball('Brush tip',(.30,.067,.022),(.105,.034,.025),'clay')
    P=group('WaterJar',target='palette',at=(1.29,.49,.68))
    rod('Ceramic cup',(0,0,0),(0,0,.38),.19,'ceramic',vertices=32,r2=.205)
    loop('Cup lip',(0,0,.385),.198,.198,.018,'stone')
    rod('Dark water',(0,0,.372),(0,0,.376),.177,'navy',vertices=32)
    loop('Cup handle',(.237,0,.20),.12,.145,.028,'ceramic',plane='xz')
    for i in range(3):
        rod('Standing brush',(-.08+i*.08,0,.06),(-.15+i*.16,.08,.78-i*.065),.013,'wood')
        rod('Brush head',(-.15+i*.16,.08,.78-i*.065),(-.175+i*.18,.09,.91-i*.065),.022,['clay','ochre','navy'][i])
    P=group('LampFixture',target='lamp',at=(1.65,.70,.14))
    rod('Lamp base',(0,0,0),(0,0,.10),.235,'navy',vertices=32,r2=.20)
    line('Lamp arm',[(0,0,.1),(0,0,1.1),(-.12,0,1.62),(-.48,-.02,1.80),(-.68,-.04,1.75)],.034,'gold')
    rod('Lamp shade',(-.68,-.04,1.49),(-.68,-.04,1.78),.30,'teal',vertices=32,r2=.12)
    rod('Lamp bulb',(-.68,-.04,1.49),(-.68,-.04,1.495),.26,'glow',vertices=32)
    P=group('SkylineFrame',at=(-1.00,.93,.16))
    box('Frame backing',(0,0,.80),(1.47,.075,1.26),'wood',bevel=.018)
    surface('Toronto study',(0,-.041,.80),(1.28,1.06),'skyline',vertical=True)
    for x in [-.72,.72]:box('Frame sides',(x,-.045,.8),(.095,.085,1.31),'stone',bevel=.012)
    for z in [.17,1.43]:box('Frame rails',(0,-.045,z),(1.48,.085,.09),'stone',bevel=.012)
    P=group('Notebook',at=(-1.30,-.64,.18),target='notebook');P.rotation_euler.z=-.20
    box('Notebook bottom',(0,0,0),(.88,.67,.04),'clay')
    box('Notebook pages',(.01,0,.05),(.84,.63,.068),'paper')
    surface('Sketch preview',(.01,0,.086),(.80,.59),'notebook')
    cover=group('NotebookCoverPivot',P,at=(-.41,0,.096),target='notebook')
    box('Notebook top',(.41,0,.009),(.86,.67,.025),'navy',cover)
    text('Cover monogram','SR',(.40,0,.024),.14,'gold',cover,False)
    cover.rotation_euler.y=-.28;cover.keyframe_insert(data_path='rotation_euler',frame=1)
    cover.rotation_euler.y=-2.55;cover.keyframe_insert(data_path='rotation_euler',frame=45)
    cover.animation_data.action.name='SketchbookOpen';cover.rotation_euler.y=-.28
    for i in range(7):loop('Spiral binding',(-.405,-.26+i*.085,.087),.038,.046,.006,'ink',plane='xz',parent=P)
    P=group('PlantGroup');plant(-1.73,.46,.16,.72,P)
    bpy.context.scene.frame_set(1)
    return (5,-7,4.9),(0,0,.79),5.2


def base_exhibit():
    global P
    P=group('ExhibitBase');box('Cotton paper island',(0,0,.035),(3.5,2.25,.09),'paper',bevel=.11)
    line('Ink perimeter',[(-1.69,-1.04,.086),(1.65,-1.04,.086),(1.68,1.04,.086)],.003,'stone')


def arch(cx,cy,z,width,height,thickness=.20,parent=None,mat='stone'):
    r=width/2
    for i in range(11):
        a1=math.pi*i/11;a2=math.pi*(i+1)/11
        x=cx+math.cos((a1+a2)/2)*(r+.075); zz=z+height-r+math.sin((a1+a2)/2)*(r+.075)
        obj=box('Arch stone',(x,cy,zz),(.23,thickness,.18),mat,parent,.015)
        obj.rotation_euler.y=-(a1+a2)/2+math.pi/2
    for side in [-1,1]:
        for row in range(4):box('Jamb',(cx+side*(r+.075),cy,z+.12+row*(height-r)/4),(.17,thickness,(height-r)/4-.018),mat,parent,.016)


def entrance():
    global P
    base_exhibit();P=group('LayerBuilding',target='building')
    box('Stone facade',(0,.48,.88),(2.76,.46,1.6),'stone',bevel=.065)
    box('Pediment',(0,.48,1.72),(2.96,.61,.13),'paper',bevel=.025)
    box('Roof line',(0,.50,1.82),(2.83,.61,.08),'navy',bevel=.025)
    box('Entry recess',(0,.227,.72),(.77,.015,1.20),'navy',bevel=.08)
    for x in [-.19,.19]:
        box('Glass door',(x,.205,.64),(.32,.024,1.04),'teal',bevel=.006)
        line('Door reflection',[(x-.12,.189,1.1),(x+.08,.189,.77)],.012,'blue')
        rod('Door handle',(x+(-.065 if x>0 else .065),.163,.59),(x+(-.065 if x>0 else .065),.163,.76),.012,'gold')
    arch(0,.18,.12,.83,1.37,.20,P,'paper')
    for x in [-.97,.97]:
        box('Window ink',(x,.219,.96),(.46,.02,.71),'navy',bevel=.02)
        box('Window paint',(x,.20,.96),(.38,.015,.62),'blue',bevel=.008)
        for dx in [-.2,0,.2]:rod('Window vertical',(x+dx,.182,.62),(x+dx,.182,1.30),.01,'paper')
        rod('Window crossbar',(x-.22,.182,.99),(x+.22,.182,.99),.01,'paper')
    P=group('LayerRoute',target='route')
    box('Landing',(0,-.04,.13),(1.36,.67,.16),'stone')
    # Low sloped approach is a conceptual setting, not a physical-access verdict.
    vertices=[(-.48,-1.04,.085),(.48,-1.04,.085),(.48,-.31,.20),(-.48,-.31,.20),(-.48,-1.04,.08),(.48,-1.04,.08),(.48,-.31,.08),(-.48,-.31,.08)]
    faces=[(0,1,2,3),(0,4,5,1),(1,5,6,2),(2,6,7,3),(3,7,4,0)]
    mesh=bpy.data.meshes.new('ApproachMesh');mesh.from_pydata(vertices,[],faces);mesh.update();obj=bpy.data.objects.new('Approach',mesh);bpy.context.collection.objects.link(obj);finish(obj,'Approach','paper')
    for x in [-.61,.61]:
        rod('Rail',(x,-.98,.37),(x,-.31,.48),.015,'teal')
        for y in [-.91,-.36]:rod('Rail support',(x,y,.09),(x,y,.40+(y+.91)*.13),.011,'teal')
    P=group('LayerGarden');plant(-1.44,-.29,.10,.60,P);plant(1.46,-.28,.10,.68,P)
    return (4.3,-6.8,4.1),(0,0,.70),4.2


def papers():
    global P
    base_exhibit()
    for i in range(3):
        P=group(f'LayerPaper{i}',at=(-.30+i*.045,.19+i*.035,.12+i*.12),target='papers');P.rotation_euler.z=[-.17,.12,-.05][i]
        box('Report stack',(0,0,.04),(1.35,1.52,.085),'paper',bevel=.022)
        surface('Annual filing',(0,0,.088),(1.25,1.43),'report')
    P=group('LayerEvidence',at=(.78,-.30,.17),target='evidence')
    loop('Magnifier rim',(0,0,.27),.35,.35,.035,'navy');loop('Magnifier gold',(0,0,.27),.314,.314,.006,'gold')
    rod('Magnifier handle',(.23,-.24,.27),(.64,-.65,.25),.055,'wood')
    for i,h in enumerate([.18,.28,.40,.56]):box('Evidence bar',(-.14+i*.14,-.1,.1+h/2),(.08,.12,h),['teal','blue','clay','ochre'][i])
    line('Citation thread',[(-.49,.39,.5),(-.68,.64,.71),(-.97,.55,.78),(-1.22,-.27,.34),(-.14,-.63,.15)],.012,'clay')
    P=group('ResearchTools',at=(-1.24,-.55,.14));rod('Pencil',(-.1,-.3,.02),(.20,.51,.035),.026,'ochre');rod('Pencil nib',(-.1,-.3,.02),(-.13,-.39,.02),.027,'ink',r2=0)
    return (4,-6.5,6.3),(0,0,.28),3.85


def skillsnap():
    global P
    base_exhibit()
    for i in range(3):
        P=group(f'LayerPaper{i}',at=(-.40+i*.075,.20+i*.045,.11+i*.08),target='papers');P.rotation_euler.z=[-.23,.16,-.035][i]
        box('Resume sheet',(0,0,.012),(1.26,1.57,.027),'paper',bevel=.02)
        surface('Illustrated resume',(0,0,.03),(1.22,1.52),'resume-art')
    P=group('LayerFeedback',at=(.91,-.05,.13),target='feedback')
    rod('Feedback medallion',(0,0,.01),(0,0,.075),.46,'teal',vertices=48)
    line('Check mark',[(-.23,-.015,.092),(-.08,-.18,.092),(.26,.18,.092)],.028,'paper')
    for i in range(3):
        box('Annotation',(.04,-.69+i*.07,.13),(.76-i*.10,.036,.013),'ochre')
    P=group('LayerPencil');rod('Editor pencil',(-1.45,-.62,.15),(-1.17,.73,.18),.043,'clay');rod('Graphite',(-1.45,-.62,.15),(-1.48,-.76,.15),.043,'ink',r2=0)
    return (4.1,-6,6.8),(0,0,.23),3.8


def pathfinder():
    global P
    base_exhibit();P=group('LayerGrid',target='grid')
    walls={(2,1),(2,2),(2,3),(2,4),(4,2),(5,2),(6,2),(6,3),(6,4),(4,4),(4,5)}
    for y in range(7):
        for x in range(9):
            wall=(x,y) in walls
            box('Maze wall' if wall else 'Paper tile',((x-4)*.33,(y-3)*.29,.12+(.15 if wall else 0)),(.30,.26,.34 if wall else .035),'navy' if wall else ('stone' if (x+y)%4==0 else 'paper'),bevel=.012)
    route=[(0,1),(1,1),(1,0),(2,0),(3,0),(3,1),(3,2),(3,3),(4,3),(5,3),(5,4),(5,5),(6,5),(7,5),(7,4),(7,3),(7,2),(7,1),(8,1)]
    P=group('LayerPath',target='route')
    pts=[((x-4)*.33,(y-3)*.29,.153) for x,y in route];line('Solved route',pts,.028,'clay')
    for pos,mat in [(pts[0],'teal'),(pts[-1],'ochre')]:
        x,y,z=pos;rod('Map pin',(x,y,z),(x,y,z+.34),.025,mat);ball('Pin head',(x,y,z+.37),(.09,.09,.09),mat)
    return (4.1,-6,7),(0,0,.22),3.9


def knight_character(x,y,z,scale=1,parent=None):
    g=group('Knight',parent,at=(x,y,z),target='character');g.scale=(scale,scale,scale)
    for dx in [-.12,.12]:
        rod('Boot',(dx,0,.07),(dx,0,.27),.095,'navy',g,r2=.065)
        ball('Shoe',(dx,-.055,.075),(.11,.16,.065),'wood',g)
    ball('Tunic',(0,0,.41),(.225,.13,.245),'teal',g)
    cape=ball('Cape',(0,.125,.36),(.245,.055,.25),'clay',g);cape.rotation_euler.x=-.2
    ball('Face',(0,-.013,.74),(.16,.145,.18),'ochre',g)
    ball('Helmet',(0,.025,.845),(.194,.168,.17),'ceramic',g)
    box('Helmet visor',(0,-.142,.83),(.32,.025,.057),'navy',g,.018)
    for dx in [-.06,.06]:ball('Eye',(dx,-.152,.749),(.014,.014,.020),'ink',g,1)
    rod('Sword grip',(.34,-.08,.35),(.34,-.08,.54),.035,'wood',g)
    rod('Sword blade',(.34,-.08,.56),(.48,-.08,1.12),.05,'ceramic',g,4,r2=0)
    rod('Sword guard',(.22,-.08,.54),(.46,-.08,.54),.026,'gold',g)
    line('Arm',[(.16,0,.54),(.28,-.03,.40),(.34,-.06,.43)],.055,'teal',g)
    return g


def knight():
    global P
    base_exhibit();P=group('LayerLandscape',target='landscape')
    for i,(x,y,z,w,d) in enumerate([(-.8,.18,.31,1.15,1.20),(.80,.48,.60,1.05,.92),(.06,-.71,.16,.90,.58)]):
        box('Stone platform',(x,y,z/2+.09),(w,d,z),'stone',bevel=.06)
        box('Grass ledge',(x,y,z+.095),(w+.03,d+.03,.045),'sage',bevel=.07)
    P=group('LayerCharacter',target='character');knight_character(-.84,-.05,.43,1,P)
    P=group('LayerPortal',at=(.83,.79,.7),target='portal');arch(0,0,0,.70,1.08,.28,P,'paper')
    ball('Magic gem',(.04,-.06,.64),(.11,.055,.17),'blue',P)
    for i in range(4):box('Stepping stone',(-.08+i*.15,.0+i*.13,.25+i*.09),(.19,.21,.08),'paper',bevel=.03)
    return (4.3,-6,4.5),(0,0,.77),4.15


def dungeon():
    global P
    base_exhibit();P=group('LayerDungeon',target='portal')
    for side in [-1,1]:
        for row in range(5):box('Dungeon stone',(side*1.05,.64,.27+row*.3),(.72,.49,.275),'navy' if row%3 else 'stone',bevel=.035)
    arch(0,.64,.15,1.39,1.79,.48,P,'stone')
    for y in range(4):
        for x in range(5):box('Floor flag',(-.78+x*.38,-.67+y*.31,.11),(.35,.28,.034),'stone' if (x+y)%3 else 'navy',bevel=.008)
    P=group('LayerCharacter',target='character');knight_character(-.48,-.19,.16,.97,P)
    P=group('LayerSlime',target='character');ball('Slime',(.70,-.44,.31),(.33,.27,.23),'sage',detail=3)
    for x in [.60,.82]:ball('Slime eye',(x,-.670,.36),(.023,.023,.036),'ink',detail=1)
    for x in [-1.13,1.13]:
        rod('Torch handle',(x,.34,.90),(x,.34,1.14),.04,'wood')
        ball('Torch flame',(x,.34,1.28),(.075,.058,.145),'glow',detail=2)
    return (4.2,-6.2,4.4),(0,0,.81),4.0


def acrylic():
    global P
    P=group('Easel',target='easel')
    rod('Left easel leg',(-.68,-.24,0),(-.36,.14,2.24),.045,'wood')
    rod('Right easel leg',(.68,-.24,0),(.36,.14,2.24),.045,'wood')
    rod('Back easel leg',(0,.78,0),(0,.17,2.24),.047,'wood')
    box('Easel ledge',(0,-.16,.64),(1.71,.36,.095),'wood')
    P=group('LayerCanvas',at=(0,.02,1.40),target='painting')
    box('Gallery stretcher',(0,0,0),(1.55,.15,1.40),'wood',bevel=.018)
    box('Cotton canvas',(0,-.084,0),(1.59,.07,1.44),'paper',bevel=.02)
    # Real raised paint strokes: each ribbon has a modeled crest and fine ridges.
    for k,(c,z,phase) in enumerate([('navy',-.37,.4),('teal',-.17,1.1),('ochre',.03,2.3),('clay',.22,3.4),('blue',.44,.1)]):
        points=[]
        for i in range(32):
            x=-.63+i*.040
            zz=z+math.sin(x*5+phase)*.115
            points.append((x,-.158-(math.sin(i*.7)*.004),zz))
        line('Impasto ribbon',points,.082,c)
        for ridge in [-.05,-.022,.021,.047]:
            line('Brush bristle ridge',[(x,y-.067,z+ridge) for x,y,z in points[1:-2]],.007,'white' if ridge==.021 and k%2==0 else c)
    P=group('LayerTools',at=(.86,-.10,.10),target='palette')
    rod('Paint tube',(0,0,0),(0,0,.34),.087,'ceramic',r2=.064)
    rod('Tube cap',(0,0,.34),(0,0,.40),.043,'navy')
    rod('Palette knife',(-1.15,-.4,.01),(-.57,-.15,.13),.025,'wood')
    ball('Knife blade',(-.4,-.08,.17),(.20,.058,.008),'gold')
    return (3.8,-6,3.0),(0,0,1.09),3.3


def notebook_model():
    global P
    P=group('LayerNotebook',target='notebook')
    box('Notebook bottom',(0,0,.04),(2.55,1.71,.065),'clay',bevel=.05)
    box('Paper stack',(.04,0,.12),(2.43,1.62,.13),'paper',bevel=.025)
    surface('Graphite study',(.04,0,.193),(2.36,1.56),'notebook')
    for z in [.095,.13,.165]:line('Page edges',[(-1.15,-.81,z),(1.24,-.81,z),(1.24,.78,z)],.002,'stone')
    for i in range(12):loop('Metal spiral',(-1.21,-.72+i*.13,.16),.077,.09,.013,'ink',plane='xz')
    P=group('NotebookCoverPivot',at=(-1.23,0,.21),target='notebook')
    box('Opened cover',(-1.22,0,-.02),(2.49,1.70,.035),'navy',bevel=.025)
    text('Inside cover','ROOM FOR IDEAS',(-1.21,0,.002),.12,'gold',vertical=False)
    P=group('LayerPencil');rod('Pencil',(.3,-1.03,.075),(1.38,-.63,.075),.03,'wood');rod('Nib',(1.38,-.63,.075),(1.52,-.58,.075),.03,'ink',r2=0)
    return (3.8,-6,7),(0,0,.15),5.8

BUILDERS={'atelier-desk':desktop,'accessigo':entrance,'sec-document-copilot':papers,'skillsnap':skillsnap,'pathfinder':pathfinder,'trial-of-knight':knight,'dungeon-runner':dungeon,'acrylic-easel':acrylic,'sketchbook':notebook_model}


def meshify_and_batch():
    """Bake bevels and batch each semantic group to avoid a draw call per key/leaf."""
    meshes=[]
    for obj in list(bpy.context.scene.objects):
        if obj.type in {'MESH','CURVE','FONT'}:
            bpy.ops.object.select_all(action='DESELECT');obj.select_set(True);bpy.context.view_layer.objects.active=obj
            bpy.ops.object.convert(target='MESH');meshes.append(bpy.context.object)
    buckets={}
    for obj in meshes:buckets.setdefault(obj.parent,[]).append(obj)
    for parent,objects in buckets.items():
        if len(objects)<2:continue
        bpy.ops.object.select_all(action='DESELECT')
        for obj in objects:obj.select_set(True)
        bpy.context.view_layer.objects.active=objects[0];bpy.ops.object.join()
        bpy.context.object.name=(parent.name if parent else 'Studio')+'Surface'
    bpy.ops.object.select_all(action='DESELECT')


def glb_stats(path):
    data=path.read_bytes();assert data[:4]==b'glTF'
    size,kind=struct.unpack_from('<II',data,12);assert kind==0x4E4F534A
    gltf=json.loads(data[20:20+size]);tris=0;calls=0
    for mesh in gltf.get('meshes',[]):
        for p in mesh['primitives']:
            calls+=1
            if p.get('mode',4)==4:
                a=p.get('indices',p['attributes']['POSITION']);tris+=gltf['accessors'][a]['count']//3
    return {'triangles':tris,'primitives':calls,'materials':len(gltf.get('materials',[])),'textures':len(gltf.get('textures',[])),'nodes':[n.get('name','') for n in gltf['nodes']],'animations':[a.get('name','') for a in gltf.get('animations',[])]}


def export(slug,setup,root,samples):
    camera_pos,target,ortho=setup
    scene=bpy.context.scene;scene.name=slug
    meshify_and_batch()
    for obj in list(scene.objects): obj.select_set(obj.type in {'MESH','EMPTY'})
    bpy.context.view_layer.objects.active=SCENE_ROOT
    temp=root/'assets/source/atelier'/f'{slug}.glb'
    bpy.ops.export_scene.gltf(filepath=str(temp),export_format='GLB',use_selection=True,export_apply=True,export_animations=True,export_extras=True,export_cameras=False,export_lights=False,export_image_format='AUTO')
    digest=hashlib.sha256(temp.read_bytes()).hexdigest();dest=root/'public/atelier'/f'{slug}.{digest[:12]}.glb';temp.replace(dest)
    stats=glb_stats(dest)
    # Source cameras/light are useful in the editable file, but not duplicated in GLB.
    bpy.ops.object.camera_add(location=camera_pos);camera=bpy.context.object;camera.name='ArtDirectionCamera'
    camera.rotation_euler=(Vector(target)-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.type='ORTHO';camera.data.ortho_scale=ortho;scene.camera=camera
    for name,loc,power,size,color in [('Warm key',(-3,-4,6),500,5,(1,.86,.69)),('Cool bounce',(4,-1,4),230,4,(.76,.86,1)),('Top softbox',(0,3,6),340,3,(1,.95,.81))]:
        bpy.ops.object.light_add(type='AREA',location=loc);light=bpy.context.object;light.name=name;light.data.energy=power;light.data.size=size;light.data.color=color
        light.rotation_euler=(Vector(target)-light.location).to_track_quat('-Z','Y').to_euler()
    scene.render.engine='CYCLES';scene.cycles.samples=samples;scene.cycles.use_denoising=True;scene.cycles.device='CPU'
    scene.render.threads_mode='FIXED';scene.render.threads=4
    scene.render.resolution_x=1440 if slug=='atelier-desk' else 1200;scene.render.resolution_y=1100 if slug=='atelier-desk' else 750;scene.render.resolution_percentage=100
    scene.render.film_transparent=True;scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA'
    scene.view_settings.view_transform='AgX'
    for image in bpy.data.images:
        if image.source=='FILE':image.pack()
    source=root/'assets/source/atelier/scenes'/f'{slug}.blend';bpy.ops.wm.save_as_mainfile(filepath=str(source),compress=True)
    render=root/'assets/source/atelier'/f'{slug}-render.png';scene.render.filepath=str(render);bpy.ops.render.render(write_still=True)
    record={'slug':slug,'model':{'src':'/atelier/'+dest.name,'bytes':dest.stat().st_size,'sha256':digest,**stats},'source':'assets/source/atelier/scenes/'+source.name,'render':str(render.relative_to(root)),'width':scene.render.resolution_x,'height':scene.render.resolution_y,'authoringVersion':bpy.app.version_string,'provenance':'Original procedural geometry and pigment textures; no third-party models or artwork.'}
    print('ATELIER_EXPORT '+json.dumps(record),flush=True)
    return record


def main():
    global ROOT,TEX
    p=argparse.ArgumentParser();p.add_argument('--root',type=Path,required=True);p.add_argument('--only',choices=list(BUILDERS));p.add_argument('--samples',type=int,default=24);p.add_argument('--overwrite',action='store_true')
    args=p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
    if not bpy.app.background:raise RuntimeError('Use a fresh background process, not an open user scene.')
    ROOT=args.root.resolve();TEX=ROOT/'assets/source/atelier/textures'
    for path in ['assets/source/atelier/scenes','public/atelier']: (ROOT/path).mkdir(parents=True,exist_ok=True)
    records_path=ROOT/'assets/source/atelier/exports.json';records=json.loads(records_path.read_text()) if records_path.exists() else {}
    for slug,builder in BUILDERS.items():
        if args.only and slug!=args.only:continue
        source=ROOT/'assets/source/atelier/scenes'/f'{slug}.blend'
        if source.exists() and not args.overwrite:raise FileExistsError(f'{source}: pass --overwrite for generated outputs.')
        reset();setup=builder();records[slug]=export(slug,setup,ROOT,args.samples)
        records_path.write_text(json.dumps(records,indent=2)+'\n')
    print('ATELIER_COMPLETE',list(records),flush=True)

if __name__=='__main__':main()
