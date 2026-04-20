# Lunadira Prompt Builder — App Spec

## Concept

A simple web app that generates ready-to-paste prompts for the **Lunadira trained LoRA model** on OpenArt. The user selects variables from dropdowns, and the app outputs a main prompt and negative prompt — no JSON, no complexity.

---

## Output Format

**Main Prompt:**
```
lunadira, Indonesian woman, light warm olive tan skin, [OUTFIT], [MAKEUP], [SCENE], [POSE], [CAMERA], photorealistic, visible skin pores, no AI artifacts
```

**Negative Prompt:**
```
[auto-generated based on selected outfit + makeup]
```

---

## Fixed Prefix (never changes)
```
lunadira, Indonesian woman, light warm olive tan skin,
```

---

## Variable Modules

### 1. Outfit
| ID | Label | Prompt value | Adds to Negative |
|---|---|---|---|
| linen_set | Chill Linen Set | loose linen pants and matching oversized linen shirt, natural cream color | tight outfit, bodycon, beige tanktop, wool |
| white_jeans | White Crop + Jeans | white ribbed crop top, high-waisted straight leg blue jeans | bikini, beige tanktop, wool |
| black_crop_jeans | Black Crop + Wide Jeans | black fitted crop top, wide leg high-waisted denim jeans | bikini, beige tanktop, wool |
| camel_blazer | Office Power Blazer | structured camel blazer over white ribbed tank, tailored trousers | bikini, casual, beige tanktop |
| floral_midi | Floral Midi Dress | cream floral midi wrap dress, dusty rose floral print, flutter sleeves | bikini, beige tanktop, wool |
| green_sports | Sports Bra + Leggings | forest green sports bra and matching high-waisted leggings | bikini, beige tanktop, wool |
| ivory_kebaya | Modern Kebaya | ivory kebaya with gold embroidery, batik kain panjang sarong skirt | bikini, western outfit, beige tanktop |
| ivory_pajama | Silk Pajama | ivory satin button-up pajama shirt, slightly oversized | bikini, tight outfit, fully dressed |
| chunky_knit | Cozy Chunky Knit | oversized cream chunky knit sweater, wide ribbed neckline off one shoulder | bikini, tight outfit, beige tanktop |
| red_bikini | Red Bikini | red triangle string bikini, thin glossy wet fabric | heavy makeup, wool fabric, city background |
| black_bodycon | Black Bodycon Dress | seamless matte black bodycon mini dress, plunging neckline, thin halter straps | heavy makeup, wool fabric, casual outfit |
| gold_slip | Gold Satin Slip Dress | champagne gold satin slip mini dress, thin spaghetti straps, backless | heavy makeup, wool fabric, casual outfit |
| pvc_jacket | PVC Jacket | glossy wet-look PVC jacket, skin-tight latex material, high shine reflective, jet black | wool, fabric, knit, cotton, beige, crop top |
| chiffon_blouse | Sheer Chiffon Blouse | sheer silk chiffon blouse, gossamer fabric, liquid drape, ivory white | wool, fabric, knit, cotton, beige, crop top |
| batik_silk | Batik Silk Wrap | hand-painted batik silk wrap dress, smooth liquid satin finish, jewel-tone blue and gold | wool, fabric, knit, cotton, beige, crop top |

---

### 2. Makeup
| ID | Label | Prompt value | Adds to Negative |
|---|---|---|---|
| bare | Bare Face | bare face no makeup, natural skin | heavy makeup, red lipstick, foundation |
| minimal | Minimal Makeup | light no-makeup look, sheer tinted moisturizer, brown mascara | heavy makeup, red lipstick |
| glam | Glam | polished glam makeup, warm smoky eye, defined brows, rose-mauve lip | bare face, no makeup |
| red_lip | Bold Red Lip | classic red lip, sculpted brows, minimal eye makeup | heavy makeup, overdone |

---

### 3. Scene
| ID | Label | Prompt value | Adds to Negative |
|---|---|---|---|
| studio | Studio | plain white studio background, soft even lighting | outdoor, nature |
| cafe | Café | warm Jakarta café, rattan chairs, monstera plants, soft afternoon window light | outdoor, urban street |
| rooftop | Golden Hour Rooftop | 30th-floor Jakarta rooftop terrace, golden hour skyline, tropical clouds | indoor |
| bedroom | Bedroom | modern bedroom, white linen bedding, morning sunlight through sheer curtains | outdoor, urban |
| gym | Gym | modern boutique gym, mirror wall background, overhead LED lighting | outdoor, nature |
| park | Park | tropical urban park, jogging track, dappled morning sunlight through trees | indoor |
| bali_beach | Bali Beach | pristine Bali beach, white sand, turquoise water, golden hour | indoor, urban |
| neon_rain | Neon Night Alley | narrow Jakarta neon night alley, wet pavement, magenta pink neon light | daylight, outdoor |
| mall | South Jakarta Mall | high-end South Jakarta mall, polished marble floors, luxury storefronts | outdoor, nature |
| bali_pool | Bali Pool | Bali infinity pool, ocean horizon background, golden sunset | indoor, urban |

---

### 4. Pose / Expression
| ID | Label | Prompt value |
|---|---|---|
| warm_smile | Warm Smile | big genuine smile showing upper teeth, eyes crinkling warmly, direct to camera |
| contemplative | Contemplative | soft contemplative expression, looking slightly off-camera |
| candid_laugh | Candid Laugh | genuine candid laugh, head tilted slightly, not looking at camera |
| fashion_pose | Fashion Pose | confident fashion pose, one hand on hip, shoulders angled, direct to camera |
| over_shoulder | Over Shoulder | over shoulder look, soft mysterious expression, direct to camera |
| walking | Walking | mid-stride confident walk, slight smile, hair flowing, direct to camera |
| power_stance | Power Stance | wide stance power pose, arms loosely crossed, chest open, piercing direct gaze |
| sitting_relaxed | Sitting Relaxed | sitting naturally, one leg crossed, soft easy expression, direct to camera |

---

### 5. Camera / Lens
| ID | Label | Prompt value |
|---|---|---|
| portrait_85 | Portrait 85mm | 85mm portrait lens f/1.8, shallow depth of field, bokeh background |
| cinematic_35 | Cinematic 35mm | 35mm lens f/1.4, cinestill 800T film look, halation around lights |
| street_28 | Street 28mm | 28mm street lens f/4.0, deep depth of field, sharp environment |
| iphone | iPhone Selfie | iPhone front camera, portrait mode, warm computational bokeh, 9:16 vertical |
| golden_rim | Golden Rim Light | 85mm portrait lens f/1.8, golden rim backlight, warm hair glow |
| medium_format | Medium Format | medium format 110mm f/2.0, dramatic subject pop, shallow depth of field |

---

## Auto Negative Prompt Logic

The negative prompt is built automatically by combining:
1. **Outfit negatives** — blocks conflicting clothing
2. **Makeup negatives** — blocks conflicting makeup
3. **Base negatives** (always included):
```
deformed hands, extra fingers, plastic skin, AI smooth, blurry face, double face, bad anatomy
```

**Example — Red Bikini + Bare Face + Bali Beach:**

Main prompt:
```
lunadira, Indonesian woman, light warm olive tan skin, red triangle string bikini, thin glossy wet fabric, bare face no makeup, natural skin, pristine Bali beach, white sand, turquoise water, golden hour, big genuine smile showing upper teeth, eyes crinkling warmly, direct to camera, 85mm portrait lens f/1.8, golden rim backlight, warm hair glow, photorealistic, visible skin pores, no AI artifacts
```

Negative prompt:
```
heavy makeup, wool fabric, city background, foundation, red lipstick, deformed hands, extra fingers, plastic skin, AI smooth, blurry face
```

---

## UI Layout

```
┌─────────────────────────────────┐
│  Lunadira Prompt Builder        │
├─────────────────────────────────┤
│  Outfit    [dropdown]           │
│  Makeup    [dropdown]           │
│  Scene     [dropdown]           │
│  Pose      [dropdown]           │
│  Camera    [dropdown]           │
├─────────────────────────────────┤
│  MAIN PROMPT          [Copy]    │
│  ─────────────────────────────  │
│  lunadira, Indonesian woman...  │
├─────────────────────────────────┤
│  NEGATIVE PROMPT      [Copy]    │
│  ─────────────────────────────  │
│  heavy makeup, wool fabric...   │
└─────────────────────────────────┘
```

---

## Tech Stack

Same as current app:
- React + Vite
- Inline styles (no Tailwind dependency)
- Single file `App.jsx`

---

## Key Rules

1. **Fixed prefix always first** — `lunadira, Indonesian woman, light warm olive tan skin,`
2. **No JSON output** — plain text prompt only
3. **Negative prompt auto-generated** — user never writes it manually
4. **One copy button per output** — main prompt and negative prompt separate
5. **All logic in one file** — keep it simple, no external modules
