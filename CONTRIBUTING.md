# Contributing to VANHSYA Immigration Services

Thank you for your interest in contributing to the VANHSYA Immigration Services website! This document provides guidelines and instructions for contributors.

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17.0 or later
- npm 9.0.0 or later
- Git 2.30.0 or later

### Setup
```bash
# Clone the repository
git clone <repository-url>
cd vanhsya-website

# Install dependencies
npm install

# Start development server
npm run dev
```

## 📋 Development Workflow

### Branch Naming Convention
- `feature/description` - New features
- `fix/description` - Bug fixes
- `docs/description` - Documentation updates
- `refactor/description` - Code refactoring
- `test/description` - Test additions/updates

### Commit Message Format
Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```bash
feat(auth): add JWT authentication system
fix(ui): resolve mobile navigation overflow issue
docs(readme): update installation instructions
style(components): format code with prettier
refactor(api): optimize database queries
test(auth): add unit tests for login flow
chore(deps): update dependencies to latest versions
```

## 🔧 Code Standards

### Code Quality Requirements
- **TypeScript**: All new code must be written in TypeScript
- **ESLint**: Code must pass all ESLint checks
- **Prettier**: Code must be formatted with Prettier
- **Type Safety**: Avoid using `any` type; use proper TypeScript types

### Pre-commit Hooks
The project uses Husky and lint-staged to enforce code quality:

```bash
# Install pre-commit hooks
npm run prepare

# Hooks will automatically run:
# - ESLint with auto-fix
# - Prettier formatting
# - TypeScript type checking
```

### Code Style Guidelines

#### TypeScript
```typescript
// ✅ Good
interface UserProfile {
  id: string;
  name: string;
  email: string;
}

const fetchUser = async (id: string): Promise<UserProfile> => {
  // Implementation
};

// ❌ Bad
const fetchUser = async (id: any): Promise<any> => {
  // Implementation
};
```

#### React Components
```typescript
// ✅ Good
interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  onClick 
}) => {
  return (
    <button 
      className={`btn btn-${variant}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

// ❌ Bad
export const Button = ({ children, variant, onClick }: any) => {
  return <button onClick={onClick}>{children}</button>;
};
```

#### Import Organization
```typescript
// 1. Node modules
import React from 'react';
import { NextPage } from 'next';

// 2. Internal modules (absolute imports)
import { Button } from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';

// 3. Relative imports
import './Component.module.css';
```

## 🧪 Testing

### Testing Requirements
- **Unit Tests**: All utility functions must have unit tests
- **Component Tests**: All components must have basic render tests
- **Integration Tests**: API endpoints must have integration tests
- **E2E Tests**: Critical user flows must have E2E tests

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

### Test Structure
```typescript
// components/__tests__/Button.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from '../Button';

describe('Button Component', () => {
  it('renders children correctly', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick when clicked', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

## 📝 Documentation

### Documentation Standards
- **README**: Keep updated with latest setup instructions
- **Code Comments**: Use JSDoc for functions and complex logic
- **Component Documentation**: Document props and usage examples
- **API Documentation**: Document all API endpoints

### JSDoc Examples
```typescript
/**
 * Calculates immigration eligibility score based on user profile
 * @param profile - User profile data
 * @param country - Target immigration country
 * @returns Promise resolving to eligibility score (0-100)
 * @throws {ValidationError} When profile data is invalid
 * @example
 * ```typescript
 * const score = await calculateEligibility(userProfile, 'canada');
 * console.log(`Eligibility score: ${score}`);
 * ```
 */
export async function calculateEligibility(
  profile: UserProfile,
  country: string
): Promise<number> {
  // Implementation
}
```

## 🚀 Pull Request Process

### Before Submitting
1. **Create Feature Branch**: `git checkout -b feature/your-feature-name`
2. **Make Changes**: Implement your feature/fix
3. **Run Quality Checks**:
   ```bash
   npm run lint          # Check for linting errors
   npm run type-check    # Check TypeScript types
   npm run test          # Run test suite
   npm run build         # Ensure build succeeds
   ```
4. **Commit Changes**: Use conventional commit format
5. **Push Branch**: `git push origin feature/your-feature-name`

### Pull Request Template
```markdown
## Description
Brief description of changes made.

## Type of Change
- [ ] Bug fix (non-breaking change which fixes an issue)
- [ ] New feature (non-breaking change which adds functionality)
- [ ] Breaking change (fix or feature that would cause existing functionality to not work as expected)
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed
- [ ] E2E tests pass (if applicable)

## Checklist
- [ ] Code follows project style guidelines
- [ ] Self-review completed
- [ ] Code is commented (particularly complex areas)
- [ ] Documentation updated (if needed)
- [ ] No new warnings introduced
```

### Review Process
1. **Automated Checks**: All CI checks must pass
2. **Code Review**: At least one team member review required
3. **Testing**: Manual testing for UI changes
4. **Approval**: Maintainer approval required for merge

## 🔒 Security Guidelines

### Security Best Practices
- **Environment Variables**: Never commit sensitive data
- **Dependencies**: Keep dependencies updated
- **Input Validation**: Validate all user inputs
- **Authentication**: Follow secure authentication patterns
- **HTTPS**: Always use HTTPS in production

### Reporting Security Issues
If you discover a security vulnerability, please email security@vanhsya.com instead of creating a public issue.

## 📞 Getting Help

### Resources
- **Documentation**: Check existing documentation first
- **Issues**: Search existing issues before creating new ones
- **Discussions**: Use GitHub Discussions for questions
- **Code Review**: Ask for help during code review

### Contact
- **Technical Questions**: Create GitHub issue
- **General Questions**: GitHub Discussions
- **Security Issues**: security@vanhsya.com

## 📄 License

By contributing to this project, you agree that your contributions will be licensed under the same license as the project.

---

Thank you for contributing to VANHSYA! 🎉