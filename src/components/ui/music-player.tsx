import React, { useState, useRef, useEffect } from 'react'
import { Upload } from 'lucide-react'
import { Waveform } from './waveform'
import { PlayerControls } from './player-controls'
import { VolumeSlider } from './volume-slider'
import { TrackInfo } from './track-info'

/**
 * MusicPlayer Component
 *
 * Main music player component that manages all playback state and UI.
 * This is the container component that orchestrates all sub-components.
 *
 * Features:
 * - File selection from local machine
 * - Play/pause/restart controls
 * - Volume adjustment
 * - Real-time waveform visualization
 * - Time tracking (current/total duration)
 * - Responsive dark theme UI
 *
 * State Management:
 * - audioRef: Reference to HTML audio element
 * - isPlaying: Boolean for play state
 * - currentTime: Current playback position
 * - duration: Total track duration
 * - volume: Volume level (0-1)
 * - trackName: Name of loaded track
 */

export const MusicPlayer: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [trackName, setTrackName] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Handle file selection
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setIsLoading(true)
    const url = URL.createObjectURL(file)

    if (audioRef.current) {
      audioRef.current.src = url
      setTrackName(file.name.replace(/\.[^/.]+$/, '')) // Remove file extension
      setCurrentTime(0)
    }

    setIsLoading(false)
  }

  // Handle play/pause toggle
  const handlePlayPause = async () => {
    if (!audioRef.current) return

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      try {
        await audioRef.current.play()
        setIsPlaying(true)
      } catch (err) {
        console.error('Error playing audio:', err)
        setIsPlaying(false)
      }
    }
  }

  // Handle restart
  const handleRestart = () => {
    if (!audioRef.current) return
    audioRef.current.currentTime = 0
    setCurrentTime(0)
  }

  // Update progress as audio plays
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const updateProgress = () => {
      setCurrentTime(audio.currentTime)
    }

    const updateDuration = () => {
      setDuration(audio.duration)
    }

    const handleEnded = () => {
      setIsPlaying(false)
    }

    audio.addEventListener('timeupdate', updateProgress)
    audio.addEventListener('loadedmetadata', updateDuration)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('play', () => setIsPlaying(true))
    audio.addEventListener('pause', () => setIsPlaying(false))

    return () => {
      audio.removeEventListener('timeupdate', updateProgress)
      audio.removeEventListener('loadedmetadata', updateDuration)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('play', () => setIsPlaying(true))
      audio.removeEventListener('pause', () => setIsPlaying(false))
    }
  }, [])

  // Update volume
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  // Handle seeking
  const handleProgressChange = (time: number) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setCurrentTime(time)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8">
      {/* Main Player Card */}
      <div className="w-full max-w-2xl rounded-2xl border border-slate-700/50 bg-slate-900/90 p-8 backdrop-blur shadow-2xl">
        {/* Waveform Visualization */}
        <div className="mb-8 overflow-hidden rounded-lg bg-slate-800/50 p-4">
          <Waveform
            isPlaying={isPlaying}
            audioRef={audioRef}
            barCount={60}
            height={120}
            className="h-32"
          />
        </div>

        {/* Track Info Section */}
        <div className="mb-8">
          <TrackInfo
            trackName={trackName}
            currentTime={currentTime}
            duration={duration}
            onProgressChange={handleProgressChange}
          />
        </div>

        {/* Player Controls */}
        <div className="mb-8">
          <PlayerControls
            isPlaying={isPlaying}
            onPlayPause={handlePlayPause}
            onRestart={handleRestart}
            disabled={!trackName}
          />
        </div>

        {/* Volume Control */}
        <div className="mb-8 flex justify-center">
          <VolumeSlider volume={volume} onVolumeChange={setVolume} />
        </div>

        {/* File Input Section */}
        <div className="space-y-4 border-t border-slate-700/50 pt-6">
          <label
            htmlFor="file-input"
            className="flex cursor-pointer flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-slate-600 bg-slate-800/30 py-8 px-4 transition-all duration-200 hover:border-blue-400 hover:bg-slate-800/50"
          >
            <Upload size={32} className="text-blue-400" />
            <div className="text-center">
              <p className="font-medium text-white">
                {isLoading ? 'Loading...' : 'Click to upload audio file'}
              </p>
              <p className="text-sm text-slate-400">
                Supports MP3, WAV, OGG, M4A and more
              </p>
            </div>
          </label>

          <input
            id="file-input"
            type="file"
            accept="audio/*"
            onChange={handleFileSelect}
            disabled={isLoading}
            className="hidden"
            aria-label="Select audio file"
          />

          {trackName && (
            <p className="text-center text-sm text-slate-400">
              ✓ File loaded: <span className="text-slate-200">{trackName}</span>
            </p>
          )}
        </div>
      </div>

      {/* Hidden Audio Element */}
      <audio ref={audioRef} crossOrigin="anonymous" />

      {/* Footer Info */}
      <div className="mt-8 max-w-2xl px-4 text-center text-sm text-slate-400">
        <p>
          Powered by React, Tailwind CSS, and Web Audio API • Fully responsive dark theme
        </p>
      </div>
    </div>
  )
}
