export type Multiplier = 1 | 2 | 3;

export interface Dart {
  value: number;
  multiplier: Multiplier;
}

export const dartScore = ({ value, multiplier }: Dart) => value * multiplier;
