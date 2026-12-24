Modal dialog — destructive confirms, short tasks, blocking errors.

```jsx
<Modal open={open} title="Delete 12 products?" onClose={close} dismissOnBackdrop={false}
  footer={<><Button onClick={close}>Cancel</Button><Button variant="danger">Delete 12 products</Button></>}>
  This deletes 12 products permanently. This can’t be undone.
</Modal>
```

A white panel with a hairline, 12px radius and shadow-lg over a Graphite scrim (no blur); title 18px / 600; the footer is a recessed `surface` band under a hairline with actions right-aligned, primary or danger rightmost. A panel too tall for the window scrolls, so the footer is always reachable. On phones use a Sheet instead.

Destructive confirms: the red danger button repeats the verb, zero humor, backdrop click does not dismiss (`dismissOnBackdrop={false}`), Escape does. It is a real `<dialog>`: focus is trapped inside, starts on the first field or the safe first action (Cancel), and returns to what opened it.

In a mockup, a design canvas or a slide, pass `static`: it draws the open dialog in place of opening one, so it doesn't cover the page or take focus.
