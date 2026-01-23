# Contributing Guide

## Development Setup

### Prerequisites
- Node.js 18+
- npm 9+
- Git

### Initial Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd KazirangaFlavoursFEWeb
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create environment file**
   ```bash
   cp .env.example .env
   ```

4. **Update environment variables**
   Edit `.env` with your local development settings

5. **Start development server**
   ```bash
   npm run dev
   ```

## Development Workflow

### Branch Naming Convention

Use the following format for branch names:
- Feature: `feature/brief-description`
- Bug fix: `fix/brief-description`
- Chore: `chore/brief-description`
- Docs: `docs/brief-description`

Example:
```bash
git checkout -b feature/add-product-filter
```

### Commit Message Convention

Follow the conventional commits format:
```
<type>(<scope>): <subject>

<body>

<footer>
```

Types:
- `feat`: A new feature
- `fix`: A bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring without feature changes
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

Example:
```
feat(products): add product filtering by category

Added filtering functionality to the products page.
Users can now filter by multiple categories.

Fixes #123
```

### Code Style Guidelines

#### TypeScript/React

1. **Type Safety**
   - Always use TypeScript
   - Define prop interfaces for all components
   - Avoid using `any` type
   - Use strict mode

2. **Component Structure**
   ```typescript
   import React from 'react';
   import { cn } from '../../utils/helpers';
   
   interface MyComponentProps {
     title: string;
     onClick?: () => void;
   }
   
   const MyComponent: React.FC<MyComponentProps> = ({ title, onClick }) => {
     return <div onClick={onClick}>{title}</div>;
   };
   
   export default MyComponent;
   ```

3. **Hooks**
   - Use custom hooks from `src/hooks` where applicable
   - Keep hook logic isolated
   - Name hooks with `use` prefix

4. **Props**
   - Destructure props in function parameters
   - Use interfaces for prop typing
   - Keep number of props reasonable

#### Styling

1. **Use Tailwind CSS**
   - Prefer utility classes over custom CSS
   - Use the `cn()` utility for conditional classes
   ```typescript
   <button className={cn('bg-blue-600', isDisabled && 'opacity-50')} />
   ```

2. **Color Scheme**
   - Primary: `#2563eb` (blue-600)
   - Secondary: `#64748b` (slate-500)
   - Success: `#16a34a` (green-600)
   - Warning: `#ea580c` (orange-600)
   - Error: `#dc2626` (red-600)

3. **Spacing**
   - Use Tailwind spacing scale (p-1, p-2, p-3, etc.)
   - Maintain consistency across components

#### Code Organization

1. **File Size**
   - Components: < 300 lines
   - Pages: < 500 lines
   - Utils: < 200 lines

2. **Imports Organization**
   ```typescript
   // 1. React and third-party imports
   import React from 'react';
   import { useSelector } from 'react-redux';
   
   // 2. Store imports
   import { setUser } from '../store/slices/authSlice';
   
   // 3. Component imports
   import Button from '../components/common/Button';
   
   // 4. Utility imports
   import { cn, formatPrice } from '../utils/helpers';
   
   // 5. Type imports
   import type { Product } from '../types';
   
   // 6. Style imports
   import './MyComponent.css';
   ```

### Error Handling

1. **API Errors**
   ```typescript
   try {
     const response = await apiClient.get('/products');
     // Handle success
   } catch (error) {
     showAlert({
       type: 'error',
       message: 'Failed to load products',
     });
   }
   ```

2. **Form Validation**
   ```typescript
   const form = useForm({
     resolver: zodResolver(productSchema),
   });
   
   if (form.formState.errors.name) {
     // Show error message
   }
   ```

### Testing Checklist

Before submitting a PR:

- [ ] Code runs without errors
- [ ] ESLint passes: `npm run lint`
- [ ] TypeScript compiles: `npm run build`
- [ ] Component renders correctly
- [ ] All form validations work
- [ ] API calls handled properly
- [ ] Error states display correctly
- [ ] Mobile responsive (if UI component)
- [ ] Accessibility requirements met
- [ ] No console warnings or errors

## Pull Request Process

### Before Creating PR

1. Update your branch with latest main
   ```bash
   git fetch origin
   git rebase origin/main
   ```

2. Run tests and linting
   ```bash
   npm run lint
   npm run build
   ```

3. Create meaningful commit messages

### PR Guidelines

1. **Title Format**
   ```
   [TYPE] Brief description
   ```
   Examples:
   - `[FEATURE] Add product filtering`
   - `[FIX] Fix cart total calculation`
   - `[DOCS] Update API documentation`

2. **Description**
   Include:
   - What changes were made
   - Why changes were made
   - How to test the changes
   - Related issues (closes #123)

3. **PR Template**
   ```markdown
   ## Description
   Brief description of changes
   
   ## Changes
   - Change 1
   - Change 2
   
   ## Testing
   Steps to test the changes
   
   ## Screenshots
   (If UI changes)
   
   ## Checklist
   - [ ] Code reviewed
   - [ ] Tests passed
   - [ ] No breaking changes
   
   Closes #123
   ```

### Review Process

1. At least one review required
2. Address all comments
3. Respond to feedback
4. Request re-review after changes
5. Merge after approval

## Performance Guidelines

1. **Code Splitting**
   - Use lazy loading for pages
   - Implement route-based code splitting

2. **Optimization**
   - Memoize expensive components
   - Use useCallback for handlers
   - Implement proper image optimization

3. **Bundle Size**
   - Monitor bundle size with Vite
   - Avoid large dependencies
   - Use tree-shaking for imports

## Accessibility Guidelines

1. **Semantic HTML**
   - Use proper heading hierarchy
   - Use semantic elements (button, nav, etc.)
   - Avoid using divs for buttons

2. **ARIA Labels**
   - Add aria-label for icon buttons
   - Use aria-describedby for form hints
   - Implement aria-live for dynamic content

3. **Keyboard Navigation**
   - All interactive elements must be keyboard accessible
   - Proper tab order
   - Visible focus indicators

4. **Color Contrast**
   - Minimum WCAG AA compliance
   - Don't rely solely on color

## Common Tasks

### Adding a New Page

1. Create page component in `/pages/{section}/`
2. Add route in `App.tsx`
3. Add route constant in `src/constants/index.ts`
4. Create layout if needed
5. Add tests

### Adding a New Component

1. Create component in `/components/{section}/`
2. Define TypeScript interface for props
3. Add to section index file
4. Document props with JSDoc comments
5. Create example usage

### Adding a New API Endpoint

1. Add endpoint constant in `src/api/endpoints.ts`
2. Create API call function in component or custom hook
3. Handle loading and error states
4. Show appropriate toast notification
5. Update types if needed

### Adding State Management

1. Create/update slice in `src/store/slices/`
2. Add to store configuration
3. Create custom hook in `src/hooks/useStore.ts`
4. Use hook in components
5. Test state updates

## Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [React Hook Form](https://react-hook-form.com/)
- [Zod Documentation](https://zod.dev/)

## Getting Help

- Check existing issues and PRs
- Review documentation in README.md and STRUCTURE.md
- Ask in project discussions
- Contact project maintainers

---

Thank you for contributing to Kaziranga Flavours! 🙏
