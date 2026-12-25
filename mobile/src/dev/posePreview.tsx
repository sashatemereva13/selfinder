// TEMP VISUAL-REVIEW SCAFFOLD — DO NOT SHIP (2026-11-30).
// A development-only switch on Today for reviewing the grounded poses,
// their seats and the places: flips the figure through all 17 states and
// the place through all five philosophers, without needing 17 real
// readings. Renders nothing outside __DEV__. Remove this file and its
// three call sites (Today, EnergyBody, HomeScene) once the review is done.
import { Pressable, Text, View } from 'react-native';
import { create } from 'zustand';
import { usePhilosopherStore } from '../store/philosopherStore';
import { VIBRATION_LEVELS } from '../content/measureConfig';

const PLACES = ['stoics', 'socrates', 'aristotle', 'camus', 'kierkegaard'];

interface PosePreview {
  slugIndex: number | null;
  placeIndex: number | null;
  nextSlug: () => void;
  nextPlace: () => void;
}

export const usePosePreview = create<PosePreview>((set, get) => ({
  slugIndex: null,
  placeIndex: null,
  nextSlug: () => set({ slugIndex: ((get().slugIndex ?? -1) + 1) % VIBRATION_LEVELS.length }),
  nextPlace: () => set({ placeIndex: ((get().placeIndex ?? -1) + 1) % PLACES.length }),
}));

export function usePreviewSlug(): string | null {
  const i = usePosePreview((s) => s.slugIndex);
  return __DEV__ && i !== null ? VIBRATION_LEVELS[i].slug : null;
}

// The place to draw: the previewed one in development, else the chosen
// philosopher's.
export function usePlaceId(): string | undefined {
  const real = usePhilosopherStore((s) => s.philosopher?.id);
  const i = usePosePreview((s) => s.placeIndex);
  return __DEV__ && i !== null ? PLACES[i] : real;
}

export function PosePreviewSwitch({ top }: { top: number }) {
  const slug = usePreviewSlug();
  const place = usePlaceId();
  const { nextSlug, nextPlace } = usePosePreview();
  if (!__DEV__) return null;
  const chip = { backgroundColor: 'rgba(255,0,140,0.85)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 14 };
  const label = { color: '#fff', fontSize: 12, fontWeight: '600' as const };
  return (
    <View style={{ position: 'absolute', right: 10, top, zIndex: 50, gap: 6, alignItems: 'flex-end' }}>
      <Pressable onPress={nextSlug} style={chip}>
        <Text style={label}>pose: {slug ?? 'reading'} ▸</Text>
      </Pressable>
      <Pressable onPress={nextPlace} style={chip}>
        <Text style={label}>place: {place ?? 'none'} ▸</Text>
      </Pressable>
    </View>
  );
}
