# 🎨 Saint George Market - Style Guide

## 📝 Typography System

### Font Family
**Cairo Font** - Used throughout the entire application

```css
font-family: 'Cairo', sans-serif;
```

### Font Weights (Cairo)
- **Light (300)**: `--font-weight-light`
- **Regular (400)**: `--font-weight-regular`
- **Medium (500)**: `--font-weight-medium`
- **Semi-bold (600)**: `--font-weight-semibold`
- **Bold (700)**: `--font-weight-bold`
- **Extra-bold (800)**: `--font-weight-extrabold`

### Font Sizes & Usage

| Size | Variable | Pixels | Usage | Weight | Letter Spacing |
|------|----------|--------|-------|--------|----------------|
| 48px | `--font-size-48` | 3rem | Section Titles (Large) | Medium | 0% |
| 32px | `--font-size-32` | 2rem | Section Titles / Primary Buttons | Regular/Medium | 0% |
| 24px | `--font-size-24` | 1.5rem | Primary Buttons Text / Active Links | Regular | 0% |
| 20px | `--font-size-20` | 1.25rem | Card Titles | Semi-bold | 0% |
| 18px | `--font-size-18` | 1.125rem | Cards Text 1 (Description) | Medium | 0% |
| 16px | `--font-size-16` | 1rem | Footer Text | Regular | 0% |
| 15px | `--font-size-15` | 0.9375rem | Cards Text 2 (Description) | Semi-bold | 0% |
| 14px | `--font-size-14` | 0.875rem | Small Text | Regular | 0% |

---

## 🎨 Color Palette

### Primary Colors
```css
--color-primary: #D04251;    /* Main brand color - Buttons, Highlights */
--color-secondary: #3F89C6;  /* Secondary brand color - Tabs, Backgrounds */
```

### Text Colors
```css
--color-text-1: #23272B;     /* Primary text color */
--color-text-2: #696969;     /* Secondary text color */
```

### Neutral Colors
```css
--color-white: #FFFFFF;      /* White background */
--color-background: #F2F2F2; /* Light gray background */
```

### Color Usage Guide

| Color | Hex | Usage |
|-------|-----|-------|
| **Primary** | `#D04251` | Primary buttons (CTA), Highlights, Headers, Active states |
| **Secondary** | `#3F89C6` | Secondary buttons, Tabs, Small backgrounds, Cards |
| **Text 1** | `#23272B` | Main text, Headings, Titles |
| **Text 2** | `#696969` | Descriptions, Secondary text, Rates |

---

## 📏 Spacing System

### Linear Formula: `y = x + 8`

```css
--space-0: 0px;
--space-8: 8px;
--space-16: 16px;
--space-24: 24px;
--space-32: 32px;
--space-40: 40px;
--space-48: 48px;
--space-56: 56px;
--space-64: 64px;
```

### Additional Spacing Units
```css
--space-4: 4px;   --space-6: 6px;   --space-10: 10px;
--space-12: 12px; --space-14: 14px; --space-18: 18px;
--space-20: 20px; --space-22: 22px; --space-26: 26px;
--space-28: 28px; --space-30: 30px;
```

---

## 📐 Grid System

### Layout Configuration
```css
--grid-columns: 12;      /* 12 column grid */
--grid-gutter: 20px;     /* Space between columns */
--grid-margin: 80px;     /* Side margins */
```

### Container Max-Width
```css
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--grid-margin);
}
```

### Grid Classes
```css
.grid-12 { grid-template-columns: repeat(12, 1fr); }
.grid-6  { grid-template-columns: repeat(6, 1fr); }
.grid-4  { grid-template-columns: repeat(4, 1fr); }
.grid-3  { grid-template-columns: repeat(3, 1fr); }
.grid-2  { grid-template-columns: repeat(2, 1fr); }
.grid-1  { grid-template-columns: 1fr; }
```

---

## 🔘 Button Styles

### Primary Button
```css
.btn-primary {
  background-color: var(--color-primary);
  color: var(--color-white);
  font-family: 'Cairo', sans-serif;
  font-size: var(--font-size-24);
  font-weight: var(--font-weight-medium);
  padding: var(--space-16) var(--space-24);
  border-radius: var(--border-radius-medium);
}
```

### Secondary Button
```css
.btn-secondary {
  background-color: var(--color-secondary);
  color: var(--color-white);
  font-family: 'Cairo', sans-serif;
  font-size: var(--font-size-24);
  font-weight: var(--font-weight-medium);
}
```

---

## 📱 Responsive Breakpoints

### Breakpoint Strategy

| Breakpoint | Device | Container Padding | Grid Margin | Grid Gutter |
|------------|--------|------------------|-------------|-------------|
| **1200px+** | Desktop | 80px | 80px | 20px |
| **1200px** | Large Tablet | 40px | 60px | 20px |
| **768px** | Tablet | 24px | 40px | 16px |
| **425px** | Mobile | 16px | 24px | 12px |
| **375px** | Small Mobile | 12px | 16px | 12px |

### Typography Scaling

#### Desktop (Default)
- Section Title Large: **48px**
- Section Title: **32px**
- Button Text: **24px**
- Card Title: **20px**

#### Tablet (768px)
- Section Title Large: **40px** (2.5rem)
- Section Title: **28px** (1.75rem)
- Button Text: **20px** (1.25rem)
- Card Title: **18px** (1.125rem)

#### Mobile (425px)
- Section Title Large: **32px** (2rem)
- Section Title: **24px** (1.5rem)
- Button Text: **18px** (1.125rem)
- Card Title: **16px** (1rem)

#### Small Mobile (375px)
- Section Title Large: **28px** (1.75rem)
- Section Title: **22px** (1.375rem)

---

## 🎯 Border Radius

```css
--border-radius-small: 4px;    /* Small elements */
--border-radius-medium: 8px;   /* Buttons, inputs */
--border-radius-large: 12px;   /* Cards */
--border-radius-xlarge: 16px;  /* Large cards */
--border-radius-round: 50%;    /* Circular elements */
```

---

## 🌟 Shadows

```css
--shadow-small: 0 2px 4px rgba(35, 39, 43, 0.1);
--shadow-medium: 0 4px 12px rgba(35, 39, 43, 0.15);
--shadow-large: 0 8px 25px rgba(35, 39, 43, 0.2);
--shadow-xlarge: 0 12px 40px rgba(35, 39, 43, 0.25);
```

---

## ⚡ Transitions

```css
--transition-fast: 0.15s ease;   /* Quick interactions */
--transition-base: 0.3s ease;    /* Default transitions */
--transition-slow: 0.5s ease;    /* Slow animations */
```

---

## 📋 Usage Examples

### Section Title
```html
<h2 class="text-section-title">العناوين الرئيسية</h2>
```

### Card Title
```html
<h3 class="text-card-title">عنوان البطاقة</h3>
```

### Primary Button
```html
<button class="btn btn-primary">تسوق الآن</button>
```

### Grid Layout
```html
<div class="grid grid-3">
  <div class="card">...</div>
  <div class="card">...</div>
  <div class="card">...</div>
</div>
```

---

## ✅ CSS Variables Reference

### Quick Copy-Paste

```css
:root {
  /* Colors */
  --color-primary: #D04251;
  --color-secondary: #3F89C6;
  --color-text-1: #23272B;
  --color-text-2: #696969;
  
  /* Typography */
  --font-size-48: 3rem;
  --font-size-32: 2rem;
  --font-size-24: 1.5rem;
  --font-size-20: 1.25rem;
  --font-size-18: 1.125rem;
  --font-size-16: 1rem;
  --font-size-15: 0.9375rem;
  
  /* Spacing */
  --space-8: 8px;
  --space-16: 16px;
  --space-24: 24px;
  --space-32: 32px;
  --space-40: 40px;
  
  /* Grid */
  --grid-margin: 80px;
  --grid-gutter: 20px;
}
```

---

## 🎨 Design Principles

1. **Consistency** - Use design tokens (CSS variables) for all values
2. **Accessibility** - Maintain proper color contrast (WCAG AA)
3. **Responsiveness** - Design mobile-first, enhance for larger screens
4. **Performance** - Optimize images, use CSS transitions wisely
5. **RTL Support** - Full Arabic language support with proper text direction

---

**Version**: 1.0.0  
**Last Updated**: 2025  
**Design System**: Saint George Market

