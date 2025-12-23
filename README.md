# blueprint-themed-website

A modern, technical blueprint-themed website featuring an industrial aesthetic with precision-focused design elements.

## Overview

This project showcases a single-page website with a blueprint engineering theme, complete with grid overlays, technical typography, and smooth animations. The design emphasizes precision, innovation, and technical excellence.

## Features

- Responsive grid-based layout that adapts to all screen sizes
- Blueprint-inspired visual design with technical grid overlay
- Smooth scroll navigation between sections
- Interactive feature cards with hover effects
- Glowing text animations for enhanced visual appeal
- Clean, monospace typography for authentic technical aesthetics
- Backdrop blur effects on content boxes
- Mobile-friendly responsive design

## Technologies Used

- HTML5
- CSS3 (Grid, Flexbox, Animations)
- Vanilla JavaScript
- No external dependencies required

## Getting Started

### Prerequisites

You only need a modern web browser to run this project. No additional software or dependencies are required.

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/blueprint-website.git
```

2. Navigate to the project directory:
```bash
cd blueprint-website
```

3. Open the `index.html` file in your web browser:
```bash
open index.html
```

Or simply double-click the `index.html` file to open it in your default browser.

## Usage

The website includes several sections accessible through smooth-scroll navigation:

- **Home** - Landing section with hero message
- **Services** - Overview of the philosophy and approach
- **Projects** - Feature cards highlighting different service areas
- **Contact** - Call-to-action button for project inquiries

Click the "START YOUR PROJECT" button to trigger the contact action (currently displays an alert with contact information).

## Customization

### Changing Colors

Modify the gradient background in the CSS:
```css
body {
    background: linear-gradient(to bottom, #0a4b78, #1a5f8f);
}
```

### Updating Content

Edit the HTML content within the respective sections:
- Hero section: `.hero h1` and `.hero p`
- Philosophy: `.blueprint-box`
- Features: `.feature-card` elements

### Adjusting Grid

Change the grid size by modifying the background-size property:
```css
.grid-overlay {
    background-size: 50px 50px; /* Adjust for larger/smaller grid */
}
```

## Project Structure

```
blueprint-website/
│
├── index.html          # Main HTML file
├── README.md           # Project documentation
└── LICENSE            # License file (if applicable)
```

## Browser Support

This website is compatible with all modern browsers:

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

Contributions are welcome! If you'd like to contribute to this project:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/your-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some feature'`)
5. Push to the branch (`git push origin feature/your-feature`)
6. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📧 Contact

Om Gedam

GitHub: @itsomg134

Email: omgedam123098@gmail.com

Twitter (X): @omgedam

LinkedIn: Om Gedam

Portfolio: https://ogworks.lovable.app

## 🔮 Future Enhancements

- [ ] Add birth date picker for automatic sign detection
- [ ] Include Chinese zodiac integration
- [ ] Add color combination suggestions for different occasions
- [ ] Export color palette as image
- [ ] Multiple language support
- [ ] Dark/Light mode toggle
- [ ] Save favorite color combinations
- [ ] Share results on social media
