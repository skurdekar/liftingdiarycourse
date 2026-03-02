# UI Coding Standards

## Component Library

**All UI components MUST use [shadcn/ui](https://ui.shadcn.com/) exclusively.**

- Do **NOT** create custom UI components. If a UI element is needed, find the appropriate shadcn/ui component.
- Do **NOT** use any other component libraries (e.g. MUI, Chakra, Radix directly, etc.).
- shadcn/ui components live in `src/components/ui/`. Add new ones via the CLI:

```bash
npx shadcn@latest add <component-name>
```

Examples of correct usage:

```tsx
// ✅ Correct — use shadcn components
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

// ❌ Wrong — do not create custom components
const MyButton = ({ children }) => <button className="...">{children}</button>
```

## Date Formatting

All date formatting **MUST** use [date-fns](https://date-fns.org/).

### Required Format

Dates must be displayed in the following format: `1st Sep 2025`, `2nd Aug 2025`, `3rd Jan 2026`, etc.

This uses the `do MMM yyyy` format token in date-fns.

### Usage

```tsx
import { format } from "date-fns"

// ✅ Correct
format(new Date(date), "do MMM yyyy")
// → "1st Sep 2025"
// → "2nd Aug 2025"
// → "23rd Jan 2026"

// ❌ Wrong — do not use toLocaleDateString, Intl, or manual string building
new Date(date).toLocaleDateString()
```

### Installing date-fns

date-fns should already be available. If not:

```bash
npm install date-fns
```
