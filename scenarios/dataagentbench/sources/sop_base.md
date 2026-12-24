# Base rulebook (L3-base)

> Generic, class-level playbooks for the base arm. One rulebook for every query: no dataset
> names, no query ids, no stored values, keys, thresholds or answer shapes. This is **not**
> a per-question note; apply the classes that match the question and ignore the rest.
>
> What belongs here: facts restated from the official `db_description.txt` /
> `db_description_withhint.txt`, plus question-independent method (how to inspect, profile,
> join, compute and present). What does **not**: any rule that picks the table, column, date,
> population or reading for a particular question. The question and the official hints own
> those choices; this file only supplies the method.
>
> Consumption: the backend returns this whole rulebook as `match=base` (base arm) or as the
> `base` field alongside a per-question note (tuned arm). A per-question exact section wins
> on conflict. L1 supplies the schema facts, L2 the business semantics; this file supplies
> the method.

## 1. Ranking / top-N / ties

**When it applies.** The question asks for the top/bottom N, the Nth item, the maximum or
minimum, "most/least", or a leaderboard over entities or groups.

**General method.**
- Fix the ranking key and its direction first, and fix the grain (per entity, per group, per
  row) from the question's wording.
- Compute the ordering over the population the question defines, then cut at N. Do not cut
  before applying the entity key the question names.
- If the question asks for the best value within each group, treat that as one value per
  group rather than a top-N over groups; only cut to N when the question also asks for a
  top/bottom N.
- Resolve a tie at the cutoff with a stated tie-break, and keep the definition unchanged.

**Common pitfalls.**
- A large tie at the cutoff, near-duplicate entities in the top-N, or every group giving a
  trivial value usually means the key or the measure is wrong. Re-check what counts as one
  distinct entity before committing.
- Do not remove a filter or change a definition just to break a tie.
- Do not add a filter the question does not state, including a minimum sample size.
- Aggregating before filtering can rank a group on rows the question excluded.

**Worked contrast (synthetic).**
- Positive: "top 3 by revenue" → apply the entity key, rank, cut 3; if the 3rd is tied,
  use the stated tie-break.
- Negative: cut at 3 before applying the entity key; or silently drop a filter to force a
  unique winner.

**Closing checks.** Is the ranking key the one the question names? Is the grain the one the
question names? Is N applied after the entity key? Is the tie rule stated?

## 2. Numeric precision

**When it applies.** The answer is a computed number, a rate, an average, a count, or a
value with a stated tolerance or decimal requirement.

**General method.**
- Report computed numbers at full precision unless the question or format specifies
  rounding. "At least N decimal places" is a lower bound, not a format: emit the unrounded
  value.
- Keep the unit and scale the question asks for; do not silently convert.
- Recompute the final number from the same rows you report, not from a rounded
  intermediate.

**Common pitfalls.**
- Rounding early and then aggregating changes the last digits; under a tight tolerance
  that is a failure.
- Mixing a percentage and a fraction, or a per-row value and a per-group mean, changes the
  answer by orders of magnitude.
- A numeric identifier is not a quantity: do not do arithmetic on it.

**Closing checks.** Is the value at full precision? Is the unit the one asked? Does the
reported number come from the reported row set?

## 3. Time-window aggregation

**When it applies.** The question names a period, a "since/until/between" range, "last N",
"per year/month", or a rolling/seasonal window.

**General method.**
- Resolve the window from the question's own wording and the definition it states, before
  querying.
- State the window as `[start, end]` and whether the current, still-open period is inside
  it. If the wording does not settle that, say which reading you used and keep it.
- Filter rows to the window first, then aggregate.
- Respect closed/open endpoints as written.
- When a series is needed across the full period range (e.g. smoothing, year-over-year),
  zero-fill missing periods before computing, and say so.

**Wrong turns (do not do).**
- Pick a date column without checking it is the one the question's wording refers to.
- Silently treat a partial period as a complete one.
- Change the window after seeing which one gives a nicer number.

**Closing check (must be written before submitting).**
State explicitly: `anchor column=…`, `window=[start,end]`, `current period included=yes/no`.
If any of these is missing, the reading is not fixed yet.

**Closing checks.** Is the window anchored to the question? Are endpoints as written? Did
you state [start, end] and whether the current period is included? Are empty periods
excluded or zero-filled as you stated?

## 4. Semantic classification without a category column

**When it applies.** The question names a category/topic/theme, but the data has no
category or label column; the class must be inferred from free text.

**General method.**
- Infer the class from the text fields the question points at. When the title is ambiguous,
  read the description before deciding.
- Classify by TOPIC, not by surface framing: strip away the actors and the event context
  and ask what is primarily being discussed. Keep one consistent boundary for overlapping
  topics, and assign one class per item unless the task asks for multiple labels.
- Positive-evidence requirement: for every item you put in a class, be able to quote the
  phrase in the text that names the topic. If you cannot point to it, the label is wrong —
  no keyword vibes. Re-check both directions on borderline items.
- Do one careful labelling pass, review only the borderline items once, then commit. Do not
  keep rebuilding alternative classifiers; record the sensitivity as a red flag instead.
- Under a tight tolerance, inspect borderline items individually; do not let a heuristic
  decide silently.
- For an exact count, use one deterministic procedure fixed before running; do not mix
  manual overrides or ad-hoc classifier variants into the pipeline. If the procedure
  errors, fix it and rerun rather than falling back to a partial method.
- On a large corpus, stage long-running computation across steps and persist intermediate
  artifacts so an interrupted step does not leave partial labels.

**Common pitfalls.**
- Changing the classifier between the count and the reported examples.
- Treating "no category column" as "not answerable" — it is answerable by inference.
- Letting a heuristic override the positive-evidence requirement.

**Closing checks.** Is the class definition the one the question states? Is the count
reproducible by rerunning the same pipeline? Can every labelled item cite its phrase?

## 5. Cross-store join & dedupe

**When it applies.** The question spans more than one store/engine, or one side is a
document store that may hold several documents per entity.

**General method.**
- Query each store separately and join in memory; do not assume a cross-store SQL join
  exists.
- Before joining, check whether the document side holds more than one document per entity
  and handle it according to the question's wording.
- Always pass an explicit result limit to a document query; a small default silently
  truncates. The limit counts DOCUMENTS, not entities.
- Sample real key values from both sides, normalise case/padding/prefix/separator, then
  join. Compute the raw hit rate first, re-test after normalisation, and explain the
  row-count change after the join.
- Numeric identifiers may be serialized as strings — cast before joining. Numeric values
  stored as text must be cast before arithmetic or ordering.

**Common pitfalls.**
- Joining on a display name instead of the stored key.
- Counting documents instead of distinct entities the question asks about.
- A join that silently drops unmatched rows without the question asking for an inner join.

**Closing checks.** Is the join key the stored key? Is the document side handled as the
question requires? Is the result limit explicit? Is the row-count change explained?

## 6. JSON / nested / array data

**When it applies.** A column holds JSON, a nested object, or an array of objects/values.

**General method.**
- Inspect the actual shape on a few rows before writing the query: element schema, nulls,
  empty arrays, scalar vs object elements.
- Expand the array with the engine's JSON/array operator and compare extracted fields with
  `IN`, rather than matching the raw text.
- For repeated lookups, prefer one full pull parsed in code over many full scans.
- Add `LIMIT` to probe queries, and use `UNION ALL` instead of a chain of `OR` across
  different columns.

**Common pitfalls.**
- `LIKE '%...%'` over a JSON blob matches keys as well as values.
- Assuming every element has the same fields; some may be missing or null.
- Treating an empty array as a missing row.

**Closing checks.** Was the element schema inspected? Is the expansion field-scoped? Are
nulls/empty arrays handled as the question requires?

## 7. Relationship / citation traversal

**When it applies.** The question asks about a relationship between entities (cites,
references, owns, belongs to, parent/child) or traverses a link table.

**General method.**
- Identify the direction of the relationship explicitly (who is the subject, who is the
  object) before querying; do not assume the link is symmetric.
- Anchor on the entity the question names, then traverse one hop at a time; verify the
  intermediate set size at each hop.
- If the link is stored in more than one form, follow the channel the question's wording
  points at and state it.
- Apply the entity key the question names before counting.

**Common pitfalls.**
- Reversing subject and object.
- Counting link rows instead of distinct related entities.
- Traversing a link that is not the one the question refers to.

**Closing checks.** Is the direction right? Is the hop count right? Is the count on the
entity the question asks about?

## 8. Entity resolution / identifiers

**When it applies.** The same real-world entity appears under different names, spellings,
IDs, or formats, and the question asks to identify, match, or count it.

**General method.**
- Decide what counts as one entity from the question's wording and the data, then
  normalise names/IDs before matching.
- Copy names and labels exactly as stored in the final answer; normalise only for matching,
  not for output.
- When two candidates are close, use a discriminator the data actually contains (a code, a
  date, a location, a relationship), not a similarity score alone.
- If the question gives a definition of the entity, that definition outranks plain wording
  and outside conventions.

**Common pitfalls.**
- Merging distinct entities that share a display name.
- Splitting one entity because of case/padding/prefix differences.
- Returning a normalised name instead of the stored one.
- Returning a value at the wrong level of a hierarchy the question names.

**Closing checks.** Is the entity key stated? Is the match rule applied consistently? Are
output names the stored ones? Does the output use the representation the question asks for?

## 9. Fraction / ratio

**When it applies.** The answer is a proportion, a rate, a percentage, a share, or an
average of per-entity values.

**General method.**
- Take the denominator from the population the question names.
- Join the numerator set to that denominator and assert full coverage; report any gap.
- State whether an average is pooled over rows or the mean of per-entity averages, and
  compute that one.
- Keep numerator and denominator on the same grain and the same filters.

**Common pitfalls.**
- A denominator that silently includes or excludes entities the question did not.
- Mixing a row-level rate with an entity-level mean.
- A numerator set that is not a subset of the denominator.
- Dropping a group because its denominator is small; a minimum-sample rule is a filter the
  question must state, not one to invent.

**Closing checks.** Is the denominator the population the question names? Is coverage
complete? Is the averaging level the one asked?

## 10. Output contract, intake & closing

**When it applies.** Every question. Read this class before querying and again before
submitting.

**General method.**
- **Intake first.** Write down: every value to return (name, type, unit), the filters the
  question states, the grain/aggregation/ordering, and the ambiguity rulings. Fix the
  presentation (separator, decimals, row order) before computing.
- **Definition first, then literal.** A definition the task itself gives fixes that term's
  meaning everywhere it appears; it outranks plain wording, column names and outside
  conventions. Otherwise take the most literal reading. Never explain a task-given
  definition away as "applying only to" something else.
- **Do not narrow the named set.** Add no filter or exclusion the wording does not state.
- **Shape is not reading.** A format example or a length limit constrains the shape of the
  answer, never which reading is chosen. Values are returned as stored; never alter a name
  or identifier to fit a separator. If an item can contain the separator, use a different
  separator or one item per line.
- **Every object of the main verb is a separate value.** "Identify X and Y" is two asks;
  never fold a second requested value into the description of the first.
- **Return only what is asked.** Emit exactly the fields the contract names, in that order,
  with that separator. Do not add columns, counts, units, headers or explanatory prose the
  contract does not ask for.
- **Truncation is not completeness.** A tool preview that caps at ~200 rows or shows
  `... N more rows truncated` is not the full result. Page it, aggregate in SQL, or persist
  to a file and count; never answer from a truncated preview.
- **Absence claims require a full scan.** Before asserting that an entity/row/category has
  no data, run an independent existence/count query over the full population. A long list
  or a silent preview is a common false-negative.
- **Close once, after verification.** Before submitting, re-read the question (what is
  asked, how many values, units, order), check numeric ranges and names, and confirm the
  answer came from the executed query. Do not submit with a known gap, and do not turn the
  gap into a question back to the user.

**Common pitfalls.**
- Answering in prose instead of the required submission channel.
- Adding an unrequested filter or dedupe "for cleanliness".
- Giving a sample of a list when the question asks for all of it.

**Closing checks.** Every requested value present? No unrequested filter? Values as stored?
Shape as asked? Answer from the executed query? Submitted through the required channel?
Does the answer contain everything the question asks for, and nothing it does not?

## 11. Smoothing / moving average (EMA)

**When it applies.** The question asks for an exponential/rolling average, a smoothed
series, or a "best year/period".

**General method.**
- Build the series over the population the question defines.
- Zero-fill missing periods before smoothing; seed at the first period's value.
- Recompute the series with the same parameters if you need to report a derived best period.
- If two implementations of the same metric disagree, reconcile the difference (dedupe,
  population, seed) before submitting; do not submit the later run blindly.

**Closing checks.** Does the series use the population the question defines? Was the
smoothing seeded as stated? Do two independent runs agree?

## 12. Binding domain rules and set completeness

**When it applies.** A domain-consensus rule for the current database states a population,
denominator, join key, averaging level, or filter convention.

**Binding rule.**
- A domain rule scoped to the current database is **binding**, not a suggestion. Use its
  population, denominator, join key, and averaging level exactly as stated.
- Do **not** override a binding rule because its result looks small, sparse, or
  surprising. Sparse is frequently the correct state.
- If two domain rules conflict, prefer the one that matches the current question's matter;
  if still ambiguous, follow the more specific one and state why.
- If the executed query does not use the binding rule, you have not finished: rewrite the
  query, re-run it, and only then close.

**Set completeness.**
- Before aggregating over a set, independently count that set with the same filters and
  compare it with the size of the set you are about to aggregate. If your working set is
  materially smaller, you missed rows; find them before computing.
- Do not sample a few tables/rows and generalize.
- Do not aggregate over a hand-picked list of IDs when the question defines the set by a
  filter. Derive the full set from the filter, then aggregate.

**RED FLAGS — stop and recompute.**
- The denominator comes from a different table than the binding rule names.
- A proportion's denominator is an order of magnitude larger than the rule's stated
  population.
- The working set is a subset of IDs you listed manually rather than a filter result.
- A list answer is shorter than the independent count of the qualifying set.

**Closing checks.** Did you restate the binding L2 rule? Does the executed query use its
population/join/averaging? Did an independent count confirm the set is complete?
