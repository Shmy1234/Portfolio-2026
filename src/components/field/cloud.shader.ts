/**
 * The point cloud shader.
 *
 * Two ideas carry the whole thing.
 *
 * The first is that a point's brightness *is* its confidence. `aConfidence`
 * comes straight from the claim level on the source content, so a verified
 * measurement burns and an unproven assertion barely registers. Turning on
 * "proven only" dims most of the sky, which is the honest picture.
 *
 * The second is that the name and the corpus are the same buffer. `aName`
 * holds the letterform target, `position` holds the corpus target, and
 * `uMorph` slides between them. There is no second particle system and no
 * hand-off.
 */

export const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uMorph;        // 0 = name, 1 = corpus
  uniform float uSize;         // base point size in pixels at unit distance
  uniform float uPixelRatio;
  uniform float uProvenOnly;   // 1 dims everything that isn't verified
  uniform float uActive;       // index of the focused cluster, -1 for none
  uniform float uDrift;        // scroll velocity, so the cloud reacts to motion

  attribute vec3  aName;       // letterform target
  attribute float aConfidence; // 0..1, the claim level
  attribute float aCluster;    // cluster index
  attribute float aSeed;       // per-point randomness
  attribute float aHit;        // 1 when the last query retrieved this chunk
  attribute float aSemantic;   // 1 for content points, 0 for corpus bulk
  attribute float aNamed;      // 1 when this point has a letterform to sit in

  varying float vBright;
  varying float vHit;

  // Cheap trig-based flow. A real curl-noise field costs more than it earns
  // at this scale, and the eye cannot tell the difference on drifting dust.
  vec3 flow(vec3 p, float seed, float t) {
    return vec3(
      sin(t * 0.21 + seed * 6.2831 + p.y * 0.05),
      cos(t * 0.18 + seed * 4.1234 + p.z * 0.05),
      sin(t * 0.15 + seed * 2.7182 + p.x * 0.05)
    );
  }

  void main() {
    float morph = clamp(uMorph, 0.0, 1.0);

    // Points stagger their morph by seed, so the name dissolves as a cloud
    // rather than as a single synchronised snap.
    float stagger = clamp((morph - aSeed * 0.35) / 0.65, 0.0, 1.0);
    float eased = stagger * stagger * (3.0 - 2.0 * stagger);

    vec3 drifted = position + flow(position, aSeed, uTime) * (1.6 + uDrift * 0.02);
    vec3 pos = mix(aName, drifted, eased);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Perspective sizing: near points are large, far points shrink away.
    float dist = max(-mvPosition.z, 1.0);
    float size = uSize * (140.0 / dist) * uPixelRatio;

    // Confidence sets the base brightness. The bulk of the corpus sits low so
    // the content points read against it.
    float bright = aConfidence;

    // "Proven only" pushes everything unverified toward black. Verified points
    // sit at 1.0 and are untouched.
    float proven = step(0.99, aConfidence);
    bright *= mix(1.0, proven * 0.9 + 0.1, uProvenOnly);

    // Retrieved chunks flare, and grow enough to find in a crowded sky.
    bright += aHit * 0.9;
    size *= 1.0 + aHit * 1.5;

    // The focused cluster lifts; everything else recedes rather than
    // disappearing, so context is never lost.
    float focused = step(abs(aCluster - uActive), 0.5) * step(0.0, uActive);
    float anyFocus = step(0.0, uActive);
    bright *= mix(1.0, mix(0.35, 1.45, focused), anyFocus);

    // Content points stay legible; bulk points never compete with them.
    bright *= mix(0.42, 1.0, aSemantic);

    // The name is made of far fewer points than the corpus. Points with no
    // letterform to occupy start invisible and arrive as the morph completes,
    // so the hero is a clean word rather than a word inside a haze.
    float born = mix(aNamed, 1.0, eased);

    vBright = bright * born;
    vHit = aHit;

    gl_PointSize = clamp(size, 0.6, 34.0);
  }
`;

export const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying float vBright;
  varying float vHit;

  void main() {
    // Round the square point sprite and soften its edge, or the cloud reads
    // as static rather than as dust.
    vec2 offset = gl_PointCoord - vec2(0.5);
    float d = dot(offset, offset);
    if (d > 0.25) discard;

    float falloff = 1.0 - smoothstep(0.0, 0.25, d);

    // Retrieved points get a hard core inside the soft body, which is what
    // makes them findable at a glance.
    float core = vHit * (1.0 - smoothstep(0.0, 0.06, d)) * 0.6;

    float alpha = (falloff * vBright + core) * uOpacity;
    if (alpha < 0.004) discard;

    gl_FragColor = vec4(uColor, alpha);
  }
`;
