import { suggestCheckouts } from '@darts/game-engine';

interface Props {
  remaining: number;
  dartsLeft: number;
}

export function CheckoutHints({ remaining, dartsLeft }: Props) {
  const routes = suggestCheckouts(remaining, dartsLeft);

  return (
    <div className="flex h-9 justify-center gap-2 overflow-hidden">
      {routes.map((route) => {
        const label = route.map((dart) => dart.label).join(' ');

        return (
          <span
            key={label}
            className="flex items-center rounded-lg border-2 border-accent-yellow px-2 text-sm font-bold whitespace-nowrap text-accent-yellow"
          >
            {label}
          </span>
        );
      })}
    </div>
  );
}
