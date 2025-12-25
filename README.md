# Music Player - Waveform Visualization

A fully-featured music player application built with React, TypeScript, Tailwind CSS, and WebGL shader effects.

## Features

✅ **Core Functionality**
- 🎵 Select and play audio files from your local machine
- ⏯️ Play, Pause, and Restart controls
- 🔊 Volume slider with percentage display
- ⏱️ Time tracking (current time / total duration in mm:ss format)
- 📊 Real-time animated waveform visualization
- 🎨 Responsive dark theme UI
- ✨ Animated WebGL shader background

✅ **Technical Highlights**
- **React Hooks** - Proper state management with useState, useRef, useEffect
- **TypeScript** - Full type safety across the codebase
- **Web Audio API** - Real-time frequency analysis for waveform
- **WebGL Shaders** - Custom gradient animations in the background
- **Tailwind CSS** - Utility-first responsive styling
- **Accessibility** - ARIA labels and keyboard focus support
- **No Backend** - Completely frontend-only, no API calls

## Project Structure

```
src/
├── components/
│   └── ui/
│       ├── music-player.tsx       # Main player component
│       ├── waveform.tsx           # Animated waveform visualization
│       ├── player-controls.tsx    # Play/Pause/Restart buttons
│       ├── volume-slider.tsx      # Volume control
│       ├── track-info.tsx         # Track metadata & progress
│       └── shader-background.tsx  # WebGL animated background
├── pages/
│   └── demo.tsx                   # Demo page showcasing the player
├── App.tsx                        # Root app component
├── main.tsx                       # React entry point
└── globals.css                    # Tailwind styles & custom animations

Configuration:
├── vite.config.ts                 # Vite bundler configuration
├── tsconfig.json                  # TypeScript configuration
├── tailwind.config.js             # Tailwind CSS configuration
├── postcss.config.js              # PostCSS configuration
└── package.json                   # Dependencies and scripts
```

## Why `/components/ui` is Important

The `/components/ui` directory structure follows **shadcn/ui conventions** because:

1. **Consistency** - All reusable UI components in one location makes them easy to find and maintain
2. **Modularity** - Each component is self-contained with its own logic and styling
3. **Reusability** - Components can be imported and composed in multiple pages/views
4. **Scalability** - As the project grows, this structure scales naturally with feature additions
5. **Shadcn Pattern** - Industry standard for React component libraries ensures familiarity across teams

## Installation & Setup

### Prerequisites
- Node.js 18+ and npm

### Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will open at `http://localhost:5173`

## How It Works

### Component Dependencies

```
App (root)
└── Demo
    ├── ShaderBackground (WebGL canvas)
    └── MusicPlayer (state manager)
        ├── Waveform (visualization)
        ├── TrackInfo (metadata & progress)
        ├── PlayerControls (play/pause/restart)
        └── VolumeSlider (volume control)
```

### State Flow

- **MusicPlayer** holds all playback state:
  - `isPlaying` - Current playback status
  - `currentTime` - Current position in audio
  - `duration` - Total track duration
  - `volume` - Volume level (0-1)
  - `trackName` - Name of selected track

- **Sub-components receive props** and call callbacks to update parent state
- **Audio element ref** managed by MusicPlayer for native playback control
- **Web Audio API analyser** feeds real-time frequency data to Waveform component

### Responsive Design

The player adapts to all screen sizes:
- **Mobile** (< 640px): Single column, optimized touch targets, stacked controls
- **Tablet** (640px - 1024px): Medium layout with adjusted spacing
- **Desktop** (> 1024px): Full-featured layout with maximum waveform bars

Achieved using Tailwind's responsive prefixes and flexible grid/flex layouts.

### Background Visualization Sync

The shader background animates independently, creating an immersive environment.
It uses WebGL with custom GLSL shaders:
- Vertex shader defines quad geometry
- Fragment shader creates animated gradient waves
- Timing syncs with document time for smooth motion

## Key Technologies

| Technology | Purpose |
|-----------|---------|
| **React 18** | UI library and component framework |
| **TypeScript** | Type-safe development |
| **Vite** | Fast bundler and dev server |
| **Tailwind CSS** | Utility-first CSS framework |
| **Web Audio API** | Real-time audio analysis for waveform |
| **WebGL** | Hardware-accelerated shader background |
| **Lucide React** | Beautiful SVG icons |

## Component Details

### MusicPlayer
- **Responsibility**: Main state management and orchestration
- **Props**: None (root component)
- **Features**: File upload, playback control, state management

### Waveform
- **Props**: `isPlaying`, `audioRef`, `barCount`, `height`
- **Features**: Real-time frequency visualization using Web Audio API
- **Uses**: AnalyserNode for frequency data

### PlayerControls
- **Props**: `isPlaying`, `onPlayPause`, `onRestart`, `disabled`
- **Features**: Play/Pause/Restart buttons with hover effects
- **Icons**: Lucide React (Play, Pause, RotateCcw)

### VolumeSlider
- **Props**: `volume`, `onVolumeChange`
- **Features**: Range slider with percentage display
- **Styling**: Custom range input styling for cross-browser compatibility

### TrackInfo
- **Props**: `trackName`, `currentTime`, `duration`, `onProgressChange`
- **Features**: Track metadata, seekable progress bar, time display
- **Utilities**: `formatTime()` for mm:ss formatting

### ShaderBackground
- **Props**: None
- **Features**: Full-screen animated WebGL canvas
- **Shaders**: Custom vertex and fragment shaders for gradient animation

## Audio File Support

Supports any audio format your browser can play:
- MP3 (.mp3)
- WAV (.wav)
- OGG Vorbis (.ogg, .oga)
- MPEG-4 AAC (.m4a, .mp4)
- FLAC (.flac)
- WebM (.webm)

## Browser Compatibility

| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Web Audio API | ✅ | ✅ | ✅ | ✅ |
| WebGL | ✅ | ✅ | ✅ | ✅ |
| File API | ✅ | ✅ | ✅ | ✅ |
| Canvas | ✅ | ✅ | ✅ | ✅ |

## Accessibility Features

- 🎯 **Semantic HTML** - Proper use of input labels and ARIA attributes
- 🎹 **Keyboard Focus** - All controls are keyboard accessible
- 🔊 **ARIA Labels** - Screen reader support for all interactive elements
- 🎨 **Color Contrast** - Dark theme with sufficient contrast ratios

## Performance Optimizations

- **Canvas Rendering**: WebGL shaders run on GPU for smooth animations
- **Frequency Analysis**: Throttled to 60fps via requestAnimationFrame
- **Memory Cleanup**: Proper cleanup of audio contexts, animation frames, and event listeners
- **Bundle Size**: Minimal dependencies, tree-shaking enabled

## Troubleshooting

### Audio Won't Play
- Ensure browser allows cross-origin access
- Check that audio format is supported in your browser
- Verify the audio file is not corrupted

### Waveform Not Showing
- Confirm Web Audio API is supported (check browser console)
- Try playing audio - waveform updates only during playback
- Check browser developer console for errors

### Shader Background Not Rendering
- Ensure WebGL is enabled in your browser
- Check for WebGL errors in console (inspect shader compilation)
- Try a different browser if problems persist

## Future Enhancements

- 🎵 Playlist management
- 📱 Mobile app (React Native)
- 🎨 Theme customization
- 📊 Advanced spectrum analyzer
- 🔁 Loop and shuffle controls
- 📌 Keyboard shortcuts (spacebar for play/pause)

## License

MIT - Feel free to use this in your projects!

## Credits

Built with modern web technologies including:
- [React](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide Icons](https://lucide.dev)
