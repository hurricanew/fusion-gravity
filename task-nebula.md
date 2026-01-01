# 🌟 Mission: Architect the Stellar Nebula
**Project:** Cosmic Architect – Stage 1  
**Phase:** Stellar Nebula → Protostar Formation (0–50 Million Years)

---

## 🎯 Objective
Visually represent the **birth of the Sun** from a rotating molecular cloud using a **GPU-accelerated particle system**.

This stage focuses on:
- A **cold, diffuse nebula**
- A **dense central core**
- **Slow rotation** from angular momentum
- A **gradual gravitational collapse** (visual approximation)

> ⚠️ This is a **scientific visualisation**, not a full physics simulation.

---

## 🧠 Scientific Guardrails
- ✔ Nebula = gas + dust (mostly hydrogen & helium)
- ✔ Higher density near the center (protostar seed)
- ✔ Rotation conserved during collapse
- ❌ No fusion or bright Sun yet

---

## 🛠️ Technical Requirements
- **Framework:** Three.js (R170+)
- **Rendering:** BufferGeometry + Points
- **Controls:** OrbitControls
- ❌ Remove matter.js

---

## 🎨 Visual Design Goals
- Volumetric, translucent gas cloud
- Soft glow via additive blending
- Dense but cloud-like core
- Calm, slow cosmic motion

---

## 🧩 Implementation Checklist

### 1️⃣ Scene Initialization
- Black background (`#020207`)
- PerspectiveCamera (FOV 75)
- OrbitControls enabled

### 2️⃣ Primordial Dust Generation
- 20,000 particles
- Gaussian distribution centered at (0,0,0)

### 3️⃣ Cosmic Color Palette
- Deep Purple: `0x4b0082`
- Stellar Blue: `0x1e90ff`
- Dust Brown: `0x8b4513`

### 4️⃣ Material & Shading
- PointsMaterial
- Soft circular sprite texture
- Additive blending
- Opacity ≈ 0.1
- Depth write disabled

### 5️⃣ Birth Motion
- Slow Y-axis rotation
- Gradual inward collapse (visual gravity)

---

## 🚩 Verification
- Runs in Chrome
- No Z-fighting
- Nebula remains cloud-like
- 10-second rotation recording

---

## 🎥 Output
YouTube: **Cosmic Architect – Baby Sun**

---

## 🧭 Next Stages
- Stage 2: Protoplanetary Disc
- Stage 3: Protostar Heating
- Stage 4: Fusion Ignition
