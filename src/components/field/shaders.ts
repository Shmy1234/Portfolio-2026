/**
 * Point-grid shader for the background field.
 *
 * The whole design rests on one idea: the cursor carries a light, and points
 * near it brighten and lean toward it. That is a distance falloff against a
 * `uPointer` uniform, which is precisely what a prebuilt effect library
 * cannot give you — hence a custom shader rather than Vanta.
 *
 * Coordinates are world units from an orthographic camera at zoom 1, so one
 * unit is one CSS pixel and the grid can be reasoned about in pixels.
 */

export const vertexShader = /* glsl */ `
  uniform vec2  uPointer;
  uniform float uRadius;
  uniform float uTime;
  uniform float uFlare;
  uniform float uPixelRatio;
  uniform float uActive;

  varying float vLight;

  void main() {
    vec3 pos = position;

    // Slow drift so the field is never completely still.
    pos.x += sin(pos.y * 0.006 + uTime * 0.25) * 3.0;
    pos.y += cos(pos.x * 0.006 + uTime * 0.20) * 3.0;

    float radius = uRadius * (1.0 + uFlare * 0.55);
    float d = distance(pos.xy, uPointer);

    // 1 at the cursor, 0 at the edge of the light.
    float light = 1.0 - smoothstep(0.0, radius, d);
    light *= uActive;
    light = pow(light, 1.25);

    // Lean into the light. Capped so the grid never visibly tears.
    vec2 toPointer = uPointer - pos.xy;
    float len = max(length(toPointer), 0.0001);
    pos.xy += (toPointer / len) * light * 18.0;

    vLight = light;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = mix(1.3, 5.2, light) * uPixelRatio;
  }
`;

export const fragmentShader = /* glsl */ `
  uniform vec3  uColor;
  uniform float uBaseAlpha;
  uniform float uFlare;

  varying float vLight;

  void main() {
    // Round the square point sprite off.
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float edge = smoothstep(0.5, 0.15, d);

    float alpha = uBaseAlpha + vLight * (0.85 + uFlare * 0.15);
    gl_FragColor = vec4(uColor, alpha * edge);
  }
`;
