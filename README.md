# The Funniest Excuse for Skipping a Meeting
[![make.fun competition](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![make.fun rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/QGYB/makefun-skipping-meeting/rank.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![make.fun reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/QGYB/makefun-skipping-meeting/reward.svg)](https://make.fun/bounty/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)

## The line

> Can't make the 3pm. I put "fluent Portuguese" on my CV in 2014 and the Lisbon office just walked in. I'm in the ceiling. Say I died.

## Why this line works

- **It is a real excuse.** It opens with the plain message you would actually send ("Can't make the 3pm") and gives a concrete reason the speaker cannot walk into that room.
- **The setup is a lie everyone has told.** Most people have rounded a skill up on a CV. The reader is on the speaker's side before anything goes wrong.
- **The detail does the work.** "In 2014" says the lie has sat quietly for over a decade. "The Lisbon office just walked in" says it ran out a minute ago.
- **It escalates twice.** "I'm in the ceiling" is the first jump, delivered as a flat status update. "Say I died" is the second: the speaker would rather be dead than be asked one question in Portuguese.
- **It sounds like a real person.** Four short sentences, no wordplay, no signposting. It reads like a message typed one-handed from above the ceiling tiles.
- **It is fresh.** No toddler, pet, Wi-Fi, lift or calendar joke. The speaker caused the problem and is handling it badly.
- **It is tight.** 132 characters, with the hardest laugh in the last three words.

## Tournament note

This line replaced the previous entry ("I waved back at someone who wasn't waving at me... We're almost at the airport") after a local pairwise tournament using the judge brief verbatim, every pair judged in both A/B orders with several judgments per order.

- **Field:** 48 new candidates across oddly specific observation, status flip, reversal, literalization, analogy and modern-tech mechanisms, screened to 12 (480 judgments), then to 4 finalists (408 judgments).
- **Versus the previous entry:** 18 of 24 in the final stage (75%) and 24 of 24 in a confirmation round, 42 of 48 overall (87.5%).
- **Versus the neighbours:** against the ten entries ranked around #6 in round 2 it won 126 of 136 (92.6%); the previous entry won 104 of 136 (76.5%) on the same schedule. It matched or beat the previous entry against every one of the ten.
- **Closest matchup:** the goose-and-bagel line, where the final stage was level at 5 of 8 each. A larger rerun gave this line 29 of 32 and the previous entry 24 of 32.
- **Scale:** 1,520 judgments in total, all valid.
- **Caveat:** the local judges were Claude subagents (Sonnet and Haiku) judging in batches, not the live judge model, so these numbers show local preference and do not predict the live rank.

## Run

```
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Writes the line to `entry.txt` in the output directory.
