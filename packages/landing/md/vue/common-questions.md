# Vue — common interview questions

**Q: Vue's reactivity vs React's rendering model?** React re-renders component
trees on state change and diffs the vDOM — requiring memoization discipline for
performance. Vue's proxies track fine-grained dependencies: only
effects/components using changed values update — surgical by default, no
dependency arrays.

**Q: Composition API vs Options API?** Options API organizes by option type
(data/methods/computed); Composition API organizes by logical concern —
composables extract and reuse stateful logic cleanly, replacing mixins'
collision problems. `<script setup>` is the modern default; Options remains
valid for simpler components.

**Q: What are the reactivity caveats?** Destructuring a reactive object loses
reactivity (use `toRefs` or refs directly), ref-vs-reactive distinctions matter
(.value in script, unwrapped in templates), and replacing reactive objects
wholesale breaks tracking. The magic has edges — knowing them separates users
from understanders.

**Q: Pinia vs Vuex?** Pinia is the official successor: simpler,
TypeScript-first, no mutations layer — actions mutate state directly,
devtools-compatible. Vuex is legacy; new code uses Pinia.

**Q: How does Vue compile templates?** Templates compile to render functions
with static analysis: static subtrees hoisted, dynamic nodes get patch flags
describing what can change — runtime diffing then skips most work. Compile-time
optimization is Vue's quiet performance edge.

**Q: Vue vs React — when each?** React when ecosystem/hiring/jobs dominate; Vue
when ergonomics, coherence, Laravel integration or team preference lead. Both
are production-proven at scale — the honest answer is organizational, not
technical superiority.
