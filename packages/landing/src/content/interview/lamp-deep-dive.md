# LAMP deep dive

Linux, Apache, MySQL and PHP — the original canonical web stack, the one that
powered the first generation of the dynamic web: WordPress, early Facebook,
Wikipedia, and most of the internet's forums. Understanding LAMP is
understanding where every modern stack came from.

## The components

**Linux** is the operating system foundation — the L that everything since has
inherited. Interview-relevant depth: process and permission basics, package
management, systemd services, and why open-source licensing mattered (the whole
stack was free when the alternatives cost thousands per server).

**Apache HTTP Server** — the process-based web server. Its classic model:
preforked processes or worker threads each handling one connection at a time,
with `mod_php` embedding the PHP interpreter directly into each process. Key
concepts: virtual hosts, `.htaccess` distributed configuration, mod_rewrite URL
rewriting, and the concurrency ceiling inherent in process-per-connection.

**MySQL** — the relational database of the early web. Interview topics: InnoDB
vs the historical MyISAM engine (transactions vs none), replication
(primary-replica, statement vs row-based), indexing, and the SQL shared with
PostgreSQL — though knowing the dialect differences (strictness modes,
`AUTO_INCREMENT` vs sequences) signals real experience.

**PHP** — the much-maligned, wildly successful glue. The classic model is
_share-nothing request lifecycle_: every HTTP request boots fresh state, runs a
script, and dies — no application server memory leaks, no concurrency bugs
inside a request, trivial horizontal scaling. Modern PHP (8.x) is a different
language than its reputation: typed, fast (OPcache, JIT), with strict modes.

## How a request flows

1. Apache accepts the connection; mod_rewrite maps the URL.
2. mod_php executes the script: bootstrap, connect to MySQL, run queries, render
   HTML with interspersed `<?php ?>` templates.
3. The full page returns to the browser — server-rendered, no client-side
   framework. The request ends and all state dies.

This is the crucial architectural contrast with every SPA stack: the server
renders HTML; the browser is a display, not an application runtime.

## Key concepts interviewers probe

- **Share-nothing architecture** — why per-request isolation made PHP
  operationally simple and horizontally scalable, and what it costs (no
  in-memory state, bootstrapping cost per request — mitigated by OPcache and
  later PHP-FPM).
- **Server-rendering vs SPA** — the defining architectural divide; know what you
  give up (interactivity) and gain (simplicity, SEO, first-load speed).
- **Apache vs NGINX concurrency** — process/thread-per-connection vs
  event-driven; this comparison is the gateway to understanding LEMP.
- **MySQL replication and indexing** — the standard relational questions apply.

## Common interview questions

**Q: Is PHP dead? Why did it win in the first place?** PHP won on deployment
friction: FTP a file to shared hosting and it runs — no build, no app server, no
daemon. It powers WordPress (a huge share of the web), Laravel's renaissance,
and Facebook's scaled variant. Modern PHP is fast and typed; the reputation is
twenty years stale.

**Q: What is the concurrency limit of the classic LAMP model?** Each connection
occupies a process/thread with a full interpreter — memory bounds concurrency to
hundreds or low thousands of simultaneous connections per server. This is
exactly the C10k problem NGINX was built to solve.

**Q: How does state survive across requests if everything dies?** It doesn't, in
process memory — state lives in the database, in files, or in external stores
(later Memcached/Redis). Sessions are server-side files or DB rows keyed by a
cookie. This forced statelessness is a feature for scaling.

## Historical significance and production reality

LAMP taught the industry horizontal scaling: stateless PHP nodes behind a load
balancer, one big MySQL primary with read replicas, Memcached in front. Facebook
scaled this exact shape to hundreds of millions of users (with PHP compiled to
C++ via HipHop, then HHVM) before evolving beyond it. Even today, a huge
fraction of the web — WordPress especially — runs LAMP or LEMP shapes.
