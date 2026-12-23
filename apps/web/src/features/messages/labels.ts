import type { MessageEvent, MessageType } from '@darts/shared';

export const TYPE_LABELS: Record<MessageType, string> = {
  X01: 'X01',
  KILLER: 'Killer',
};

export const EVENT_LABELS: Record<MessageEvent, string> = {
  low: 'Petit score',
  high: 'Gros score',
  turn: 'Fin de tour',
  bust: 'Bust',
  finish: 'Victoire',
  hit: 'Touche son numéro',
  attack: 'Attaque',
  die: 'Élimination',
};

export const EVENTS_WITH_SCORE: MessageEvent[] = [
  'low',
  'high',
  'turn',
  'finish',
];
