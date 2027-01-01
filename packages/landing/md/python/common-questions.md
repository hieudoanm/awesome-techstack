# Python — common interview questions

**Q: Explain the GIL and its consequences.** The Global Interpreter Lock allows
only one thread to execute Python bytecode at a time in CPython. Threads remain
useful for I/O (the lock releases during blocking operations) but CPU-bound work
gets no parallelism from threading — use multiprocessing, native extensions, or
asyncio for I/O concurrency. Free-threaded Python 3.13+ builds are beginning to
change this.

**Q: Mutable default arguments — what's the trap?** Defaults evaluate once at
function definition time, not per call. `def f(items=[])` shares one list across
all calls — mutations accumulate. The fix: default to `None` and initialize
inside.

**Q: Deep copy vs shallow copy?** Shallow copy duplicates the container but
shares the nested objects; deep copy recursively duplicates everything. Nested
mutation after a shallow copy affects both — the classic bug source.

**Q: How does asyncio achieve concurrency on one thread?** Coroutines explicitly
suspend at `await` points, yielding control to the event loop, which runs other
coroutines during I/O waits. It's cooperative multitasking: massive I/O
concurrency with zero thread overhead, but any blocking call without `await`
stalls everything.

**Q: `list` vs `tuple`, `dict` vs `set`?** Lists are mutable sequences; tuples
immutable (hashable, usable as dict keys). Dicts are hash tables mapping keys to
values; sets are hash tables of unique keys. Know the O(1) lookup property and
the hashability requirement.

**Q: What are decorators?** Functions that wrap functions to add behavior —
syntactic sugar for `f = decorator(f)`. Common uses: caching
(`functools.lru_cache`), registration, timing, authentication. Understand them
as plain higher-order functions and the magic disappears.

**Q: `*args` and `**kwargs`?** Variadic positional and keyword arguments —
collected into a tuple and dict respectively. Also used in reverse for unpacking
at call sites.

**Q: Why is Python slow, and why doesn't it matter for ML?** Dynamic typing and
interpretation cost orders of magnitude in pure Python loops. But numerical
Python never loops in Python — NumPy/pandas/PyTorch execute in vectorized C,
Fortran and CUDA. Python is the orchestration layer, not the compute layer.
