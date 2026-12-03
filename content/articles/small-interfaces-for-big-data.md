A time-series chart invites a sequence of questions. What changed? When did it change? Which points support the interpretation? An interface gets more useful when it can carry a reader from the first question to the last without losing the selected time window.

## Pick a readable window

Start with a human-scale span such as the last seven days. Use axis labels that fit at mobile widths and keep dates tied to a documented timezone. Show the full available range near the window controls so readers know where they are in the data.

If the chart accepts a custom date range, allow the same operation through keyboard inputs. That gives a second way to set precise dates from a reference or an incident report.

## Preserve absence

An unexpected zero and an absent observation carry very different meanings. Keep the absence explicit as early as possible in the pipeline, before marks are drawn or summaries computed.

```typescript
type Observation = {
  timestamp: string;
  value: number | null;
};

function observedValues(samples: readonly Observation[]) {
  return samples.flatMap(({ value }) => value === null ? [] : [value]);
}
```

A line can break at the gap. A companion table can name the absent value. The two representations then tell the same story.

## Keep the source close

Use the chart for patterns and the table for values. A traceable data point gives the reader enough context to assess an apparent change. For dashboard design, the smallest useful interaction might be a shared time filter that leaves both views in sync.

A good first usability test is to ask someone to identify one change and explain which observation led to it. Their path through the interface often reveals where scope, scale, or labeling needs work.
