# SecureLife Insurance Website - Setup Instructions

## 📋 Project Overview

This is a modern, fully-responsive insurance website built with **React**, **Vite**, and **Tailwind CSS**. The project implements all HCI (Human-Computer Interaction) design principles including consistency, feedback, visibility, simplicity, error prevention, and accessibility.

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** package manager
- **VS Code** (recommended) - [Download](https://code.visualstudio.com/)

### Installation Steps

1. **Extract the project**
   ```bash
   unzip insurance-hci-site.zip
   cd insurance-hci-site
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173/`
   - The page will automatically reload when you make changes

---

## 📁 Project Structure

```
insurance-hci-site/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx           # Navigation bar with search
│   │   ├── Hero.jsx             # Hero section
│   │   ├── Services.jsx         # Insurance services grid
│   │   ├── WhyChooseUs.jsx      # Comparison section
│   │   ├── Testimonials.jsx     # Customer testimonials carousel
│   │   ├── CTA.jsx              # Call-to-action section
│   │   └── Footer.jsx           # Footer with links
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # Custom animations & styles
│   ├── index.css                # Tailwind CSS imports
│   └── main.jsx                 # React entry point
├── public/                      # Static assets
├── tailwind.config.js           # Tailwind configuration
├── postcss.config.js            # PostCSS configuration
├── vite.config.js               # Vite build configuration
├── package.json                 # Project dependencies
└── index.html                   # HTML entry point
```

---

## 🎨 Design System

### Color Palette
- **Primary Orange**: `#f97316` - Main brand color
- **Light Orange**: `#fed7aa` - Accents and backgrounds
- **Dark Orange**: `#ea580c` - Hover states
- **White**: `#ffffff` - Backgrounds
- **Dark Gray**: `#333333` - Text

### Typography
- **Font**: Inter (system-ui fallback)
- **Headings**: Bold, 4xl-6xl sizes
- **Body**: Regular, 16-18px sizes

---

## 🛠️ Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code (if ESLint configured)
npm run lint
```

---

## ✨ Key Features

### 1. **Navigation Bar**
- Fixed sticky header
- Responsive hamburger menu for mobile
- Search functionality
- Quick access to all sections

### 2. **Search Bar**
- Available on desktop and mobile
- Smooth focus states
- Accessible with ARIA labels

### 3. **Smooth Scrolling**
- Entire page uses smooth scroll behavior
- Animated section transitions
- Fade-in and slide-in effects

### 4. **Responsive Design**
- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px)
- Touch-friendly interface

### 5. **Animations**
- Fade-in animations on load
- Slide-in effects for content
- Hover lift animations on cards
- Pulse animations on key elements
- Respects `prefers-reduced-motion` for accessibility

### 6. **HCI Principles**
- **Consistency**: Unified design language
- **Feedback**: Visual responses to user actions
- **Visibility**: Clear system status indicators
- **Simplicity**: Minimal, clean interface
- **Error Prevention**: Form validation
- **Accessibility**: WCAG compliant

---

## 🔧 Customization

### Changing Colors
Edit `tailwind.config.js` to modify the color scheme:
```javascript
colors: {
  primary: {
    500: '#f97316',  // Change this value
    600: '#ea580c',
  }
}
```

### Adding New Sections
1. Create a new component in `src/components/`
2. Import it in `App.jsx`
3. Add it to the component tree

Example:
```jsx
import NewSection from './components/NewSection';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <NewSection />  {/* Add your component */}
      <Footer />
    </div>
  );
}
```

### Modifying Content
- Edit component files in `src/components/`
- Update text, images, and links directly
- Changes will hot-reload in the browser

---

## 📱 Responsive Breakpoints

```css
/* Mobile: < 640px */
/* Tablet: 640px - 1024px */
/* Desktop: > 1024px */
```

All components are optimized for these breakpoints.

---

## ♿ Accessibility Features

- ✅ ARIA labels on all interactive elements
- ✅ Keyboard navigation support
- ✅ Focus states on all buttons and links
- ✅ Color contrast meets WCAG AA standards
- ✅ Respects `prefers-reduced-motion` setting
- ✅ Semantic HTML structure

---

## 🚀 Building for Production

```bash
npm run build
```

This creates an optimized build in the `dist/` folder ready for deployment.

### Deployment Options
- **Vercel**: `vercel deploy`
- **Netlify**: Connect GitHub repo
- **GitHub Pages**: Configure in `vite.config.js`
- **Traditional Hosting**: Upload `dist/` folder contents

---

## 📚 Technologies Used

| Technology | Purpose |
|-----------|---------|
| React 18 | UI Framework |
| Vite | Build Tool & Dev Server |
| Tailwind CSS | Utility-first CSS |
| PostCSS | CSS Processing |
| JavaScript ES6+ | Programming Language |

---

## 🐛 Troubleshooting

### Port 5173 already in use
```bash
npm run dev -- --port 3000
```

### Dependencies not installing
```bash
rm -rf node_modules package-lock.json
npm install
```

### Tailwind styles not showing
- Ensure `index.css` is imported in `main.jsx`
- Check that `tailwind.config.js` has correct content paths
- Restart the dev server

---

## 📖 Learning Resources

- [React Documentation](https://react.dev/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [HCI Principles](https://www.interaction-design.org/literature/topics/human-computer-interaction)

---

## 📝 Notes for Your Project

This website demonstrates:
1. **User Analysis**: Designed for multiple user personas (business owners, families, professionals)
2. **Usability Evaluation**: Easy navigation, quick quote process, clear information hierarchy
3. **Human Factors**: Readable typography, proper spacing, visual hierarchy
4. **Interaction Styles**: Menu-based navigation, form fill-in, direct manipulation
5. **Interface Metaphors**: Shield for security, lightning for speed
6. **UI Design Principles**: Consistency, feedback, visibility, simplicity
7. **Dialog Modeling**: Clear task flows from landing to quote approval

---

## 💡 Tips

- Use VS Code extensions: **ES7+ React/Redux/React-Native snippets**
- Install **Tailwind CSS IntelliSense** for better autocomplete
- Use **Live Server** extension for quick testing
- Keep components small and focused on single responsibility

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the official documentation for each technology
3. Inspect browser console for error messages
4. Check VS Code terminal for build errors

---

## ✅ Checklist for Submission

- [ ] Project runs without errors
- [ ] All pages are responsive
- [ ] Navigation works correctly
- [ ] Search bar is functional
- [ ] Animations are smooth
- [ ] Colors are consistent
- [ ] Accessibility features work
- [ ] No console errors

---

**Happy coding! 🎉**
