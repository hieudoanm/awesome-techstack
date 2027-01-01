# React — common interview questions

**Q: When does a component re-render?**
When its own state changes, when its parent re-renders (regardless of whether props changed), or when consumed context changes. "Props changed" is not itself the trigger — a subtlety most candidates miss. `React.memo` opt-out requires shallow-equal props, hence referential stability concerns.

**Q: Why keys in lists?**
Keys give elements stable identity across renders so reconciliation can match old and new correctly. Index keys break when lists reorder — state attaches to the wrong item and DOM nodes get unnecessarily recreated. Stable unique IDs only.

**Q: `useEffect` — what is it actually for?**
Synchronizing with external systems: subscriptions, timers, DOM manipulation, non-React widgets. Not for derived state (compute it during render), not for responding to user events (handle them in handlers), not usually for data fetching (use a server-state library). Most useEffect usage in junior code is unnecessary — knowing the "you might not need an effect" patterns is senior signal.

**Q: Controlled vs uncontrolled components?**
Controlled: form state lives in React state, inputs are driven by it — full control, validation, formatting. Uncontrolled: the DOM owns the state, read via refs on submit — simpler for simple forms, necessary for file inputs.

**Q: Why must hooks not be conditional?**
React matches hooks to their state by call order across renders. A conditional hook would shift the order and corrupt the mapping. The constraint is what makes the hooks model work without explicit keys or registration.

**Q: `useMemo`/`useCallback` — when?**
Only for proven performance needs: expensive recomputation, or referential stability feeding memoized children/effect dependencies. Slathering them everywhere is noise and sometimes slower. Measure first — the honest senior answer.

**Q: What are Server Components?**
Components that render exclusively on the server: they can access databases directly, ship zero client JavaScript, and stream. Client components hydrate at `'use client'` boundaries. Props crossing the boundary must be serializable — functions and class instances can't cross.

**Q: Class components — do they still matter?**
Legacy but present in older codebases; error boundaries were class-only for years (now library-covered). Know lifecycle basics for maintenance interviews, but hooks are the present.
