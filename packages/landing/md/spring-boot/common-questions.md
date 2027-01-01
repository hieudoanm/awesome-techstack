# Spring Boot — common interview questions

**Q: Constructor vs field injection?** Constructor injection wins on every axis:
dependencies are explicit and final, objects are fully initialized at
construction, unit tests need no reflection or container, circular dependencies
fail fast at startup. Field injection hides coupling behind annotations — legacy
convenience, modern anti-pattern.

**Q: How does `@Transactional` actually work?** Through proxies: Spring wraps
the bean in a proxy that opens/commits transactions around method calls.
Consequences that burn people: self-invocation bypasses the proxy (calling
another method of the same class gets no transaction), and only runtime
exceptions trigger rollback by default.

**Q: What is the N+1 problem and how do you solve it in JPA?** Loading a list of
entities then lazily loading an association per row: 1 query + N more.
Solutions: `JOIN FETCH` in JPQL, entity graphs, batch fetching, or DTO
projections. Find it by counting queries in logs/tests — it's invisible until
production scale.

**Q: How does auto-configuration work?** `@Conditional`-annotated configuration
classes activate based on classpath contents, properties and existing beans. A
database driver on the classpath triggers DataSource auto-configuration; your
own bean definitions back off automatically. It's conditional composition —
inspectable and overridable, not magic.

**Q: Singleton beans and thread safety?** Spring beans are shared singletons
across all request threads — they must be stateless or thread-safe.
Request-scoped state lives in method parameters, thread-locals (carefully), or
request-scoped beans. Storing mutable request state in a singleton field is the
classic catastrophic bug.

**Q: `application.properties` vs profiles?** Configuration is externalized and
layered: default properties overridden by profile-specific ones
(`application-prod.properties`) activated via `spring.profiles.active`, further
overridable by environment variables — the twelve-factor-friendly chain.

**Q: What does actuator provide?** Production endpoints: health checks (with
component detail), metrics (Micrometer), environment, bean mappings, thread
dumps. The operational contract that makes thousands of enterprise services
uniformly operable — and a security item: expose carefully.

**Q: Spring MVC vs WebFlux — when reactive?** WebFlux (Netty, non-blocking) wins
only with high-concurrency I/O-bound workloads and an entirely reactive
downstream stack — a blocking JDBC call inside reactive code negates everything.
For most services, virtual threads on classic MVC are the simpler modern answer.
