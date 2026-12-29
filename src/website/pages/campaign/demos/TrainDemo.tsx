import { useCallback, useEffect, useRef, useState } from "react";
import { DemoPanel, demoButton, Lesson } from "./DemoPanel";
import { Network, startingSamples, type Sample } from "./network";

const W = 480;
const H = 320;
const CELL = 8;
const FRAMES = 110;
const STEPS_PER_FRAME = 6;

const COLOURS = { 1: "#C8FF45", 0: "#00E5FF" } as const;
const NAMES = { 1: "lime", 0: "cyan" } as const;

const toModel = (px: number, py: number) => ({ x: (px / W) * 2 - 1, y: (py / H) * 2 - 1 });

const TrainDemo = () => {
  const canvas = useRef<HTMLCanvasElement>(null);
  const network = useRef(new Network());
  const samples = useRef<Sample[]>(startingSamples());
  const frame = useRef(0);
  const [brush, setBrush] = useState<0 | 1>(1);
  const [training, setTraining] = useState(false);
  const [trained, setTrained] = useState(false);
  const [result, setResult] = useState("Not trained yet. The computer has no idea which dot is which.");

  const draw = useCallback((showGuess: boolean) => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#11223D";
    ctx.fillRect(0, 0, W, H);
    if (showGuess) {
      for (let px = 0; px < W; px += CELL) {
        for (let py = 0; py < H; py += CELL) {
          const { x, y } = toModel(px + CELL / 2, py + CELL / 2);
          const p = network.current.predict(x, y);
          ctx.globalAlpha = 0.08 + Math.abs(p - 0.5) * 0.7;
          ctx.fillStyle = COLOURS[p > 0.5 ? 1 : 0];
          ctx.fillRect(px, py, CELL, CELL);
        }
      }
      ctx.globalAlpha = 1;
    }
    for (const { x, y, label } of samples.current) {
      ctx.beginPath();
      ctx.arc(((x + 1) / 2) * W, ((y + 1) / 2) * H, 7, 0, Math.PI * 2);
      ctx.fillStyle = COLOURS[label];
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "#080B18";
      ctx.stroke();
    }
  }, []);

  useEffect(() => {
    draw(false);
    return () => cancelAnimationFrame(frame.current);
  }, [draw]);

  const finish = () => {
    const total = samples.current.length;
    const right = network.current.correct(samples.current);
    draw(true);
    setTraining(false);
    setTrained(true);
    setResult(
      right === total
        ? `All ${total} dots sorted correctly. You just trained a neural network.`
        : `${right} of ${total} dots sorted correctly. Train again to improve it.`,
    );
  };

  const train = () => {
    setTraining(true);
    setResult("Training has started.");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (let i = 0; i < FRAMES * STEPS_PER_FRAME; i++) network.current.train(samples.current);
      finish();
      return;
    }
    let count = 0;
    const tick = () => {
      for (let i = 0; i < STEPS_PER_FRAME; i++) network.current.train(samples.current);
      draw(true);
      if (count % 10 === 0) setResult(`Practice round ${count * STEPS_PER_FRAME + STEPS_PER_FRAME}: ${network.current.correct(samples.current)} of ${samples.current.length} dots right.`);
      if (++count < FRAMES) frame.current = requestAnimationFrame(tick);
      else finish();
    };
    frame.current = requestAnimationFrame(tick);
  };

  const reset = () => {
    cancelAnimationFrame(frame.current);
    network.current = new Network();
    samples.current = startingSamples();
    setTraining(false);
    setTrained(false);
    setResult("Not trained yet. The computer has no idea which dot is which.");
    draw(false);
  };

  const addDot = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - box.left) / box.width) * W;
    const py = ((event.clientY - box.top) / box.height) * H;
    samples.current.push({ ...toModel(px, py), label: brush });
    draw(trained || training);
    if (!training) setResult(`Added a ${NAMES[brush]} dot. Train to see how the computer handles it.`);
  };

  return (
    <DemoPanel>
      <canvas
        ref={canvas}
        width={W}
        height={H}
        onPointerDown={addDot}
        role="img"
        aria-label="Lime dots in the centre, surrounded by cyan dots"
        className="block w-full cursor-crosshair touch-manipulation rounded-lg"
      />
      <p aria-live={training ? "off" : "polite"} className="mt-4 min-h-12 font-medium leading-snug">{result}</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={train} disabled={training} className={`${demoButton} bg-[#C8FF45] text-[#080B18] hover:bg-[#dbff85] disabled:opacity-60`}>
          {training ? "Training" : trained ? "Train again" : "Train it"}
        </button>
        {([1, 0] as const).map((label) => (
          <button key={label} type="button" aria-pressed={brush === label} onClick={() => setBrush(label)}
            className={`${demoButton} flex items-center gap-2 ${brush === label ? "bg-white/20" : "hover:bg-white/10"}`}>
            <span aria-hidden="true" className="h-3 w-3 rounded-full" style={{ backgroundColor: COLOURS[label] }} />
            Add {NAMES[label]}
          </button>
        ))}
        <button type="button" onClick={reset} className={`${demoButton} text-[#BCC9DD] hover:bg-white/10`}>Start over</button>
      </div>
      {training ? (
        <Lesson title="It learns from its mistakes">Each round it guesses a colour for every dot, checks the answers, then adjusts itself a little to be less wrong next time.</Lesson>
      ) : trained ? (
        <Lesson title="What changed?">The background shows what it would now guess for a new dot in that spot. Add a cyan dot in the lime area and train again: the border bends, because the examples you give it decide what it learns.</Lesson>
      ) : (
        <Lesson title="Before training">Nobody has told it the rule. All it gets is examples: dots that already have the right colour.</Lesson>
      )}
    </DemoPanel>
  );
};

export default TrainDemo;
