"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const TEMPO = 92;
const STEP = 60 / TEMPO / 2;
const MELODY: (number | null)[] = [
  74, 81, 78, null, 76, 78, 81, 83, 86, null, 83, 81, 78, 76, 74, null,
  71, 74, 78, null, 76, 74, 71, 69, 71, null, 74, 76, 74, null, null, null,
];
const BASS: Record<number, number> = { 0: 50, 8: 47, 16: 43, 24: 45 };
const TEETH = Array.from(new Set(MELODY.filter((note): note is number => note !== null))).sort((a, b) => a - b);
const NAMES = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"];

const noteName = (midi: number) => `${NAMES[midi % 12]}${Math.floor(midi / 12) - 1}`;
const frequency = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

function pluck(context: AudioContext, output: AudioNode, midi: number, when: number, level: number) {
  const partials = [
    { ratio: 1, gain: 1, decay: 1.9 },
    { ratio: 3.01, gain: 0.16, decay: 0.5 },
    { ratio: 5.43, gain: 0.05, decay: 0.25 },
  ];
  for (const partial of partials) {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency(midi) * partial.ratio;
    envelope.gain.setValueAtTime(0.0001, when);
    envelope.gain.exponentialRampToValueAtTime(level * partial.gain, when + 0.004);
    envelope.gain.exponentialRampToValueAtTime(0.0001, when + partial.decay);
    oscillator.connect(envelope).connect(output);
    oscillator.start(when);
    oscillator.stop(when + partial.decay + 0.05);
  }
}

export function MusicBox() {
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState(60);
  const [note, setNote] = useState<number | null>(null);
  const [supported, setSupported] = useState(true);
  const context = useRef<AudioContext | null>(null);
  const master = useRef<GainNode | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const cues = useRef<number[]>([]);
  const step = useRef(0);
  const nextTime = useRef(0);

  const gainFor = (value: number) => (value / 100) ** 2 * 0.5;

  const schedule = useCallback(() => {
    const audio = context.current;
    const out = master.current;
    if (!audio || !out) return;
    while (nextTime.current < audio.currentTime + 0.12) {
      const index = step.current % MELODY.length;
      const midi = MELODY[index];
      const when = nextTime.current;
      if (midi !== null) {
        pluck(audio, out, midi, when, 0.32);
        const delay = Math.max(0, (when - audio.currentTime) * 1000);
        cues.current.push(window.setTimeout(() => setNote(midi), delay));
      }
      if (BASS[index] !== undefined) pluck(audio, out, BASS[index], when, 0.18);
      nextTime.current += STEP;
      step.current += 1;
    }
  }, []);

  const stop = useCallback(() => {
    window.clearInterval(timer.current);
    cues.current.forEach((cue) => window.clearTimeout(cue));
    cues.current = [];
    const audio = context.current;
    if (audio && master.current) {
      master.current.gain.setTargetAtTime(0.0001, audio.currentTime, 0.04);
      window.setTimeout(() => {
        if (context.current === audio && audio.state === "running") audio.suspend().catch(() => undefined);
      }, 200);
    }
    setPlaying(false);
    setNote(null);
  }, []);

  const start = useCallback(async () => {
    const AudioContextClass = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) {
      setSupported(false);
      return;
    }
    if (!context.current) {
      context.current = new AudioContextClass();
      master.current = context.current.createGain();
      master.current.connect(context.current.destination);
    }
    const audio = context.current;
    await audio.resume();
    master.current!.gain.cancelScheduledValues(audio.currentTime);
    master.current!.gain.setValueAtTime(gainFor(volume), audio.currentTime);
    step.current = 0;
    nextTime.current = audio.currentTime + 0.05;
    schedule();
    timer.current = window.setInterval(schedule, 25);
    setPlaying(true);
  }, [schedule, volume]);

  useEffect(() => {
    const audio = context.current;
    if (audio && master.current && playing) {
      master.current.gain.setTargetAtTime(gainFor(volume), audio.currentTime, 0.03);
    }
  }, [volume, playing]);

  useEffect(
    () => () => {
      window.clearInterval(timer.current);
      cues.current.forEach((cue) => window.clearTimeout(cue));
      context.current?.close().catch(() => undefined);
    },
    [],
  );

  return (
    <div data-playing={playing}>
      <h3 className="font-heading text-2xl text-foreground">Music box</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-foreground">
        A short original loop, synthesized in your browser with the Web Audio API. Nothing plays until you press play.
      </p>

      <div className="mt-5 flex items-center gap-5">
        <svg viewBox="0 0 120 96" className="h-24 w-[7.5rem] shrink-0" aria-hidden="true" focusable="false">
          <g className="music-drum">
            <circle cx="40" cy="48" r="30" fill="#1A1C19" stroke="#363931" />
            {Array.from({ length: 14 }, (_, index) => {
              const angle = (index / 14) * Math.PI * 2;
              const radius = 22 - (index % 3) * 6;
              return (
                <circle
                  key={index}
                  cx={40 + Math.cos(angle) * radius}
                  cy={48 + Math.sin(angle) * radius}
                  r="1.6"
                  fill="#B7B4A9"
                />
              );
            })}
          </g>
          {TEETH.map((tooth, index) => (
            <rect
              key={tooth}
              x={78}
              y={14 + index * 9}
              width={36 - index * 3}
              height={5}
              rx={1}
              fill={note === tooth ? "#DCA86F" : "#363931"}
            />
          ))}
        </svg>
        <dl className="font-mono text-[12px] text-secondary">
          <div className="flex gap-2">
            <dt>Note</dt>
            <dd className="min-w-[3ch] text-foreground">{note === null ? "--" : noteName(note)}</dd>
          </div>
          <div className="flex gap-2">
            <dt>Tempo</dt>
            <dd className="text-foreground">{TEMPO} bpm</dd>
          </div>
        </dl>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="button"
          onClick={() => (playing ? stop() : start())}
          disabled={!supported}
          className="inline-flex h-11 items-center rounded-md border border-accent px-5 text-[15px] font-medium text-accent hover:bg-accent hover:text-accent-foreground disabled:opacity-60"
        >
          {playing ? "Stop music box" : "Play music box"}
        </button>
        <label className="flex items-center gap-3 font-mono text-[12px] text-secondary">
          Volume
          <input
            type="range"
            min={0}
            max={100}
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            className="h-11 w-28 accent-[#DCA86F]"
          />
        </label>
      </div>
      {!supported && (
        <p className="mt-2 text-[15px] text-foreground">This browser does not support Web Audio.</p>
      )}
    </div>
  );
}
