# Design System Files

This directory contains the VGVT design system documentation and styles.

## Files

- `design-system.md` - Complete design system documentation
  - Color palette (Primary, Secondary, Tertiary)
  - Typography scale
  - Spacing tokens
  - Component patterns
  - Usage examples

- `globals.css` - Global styles (located in `/app/globals.css`)
  - Tailwind base styles
  - Component classes
  - Utility classes
  - Typography defaults

## Quick Reference

### Colors
- **Primary Blue**: `primary-600` (#2563eb) - Main brand color
- **Secondary Saffron**: `secondary-600` (#ea580c) - Accent color
- **Tertiary Green**: `tertiary-600` (#16a34a) - Wellness/Yoga accent

### Typography
- **H1**: `text-h1` (48px, bold)
- **H2**: `text-h2` (36px, semi-bold)
- **H3**: `text-h3` (30px, semi-bold)
- **H4**: `text-h4` (24px, semi-bold)
- **Body**: `text-body` (16px, regular)

### Spacing
- Base unit: 4px
- Common: `p-4`, `p-6`, `p-8` (padding)
- Sections: `py-12`, `py-16` (vertical spacing)

### Components
- Buttons: `.btn-primary`, `.btn-secondary`, `.btn-outline`
- Cards: `.card`, `.card-hover`
- Sections: `.section`, `.section-sm`, `.section-lg`

## Usage

Import the design system in your components:

```tsx
// Use Tailwind classes
<button className="btn-primary">Click Me</button>

// Or use utility classes
<div className="card-hover">
  <h3 className="text-h3">Title</h3>
  <p className="text-body">Content</p>
</div>
```

See `design-system.md` for complete documentation.

