# Interactive Navigation App

A modern, interactive navigation menu demonstration built with vanilla HTML, CSS, and JavaScript. This project showcases advanced web techniques including fixed positioning, scroll effects, smooth transitions, and responsive design.

## Features

✨ **Interactive Navigation Menu**
- Fixed navbar that stays at the top during scrolling
- Dynamic color changes based on scroll position
- Smooth hover effects with underline animations
- Active link highlighting while viewing sections

🎨 **Scroll Effects**
- Navbar transforms color when scrolled past 50px
- Subtle gradient shifts with mouse movement
- Dynamic text color transitions
- Box shadow enhancements on scroll

📱 **Responsive Design**
- Mobile-friendly layout with breakpoints at 768px and 480px
- Touch-friendly menu items
- Adaptive typography and spacing

⚡ **Performance Optimized**
- Vanilla JavaScript (no frameworks)
- CSS transitions for smooth animations
- Efficient event listeners with debouncing considerations

## Project Structure

```
interactive-nav-app/
├── index.html       # Main HTML file with page structure
├── styles.css       # All styling and animations
├── script.js        # Interactive features and event handlers
└── README.md        # This file
```

## Sections

1. **Home** - Hero section with gradient background
2. **About** - Features and capabilities overview
3. **Services** - Service cards grid (Web Design, Development, Interactive Features, Performance)
4. **Portfolio** - Project showcase with gradient backgrounds
5. **Contact** - Contact form for user inquiries

## Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No external dependencies required

### Installation

1. Clone or download this repository
2. Navigate to the project directory
3. Open `index.html` in your web browser

```bash
cd interactive-nav-app
# On Windows
start index.html
# On macOS
open index.html
# On Linux
xdg-open index.html
```

## Usage

The app works out of the box:
- **Scroll** to see the navigation menu change color
- **Hover** over menu items to see interactive effects
- **Click** menu items for smooth scrolling to sections
- **Move your mouse** over the navbar to see subtle gradient shifts

## Customization

### Change Brand Name
Edit the logo in `index.html`:
```html
<a href="#home">Your Brand Name</a>
```

### Modify Colors
Edit CSS variables in `styles.css`:
- Navbar background: `.navbar.scrolled` background-color
- Accent color: Replace `#007bff` throughout
- Logo color: `.navbar-logo a` color

### Adjust Scroll Threshold
In `script.js`, change the scroll position value:
```javascript
if (scrollPosition > 50) {  // Change 50 to your preferred value
```

### Add More Sections
Add new section and link in `index.html`, then update CSS in `styles.css`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Advanced styling, transitions, animations, and grid layout
- **JavaScript (Vanilla)** - No dependencies, pure ES6+

## Features Explained

### Scroll Detection
The navbar detects scroll position and toggles the 'scrolled' class to apply different styling.

### Smooth Scrolling
Navigation links use `scrollIntoView()` with `behavior: 'smooth'` for elegant page navigation.

### Active Link Highlighting
JavaScript tracks which section is in viewport and highlights the corresponding nav link.

### Mouse Tracking
Subtle background position changes based on mouse movement when navbar is scrolled.

## Future Enhancements

- Mobile hamburger menu
- Dark mode toggle
- Analytics integration
- Additional animation variations
- Contact form submission handler

## License

This project is open source and available under the MIT License.

## Author

Created by Yukti | 2026

## Contributing

Feel free to fork this project and submit pull requests for any improvements!

---

**Made with ❤️ for interactive web experiences**
