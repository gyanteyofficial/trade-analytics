---
name: Math global not accessible in Angular templates
description: Angular templates cannot reference JS globals like Math directly
---

## Rule
Angular component templates cannot access `Math`, `Number`, `JSON` or other global objects directly.

**Why:** Angular templates compile to a restricted scope — only class members are in scope.

## How to apply
Expose as a component property:
```ts
abs = Math.abs;
```
Then use `abs(value)` in the template instead of `Math.abs(value)`.
