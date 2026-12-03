A design token gives a decision a name. The useful question is which decision it names. Ink is a visual ingredient. Text is a role. A label in a warning message is a particular use of that role.

## Begin with the role

A theme can start with a handful of semantic roles: background, surface, text, muted text, border, and accent. These names translate readily into HTML and CSS and give code reviews a shared vocabulary.

A component should use the role with a clear reason. A separator could use the border role. A link could use the accent role if that choice still conveys the link affordance in all states. A third palette might later assign those roles new color values without rewriting each component.

```css
:root {
  --surface: #f7f6f2;
  --text: #252421;
  --accent: #a43a2b;
}

[data-theme="dark"] {
  --surface: #1b1a19;
  --text: #f1eee9;
  --accent: #ed927e;
}
```

## Test a pair, not a swatch

Colors appear in relationships: text on a surface, a selected state next to an idle state, a focused control against its surroundings. Review these pairings in their actual components, including the narrow layout and the unfocused state.

Document the relationship beside the token if it is intentional. Including why a pair exists helps someone assess a future palette change without reconstructing the original conversation.

## Revisit the names

New tokens earn their place when a repeated decision starts to diverge. If three kinds of controls use three unrelated focus indicators, there is likely a useful semantic role available. A single color or dimension can stay local when its purpose belongs to one component.

A compact system is easier to read when onboarding, applying a new theme, or investigating a regression. Its size reflects the decisions the product makes repeatedly.
