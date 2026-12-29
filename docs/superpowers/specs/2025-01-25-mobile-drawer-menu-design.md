# Mobile Drawer Menu Design

## Intent

Upgrade the mobile and tablet navigation (below 1024px) from a dropdown menu to an animated slide-in drawer that provides a more sophisticated, app-like navigation experience. The drawer should feel premium and native while maintaining consistency with the existing design system.

## Goals

- Replace the current vertical dropdown with a side drawer that slides in from the right
- Provide expandable sections for Services and Products using existing configuration data
- Add quick contact actions (Call, WhatsApp, Email) pinned at the bottom
- Implement smooth animations including swipe-to-close gesture
- Ensure full accessibility: focus trap, keyboard navigation, reduced motion support
- Maintain all existing functionality: logo, theme toggle, "Talk to Our Team" CTA
- Keep desktop navigation unchanged

## Non-Goals

- Do not modify desktop navigation (1024px and above)
- Do not change the navigation configuration data structure
- Do not add features beyond what's specified (e.g., search, user accounts)

## Anti-Goals

- Breaking the existing scroll position restoration when closing the drawer
- Drawer being clipped by the header's backdrop blur
- Focus getting trapped in the wrong element after closing
- Swipe gesture feeling sluggish or unresponsive

## Constraints

- Must work below 1024px breakpoint (mobile and tablet)
- Must use existing theme variables (mint, navy, navy-2, paper, etc.)
- Must use existing navigation configuration from `src/config/navigation`
- Must respect `prefers-reduced-motion` media query
- Must be accessible: ARIA attributes, keyboard navigation, focus management
- Must lock body scroll when open and restore position correctly
- Must render outside the transformed header to avoid clipping

## Approaches Considered

1. **Framer Motion drawer with portal**: Use Framer Motion for animations and React Portal to render the drawer at document body level to avoid header clipping. Pros: existing library, smooth animations, portal solves clipping. Cons: Portal adds complexity, need to manage focus trap manually.

2. **CSS transition drawer with conditional render**: Use CSS transitions for animations and render the drawer in a fixed overlay div outside the header's transform context. Pros: simpler, no portal needed, lighter weight. Cons: less sophisticated animation control, swipe gesture needs manual implementation.

3. **Existing dropdown enhancement**: Keep the dropdown but add animations and expandable sections. Pros: minimal change. Cons: doesn't meet the slide-in drawer requirement, doesn't feel as premium.

**Selected approach**: Approach 1 - Framer Motion with React Portal. This provides the best animation quality and the portal ensures the drawer isn't clipped by the header's backdrop blur transformation. We'll use `framer-motion` for the slide-in animation, staggered link reveals, and swipe gesture. A React Portal will render the drawer at the document body level. We'll implement a custom focus trap hook for accessibility.

## Implementation Details

### Layout Structure

```
<Header (fixed)>
  <nav>...</nav>
  <MenuButton />
</Header>

<Portal to={document.body}>
  <DrawerOverlay>
    <Backdrop onClick={close} />
    <DrawerPanel>
      <DrawerHeader>
        <Logo />
        <ThemeToggle />
        <CloseButton />
      </DrawerHeader>
      <DrawerContent>
        <NavLinks />
        <ExpandableSection title="Services" items={services} />
        <ExpandableSection title="Products" items={products} />
      </DrawerContent>
      <DrawerFooter>
        <TalkToOurTeamButton />
        <ContactActions (Call, WhatsApp, Email) />
      </DrawerFooter>
    </DrawerPanel>
  </DrawerOverlay>
</Portal>
```

### Dimensions and Styling

- Drawer width: 86% of viewport, max 380px
- Left edge: rounded-lg (12px radius)
- Backdrop: dimmed (rgba(0,0,0,0.4) in light, rgba(0,0,0,0.6) in dark) with backdrop-blur-md
- Header height: 72px (matching current header)
- Footer: pinned at bottom with border-top
- Tap targets: minimum 48px height
- Safe-area padding: pb-safe-bottom-6 for iOS devices

### Animation Timing

- Drawer slide-in: 350ms ease-out
- Link stagger: 50ms per item
- Menu icon morph: 300ms ease-in-out
- Swipe gesture: follows finger, snap threshold at 30% of drawer width
- Reduced motion: instant (0ms) for slide, no stagger

### Swipe-to-Close

- Use Framer Motion's `drag` prop on the drawer panel
- Drag constraints: x: 0 to drawerWidth
- On drag end: if dragged past 30% width, close; else snap back
- Visual feedback: opacity reduces as drawer is dragged right

### Focus Management

- When drawer opens: trap focus within drawer
- Initial focus: Close button (first interactive element)
- Focus order: Close button → nav links → expandable sections → footer actions
- When drawer closes: return focus to menu button
- Use `useFocusTrap` custom hook implementing standard pattern

### Scroll Lock

- When drawer opens: set `document.body.style.overflow = 'hidden'`, save scroll position
- When drawer closes: restore `document.body.style.overflow = ''`, restore scroll position
- Handle iOS rubber-band scrolling with `overscroll-behavior: contain`

### Expandable Sections

- Services and Products as accordion-style expand/collapse
- Initially collapsed
- On tap: expand with Framer Motion height animation
- Each item: icon + label, links to the specific section
- Use existing data from `src/config/services` and `src/config/products`

### Active Section Indicator

- Use existing `useActiveSection` hook
- Show sliding indicator (mint green bar) on the link for the section in view
- Indicator animates with Framer Motion when active section changes

### Contact Actions

- "Talk to Our Team": primary button, links to #contact
- Call: phone icon, tel: link to company phone
- WhatsApp: message icon, wa.me link to company WhatsApp
- Email: mail icon, mailto: link (if email exists in config)

### Theme Support

- Light mode: drawer bg-paper, text-ink, border-ink/10
- Dark mode: drawer bg-brand-navy-2, text-slate-200, border-white/10
- Backdrop: transparent black with different opacity per theme
- Active indicator: mint-500 color

### Reduced Motion

- Detect with `usePrefersReducedMotion` hook
- If reduced: remove slide animation (instant open/close), remove stagger
- Keep all functionality intact

### Testing Viewports

- 360px (small mobile)
- 390px (large mobile)
- 768px (tablet, just below 1024px breakpoint)
- Test both light and dark themes
- Verify: drawer width, rounded edge, spacing, tap targets, scrollability

## Files to Modify

- `src/components/layout/Header.tsx` - Replace dropdown with drawer logic
- `src/components/layout/MobileDrawer.tsx` - New component for the drawer
- `src/hooks/useFocusTrap.ts` - New hook for focus management
- `src/hooks/useSwipeToClose.ts` - New hook for swipe gesture (optional, can use Framer Motion directly)

## What's Left to the Builder

- Implement the drawer component with Framer Motion animations
- Create the focus trap hook
- Wire up expandable sections with existing config data
- Implement swipe-to-close gesture
- Test at specified viewports and report any issues
- Ensure reduced motion works correctly
- Verify focus trap and scroll lock behavior
