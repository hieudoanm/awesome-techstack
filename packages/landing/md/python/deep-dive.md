# Python deep dive

Python is the language of glue, data and speed-of-thought — dynamically typed,
interpreted, and the undisputed center of the data science and machine learning
universe. Its design philosophy prizes readability and developer velocity over
runtime performance.

## The execution model

Python compiles source to bytecode executed by the CPython virtual machine — a
stack-based interpreter, not a JIT (though that's changing, see below).
Everything is an object, including functions and classes; variables are names
bound to objects, not typed boxes. This reference semantics model explains the
classic interview traps: mutable default arguments, late-binding closures, and
shallow vs deep copying.

**The GIL** — the Global Interpreter Lock is the single most important Python
systems fact: in CPython, only one thread executes Python bytecode at a time per
process. Threads still help for I/O-bound work (the GIL releases during blocking
calls) but are useless for CPU-bound parallelism — the answers are
multiprocessing, native extensions, or async I/O for concurrency without
parallelism.

## Data model and idioms

- **Dunder methods** — the protocol system: `__len__`, `__iter__`, `__eq__`,
  `__enter__`/`__exit__` make user objects behave like builtins. Python's
  elegance is this uniform protocol surface.
- **Comprehensions and generators** — lazy evaluation idioms; generator
  expressions process unbounded data in constant memory.
- **Decorators** — functions transforming functions; understand them as simple
  higher-order application plus syntax sugar before the fancy uses.
- **Typing evolution** — modern Python is increasingly typed at development time
  (type hints, mypy/pyright) while remaining dynamic at runtime. `dataclasses`,
  `pydantic` and `Protocol` define the modern application style.

## Concurrency models

Python has three answers, and knowing when each applies is the interview core:

1. **Threading** — I/O-bound only, because of the GIL.
2. **Multiprocessing** — true parallelism via separate processes, separate
   memory; inter-process communication overhead is the cost.
3. **Asyncio** — single-threaded cooperative concurrency for massive I/O
   fan-out: coroutines, event loop, `await` suspension points. FastAPI/Starlette
   made this the modern web default.

Python 3.13+ began shipping experimental **free-threaded** (no-GIL) builds and a
JIT — the runtime is actively evolving, and awareness of this is a freshness
signal in interviews.

## The ecosystem reality

Python-the-language is inseparable from its domains: **data/ML** (NumPy, pandas,
scikit-learn, PyTorch — the reason Python won the AI era despite being slow,
because the heavy lifting happens in C/CUDA underneath), **web** (Django
batteries-included, Flask minimal, FastAPI async-typed), **scripting/ops** glue
everywhere. The packaging landscape (pip/venv/uv, pyproject.toml) is its weakest
point — worth knowing honestly.
