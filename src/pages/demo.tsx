import React from 'react'
import { ShaderBackground } from '../components/ui/shader-background'
import { MusicPlayer } from '../components/ui/music-player'

/**
 * Demo Page - Music Player Showcase
 *
 * This page demonstrates the full Music Player application with:
 * - Animated shader background (WebGL)
 * - Complete music player UI
 * - Responsive layout
 * - Dark theme
 *
 * Features showcased:
 * 1. File selection from local machine
 * 2. Play/Pause/Restart controls
 * 3. Volume slider
 * 4. Real-time waveform visualization
 * 5. Time tracking and progress bar
 * 6. Responsive design
 * 7. Beautiful shader-based background animation
 */

export const Demo: React.FC = () => {
  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Animated Shader Background */}
      <ShaderBackground />

      {/* Content Layer */}
      <div className="relative z-10">
        <MusicPlayer />
      </div>
    </div>
  )
}
