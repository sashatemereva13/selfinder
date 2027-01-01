import { Stack } from 'expo-router';
import { useThemeColors } from '../../../src/theme/useThemeColors';
import { SCREEN_TRANSITION } from '../../../src/theme/transitions';

// Your Arc's own stack: the days (2027-01-01). One day and one state open
// over the tabs (your-arc-day, your-arc-state), so Back returns to wherever
// they were opened from. The cone is parked: its screen stays, with no way in.
export default function YourArcLayout() {
  const colors = useThemeColors();
  return (
    <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg.base }, ...SCREEN_TRANSITION }}>
      <Stack.Screen name="index" />
      <Stack.Screen name="cone" options={{ gestureEnabled: true, fullScreenGestureEnabled: true }} />
    </Stack>
  );
}
