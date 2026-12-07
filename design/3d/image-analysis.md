# Image analysis: bronze V sculpture (vertex mark)

References: `design/imagens-originais/vertice-frente.jpg` (frontal, ~0°), `design/imagens-originais/vertice-tres-quartos.jpg` (~30° yaw, camera slightly above).

## L1 Identification
- Work type: desk sculpture / statuette (abstract monogram "V"). Classification: furnishing, decorative object.
- primaryDomain: object. Confidence 0.95.

## L2 Form & silhouette
- Bounding volume: tall V (height ≈ 1.0 unit of the bars' vertical span; top opening width ≈ 1.05 × height in the front view, both bar tops at the same height) standing on a short cylinder disc (diameter ≈ 0.6 × V height, thickness ≈ 0.05 × V height).
- Primitives: two extruded-profile prisms (bars), one sphere, one cylinder.
- Symmetry: near-bilateral about the vertical mid-plane (observed: bars mirror each other in the front view). Shape language: geometric, hard-edged.

## L3 Decomposition
- Macro: `base-disc` (cylinder), `v-assembly` (group).
- Meso: `bar-left`, `bar-right` (each a thin tapered prism, wide at the top, narrowing to the vertex), `vertex-sphere`.
- Micro: chamfered/beveled long edges on each bar (narrow highlight line along edges, observed); flat square-cut top end faces (observed, top faces catch light in 3/4 view); brushed grain running along bar length (observed faint linear streaks).

## L4 Spatial relationships
- <vertex-sphere, sits-on, base-disc top face> contact: butt (sphere tangent to disc top, centred).
- <bar-left, meets, bar-right> at the vertex, directly above the sphere; contact: overlap — in the 3/4 view the right bar passes slightly in front of the left at the vertex (inference: bars are offset in depth by ~half a bar thickness).
- <v-assembly, rests-on, vertex-sphere> contact: butt/embed (vertex tip touches sphere top).

## L5 Materials (PBR)
- `bronze-brushed`: metalness 1 (observed specular tint matches albedo), roughness ≈ 0.35–0.45 (broad soft highlights, no mirror reflections), base color aged bronze ≈ #8a6a3c–#b08a55 (value mid, saturation moderate), anisotropic brushed relief along length (observed streaks).
- `bronze-polished` (sphere): metalness 1, roughness ≈ 0.15 (tight highlight observed), base color slightly brighter ≈ #b8904f.
- `stone-dark` (disc): dielectric, metalness 0, roughness ≈ 0.6, near-black green-gray ≈ #2a2b28 with fine light speckle (granite-like, observed), slight sheen on top face.

## L6 Color & finish
- Bars: satin metallic, gradient by lighting only (lit faces #b89462, shaded faces #5e4a2c). Finish: satin.
- Sphere: gloss metallic. Disc: matte-satin with speckle.

## L7 Identity features
1. Two straight bars of equal length meeting at a single sharp vertex (critical).
2. Bars taper: wider at the top (≈ 0.07 × height) narrowing to the tip (critical).
3. Flat square-cut tops at equal height (important).
4. Small sphere at the vertex, touching the disc (critical).
5. Dark round stone base disc (important).
6. Bevel highlight line along the bar edges (detail).

## L8 Uncertainty
- Rear faces hidden: assumed flat (inference from prism form). 
- Exact depth offset between bars at the vertex: uncertain (3/4 view suggests small offset).
- Bar thickness (depth axis): from 3/4 view ≈ 0.04 × height; uncertain ±30%.
- Note for the site: the website mark (SVG) has no base; the hero render may omit or darken the disc. Lighting will follow the site palette (bronze #baa16d on #111310), not the gray studio backdrop.
