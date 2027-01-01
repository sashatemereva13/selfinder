import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { Easing, FadeIn } from 'react-native-reanimated';
import { useThemeColors } from '../../theme/useThemeColors';
import type { Colors } from '../../theme/colors';
import { fonts } from '../../theme/typography';
import { auraBodyToPixel, getAuraFigureMetrics } from '../shared/AuraFigure';
import { EnergyBody } from '../shared/EnergyBody';
import { FigureLight } from './FigureLight';

const SOFT_EASE = Easing.bezier(0.16, 1, 0.3, 1);
// The empty part of the figure's box above its head.
const ABOVE_HEAD = 0.25;
// Room either side of the figure for the names.
const WIDTH = 320;

// Where each sphere sits around the figure, in AuraFigure's 200×380 body
// space — roughly where Today shows them after a reading.
const SPHERES: { key: 'mind' | 'heart' | 'spirit' | 'body'; x: number; y: number; side: 'left' | 'right' }[] = [
  { key: 'mind', x: 38, y: 72, side: 'left' },
  { key: 'heart', x: 178, y: 140, side: 'right' },
  { key: 'spirit', x: 10, y: 196, side: 'left' },
  { key: 'body', x: 182, y: 268, side: 'right' },
];

// Measure's opening: the figure, with the four spheres gathering in around
// it one after another, each beside its own part. Since 2027-01-01 it's the
// same line figure as on Today and through Measure (one figure, always you),
// with a soft light coming from the chest. A presence, not a character: the
// light keeps the wide shape of the app's first aura body, without its edge.
export function MeasureSpheres({ size }: { size: number }) {
  const figure = getAuraFigureMetrics(size);
  const offsetX = (WIDTH - figure.width) / 2;
  const { t } = useTranslation();
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  return (
    <View style={{ width: WIDTH, height: figure.height, marginTop: -size * ABOVE_HEAD }}>
      <View style={{ position: 'absolute', left: offsetX, top: 0 }}>
        {/* The fade is on a view around the picture: an entering fade on the
            picture itself overrides its own opacity on a phone. */}
        <Animated.View entering={FadeIn.duration(1400).easing(SOFT_EASE)} style={StyleSheet.absoluteFill}>
          <FigureLight width={figure.width} />
        </Animated.View>
        <EnergyBody slug={null} width={figure.width} height={figure.height} />
      </View>
      {SPHERES.map((sphere, i) => {
        const p = auraBodyToPixel(size, sphere.x, sphere.y);
        const x = offsetX + p.x;
        return (
          <Animated.View
            key={sphere.key}
            entering={FadeIn.delay(900 + i * 350).duration(800).easing(SOFT_EASE)}
            style={[
              styles.point,
              { top: p.y - 8 },
              sphere.side === 'left'
                ? { right: WIDTH - x - 4, flexDirection: 'row-reverse' }
                : { left: x - 4, flexDirection: 'row' },
            ]}
            pointerEvents="none"
          >
            <View style={[styles.dot, { backgroundColor: colors.text.secondary }]} />
            <Text style={styles.label}>{t(`common.sphere${sphere.key[0].toUpperCase()}${sphere.key.slice(1)}`)}</Text>
          </Animated.View>
        );
      })}
    </View>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    point: { position: 'absolute', alignItems: 'center', gap: 8, height: 16 },
    dot: { width: 8, height: 8, borderRadius: 4 },
    label: { color: colors.text.muted, fontFamily: fonts.light, fontSize: 12 },
  });
}
