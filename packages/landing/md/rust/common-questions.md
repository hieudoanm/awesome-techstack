# Rust — common interview questions

**Q: Explain ownership and borrowing.** Every value has one owner; scope exit
drops it. References borrow — many immutable or exactly one mutable, enforced at
compile time. Ownership moves by default. Result: no GC, no data races, no
dangling pointers — memory safety as a compile-time property.

**Q: Why doesn't Rust need a garbage collector?** Ownership gives statically
knowable lifetimes: the compiler inserts drops at scope exits. Deterministic
destruction means no GC pauses and no runtime memory management cost — memory
correctness without the runtime.

**Q: What are lifetimes?** Annotations making reference validity explicit where
the compiler can't infer it — ensuring references never outlive their referents.
Most code elides them; when they appear, they document and enforce ownership
relationships across APIs.

**Q: How does Rust handle errors?** No exceptions: recoverable errors are
`Result<T, E>` values handled explicitly (the `?` operator propagates); absence
is `Option<T>`. Unrecoverable bugs panic. Error-as-value makes failure paths
visible in signatures — correctness you can audit.

**Q: Rust vs Go for services?** Go: faster to write, faster compiles, simpler
concurrency, GC pauses. Rust: higher performance ceiling, no GC, stronger
correctness — at higher complexity cost. The observed industry answer: Go for
breadth of services, Rust for performance-critical paths — often in the same
company.

**Q: What makes concurrency "fearless"?** `Send`/`Sync` traits encode
thread-safety in the type system: data that can't be safely shared doesn't
compile. The same ownership rules preventing memory errors prevent data races —
concurrent correctness is compile-time, not testing-luck.

**Q: Where is Rust actually winning in industry?** Infrastructure hot paths:
Cloudflare replacing NGINX/Lua edge logic with Pingora/Oxy, Hugging Face's
storage core, Figma's multiplayer server, Tauri challenging Electron for
desktop. The pattern: augment-not-replace, driven by performance and safety
economics.
