# Squid AI Battle - Website Overhaul Plan

## Objective
Redesign the "Squid AI Battle" application to strictly follow the visual aesthetic of the provided reference image (dark, neon pink, card-based layout) while retaining the "AI Prompt Battle" theming. Fix alignment issues and structure content sections clearly.

## User Requirements
- Use provided assets (`guards.jpg`, `mask-side.jpg`, `neon-mask.jpg`, `hand-square.png`).
- Reference "Squid Game Part-2" tokenomics site style for layout.
- Sections required:
  - Hero (Squid AI Battle title)
  - About Website
  - Working Flow ("How to Survive")
  - Sample Question & Answer
  - Leaderboard Info
  - Player Points / Stats

## Proposed Changes

### 1. Global Styles & Theme (`src/index.css`)
- Ensure backgrounds are predominantly black (`#000000`) or very dark gray (`#0e0e0e`).
- Primary Accent: Neon Pink (`#ed1b76`).
- Secondary Accent: Purple/White gradients for text.
- Font: `Zen Dots` (Headers) and `Montserrat` (Body).
- Utilities: Custom neon glow effects using `box-shadow` and `drop-shadow`.

### 2. Layout Structure (`src/components/Layout.tsx`)
- **Header:**
  - Left: "SQUID AI" branding (Geometric icons + Text).
  - Center: Navigation Links (About, Flow, Leaderboard, etc.).
  - Right: "Player Points" display (if user is logged in/playing) or "Connect" CTA.
  - Fix alignment to be vertically centered.
- **Footer:**
  - 3-column layout (Brand, Links, Stats/Contract/Socials).
  - Add reference-style decorative borders.

### 3. Landing Page Redesign (`src/App.tsx`)
This will be the massive overhaul.

#### Section A: Hero
- **Visual:** Split layout. Left Text, Right Image.
- **Image:** `public/assets/neon-mask.jpg` (The dark hood mask with triangle).
- **Content:** Title "SQUID AI BATTLE", Subtext regarding the AI challenge.
- **CTA:** "Enter Arena" (Pink Button).

#### Section B: About
- **Visual:** Text on Left, Image on Right (`public/assets/mask-side.jpg`).
- **Content:** "What is Squid AI?". Narrative about surviving AI elimination.

#### Section C: How To Survive (Working Flow)
- **Visual:** 3 Cards in a row (Step 1, 2, 3).
- **Style:** Dark cards with pink hover borders.
- **Steps:**
  1. Initialize (Register/Connect).
  2. Analyze (Receive Logic/Puzzle).
  3. Submit (Prompt Engineering).

#### Section D: Sample Challenge
- **Visual:** A "Terminal" or "Game Round" mockup.
- **Content:**
  - Target: "Generate a noir sentence..."
  - Answer: "Analysis of prompt..."
  - Feedback: "PASS" (Green) / "FAIL" (Red).

#### Section E: Leaderboard
- **Visual:** Data Table styling.
- **Columns:** Rank, Player, Score (Points), Status (Alive/Dead).
- **Style:** Transparent backgrounds, high contrast text.

### 4. Component Updates
- **`BattleArena.tsx`:** Ensure it retains the "Terminal" look created in the previous step, but integrated cleanly into the new container.

## step-by-step
1. **Update `App.tsx`**: Implement the new Landing Page sections using the copied assets.
2. **Update `Layout.tsx`**: Fix header alignment and footer visually.
3. **Verify Styles**: Check `index.css` for missing utility classes if any.
4. **Review**: Ensure alignment matches the "wrostly aligned" fix request.
