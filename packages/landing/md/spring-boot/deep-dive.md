# Spring Boot deep dive

Spring Boot is the enterprise Java application framework — the opinionated
packaging of the Spring ecosystem that turned months of XML configuration into
convention-driven, production-ready services. Understanding it means
understanding inversion of control, auto-configuration, and the breadth of the
platform it fronts.

## The heart: inversion of control and dependency injection

Spring's core idea: don't construct your dependencies — declare them, and the
container wires the object graph. Beans are singletons by default, created and
managed by the application context. Key mechanics interviewers probe:

- **Component scanning** — `@Component`/`@Service`/`@Repository`/`@Controller`
  classes discovered and instantiated automatically.
- **Injection styles** — constructor injection (the correct modern default:
  final fields, testability, immutability) vs field injection (the legacy
  convenience that hides dependencies).
- **Bean lifecycles and scopes** — singleton default; request/session scopes for
  web-aware beans; `@PostConstruct`/`@PreDestroy` hooks.
- **Circular dependencies** — the classic failure mode and why constructor
  injection surfaces them at startup.

## Auto-configuration: the Boot magic

Spring Boot reads the classpath and configures everything detectable — a
database driver present means a DataSource appears, Spring MVC present means an
embedded Tomcat starts. `@Conditional` annotations drive it all;
`application.properties`/`yml` externalize tuning. Understanding that
auto-configuration is conditional composition — not magic — is the
demystification interviewers want. Actuator endpoints expose health, metrics and
environment out of the box.

## The web layer and data layer

- **Spring MVC** — `@RestController` mapping HTTP to methods, with validation
  (`@Valid`), exception translation (`@ControllerAdvice`), and content
  negotiation. The reactive alternative (WebFlux/Netty) exists for
  high-concurrency I/O — know when it's actually justified.
- **Spring Data JPA** — repositories generating queries from method names over
  Hibernate. The essential production knowledge: the N+1 problem and
  `JOIN FETCH`/entity graphs, transaction boundaries (`@Transactional` —
  proxy-based, so self-invocation doesn't trigger it), lazy loading and the
  open-session-in-view trap.
- **Transactions** — ACID semantics, isolation and propagation levels
  (`REQUIRED` vs `REQUIRES_NEW`), rollback rules (runtime exceptions only by
  default).

## The production platform

Spring Boot services are operationally uniform: embedded server (no external
container deployment), externalized config with profiles, actuator
observability, graceful shutdown. This uniformity is why it became the
bank/enterprise default — thousands of services across an organization all look
and operate alike. Spring Cloud extends into distributed-systems patterns:
service discovery, config servers, circuit breakers (Resilience4j), gateways.
