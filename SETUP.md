# Setup Instructions

## Complete Project Setup Guide

This document provides step-by-step instructions for setting up the Music Player project.

### Prerequisites

Before you begin, ensure you have:
- **Node.js 18+** installed ([Download](https://nodejs.org))
- **npm** (comes with Node.js)
- A modern web browser (Chrome, Firefox, Safari, or Edge)

### Step 1: Navigate to Project Directory

```bash
cd "c:\Users\jainv\OneDrive\Desktop\Work Area\Waveform-Visualization"
```

### Step 2: Install Dependencies

Install all required npm packages:

```bash
npm install
```

This installs:
- React 18
- TypeScript
- Vite (bundler)
- Tailwind CSS
- PostCSS & Autoprefixer
- Lucide React (icons)
- WaveSurfer.js (optional audio library)

### Step 3: Start Development Server

Run the development server:

```bash
npm run dev
```

The server will start at `http://localhost:5173`

### Step 4: Open in Browser

The project will automatically open, or you can manually visit:
- **Local**: http://localhost:5173/
- **Network**: Use `--host` flag to expose on network

### Running Commands

#### Development
```bash
npm run dev          # Start dev server with hot reload
```

#### Production
```bash
npm run build        # Build for production (creates /dist)
npm run preview      # Preview production build locally
```

#### TypeScript Checking
```bash
npx tsc --noEmit     # Check types without building
```

#### Linting (if ESLint added)
```bash
npm run lint         # Check code quality
```

---

## Project Structure Explained

### `/src/components/ui/` - Reusable Components
This follows **shadcn/ui conventions**:

- **`music-player.tsx`** - Main orchestrator component
  - Manages all playback state
  - Handles file selection
  - Connects all sub-components
  
- **`waveform.tsx`** - Real-time visualization
  - Uses Web Audio API
  - Analyzes frequency data
  - SVG-based rendering
  
- **`player-controls.tsx`** - Playback buttons
  - Play/Pause toggle
  - Restart button
  - Lucide React icons
  
- **`volume-slider.tsx`** - Volume control
  - Range input slider
  - Percentage display
  - Custom styling
  
- **`track-info.tsx`** - Metadata display
  - Track name
  - Current/total time
  - Seekable progress bar
  - Helper function: `formatTime()`
  
- **`shader-background.tsx`** - WebGL animation
  - Vertex/fragment shaders
  - Full-screen canvas
  - Animated gradient effect

### `/src/pages/` - Page Components
- **`demo.tsx`** - Showcase page combining all components

### Configuration Files

```
vite.config.ts       # Vite bundler settings + path aliases
tsconfig.json        # TypeScript compiler options
tailwind.config.js   # Tailwind CSS theme + plugins
postcss.config.js    # PostCSS with Tailwind + Autoprefixer
package.json         # Dependencies + scripts
```

### Styling

- **`globals.css`** - Tailwind directives and custom animations
  - Base layer styles
  - Component layer utilities
  - Custom keyframe animations
  - Dark mode colors

---

## Tailwind CSS Configuration

### Color Scheme
The project uses a dark theme with custom color variables:

```css
--background: 0 0% 3.6%     /* Dark gray background */
--foreground: 0 0% 98%      /* White text */
--primary: 0 0% 98%         /* Primary button color */
--accent: 0 0% 98%          /* Accent color (bright) */
--destructive: 0 62.8% 30.6% /* Error/delete color */
```

All colors defined in HSL format for easy manipulation.

### Custom Animations
Two keyframe animations in `tailwind.config.js`:

```javascript
'pulse-wave': {
  '0%, 100%': { transform: 'scaleY(1)', opacity: '1' },
  '50%': { transform: 'scaleY(0.5)', opacity: '0.6' },
}

'float-wave': {
  '0%': { transform: 'translateY(0px)' },
  '50%': { transform: 'translateY(-10px)' },
  '100%': { transform: 'translateY(0px)' },
}
```

---

## TypeScript Configuration

### Path Aliases
Import files using `@` alias:

```typescript
// ✅ Recommended
import { MusicPlayer } from '@/components/ui/music-player'

// ❌ Avoid
import { MusicPlayer } from '../../../components/ui/music-player'
```

Configured in `tsconfig.json`:
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

### Type Safety
- `strict: true` - Enforce strict type checking
- `noUnusedLocals: true` - Flag unused variables
- `noUnusedParameters: true` - Flag unused parameters
- `noFallthroughCasesInSwitch: true` - Prevent switch case fallthrough

---

## Web Audio API Integration

### How the Waveform Works

1. **AudioContext Creation** - On first play
2. **Analyser Node** - Analyzes frequency data from audio
3. **FrequencyBinCount** - 256 frequency bins analyzed
4. **Real-time Updates** - requestAnimationFrame loop (60fps)
5. **Visual Mapping** - Frequency values scale bar heights

### Browser Support
- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (prefixed as webkitAudioContext)

---

## WebGL Shader System

### ShaderBackground Component
Uses two shaders for animation:

**Vertex Shader** - Defines geometry
```glsl
attribute vec4 position;
void main() {
  gl_Position = position;
}
```

**Fragment Shader** - Creates colors and effects
```glsl
precision mediump float;
uniform float time;
uniform vec2 resolution;
void main() {
  // Creates animated gradients and waves
}
```

### Shader Uniforms
- `time` - Elapsed seconds for animation
- `resolution` - Canvas width/height for coordinates

---

## Performance Tips

### 1. Browser DevTools
- Open: F12 or Right-click → Inspect
- **Performance** tab: Monitor FPS and frame time
- **Memory** tab: Check for memory leaks
- **Console** tab: Check for errors

### 2. Optimization Techniques
- Shader canvas runs on GPU (offloads CPU)
- Web Audio analyser runs in background thread
- React.FC components prevent unnecessary re-renders
- Event listeners properly cleaned up on unmount

### 3. Bundle Size
Current production build: ~158 KB (51 KB gzipped)

Minimize by:
- Tree-shaking unused code
- Code splitting for large pages
- Minification (automatic in production)

---

## Troubleshooting

### Issue: "npm not found"
**Solution**: Install Node.js from https://nodejs.org

### Issue: Port 5173 already in use
**Solution**: 
```bash
npm run dev -- --port 5174  # Use different port
```

### Issue: Audio won't play
**Possible causes**:
- Browser doesn't support audio format
- File is corrupted
- Cross-origin (CORS) restrictions
**Solution**: Try different audio file format (MP3, WAV, OGG)

### Issue: Waveform not animating
**Possible causes**:
- Web Audio API not supported
- Audio not actually playing
- Browser security restrictions
**Solution**: Check browser console for errors, try different browser

### Issue: Shader background not showing
**Possible causes**:
- WebGL not supported
- GPU acceleration disabled
- Browser doesn't support WebGL
**Solution**: Enable hardware acceleration in browser settings

---

## Next Steps

### Adding Features
1. **Playlist Support** - Array of tracks with queue management
2. **Shuffle/Repeat** - Toggle buttons in controls
3. **Keyboard Shortcuts** - Spacebar for play/pause
4. **Song Duration Display** - Show duration before playing
5. **Visualizer Styles** - Switch between waveform types

### Enhancements
- Add a Settings panel for visualization options
- Create equalizer using multiple analyser bands
- Add animation transitions between songs
- Mobile app version with React Native

### Deployment
Deploy to:
- **Vercel** - `npm install -g vercel && vercel`
- **Netlify** - Connect GitHub repository
- **GitHub Pages** - Static site hosting
- **Personal Server** - Copy `/dist` folder contents

---

## Useful Resources

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Tailwind CSS Docs](https://tailwindcss.com)
- [Web Audio API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
- [WebGL on MDN](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## Support

For issues or questions:
1. Check browser console (F12)
2. Review error messages
3. Check React DevTools browser extension
4. Verify all dependencies installed (`npm install`)
5. Clear cache and restart dev server (`npm run dev`)
