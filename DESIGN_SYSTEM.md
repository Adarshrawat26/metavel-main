# Metavel Design System

## Overview

This design system is built on **Tailwind CSS 4** with **shadcn/ui** components, **Radix UI** primitives, and a custom theming system using CSS variables. It supports dark mode, responsive layouts, and consistent animations.

---

## Technology Stack

### Core Framework
- **React** 18.3.1 with TypeScript
- **Vite** 6.3.5 (build tool)

### Styling
- **Tailwind CSS** 4.1.12 (utility-first CSS)
- **CSS Custom Properties** (theming)
- **Class Variance Authority (CVA)** 0.7.1 (variant management)
- **clsx** + **tailwind-merge** (class utilities)

### UI Libraries
- **Radix UI** (primitives: accordion, dialog, dropdown, select, tabs)
- **Material-UI** (@mui/material 7.3.5)
- **shadcn/ui** component patterns

### Animation
- **Framer Motion** 12.24.10
- **tw-animate-css** 1.3.8

### Theme Management
- **next-themes** 0.4.6 (dark mode support)

### Icons
- **Lucide React** 0.487.0
- **Material-UI Icons** 7.3.5

---

## Project Structure

```
src/
├── styles/              # Design system files
│   ├── fonts.css       # Font imports (Nunito Sans)
│   ├── tailwind.css    # Tailwind configuration
│   ├── theme.css       # Design tokens & CSS variables
│   └── index.css       # Main styles entry point
├── components/
│   ├── ui/             # shadcn/ui components (button, card, input, etc.)
│   ├── modules/        # Page-level components
│   └── shared/         # Shared components
```

---

## Design Tokens

### Color Palette

#### Light Mode
```css
:root {
  --background: #ffffff;
  --foreground: #000000;
  --muted: #f1f1f1;
  --muted-foreground: #666666;
  --border: #e5e5e5;
  --accent: #000000;
  --accent-foreground: #ffffff;
}
```

#### Dark Mode (OKLCH Color Space)
```css
.dark {
  --background: oklch(0.145 0 0);        /* Very dark background */
  --foreground: oklch(0.985 0 0);        /* Near white text */
  --primary: oklch(0.985 0 0);           /* White primary */
  --secondary: oklch(0.269 0 0);         /* Dark gray secondary */
  --destructive: oklch(0.396 0.141 25.723); /* Red for errors */
  --border: oklch(0.269 0 0);
  --input: oklch(0.269 0 0);
  --ring: oklch(0.439 0 0);
}
```

#### Brand Colors
- **Primary Accent**: `#FF7A45` (Orange)
- **Hover State**: `#F26636` (Darker Orange)

#### Chart Colors
- `--chart-1` through `--chart-5` (OKLCH)

#### Semantic Colors
- **Primary**: White (dark) / Black (light)
- **Secondary**: Gray tones
- **Destructive**: Red for errors/warnings
- **Muted**: Low contrast backgrounds
- **Accent**: Interactive elements

---

### Typography

#### Font Family
```css
font-family: 'Nunito Sans', system-ui, -apple-system, sans-serif;
```
- **Source**: Google Fonts
- **Fallback**: System UI fonts

#### Font Sizes
- **Base**: 17px
- **Small**: 12-14px
- **Medium**: 15-17px
- **Large**: 18-24px
- **Heading**: 24-48px

Tailwind scale: `text-xs`, `text-sm`, `text-base`, `text-lg`, `text-xl`, `text-2xl`, `text-3xl`, `text-4xl`

#### Font Weights
- **Normal**: 400 (`font-normal`)
- **Medium**: 500 (`font-medium`)
- **Bold**: 700 (`font-bold`)
- **Black**: 900 (`font-black`)

#### Typography Styles

**Headings (h1-h4):**
- Font weight: 700 (Bold)
- Letter spacing: -0.01em to -0.02em (tight)
- Line height: 1.2

**Labels & Buttons:**
- Text transform: Uppercase
- Letter spacing: 0.1em (wide tracking)
- Font size: 12px
- Font weight: 700-900

**Body Text:**
- Font size: 17px
- Line height: 1.6
- Font weight: 400

**Example:**
```tsx
<h1 className="text-4xl font-bold tracking-tight">Title</h1>
<p className="text-base leading-relaxed">Body text</p>
<button className="text-xs font-black uppercase tracking-widest">Button</button>
```

---

### Spacing & Sizing

Uses Tailwind's default spacing scale (based on 0.25rem = 4px):

#### Common Spacing
- `p-2` = 8px padding
- `p-4` = 16px padding
- `p-6` = 24px padding
- `p-8` = 32px padding
- `gap-2` = 8px gap
- `gap-4` = 16px gap
- `gap-6` = 24px gap
- `gap-8` = 32px gap
- `space-y-4` = 16px vertical spacing
- `space-y-8` = 32px vertical spacing

#### Container Widths
- **Small**: `max-w-[800px]`
- **Medium**: `max-w-[1200px]`
- **Large**: `max-w-[1400px]`
- **Full Width**: `max-w-full`

---

### Border Radius

```css
--radius: 8px;                              /* Base radius */
--radius-sm: calc(var(--radius) - 4px);     /* 4px */
--radius-md: calc(var(--radius) - 2px);     /* 6px */
--radius-lg: var(--radius);                 /* 8px */
--radius-xl: calc(var(--radius) + 4px);     /* 12px */
```

**Usage:**
- `rounded-sm` - 4px
- `rounded-md` - 6px
- `rounded-lg` - 8px
- `rounded-xl` - 12px
- `rounded-full` - Full circle/pill

---

### Shadows

Subtle shadow system:
- `shadow-none` - No shadow
- `shadow-sm` - Subtle shadow
- `shadow` - Default shadow
- `shadow-md` - Medium shadow
- `shadow-lg` - Large shadow

**Common Patterns:**
```tsx
<div className="shadow-sm hover:shadow-md transition-shadow">
  Card with hover effect
</div>
```

---

## Component Architecture

### Component Styling Approach

1. **Utility-first**: Tailwind utility classes
2. **Variant system**: CVA for managing variants
3. **CSS custom properties**: For theming
4. **Class merging**: `cn()` utility

### Utility Function

```typescript
// src/components/ui/utils.ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

### Component Pattern Example

**Button Component:**
```typescript
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  // Base styles
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-white hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-6",
        icon: "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface ButtonProps 
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
```

**Usage:**
```tsx
<Button variant="default" size="lg">Click Me</Button>
<Button variant="outline" size="sm">Cancel</Button>
<Button variant="ghost" size="icon"><Icon /></Button>
```

---

## UI Components

### Available Components

Located in `src/components/ui/`:

1. **Button** - Multiple variants (default, outline, ghost, link, destructive)
2. **Card** - Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter
3. **Input** - Text inputs with variants
4. **Badge** - Small labels/tags
5. **Table** - Data tables with custom styling
6. **Dialog** - Modal dialogs (Radix UI)
7. **Dropdown** - Dropdown menus (Radix UI)
8. **Select** - Select inputs (Radix UI)
9. **Tabs** - Tab navigation (Radix UI)
10. **Accordion** - Collapsible sections (Radix UI)
11. **Checkbox** - Checkboxes
12. **Radio** - Radio buttons
13. **Switch** - Toggle switches

### Component Usage Examples

#### Card
```tsx
<Card>
  <CardHeader>
    <CardTitle>Card Title</CardTitle>
    <CardDescription>Card description goes here</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Card content</p>
  </CardContent>
  <CardFooter>
    <Button>Action</Button>
  </CardFooter>
</Card>
```

#### Input
```tsx
<Input 
  type="text" 
  placeholder="Enter text"
  className="w-full"
/>
```

#### Table
```tsx
<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Header 1</TableHead>
      <TableHead>Header 2</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>Data 1</TableCell>
      <TableCell>Data 2</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

#### Dialog
```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>Dialog description</DialogDescription>
    </DialogHeader>
    <div>Dialog content</div>
  </DialogContent>
</Dialog>
```

---

## Custom Table Styles

Special table styling classes in `theme.css`:

```css
.mv-table-container {
  @apply w-full overflow-x-auto rounded border border-black/5 bg-white;
}

.mv-table {
  @apply w-full border-separate border-spacing-0;
}

.mv-table th {
  @apply px-6 py-4 text-left text-[12px] font-black uppercase tracking-[0.2em] text-black/30;
}

.mv-table td {
  @apply border-b border-black/5 px-6 py-5 align-top text-[15px] font-bold text-black/70;
}

.mv-table tbody tr:last-child td {
  @apply border-b-0;
}
```

**Usage:**
```tsx
<div className="mv-table-container">
  <table className="mv-table">
    <thead>
      <tr>
        <th>Column 1</th>
        <th>Column 2</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Data 1</td>
        <td>Data 2</td>
      </tr>
    </tbody>
  </table>
</div>
```

---

## Animation & Transitions

### Animation Libraries

1. **Tailwind Transitions**: `transition-all`, `transition-colors`, `transition-opacity`
2. **tw-animate-css**: `animate-in`, `fade-in`, `slide-in`
3. **Framer Motion**: Available for complex animations

### Common Animation Patterns

#### Page Transitions
```tsx
<div className="animate-in fade-in duration-1000">
  Page content
</div>
```

#### Component Animations
```tsx
// Radix UI state-driven animations
<div className="data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0">
  Animated content
</div>
```

#### Hover Effects
```tsx
<button className="hover:bg-black/10 transition-all">
  Hover me
</button>

<div className="group">
  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
    Appears on hover
  </div>
</div>
```

#### Loading States
```tsx
<div className="animate-pulse">
  Loading skeleton
</div>
```

#### Slide & Fade
```tsx
<div className="animate-in slide-in-from-bottom-2 fade-in duration-500">
  Slides up and fades in
</div>
```

---

## Responsive Design

### Breakpoints

Tailwind default breakpoints:
- **sm**: 640px and up
- **md**: 768px and up
- **lg**: 1024px and up
- **xl**: 1280px and up
- **2xl**: 1536px and up

### Common Responsive Patterns

#### Grid Layouts
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
  {/* Grid items */}
</div>
```

#### Responsive Text
```tsx
<h1 className="text-2xl md:text-3xl lg:text-4xl">
  Responsive Heading
</h1>
```

#### Responsive Spacing
```tsx
<div className="p-4 md:p-6 lg:p-8">
  Responsive padding
</div>
```

#### Hide/Show Elements
```tsx
<div className="hidden md:block">
  Only visible on medium screens and up
</div>

<div className="md:hidden">
  Only visible on small screens
</div>
```

---

## Dark Mode

### Implementation

Uses **next-themes** for theme management.

#### Setup
```tsx
import { ThemeProvider } from "next-themes";

<ThemeProvider attribute="class" defaultTheme="system">
  <App />
</ThemeProvider>
```

#### Custom Variant
```css
@custom-variant dark (&:is(.dark *));
```

#### Usage
```tsx
<div className="bg-white dark:bg-black text-black dark:text-white">
  Content adapts to theme
</div>

<button className="border border-gray-200 dark:border-gray-800 hover:bg-gray-100 dark:hover:bg-gray-900">
  Themed button
</button>
```

#### Theme Toggle Component
```tsx
import { useTheme } from "next-themes";

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  
  return (
    <button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      Toggle Theme
    </button>
  );
}
```

---

## Accessibility

### Focus States

All interactive elements include focus states:

```tsx
<button className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
  Accessible button
</button>
```

### ARIA Labels

```tsx
<button aria-label="Close dialog">
  <CloseIcon />
</button>
```

### Keyboard Navigation

Radix UI components include built-in keyboard navigation.

### Screen Reader Support

```tsx
<span className="sr-only">For screen readers only</span>
```

---

## Custom Scrollbar

Minimalist scrollbar styling:

```css
::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: #e2e8f0;
  border-radius: 10px;
}

::-webkit-scrollbar-thumb:hover {
  background: #cbd5e1;
}
```

---

## Design Principles

### 1. Bold Typography
- Heavy font weights (700-900)
- Uppercase labels and buttons
- Negative letter-spacing on headings
- Wide tracking on labels

### 2. Minimalist Aesthetic
- Clean borders
- Subtle shadows
- Minimal visual chrome
- Generous whitespace

### 3. High Contrast
- Black and white base
- Orange accent color (#FF7A45)
- Clear visual hierarchy

### 4. Consistent Spacing
- Tailwind spacing scale
- Predictable rhythm
- Aligned grid system

### 5. Accessible Design
- Focus states on all interactive elements
- ARIA labels
- Keyboard navigation
- Screen reader support

### 6. Smooth Interactions
- `transition-all` on interactive elements
- Hover states
- Loading states
- Animated page transitions

---

## Best Practices

### 1. Use Semantic HTML
```tsx
// Good
<button>Click me</button>

// Avoid
<div onClick={handleClick}>Click me</div>
```

### 2. Compose Utilities with cn()
```tsx
import { cn } from "@/components/ui/utils";

<div className={cn(
  "base-classes",
  condition && "conditional-classes",
  customClassName
)}>
```

### 3. Follow Component Variants
```tsx
// Use predefined variants
<Button variant="outline" size="lg">Button</Button>

// Extend when needed
<Button className="custom-additional-styles">Button</Button>
```

### 4. Maintain Consistency
- Use design tokens (CSS variables)
- Follow spacing scale
- Use semantic color names
- Stick to typography scale

### 5. Test Dark Mode
Always test components in both light and dark modes:
```tsx
<div className="bg-background text-foreground">
  Theme-aware content
</div>
```

### 6. Keep Components Accessible
- Include focus states
- Add ARIA labels
- Support keyboard navigation
- Test with screen readers

---

## File Reference

### Core Design Files
- `src/styles/theme.css` - CSS variables, design tokens
- `src/styles/tailwind.css` - Tailwind imports
- `src/styles/fonts.css` - Font face declarations
- `src/styles/index.css` - Main stylesheet

### Component Files
- `src/components/ui/button.tsx` - Button component
- `src/components/ui/card.tsx` - Card components
- `src/components/ui/input.tsx` - Input component
- `src/components/ui/table.tsx` - Table components
- `src/components/ui/utils.ts` - Utility functions

### Configuration
- `tailwind.config.ts` - Tailwind configuration
- `package.json` - Dependencies

---

## Quick Start

### Installing the Design System

```bash
# Already included in the project
npm install
```

### Using Components

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Card</CardTitle>
      </CardHeader>
      <CardContent>
        <p>Content goes here</p>
        <Button>Action</Button>
      </CardContent>
    </Card>
  );
}
```

### Creating Custom Components

```tsx
import { cn } from "@/components/ui/utils";
import { cva } from "class-variance-authority";

const myComponentVariants = cva(
  "base-styles",
  {
    variants: {
      variant: {
        default: "default-styles",
        custom: "custom-styles",
      },
    },
  }
);

export function MyComponent({ variant, className }) {
  return (
    <div className={cn(myComponentVariants({ variant }), className)}>
      Content
    </div>
  );
}
```

---

## Resources

- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Radix UI Documentation](https://radix-ui.com)
- [shadcn/ui Documentation](https://ui.shadcn.com)
- [Class Variance Authority](https://cva.style)
- [Framer Motion](https://www.framer.com/motion)

---

**Version**: 1.0  
**Last Updated**: February 2026
