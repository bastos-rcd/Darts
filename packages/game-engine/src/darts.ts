export type Multiplier = 1 | 2 | 3;

export interface Throw {
  value: number;
  multiplier: Multiplier;
  penalty?: boolean;
}

export const isValidThrow = (value: number, multiplier: Multiplier) =>
  value * multiplier <= 60;

export const throwScore = ({ value, multiplier, penalty }: Throw) =>
  penalty ? Math.ceil(value * multiplier * 0.8) : value * multiplier;

export const throwLabel = (dart: Throw) =>
  dart.value > 0 && dart.multiplier > 1
    ? `${dart.multiplier === 2 ? 'D' : 'T'}${dart.value}`
    : `${throwScore(dart)}`;
