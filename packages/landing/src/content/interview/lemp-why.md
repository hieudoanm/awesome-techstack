# Why LEMP? — decision analysis

## Why teams choose it

LEMP is the answer to "we need LAMP's simplicity at ten times the concurrency."
Choosing it is really choosing NGINX — the event-driven front end that became
the industry's default reverse proxy — while keeping PHP's operational
simplicity and MySQL's familiarity. It is the standard shape of serious PHP
hosting today.

## Pros

- **Concurrency economics** — event-driven connections cost almost nothing; the
  C10k ceiling that bounded Apache disappears.
- **Decoupled architecture** — PHP-FPM pools scale and restart independently of
  the web server; static files never touch PHP.
- **All of LAMP's simplicity retained** — server-rendered, share-nothing,
  horizontally trivial.
- **NGINX as a generalist** — caching, TLS termination, rate limiting and load
  balancing in one battle-tested box.
- **Cheap to operate** — small memory footprint per request relative to most
  modern stacks.

## Cons

- **Same interactivity ceiling as LAMP** — server-rendered PHP is not a rich
  application platform without help.
- **No `.htaccess` flexibility** — centralized config is operationally better
  but a migration friction on shared-hosting heritage.
- **More moving parts than mod_php Apache** — an FPM pool is another service to
  configure, monitor and size.
- **PHP/MySQL carry their historical caveats** — same as LAMP.
- **Not a forward-looking default** — for new products, this is a deliberate
  choice needing justification, not the industry's center of gravity.

## Compared to alternatives

|                               | LEMP vs alternative                                                                                                                                                                                        |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **vs LAMP**                   | Strictly the performance upgrade for the same architecture — the comparison is Apache's process model vs NGINX's event loop. LAMP survives only where `.htaccess` shared hosting or legacy modules matter. |
| **vs TALL/VILT**              | LEMP describes infrastructure, not developer experience. Most real TALL/VILT applications are _deployed on_ a LEMP shape — Laravel Octane aside. These layers are complementary, not competitors.          |
| **vs Node/JavaScript stacks** | NGINX's event loop is the same architectural idea Node brings to application code — a fine interview comparison. Node unifies the language; LEMP keeps the server-rendered simplicity.                     |
| **vs modern PaaS/serverless** | Platforms like Vercel or managed Laravel hosting abstract exactly this layer away — choosing LEMP is choosing to own the infrastructure for cost or control.                                               |

## When to pick it

Pick LEMP when running PHP seriously: WordPress at scale, Laravel applications,
agency fleets — anywhere server-rendered PHP meets real traffic. Understand it
even if you never run it: its reverse-proxy shape is the deployment template the
entire industry converged on.

## Interview talking points

- The C10k story — event loops vs processes — is the core systems-design nugget.
- Note the insight that LEMP's NGINX-in-front pattern outlived PHP itself: it is
  how most modern stacks deploy too.
- PHP-FPM pool sizing and OPcache are the practical operational details that
  signal real experience.
