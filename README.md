# TDL SMP Website

A modern, responsive website for the TDL SMP Minecraft server community.

## 🎮 Features

- **7-Page Navigation System**: Home, SMP Info, Community, Store, Appeal, Report, and Login
- **Modern Dark Theme**: Professional design with red accent colors
- **Fully Functional Store**: Shopping cart system with product management
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations**: Interactive elements with hover effects and transitions
- **Community Integration**: Discord links, staff information, and event listings

## 🚀 Live Demo

You can view a live demo of this website by deploying it to GitHub Pages or any static hosting service.

## 📁 Project Structure

```
TDLSMP WEBSITE/
├── index.html          # Main HTML file with all pages
├── style.css           # Complete styling and responsive design
├── script.js           # JavaScript functionality and interactions
└── README.md           # This file
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and modern structure
- **CSS3**: Flexbox, Grid, animations, and responsive design
- **Vanilla JavaScript**: No dependencies, pure JS functionality
- **LocalStorage**: Cart persistence across sessions

## 🌐 Deployment

### GitHub Pages (Recommended)

1. Fork or upload this repository to GitHub
2. Go to repository Settings → Pages
3. Select "Deploy from a branch" → "main" → "/ (root)"
4. Your site will be available at `https://username.github.io/repository-name`

### Other Hosting Options

- **Netlify**: Drag and drop the folder for instant deployment
- **Vercel**: Connect your GitHub repository for automatic deployments
- **Surge.sh**: Quick deployment with `surge` command line tool
- **GitHub Codespaces**: Development environment in the cloud

## 📱 Mobile Responsive

The website is fully responsive and works great on:
- Desktop computers
- Tablets (iPad, Android tablets)
- Mobile phones (iOS, Android)

## 🛒 Store Features

- Product catalog with 6 different key types
- Shopping cart with add/remove functionality
- Quantity selectors for each product
- Real-time price calculations
- Cart persistence using localStorage
- Visual feedback for user actions

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `style.css`:

```css
:root {
    --primary-color: #ff0000;    /* Red accent */
    --background-color: #000000; /* Dark background */
    --text-color: #ffffff;       /* White text */
}
```

### Adding New Pages
1. Add a new section in `index.html` with class `page-section`
2. Add corresponding navigation link with `data-page` attribute
3. The JavaScript will automatically handle page switching

### Updating Store Items
Modify the store items in the HTML:
```html
<div class="store-item">
    <div class="item-icon">🔑</div>
    <h3>Product Name</h3>
    <p class="item-description">Description here</p>
    <div class="item-price">$19.99</div>
    <!-- ... rest of item structure -->
</div>
```

## 🔧 Configuration

### Server Information
Update server details in the SMP Info section:
- Server IP address
- Version information
- Community statistics
- Staff team details

### Discord Integration
Replace the Discord link in the Community section:
```html
<button class="btn-primary" onclick="window.open('YOUR_DISCORD_INVITE_LINK')">
    Join Discord Server
</button>
```

## 📊 Analytics

You can easily add Google Analytics or other tracking services by adding the tracking script to the `<head>` section of `index.html`.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🐛 Issues

If you find any bugs or have suggestions for improvements:
1. Check existing issues first
2. Create a new issue with detailed description
3. Include screenshots if applicable
4. Provide steps to reproduce the issue

## 📞 Support

For support or questions:
- Create an issue in this repository
- Join our Discord server
- Contact the development team

## 🔄 Updates

The website is designed to be easily maintainable:
- Modular CSS structure
- Well-commented JavaScript
- Semantic HTML markup
- Clear documentation

## 🌟 Features Coming Soon

- User account system
- Payment integration for store
- Dynamic content management
- Blog/news section
- Player statistics dashboard
- Server status integration

---

**Made with ❤️ for the TDL SMP Community**
