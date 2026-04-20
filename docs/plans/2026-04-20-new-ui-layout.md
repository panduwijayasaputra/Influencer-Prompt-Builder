# New UI Layout Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Redesign the Photo builder from a 3-panel nav-based layout to a cleaner 4-zone layout: Subject Bar, Presets sidebar, horizontal category tabs + options center, and a dedicated Prompt Output sidebar.

**Architecture:** All changes are in `src/App.jsx` render only — no logic, state, or data changes. The new layout has: (1) sticky header (unchanged), (2) full-width Subject Bar below header, (3) body with 3 columns: left=presets only, center=horizontal tab bar + option grid, right=prompt outputs. MotionBuilder gets the same horizontal tab treatment (no presets column).

**Tech Stack:** React, Tailwind CSS (existing)

---

## Visual Target

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: Logo · [Photo | Motion] · Random                        │
├─────────────────────────────────────────────────────────────────┤
│ Subject Bar: [Name___] [Age▼] [Gender▼] [Nationality▼] [Skin▼]  │
│              [Body▼] [Face▼]                                    │
├──────────────┬──────────────────────────────────┬───────────────┤
│              │ [Shot▼][Expr▼][Outfit▼][Pose▼]…  │               │
│   Presets    │ ──────────────────────────────── │  Prompt       │
│   (list)     │  ○ Option  ○ Option  ● Option   │  Output       │
│              │  ○ Option  ○ Option  ○ Option   │  (right)      │
│              │                                  │               │
└──────────────┴──────────────────────────────────┴───────────────┘
```

---

## Task 1: Add SubjectBar component

**Files:**
- Modify: `src/App.jsx` — add `SubjectBar` function component before `MotionBuilder`

**Step 1: Add the SubjectBar component**

Find the line `function MotionBuilder()` and insert this component immediately before it:

```jsx
function SubjectBar({ subjectName, setSubjectName, subjectAge, setSubjectAge, subjectGenderId, setSubjectGenderId, subjectNationalityId, setSubjectNationalityId, subjectSkinId, setSubjectSkinId, subjectBodyId, setSubjectBodyId, subjectFaceId, setSubjectFaceId }) {
  const selectCls = 'text-xs px-2 py-1.5 border border-gray-200 rounded-md bg-white text-gray-700 focus:outline-none focus:border-gray-400 cursor-pointer'
  return (
    <div className="shrink-0 border-b border-gray-200 bg-white px-5 py-2.5 flex flex-wrap items-end gap-3">
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Name</span>
        <input
          type="text"
          value={subjectName}
          onChange={e => setSubjectName(e.target.value)}
          className="text-xs px-2 py-1.5 border border-gray-200 rounded-md bg-white text-gray-800 focus:outline-none focus:border-gray-400 w-36"
        />
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Age</span>
        <select value={subjectAge} onChange={e => setSubjectAge(Number(e.target.value))} className={selectCls}>
          {SUBJECT_AGES.map(a => <option key={a} value={a}>{a}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Gender</span>
        <select value={subjectGenderId} onChange={e => setSubjectGenderId(e.target.value)} className={selectCls}>
          {SUBJECT_GENDERS.map(g => <option key={g.id} value={g.id}>{g.label}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Nationality</span>
        <select value={subjectNationalityId} onChange={e => setSubjectNationalityId(e.target.value)} className={selectCls}>
          {SUBJECT_NATIONALITIES.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Skin</span>
        <select value={subjectSkinId} onChange={e => setSubjectSkinId(e.target.value)} className={selectCls}>
          {SUBJECT_SKIN_TYPES.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Body</span>
        <select value={subjectBodyId} onChange={e => setSubjectBodyId(e.target.value)} className={selectCls}>
          {SUBJECT_BODY_TYPES.map(b => <option key={b.id} value={b.id}>{b.label}</option>)}
        </select>
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400">Face</span>
        <select value={subjectFaceId} onChange={e => setSubjectFaceId(e.target.value)} className={selectCls}>
          {SUBJECT_FACE_TYPES.map(f => <option key={f.id} value={f.id}>{f.label}</option>)}
        </select>
      </div>
    </div>
  )
}
```

**Step 2: Verify** the component is syntactically valid (no red squiggles in IDE, or run `npm run lint`).

---

## Task 2: Rewrite the Photo tab render in App()

**Files:**
- Modify: `src/App.jsx` — replace the existing `{activeTab === 'photo' && <div ...>` block

**Current structure to replace** (lines ~1541–1757):
```jsx
{activeTab === 'photo' && <div className="flex flex-1 overflow-hidden">
  {/* Panel 1 — category nav */}
  <nav className="w-48 ...">
    {PRESETS.map(...)}  {/* presets */}
    <div ... />         {/* divider */}
    {CATS.map(...)}     {/* category nav with checkboxes */}
  </nav>

  {/* Panel 2 — option buttons */}
  <main className="w-72 ...">
    ...
  </main>

  {/* Panel 3 — outputs */}
  <aside className="flex-1 ...">
    {/* Subject Identity */}
    ...
    <OutputBlock ... />  {/* main */}
    <OutputBlock ... />  {/* negative */}
    <OutputBlock ... />  {/* json */}
  </aside>
</div>}
```

**Replace with the new 4-zone structure:**

```jsx
{activeTab === 'photo' && <>
  {/* Subject Bar */}
  <SubjectBar
    subjectName={subjectName} setSubjectName={setSubjectName}
    subjectAge={subjectAge} setSubjectAge={setSubjectAge}
    subjectGenderId={subjectGenderId} setSubjectGenderId={setSubjectGenderId}
    subjectNationalityId={subjectNationalityId} setSubjectNationalityId={setSubjectNationalityId}
    subjectSkinId={subjectSkinId} setSubjectSkinId={setSubjectSkinId}
    subjectBodyId={subjectBodyId} setSubjectBodyId={setSubjectBodyId}
    subjectFaceId={subjectFaceId} setSubjectFaceId={setSubjectFaceId}
  />

  {/* Body — 3 columns */}
  <div className="flex flex-1 overflow-hidden">

    {/* Left — Presets only */}
    <nav className="w-52 shrink-0 border-r border-gray-200 bg-white flex flex-col overflow-y-auto py-3">
      {PRESETS.map(preset => {
        const isActive = preset.id === activePresetId
        return (
          <button
            key={preset.id}
            onClick={() => applyPreset(preset)}
            className={`w-full text-left px-4 py-2 flex items-start gap-2 transition-colors duration-75 cursor-pointer border-l-2 ${isActive ? 'bg-gray-50 border-gray-900' : 'border-transparent hover:bg-gray-50'}`}
          >
            <span className="text-sm leading-none mt-0.5 shrink-0">{preset.emoji}</span>
            <div className="min-w-0">
              <p className={`text-xs font-semibold truncate ${isActive ? 'text-gray-900' : 'text-gray-700'}`}>{preset.label}</p>
              <p className="text-xs text-gray-400 truncate mt-0.5">{preset.desc}</p>
            </div>
          </button>
        )
      })}
    </nav>

    {/* Center — Horizontal category tabs + option grid */}
    <main className="flex flex-col flex-1 overflow-hidden">
      {/* Category tab bar */}
      <div className="flex overflow-x-auto border-b border-gray-200 bg-white shrink-0">
        {CATS.map(cat => {
          const isActive = cat.key === activeKey
          return (
            <button
              key={cat.key}
              onClick={() => setActiveKey(cat.key)}
              className={`flex flex-col items-start px-4 py-2.5 shrink-0 border-b-2 transition-colors duration-75 cursor-pointer ${
                isActive ? 'border-gray-900 bg-gray-50' : 'border-transparent hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={cat.on}
                  onChange={e => { e.stopPropagation(); cat.toggle() }}
                  onClick={e => e.stopPropagation()}
                  className="w-3 h-3 cursor-pointer accent-gray-900 shrink-0"
                />
                <span className={`text-xs font-semibold whitespace-nowrap ${isActive ? 'text-gray-900' : cat.on ? 'text-gray-700' : 'text-gray-300'}`}>
                  {cat.label}
                </span>
              </div>
              {cat.on && (
                <span className="text-xs text-gray-400 truncate max-w-28 mt-0.5 pl-[18px]">{cat.current.label}</span>
              )}
            </button>
          )
        })}
      </div>

      {/* Option grid */}
      <div className="flex-1 overflow-y-auto px-5 py-5">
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
        {activeCat.secondaryOptions && (
          <div style={{ marginTop: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <input type="checkbox" checked={activeCat.secondaryOn} onChange={activeCat.secondaryToggle} style={{ cursor: 'pointer' }} />
              <span style={{ fontSize: 11, fontWeight: 600, color: '#6b7280' }}>{activeCat.secondaryLabel}</span>
            </div>
            <select
              value={activeCat.secondaryValue}
              onChange={e => activeCat.secondarySet(e.target.value)}
              className="w-full text-sm px-3 py-1.5 rounded-md border border-gray-200 bg-white text-gray-700 cursor-pointer focus:outline-none focus:border-gray-400"
            >
              {activeCat.secondaryOptions.map(o => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          </div>
        )}
      </div>
    </main>

    {/* Right — Prompt output */}
    <aside className="w-80 shrink-0 border-l border-gray-200 bg-white flex flex-col gap-5 p-5 overflow-y-auto">
      <OutputBlock label="Main Prompt"     value={mainPrompt}     copied={copiedMain} onCopy={() => copy(mainPrompt,     setCopiedMain)} />
      <OutputBlock label="Negative Prompt" value={negativePrompt} copied={copiedNeg}  onCopy={() => copy(negativePrompt, setCopiedNeg)}  />
      <OutputBlock
        label="Modular JSON"
        value={JSON.stringify(buildModularJSON({ outfit, makeup, scene, pose, camera, hairstyle, shotType, expression, eyeDirection, energy, lighting, mood, outfitOn, makeupOn, sceneOn, poseOn, cameraOn, hairstyleOn, shotTypeOn, expressionOn, eyeDirectionOn, energyOn, lightingOn, moodOn }), null, 2)}
        copied={copiedJson}
        onCopy={() => copy(JSON.stringify(buildModularJSON({ outfit, makeup, scene, pose, camera, hairstyle, shotType, expression, eyeDirection, energy, lighting, mood, outfitOn, makeupOn, sceneOn, poseOn, cameraOn, hairstyleOn, shotTypeOn, expressionOn, eyeDirectionOn, energyOn, lightingOn, moodOn }), null, 2), setCopiedJson)}
      />
    </aside>

  </div>
</>}
```

**Step 2: Verify** the app renders — check:
- [ ] Photo tab shows Subject Bar at top
- [ ] Left column shows Presets only
- [ ] Center shows horizontal scrollable tab bar + options below
- [ ] Right column shows prompts only
- [ ] Category checkboxes still toggle on/off
- [ ] Clicking a preset applies it

---

## Task 3: Update MotionBuilder to use horizontal tabs

**Files:**
- Modify: `src/App.jsx` — update the `MotionBuilder` component's return JSX only

**Current MotionBuilder structure:**
```jsx
return (
  <div className="flex flex-1 overflow-hidden">
    {/* Panel 1 — category nav (vertical, w-48) */}
    <nav ...>
      {CATS.map(cat => ( <button ...> label + current </button> ))}
    </nav>
    {/* Panel 2 — option buttons (w-72) */}
    <main ...>
      {activeCat.options.map(o => ( <button ...> </button> ))}
    </main>
    {/* Panel 3 — output (flex-1) */}
    <aside ...>
      <OutputBlock ... />
    </aside>
  </div>
)
```

**Replace with:**
```jsx
return (
  <div className="flex flex-col flex-1 overflow-hidden">
    {/* Horizontal category tab bar */}
    <div className="flex overflow-x-auto border-b border-gray-200 bg-white shrink-0">
      {CATS.map(cat => {
        const isActive = cat.key === activeKey
        return (
          <button
            key={cat.key}
            onClick={() => setActiveKey(cat.key)}
            className={`flex flex-col items-start px-4 py-2.5 shrink-0 border-b-2 transition-colors duration-75 cursor-pointer ${
              isActive ? 'border-gray-900 bg-gray-50' : 'border-transparent hover:bg-gray-50'
            }`}
          >
            <span className={`text-xs font-semibold whitespace-nowrap ${isActive ? 'text-gray-900' : 'text-gray-700'}`}>
              {cat.label}
            </span>
            <span className="text-xs text-gray-400 truncate max-w-28 mt-0.5">{cat.current.label}</span>
          </button>
        )
      })}
    </div>

    {/* Body — options left, output right */}
    <div className="flex flex-1 overflow-hidden">
      {/* Option grid */}
      <main className="flex-1 overflow-y-auto px-5 py-5">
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

      {/* Output */}
      <aside className="w-80 shrink-0 border-l border-gray-200 bg-white flex flex-col gap-5 p-5 overflow-y-auto">
        <OutputBlock label="Motion Prompt" value={motionPrompt} copied={copied} onCopy={copyPrompt} />
      </aside>
    </div>
  </div>
)
```

**Step 2: Verify** the Motion tab:
- [ ] Horizontal tab bar shows all 18 categories
- [ ] Clicking a tab switches options
- [ ] Output panel on the right always visible

---

## Task 4: Smoke test

**Step 1:** Run dev server:
```bash
npm run dev
```

**Step 2:** Manual verify checklist:
- [ ] Subject Bar visible between header and body
- [ ] Editing Subject fields updates the Main Prompt
- [ ] Left sidebar shows presets only, clicking a preset applies it
- [ ] Horizontal category tab bar scrolls horizontally when narrow
- [ ] Checkboxes in tab bar enable/disable that category
- [ ] Switching tabs shows correct options
- [ ] Prompt output always visible in right panel
- [ ] Motion tab: horizontal tabs + output panel work
- [ ] Random button still works

**Step 3:** Run lint:
```bash
npm run lint
```
Expected: no errors.

---

## Execution Handoff

Plan saved. Two execution options:

**1. Subagent-Driven (this session)** — fresh subagent per task, review between tasks, fast iteration

**2. Parallel Session (separate)** — open new session with executing-plans, batch execution with checkpoints

Which approach?
