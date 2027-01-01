import { Image, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { ENERGY_BODY_VIEWBOX } from '../../content/energyBodyPoses';
import { useThemeStore } from '../../store/themeStore';

// The light around the figure (scripts/bake-measure-aura.mjs): no outline,
// so it never becomes a second body. It sits behind a figure drawn `width`
// wide, and its picture reaches MARGIN past the figure's box on every side.
//
// Through Measure it grows with what's been answered (`grow`, 0 to 1). With
// the last answer it takes the reading's colour (`tint`, `tinted` 0 to 1),
// never before: a colour shown earlier would give the state away.
const MARGIN = 70;
const LIGHT = {
  dark: require('../../../assets/aura/measure-dark.png'),
  light: require('../../../assets/aura/measure-light.png'),
};

export function FigureLight({
  width,
  grow,
  tint,
  tinted,
}: {
  width: number;
  grow?: SharedValue<number>;
  tint?: string;
  tinted?: SharedValue<number>;
}) {
  const theme = useThemeStore((s) => s.theme);
  const source = LIGHT[theme === 'light' ? 'light' : 'dark'];
  const unit = width / ENERGY_BODY_VIEWBOX.width;
  const size = {
    width: (ENERGY_BODY_VIEWBOX.width + MARGIN * 2) * unit,
    height: (ENERGY_BODY_VIEWBOX.height + MARGIN * 2) * unit,
  };
  const wrap = useAnimatedStyle(() => ({ transform: [{ scale: 1 + (grow ? grow.value : 0) * 0.3 }] }));
  // A second layer of the same light, so it gets brighter as well as wider.
  const more = useAnimatedStyle(() => ({ opacity: (grow ? grow.value : 0) * (1 - (tinted ? tinted.value : 0)) }));
  const base = useAnimatedStyle(() => ({ opacity: 1 - (tinted ? tinted.value : 0) }));
  const colour = useAnimatedStyle(() => ({ opacity: tinted ? tinted.value : 0 }));

  return (
    <Animated.View style={[{ position: 'absolute', left: -MARGIN * unit, top: -MARGIN * unit }, size, wrap]} pointerEvents="none">
      <Animated.View style={[StyleSheet.absoluteFill, base]}>
        <Image source={source} style={size} />
      </Animated.View>
      {grow && (
        <Animated.View style={[StyleSheet.absoluteFill, more]}>
          <Image source={source} style={size} />
        </Animated.View>
      )}
      {tint && (
        <Animated.View style={[StyleSheet.absoluteFill, colour]}>
          {/* The dark theme's picture in both: the light one is nearly solid,
              and in a colour it turned back into a body. */}
          <Image source={LIGHT.dark} style={[size, { tintColor: tint }]} />
        </Animated.View>
      )}
    </Animated.View>
  );
}
