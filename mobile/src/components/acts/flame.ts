import { useEffect } from 'react';
import { Easing, useSharedValue, withRepeat, withTiming, type SharedValue } from 'react-native-reanimated';

// 0 → 1 over and over; sines at whole multiples of it loop without a seam.
export function useClock(ms: number): SharedValue<number> {
  const clock = useSharedValue(0);
  useEffect(() => {
    clock.value = withRepeat(withTiming(1, { duration: ms, easing: Easing.linear }), -1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return clock;
}

// One tongue of flame, standing on (x, y): w is half its width, h its
// height, lean how far its tip leans.
export function flamePath(x: number, y: number, w: number, h: number, lean: number): string {
  'worklet';
  if (h < 0.5) return `M${x} ${y}Z`;
  const n = (v: number) => Math.round(v * 10) / 10;
  return (
    `M${n(x - w)} ${n(y)}` +
    `C${n(x - w * 1.15)} ${n(y - h * 0.42)} ${n(x - w * 0.15 + lean * 0.4)} ${n(y - h * 0.55)} ${n(x + lean)} ${n(y - h)}` +
    `C${n(x + w * 0.3 + lean * 0.5)} ${n(y - h * 0.62)} ${n(x + w * 1.15)} ${n(y - h * 0.42)} ${n(x + w)} ${n(y)}` +
    `Q${n(x)} ${n(y + w * 0.55)} ${n(x - w)} ${n(y)}Z`
  );
}
