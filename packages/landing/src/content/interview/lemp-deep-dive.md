# LEMP deep dive

Linux, NGINX (the "E", from "engine-x"), MySQL and PHP — LAMP's
performance-oriented evolution. Same operating system, database and language;
the pivotal change is the web server and, with it, how PHP runs.

## The components

**Linux / MySQL / PHP** — see the LAMP deep dive. The language piece has one
crucial difference here: without Apache there is no `mod_php`, so PHP runs as
**PHP-FPM** (FastCGI Process Manager) — a standalone pool of PHP worker
processes the web server forwards requests to over FastCGI.

**NGINX** is the reason LEMP exists — an event-driven, asynchronous server
written to solve the C10k problem:

- **Event-loop architecture** — a small number of worker processes (typically
  one per CPU core) each handle thousands of connections non-blockingly, exactly
  the Node.js model but in C. Memory per connection is tiny compared to Apache's
  process-per-connection.
- **Reverse proxy and static-file server** — NGINX serves static assets directly
  at extreme speed and proxies dynamic requests upstream (to PHP-FPM, or any
  application server).
- **No per-directory config** — no `.htaccess`; all configuration is
  centralized, which is both a security property and a performance one.
- **The modern standard** — load balancing, TLS termination, caching, rate
  limiting: NGINX became the default front-of-everything for the entire
  industry, far beyond PHP.

## How a request flows

1. NGINX accepts the connection on its event loop — thousands of concurrent
   connections cost almost nothing.
2. Static file? Served directly from disk. PHP route? Proxied over FastCGI to
   PHP-FPM.
3. A PHP-FPM worker executes the script against MySQL, renders, returns through
   NGINX.
4. The FPM worker is reused for the next request — no per-request interpreter
   boot, and OPcache keeps compiled bytecode in memory.

## Key concepts interviewers probe

- **Event-driven vs process-per-connection** — the architectural heart: why
  10,000 concurrent connections kill Apache-prefork but barely register on
  NGINX.
- **FastCGI and PHP-FPM** — how the web server and language runtime are
  decoupled; FPM pool sizing (memory per worker × workers).
- **Reverse proxy pattern** — NGINX in front of application servers is the
  template for modern deployments of every stack, not just PHP.
- **Layered caching** — NGINX microcaching, OPcache, Memcached/Redis, MySQL
  query tuning: the classic LEMP performance ladder.

## Common interview questions

**Q: Why did the industry move from Apache to NGINX?** Concurrency economics.
Apache allocates a process or thread per connection — memory grows linearly with
simultaneous connections. NGINX multiplexes connections on an event loop with
near-constant memory. At scale, that difference is orders of magnitude.

**Q: What problem does PHP-FPM solve that mod_php created?** mod_php embedded a
PHP interpreter in every Apache process — so heavy processes served even static
files, and Apache's process model dictated PHP's scaling. FPM separates them:
NGINX stays light, PHP pools scale independently, and opcode caching becomes
effective.

**Q: Where does LEMP still fit today?** WordPress at scale, Laravel
applications, and any PHP workload — plus the general lesson that the NGINX
reverse-proxy shape won everywhere: most modern stacks still put NGINX (or
something like it) in front.
