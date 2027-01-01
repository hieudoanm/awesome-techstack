# Elasticsearch — common interview questions

**Q: How does full-text search actually work?** Documents are analyzed into
terms (tokenize, lowercase, stem) stored in an inverted index mapping terms to
documents. Queries undergo the same analysis and match terms, scoring relevance
by BM25 — term frequency saturation, inverse document frequency, field length
normalization. Tuning analysis and scoring IS tuning search.

**Q: Query context vs filter context?** Query context scores relevance (how well
matched); filter context is binary yes/no, unscored and cacheable. Correct
composition — full-text in query, exact criteria in filter — is both correctness
and performance: filters cache, scoring doesn't.

**Q: `term` vs `match` query?** `term` queries the inverted index exactly as-is
— correct for keyword fields, wrong for analyzed text (your input isn't
analyzed, so it won't match). `match` analyzes the input first — correct for
full-text. The classic beginner bug, reliably probed.

**Q: Why is it near-real-time?** Indexed documents become searchable after
refresh (default ~1s) — not instantly. The translog/refresh/flush architecture
trades immediacy for write throughput. `?refresh` can force visibility at cost —
knowing when that's justified matters.

**Q: What's wrong with too many shards?** Each shard is a Lucene instance with
fixed overhead — heap, file handles, cluster state. Thousands of tiny shards
crush the master node and waste resources; the fix is fewer, bigger shards (tens
of GB each) and shrinking/index-lifecycle policies. THE classic self-inflicted
wound.

**Q: Elasticsearch as primary database?** Don't. Near-real-time visibility, no
multi-document transactions, historical durability caveats — it's a search
engine. Correct architecture: relational/document database as source of truth,
Elasticsearch as denormalized derived index, synchronized via CDC or careful
dual-writing with reconciliation.

**Q: How do you reindex without downtime?** Aliased indices: write to a new
versioned index while dual-writing or backfilling, flip the alias atomically,
retire the old. Zero-downtime reindexing is the standard operational dance —
blue-green for search.
