# Karol Wieczorkiewicz Portfolio

A professional, minimalist portfolio website for a Game Director & Art Director.

## Features

- Dark theme with cyan accent color
- Password protection
- Responsive design (mobile-first)
- Smooth scroll animations
- Interactive image lightbox with keyboard navigation
- Before/After comparison sliders
- Tabbed project sections
- Gallery filtering
- Contact form ready for integration
- Subtle particle effects

## Quick Start

1. Clone or download this repository
2. Open `index.html` in a web browser
3. Enter the default password: `metaleden2026`

## File Structure

```
portfolio/
├── index.html      # Main HTML file with all content
├── style.css       # Custom CSS (animations, lightbox, etc.)
├── main.js         # JavaScript functionality
├── README.md       # This file
└── assets/         # Create this folder for your images
    ├── images/
    └── documents/
```

## Configuration

### Changing the Password

Open `main.js` and find the `CONFIG` object at the top:

```javascript
const CONFIG = {
    // Password for portfolio access - CHANGE THIS
    password: 'metaleden2026',

    // Enable/disable password protection
    passwordEnabled: true,

    // ... other settings
};
```

- Change `password` to your desired password
- Set `passwordEnabled` to `false` to disable password protection entirely

### Disabling Debug Mode

For production, ensure debug mode is off:

```javascript
const CONFIG = {
    // ...
    debug: false,
    // ...
};
```

## Replacing Placeholder Content

### Images

1. Create an `assets/images/` folder
2. Add your images (recommended: WebP format, max 500KB each)
3. Search for `https://placehold.co` in `index.html`
4. Replace placeholder URLs with your image paths

Example:
```html
<!-- Before -->
<img src="https://placehold.co/800x450/0a0a0a/00d9ff?text=Foundry+District" ...>

<!-- After -->
<img src="assets/images/metal-eden-foundry-district.webp" ...>
```

Image naming convention:
- `metal-eden-env-01.webp` - Environment screenshots
- `metal-eden-lighting-before-01.webp` - Before/After lighting
- `ruiner-hub-01.webp` - Ruiner screenshots

### Videos

Search for `VIDEO-ID-PLACEHOLDER` in `index.html` and replace with your Vimeo video IDs:

```html
<!-- Before -->
<iframe src="https://player.vimeo.com/video/VIDEO-ID-PLACEHOLDER?h=0..." ...>

<!-- After -->
<iframe src="https://player.vimeo.com/video/123456789?h=0..." ...>
```

### Text Content

Look for `<!-- REPLACE: -->` comments throughout `index.html` to find text that needs updating:

- Professional summary in About section
- Project descriptions
- Key responsibilities
- Director's notes
- Contact information

### Contact Information

Update these in the Contact section:
- Email address (in mailto: link)
- LinkedIn URL
- Phone number
- ArtStation URL

### CV Download

Update the CV download link in the About section:

```html
<a href="assets/documents/karol-wieczorkiewicz-cv.pdf" ...>
```

### Contact Form

To enable form submissions, sign up for [Formspree](https://formspree.io/) and update the form action:

```html
<form id="contact-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

## Adding New Projects

Copy an existing project article and modify:

1. Update project header (title, subtitle, year, publisher, platforms)
2. Change all `data-tab` attributes to unique IDs (e.g., `new-project-overview`)
3. Update tab content IDs to match
4. Add new gallery items with appropriate `data-category` attributes
5. Update color palette if different from existing projects

## Deployment

### GitHub Pages

1. Create a GitHub repository
2. Push your files to the `main` branch
3. Go to Settings > Pages
4. Select "Deploy from a branch" and choose `main`
5. Your site will be live at `https://yourusername.github.io/repository-name`

For a custom domain:
1. Add a `CNAME` file with your domain name
2. Configure DNS with your domain provider

### Netlify

1. Sign up at [Netlify](https://netlify.com)
2. Drag and drop your portfolio folder, or connect to GitHub
3. Site deploys automatically

### Preventing Search Indexing

Create a `robots.txt` file in the root:

```
User-agent: *
Disallow: /
```

Add to your `.gitignore`:
```
# Local development files
.DS_Store
Thumbs.db
*.log
```

## Browser Support

- Chrome (last 2 versions)
- Firefox (last 2 versions)
- Safari (last 2 versions)
- Edge (last 2 versions)

## Performance Tips

1. **Optimize Images**: Use WebP format, compress with tools like [Squoosh](https://squoosh.app/)
2. **Lazy Loading**: Images use `loading="lazy"` by default
3. **Minify for Production**: Use online tools to minify HTML/CSS/JS
4. **CDN**: Consider using a CDN for assets if traffic is high

## Customization

### Colors

Edit the Tailwind configuration in `index.html`:

```html
<script>
    tailwind.config = {
        theme: {
            extend: {
                colors: {
                    primary: '#0a0a0a',      // Background
                    secondary: '#111111',    // Cards/sections
                    accent: '#00d9ff',       // Highlights
                    'accent-dark': '#00b8d9', // Hover states
                    text: '#e0e0e0',         // Main text
                    'text-muted': '#888888', // Secondary text
                },
            }
        }
    }
</script>
```

Also update CSS custom properties in `style.css`:

```css
:root {
    --color-primary: #0a0a0a;
    --color-accent: #00d9ff;
    /* etc. */
}
```

### Fonts

Change the Google Fonts import in `index.html`:

```html
<link href="https://fonts.googleapis.com/css2?family=YourFont:wght@300;400;500;600;700&display=swap" rel="stylesheet">
```

Update Tailwind config:

```javascript
fontFamily: {
    sans: ['YourFont', 'system-ui', 'sans-serif'],
},
```

## Accessibility

- Semantic HTML structure
- ARIA labels on interactive elements
- Keyboard navigation for lightbox
- Focus states for all interactive elements
- Respects `prefers-reduced-motion`

## Troubleshooting

**Password not working:**
- Check browser console for errors
- Clear session storage: `sessionStorage.clear()`
- Verify password in `main.js` CONFIG

**Images not loading:**
- Check file paths are correct
- Ensure images exist in specified location
- Check browser console for 404 errors

**Lightbox not opening:**
- Ensure `main.js` is loaded
- Check for JavaScript errors in console
- Verify `onclick="openLightbox(this)"` is present on gallery items

**Comparison slider not working:**
- Must be in a visible tab (lighting tab)
- Check for touch/mouse event conflicts

## License

This portfolio template is provided for personal use by Karol Wieczorkiewicz.

## Credits

- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Inter Font](https://rsms.me/inter/) - Font family
- [Vimeo](https://vimeo.com/) - Video hosting

---

For questions or issues, contact: karol.wieczorkiewicz@email.com
