# Nisha's Modern Portfolio Website

## Project Files

This is a modern portfolio website inspired by clean, professional designs.

### Files Included:
- **index.html** - Main HTML structure with all sections
- **styles.css** - Beautiful, responsive styling with gradients and animations
- **script.js** - GSAP animations and interactive features
- **extract_resume.py** - Python script for resume processing

## Features

### Animations
- **GSAP ScrollTrigger**: Scroll-based animations throughout the page
- **Smooth Transitions**: All interactive elements animate smoothly
- **Section Fade-ins**: Elements animate as they enter the viewport

### Sections
1. **Hero Section** - Clean introduction with CTA buttons
2. **Professional Journey** - Education and experience timeline
3. **Tech Arsenal** - Skills and technologies grid
4. **Featured Projects** - Project showcase with details and links
5. **The Setup** - Development environment description
6. **Achievements & Badges** - Certifications and accomplishments
7. **Few Nice Words** - Testimonials section
8. **Contact** - Contact information and social links

## How to Run

### Option 1: Using Python (Recommended for Windows)
```powershell
cd c:\Users\ravin\OneDrive\Desktop\Nisha_Portfolio
python -m http.server 8000
```
Then open: http://localhost:8000

### Option 2: Using Node.js
```bash
cd c:\Users\ravin\OneDrive\Desktop\Nisha_Portfolio
npx http-server
```

### Option 3: Using Live Server (VS Code Extension)
1. Install the "Live Server" extension in VS Code
2. Right-click on index.html
3. Select "Open with Live Server"

## Technologies Used

### Frontend
- **HTML5** - Semantic structure
- **CSS3** - Advanced styling with gradients, animations, and flexbox
- **JavaScript (ES6+)** - Modern JavaScript with classes and arrow functions

### 3D Graphics
- **Three.js** - WebGL-based 3D graphics library
  - Point lights with different colors
  - Geometric shapes (Icosahedron, Torus, Octahedron)
  - Particle systems
  - Smooth animations

### Animation & Interactions
- **GSAP (GreenSock)** - Professional animation library
  - ScrollTrigger plugin for scroll-based animations
  - Timeline animations
  - Tweens and staggered effects
  - Smooth scrolling to sections

### Design Features
- **Color Scheme**: Modern gradient from indigo to purple to pink
- **Responsive Design**: Mobile-first approach with media queries
- **Accessibility**: Semantic HTML and proper color contrast
- **Performance**: Optimized rendering and animations

## Performance Optimizations
- CSS animations instead of JavaScript where possible
- requestAnimationFrame for smooth 60fps animations
- Particle count optimized for performance
- Efficient DOM updates with GSAP
- Proper cleanup of event listeners

## Browser Compatibility
- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #8b5cf6;
    --accent-color: #ec4899;
    --dark-bg: #0f172a;
    --card-bg: #1e293b;
}
```

### Content
Edit relevant sections in `index.html`:
- Update personal information in the hero section
- Modify skill categories and tags
- Update project details and links
- Change timeline events in experience section

### 3D Objects
Modify the `createHeroObjects()` function in `script.js` to change:
- Object colors and materials
- Geometries and shapes
- Rotation speeds
- Particle effects

## Mobile Experience
The website is fully responsive with:
- Touch-friendly navigation
- Optimized animations for mobile devices
- Adjusted font sizes and spacing
- Simplified timeline layout on small screens

## Future Enhancements
- Dark/Light mode toggle
- More advanced 3D scenes per section
- Blog/Articles section
- Case studies for projects
- Contact form with email integration
- Animation preferences for reduced motion

## Author
Created for Nisha Ghariyal - Data Analytics & Machine Learning Professional

## License
This portfolio website is created as a personal project. Feel free to modify and use as needed.
