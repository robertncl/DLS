Bottom sheet — a Modal for phones: it rises from the bottom edge with its actions stacked within reach of a thumb.

```jsx
<Sheet open={open} title="Cancel order #4416?" onClose={close} dismissOnBackdrop={false}
  footer={<>
    <Button size="lg" block onClick={close}>Keep order</Button>
    <Button variant="danger" size="lg" block>Cancel order</Button>
  </>}>
  This cancels 1 item and refunds $89.00 to your card.
</Sheet>
```

Same reasons to interrupt and same copy rules as a Modal. From 640px the same markup centres itself and reads as one.

**Order the buttons safe action first, primary or danger last**, as in a Modal. On phones the stack is drawn from the bottom up, so the primary or danger action sits on top; from 640px it is rightmost.

12px radius on the top corners only, shadow-lg, at most 90% of the window height, padded for the bottom safe area. Escape closes it; so do a backdrop tap or dragging the handle down, unless `dismissOnBackdrop={false}`, which every destructive confirm sets. One sheet at a time: a sheet never opens a modal or another sheet, and more than ~4 fields is a screen.

In a mockup, a design canvas or a slide, pass `static` to draw it in place of opening it.
