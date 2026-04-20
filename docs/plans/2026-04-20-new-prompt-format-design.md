# New Prompt Format Design
_2026-04-20_

## Prompt Structure

```
[QUALITY TAGS], [SHOT TYPE], [SUBJECT], [EXPRESSION], [MAKEUP/HAIR], [OUTFIT],
[POSE & ACTION], [EYE DIRECTION], [ENERGY/VIBE], [SETTING/BACKGROUND],
[LIGHTING], [CAMERA & LENS], [MOOD/AESTHETIC], [FINAL QUALITY TAGS]
```

---

## Fixed Values

**QUALITY TAGS** (always first):
```
hyperrealistic, RAW photo, photorealistic, 8K, sharp focus
```

**SUBJECT** (always fixed):
```
20 years old Indonesian female Influencer
```

**FINAL QUALITY TAGS** (always last):
```
hyperrealistic, photorealistic, 8K, ultra sharp, soft skin pore texture,
subsurface skin scattering, natural skin imperfections, hair strand detail,
fabric texture detail, professional color grading, Lightroom preset color tone,
cinematic color grade, no watermark, no text, no artifacts
```

---

## Dropdowns

### New: Shot Type
| Label | Prompt |
|---|---|
| Full Face | extreme close-up portrait |
| Head & Shoulders | close-up portrait |
| Waist Up | upper body shot |
| Knees Up | three-quarter shot |
| Head to Toe | full body shot |
| From Behind | rear view shot |
| From Below | low angle shot |
| From Above | high angle overhead shot |

### New: Expression
| Label | Prompt |
|---|---|
| Confident Smirk | confident smirk |
| Genuine Candid Laugh | genuine candid laugh |
| Soft Neutral | soft neutral expression |
| Sultry Gaze | sultry gaze |
| Playful Smile | playful smile |
| Serious Editorial | serious editorial look |
| Contemplative | contemplative look |
| Surprised | surprised expression |
| Shy Subtle Smile | shy subtle smile |
| Lips Slightly Parted | lips slightly parted |
| Natural Smile | teeth showing natural smile |

### Existing: Makeup / Hair
- Combined slot: makeup prompt + hairstyle prompt joined
- Makeup uses existing MAKEUPS array
- Hair uses existing HAIRSTYLES array
- Both have separate dropdowns in one category panel

### Existing: Outfit
- Uses existing OUTFITS array unchanged

### Existing: Pose & Action
- Uses existing POSES array unchanged

### New: Eye Direction
| Label | Prompt |
|---|---|
| Direct Camera | direct eye contact into camera |
| Off-Camera Left | looking slightly off-camera to the left |
| Gazing Down | gazing downward softly |
| Eyes Closed | eyes closed, serene |
| Over Shoulder | looking over shoulder |
| Looking Up | looking up slightly |
| Half-Closed | eyes half-closed, relaxed |
| Distant Horizon | distant look at horizon |

### New: Energy / Vibe
| Label | Prompt |
|---|---|
| Candid & Unstaged | candid and unstaged |
| Effortlessly Cool | effortlessly cool |
| Powerful & Commanding | powerful and commanding |
| Soft & Dreamy | soft and dreamy |
| Playful & Fun | playful and fun |
| Mysterious & Alluring | mysterious and alluring |
| Warm & Approachable | warm and approachable |
| High-Fashion Cold | high-fashion cold |
| Girl Next Door | natural girl-next-door |
| Aspirational Luxury | aspirational luxury |

### Existing: Setting / Background
- Uses existing SCENES array unchanged

### New: Lighting
| Label | Prompt |
|---|---|
| Golden Hour Sunlight | golden hour warm sunlight from left |
| Overcast Daylight | overcast soft diffused daylight |
| Harsh Midday Sun | harsh midday sun with sharp shadows |
| Blue Hour Twilight | blue hour twilight glow |
| Softbox Front | softbox front lighting, subtle fill |
| Rembrandt | Rembrandt lighting (45° side + shadow) |
| Ring Light | ring light with catchlights in eyes |
| Split Lighting | split lighting (half face lit, half dark) |
| Neon Color Wash | neon light color wash [pink/blue/purple] |
| Candlelight | candlelight warm flicker |
| Backlit Silhouette | backlit silhouette with lens flare |
| Dramatic Chiaroscuro | dramatic chiaroscuro contrast |

### Existing: Camera & Lens
- Uses existing CAMERAS array unchanged

### New: Mood / Aesthetic
| Label | Prompt |
|---|---|
| Instagram Influencer | high-end Instagram influencer aesthetic |
| Vogue Italia | Vogue Italia editorial |
| Zara Campaign | Zara campaign |
| Pinterest Clean | Pinterest clean aesthetic |
| VSCO Film | VSCO film aesthetic |
| Dark Moody Editorial | dark moody fashion editorial |
| Bright Airy Lifestyle | bright airy lifestyle |
| Y2K Nostalgic | Y2K nostalgic |
| Old Money | old money quiet luxury |
| Clean Girl | clean girl aesthetic |
| Soft Life | soft life aesthetic |
| Streetwear Lookbook | streetwear lookbook |
| Sports Luxury | sports luxury campaign |

---

## Category Nav Order (left panel)

Fixed display rows (no toggle):
- Quality Tags
- Subject

Toggleable dropdowns (default ON):
1. Shot Type
2. Expression
3. Makeup / Hair (two sub-dropdowns: Makeup + Hairstyle)
4. Outfit
5. Pose & Action
6. Eye Direction
7. Energy / Vibe
8. Setting / Background
9. Lighting
10. Camera & Lens
11. Mood / Aesthetic

Removed from nav: Accessories, Props, character name/persona text inputs

---

## Negative Prompt

Logic unchanged:
```
[outfit negatives] + [makeup negatives] + [scene negatives] + base negatives
```

Base negatives (unchanged):
```
deformed hands, extra fingers, plastic skin, AI smooth, blurry face, double face, bad anatomy
```

---

## JSON Output

Keep existing modular JSON structure. Add new modules:
- `shot_type`
- `expression`
- `eye_direction`
- `energy_vibe`
- `lighting`
- `mood_aesthetic`

---

## Implementation Steps

1. Add `SHOT_TYPES`, `EXPRESSIONS`, `EYE_DIRECTIONS`, `ENERGIES`, `LIGHTINGS`, `MOODS` arrays
2. Replace `characterName` + `persona` state with fixed strings
3. Remove `accessoryId`, `propId`, `accessoryOn`, `propOn` state
4. Add state for 6 new dropdowns
5. Update `CATS` array to reflect new nav order
6. Rewrite `mainPrompt` assembly to new format
7. Update `buildModularJSON` to include new modules
8. Update fixed prefix/suffix constants
