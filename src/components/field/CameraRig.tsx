"use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { buildCorpus } from "@/lib/corpus";
import { field, setActiveCluster } from "@/lib/field-state";
import { scroll } from "@/lib/scroll";
import { pointer } from "@/lib/pointer";
import { HERO_CAMERA_Y, HERO_DISTANCE } from "./hero-frame";

/**
 * Flies the camera down the corpus corridor.
 *
 * The path is a spline through the cluster centres, pulled back toward the
 * viewer so the camera passes *beside* each cluster rather than through the
 * middle of it — inside a cluster you see a wall of points and no structure.
 */
export function CameraRig({ locked }: { locked: boolean }) {
  const { camera } = useThree();
  const { clusters } = useMemo(buildCorpus, []);

  const curve = useMemo(() => {
    // The path opens with a dedicated hero waypoint, square on to the name and
    // centred. Starting from the first cluster's own vantage instead would put
    // the camera off-axis at scroll zero, and the name — which is centred on
    // the world origin — would sit visibly off-centre and clip.
    const points: THREE.Vector3[] = [
      new THREE.Vector3(0, HERO_CAMERA_Y, HERO_DISTANCE),
    ];

    clusters.forEach((c, i) => {
      // Offset opposite the cluster's own orbit so the camera keeps its
      // distance, and stays slightly above so the cluster reads below the
      // horizon rather than dead centre.
      const away = new THREE.Vector3(c.center[0], c.center[1], 0).normalize();
      points.push(
        new THREE.Vector3(
          c.center[0] - away.x * 46,
          c.center[1] - away.y * 46 + 6,
          c.center[2] + (i === 0 ? 60 : 34),
        ),
      );
    });

    return new THREE.CatmullRomCurve3(points, false, "catmullrom", 0.4);
  }, [clusters]);

  const lookTarget = useRef(new THREE.Vector3());
  const desired = useRef(new THREE.Vector3());
  const centres = useMemo(
    () => clusters.map((c) => new THREE.Vector3(...c.center)),
    [clusters],
  );

  /**
   * Scratch vectors. Allocating inside the frame loop would hand the garbage
   * collector three new objects sixty times a second, which shows up as
   * periodic hitching rather than as a lower frame rate.
   */
  const scratch = useRef({
    direction: new THREE.Vector3(),
    wanted: new THREE.Vector3(),
    focus: new THREE.Vector3(),
    name: new THREE.Vector3(),
  });

  useFrame((_, delta) => {
    // Frame-rate independent damping. A fixed lerp factor would make the
    // camera faster on a 144Hz display than on a 60Hz one.
    const damp = 1 - Math.pow(0.0015, delta);

    if (locked) {
      // Reduced motion and touch: the field stays an ambient backdrop and the
      // camera never leaves the mouth of the corridor. Same framing as the
      // hero waypoint, so the name is composed identically however you arrive.
      desired.current.set(0, HERO_CAMERA_Y, HERO_DISTANCE);
      lookTarget.current.set(0, HERO_CAMERA_Y, 0);
    } else {
      const t = Math.min(0.999, Math.max(0, scroll.progress));
      curve.getPointAt(t, desired.current);

      // A little parallax off the pointer, so the space has depth even when
      // the page is still. Small on purpose — this is drift, not steering.
      //
      // Faded in with the morph: while the name is still assembled, any camera
      // offset slides it off centre, and a hero that drifts under the mouse
      // reads as a bug rather than as depth.
      const parallax = field.morph;
      desired.current.x += (pointer.wx / window.innerWidth) * 16 * parallax;
      desired.current.y += (pointer.wy / window.innerHeight) * 12 * parallax;

      // Look a short way further along the path so the camera leads into
      // turns instead of swinging through them.
      curve.getPointAt(Math.min(0.999, t + 0.045), lookTarget.current);

      // While the name is still assembled, look straight down the camera's own
      // axis instead. Two things break otherwise: the look-ahead already aims
      // at the first cluster at scroll zero, which tilts the view enough to
      // throw the hero off centre — and aiming *at* the name would centre it
      // vertically by definition, which is precisely where the hero's rule is.
      // The name's placement is computed against a straight-ahead camera, so
      // this is what makes that arithmetic true.
      scratch.current.name.set(
        desired.current.x,
        desired.current.y,
        desired.current.z - 100,
      );
      lookTarget.current.lerp(scratch.current.name, 1 - field.morph);
    }

    camera.position.lerp(desired.current, damp);

    // Damp the look direction too, or the camera snaps at the ends of the curve.
    const { direction, wanted, focus } = scratch.current;
    camera.getWorldDirection(direction);
    wanted.copy(lookTarget.current).sub(camera.position).normalize();
    direction.lerp(wanted, damp).normalize();
    camera.lookAt(focus.copy(camera.position).add(direction));

    // Whichever cluster the camera is nearest becomes the active one, which
    // is what lifts it in the shader and reveals its case study in the DOM.
    if (!locked && field.morph > 0.7) {
      let nearest: string | null = null;
      let best = Infinity;
      centres.forEach((centre, i) => {
        const d = centre.distanceToSquared(camera.position);
        if (d < best) {
          best = d;
          nearest = clusters[i].id;
        }
      });
      // Only claim a cluster when the camera is genuinely alongside it.
      setActiveCluster(best < 90 * 90 ? nearest : null);
    }
  });

  return null;
}
