# MongoDB — common interview questions

**Q: Embed or reference?** Embed when data is read together and growth is
bounded — one atomic read returns the aggregate. Reference when relationships
are many-to-many, unbounded (unbounded arrays kill documents at the 16MB limit),
or entities are accessed independently. The frame: model for your read patterns,
not your entity diagram.

**Q: Is MongoDB really schemaless?** No — the schema moves into application code
and conventions. JSON Schema validators can enforce shape in-database. The
honest formulation: schema flexibility is a development-velocity choice with
governance costs that mature teams pay via validation and discipline.

**Q: How does sharding work?** A shard key hashes or ranges documents across
shards. The key is permanent and determines everything: cardinality (enough
distinct values), distribution (avoid hot keys), query alignment (queries
including the key route surgically; without it they scatter-gather to all
shards). Choose badly and the cluster degrades irreversibly.

**Q: Replica sets and write concern?** Primary handles writes; secondaries
replicate via the oplog. Write concern controls acknowledgement durability: w:1
(primary), w:majority (survives primary loss), w:journaled. Read preference
trades consistency for read scale — reading secondaries can return stale data.

**Q: Transactions — since when, at what cost?** Multi-document ACID transactions
since 4.0 (4.2 cross-shard). They work but cost performance — the design intent
remains embedding related data so single-document atomicity suffices. Reaching
constantly for multi-document transactions signals a relational domain in the
wrong database.

**Q: Compound index ordering — the ESR rule?** Equality fields first, then sort,
then range — equality narrows to contiguous index space where sorting is free
and ranges scan minimally. The single most-asked MongoDB indexing question.

**Q: When does aggregation pipeline fall short?** Large multi-collection joins
and heavy analytics: pipelines are powerful but lack the relational optimizer's
sophistication for join ordering. The architectural answer: transactional data
in MongoDB, analytics extracted to a warehouse — the same pattern as everywhere
else.
