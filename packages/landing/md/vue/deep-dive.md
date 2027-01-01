# Vue deep dive

Vue is the progressive JavaScript framework — incrementally adoptable from a
script tag to a full SPA framework, with single-file components and a reactivity
system many consider the most ergonomic in the industry. It anchors the MEVN and
VILT canonical stacks and dominates huge markets (notably China) alongside
Laravel ecosystems.

## The reactivity system — the core differentiator

Vue 3's reactivity is proxy-based: `ref`/`reactive` wrap state, and the
framework tracks exactly which components depend on which reactive values — no
manual subscription, no re-render-everything, no dependency arrays. Compared to
React's re-render-and-diff model, Vue updates surgically; compared to signals
elsewhere, it's automatic. `computed` and `watch` derive and react
declaratively.

## Single-file components and the template model

`.vue` SFCs co-locate template, script and scoped style. Templates compile to
optimized render functions with compiler hints (static hoisting, patch flags) —
Vue does compile-time optimization React leaves to runtime. Two API styles:
Options API (the classic object) and **Composition API** (`<script setup>`) —
composable logic reuse through composables, the modern default replacing mixins.

## The ecosystem architecture

Officially integrated where React is fragmented: **Vue Router** and **Pinia**
(state — the Vuex successor) are first-party. **Nuxt** is the meta-framework
parallel to Next.js. Vite itself came out of the Vue ecosystem. The VILT/Laravel
symbiosis — Vue as Laravel's default frontend pairing — is a major real-world
adoption channel.

## Vue 2 → 3 migration legacy

The 2-to-3 transition was painful ecosystem-wide — a useful honesty point about
framework longevity and migration cost, and an interview signal about upgrade
planning.
