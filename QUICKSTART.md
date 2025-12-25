# Quick Start Guide

## 🚀 Get Running in 2 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open Browser
Navigate to: **http://localhost:5173**

---

## 📋 Common Commands

### Development
```bash
npm run dev      # Start dev server with hot reload
```

### Production
```bash
npm run build    # Build optimized production bundle
npm run preview  # Preview production build locally
```

### Type Checking
```bash
npx tsc --noEmit # Check TypeScript types
```

---

## 📁 Project Structure at a Glance

```
Waveform-Visualization/
├── src/
│   ├── components/ui/              # ← All reusable components here
│   │   ├── music-player.tsx        # Main player (state manager)
│   │   ├── waveform.tsx            # Real-time frequency visualization
│   │   ├── player-controls.tsx     # Play/Pause/Restart buttons
│   │   ├── volume-slider.tsx       # Volume control with slider
│   │   ├── track-info.tsx          # Track metadata & progress bar
│   │   └── shader-background.tsx   # WebGL animated background
│   ├── pages/
│   │   └── demo.tsx                # Main demo page
│   ├── App.tsx                     # Root component
│   ├── main.tsx                    # React entry point
│   └── globals.css                 # Tailwind + custom styles
├── index.html                      # HTML entry point
├── vite.config.ts                  # Vite configuration
├── tsconfig.json                   # TypeScript configuration
├── tailwind.config.js              # Tailwind CSS theme
├── package.json                    # Dependencies & scripts
├── README.md                       # Full documentation
├── SETUP.md                        # Detailed setup guide
└── ARCHITECTURE.md                 # Technical design document
```

---

## 🎯 Key Features

✅ **Play/Pause/Restart** - Full playback control
✅ **Volume Slider** - Adjust volume 0-100%
✅ **Real-time Waveform** - Animated frequency visualization
✅ **Progress Bar** - Seekable track progress with time display
✅ **File Upload** - Select audio from local machine
✅ **Dark Theme** - Beautiful dark UI with Tailwind CSS
✅ **Shader Background** - Animated WebGL gradient effect
✅ **Fully Responsive** - Works on mobile, tablet, desktop
✅ **No Backend** - Completely frontend-only

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-----------|---------|
| React 18 | UI framework |
| TypeScript | Type safety |
| Vite | Fast bundler |
| Tailwind CSS | Styling |
| Web Audio API | Audio analysis |
| WebGL | Background animation |
| Lucide React | Icons |

---

## 📖 Documentation

- **README.md** - Full feature overview and browser compatibility
- **SETUP.md** - Detailed installation and configuration
- **ARCHITECTURE.md** - Technical design and data flow diagrams

---

## ⚡ How It Works (30-Second Overview)

1. **Select Audio File** - Click upload zone to select from computer
2. **Playback Control** - Use Play, Pause, Restart buttons
3. **Real-time Visualization** - Waveform animates as music plays
4. **Volume & Progress** - Adjust volume slider, drag progress bar to seek
5. **Beautiful Background** - Animated WebGL shader runs in background

### Component Flow:
```
File Input → MusicPlayer State → All Components Re-render → UI Updates
```

---

## 🐛 Troubleshooting

### Audio won't play?
- Try different audio format (MP3, WAV, OGG, M4A)
- Check browser console for errors (F12)
- Verify file isn't corrupted

### Waveform not animating?
- Ensure audio is actually playing
- Check Web Audio API support (most modern browsers)
- Inspect console for JavaScript errors

### Port 5173 already in use?
```bash
npm run dev -- --port 5174  # Use different port
```

### Dependencies installation fails?
```bash
rm -rf node_modules
npm install
```

---

## 📦 What's Included

✅ All component source code  
✅ Production-ready build configuration  
✅ TypeScript type definitions  
✅ Tailwind CSS dark theme  
✅ Web Audio API integration  
✅ WebGL shader effects  
✅ Full documentation  
✅ No external API calls  
✅ No tracking or analytics  

---

## 🌐 Browser Support

| Browser | Support |
|---------|---------|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full |
| Edge 90+ | ✅ Full |

---

## 📱 Responsive Design

- **Mobile** (< 640px) - Single column, optimized for touch
- **Tablet** (640-1024px) - Medium layout with good spacing
- **Desktop** (> 1024px) - Full-featured with extended waveform

---

## 🎨 Customization Quick Tips

### Change Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  colors: {
    primary: '#YOUR_COLOR',  // Button colors
    accent: '#YOUR_COLOR',   // Highlight colors
  }
}
```

### Adjust Waveform Bars
In `music-player.tsx`:
```typescript
<Waveform
  barCount={60}  // ← Change this (default: 60)
  height={120}   // ← Change this (default: 120)
/>
```

### Modify Theme
Edit `globals.css` CSS variables:
```css
:root {
  --background: 0 0% 3.6%;    /* Dark background */
  --primary: 0 0% 98%;         /* Button color */
}
```

---

## 🚀 Next Steps

1. **Explore Code** - Check out component implementations
2. **Read Docs** - Review SETUP.md and ARCHITECTURE.md
3. **Customize** - Modify colors, add features
4. **Deploy** - Push to Vercel, Netlify, or GitHub Pages

---

## 💡 Pro Tips

- Use browser DevTools (F12) to inspect components
- Check the Network tab to verify no external API calls
- Use React DevTools extension to debug component state
- Open performance tab to monitor animation frame rates

---

## 📞 Support

For issues:
1. Check browser console (F12 → Console)
2. Review error messages
3. Check README.md and SETUP.md
4. Verify all dependencies installed (`npm install`)

---

**Ready to jam? 🎵 Start with `npm install` and `npm run dev`!**
