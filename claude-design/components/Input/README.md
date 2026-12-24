Text input — always inside a Field with a visible label.

```jsx
<Input placeholder="ACME-0042" />
<Input invalid defaultValue="bad value" />
```

40px tall with 14px text; 48px with 16px text on touch, so phones don't zoom on focus. Select and Textarea share the look. Disabled inputs take the `surface` fill with subtle ink, never a faded opacity.
