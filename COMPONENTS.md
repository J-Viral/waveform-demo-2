# Component API Reference

Complete documentation for all components in the Music Player.

---

## MusicPlayer

**File**: `src/components/ui/music-player.tsx`

Main orchestration component that manages all playback state and connects sub-components.

### Overview

```typescript
export const MusicPlayer: React.FC = () => {
  // Main state container for the entire player
}
```

### State Properties

| Property | Type | Purpose |
|----------|------|---------|
| `isPlaying` | `boolean` | Current playback status |
| `currentTime` | `number` | Current position in seconds |
| `duration` | `number` | Total track duration in seconds |
| `volume` | `number` | Volume level (0 to 1, where 1 = 100%) |
| `trackName` | `string` | Display name of selected track |
| `isLoading` | `boolean` | Loading state for file selection |

### Internal Refs

| Ref | Type | Purpose |
|-----|------|---------|
| `audioRef` | `RefObject<HTMLAudioElement>` | Native audio element for playback |

### Handlers

#### `handleFileSelect(event)`
**Called**: When user selects audio file  
**Does**: Creates blob URL, updates track name, resets position  
**Parameters**: React ChangeEvent from file input

#### `handlePlayPause()`
**Called**: When user clicks Play/Pause button  
**Does**: Calls `audio.play()` or `audio.pause()`, toggles `isPlaying`

#### `handleRestart()`
**Called**: When user clicks Restart button  
**Does**: Sets `audio.currentTime` to 0, resets display

#### `handleProgressChange(time: number)`
**Called**: When user seeks on progress bar  
**Does**: Updates `audio.currentTime`, updates state

### Rendered Components

```tsx
<Waveform
  isPlaying={isPlaying}
  audioRef={audioRef}
  barCount={60}
  height={120}
/>

<TrackInfo
  trackName={trackName}
  currentTime={currentTime}
  duration={duration}
  onProgressChange={handleProgressChange}
/>

<PlayerControls
  isPlaying={isPlaying}
  onPlayPause={handlePlayPause}
  onRestart={handleRestart}
  disabled={!trackName}
/>

<VolumeSlider
  volume={volume}
  onVolumeChange={setVolume}
/>
```

### Usage Example

```typescript
import { MusicPlayer } from '@/components/ui/music-player'

export default function App() {
  return <MusicPlayer />
}
```

---

## Waveform

**File**: `src/components/ui/waveform.tsx`

Real-time frequency visualization using Web Audio API.

### Props

```typescript
interface WaveformProps {
  isPlaying: boolean                      // Is audio currently playing?
  audioRef?: React.RefObject<HTMLAudioElement>  // Reference to audio element
  barCount?: number                       // Number of bars (default: 40)
  height?: number                         // Height in pixels (default: 100)
  className?: string                      // Additional Tailwind classes
}
```

### How It Works

1. **Initialization**: Creates `AudioContext` and `AnalyserNode` on first play
2. **Frequency Analysis**: Reads frequency data from `AnalyserNode.getByteFrequencyData()`
3. **Animation**: Uses `requestAnimationFrame` (60fps) to update bars
4. **Rendering**: SVG bars with gradient fill that respond to frequencies

### Features

- ✅ Real-time frequency visualization
- ✅ Smooth bar animations
- ✅ Gradient colors
- ✅ Responsive sizing
- ✅ Proper cleanup on unmount
- ✅ Graceful fallback if Web Audio API unavailable

### SVG Structure

```
<svg viewBox="0 0 100 {height}">
  <!-- For each bar (barCount) -->
  <g>
    <!-- Top bar (grows upward) -->
    <rect x={x} y={centerY - barHeight} fill="gradient" />
    <!-- Bottom bar (grows downward, mirrored) -->
    <rect x={x} y={centerY} fill="gradient" />
  </g>
  
  <!-- Gradient definitions -->
  <defs>
    <linearGradient id="waveGradient" ...>
      <stop colors... />
    </linearGradient>
  </defs>
</svg>
```

### Usage Example

```typescript
<Waveform
  isPlaying={true}
  audioRef={audioRef}
  barCount={60}
  height={120}
  className="rounded-lg"
/>
```

### Browser Support

| Feature | Chrome | Firefox | Safari |
|---------|--------|---------|--------|
| Web Audio API | ✅ | ✅ | ✅ |
| AudioContext | ✅ | ✅ | ✅ (webkit) |
| AnalyserNode | ✅ | ✅ | ✅ |

---

## PlayerControls

**File**: `src/components/ui/player-controls.tsx`

Playback control buttons (Play, Pause, Restart).

### Props

```typescript
interface PlayerControlsProps {
  isPlaying: boolean              // Current play state
  onPlayPause: () => void        // Called when user clicks play/pause
  onRestart: () => void          // Called when user clicks restart
  disabled?: boolean              // Disable controls? (default: false)
}
```

### Buttons

#### Play/Pause Button
- **Icon**: Lucide React `<Play>` or `<Pause>`
- **Style**: Blue gradient background
- **Size**: Large (32px icon)
- **Behavior**: Fills if playing, outline if paused

#### Restart Button
- **Icon**: Lucide React `<RotateCcw>`
- **Style**: Slate gray
- **Size**: Medium (24px icon)
- **Behavior**: Resets to beginning without changing play state

### Styling

```
Play/Pause Button:
- Background: Gradient blue (hover: lighter blue)
- Padding: p-4 (16px)
- Shape: Rounded full (circle)
- Disabled: Opacity 50%, cursor not-allowed

Restart Button:
- Background: Transparent (hover: slate-800)
- Padding: p-3 (12px)
- Shape: Rounded full (circle)
- Disabled: Opacity 50%, cursor not-allowed
```

### Usage Example

```typescript
<PlayerControls
  isPlaying={isPlaying}
  onPlayPause={handlePlayPause}
  onRestart={handleRestart}
  disabled={!trackName}
/>
```

### Accessibility

- ✅ ARIA labels for all buttons
- ✅ Keyboard focusable
- ✅ Disabled state properly marked
- ✅ Clear visual feedback on hover/focus

---

## VolumeSlider

**File**: `src/components/ui/volume-slider.tsx`

Volume control with slider input and percentage display.

### Props

```typescript
interface VolumeSliderProps {
  volume: number                  // Volume level (0 to 1)
  onVolumeChange: (volume: number) => void  // Callback with new volume
}
```

### Layout

```
[Volume Icon] ← [====●====] ← [Percentage]
              Slider Bar
```

### Features

- ✅ Range input (0 to 1, step 0.01)
- ✅ Dynamic icon (VolumeX at 0%, Volume2 otherwise)
- ✅ Percentage display (0-100%)
- ✅ Custom styled slider
- ✅ Cross-browser compatible

### Slider Styling

```css
/* Track */
background: slate-700
border-radius: 9999px (full)
height: 8px

/* Thumb (Chrome) */
::-webkit-slider-thumb {
  width: 16px
  height: 16px
  background: blue-500
  border-radius: 9999px
  hover: blue-400
}

/* Thumb (Firefox) */
::-moz-range-thumb {
  width: 16px
  height: 16px
  background: blue-500
  border-radius: 9999px
  hover: blue-400
}
```

### Usage Example

```typescript
const [volume, setVolume] = useState(1)

<VolumeSlider
  volume={volume}
  onVolumeChange={(newVolume) => {
    setVolume(newVolume)
    audioRef.current.volume = newVolume
  }}
/>
```

### Behavior

- Left side: Lower volume
- Right side: Higher volume
- Values: 0.00 (silent) to 1.00 (full volume)
- Display: "0%" to "100%"

---

## TrackInfo

**File**: `src/components/ui/track-info.tsx`

Displays track metadata and seekable progress bar.

### Props

```typescript
interface TrackInfoProps {
  trackName: string               // Display name of current track
  currentTime: number             // Current position (seconds)
  duration: number                // Total duration (seconds)
  onProgressChange: (time: number) => void  // Called on seek
}
```

### Sections

#### Track Header
```
[🎵 Icon] Track Name
          Now Playing | Select an audio file
```

#### Progress Bar
```
[═══════●───────────] Hover indicator
 0:00             2:45

• Drag to seek
• Click to jump to position
```

### Time Format

Uses helper function `formatTime()`:
```typescript
formatTime(seconds: number): string
// 0 → "0:00"
// 65 → "1:05"
// 125.5 → "2:05" (decimal seconds truncated)
```

### Progress Bar Interaction

| Action | Behavior |
|--------|----------|
| Click | Jump to clicked position |
| Drag | Continuously seek |
| Hover | Show indicator circle |

### Styling

```
Background: slate-700
Fill: Blue gradient
Indicator: Blue with shadow
Opacity: 80% normal, 100% hover

Text Display:
- Track name: Large, bold, white
- Status: Small, slate-400
- Times: Small, slate-400
```

### Usage Example

```typescript
<TrackInfo
  trackName="My Song"
  currentTime={45}
  duration={180}
  onProgressChange={(time) => {
    audioRef.current.currentTime = time
  }}
/>
```

### Accessibility

- ✅ Slider role properly set
- ✅ ARIA attributes updated
- ✅ Keyboard accessible
- ✅ Click-to-seek support

---

## ShaderBackground

**File**: `src/components/ui/shader-background.tsx`

Full-screen WebGL-based animated background with custom shaders.

### Props

```typescript
// No props - uses full screen
export const ShaderBackground: React.FC = () => {}
```

### Features

- ✅ Full-screen WebGL canvas
- ✅ Responsive to window resize
- ✅ Custom vertex and fragment shaders
- ✅ Smooth gradient animations
- ✅ GPU-accelerated
- ✅ Proper cleanup on unmount

### Shader Details

#### Vertex Shader
```glsl
attribute vec4 position;
void main() {
  gl_Position = position;
}
```
Creates a full-screen quad.

#### Fragment Shader
```glsl
precision mediump float;
uniform float time;
uniform vec2 resolution;

void main() {
  // Animated waves and gradients
  vec2 uv = gl_FragCoord.xy / resolution;
  float wave = sin(uv.x * 3.14159 * 4.0 + time * 2.0) * 0.5 + 0.5;
  float wave2 = sin(uv.y * 3.14159 * 3.0 - time * 1.5) * 0.5 + 0.5;
  
  // Colors based on position and time
  vec3 color1 = vec3(0.1, 0.2, 0.4);   // Dark blue
  vec3 color2 = vec3(0.2, 0.1, 0.3);   // Purple
  vec3 color3 = vec3(0.15, 0.05, 0.25); // Deep purple
}
```

### Uniforms

| Uniform | Type | Purpose |
|---------|------|---------|
| `time` | `float` | Elapsed seconds (for animation) |
| `resolution` | `vec2` | Canvas dimensions (width, height) |

### CSS Positioning

```css
position: fixed
inset: 0          /* Covers entire viewport */
z-index: -10      /* Behind content */
opacity: 0.95     /* Slightly transparent */
```

### Performance

- Runs on GPU (efficient)
- 60 FPS target
- Minimal CPU overhead
- Proper WebGL resource cleanup

### Browser Requirements

| Browser | WebGL 1.0 | WebGL 2.0 |
|---------|-----------|-----------|
| Chrome | ✅ | ✅ |
| Firefox | ✅ | ✅ |
| Safari | ✅ | ✅ |
| Edge | ✅ | ✅ |

### Usage Example

```typescript
<div className="relative">
  <ShaderBackground />
  {/* Content on top */}
  <div className="relative z-10">
    <MusicPlayer />
  </div>
</div>
```

---

## Prop Flow Diagram

```
App
└── Demo
    ├── ShaderBackground (no props)
    └── MusicPlayer
        ├─→ Waveform (isPlaying, audioRef)
        ├─→ TrackInfo (trackName, currentTime, duration, onProgressChange)
        ├─→ PlayerControls (isPlaying, onPlayPause, onRestart, disabled)
        └─→ VolumeSlider (volume, onVolumeChange)
```

---

## Event Flow

```
User Interaction       Component          Handler              Result
─────────────────────────────────────────────────────────────────────
File Selected       File Input    → handleFileSelect()  → audioRef.src
Click Play          Controls      → handlePlayPause()   → audio.play()
Seek Progress       TrackInfo     → handleProgressChange() → audio.currentTime
Change Volume       VolumeSlider  → onVolumeChange()     → audio.volume
Audio Time Update   Audio Element → updateProgress()    → setCurrentTime()
```

---

## Common Props Patterns

### Boolean Props
```typescript
isPlaying: boolean      // Current state
disabled?: boolean      // Optional, defaults to false
```

### Callback Props
```typescript
onPlayPause: () => void                    // No parameters
onProgressChange: (time: number) => void   // With parameter
onVolumeChange: (volume: number) => void   // With parameter
```

### Ref Props
```typescript
audioRef?: React.RefObject<HTMLAudioElement>
```

### Optional Props
```typescript
className?: string      // Additional Tailwind classes
barCount?: number       // With default value
height?: number         // With default value
```

---

## Type Definitions

All components use proper TypeScript types:

```typescript
// Component Props
interface PlayerControlsProps {
  isPlaying: boolean
  onPlayPause: () => void
  onRestart: () => void
  disabled?: boolean
}

// React.FC<Props>
export const PlayerControls: React.FC<PlayerControlsProps> = (props) => {}

// Refs
const audioRef = useRef<HTMLAudioElement>(null)
const canvasRef = useRef<HTMLCanvasElement>(null)

// DOM References
const gl = canvas.getContext('webgl')  // Returns WebGLRenderingContext | null
const analyser = context.createAnalyser()  // Returns AnalyserNode
```

---

## Import Statements

```typescript
// All components available from /components/ui
import { MusicPlayer } from '@/components/ui/music-player'
import { Waveform } from '@/components/ui/waveform'
import { PlayerControls } from '@/components/ui/player-controls'
import { VolumeSlider } from '@/components/ui/volume-slider'
import { TrackInfo } from '@/components/ui/track-info'
import { ShaderBackground } from '@/components/ui/shader-background'

// Icons from lucide-react
import { Play, Pause, RotateCcw, Volume2, VolumeX, Music } from 'lucide-react'
```

---

This API reference provides complete documentation for integrating and extending the Music Player components.
