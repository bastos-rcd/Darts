export interface CheckoutDart {
  label: string;
  score: number;
  cost: number;
}

const MAX_ROUTES = 3;

const DARTS: CheckoutDart[] = (() => {
  const list: CheckoutDart[] = [
    { label: '25', score: 25, cost: 2 },
    { label: 'D25', score: 50, cost: 3 },
  ];

  for (let n = 1; n <= 20; n++) {
    list.push({ label: `${n}`, score: n, cost: 1 });
    list.push({ label: `D${n}`, score: n * 2, cost: 2 });
    list.push({ label: `T${n}`, score: n * 3, cost: 3 });
  }

  return list.sort((a, b) => b.score - a.score || a.cost - b.cost);
})();

const MAX_SCORE = 60;

const routeCost = (route: CheckoutDart[]) =>
  route.reduce((total, dart) => total + dart.cost, 0);

const distinctTargets = (route: CheckoutDart[]) =>
  new Set(route.map((dart) => dart.label)).size;

export function suggestCheckouts(
  remaining: number,
  dartsLeft: number,
): CheckoutDart[][] {
  if (remaining <= 0 || remaining > MAX_SCORE * dartsLeft) return [];

  const routes: CheckoutDart[][] = [];

  const walk = (start: number, rest: number, route: CheckoutDart[]) => {
    if (rest === 0) {
      routes.push(route);
      return;
    }
    const remainingDarts = dartsLeft - route.length;
    if (remainingDarts === 0) return;

    for (let i = start; i < DARTS.length; i++) {
      const dart = DARTS[i];
      if (!dart || dart.score > rest) continue;
      if (dart.score * remainingDarts < rest) break;

      walk(i, rest - dart.score, [...route, dart]);
    }
  };

  walk(0, remaining, []);

  return routes
    .sort(
      (a, b) =>
        a.length - b.length ||
        distinctTargets(a) - distinctTargets(b) ||
        routeCost(a) - routeCost(b) ||
        (b[0]?.score ?? 0) - (a[0]?.score ?? 0),
    )
    .slice(0, MAX_ROUTES);
}
