# Mobile Drawer Menu Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the mobile/tablet dropdown menu with an animated slide-in drawer that includes expandable sections, contact actions, swipe-to-close, and full accessibility support.

**Architecture:** A React Portal renders the drawer at document body level to avoid header clipping. Framer Motion handles animations (slide-in, staggered links, swipe gesture). Custom hooks manage focus trapping and scroll locking. The drawer is only visible below 1024px.

**Tech Stack:** React 18, Framer Motion (already in project), Tailwind CSS 3, Lucide React icons

**Spec:** `docs/superpowers/specs/2025-01-25-mobile-drawer-menu-design.md`

## Global Constraints

- Must work below 1024px breakpoint (mobile and tablet), desktop navigation unchanged
- Use existing theme variables (mint, navy, navy-2, paper, text-ink, etc.)
- Use existing navigation configuration from `src/config/navigation`
- Use existing Framer Motion only; no new animation libraries
- Respect `prefers-reduced-motion` media query
- Lock body scroll when open and restore position correctly
- 48px minimum tap targets, safe-area padding for iOS
- Device back button closes drawer without extra history entry
- Swipe-to-close must not block vertical scrolling inside drawer
- Close drawer on resize to 1024px or wider

## Review Focus

- Device back button: pressing back when drawer is open should close it without adding history entry, and pressing back when drawer is closed should behave normally
- Link tap sequence: tapping a nav link should unlock body scroll first, then scroll to section with header offset (72px)
- Resize to desktop: if drawer is open and screen is resized to 1024px+, drawer should close automatically
- Swipe conflict: swiping right near drawer edge should close drawer, but vertical scrolling inside drawer content must still work
- Focus restoration: after closing drawer (by any method), focus must return to the menu button that opened it

---

### Task 1: Create useFocusTrap hook

**Files:**
- Create: `src/hooks/useFocusTrap.ts`

**Interfaces:**
- Consumes: React refs, React lifecycle
- Produces: `useFocusTrap(active: boolean, containerRef: React.RefObject<HTMLElement>) => void`

- [ ] **Step 1: Write the failing test**

```typescript
// Since this is a hook that manages DOM behavior, we'll verify it manually by testing focus behavior
// No automated test file - manual verification in Task 5
```

- [ ] **Step 2: Implement `useFocusTrap` hook in `src/hooks/useFocusTrap.ts`**

Hook signature: `useFocusTrap(active: boolean, containerRef: React.RefObject<HTMLElement>) => void`

Implementation approach:
- When `active` is true, trap focus within the container element
- On mount, save the element that had focus before trap activates
- Use `keydown` listener for Tab and Shift+Tab to cycle focus within container
- Focus the first focusable element in the container (or a specific element if provided)
- On unmount or when `active` becomes false, restore focus to the saved element
- Focusable elements: buttons, links, inputs with `tabindex >= 0`

- [ ] **Step 3: Verify the hook compiles**

Run: `npm run typecheck`
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add src/hooks/useFocusTrap.ts
git commit -m "feat: add useFocusTrap hook for accessibility"
```

### Task 2: Create useScrollLock hook

**Files:**
- Create: `src/hooks/useScrollLock.ts`

**Interfaces:**
- Consumes: React state
- Produces: `useScrollLock(locked: boolean) => void`

- [ ] **Step 1: Write the failing test**

```typescript
// Manual verification - hook manages document.body.style.overflow
// No automated test file
```

- [ ] **Step 2: Implement `useScrollLock` hook in `src/hooks/useScrollLock.ts`**

Hook signature: `useScrollLock(locked: boolean) => void`

Implementation approach:
- When `locked` becomes true: save current scroll position (`window.scrollY`), set `document.body.style.overflow = 'hidden'`, set `document.body.style.position = 'fixed'`, set `document.body.style.top = '-${scrollY}px'`
- When `locked` becomes false: restore `document.body.style.overflow = ''`, restore `document.body.style.position = ''`, restore `document.body.style.top = ''`, restore scroll position using `window.scrollTo(0, savedScrollY)`
- Handle cleanup on unmount: restore scroll position if still locked

- [ ] **Step 3: Verify the hook compiles**

Run: `npm run typecheck`
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add src/hooks/useScrollLock.ts
git commit -m "feat: add useScrollLock hook for body scroll management"
```

### Task 3: Create MobileDrawer component

**Files:**
- Create: `src/components/layout/MobileDrawer.tsx`

**Interfaces:**
- Consumes: `navLinks` from `src/config/navigation`, `services` from `src/config/services`, `products` from `src/config/products`, `company` from `src/config/company`, `useFocusTrap` from Task 1, `useScrollLock` from Task 2, `useActiveSection` from existing hooks, `usePrefersReducedMotion` from existing hooks
- Produces: `<MobileDrawer open={boolean} onClose={() => void} />`

- [ ] **Step 1: Write the failing test**

```typescript
// Manual verification - component renders correctly with open/close states
// No automated test file
```

- [ ] **Step 2: Implement `MobileDrawer` component in `src/components/layout/MobileDrawer.tsx`**

Component signature: `MobileDrawer({ open, onClose }: { open: boolean; onClose: () => void }) => JSX.Element`

Implementation approach:
- Use React Portal to render at `document.body`
- Backdrop: fixed inset-0, backdrop-blur-md, bg-black/40 (light) or bg-black/60 (dark), z-50
- Drawer panel: fixed right-0 top-0 bottom-0, w-[86%] max-w-[380px], rounded-l-lg, z-50, bg-paper (light) or bg-brand-navy-2 (dark)
- Header: h-[72px], flex items-center justify-between px-4, border-b border-ink/10 (light) or border-white/10 (dark)
  - Logo component (variant="light")
  - ThemeToggle component
  - Close button (X icon, h-10 w-10, rounded-full, tap target 48px)
- Content: flex-1 overflow-y-auto, overscroll-behavior-contain, pb-safe-bottom-6
  - Nav links: each with icon (from navLinks.icon), label, sliding active indicator (mint-500, animate with Framer Motion)
  - Expandable Services section: accordion, initially collapsed, expand with Framer Motion height animation, items from services config
  - Expandable Products section: accordion, initially collapsed, expand with Framer Motion height animation, items from products config
- Footer: border-t border-ink/10 (light) or border-white/10 (dark), p-4
  - "Talk to Our Team" button (btn-primary, w-full, links to #contact)
  - Contact actions row: Call (phone icon, tel: company.phoneHref), WhatsApp (wa.me link), Email (mailto: if exists)
- Animation with Framer Motion:
  - Drawer: initial={{ x: '100%' }}, animate={{ x: open ? 0 : '100%' }}, transition={{ duration: 0.35, ease: 'easeOut' }}
  - Links: staggered animation with delay index * 0.05
  - Reduced motion: if prefersReducedMotion, duration: 0
- Swipe-to-close: drag="x", dragConstraints={{ left: 0, right: '100%' }}, onDragEnd: if dragged > 30% width, call onClose
- useFocusTrap: activate when open, containerRef on drawer panel
- useScrollLock: activate when open
- Close handlers: backdrop onClick, Escape key, link onClick (unlock scroll first, then navigate), close button onClick
- Resize handler: close if window.innerWidth >= 1024

- [ ] **Step 3: Verify the component compiles**

Run: `npm run typecheck`
Expected: PASS

- [ ] **Step 4: Commit**

```bash
git add src/components/layout/MobileDrawer.tsx
git commit -m "feat: add MobileDrawer component with animations and accessibility"
```

### Task 4: Update Header to use MobileDrawer

**Files:**
- Modify: `src/components/layout/Header.tsx`

**Interfaces:**
- Consumes: `MobileDrawer` from Task 3
- Produces: Updated Header component with drawer integration

- [ ] **Step 1: Remove existing mobile dropdown code**

Remove lines 90-131 (the AnimatePresence block with the current mobile menu dropdown)

- [ ] **Step 2: Add MobileDrawer import and usage**

Add import: `import { MobileDrawer } from './MobileDrawer'`

Add after the header nav element (before closing header tag):
```tsx
<MobileDrawer open={open} onClose={() => setOpen(false)} />
```

- [ ] **Step 3: Add device back button handler**

Add useEffect that listens to `popstate` event:
- When drawer is open and popstate fires, prevent default and close drawer
- When drawer closes normally, do not push history state (no extra entry)

- [ ] **Step 4: Update menu button to support icon morph**

Update menu button to use Framer Motion for icon morph:
- Replace static icon switch with AnimatePresence
- Menu icon morphs to X icon with scale and rotate animation

- [ ] **Step 5: Verify the component compiles**

Run: `npm run typecheck`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/components/layout/Header.tsx
git commit -m "feat: integrate MobileDrawer into Header, replace dropdown"
```

### Task 5: Testing and verification

**Files:**
- No file creation, manual testing

**Interfaces:**
- Consumes: Complete implementation from Tasks 1-4
- Produces: Test report

- [ ] **Step 1: Run typecheck and lint**

Run: `npm run typecheck && npm run lint`
Expected: PASS

- [ ] **Step 2: Run build**

Run: `npm run build`
Expected: PASS

- [ ] **Step 3: Start dev server**

Run: `npm run dev`
Expected: Server starts successfully

- [ ] **Step 4: Test at 360px viewport (small mobile)**

Manual test checklist:
- Drawer opens when menu button tapped
- Drawer width is 86% of viewport
- Left edge is rounded
- Backdrop is dimmed and blurred
- All links are visible with icons
- Services section expands/collapses correctly
- Products section expands/collapses correctly
- Footer contact actions are present
- Tap targets are at least 48px
- Swipe right closes drawer
- Vertical scrolling inside drawer works
- Tapping a link closes drawer and scrolls to section with header offset
- Escape key closes drawer
- Backdrop tap closes drawer
- Focus is trapped inside drawer when open
- Focus returns to menu button after closing
- Body scroll is locked when drawer is open
- Scroll position is restored after closing
- Reduced motion removes animations

- [ ] **Step 5: Test at 390px viewport (large mobile)**

Same checklist as Step 4

- [ ] **Step 6: Test at 768px viewport (tablet)**

Same checklist as Step 4, plus:
- Verify drawer is still visible (below 1024px breakpoint)

- [ ] **Step 7: Test light theme**

- [ ] **Step 8: Test dark theme**

- [ ] **Step 9: Test device back button**

- Drawer open: press back → drawer closes, no history entry added
- Drawer closed: press back → normal browser back behavior

- [ ] **Step 10: Test resize to desktop**

- Open drawer on mobile
- Resize browser to 1024px or wider
- Verify drawer closes automatically
- Verify desktop navigation is unchanged

- [ ] **Step 11: Test desktop navigation unchanged**

- At 1024px and wider, verify desktop nav works exactly as before
- No drawer should appear
- Menu button should not be visible

- [ ] **Step 12: Report test results**

Document what was tested and any issues found. Report specifically:
- Any viewport or theme combination that failed
- Any behavior that didn't match the spec
- What couldn't be verified (e.g., device back button on desktop, specific iOS safe-area behavior)

- [ ] **Step 13: Final commit if any fixes needed**

If fixes were made during testing:
```bash
git add .
git commit -m "fix: address testing findings for mobile drawer"
```

Otherwise, no commit needed.
