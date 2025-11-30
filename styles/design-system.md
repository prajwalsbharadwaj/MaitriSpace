# VGVT Design System

Design system for Vignana Gnana Vikasa Trust® - A minimal, professional system reflecting trust, knowledge, and Indian heritage.

## Color Palette

### Primary Colors

**Primary Blue** - Trust, Knowledge, Professionalism
- `primary-50`: #eff6ff (Lightest)
- `primary-100`: #dbeafe
- `primary-200`: #bfdbfe
- `primary-300`: #93c5fd
- `primary-400`: #60a5fa
- `primary-500`: #3b82f6 (Base)
- `primary-600`: #2563eb (Main brand color)
- `primary-700`: #1d4ed8
- `primary-800`: #1e40af
- `primary-900`: #1e3a8a (Darkest)

**Secondary Saffron** - Indian Heritage, Wisdom, Energy
- `secondary-50`: #fff7ed
- `secondary-100`: #ffedd5
- `secondary-200`: #fed7aa
- `secondary-300`: #fdba74
- `secondary-400`: #fb923c
- `secondary-500`: #f97316 (Base)
- `secondary-600`: #ea580c (Main accent)
- `secondary-700`: #c2410c
- `secondary-800`: #9a3412
- `secondary-900`: #7c2d12

**Tertiary Green** - Growth, Harmony, Nature (Yoga/Wellness)
- `tertiary-50`: #f0fdf4
- `tertiary-100`: #dcfce7
- `tertiary-200`: #bbf7d0
- `tertiary-300`: #86efac
- `tertiary-400`: #4ade80
- `tertiary-500`: #22c55e (Base)
- `tertiary-600`: #16a34a (Main accent)
- `tertiary-700`: #15803d
- `tertiary-800`: #166534
- `tertiary-900`: #14532d

### Neutral Colors

**Gray Scale** - Text, Backgrounds, Borders
- `gray-50`: #f9fafb (Lightest background)
- `gray-100`: #f3f4f6
- `gray-200`: #e5e7eb
- `gray-300`: #d1d5db
- `gray-400`: #9ca3af
- `gray-500`: #6b7280
- `gray-600`: #4b5563 (Body text)
- `gray-700`: #374151 (Headings)
- `gray-800`: #1f2937
- `gray-900`: #111827 (Darkest text)

### Semantic Colors

- **Success**: `tertiary-600` (#16a34a)
- **Warning**: `secondary-500` (#f97316)
- **Error**: `red-600` (#dc2626)
- **Info**: `primary-600` (#2563eb)

## Typography Scale

### Font Families

- **Primary**: Inter (Sans-serif) - Modern, readable, professional
- **Headings**: Inter (Semi-bold/Bold) - Clear hierarchy
- **Body**: Inter (Regular) - Optimal readability

### Type Scale

**H1 - Hero/Page Title**
- Font Size: `3rem` (48px)
- Line Height: `1.2` (1.2)
- Font Weight: `700` (Bold)
- Letter Spacing: `-0.02em`
- Usage: Main page titles, hero sections

**H2 - Section Headings**
- Font Size: `2.25rem` (36px)
- Line Height: `1.3` (1.3)
- Font Weight: `600` (Semi-bold)
- Letter Spacing: `-0.01em`
- Usage: Major section headings

**H3 - Subsection Headings**
- Font Size: `1.875rem` (30px)
- Line Height: `1.4` (1.4)
- Font Weight: `600` (Semi-bold)
- Letter Spacing: `0`
- Usage: Subsection titles, card headings

**H4 - Small Headings**
- Font Size: `1.5rem` (24px)
- Line Height: `1.5` (1.5)
- Font Weight: `600` (Semi-bold)
- Letter Spacing: `0`
- Usage: Small section titles, list headings

**Body Large**
- Font Size: `1.125rem` (18px)
- Line Height: `1.75` (1.75)
- Font Weight: `400` (Regular)
- Usage: Lead paragraphs, important text

**Body (Default)**
- Font Size: `1rem` (16px)
- Line Height: `1.625` (1.625)
- Font Weight: `400` (Regular)
- Usage: Standard body text, paragraphs

**Body Small**
- Font Size: `0.875rem` (14px)
- Line Height: `1.5` (1.5)
- Font Weight: `400` (Regular)
- Usage: Captions, metadata, fine print

## Spacing Tokens

### Base Unit: 4px (0.25rem)

All spacing uses multiples of 4px for consistency.

**Scale:**
- `0`: 0px
- `1`: 4px (0.25rem)
- `2`: 8px (0.5rem)
- `3`: 12px (0.75rem)
- `4`: 16px (1rem)
- `5`: 20px (1.25rem)
- `6`: 24px (1.5rem)
- `8`: 32px (2rem)
- `10`: 40px (2.5rem)
- `12`: 48px (3rem)
- `16`: 64px (4rem)
- `20`: 80px (5rem)
- `24`: 96px (6rem)

### Usage Guidelines

**Padding:**
- Small components: `p-4` (16px)
- Medium components: `p-6` (24px)
- Large components: `p-8` (32px)
- Sections: `py-12` (48px vertical)

**Margin:**
- Between elements: `mb-4` to `mb-6` (16-24px)
- Section spacing: `mb-12` to `mb-16` (48-64px)
- Container padding: `px-4` (16px)

**Gap (Grid/Flex):**
- Small gaps: `gap-4` (16px)
- Medium gaps: `gap-6` (24px)
- Large gaps: `gap-8` (32px)

## Border Radius

- `none`: 0px
- `sm`: 4px (0.25rem) - Small elements
- `base`: 8px (0.5rem) - Default, cards
- `md`: 12px (0.75rem) - Medium components
- `lg`: 16px (1rem) - Large components
- `xl`: 24px (1.5rem) - Hero sections
- `full`: 9999px - Pills, circles

## Shadows

- `shadow-sm`: Small shadow for subtle elevation
- `shadow`: Default shadow for cards
- `shadow-md`: Medium shadow for hover states
- `shadow-lg`: Large shadow for modals
- `shadow-xl`: Extra large for hero sections

## Breakpoints (Responsive)

- `sm`: 640px - Small tablets
- `md`: 768px - Tablets
- `lg`: 1024px - Desktops
- `xl`: 1280px - Large desktops
- `2xl`: 1536px - Extra large screens

## Component Patterns

### Buttons
- Primary: `bg-primary-600 text-white hover:bg-primary-700`
- Secondary: `bg-secondary-600 text-white hover:bg-secondary-700`
- Outline: `border-2 border-primary-600 text-primary-600 hover:bg-primary-50`

### Cards
- Background: `bg-white`
- Border: `border border-gray-200`
- Radius: `rounded-lg`
- Shadow: `shadow-md hover:shadow-lg`
- Padding: `p-6`

### Links
- Default: `text-primary-600 hover:text-primary-700`
- Underline on hover: `hover:underline`

## Usage Examples

### Hero Section
```tsx
<section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
  <h1 className="text-5xl font-bold mb-6">Title</h1>
  <p className="text-xl text-primary-100">Description</p>
</section>
```

### Card Component
```tsx
<div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
  <h3 className="text-2xl font-semibold mb-4">Card Title</h3>
  <p className="text-gray-700">Card content</p>
</div>
```

### Button
```tsx
<button className="bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors">
  Click Me
</button>
```

## Design Principles

1. **Clarity**: Clean, readable typography and spacing
2. **Trust**: Professional blue palette conveys reliability
3. **Heritage**: Saffron accents honor Indian cultural roots
4. **Balance**: Harmonious use of space and color
5. **Accessibility**: High contrast, readable font sizes
6. **Simplicity**: Minimal design, focused on content

