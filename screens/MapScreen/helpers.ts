const randomFloat = (min: number, max: number) => {
  const high = Math.max(min, max);
  const low = Math.min(min, max);
  const num = (Math.random() * (high - low)) + low;
  return num;
}

export const randomPoint = (x1: number, y1: number, x2: number, y2: number) => {
  const x = randomFloat(Math.min(x1, x2), Math.max(x1, x2));
  const y = randomFloat(Math.min(y1, y2), Math.max(y1, y2));
  return {x,y}
}