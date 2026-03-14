# Contributing to Library Management System

Thank you for your interest in contributing to this project!

## 📋 Project Structure

```
src/
├── app/              # Next.js pages and routes
├── components/       # Reusable React components
├── lib/              # API services and utilities
└── store/            # Redux state management
```

## 🚀 Getting Started

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd hcl_hackathon_frontend_final-master
   ```

2. **Install dependencies**

   ```bash
   bun install
   # or
   npm install
   ```

3. **Run development server**

   ```bash
   bun run dev
   # or
   npm run dev
   ```

4. **Open browser**
   ```
   http://localhost:3000
   ```

## 🔧 Development Guidelines

### Code Style

- Use functional components with hooks
- Follow existing naming conventions
- Keep components small and focused
- Add comments for complex logic

### File Naming

- Components: PascalCase (e.g., `BookCard.jsx`)
- Utilities: camelCase (e.g., `apiService.js`)
- Pages: lowercase (e.g., `page.jsx`)

### State Management

- Use Redux for global state
- Use local state for component-specific data
- Keep actions and reducers in slices

## 🧪 Testing

Before submitting:

1. Test all features manually
2. Check console for errors
3. Verify responsive design
4. Test with mock data

## 📝 Commit Messages

Use clear, descriptive commit messages:

- `feat: add book return functionality`
- `fix: resolve fine calculation error`
- `docs: update README with new features`
- `style: format code with prettier`

## 🐛 Reporting Issues

When reporting issues, include:

- Description of the problem
- Steps to reproduce
- Expected behavior
- Actual behavior
- Screenshots (if applicable)

## 💡 Feature Requests

We welcome feature requests! Please:

- Check if it already exists
- Describe the feature clearly
- Explain the use case
- Provide examples if possible

## 📚 Documentation

When adding features:

- Update relevant documentation files
- Add comments in code
- Update README if needed
- Create feature documentation if significant

## 🔄 Pull Request Process

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Update documentation
6. Submit pull request

## ⚖️ License

By contributing, you agree that your contributions will be licensed under the same license as the project.

## 📞 Contact

For questions or discussions, please open an issue on GitHub.

---

**Happy Coding!** 🚀
