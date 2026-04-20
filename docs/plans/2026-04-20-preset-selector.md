# Preset Selector — Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add a preset selector above the category nav in `App.jsx`. Clicking a preset applies a full override of all dropdown selections. User can freely modify individual options afterward.

**Architecture:** Add a `PRESETS` array and `applyPreset` function to the existing `App` component. Insert preset cards into the left nav JSX above the categories, separated by a divider. No new files needed.

---

## Task 1: Add PRESETS data array

**File:** `src/App.jsx` — add before the `App()` function

```jsx
const PRESETS = [
  {
    id: 'beach_holiday',
    emoji: '🏖️',
    label: 'Beach Holiday',
    desc: 'Bikini, Bali beach, golden sun',
    values: {
      outfitId: 'red_bikini',
      makeupId: 'bare_face',
      sceneId: 'bali_beach_sunset',
      poseId: 'arms_wide_open',
      cameraId: 'golden_hour_handheld',
      hairstyleId: 'hair_beach_waves',
      shotTypeId: 'knees_up',
      expressionId: 'candid_laugh',
      eyeDirectionId: 'off_camera_left',
      energyId: 'playful_fun',
      lightingId: 'golden_hour',
      moodId: 'bright_airy',
      outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true,
      cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true,
      eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true,
    },
  },
  {
    id: 'ootd',
    emoji: '👗',
    label: 'OOTD',
    desc: 'Mirror selfie, full fit, bedroom',
    values: {
      outfitId: 'denim_on_denim',
      makeupId: 'clean_girl',
      sceneId: 'dressing_room',
      poseId: 'mirror_pose',
      cameraId: 'iphone_portrait',
      hairstyleId: 'hair_half_up',
      shotTypeId: 'head_to_toe',
      expressionId: 'confident_smirk',
      eyeDirectionId: 'direct_camera',
      energyId: 'effortlessly_cool',
      lightingId: 'ring_light',
      moodId: 'instagram_influencer',
      outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true,
      cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true,
      eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true,
    },
  },
  {
    id: 'podcast',
    emoji: '🎙️',
    label: 'Podcast',
    desc: 'Studio, talking, warm lighting',
    values: {
      outfitId: 'cardigan_cami',
      makeupId: 'soft_everyday',
      sceneId: 'podcast_studio',
      poseId: 'direct_talk',
      cameraId: 'eye_level_intimate',
      hairstyleId: 'hair_low_pony',
      shotTypeId: 'waist_up',
      expressionId: 'natural_smile',
      eyeDirectionId: 'off_camera_left',
      energyId: 'warm_approachable',
      lightingId: 'softbox_front',
      moodId: 'instagram_influencer',
      outfitOn: true, makeupOn: true, sceneOn: true, poseOn: true,
      cameraOn: true, hairstyleOn: true, shotTypeOn: true, expressionOn: true,
      eyeDirectionOn: true, energyOn: true, lightingOn: true, moodOn: true,
    },
  },
]
```

**Verify:** No syntax errors, all IDs exist in the respective arrays (`red_bikini` in OUTFITS, `bare_face` in MAKEUPS, `bali_beach_sunset` in SCENES, etc.).

---

## Task 2: Add state and applyPreset function

**File:** `src/App.jsx` — inside the `App()` component

**Step 1:** Add active preset state after the existing state declarations:

```jsx
const [activePresetId, setActivePresetId] = useState(null)
```

**Step 2:** Add `applyPreset` function after the `randomize` function:

```jsx
function applyPreset(preset) {
  const v = preset.values
  setOutfitId(v.outfitId)
  setMakeupId(v.makeupId)
  setSceneId(v.sceneId)
  setPoseId(v.poseId)
  setCameraId(v.cameraId)
  setHairstyleId(v.hairstyleId)
  setShotTypeId(v.shotTypeId)
  setExpressionId(v.expressionId)
  setEyeDirectionId(v.eyeDirectionId)
  setEnergyId(v.energyId)
  setLightingId(v.lightingId)
  setMoodId(v.moodId)
  setOutfitOn(v.outfitOn)
  setMakeupOn(v.makeupOn)
  setSceneOn(v.sceneOn)
  setPoseOn(v.poseOn)
  setCameraOn(v.cameraOn)
  setHairstyleOn(v.hairstyleOn)
  setShotTypeOn(v.shotTypeOn)
  setExpressionOn(v.expressionOn)
  setEyeDirectionOn(v.eyeDirectionOn)
  setEnergyOn(v.energyOn)
  setLightingOn(v.lightingOn)
  setMoodOn(v.moodOn)
  setActivePresetId(preset.id)
}
```

**Verify:** No missing setters, all state fields covered.

---

## Task 3: Add preset cards to the nav JSX

**File:** `src/App.jsx` — inside the `<nav>` element in the return JSX

Add preset cards **before** the `{CATS.map(...)}` block:

```jsx
{/* Presets */}
{PRESETS.map(preset => {
  const isActive = preset.id === activePresetId
  return (
    <button
      key={preset.id}
      onClick={() => applyPreset(preset)}
      className={`w-full text-left px-4 py-2.5 flex items-start gap-2.5 transition-colors duration-75 cursor-pointer ${
        isActive ? 'bg-gray-50 border-l-2 border-gray-900' : 'hover:bg-gray-50 border-l-2 border-transparent'
      }`}
    >
      <span className="text-base leading-none mt-0.5">{preset.emoji}</span>
      <div className="min-w-0">
        <p className={`text-xs font-semibold truncate ${isActive ? 'text-gray-900' : 'text-gray-700'}`}>{preset.label}</p>
        <p className="text-xs text-gray-400 truncate mt-0.5">{preset.desc}</p>
      </div>
    </button>
  )
})}

{/* Divider */}
<div className="mx-4 my-2 border-t border-gray-100" />
```

**Verify:** Preset cards render above the divider, categories render below. Active preset shows left accent border.

---

## Task 4: Smoke test

```bash
npm run dev
```

Verify:
- [ ] 3 preset cards appear at top of left nav above divider
- [ ] Clicking "Beach Holiday" sets all fields to bikini/beach/bareface/golden hour
- [ ] Clicking "OOTD" sets all fields to denim/mirror/selfie/ring light
- [ ] Clicking "Podcast" sets all fields to studio/talking/warm
- [ ] Active preset shows left accent border highlight
- [ ] Prompt output reflects preset selections correctly
- [ ] Modifying any category option still works normally after preset applied

```bash
npm run lint
```

Expected: no errors.
