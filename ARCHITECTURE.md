# Architecture & Technical Design

## System Overview

The Music Player is a **frontend-only React application** with no backend dependencies. All state is managed locally in the browser using React hooks and the native HTML Audio API.

```
┌─────────────────────────────────────────────────────────────┐
│                        User Interface                        │
│              (Tailwind CSS, Dark Theme)                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │          ShaderBackground (WebGL Canvas)             │  │
│  │         (Full-screen animated background)            │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              MusicPlayer Component                    │  │
│  │         (Main orchestration & state)                 │  │
│  │                                                        │  │
│  │  ├─ Waveform (Real-time visualization)              │  │
│  │  ├─ TrackInfo (Metadata & progress)                 │  │
│  │  ├─ PlayerControls (Play/Pause/Restart)            │  │
│  │  ├─ VolumeSlider (Volume control)                  │  │
│  │  └─ Audio File Input (Upload UI)                   │  │
│  │                                                        │  │
│  │  Uses:                                               │  │
│  │  • HTMLAudioElement (audio playback)                │  │
│  │  • Web Audio API (frequency analysis)               │  │
│  │  • File API (local file selection)                  │  │
│  └───────────────────────────────────────────────────────┘  │
│                                                               │
├─────────────────────────────────────────────────────────────┤
│                      Browser APIs                            │
│  • HTMLAudioElement    • Web Audio API    • WebGL            │
│  • File API            • Canvas           • requestAnimFrame │
└─────────────────────────────────────────────────────────────┘
```

---

## Component Hierarchy

```
App
└── Demo
    ├── ShaderBackground
    │   └── WebGL Canvas (fullscreen)
    │
    └── MusicPlayer (State Manager)
        ├── Waveform
        │   └── SVG with animated bars
        │
        ├── TrackInfo
        │   ├── Track name display
        │   ├── Progress bar (clickable)
        │   └── Time display (current / total)
        │
        ├── PlayerControls
        │   ├── Restart button
        │   ├── Play/Pause button
        │   └── Hidden spacer
        │
        ├── VolumeSlider
        │   ├── Volume icon
        │   ├── Range input
        │   └── Percentage display
        │
        └── File Input (hidden)
            └── Audio file selection
```

---

## State Management

### MusicPlayer State

```typescript
interface MusicPlayerState {
  isPlaying: boolean        // Current playback status
  currentTime: number       // Current position (seconds)
  duration: number          // Total track duration (seconds)
  volume: number            // Volume level (0-1)
  trackName: string         // Display name of track
  isLoading: boolean        // File loading state
}
```

### State Flow Diagram

```
User Action              Component              Handler              Result
───────────────────────────────────────────────────────────────────────
[Select File]  ──────→  File Input  ────→  handleFileSelect()  ──→  trackName = filename
                                               audioRef.src = URL
                                               setCurrentTime(0)

[Click Play]   ──────→  Controls    ────→  handlePlayPause()   ──→  isPlaying = true
                                               audio.play()

[Drag Progress]────→  TrackInfo    ────→  handleProgressChange() ──→  currentTime = newTime
                                               audio.currentTime = newTime

[Volume Change]────→  VolumeSlider ────→  onVolumeChange()     ──→  volume = newVolume
                                               audio.volume = newVolume

[Time Update]  ──────→  Audio Event ────→  updateProgress()    ──→  currentTime = audio.currentTime
```

---

## Data Flow

### Play/Pause Flow

```
User clicks Play button
        ↓
PlayerControls.onPlayPause() called
        ↓
MusicPlayer.handlePlayPause() executes
        ↓
Check: isPlaying?
        ├─ Yes → audio.pause() → setIsPlaying(false)
        └─ No  → audio.play() → setIsPlaying(true)
        ↓
Re-render: PlayerControls shows new icon
Re-render: Waveform starts analyzing frequencies
```

### Audio Time Update Flow

```
User plays audio (or time advances)
        ↓
HTMLAudioElement emits 'timeupdate' event
        ↓
updateProgress() listener executes
        ↓
setCurrentTime(audio.currentTime)
        ↓
React re-renders:
├─ TrackInfo updates time display
├─ Progress bar moves
└─ Waveform analyzes frequencies
```

### Waveform Animation Flow

```
Component mounts
        ↓
Initialize Web Audio API:
├─ Create AudioContext
├─ Create AnalyserNode
└─ Connect to audio source
        ↓
isPlaying = true
        ↓
Start animation loop (requestAnimationFrame)
        ↓
Per frame:
├─ analyser.getByteFrequencyData()
├─ Map frequencies to bar heights
├─ Update SVG bars
└─ Schedule next frame
        ↓
isPlaying = false
        ↓
Stop animation loop
        ↓
Smoothly decay bars to resting position
```

---

## Props Propagation

### Data Props (Parent → Child)

```
MusicPlayer
├── Waveform
│   ├── isPlaying: boolean
│   └── audioRef: RefObject<HTMLAudioElement>
│
├── TrackInfo
│   ├── trackName: string
│   ├── currentTime: number
│   ├── duration: number
│   └── onProgressChange: (time) => void
│
├── PlayerControls
│   ├── isPlaying: boolean
│   ├── onPlayPause: () => void
│   ├── onRestart: () => void
│   └── disabled: boolean
│
└── VolumeSlider
    ├── volume: number
    └── onVolumeChange: (volume) => void
```

### Callback Props (Child → Parent)

```
TrackInfo → MusicPlayer
  onProgressChange(newTime)
    └─ Set audio.currentTime

PlayerControls → MusicPlayer
  onPlayPause()
    ├─ Toggle isPlaying
    └─ Call audio.play() or audio.pause()
  onRestart()
    └─ Reset audio.currentTime to 0

VolumeSlider → MusicPlayer
  onVolumeChange(newVolume)
    └─ Set audio.volume

File Input → MusicPlayer
  handleFileSelect(file)
    ├─ Create blob URL
    ├─ Set audio.src
    └─ Update trackName
```

---

## React Hooks Usage

### useState - State Management

```typescript
// Track playback state
const [isPlaying, setIsPlaying] = useState(false)
const [currentTime, setCurrentTime] = useState(0)
const [duration, setDuration] = useState(0)
const [volume, setVolume] = useState(1)
const [trackName, setTrackName] = useState('')
const [isLoading, setIsLoading] = useState(false)
```

### useRef - DOM References

```typescript
// Reference to actual HTML elements
const audioRef = useRef<HTMLAudioElement>(null)
const animationFrameRef = useRef<number | null>(null)
const analyserRef = useRef<AnalyserNode | null>(null)
const canvasRef = useRef<HTMLCanvasElement>(null)
```

### useEffect - Side Effects

```typescript
// Listen to audio events
useEffect(() => {
  const audio = audioRef.current
  audio?.addEventListener('timeupdate', updateProgress)
  // Cleanup on unmount
  return () => {
    audio?.removeEventListener('timeupdate', updateProgress)
  }
}, [])

// Update volume when state changes
useEffect(() => {
  if (audioRef.current) {
    audioRef.current.volume = volume
  }
}, [volume])

// Animation loop for waveform
useEffect(() => {
  const animate = () => {
    // Draw frame
    animationFrameRef.current = requestAnimationFrame(animate)
  }
  animationFrameRef.current = requestAnimationFrame(animate)
  
  return () => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
  }
}, [isPlaying])
```

---

## Web Audio API Integration

### Frequency Analysis Architecture

```
HTMLAudioElement
        ↓
MediaElementAudioSourceNode
        ↓
AnalyserNode (fftSize: 256)
        ├─ frequencyBinCount: 128
        ├─ getByteFrequencyData() → Uint8Array
        └─ getByteTimeDomainData() → Uint8Array
        ↓
Destination Node (speakers)
```

### Waveform Data Processing

```
Raw Frequency Data (128 values, 0-255 range)
        ↓
Normalize: divide by 255 → (0-1 range)
        ↓
Map to visual bars:
├─ Divide frequency array by number of bars
├─ Sample one bin per bar
└─ Scale bar height proportionally
        ↓
SVG Rendering:
├─ Top bar: grows upward from center
└─ Bottom bar: grows downward from center (mirrored)
```

---

## WebGL Shader Architecture

### Canvas Setup

```
Window (fullscreen)
        ↓
Canvas Element (fixed, z-10)
        ↓
WebGL Context (2D rendering)
        ↓
Create Shaders:
├─ Vertex Shader (geometry)
└─ Fragment Shader (colors & effects)
        ↓
Link Program & Uniforms
```

### Shader Pipeline

```
Vertex Shader
├─ Input: position attribute
└─ Output: gl_Position
        ↓
Rasterizer (hardware)
        ↓
Fragment Shader
├─ Input: gl_FragCoord, time, resolution uniforms
├─ Calculate: animated gradient waves
└─ Output: gl_FragColor (RGBA)
        ↓
Display on Canvas
```

### Animation Uniforms

```
uniform float time
├─ Incremented each frame
├─ sin(time * speed) creates wave motion
└─ Used in multiple calculations

uniform vec2 resolution
├─ Canvas width and height
├─ Used for coordinate normalization
└─ Updated on window resize
```

---

## File Handling

### Local File Selection Flow

```
User selects file via input
        ↓
handleFileSelect(event)
        ↓
Get File object from input
        ↓
Create Blob URL:
  URL.createObjectURL(file)
        ↓
Set as audio source:
  audioRef.current.src = blobUrl
        ↓
Extract filename:
  file.name.replace(/\.[^/.]+$/, '')
  (removes extension)
        ↓
Update UI with track name
```

### Supported Audio Formats

| Format | MIME Type | Chrome | Firefox | Safari |
|--------|-----------|--------|---------|--------|
| MP3 | audio/mpeg | ✅ | ✅ | ✅ |
| WAV | audio/wav | ✅ | ✅ | ✅ |
| OGG | audio/ogg | ✅ | ✅ | ✅ |
| M4A | audio/mp4 | ✅ | ✅ | ✅ |
| FLAC | audio/flac | ✅ | ⚠️ | ❌ |
| WebM | audio/webm | ✅ | ✅ | ❌ |

---

## Performance Considerations

### Optimization Strategies

1. **Shader on GPU**
   - Fragment shader runs on graphics card
   - Offloads CPU from animation work
   - Smooth 60fps possible with GPU acceleration

2. **Web Audio in Background**
   - Analyser node processes audio in worker thread
   - Non-blocking frequency analysis
   - Safe to update state 60 times per second

3. **React Rendering**
   - Child components only re-render when props change
   - No unnecessary DOM updates
   - Event listeners properly cleaned up

4. **Memory Management**
   - Audio context cleaned up on unmount
   - Blob URL revoked after file loaded
   - Animation frames cancelled on cleanup

### Potential Bottlenecks

```
High CPU Usage?
├─ Reduce bar count in waveform (less SVG elements)
├─ Disable shader background (use CSS gradient)
└─ Check for other browser tabs/extensions

Memory Leak?
├─ Verify audio context cleanup
├─ Check for dangling event listeners
└─ Monitor DevTools → Memory tab

Slow Animation?
├─ Enable hardware acceleration in browser
├─ Reduce WebGL resolution
└─ Use simpler shader effects
```

---

## Accessibility Architecture

### Keyboard Navigation

```
Tab Order:
1. File Input (upload button)
2. Play/Pause Button
3. Restart Button
4. Volume Slider
5. Progress Bar
```

### Screen Reader Support

```
ARIA Labels:
├─ Buttons: aria-label="Play" / "Pause" / "Restart"
├─ Sliders: aria-label="Volume" / "Track progress"
├─ Progress bar:
│  ├─ role="slider"
│  ├─ aria-valuemin, aria-valuemax, aria-valuenow
│  └─ Updates as time changes
└─ Icons: Visual-only (no label needed)

Semantic HTML:
├─ <input type="file"> for file selection
├─ <button> for controls
├─ <input type="range"> for sliders
└─ <audio> for native playback
```

---

## Error Handling

### Audio Play Failures

```typescript
audio.play().catch((err) => {
  console.error('Error playing audio:', err)
  // Possible errors:
  // - NotAllowedError (autoplay blocked)
  // - NotSupportedError (format not supported)
  // - AbortError (playback interrupted)
})
```

### WebGL Failures

```typescript
if (!gl) {
  // WebGL not supported
  // Fallback to CSS animations
}

if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
  // Shader compilation failed
  // Log error and disable background
}
```

### Web Audio Failures

```typescript
if (!audioContextRef.current) {
  // AudioContext not available
  // Use HTMLAudioElement alone (no visualization)
}
```

---

## Deployment Architecture

### Build Process

```
Source Code (TypeScript + JSX)
        ↓
TypeScript Compiler (tsc)
        └─ Type checking
        ↓
Vite Bundler
├─ Code splitting
├─ Tree shaking
├─ Minification
└─ Asset optimization
        ↓
Production Bundle (/dist)
├─ index.html
├─ assets/index-HASH.js (minified)
└─ assets/index-HASH.css (minified)
```

### Hosting Options

1. **Static Hosting** (simplest)
   - Vercel, Netlify, GitHub Pages
   - Upload /dist folder
   - No server required

2. **Container Deployment**
   - Docker image with nginx
   - Upload built files
   - Scale horizontally

3. **Edge Functions**
   - Vercel Edge Functions
   - Netlify Edge Functions
   - Global distribution

---

## Security Considerations

### CORS (Cross-Origin Resource Sharing)

```typescript
// Allow audio element to load files
<audio crossOrigin="anonymous" />

// Necessary for Web Audio API frequency analysis
// Some servers may block without proper CORS headers
```

### File Size Limits

```
Blob URL Size: Depends on browser
├─ Chrome: ~500MB per blob
├─ Firefox: Similar limits
└─ Safari: May be more restrictive

Recommendation: Warn users for files > 100MB
```

### No Sensitive Data

✅ **Safe Operations**
- All audio processing happens locally
- No data sent to servers
- No tracking or analytics
- File data never leaves browser

---

## Future Architecture Enhancements

### Playlist Management

```
PlaylistManager Component
├─ Track[]
├─ currentTrackIndex
├─ shuffle
├─ repeat
└─ Methods:
    ├─ addTrack()
    ├─ removeTrack()
    ├─ nextTrack()
    └─ prevTrack()
```

### Advanced Visualization

```
VisualizerType:
├─ Waveform (current)
├─ Spectrum (bars by frequency)
├─ Circular (radial visualization)
└─ Particle (physics-based)

VisualizerComponent props:
├─ type: VisualizerType
├─ analyser: AnalyserNode
└─ animationSpeed: number
```

### Equalizer

```
10-band equalizer
├─ Filter nodes for each frequency band
├─ Sliders for each band
└─ Preset configurations
    ├─ Bass boost
    ├─ Treble boost
    └─ Vocal enhancement
```

---

## Testing Strategy

### Unit Tests (Component Testing)

```
jest + React Testing Library

Tests for:
├─ PlayerControls button clicks
├─ VolumeSlider value changes
├─ TrackInfo time formatting
└─ File selection handling
```

### Integration Tests

```
Test full audio pipeline:
├─ Select file → verify state updates
├─ Play → verify audio playback starts
├─ Seek → verify currentTime updates
└─ Volume change → verify audio.volume updates
```

### E2E Tests

```
Cypress tests:
├─ User can upload file
├─ User can play/pause
├─ Progress bar updates
└─ Waveform animates during playback
```

---

This architecture provides a solid foundation for a feature-rich, performant, and maintainable music player application.
