# Motion Script Tab — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add a "Motion" tab to the existing Lunadira Prompt Builder that generates video/motion prompts using a 18-field format.

**Architecture:** Add a tab toggle (Photo | Motion) at the top of `App.jsx`. The Motion builder reuses the same 3-panel layout (category nav → options → output). All Motion data arrays and logic live in the same `App.jsx` file. No new files needed.

**Tech Stack:** React, Vite, Tailwind CSS (existing), inline styles where needed.

---

## Prompt Format

```
[QUALITY TAG], [SHOT TYPE], lunadira, 20 years old Indonesian female Influencer, light warm olive tan skin, [EXPRESSION], [HAIR MOVEMENT], [MAKEUP CATCHLIGHT], [OUTFIT IN MOTION], [POSE & ACTION], [EYE DIRECTION], [MOTION SPEED], [MOTION SMOOTHNESS], [SETTING/BG], [LIGHTING], [CAMERA BODY], [LENS], [FRAME RATE], [DEPTH OF FIELD], [MOOD/AESTHETIC], cinematic color grade, natural grain texture, smooth motion blur, no jitter, no artifacts, photorealistic skin in motion, hair physics natural, fabric physics realistic, depth of field smooth, 4K-8K video, HDR, professional color grading, LUT applied: [LUT]
```

**Fixed subject:** `lunadira, 20 years old Indonesian female Influencer, light warm olive tan skin`
**Fixed suffix:** `cinematic color grade, natural grain texture, smooth motion blur, no jitter, no artifacts, photorealistic skin in motion, hair physics natural, fabric physics realistic, depth of field smooth, 4K-8K video, HDR, professional color grading`
**LUT dropdown** appended as: `LUT applied: orange-teal` (etc.)

No negative prompt for Motion.

---

## Task 1: Add tab state and toggle UI

**Files:**
- Modify: `src/App.jsx` — add tab state + tab toggle header UI

**Step 1: Add tab state** inside the `App()` component, before existing state:

```jsx
const [activeTab, setActiveTab] = useState('photo') // 'photo' | 'motion'
```

**Step 2: Add tab toggle** in the `<header>` element. Replace current header content with:

```jsx
<header className="sticky top-0 z-10 bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between shrink-0">
  <div>
    <h1 className="text-sm font-semibold text-gray-900">Lunadira Prompt Builder</h1>
    <p className="text-xs text-gray-400">Generate ready-to-paste prompts for the Lunadira LoRA model</p>
  </div>
  <div className="flex items-center gap-3">
    <div className="flex rounded-lg border border-gray-200 overflow-hidden">
      <button
        onClick={() => setActiveTab('photo')}
        className={`text-xs font-medium px-4 py-1.5 cursor-pointer transition-all duration-100 ${activeTab === 'photo' ? 'bg-gray-900 text-white' : 'bg-white text-gray-500 hover:text-gray-900'}`}
      >Photo</button>
      <button
        onClick={() => setActiveTab('motion')}
        className={`text-xs font-medium px-4 py-1.5 cursor-pointer transition-all duration-100 ${activeTab === 'motion' ? 'bg-gray-900 text-white' : 'bg-white text-gray-500 hover:text-gray-900'}`}
      >Motion</button>
    </div>
    {activeTab === 'photo' && (
      <button onClick={randomize} className="text-sm font-medium px-4 py-1.5 rounded-lg border border-gray-200 bg-white text-gray-600 hover:border-gray-900 hover:text-gray-900 cursor-pointer transition-all duration-100">
        Random
      </button>
    )}
  </div>
</header>
```

**Step 3: Wrap existing 3-panel body** in a conditional:

```jsx
{activeTab === 'photo' && (
  <div className="flex flex-1 overflow-hidden">
    {/* existing Panel 1, 2, 3 content — no changes */}
  </div>
)}
{activeTab === 'motion' && (
  <MotionBuilder />
)}
```

**Step 4: Verify** the tab toggle renders and switches without breaking the existing photo builder.

---

## Task 2: Add Motion data arrays

**Files:**
- Modify: `src/App.jsx` — add all Motion data arrays near the top, after existing arrays

Add these arrays before the `STATIC_MODULES` block:

```jsx
const M_QUALITY_TAGS = [
  { id: 'cinematic_8k', label: 'Cinematic 8K', prompt: 'cinematic 8K video, hyperrealistic footage' },
  { id: 'photorealistic_film', label: 'Photorealistic Film', prompt: 'photorealistic film, ultra-detailed video' },
  { id: 'professional_cinematography', label: 'Professional Cinematography', prompt: 'professional cinematography, sharp focus' },
  { id: 'raw_cinematic', label: 'RAW Cinematic', prompt: 'RAW cinematic look, film grain texture' },
  { id: 'broadcast_quality', label: 'Broadcast Quality', prompt: 'broadcast quality, ultra-detailed video' },
]

const M_SHOT_TYPES = [
  // Shot Types
  { id: 'extreme_cu', label: 'Extreme Close-Up', prompt: 'extreme close-up on face' },
  { id: 'close_portrait', label: 'Close-Up Portrait', prompt: 'close-up portrait shot' },
  { id: 'medium_upper', label: 'Medium Upper Body', prompt: 'medium upper body shot' },
  { id: 'three_quarter', label: 'Three-Quarter Shot', prompt: 'three-quarter shot' },
  { id: 'full_body', label: 'Full Body', prompt: 'full body shot' },
  { id: 'wide_establishing', label: 'Wide Establishing', prompt: 'wide establishing shot' },
  { id: 'low_angle', label: 'Low Angle', prompt: 'low angle looking up' },
  { id: 'birds_eye', label: "Bird's Eye Overhead", prompt: "bird's eye overhead shot" },
  { id: 'over_shoulder', label: 'Over-the-Shoulder POV', prompt: 'over-the-shoulder POV' },
  // Camera Movements
  { id: 'slow_push_in', label: 'Slow Push-In', prompt: 'slow push-in toward subject' },
  { id: 'slow_pull_out', label: 'Slow Pull-Out', prompt: 'slow pull-out revealing background' },
  { id: 'orbit_360', label: 'Orbit 360°', prompt: 'smooth orbit around subject (360°)' },
  { id: 'handheld_shake', label: 'Handheld Shake', prompt: 'handheld slight shake, documentary feel' },
  { id: 'dolly_slide', label: 'Dolly Slide', prompt: 'smooth dolly slide left to right' },
  { id: 'crane_lift', label: 'Crane Lift', prompt: 'slow crane lift upward' },
  { id: 'steadicam_follow', label: 'Steadicam Follow', prompt: 'steady Steadicam follow shot' },
  { id: 'tilt_up', label: 'Tilt Up', prompt: 'slow tilt up from feet to face' },
  { id: 'tilt_down', label: 'Tilt Down', prompt: 'slow tilt down from face to outfit' },
  { id: 'static_tripod', label: 'Static Tripod', prompt: 'static locked-off tripod shot' },
  { id: 'floating_drift', label: 'Floating Drift', prompt: 'subtle floating drift (drone-like)' },
]

const M_EXPRESSIONS = [
  { id: 'smile_forming', label: 'Smile Forming', prompt: 'soft natural smile slowly forming' },
  { id: 'genuine_laugh', label: 'Genuine Laugh', prompt: 'laughing genuinely, head tilting back slightly' },
  { id: 'smirk_break', label: 'Smirk Break', prompt: 'serious look breaking into subtle smirk' },
  { id: 'lip_bite', label: 'Lip Bite', prompt: 'biting lower lip, then releasing' },
  { id: 'slow_blink', label: 'Slow Blink', prompt: 'slow blink with soft gaze' },
  { id: 'look_up', label: 'Look Up', prompt: 'looking down then slowly up into camera' },
  { id: 'whispering', label: 'Whispering', prompt: 'whispering something, lips barely moving' },
  { id: 'mouthing_words', label: 'Mouthing Words', prompt: 'singing or mouthing words softly' },
  { id: 'blow_hair', label: 'Blow Hair', prompt: 'blowing hair strand out of face' },
  { id: 'off_camera_react', label: 'Off-Camera React', prompt: 'reacting to something off-camera with surprise' },
]

const M_HAIR_MOVEMENTS = [
  { id: 'gentle_breeze', label: 'Gentle Breeze', prompt: 'hair gently blowing in soft breeze' },
  { id: 'sway_movement', label: 'Sway with Movement', prompt: 'hair swaying with body movement' },
  { id: 'hair_flip', label: 'Hair Flip', prompt: 'slow hair flip over one shoulder' },
  { id: 'loose_strands', label: 'Loose Strands', prompt: 'loose strands falling across face naturally' },
  { id: 'catching_light', label: 'Catching Light', prompt: 'hair catching light as she turns' },
  { id: 'updo_baby_hairs', label: 'Updo + Baby Hairs', prompt: 'tight updo with baby hairs framing face' },
]

const M_MAKEUP_CATCHLIGHTS = [
  { id: 'glossy_lip', label: 'Glossy Lip Reflect', prompt: 'glossy lip reflecting light' },
  { id: 'dewy_shimmer', label: 'Dewy Shimmer', prompt: 'dewy skin shimmering under golden light' },
  { id: 'glitter_shadow', label: 'Glitter Eyeshadow', prompt: 'glitter eyeshadow catching camera light' },
]

const M_OUTFITS = [
  { id: 'silk_ripple', label: 'Flowy Silk Dress', prompt: 'flowy silk dress rippling in wind' },
  { id: 'blazer_shift', label: 'Oversized Blazer', prompt: 'oversized blazer shifting as she moves' },
  { id: 'linen_drape', label: 'Linen Fabric', prompt: 'linen fabric draping naturally' },
  { id: 'knit_stretch', label: 'Knit Fabric', prompt: 'knit fabric stretching with movement' },
  { id: 'sheer_backlight', label: 'Sheer Fabric', prompt: 'sheer fabric catching backlight' },
  { id: 'leather_crease', label: 'Leather Jacket', prompt: 'leather jacket creasing at elbows naturally' },
  { id: 'skirt_breeze', label: 'Skirt in Breeze', prompt: 'skirt hem lifting slightly in breeze' },
]

const M_POSES = [
  // Simple motions
  { id: 'head_turn', label: 'Head Turn', prompt: 'slowly turning head from left to right' },
  { id: 'tuck_hair', label: 'Tuck Hair', prompt: 'tucking hair behind ear in slow motion' },
  { id: 'coffee_sip', label: 'Coffee Sip', prompt: 'raising coffee cup to lips and sipping' },
  { id: 'adjust_sunglasses', label: 'Adjust Sunglasses', prompt: 'adjusting sunglasses slowly' },
  { id: 'walk_to_camera', label: 'Walk to Camera', prompt: 'walking toward camera in slow motion' },
  { id: 'phone_look_up', label: 'Phone Look Up', prompt: 'looking down at phone then up smiling' },
  { id: 'cross_arms_release', label: 'Cross Arms Release', prompt: 'crossing arms then releasing naturally' },
  // Dynamic motions
  { id: 'confident_walk', label: 'Confident Walk', prompt: 'walking down street, confident stride, looking ahead' },
  { id: 'slow_spin', label: 'Slow Spin', prompt: 'spinning slowly in open field, arms slightly out' },
  { id: 'light_jog', label: 'Light Jog', prompt: 'jogging lightly, ponytail bouncing' },
  { id: 'subtle_dance', label: 'Subtle Dance', prompt: 'dancing subtly to music, shoulder rolls' },
  { id: 'exit_car', label: 'Exit Car', prompt: 'stepping out of car, smoothing outfit' },
  { id: 'walk_stairs', label: 'Walk Up Stairs', prompt: 'walking up stairs, one hand on railing' },
  { id: 'cafe_sit', label: 'Sit at Café', prompt: 'sitting down at cafe table, crossing legs' },
  // Beauty close-up
  { id: 'run_through_hair', label: 'Fingers Through Hair', prompt: 'fingers slowly running through hair' },
  { id: 'touch_collarbone', label: 'Touch Collarbone', prompt: 'touching collarbone lightly' },
  { id: 'apply_lip_gloss', label: 'Apply Lip Gloss', prompt: 'applying lip gloss slowly' },
  { id: 'spray_perfume', label: 'Spray Perfume', prompt: 'spraying perfume on neck' },
  { id: 'blink_closeup', label: 'Blink Close-Up', prompt: 'slow close-up of blinking eyes with lashes' },
]

const M_EYE_DIRECTIONS = [
  { id: 'direct_camera', label: 'Direct to Camera', prompt: 'direct eye contact into camera' },
  { id: 'off_left', label: 'Off-Camera Left', prompt: 'looking slightly off-camera to the left' },
  { id: 'gaze_down', label: 'Gaze Downward', prompt: 'gazing downward softly' },
  { id: 'eyes_closed', label: 'Eyes Closed', prompt: 'eyes closed, serene' },
  { id: 'over_shoulder', label: 'Over Shoulder', prompt: 'looking over shoulder' },
  { id: 'look_up', label: 'Looking Up', prompt: 'looking up slightly' },
  { id: 'half_closed', label: 'Half-Closed', prompt: 'eyes half-closed, relaxed' },
  { id: 'distant_horizon', label: 'Distant Horizon', prompt: 'distant look at horizon' },
]

const M_MOTION_SPEEDS = [
  { id: 'realtime', label: 'Real-Time', prompt: 'real-time natural motion' },
  { id: 'slow_2x', label: 'Slow Motion 2×', prompt: 'slow motion (2x slowed)' },
  { id: 'ultra_slow_4x', label: 'Ultra Slow 4×', prompt: 'ultra slow motion (4x slowed)' },
  { id: 'sped_up', label: 'Slightly Sped Up', prompt: 'slightly sped up, energetic' },
  { id: 'timelapse_bg', label: 'Time-Lapse BG', prompt: 'time-lapse background with normal subject speed' },
]

const M_MOTION_SMOOTHNESS = [
  { id: 'fluid_graceful', label: 'Fluid & Graceful', prompt: 'fluid and graceful' },
  { id: 'sharp_snappy', label: 'Sharp & Snappy', prompt: 'sharp and snappy' },
  { id: 'floaty_weightless', label: 'Floaty & Weightless', prompt: 'floaty and weightless' },
  { id: 'natural_candid', label: 'Natural & Candid', prompt: 'natural and unstaged, candid' },
  { id: 'choreographed', label: 'Choreographed', prompt: 'choreographed and intentional' },
]

const M_SETTINGS = [
  // Indoor
  { id: 'white_studio_dust', label: 'White Studio', prompt: 'minimalist white studio, dust particles floating in light' },
  { id: 'cozy_cafe_steam', label: 'Cozy Café', prompt: 'cozy cafe, steam rising from coffee cups' },
  { id: 'hotel_curtains', label: 'Luxury Hotel Room', prompt: 'luxury hotel room, sheer curtains blowing from AC' },
  { id: 'apartment_city', label: 'Modern Apartment', prompt: 'modern apartment, city lights twinkling outside window' },
  { id: 'neon_lit_room', label: 'Neon-Lit Room', prompt: 'neon-lit room with color reflections moving' },
  // Outdoor
  { id: 'paris_street', label: 'Parisian Street', prompt: 'Parisian street with pedestrians softly blurred in background' },
  { id: 'tokyo_alley', label: 'Tokyo Alley', prompt: 'Tokyo alley with neon signs flickering' },
  { id: 'beach_waves', label: 'Beach', prompt: 'beach with waves crashing softly in background' },
  { id: 'rooftop_golden', label: 'Rooftop Golden Hour', prompt: 'rooftop at golden hour, city haze below' },
  { id: 'forest_leaves', label: 'Forest', prompt: 'forest with leaves rustling in wind' },
  { id: 'lavender_field', label: 'Lavender Field', prompt: 'lavender field swaying gently' },
]

const M_LIGHTINGS = [
  // Natural moving light
  { id: 'golden_trees', label: 'Golden Hour Through Trees', prompt: 'golden hour sunlight shifting through trees' },
  { id: 'cloud_shadows', label: 'Moving Cloud Shadows', prompt: 'moving cloud shadows across face' },
  { id: 'candlelight', label: 'Flickering Candlelight', prompt: 'flickering candlelight warm glow' },
  { id: 'blind_stripes', label: 'Window Blind Stripes', prompt: 'sunlight through window blinds creating moving stripes' },
  { id: 'deepening_sunset', label: 'Deepening Sunset', prompt: 'sunset light slowly deepening in color' },
  // Studio/Controlled
  { id: 'soft_key_fill', label: 'Soft Key + Fill', prompt: 'soft key light from left, fill from right' },
  { id: 'ring_light', label: 'Ring Light', prompt: 'ring light with perfect catchlights in eyes' },
  { id: 'rembrandt', label: 'Rembrandt', prompt: 'Rembrandt lighting, dramatic half-face shadow' },
  { id: 'rim_glow', label: 'Rim Glow', prompt: 'backlight creating rim glow around hair' },
  // Cinematic color light
  { id: 'neon_split', label: 'Neon Pink/Blue Split', prompt: 'neon pink/blue split light' },
  { id: 'amber_practical', label: 'Warm Amber Lamp', prompt: 'warm amber practical light from lamp' },
  { id: 'moonlight_blue', label: 'Cool Moonlight', prompt: 'cool moonlight blue tone' },
  { id: 'lens_flare_golden', label: 'Golden Lens Flare', prompt: 'golden hour lens flare hitting camera' },
]

const M_CAMERA_BODIES = [
  { id: 'sony_fx3', label: 'Sony FX3', prompt: 'shot on Sony FX3 cinema camera' },
  { id: 'arri_alexa', label: 'ARRI Alexa Mini', prompt: 'shot on ARRI Alexa Mini' },
  { id: 'red_komodo', label: 'RED Komodo 6K', prompt: 'shot on RED Komodo 6K' },
  { id: 'canon_c70', label: 'Canon EOS C70', prompt: 'shot on Canon EOS C70' },
  { id: 'blackmagic_6k', label: 'Blackmagic 6K', prompt: 'shot on Blackmagic Pocket 6K' },
]

const M_LENSES = [
  { id: '85mm_f14', label: '85mm f/1.4', prompt: '85mm f/1.4 portrait compression' },
  { id: '50mm_f12', label: '50mm f/1.2', prompt: '50mm f/1.2 natural lifestyle' },
  { id: '35mm_f18', label: '35mm f/1.8', prompt: '35mm f/1.8 wider environmental' },
  { id: '24mm_f14', label: '24mm f/1.4', prompt: '24mm f/1.4 cinematic wide' },
  { id: 'anamorphic', label: 'Anamorphic', prompt: 'anamorphic lens, cinematic oval bokeh, lens flares' },
]

const M_FRAME_RATES = [
  { id: '24fps', label: '24fps — Cinematic', prompt: '24fps cinematic film look' },
  { id: '30fps', label: '30fps — Broadcast', prompt: '30fps standard broadcast' },
  { id: '60fps', label: '60fps — Smooth', prompt: '60fps smooth commercial' },
  { id: '120fps', label: '120fps — Slow-Mo', prompt: '120fps slow motion' },
  { id: '240fps', label: '240fps — Ultra Slow', prompt: '240fps ultra slow motion' },
]

const M_DEPTH_OF_FIELDS = [
  { id: 'shallow_bokeh', label: 'Shallow — Creamy Bokeh', prompt: 'shallow depth of field, subject sharp, background creamy bokeh' },
  { id: 'rack_focus', label: 'Rack Focus', prompt: 'rack focus from background to subject' },
  { id: 'deep_focus', label: 'Deep Focus', prompt: 'deep focus, everything sharp' },
]

const M_MOODS = [
  // Platform aesthetics
  { id: 'ig_reels', label: 'Instagram Reels Lifestyle', prompt: 'Instagram Reels lifestyle aesthetic' },
  { id: 'tiktok_cinematic', label: 'TikTok Cinematic Vlog', prompt: 'TikTok trending cinematic vlog' },
  { id: 'youtube_lookbook', label: 'YouTube Lookbook', prompt: 'YouTube fashion lookbook' },
  { id: 'brand_commercial', label: 'Brand Commercial', prompt: 'brand commercial campaign' },
  { id: 'netflix_drama', label: 'Netflix Drama', prompt: 'Netflix drama close-up' },
  { id: 'luxury_fashion_film', label: 'Luxury Fashion Film', prompt: 'luxury fashion film' },
  { id: 'music_video', label: 'Music Video', prompt: 'music video aesthetic' },
  // Visual aesthetics
  { id: 'clean_bright_airy', label: 'Clean Bright Airy', prompt: 'clean bright airy aesthetic' },
  { id: 'dark_moody', label: 'Dark Moody Cinematic', prompt: 'dark moody cinematic' },
  { id: 'warm_vintage', label: 'Warm Vintage Film', prompt: 'warm vintage film aesthetic' },
  { id: 'y2k', label: 'Y2K Nostalgic', prompt: 'Y2K nostalgic video' },
  { id: 'old_money', label: 'Old Money Quiet Luxury', prompt: 'old money quiet luxury' },
  { id: 'soft_life_pastel', label: 'Soft Life Dreamy Pastel', prompt: 'soft life dreamy pastel' },
  { id: 'editorial_cold', label: 'Editorial Cold High Fashion', prompt: 'editorial cold high fashion' },
]

const M_LUTS = [
  { id: 'orange_teal', label: 'Orange-Teal', prompt: 'LUT applied: orange-teal' },
  { id: 'warm_film', label: 'Warm Film', prompt: 'LUT applied: warm film' },
  { id: 'cool_editorial', label: 'Cool Editorial', prompt: 'LUT applied: cool editorial' },
]
```

**Step: Verify** no syntax errors by checking the file saves cleanly.

---

## Task 3: Add MotionBuilder component

**Files:**
- Modify: `src/App.jsx` — add `MotionBuilder` function component before the `App` component

The `MotionBuilder` uses the **same 3-panel layout** as `App`. It has its own state and CATS array.

```jsx
const MOTION_FIXED_SUBJECT = 'lunadira, 20 years old Indonesian female Influencer, light warm olive tan skin'
const MOTION_FIXED_SUFFIX = 'cinematic color grade, natural grain texture, smooth motion blur, no jitter, no artifacts, photorealistic skin in motion, hair physics natural, fabric physics realistic, depth of field smooth, 4K-8K video, HDR, professional color grading'

function MotionBuilder() {
  const [activeKey, setActiveKey] = useState('qualityTag')
  const [qualityTagId, setQualityTagId] = useState(M_QUALITY_TAGS[0].id)
  const [shotTypeId, setShotTypeId] = useState(M_SHOT_TYPES[0].id)
  const [expressionId, setExpressionId] = useState(M_EXPRESSIONS[0].id)
  const [hairMovementId, setHairMovementId] = useState(M_HAIR_MOVEMENTS[0].id)
  const [makeupCatchlightId, setMakeupCatchlightId] = useState(M_MAKEUP_CATCHLIGHTS[0].id)
  const [outfitId, setOutfitId] = useState(M_OUTFITS[0].id)
  const [poseId, setPoseId] = useState(M_POSES[0].id)
  const [eyeDirectionId, setEyeDirectionId] = useState(M_EYE_DIRECTIONS[0].id)
  const [motionSpeedId, setMotionSpeedId] = useState(M_MOTION_SPEEDS[0].id)
  const [motionSmoothnessId, setMotionSmoothnessId] = useState(M_MOTION_SMOOTHNESS[0].id)
  const [settingId, setSettingId] = useState(M_SETTINGS[0].id)
  const [lightingId, setLightingId] = useState(M_LIGHTINGS[0].id)
  const [cameraBodyId, setCameraBodyId] = useState(M_CAMERA_BODIES[0].id)
  const [lensId, setLensId] = useState(M_LENSES[0].id)
  const [frameRateId, setFrameRateId] = useState(M_FRAME_RATES[0].id)
  const [dofId, setDofId] = useState(M_DEPTH_OF_FIELDS[0].id)
  const [moodId, setMoodId] = useState(M_MOODS[0].id)
  const [lutId, setLutId] = useState(M_LUTS[0].id)
  const [copied, setCopied] = useState(false)

  const qualityTag    = M_QUALITY_TAGS.find(x => x.id === qualityTagId)
  const shotType      = M_SHOT_TYPES.find(x => x.id === shotTypeId)
  const expression    = M_EXPRESSIONS.find(x => x.id === expressionId)
  const hairMovement  = M_HAIR_MOVEMENTS.find(x => x.id === hairMovementId)
  const makeupCatch   = M_MAKEUP_CATCHLIGHTS.find(x => x.id === makeupCatchlightId)
  const outfit        = M_OUTFITS.find(x => x.id === outfitId)
  const pose          = M_POSES.find(x => x.id === poseId)
  const eyeDirection  = M_EYE_DIRECTIONS.find(x => x.id === eyeDirectionId)
  const motionSpeed   = M_MOTION_SPEEDS.find(x => x.id === motionSpeedId)
  const motionSmooth  = M_MOTION_SMOOTHNESS.find(x => x.id === motionSmoothnessId)
  const setting       = M_SETTINGS.find(x => x.id === settingId)
  const lighting      = M_LIGHTINGS.find(x => x.id === lightingId)
  const cameraBody    = M_CAMERA_BODIES.find(x => x.id === cameraBodyId)
  const lens          = M_LENSES.find(x => x.id === lensId)
  const frameRate     = M_FRAME_RATES.find(x => x.id === frameRateId)
  const dof           = M_DEPTH_OF_FIELDS.find(x => x.id === dofId)
  const mood          = M_MOODS.find(x => x.id === moodId)
  const lut           = M_LUTS.find(x => x.id === lutId)

  const motionPrompt = [
    qualityTag.prompt,
    shotType.prompt,
    MOTION_FIXED_SUBJECT,
    expression.prompt,
    hairMovement.prompt,
    makeupCatch.prompt,
    outfit.prompt,
    pose.prompt,
    eyeDirection.prompt,
    motionSpeed.prompt,
    motionSmooth.prompt,
    setting.prompt,
    lighting.prompt,
    cameraBody.prompt,
    lens.prompt,
    frameRate.prompt,
    dof.prompt,
    mood.prompt,
    MOTION_FIXED_SUFFIX,
    lut.prompt,
  ].filter(Boolean).join(', ')

  function copyPrompt() {
    navigator.clipboard.writeText(motionPrompt).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    })
  }

  const CATS = [
    { key: 'qualityTag',      label: 'Quality Tags',       options: M_QUALITY_TAGS,       value: qualityTagId,      set: setQualityTagId,      current: qualityTag },
    { key: 'shotType',        label: 'Shot Type',          options: M_SHOT_TYPES,         value: shotTypeId,        set: setShotTypeId,        current: shotType },
    { key: 'expression',      label: 'Expression',         options: M_EXPRESSIONS,        value: expressionId,      set: setExpressionId,      current: expression },
    { key: 'hairMovement',    label: 'Hair Movement',      options: M_HAIR_MOVEMENTS,     value: hairMovementId,    set: setHairMovementId,    current: hairMovement },
    { key: 'makeupCatchlight',label: 'Makeup Catchlight',  options: M_MAKEUP_CATCHLIGHTS, value: makeupCatchlightId,set: setMakeupCatchlightId,current: makeupCatch },
    { key: 'outfit',          label: 'Outfit in Motion',   options: M_OUTFITS,            value: outfitId,          set: setOutfitId,          current: outfit },
    { key: 'pose',            label: 'Pose & Action',      options: M_POSES,              value: poseId,            set: setPoseId,            current: pose },
    { key: 'eyeDirection',    label: 'Eye Direction',      options: M_EYE_DIRECTIONS,     value: eyeDirectionId,    set: setEyeDirectionId,    current: eyeDirection },
    { key: 'motionSpeed',     label: 'Motion Speed',       options: M_MOTION_SPEEDS,      value: motionSpeedId,     set: setMotionSpeedId,     current: motionSpeed },
    { key: 'motionSmoothness',label: 'Motion Smoothness',  options: M_MOTION_SMOOTHNESS,  value: motionSmoothnessId,set: setMotionSmoothnessId,current: motionSmooth },
    { key: 'setting',         label: 'Setting / BG',       options: M_SETTINGS,           value: settingId,         set: setSettingId,         current: setting },
    { key: 'lighting',        label: 'Lighting',           options: M_LIGHTINGS,          value: lightingId,        set: setLightingId,        current: lighting },
    { key: 'cameraBody',      label: 'Camera Body',        options: M_CAMERA_BODIES,      value: cameraBodyId,      set: setCameraBodyId,      current: cameraBody },
    { key: 'lens',            label: 'Lens',               options: M_LENSES,             value: lensId,            set: setLensId,            current: lens },
    { key: 'frameRate',       label: 'Frame Rate',         options: M_FRAME_RATES,        value: frameRateId,       set: setFrameRateId,       current: frameRate },
    { key: 'dof',             label: 'Depth of Field',     options: M_DEPTH_OF_FIELDS,    value: dofId,             set: setDofId,             current: dof },
    { key: 'mood',            label: 'Mood / Aesthetic',   options: M_MOODS,              value: moodId,            set: setMoodId,            current: mood },
    { key: 'lut',             label: 'LUT',                options: M_LUTS,               value: lutId,             set: setLutId,             current: lut },
  ]

  const activeCat = CATS.find(c => c.key === activeKey)

  return (
    <div className="flex flex-1 overflow-hidden">
      {/* Panel 1 — category nav */}
      <nav className="w-48 shrink-0 border-r border-gray-200 bg-white flex flex-col py-3 overflow-y-auto">
        {CATS.map(cat => {
          const isActive = cat.key === activeKey
          return (
            <button
              key={cat.key}
              onClick={() => setActiveKey(cat.key)}
              className={`w-full text-left px-4 py-2.5 flex flex-col transition-colors duration-75 cursor-pointer ${isActive ? 'bg-gray-50' : 'hover:bg-gray-50'}`}
            >
              <p className={`text-xs font-semibold ${isActive ? 'text-gray-900' : 'text-gray-700'}`}>{cat.label}</p>
              <p className="text-xs text-gray-400 truncate mt-0.5">{cat.current.label}</p>
            </button>
          )
        })}
      </nav>

      {/* Panel 2 — option buttons */}
      <main className="w-72 shrink-0 overflow-y-auto px-5 py-5">
        <div className="flex flex-wrap gap-2">
          {activeCat.options.map(o => (
            <button
              key={o.id}
              onClick={() => activeCat.set(o.id)}
              className={`text-sm px-3 py-1.5 rounded-md border cursor-pointer transition-all duration-100 ${
                activeCat.value === o.id
                  ? 'bg-gray-900 text-white border-gray-900'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:text-gray-900'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      </main>

      {/* Panel 3 — output */}
      <aside className="flex-1 border-l border-gray-200 bg-white flex flex-col gap-5 p-5 overflow-y-auto">
        <OutputBlock label="Motion Prompt" value={motionPrompt} copied={copied} onCopy={copyPrompt} />
      </aside>
    </div>
  )
}
```

**Step: Verify** the Motion tab renders all 18 categories, switching between them shows options, and the prompt assembles correctly.

---

## Task 4: Smoke test

**Step 1:** Run dev server:
```bash
npm run dev
```

**Step 2:** Verify:
- [ ] Tab toggle shows "Photo" and "Motion" buttons
- [ ] Photo tab still works exactly as before
- [ ] Motion tab shows 18 categories in nav
- [ ] Clicking each category shows correct options
- [ ] Prompt output updates when selections change
- [ ] Copy button works

**Step 3:** Run lint:
```bash
npm run lint
```
Expected: no errors.

---

## Execution Handoff

Plan saved. Two execution options:

**1. Subagent-Driven (this session)** — fresh subagent per task, review between tasks

**2. Parallel Session (separate)** — open new session with executing-plans

Which approach?
