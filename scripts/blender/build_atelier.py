"""Generate an editable atelier BLOCKOUT, not finished watercolor assets.

Run in a fresh background Blender process:
  blender --background --factory-startup --python scripts/blender/build_atelier.py -- --output-dir /tmp/atelier-starter

The output directory gets a .blend source, a .glb and measured mesh metadata.
No files are overwritten unless --overwrite is supplied. Refine/bake materials
and validate the GLB in the web renderer before publishing as final assets.
"""
from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path


def main() -> None:
    import bpy
    from mathutils import Vector

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output-dir", type=Path, required=True)
    parser.add_argument("--overwrite", action="store_true")
    args = parser.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])
    if not bpy.app.background:
        raise RuntimeError("Run in a fresh background Blender process; do not reset an open artwork.")
    out = args.output_dir.expanduser().resolve()
    names = ["atelier-starter.blend", "atelier-starter.glb", "atelier-starter.manifest.json"]
    if not args.overwrite and any((out / name).exists() for name in names):
        raise FileExistsError("Output exists; choose another directory or explicitly use --overwrite.")
    out.mkdir(parents=True, exist_ok=True)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.name = "AtelierStarter"

    def material(name, rgb):
        mat = bpy.data.materials.new(name)
        mat.use_nodes = True
        mat.diffuse_color = (*rgb, 1)
        shader = mat.node_tree.nodes.get("Principled BSDF")
        shader.inputs["Base Color"].default_value = (*rgb, 1)
        shader.inputs["Roughness"].default_value = 0.85
        return mat

    navy = material("InkNavy", (0.025, 0.065, 0.095))
    paper = material("CottonPaper", (0.88, 0.82, 0.69))
    wood = material("WarmWood", (0.34, 0.17, 0.07))
    clay = material("Terracotta", (0.47, 0.12, 0.045))
    gold = material("Ochre", (0.67, 0.36, 0.04))
    teal = material("MutedTeal", (0.085, 0.22, 0.20))
    ceramic = material("MatteCeramic", (0.73, 0.71, 0.62))

    def empty(name, location=(0, 0, 0)):
        obj = bpy.data.objects.new(name, None)
        scene.collection.objects.link(obj)
        obj.location = location
        return obj

    root = empty("AtelierRoot")

    def adopt(obj, parent):
        world = obj.matrix_world.copy()
        obj.parent = parent
        obj.matrix_world = world
        return obj

    def finish(obj, name, mat, parent=None):
        obj.name = name
        obj.data.materials.append(mat)
        bpy.context.view_layer.update()
        adopt(obj, parent or root)
        return obj

    def box(name, location, dimensions, mat, parent=None, bevel=0.012):
        bpy.ops.mesh.primitive_cube_add(size=1, location=location)
        obj = bpy.context.object
        obj.dimensions = dimensions
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        if bevel:
            mod = obj.modifiers.new("SoftHandmadeEdges", "BEVEL")
            mod.width = bevel
            mod.segments = 2
        return finish(obj, name, mat, parent)

    def blob(name, location, scale, mat):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=20, ring_count=10, location=location)
        obj = bpy.context.object
        obj.scale = scale
        bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
        for polygon in obj.data.polygons:
            polygon.use_smooth = True
        return finish(obj, name, mat)

    def rod(name, start, end, radius, mat, parent=None):
        a, b = Vector(start), Vector(end)
        bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=radius, depth=(b-a).length, location=(a+b)/2)
        obj = bpy.context.object
        obj.rotation_euler = (b-a).to_track_quat("Z", "Y").to_euler()
        return finish(obj, name, mat, parent)

    box("Desk", (0, 0, 0.06), (2.7, 1.45, 0.12), wood, bevel=0.035)
    for i, mat in enumerate([navy, clay, teal]):
        z = 0.15 + i * 0.105
        shift = i * 0.025
        box(f"Book{i}BottomCover", (-0.38 + shift, 0.12, z), (1.17, 0.73, 0.025), mat)
        box(f"Book{i}Pages", (-0.36 + shift, 0.12, z + 0.047), (1.10, 0.68, 0.067), paper)
        box(f"Book{i}TopCover", (-0.38 + shift, 0.12, z + 0.091), (1.17, 0.73, 0.025), mat)

    box("LaptopBase", (-0.32, 0.09, 0.49), (1.08, 0.66, 0.045), navy)
    lid = empty("LaptopLidPivot", (-0.32, 0.39, 0.51))
    bpy.context.view_layer.update()
    adopt(lid, root)
    box("LaptopLid", (-0.32, 0.39, 0.85), (1.08, 0.045, 0.68), navy, lid)
    box("LaptopScreen", (-0.32, 0.362, 0.85), (0.99, 0.008, 0.59), paper, lid, 0.008)
    for row in range(4):
        for col in range(10):
            box(f"Key_{row}_{col}", (-0.75 + col*0.095, 0.10 + row*0.058, 0.517), (0.072, 0.042, 0.008), ceramic, bevel=0.002)
    box("Trackpad", (-0.32, -0.13, 0.517), (0.31, 0.15, 0.008), ceramic)

    palette = blob("Palette", (0.55, -0.35, 0.18), (0.44, 0.29, 0.035), wood)
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=0.07, depth=0.25, location=(0.82, -0.35, 0.18))
    cutter = bpy.context.object
    bpy.context.view_layer.objects.active = palette
    mod = palette.modifiers.new("ThumbHole", "BOOLEAN")
    mod.operation = "DIFFERENCE"
    mod.object = cutter
    bpy.ops.object.modifier_apply(modifier=mod.name)
    bpy.data.objects.remove(cutter, do_unlink=True)
    for i, mat in enumerate([navy, teal, gold, clay, paper]):
        angle = math.radians(75 + i*43)
        blob(f"PaintDaub_{i}", (0.53 + 0.27*math.cos(angle), -0.35 + 0.17*math.sin(angle), 0.225), (0.068, 0.048, 0.027), mat)

    brush = empty("BrushSweepPivot", (0.02, -0.60, 0.19))
    bpy.context.view_layer.update()
    adopt(brush, root)
    rod("BrushHandle", (0.02, -0.60, 0.19), (0.77, -0.56, 0.22), 0.018, wood, brush)
    rod("BrushFerrule", (0.77, -0.56, 0.22), (0.86, -0.555, 0.225), 0.025, ceramic, brush)
    tip = blob("BrushBristles", (0.93, -0.55, 0.23), (0.09, 0.024, 0.020), clay)
    adopt(tip, brush)

    # A hollow jar mesh: outer and inner rims, with a solid inset floor.
    count = 32
    vertices, faces = [], []
    for radius, z in [(0.15, 0.13), (0.16, 0.49), (0.135, 0.49), (0.125, 0.17)]:
        vertices.extend([(0.93 + radius*math.cos(i*2*math.pi/count), 0.34 + radius*math.sin(i*2*math.pi/count), z) for i in range(count)])
    for ring in range(3):
        for i in range(count):
            j = (i+1) % count
            faces.append((ring*count+i, ring*count+j, (ring+1)*count+j, (ring+1)*count+i))
    faces.append(tuple(reversed(range(count))))
    faces.append(tuple(range(3*count, 4*count)))
    mesh = bpy.data.meshes.new("WaterJarMesh")
    mesh.from_pydata(vertices, [], faces)
    mesh.update()
    jar = bpy.data.objects.new("WaterJar", mesh)
    scene.collection.objects.link(jar)
    finish(jar, "WaterJar", ceramic)
    rod("JarBrush", (0.91, 0.34, 0.22), (0.99, 0.36, 0.82), 0.014, wood)

    book = empty("SketchbookHinge", (-1.16, -0.36, 0.16))
    bpy.context.view_layer.update()
    adopt(book, root)
    box("SketchbookCover", (-0.96, -0.39, 0.15), (0.45, 0.52, 0.035), clay)
    box("SketchbookPages", (-0.96, -0.39, 0.185), (0.42, 0.49, 0.045), paper)
    box("SketchbookTop", (-0.96, -0.39, 0.215), (0.45, 0.52, 0.020), navy, book)

    bpy.ops.object.camera_add(location=(3.5, -5.4, 3.3))
    camera = bpy.context.object
    camera.rotation_euler = (Vector((0, 0, 0.45)) - camera.location).to_track_quat('-Z', 'Y').to_euler()
    camera.data.type = 'ORTHO'
    camera.data.ortho_scale = 3.5
    scene.camera = camera
    bpy.ops.object.light_add(type='AREA', location=(-3, -4, 5))
    light = bpy.context.object
    light.data.energy = 450
    light.data.size = 5
    light.rotation_euler = (Vector((0, 0, 0.4)) - light.location).to_track_quat('-Z', 'Y').to_euler()
    scene.render.resolution_x = 1200
    scene.render.resolution_y = 900
    scene.render.resolution_percentage = 100
    bpy.context.view_layer.update()

    meshes = [obj for obj in scene.objects if obj.type == 'MESH']
    triangles = 0
    depsgraph = bpy.context.evaluated_depsgraph_get()
    for obj in meshes:
        evaluated = obj.evaluated_get(depsgraph)
        evaluated_mesh = evaluated.to_mesh()
        evaluated_mesh.calc_loop_triangles()
        triangles += len(evaluated_mesh.loop_triangles)
        evaluated.to_mesh_clear()
    bpy.ops.object.select_all(action='DESELECT')
    for obj in scene.objects:
        obj.select_set(obj.type in {'MESH', 'EMPTY'})
    bpy.context.view_layer.objects.active = root
    bpy.ops.wm.save_as_mainfile(filepath=str(out / names[0]))
    bpy.ops.export_scene.gltf(filepath=str(out / names[1]), export_format='GLB', use_selection=True, export_apply=True, export_animations=False, export_cameras=False, export_lights=False)
    metadata = {
        'status': 'BLOCKOUT: materials and browser validation still required',
        'blender_version': bpy.app.version_string,
        'provenance': 'Original procedural geometry from scripts/blender/build_atelier.py',
        'mesh_count': len(meshes), 'evaluated_triangles': triangles,
        'glb_bytes': (out / names[1]).stat().st_size,
        'nodes': sorted(obj.name for obj in scene.objects if obj.type in {'MESH', 'EMPTY'}),
        'source_up_axis': 'Z', 'export_up_axis': 'Y',
        'rendered_poster': False, 'validated_in_browser': False,
    }
    (out / names[2]).write_text(json.dumps(metadata, indent=2) + '\n', encoding='utf-8')
    print(json.dumps(metadata, indent=2))


if __name__ == '__main__':
    main()
