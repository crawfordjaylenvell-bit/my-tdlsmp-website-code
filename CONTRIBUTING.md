# Contributing to TDL SMP Website

Thank you for your interest in contributing to the TDL SMP website! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Issues

1. **Search existing issues** first to avoid duplicates
2. **Use clear, descriptive titles** for your issues
3. **Provide detailed information** including:
   - Steps to reproduce the issue
   - Expected vs actual behavior
   - Screenshots if applicable
   - Browser and device information
   - Console errors (if any)

### Submitting Pull Requests

1. **Fork the repository**
2. **Create a feature branch** with a descriptive name:
   ```bash
   git checkout -b feature/add-new-store-feature
   ```
3. **Make your changes** following the style guidelines below
4. **Test thoroughly** on different devices and browsers
5. **Commit your changes** with clear messages:
   ```bash
   git commit -m "feat: add new store feature with cart persistence"
   ```
6. **Push to your fork**:
   ```bash
   git push origin feature/add-new-store-feature
   ```
7. **Create a Pull Request** with a detailed description

## 📋 Development Guidelines

### Code Style

#### HTML
- Use semantic HTML5 elements
- Follow proper indentation (2 spaces)
- Include alt tags for images
- Use meaningful class names

#### CSS
- Follow BEM methodology for class names
- Use CSS variables for colors and spacing
- Keep mobile-first responsive design
- Add comments for complex sections

#### JavaScript
- Use modern ES6+ features
- Add JSDoc comments for functions
- Handle errors gracefully
- Optimize for performance

### File Organization

```
TDLSMP WEBSITE/
├── index.html          # Main HTML file
├── style.css           # All styles
├── script.js           # All JavaScript
├── assets/             # Images, fonts, icons (if needed)
│   ├── images/
│   └── icons/
├── docs/               # Additional documentation
└── README.md           # Main documentation
```

## 🎯 Areas for Contribution

### High Priority
- **Bug fixes** and performance improvements
- **Mobile responsiveness** enhancements
- **Accessibility** improvements (ARIA labels, keyboard navigation)
- **Browser compatibility** testing and fixes

### Medium Priority
- **New page designs** (blog, news, staff applications)
- **Advanced store features** (wishlist, saved carts)
- **User account system** integration
- **Server status** display

### Low Priority
- **Animation enhancements**
- **Theme variations** (light mode, color schemes)
- **Internationalization** support
- **Progressive Web App** features

## 🧪 Testing

### Manual Testing Checklist
- [ ] Navigation works on all pages
- [ ] Store cart functions correctly
- [ ] Forms validate properly
- [ ] Mobile layout is responsive
- [ ] Links work as expected
- [ ] Images load correctly

### Browser Testing
Test in:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

### Device Testing
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)

## 📝 Commit Message Guidelines

Use conventional commits format:

```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation
- `style`: Code style (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

Examples:
```
feat(store): add cart persistence with localStorage
fix(nav): mobile menu toggle on small screens
docs(readme): update deployment instructions
```

## 🚀 Deployment Process

1. **Test changes locally**
2. **Ensure all tests pass**
3. **Update documentation** if needed
4. **Submit Pull Request**
5. **Code review** by maintainers
6. **Merge to main branch**
7. **Automatic deployment** to GitHub Pages

## 🏷️ Issue Labels

- `bug`: Bug reports
- `enhancement`: Feature requests
- `documentation`: Documentation issues
- `good first issue`: Good for newcomers
- `help wanted`: Community help needed
- `priority: high`: High priority issues
- `priority: medium`: Medium priority issues
- `priority: low`: Low priority issues

## 💬 Communication

### Discord Server
Join our Discord server for real-time discussion:
- **#development**: Technical discussions
- **#suggestions**: Feature requests
- **#bugs**: Bug reports and fixes

### GitHub Discussions
Use GitHub Discussions for:
- Feature ideas
- General questions
- Community feedback

## 🏆 Recognition

Contributors will be recognized in:
- README.md contributors section
- Website credits page
- Discord contributor roles
- Monthly community highlights

## 📄 Code of Conduct

### Our Pledge
We are committed to providing a welcoming and inclusive environment for all contributors.

### Our Standards
- **Be respectful** and considerate
- **Use welcoming language**
- **Focus on what is best for the community**
- **Show empathy** towards other community members

### Enforcement
Instances of abusive, harassing, or otherwise unacceptable behavior may be reported to the project maintainers.

## 🔄 Release Process

1. **Version bump** in package.json (if added)
2. **Update CHANGELOG.md** with new features
3. **Create GitHub release** with notes
4. **Deploy to production**
5. **Announce on Discord**

## 📚 Resources

### Learning Resources
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)
- [JavaScript.info](https://javascript.info/)

### Tools
- [VS Code](https://code.visualstudio.com/) - Recommended editor
- [Chrome DevTools](https://developers.google.com/web/tools/chrome-devtools) - Debugging
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) - Performance testing

---

Thank you for contributing to TDL SMP! Your help makes our community better. 🎮
