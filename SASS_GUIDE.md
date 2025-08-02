# Sass Configuration Guide

## Overview
Your React Vite project is now configured with Sass/SCSS. This setup includes:

- **Variables**: Centralized color, font, and spacing definitions
- **Mixins**: Reusable style patterns
- **Component styles**: Modular SCSS files for components
- **Auto-imports**: Variables and mixins are automatically available in all SCSS files

## File Structure

```
src/
├── styles/
│   ├── _variables.scss    # Color, font, spacing variables
│   ├── _mixins.scss       # Reusable mixins
│   ├── _components.scss   # Global component styles
│   └── index.scss         # Main entry point
├── components/
│   ├── ExampleComponent.tsx
│   └── ExampleComponent.scss
├── App.scss              # App-specific styles
├── index.scss            # Global styles
└── main.tsx              # Imports index.scss
```

## Key Features

### 1. Variables
All colors, fonts, and spacing are defined in `_variables.scss`:

```scss
$primary-color: #646cff;
$background-color: #242424;
$font-family: system-ui, Avenir, Helvetica, Arial, sans-serif;
```

### 2. Mixins
Common patterns are available as mixins in `_mixins.scss`:

```scss
@include flex-center;     // Centers content with flexbox
@include button-base;     // Base button styling
@include card;           // Card container styling
```

### 3. Auto-imports
Variables and mixins are automatically available in all SCSS files thanks to Vite configuration.

### 4. Component Styles
Each component can have its own SCSS file using BEM methodology:

```scss
.component-name {
  &__element {
    // Element styles
  }
  
  &--modifier {
    // Modifier styles
  }
}
```

## Usage Examples

### Using Variables
```scss
.my-component {
  color: $primary-color;
  padding: $padding-large;
  background: $background-color;
}
```

### Using Mixins
```scss
.my-button {
  @include button-base;
  
  &--large {
    padding: $padding-medium $padding-large;
  }
}
```

### Nesting
```scss
.card {
  padding: $padding-large;
  
  &__header {
    margin-bottom: 1rem;
    
    h2 {
      color: $primary-color;
    }
  }
  
  &__content {
    line-height: 1.6;
  }
}
```

### Responsive Design
```scss
.component {
  display: flex;
  
  @media (max-width: 768px) {
    flex-direction: column;
  }
}
```

## Adding New Components

1. Create your component TSX file
2. Create a matching SCSS file
3. Import the SCSS file in your component:

```tsx
import './MyComponent.scss';
```

## Global Styles

- Use `_components.scss` for global component classes like `.btn`, `.form__input`
- Use `index.scss` for base HTML element styling
- Import the main styles bundle in components that need all styles:

```scss
@import '@styles/index';
```

## Path Aliases

The following aliases are configured:
- `@styles` → `./src/styles`
- `@components` → `./src/components`
- `@pages` → `./src/pages`
- `@` → `./src`

## Best Practices

1. **Use variables** for all colors, fonts, and spacing
2. **Create mixins** for repeated patterns
3. **Follow BEM methodology** for class naming
4. **Keep component styles modular** - one SCSS file per component
5. **Use nesting judiciously** - max 3 levels deep
6. **Leverage auto-imports** - variables and mixins are always available

## Development

The development server automatically compiles SCSS files and provides hot module replacement. Changes to SCSS files will be reflected immediately in the browser.

Run the development server:
```bash
npm run dev
```

Build for production:
```bash
npm run build
```
