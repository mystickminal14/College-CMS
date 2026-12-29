export interface Sample { x: number; y: number; label: 0 | 1 }

const HIDDEN = 8;
const SIZE = HIDDEN * 4 + 1; // per hidden unit: two input weights, a bias and an output weight; plus the output bias
const RATE = 0.04;

/** A small neural network (2 inputs, 8 hidden units, 1 output) trained with Adam. */
export class Network {
  private w = Float64Array.from({ length: SIZE }, () => (Math.random() - 0.5) * 1.6);
  private m = new Float64Array(SIZE);
  private v = new Float64Array(SIZE);
  private t = 0;
  private h = new Float64Array(HIDDEN);

  /** Chance (0 to 1) that the point belongs to label 1. */
  predict(x: number, y: number) {
    let sum = this.w[SIZE - 1];
    for (let i = 0; i < HIDDEN; i++) {
      const k = i * 4;
      this.h[i] = Math.tanh(this.w[k] * x + this.w[k + 1] * y + this.w[k + 2]);
      sum += this.w[k + 3] * this.h[i];
    }
    return 1 / (1 + Math.exp(-sum));
  }

  train(samples: Sample[]) {
    const g = new Float64Array(SIZE);
    for (const { x, y, label } of samples) {
      const error = (this.predict(x, y) - label) / samples.length;
      g[SIZE - 1] += error;
      for (let i = 0; i < HIDDEN; i++) {
        const k = i * 4;
        const back = error * this.w[k + 3] * (1 - this.h[i] ** 2);
        g[k] += back * x;
        g[k + 1] += back * y;
        g[k + 2] += back;
        g[k + 3] += error * this.h[i];
      }
    }
    this.t++;
    for (let i = 0; i < SIZE; i++) {
      this.m[i] = 0.9 * this.m[i] + 0.1 * g[i];
      this.v[i] = 0.999 * this.v[i] + 0.001 * g[i] ** 2;
      const m = this.m[i] / (1 - 0.9 ** this.t);
      const v = this.v[i] / (1 - 0.999 ** this.t);
      this.w[i] -= (RATE * m) / (Math.sqrt(v) + 1e-8);
    }
  }

  correct(samples: Sample[]) {
    return samples.filter(({ x, y, label }) => this.predict(x, y) > 0.5 === (label === 1)).length;
  }
}

/** A cluster of lime dots with blue dots around it: no straight line can split them. */
export const startingSamples = (): Sample[] =>
  Array.from({ length: 36 }, (_, i) => {
    const inner = i % 2 === 0;
    const angle = (i / 36) * Math.PI * 2 + Math.random() * 0.3;
    const radius = inner ? Math.random() * 0.34 : 0.68 + Math.random() * 0.22;
    return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius, label: inner ? 1 : 0 };
  });
