"use client"

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

let currentAudio = null;

export function soundUrl(file) {
  return `${basePath}${file}`;
}

export function stopSounds() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
}

export function playSound(file) {
  stopSounds();
  const raw = localStorage.getItem("volume");
  const stored = raw === null ? NaN : Number(raw);
  const audio = new Audio(soundUrl(file));

  audio.volume = Number.isFinite(stored) ? Math.min(Math.max(stored, 0), 1) : 0.5;
  audio.play().catch((error) => console.log("audio error:", error));
  currentAudio = audio;
  return audio;
}
