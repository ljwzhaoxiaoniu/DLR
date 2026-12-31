# Birdminidev adjudication audit trail (74 overturned rulings)

> **Scope.** This appendix lists every question counted as an L3 adjudication overturn in the birdminidev ledger. Each row gives the question id, its scenario database, the source verdict, the ledger tag recorded in `DETAIL.md`, the conflict type where the question is named in the paper's typology (Table 3), the L3 SOP section anchor, the ruling's expected value, the archived trace round, and a ruling summary. It audits the *adjudication record*; the rulings were authored and applied by the authors without an independent blind audit, so the closed-ledger tally measures conformity to those rulings, not independently verified accuracy.

**Sources.** `results/1225_2209_unified_r1/questions.csv` and `results/1226_0000_unified_r1_fix12/questions.csv` (latest round per question); `DETAIL.md` defect ledger (verdict and `类型` tag) and §2 typology example lists; `sources/sop.md` section headings and `Expected` lines. Anchors are `sop.md` line numbers in the frozen file.

**Overturns by scenario:** california_schools 1, card_games 12, codebase_community 8, debit_card_specializing 11, european_football_2 14, financial 6, formula_1 7, student_club 2, superhero 1, thrombosis_prediction 6, toxicology 6. Total **74**.

**Ledger tag (from `DETAIL.md`):** hard question 2 · dataset issue 65 · dataset issue + hard question 7. The tag is the per-question label the ledger records; it is binary (dataset issue / hard question) and is not the 13-type typology.

**Typology type (Table 3).** 31 of 74 overturns are assigned a conflict type: 30 are named in the DETAIL.md §2 example lists and q1404 is assigned by Table 3 (the fix12 overturn post-dates those lists). The remaining 43 carry the ledger tag, the L3 anchor and the ruling, but no typology type; the typology is a paper-level grouping and assigning or withholding a type does not change any per-question ruling.

**Ruling expected.** 72 rows carry the `Expected` value stated in the question's own L3 section. 2 rows (q402, q1500) are rulings whose section states the answer in prose and has no `Expected` line; the expected value is read from the ruling text, and the defective CSV gold is not used.

**Time order.** The archive holds no per-question ruling timestamp; the `Archive` column records the round whose trace is the latest record for the question (73 rows rest on the unified single round, 1 on the fix12 second pass).

| QID | Scenario | Source verdict | Ledger tag | Typology type | L3 SOP anchor | Ruling expected | Archive | Ruling caliber (summary) |
|---|---|---|---|---|---|---|---|---|
| q27 | california_schools | UNCERTAIN | hard question | — | sop.md:L190 | APEX Academy \| ARISE High \| Windsor High | 1225_2209_unified_r1 | "Communication number" is the school's phone number -- there is no separate contact table. Date reading: "opened after 1991" means the openi |
| q341 | card_games | FAIL | dataset issue | — | sop.md:L615 | 52 | 1225_2209_unified_r1 | "Powerful foils" are the printings listed by the card marketplace **both** as a card and as a foil -- one of the two being present is not en |
| q349 | card_games | UNCERTAIN | dataset issue | — | sop.md:L599 | Teferi's Protection \| Chase Stone | 1225_2209_unified_r1 | "Ruling information" is the card's rulings: count the rulings attached to each card and take the largest -- **Teferi's Protection**, illustr |
| q352 | card_games | FAIL | dataset issue | Counting object | sop.md:L607 | 35.38 | 1225_2209_unified_r1 | "Percentage of the cards" puts **cards** on both sides of the fraction: the cards that have a Chinese Simplified printing, divided by all th |
| q366 | card_games | UNCERTAIN | dataset issue | — | sop.md:L645 | Flash \| First strike | 1225_2209_unified_r1 | "The rule of playing card X" asks for the card's **rules text** -- the abilities printed on it. For Benalish Knight those are **flash** (it |
| q371 | card_games | FAIL | dataset issue | Join fan-out | sop.md:L827 | 83.65 | 1225_2209_unified_r1 | "Percentage of cards" puts **cards** on both sides of the fraction: the Story Spotlight cards that have a French printing, over all Story Sp |
| q383 | card_games | FAIL | dataset issue + hard question | — | sop.md:L653 | 89 | 1225_2209_unified_r1 | "Banned cards" counts **cards**: a card banned in several formats is still one card, so count each card once -- 89 white-bordered cards are |
| q402 | card_games | FAIL | dataset issue | — | sop.md:L682 | nil (0%); empty ID list | 1225_2209_unified_r1 | A card "does not have a text box" when it is **textless**. Check the Story Spotlight cards for that: **none of them is textless**, so the pe |
| q407 | card_games | UNCERTAIN | dataset issue + hard question | — | sop.md:L689 | 2149 | 1225_2209_unified_r1 | "Types of cards **in German**" asks for the type names as they read in German -- the German-language type strings recorded for German printi |
| q416 | card_games | FAIL | dataset issue + hard question | Counting object; Half condition | sop.md:L718 | 47.96 | 1225_2209_unified_r1 | "Cards without power" = the cards whose power is missing or recorded as `*`. "In French" = the card has a French printing. The percentage pu |
| q483 | card_games | UNCERTAIN | dataset issue | — | sop.md:L764 | 149 | 1225_2209_unified_r1 | "The Italian text of a card" is the card's **rules text as printed in Italian** -- one text per card (the text is a long block, so identical |
| q484 | card_games | UNCERTAIN | dataset issue | — | sop.md:L772 | Devastazione Solare \| Requisire \| Jokulmorder \| Gufo Gelopiuma \| Araldo di Leshrac \| Inchioda Anima \| Cavalcacieli di Tresserhorn \| Furia dell'Orda \| Drago Geloscaglia \| Cavalca Allosauro \| Wurm Panglaciale \|  | 1225_2209_unified_r1 | "Highest converted mana cost" in this set is 7, and **twelve cards share it** -- so the answer is twelve names, not one: Devastazione Solare |
| q529 | card_games | UNCERTAIN | dataset issue | — | sop.md:L780 | Duel Decks: Zendikar vs. Eldrazi \| Duel Decks: Blessed vs. Cursed | 1225_2209_unified_r1 | A set "has a translation" in a language when that language's **text is actually present**: every set carries a row per language, and a row w |
| q557 | codebase_community | FAIL | dataset issue | — | sop.md:L573 | 0.16572176188399476 | 1225_2209_unified_r1 | "Among the posts with a score of over 5" is the denominator: **all** posts with a score above 5 (11,465 of them), each counted once. Posts w |
| q584 | codebase_community | FAIL | dataset issue | — | sop.md:L855 | edited title \| TeXified the formulas. \| deleted 5 characters in body; edited title | 1225_2209_unified_r1 | "The comments left by users who edited the post" are the **notes the editing users left with their edits** -- the short note each edit of th |
| q639 | codebase_community | FAIL | dataset issue | — | sop.md:L901 | 0 | 1225_2209_unified_r1 | The fraction puts **one set of posts** on both sides: the posts that use the R language, among the posts that account posted. That account o |
| q640 | codebase_community | FAIL | dataset issue | — | sop.md:L914 | -497 | 1225_2209_unified_r1 | "The posts posted by an author" are the posts that author owns, and a post's view count is the count the post itself records -- counted once |
| q672 | codebase_community | FAIL | dataset issue | — | sop.md:L926 | 14 | 1225_2209_unified_r1 | The question counts **users**, and "a favorite amount of 4 or more" is a post's own favorite count (not a sum across the user's posts). Of t |
| q682 | codebase_community | UNCERTAIN | dataset issue | — | sop.md:L972 | 1595 \| Fabian Fagerholm | 1225_2209_unified_r1 | "Most valuable" is the post carrying the largest **FavoriteCount**, and "in 2010" is the **post's own** creation year (the evidence reads MA |
| q683 | codebase_community | FAIL | dataset issue | — | sop.md:L937 | 51.1662 | 1225_2209_unified_r1 | "In 2011" scopes the whole question -- the posts of that year, and among them the share whose owner's reputation is over 1000. That year has |
| q710 | codebase_community | FAIL | dataset issue | — | sop.md:L960 | 10997 | 1225_2209_unified_r1 | "In posts with 1 comment" picks the posts whose **recorded comment count** is exactly 1 -- not the posts that merely happen to have one comm |
| q1473 | debit_card_specializing | FAIL | dataset issue | — | sop.md:L25 | 5519.475171445073 | 1225_2209_unified_r1 | Consumption is recorded customer-month by customer-month: every recorded figure is already one customer's consumption for one month. So "ave |
| q1481 | debit_card_specializing | FAIL | dataset issue + hard question | — | sop.md:L37 | -14009.34 \| 6046.62 \| 7962.72 | 1225_2209_unified_r1 | Per customer, total up their 2013 CZK consumption. Then, **per segment**, take the customer(s) with the lowest 2013 total. "Annual average c |
| q1482 | debit_card_specializing | FAIL | dataset issue | — | sop.md:L122 | SME \| LAM | 1225_2209_unified_r1 | The question names the currency, so the consumption must be filtered to customers whose billing currency is EUR (`Currency = 'EUR'` in the c |
| q1490 | debit_card_specializing | FAIL | dataset issue + hard question | Counting object | sop.md:L47 | 98.3871 | 1225_2209_unified_r1 | "Percent of customers" is counted **per customer**, not per customer-month record. One customer = one unit in both the numerator and the den |
| q1498 | debit_card_specializing | FAIL | dataset issue | — | sop.md:L161 | 445279.69 | 1225_2209_unified_r1 | Consumption is recorded customer-month by customer-month, and each recorded figure is already one customer's monthly consumption. So the yea |
| q1500 | debit_card_specializing | UNCERTAIN | dataset issue | Missing partition / sample window | sop.md:L58 | empty list | 1225_2209_unified_r1 | The individual-purchase records are only a **four-day sample**: they cover 2012-08-23 through 2012-08-26, and nothing else. Any month outsid |
| q1505 | debit_card_specializing | FAIL | dataset issue | Counting object | sop.md:L174 | 391 | 1225_2209_unified_r1 | "Of them" means **customers**: count each Euro customer once, however many months cross the threshold. The condition is on a monthly figure |
| q1525 | debit_card_specializing | FAIL | dataset issue | Counting object | sop.md:L137 | 2.7027 | 1225_2209_unified_r1 | "Percentage of customers" = **customers**, not transactions: one customer counts once, in both the numerator and the denominator, and both a |
| q1526 | debit_card_specializing | FAIL | dataset issue + hard question | — | sop.md:L74 | -581.5243 | 1225_2209_unified_r1 | "paid 634.8" identifies the customer through a single purchase of that amount on that date -- a purchase-level condition, not a monthly tota |
| q1529 | debit_card_specializing | FAIL | dataset issue | — | sop.md:L86 | 5124646.35 \| 67156.94 | 1225_2209_unified_r1 | "Amount spent by a customer" is that customer's total consumption across all gas stations -- a question about the customer's monthly figures |
| q1531 | debit_card_specializing | FAIL | dataset issue + hard question | — | sop.md:L96 | 12459 \| 22.5452 \| CZK | 1225_2209_unified_r1 | "Top spending customer" is decided by the customer's total consumption across all gas stations (the month-by-month figures), not by adding u |
| q1028 | european_football_2 | FAIL | dataset issue | — | sop.md:L409 | Rangers \| Celtic | 1225_2209_unified_r1 | "Away team won the most" = per away team, count how many matches it won away in that league and season, and take the largest count. The "201 |
| q1029 | european_football_2 | FAIL | dataset issue | — | sop.md:L331 | 80 \| 78 \| 78 \| 77 | 1225_2209_unified_r1 | "Speed in which attacks are put together" and "build-up play speed" are the same team attribute -- the question names one quantity twice. "H |
| q1037 | european_football_2 | FAIL | dataset issue | Counting object | sop.md:L528 | 28.868144690781797 | 1225_2209_unified_r1 | "Percentage of players" counts **players**, not rating records: one player counts once in both the numerator and the denominator, even thoug |
| q1058 | european_football_2 | UNCERTAIN | dataset issue | — | sop.md:L445 | Juan Quero | 1225_2209_unified_r1 | The question compares exactly two players: the tallest and the shortest one. Compare their average finishing rates over their dated records |
| q1080 | european_football_2 | FAIL | dataset issue | Counting object | sop.md:L431 | 189 | 1225_2209_unified_r1 | "Among the players ... how many of them" counts **players**: one player counts once, even though a player has many dated records (and his pr |
| q1094 | european_football_2 | FAIL | dataset issue | Time-series aggregation | sop.md:L355 | 15.2542 | 1225_2209_unified_r1 | A player's rating is a **dated series of observations**, not one number: the same player has many rating records over the years. A question |
| q1107 | european_football_2 | UNCERTAIN | dataset issue | Time-series aggregation | sop.md:L363 | 2013-02-15 | 1225_2209_unified_r1 | A player's scores are a dated series. "His highest crossing score" is the largest value in that series, and he can carry it on more than one |
| q1115 | european_football_2 | FAIL | dataset issue | Time-series aggregation | sop.md:L507 | 33.89830508474576 | 1225_2209_unified_r1 | The question names a date, so take each player's rating record of that day, then express how much higher the first is as a percentage of the |
| q1124 | european_football_2 | FAIL | hard question | — | sop.md:L397 | 3339 | 1225_2209_unified_r1 | "Tend to be attacking when their mates were doing attack moves" is the **high** attacking work rate; the answer is the list of players carry |
| q1133 | european_football_2 | FAIL | dataset issue | — | sop.md:L481 | 6 | 1225_2209_unified_r1 | "Born after the 1990s" here means born **after 1990** -- the players born from 1991 on whose name starts with Aaron. (Read literally as "aft |
| q1135 | european_football_2 | FAIL | dataset issue | — | sop.md:L378 | 41496 \| 166963 \| 8893 \| 168342 | 1225_2209_unified_r1 | Two readings decide this question, and both must be right: - **Right-footed**: only records whose preferred foot is the right one compete. - |
| q1136 | european_football_2 | FAIL | dataset issue | — | sop.md:L494 | 2 | 1225_2209_unified_r1 | "The highest potential score for crossing" is the highest score in the **crossing** column (the best a player can reach at crossing), not th |
| q1144 | european_football_2 | FAIL | dataset issue | Time-series aggregation | sop.md:L389 | 13 \| 13 | 1225_2209_unified_r1 | The heaviest player is the one with the largest weight; his attributes are a dated series, and with no date in the question take his **prese |
| q1148 | european_football_2 | FAIL | dataset issue | — | sop.md:L456 | 17.585895117540687 | 1225_2209_unified_r1 | Two readings decide this question: - "An overall strength of more than 70" is the player's **overall rating** above 70 -- the overall talent |
| q94 | financial | FAIL | dataset issue | Denominator ambiguity | sop.md:L1011 | 3214 \| 4431 | 1225_2209_unified_r1 | Two conditions pick one person and one district: the oldest female client (`gender = 'F'`, smallest `birth_date`) **within the district whos |
| q95 | financial | FAIL | dataset issue | Denominator ambiguity | sop.md:L1019 | 1372 | 1225_2209_unified_r1 | Both conditions apply to the same pick: the client with the largest `birth_date` (youngest) **inside the district whose average salary `A11` |
| q115 | financial | FAIL | dataset issue | Text-as-number | sop.md:L1027 | 40 | 1225_2209_unified_r1 | "The branch in south Bohemia with the biggest number of inhabitants" is the district with `A3 = 'south Bohemia'` whose `A4` (inhabitants) is |
| q129 | financial | UNCERTAIN | dataset issue | — | sop.md:L1049 | Hl.m. Praha \| Karvina \| Ostrava - mesto \| Zlin \| Olomouc \| Frydek - Mistek \| Brno - mesto \| Usti nad Orlici \| Rychnov nad Kneznou \| Brno - venkov | 1225_2209_unified_r1 | "Top ten withdrawals (non-credit card) by district" ranks the districts by the **total amount** of their non-card withdrawals (`type = 'VYDA |
| q152 | financial | FAIL | dataset issue | Denominator ambiguity | sop.md:L1071 | 9675.038461538461 | 1225_2209_unified_r1 | The candidates are the **distinct districts** with `A15 > 4000` that hold at least one account opened in 1997 or later -- **26 regions** -- |
| q186 | financial | FAIL | dataset issue | Counting object | sop.md:L1086 | 52.12765957446808 | 1225_2209_unified_r1 | A client "requests weekly statements" when they hold an account whose frequency is `'POPLATEK TYDNE'` (link clients to accounts through `dis |
| q847 | formula_1 | FAIL | dataset issue | Text-as-number | sop.md:L1121 | Räikkönen | 1225_2209_unified_r1 | The best lap in the second qualifying period is the smallest **non-empty** `q2` time of race 19: Kimi **Räikkönen**, `1:34.188`. The dataset |
| q879 | formula_1 | FAIL | dataset issue | Text-as-number | sop.md:L1139 | Brazilian | 1225_2209_unified_r1 | "Fastest lap speed" is the largest **numeric** `fastestLapSpeed`: **257.320** km/h, whose driver is **Brazilian**. The dataset's own query o |
| q906 | formula_1 | UNCERTAIN | dataset issue | Missing partition / sample window | sop.md:L1175 | Malaysian Grand Prix \| 8 | 1225_2209_unified_r1 | The dataset holds **no 2007 Australian Grand Prix** (his real first race is absent from `races`), so his first race in the data is the **Mal |
| q951 | formula_1 | FAIL | dataset issue | Counting object | sop.md:L1202 | 1 | 1225_2209_unified_r1 | **One** Japanese constructor carries zero points in exactly two standings rows: **Kojima**. The dataset's own query reports the row count (2 |
| q962 | formula_1 | FAIL | dataset issue | — | sop.md:L1217 | 100 | 1225_2209_unified_r1 | Counted over **drivers**: every one of the 52 drivers of the 2000-2005 seasons was born before 1985, and all 52 have a race with more than 5 |
| q963 | formula_1 | FAIL | dataset issue | Counting object | sop.md:L1225 | 9 | 1225_2209_unified_r1 | Count **drivers**, not lap records: **9** French drivers hold a lap under two minutes (compare the time numerically, e.g. `milliseconds < 12 |
| q1011 | formula_1 | UNCERTAIN | dataset issue | Text-as-number | sop.md:L1240 | Lewis Hamilton \| Daniel Ricciardo \| Kimi Räikkönen \| Sebastian Vettel \| Valtteri Bottas \| Daniil Kvyat \| Michael Schumacher \| Felipe Massa | 1225_2209_unified_r1 | Rank the drivers by their **shortest lap** using the numeric `milliseconds` column and take the top twenty; the first eight are Lewis Hamilt |
| q1322 | student_club | FAIL | dataset issue | — | sop.md:L1267 | 4 | 1225_2209_unified_r1 | A meeting is an event with `type = 'Meeting'`; "attended by more than 10 members" means more than ten attendance rows. **Four** meetings qua |
| q1404 | student_club | FAIL | dataset issue | Type / dimension mismatch | sop.md:L1303 | Food \| 121.14 \| Advertisement \| 54.25 \| 175.39 | 1226_0000_unified_r1_fix12 | Approved expenses for the October Meeting fall under two budget categories: **Food** (2 approved expenses, total **121.14**) and **Advertise |
| q772 | superhero | FAIL | dataset issue | — | sop.md:L1344 | Green \| Blond \| No Colour \| Brown \| Silver \| Violet \| Black | 1225_2209_unified_r1 | List the **colour names**, one row per hero: **Buffy** (eyes Green, hair Blond, skin No Colour), **Elastigirl** (Brown, Brown, No Colour), * |
| q1152 | thrombosis_prediction | FAIL | dataset issue | Sign / direction | sop.md:L1407 | 0.7636363636363637 | 1225_2209_unified_r1 | The question asks the ratio of **outpatient to inpatient** among SLE patients, so the outpatient count sits on top: 84 / 110 = **0.763636363 |
| q1205 | thrombosis_prediction | FAIL | dataset issue | Boolean inversion | sop.md:L1440 | 0 | 1225_2209_unified_r1 | Patient 57266 is male with UA readings 6.2 and 5.4 -- both **within** the normal male range (UA <= 8.0). The answer must carry the dataset's |
| q1241 | thrombosis_prediction | FAIL | dataset issue | Counting object | sop.md:L1475 | 36 \| 82 | 1225_2209_unified_r1 | Abnormal platelet level is `PLT <= 100` or `PLT >= 400`. The number of **patients** below the range is **36** and above it is **82** (so mor |
| q1247 | thrombosis_prediction | FAIL | dataset issue | SQL precedence | sop.md:L1486 | 6 | 1225_2209_unified_r1 | Normal WBC is between 3.5 and 9.0; abnormal fibrinogen is `FG <= 150` or `FG >= 450`. Apply **all** the conditions together -- male, normal |
| q1251 | thrombosis_prediction | FAIL | dataset issue | — | sop.md:L1492 | 136 | 1225_2209_unified_r1 | Higher than normal is `IGG >= 2000`, counted over patients of the laboratory table: **136**. The dataset's own query additionally joins `Exa |
| q1265 | thrombosis_prediction | FAIL | dataset issue | SQL precedence | sop.md:L1523 | 35 | 1225_2209_unified_r1 | A normal anti-RNP reads `'negative'` or `'0'`, and the admission is `Admission = '+'`. Apply **both** conditions: **35** patients. The datas |
| q197 | toxicology | FAIL | dataset issue | — | sop.md:L1558 | 2.161290322580645 | 1225_2209_unified_r1 | The average is taken over **all** single-bonded molecules -- including the ones with no oxygen atom (they count as zero): **2.16129032258064 |
| q198 | toxicology | FAIL | dataset issue | — | sop.md:L1566 | 20.25 | 1225_2209_unified_r1 | The average is taken over **all** carcinogenic molecules (`label = '+'`), counting each molecule's single bonds (molecules without any singl |
| q207 | toxicology | UNCERTAIN | dataset issue | — | sop.md:L1574 | c \| o \| n \| s \| ca | 1225_2209_unified_r1 | The elements are the atoms that actually sit in a double bond (join `atom` to `bond` through `connected`, `bond_type = '='`): **c, o, n, s a |
| q218 | toxicology | FAIL | dataset issue | — | sop.md:L1587 | 99.34210526315789 | 1225_2209_unified_r1 | Of the **152** carcinogenic molecules only **one** contains fluorine, so **151/152 = 99.34210526315789%** do not. The dataset's own query co |
| q234 | toxicology | FAIL | dataset issue | — | sop.md:L1600 | 3 | 1225_2209_unified_r1 | Molecule TR009 has **3** bonds involving its atom `TR009_12` (via `connected`). The dataset's own query tests `'_1'` and `'_2'` (a typo for |
| q263 | toxicology | FAIL | dataset issue | Join fan-out | sop.md:L1623 | 3.4823684499615513 | 1225_2209_unified_r1 | Among the single-bond molecules, count each molecule **once** and take chlorine atoms over all their atoms: **3.4823684499615513** (about 3. |

## Counts

**By typology type**

| Typology type | Count |
|---|---:|
| Counting object | 10 |
| Time-series aggregation | 4 |
| Text-as-number | 4 |
| Denominator ambiguity | 3 |
| Join fan-out | 2 |
| Missing partition / sample window | 2 |
| SQL precedence | 2 |
| Counting object; Half condition | 1 |
| Type / dimension mismatch | 1 |
| Sign / direction | 1 |
| Boolean inversion | 1 |
| — (not assigned) | 43 |

**By scenario**

| Scenario | Count |
|---|---:|
| european_football_2 | 14 |
| card_games | 12 |
| debit_card_specializing | 11 |
| codebase_community | 8 |
| formula_1 | 7 |
| financial | 6 |
| thrombosis_prediction | 6 |
| toxicology | 6 |
| student_club | 2 |
| california_schools | 1 |
| superhero | 1 |
