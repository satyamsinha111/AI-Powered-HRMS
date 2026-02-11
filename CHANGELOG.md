# Design Changelog - Apple-like Refinements

## Typography

### Headings
```
Before: text-2xl font-medium
After:  text-3xl font-semibold tracking-tight
```

### Section Headers
```
Before: text-lg font-medium mb-4
After:  text-lg font-semibold mb-5 tracking-tight
```

### Labels (Form & Cards)
```
Before: text-sm text-neutral-600 mb-1
After:  text-xs font-semibold text-neutral-600 mb-2 uppercase tracking-wide
```

### Body Text in Tables
```
Before: text-base (15px)
After:  text-sm (13px)
```

---

## Spacing

### Page Container
```
Before: p-8
After:  p-10 max-w-[1600px] mx-auto
```

### Section Spacing
```
Before: space-y-8 (32px)
After:  space-y-12 (48px)
```

### Card Grid Gaps
```
Before: gap-4 (16px)
After:  gap-6 (24px)
```

### Heading Margins
```
Before: mb-8
After:  mb-10 to mb-12
```

---

## Tables

### Container
```
Before: <table>
After:  <div border border-neutral-200 rounded-lg>
        <table>
```

### Header Row
```
Before: border-b border-neutral-200
After:  border-b border-neutral-200 bg-neutral-50
```

### Header Cells
```
Before: px-4 py-3 text-sm font-medium text-neutral-600
After:  px-6 py-3.5 text-xs font-semibold text-neutral-600 uppercase tracking-wide
```

### Body Cells
```
Before: px-4 py-3 text-base text-neutral-900
After:  px-6 py-4 text-sm text-neutral-900
```

### Row Dividers
```
Before: border-b border-neutral-100
After:  divide-y divide-neutral-100 (on tbody)
```

---

## Buttons

### Primary Button
```
Before: px-4 py-2 text-base bg-primary font-medium
After:  px-5 py-2.5 text-sm bg-primary font-semibold rounded-lg shadow-sm
```

### Secondary Button
```
Before: bg-neutral-100 hover:bg-neutral-200
After:  bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 rounded-lg
```

---

## Form Inputs

### Input Fields
```
Before: px-3 py-2 text-base border focus:ring-1
After:  px-4 py-2.5 text-sm border rounded-lg focus:ring-2 focus:ring-neutral-900
```

### Labels
```
Before: text-sm font-medium mb-1.5
After:  text-sm font-semibold mb-2
```

---

## Cards

### Leave Balance Cards
```
Before: bg-neutral-50 p-4
After:  bg-neutral-50 border border-neutral-200 rounded-lg p-6
```

### Card Label
```
Before: text-sm text-neutral-600 mb-1
After:  text-xs font-semibold text-neutral-600 mb-2 uppercase tracking-wide
```

### Card Value
```
Before: text-2xl font-medium
After:  text-3xl font-semibold tracking-tight
```

---

## Badges

### Structure
```
Before: inline-flex px-2 py-0.5 text-xs font-medium
After:  inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-md border
```

### Colors
```
Before: bg-green-50 text-green-700
After:  bg-green-50 text-green-700 border-green-200
```

---

## Modal

### Container
```
Before: bg-white max-w-lg
After:  bg-white max-w-lg rounded-xl shadow-2xl
```

### Backdrop
```
Before: bg-black bg-opacity-20
After:  bg-black/30 backdrop-blur-sm
```

### Padding
```
Before: px-6 py-4
After:  px-8 py-6
```

### Title
```
Before: text-xl font-medium
After:  text-xl font-semibold tracking-tight
```

---

## Tabs

### Tab Buttons
```
Before: space-x-8 pb-3 text-base font-medium
After:  space-x-10 pb-4 text-sm font-semibold
```

### Active State
```
Before: border-neutral-900 text-neutral-900
After:  border-neutral-900 text-neutral-900 (same)
```

### Inactive Hover
```
Before: hover:text-neutral-700
After:  hover:text-neutral-700 hover:border-neutral-300
```

### Content Padding
```
Before: py-6
After:  py-8
```

---

## Sidebar

### Nav Items
```
Before: px-3 py-2 text-base
After:  px-4 py-2.5 text-sm rounded-md
```

### Active State
```
Before: bg-white text-neutral-900 font-medium
After:  bg-white text-neutral-900 font-semibold shadow-sm
```

### Container
```
Before: px-4 py-6
After:  px-5 py-8
```

---

## Header

### Container
```
Before: px-6 py-4
After:  px-8 py-5 (with max-w-[1600px] mx-auto wrapper)
```

### Title
```
Before: text-xl font-medium
After:  text-xl font-semibold tracking-tight
```

---

## Global CSS

### Font Smoothing
```
Added:
- font-feature-settings: 'kern' 1, 'liga' 1
- -webkit-font-smoothing: antialiased
- -moz-osx-font-smoothing: grayscale
```

### Heading Weights
```
Before: h1-h6 @apply font-medium
After:  h1 @apply font-semibold tracking-tight
        h2-h3 @apply font-medium tracking-tight
        h4-h6 @apply font-medium
```

---

## Tailwind Config

### Typography Scale
```
Added letter-spacing to all sizes:
- xs:   0.6875rem, lineHeight: 1rem, letterSpacing: 0.01em
- sm:   0.8125rem, lineHeight: 1.25rem, letterSpacing: 0.005em
- base: 0.9375rem, lineHeight: 1.5rem, letterSpacing: -0.01em
- lg:   1.0625rem, lineHeight: 1.625rem, letterSpacing: -0.01em
- xl:   1.25rem, lineHeight: 1.75rem, letterSpacing: -0.015em
- 2xl:  1.625rem, lineHeight: 2rem, letterSpacing: -0.02em
- 3xl:  2rem, lineHeight: 2.25rem, letterSpacing: -0.025em (new)
```

### Spacing
```
Added:
- 26: 6.5rem
- 30: 7.5rem
```

### Letter Spacing
```
Added:
- tighter: -0.025em
- tight: -0.015em
- normal: 0
- wide: 0.01em
```

---

## Page-Specific Changes

### Dashboard
- Container: `p-10 max-w-[1600px]`
- Title: `text-3xl font-semibold mb-12 tracking-tight`
- Sections: `space-y-12`
- Section headers: `text-lg font-semibold mb-5 tracking-tight`

### Employee Detail
- Back link: `text-sm font-medium`
- Grid: `gap-x-12 gap-y-6`
- Labels: `text-xs font-semibold uppercase tracking-wide`

### All List Pages
- Consistent padding: `p-10`
- Consistent max-width: `1600px`
- Consistent heading style
- Consistent spacing

---

## Key Improvements

### Readability
- Better line heights
- Optimized letter spacing
- Improved contrast hierarchy

### Scannability
- More whitespace
- Clear visual grouping
- Better table density

### Premium Feel
- Refined shadows
- Subtle borders
- Rounded corners
- Smooth transitions

### Apple DNA
- System font refinement
- Negative tracking on large text
- Generous spacing
- Minimal, restrained design
- Quality over quantity

---

**Status**: ✅ All refinements complete, zero linting errors
