export function detectPitch(buf: Float32Array, sampleRate: number, minRms = 0.01): number | null {
  const SIZE = buf.length;
  let rms = 0;
  for (let i = 0; i < SIZE; i++) rms += buf[i]! * buf[i]!;
  rms = Math.sqrt(rms / SIZE);
  if (rms < minRms) return null;

  const minLag = Math.floor(sampleRate / 1000);
  const maxLag = Math.floor(sampleRate / 60);
  const yin = new Float32Array(maxLag);
  for (let tau = minLag; tau < maxLag; tau++) {
    let sum = 0;
    for (let i = 0; i < SIZE - tau; i++) {
      const d = buf[i]! - buf[i + tau]!;
      sum += d * d;
    }
    yin[tau] = sum;
  }
  let running = 0;
  let bestTau = -1;
  let best = 1;
  for (let tau = minLag + 1; tau < maxLag; tau++) {
    running += yin[tau]!;
    const cmnd = (yin[tau]! * tau) / (running || 1);
    if (cmnd < 0.15 && cmnd < best) {
      best = cmnd;
      bestTau = tau;
    }
  }
  if (bestTau < 0) return null;
  const x0 = yin[bestTau - 1] ?? yin[bestTau]!;
  const x1 = yin[bestTau]!;
  const x2 = yin[bestTau + 1] ?? yin[bestTau]!;
  const denom = 2 * x1 - x2 - x0;
  const shift = denom ? ((x2 - x0) / denom) * 0.5 : 0;
  return sampleRate / (bestTau + shift);
}
