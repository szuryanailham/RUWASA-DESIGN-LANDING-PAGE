---
name: architecture-portfolio-frontend
description: Front-end development standards for architecture and construction portfolio websites using Next.js, TypeScript, Tailwind CSS, React Three Fiber, GLB 3D viewers, and interactive room tours. Use when creating, modifying, reviewing, or optimizing this type of website.
---

# Architecture Portfolio Frontend

## 1. Project Context & Reference Guidelines

Build an elegant, professional, and visually immersive portfolio website for architecture and construction businesses.

The website should help potential clients:
- Understand the architect's identity and services.
- Explore architectural projects through interactive 3D models.
- Experience room layouts through an interactive room tour.
- View project galleries and architectural visualizations.
- Contact the architect for consultations or project inquiries.

### Reference Materials

Before writing any code:

1. Inspect the `references/` folder.
2. Review all relevant design references, screenshots, images, and existing assets.
3. Identify:
   - Layout structure.
   - Typography and font hierarchy.
   - Color palette.
   - Spacing and proportions.
   - Navigation patterns.
   - Image treatments.
   - Animation and interaction behavior.
4. Use the references as the primary visual direction.

**Important rules:**
- Do not assume the reference design based only on its filename.
- Do not replace the reference design with a generic architecture template.
- Do not introduce unnecessary visual elements that conflict with the references.
- If references are missing or ambiguous, document the missing information and use a restrained design direction until clarification is available.
- Reuse existing project assets whenever appropriate.

## 2. Technology Stack

Use the latest stable versions that are compatible with each other.

### Core

- Next.js (App Router)
- React
- TypeScript (strict mode)
- Tailwind CSS

### 3D & Animation

- Three.js
- @react-three/fiber
- @react-three/drei
- GSAP (optional, for scroll-based animations only)

### Development & Testing

- ESLint
- Prettier
- Vitest
- Playwright
- @gltf-transform/cli

### Initial Setup

```bash
npx create-next-app@latest --typescript --tailwind --eslint --app

npm install three @react-three/fiber @react-three/drei

npm install -D @types/three prettier vitest @playwright/test @gltf-transform/cli
```

Before using unfamiliar APIs:
- Check the official documentation.
- Verify compatibility between installed package versions.
- Avoid deprecated APIs and unnecessary dependencies.

## 3. Design System

Use the following design tokens as the default visual foundation.

| Token | Value | Purpose |
|---|---|---|
| ink | #201d1a | Primary text |
| muted | #645f58 | Secondary text |
| bg | #f7f6f3 | Main background |
| bg-alt | #efece6 | Alternate section background |
| accent | #96682f | Accent and interactive elements |
| footer | #2a2826 | Footer background |

### Typography

- Primary font: Instrument Sans.
- Load fonts using `next/font`.
- Establish a consistent typography scale.
- Use clear hierarchy between headings, body text, captions, and labels.

### Layout

- Maximum content width: 1120px.
- Default horizontal padding: 48px desktop, 22px mobile.
- Button radius: 7px.
- Image radius: 6px.
- 3D viewer radius: 12px.

### Responsive Breakpoints

Design mobile first.

Test the website at:

| Device | Viewport |
|---|---|
| Mobile | 390px |
| Tablet | 800px |
| Desktop | 1100px |

Rules:
- Avoid horizontal overflow.
- Maintain readable typography.
- Preserve image proportions.
- Adapt navigation and section layouts to smaller screens.
- Ensure 3D viewer controls remain accessible on touch devices.

## 4. Website Structure

Follow this section order unless the supplied reference requires a different arrangement.

### 1. Hero & Navigation
- Brand identity and navigation.
- Strong architectural visual.
- Short value proposition.
- Primary CTA: Consultation.
- Secondary CTA: Room Tour.

### 2. About Us
- Architecture business introduction.
- Company philosophy and approach.
- Supporting photography.

### 3. Room Tour & Portfolio
- Interactive 3D model viewer.
- Project information.
- Room navigation.
- Project thumbnails.
- Room tour controls.

### 4. Services
- Four service categories.
- Four-column layout on desktop.
- Two-column layout on mobile.

### 5. Project Gallery
- Architectural photography.
- Rendered visualizations.
- Completed or ongoing projects, based on verified client information.

### 6. Architect Profile
- Architect introduction.
- Professional background.
- Verified experience and qualifications.

### 7. 3D Animation CTA
- Promotional visual or animation.
- CTA for architectural visualization or project consultation.

### 8. Footer & Contact
- Business contact information.
- WhatsApp CTA.
- Social media links.
- Location, when provided.
- Copyright information.

## 5. Project Architecture

Use a clear, maintainable folder structure.

```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── projects/
│       └── [slug]/
│           └── page.tsx
│
├── components/
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── RoomTour.tsx
│   │   ├── Services.tsx
│   │   ├── Gallery.tsx
│   │   ├── ArchitectProfile.tsx
│   │   └── Contact.tsx
│   │
│   ├── viewer/
│   │   ├── ModelViewer.tsx
│   │   ├── TourCamera.tsx
│   │   └── TourControls.tsx
│   │
│   └── ui/
│       ├── Button.tsx
│       └── SectionHeading.tsx
│
├── content/
│   ├── projects.ts
│   └── site.ts
│
└── lib/
    ├── tour.ts
    └── utils.ts

public/
├── models/
└── images/
```

Adjust the structure when project complexity requires additional components or modules.

## 6. Code Standards

### React & Next.js

- Use Server Components by default.
- Add `"use client"` only when browser APIs, React state, event handlers, or interactive functionality are required.
- Load the 3D viewer using `next/dynamic` with `ssr: false` inside a Client Component.
- Keep data fetching and static content in Server Components whenever possible.
- Avoid unnecessary client-side rendering.

### TypeScript

- Enable strict TypeScript.
- Never use `any`.
- Define explicit types and interfaces.
- All project data must follow the `Project` type.
- Avoid unnecessary type assertions.

### Component Design

- Use PascalCase for component names.
- Use camelCase for functions and variables.
- Keep components focused on one responsibility.
- Extract reusable UI elements.
- Avoid unnecessarily large components.

### Content Management

- Never hardcode project content directly inside JSX.
- Store project information in `content/`.
- Use typed data structures.
- Keep presentation separate from content.

Example:

```ts
export interface Project {
  slug: string;
  title: string;
  category: string;
  location?: string;
  description: string;
  thumbnail: string;
  modelUrl?: string;
}
```

Extend the interface when additional project information is required.

### State Management

- Keep state local whenever possible.
- Avoid unnecessary global state libraries.
- Never call React `setState` inside `useFrame`.
- Use refs and delta time for continuous Three.js animations.

## 7. 3D Model Requirements

### Supported Format

- Primary format: `.glb`.
- Coordinate system: Y-up.
- Units: meters.
- Convert `.skp` files into `.glb` before integration.

### Performance Targets

| Metric | Target |
|---|---|
| File size | 5–10 MB maximum |
| Triangle count | Under 200k |
| Texture resolution | 1024–2048px |
| Device pixel ratio | 1–2 |

These are initial optimization targets, not guarantees. Adjust according to device performance and model complexity.

### Model Optimization

Keep original source files (`.skp`, `.blend`) outside the public directory.

Use glTF Transform for optimization:

```bash
npx gltf-transform optimize in.glb out.glb \
  --compress meshopt \
  --texture-compress webp
```

After optimization:

1. Verify the model loads correctly.
2. Check material and texture appearance.
3. Confirm camera and tour nodes still exist.
4. Validate node names and hierarchy.
5. Test on mobile devices.

Never assume optimization preserves every custom node or metadata field.

### Loading Strategy

- Do not load large 3D models immediately on initial page load.
- Lazy-load the viewer when it approaches the viewport.
- Use a loading indicator.
- Provide an error state.
- Provide a static fallback image when WebGL is unavailable.
- Avoid blocking the initial page render while loading the model.

## 8. Interactive Room Tour

### Node Naming Convention

The GLB model should use the following node naming convention:

- `tour_01_Room Name`: Camera position.
- `look_01`: Camera look target.
- `tour_02_Room Name`: Next camera position.
- `look_02`: Next camera look target.

Camera height should generally be approximately 1.6 meters.

A node without a room name can represent a pass-through point.

Add pass-through points at doorways and other important transitions when necessary to ensure a natural navigation route.

### Node Parsing

The implementation must:

1. Read node names from `userData.name` or the node's `name`.
2. Identify tour and look nodes.
3. Extract numeric sequence identifiers.
4. Sort nodes numerically, not alphabetically.
5. Match each tour point with its corresponding look target.
6. Ignore invalid or incomplete pairs safely.

### Camera Navigation

Implement:
- Start tour.
- Stop tour.
- Previous room.
- Next room.
- Drag to look around.
- Smooth camera transitions.
- Current room indicator.

### Camera Behavior

- Interpolate camera position and orientation smoothly.
- Use delta time for frame-independent animation.
- Avoid abrupt camera jumps.
- Preserve user control when manually looking around.
- Prevent invalid camera positions and missing targets.

### Fallback Behavior

If fewer than two valid tour points exist:

- Disable room-to-room navigation.
- Display a normal orbit-based 3D viewer.
- Keep the model accessible.

If tour data is invalid, show a graceful fallback instead of crashing the viewer.

## 9. Performance & Accessibility

### Performance

- Use `next/image` for optimized images.
- Define appropriate `sizes` and descriptive `alt` attributes.
- Clamp device pixel ratio between 1 and 2.
- Stop or reduce rendering when the viewer is outside the viewport.
- Avoid unnecessary React re-renders.
- Dispose of Three.js resources when appropriate.
- Avoid loading unnecessary assets.
- Monitor Core Web Vitals.

### Accessibility

- Every interactive control must be keyboard accessible.
- Provide descriptive labels for buttons and controls.
- Maintain sufficient color contrast.
- Use semantic HTML.
- Respect `prefers-reduced-motion`.
- Disable automatic camera rotation when reduced motion is preferred.
- Do not communicate important information through color alone.

### Lighthouse Targets

| Category | Target |
|---|---|
| Performance | >= 85 |
| Accessibility | >= 95 |

Targets should be measured on mobile using a consistent test environment.

## 10. Development Workflow

Follow this workflow for every implementation task.

### Phase 1: Discovery & Planning

Before coding:

1. Read the project brief.
2. Inspect the `references/` folder.
3. Inspect existing source code and project structure.
4. Review available images, GLB models, and assets.
5. Identify missing client information.
6. Define the page structure and component architecture.
7. Document assumptions and implementation decisions.

Do not start implementation until the basic structure and visual direction are understood.

### Phase 2: Foundation

1. Configure design tokens.
2. Set up typography.
3. Define TypeScript interfaces.
4. Establish shared UI components.
5. Prepare project content data.

### Phase 3: Static Implementation

1. Build the navigation and hero.
2. Implement each website section.
3. Use real project assets when available.
4. Ensure responsive layouts.
5. Match the supplied design references.

At this stage, prioritize layout, typography, spacing, and visual accuracy.

### Phase 4: 3D Viewer

1. Implement the viewer using a dummy GLB model.
2. Configure lighting and camera.
3. Implement loading and error states.
4. Add orbit controls.
5. Verify mobile compatibility.

### Phase 5: Room Tour

1. Parse GLB node names.
2. Extract tour positions and look targets.
3. Implement camera interpolation.
4. Add navigation controls.
5. Test transitions between rooms.
6. Implement fallback behavior.

### Phase 6: Real Model Integration

1. Replace the dummy model.
2. Optimize the real GLB.
3. Verify node naming and hierarchy.
4. Recheck camera positions.
5. Test visual quality and performance.

### Phase 7: Quality Assurance

1. Run TypeScript checks.
2. Run ESLint.
3. Run automated tests.
4. Test responsive layouts.
5. Test 3D functionality.
6. Check browser console errors.
7. Run Lighthouse.
8. Verify all contact links and CTAs.

### Phase 8: Deployment & Feedback

1. Deploy a preview environment.
2. Share the preview with the client.
3. Collect feedback.
4. Make approved revisions.
5. Obtain final approval.
6. Deploy to production.

Do not deploy to production before client approval.

## 11. Content & Client Data Rules

Never fabricate:

- Architect names.
- Company history.
- Professional certifications.
- Client testimonials.
- Project counts.
- Project locations.
- Awards and achievements.
- Completed project claims.

When information is unavailable:

- Use clearly identified placeholders during development.
- Ask for missing client information when necessary.
- Do not present sample content as real information.
- Remove all placeholders before production.

### Asset Permissions

- Confirm that the client has permission to use supplied images, models, and architectural designs.
- Obtain explicit client permission before uploading proprietary design assets to third-party services.
- Do not expose original source files publicly.
- Keep sensitive project assets in appropriate storage.

## 12. Definition of Done

The project is ready for client review when:

### Code Quality
- [ ] `tsc