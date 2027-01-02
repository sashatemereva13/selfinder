import { useEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import Animated, { cancelAnimation, Easing, FadeIn, FadeOut, useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import { CrisisLine } from '../shared/CrisisLine';
import { mentionsCrisisOnDevice } from '../../utils/safety';
import { fonts, fontSizes } from '../../theme/typography';
import { spacing } from '../../theme/spacing';
import { SPILL, say } from '../../content/stateActs';
import { SmallAct } from './ChoiceActs';
import { ActButton, SOFT_EASE, Words, type ActProps } from './parts';

// Guilt, and what keeps replaying (2027-01-01; it used to be Spill, a
// feature of its own): one minute of writing without looking back. Only the
// word being written is ever shown. Around it a tangled line opens, over the
// minute, into one plain ring: that's the clock. The words stay in this
// component, are checked for danger on the phone only, and are gone when it
// ends.

const AnimatedPath = Animated.createAnimatedComponent(Path);
const MINUTE_MS = 60_000;
// Time's up mid-word: wait for its end, but not for long.
const GRACE_MS = 4_000;
const POINTS = 440;
const TAU = Math.PI * 2;

// One line wound round and round itself (c = 0), or a ring (c = 1).
function tangle(size: number, c: number) {
  'worklet';
  const k = 1 - c;
  const r = size * 0.48;
  let d = '';
  for (let i = 0; i <= POINTS; i++) {
    const a = (i / POINTS) * TAU;
    const knot = 0.24 * Math.sin(a * 7 + 1) + 0.18 * Math.sin(a * 11 + 4) + 0.1 * Math.cos(a * 17);
    const reach = r * (1 - 0.52 * k + knot * k);
    const turn = a + k * (1.5 * Math.sin(a * 5) + 0.9 * Math.sin(a * 8 + 2));
    const x = size / 2 + Math.cos(turn) * reach;
    const y = size / 2 + Math.sin(turn) * reach;
    d += `${i ? 'L' : 'M'}${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`;
  }
  return `${d}Z`;
}

export function SpillAct(props: ActProps) {
  const { locale, rgb, textRgb, width, height, onDone } = props;
  const [phase, setPhase] = useState<'ready' | 'write' | 'gone' | 'putRight'>('ready');
  const [text, setText] = useState('');
  const [end, setEnd] = useState({ empty: false, danger: false });
  const latest = useRef('');
  const timeUp = useRef(false);
  const calm = useSharedValue(0);
  // Small enough that it and the button stay above the keyboard.
  const size = Math.min(width, 220, height * 0.42);

  const finish = () => {
    const words = latest.current;
    latest.current = '';
    setText('');
    setEnd({ empty: !words.trim(), danger: mentionsCrisisOnDevice(words) });
    setPhase('gone');
    onDone();
  };
  const finishNow = useRef(finish);
  finishNow.current = finish;

  useEffect(() => {
    // Ended early or not, the line finishes opening.
    if (phase === 'gone') calm.value = withTiming(1, { duration: 2400, easing: SOFT_EASE });
    if (phase !== 'write') return;
    timeUp.current = false;
    calm.value = 0;
    calm.value = withTiming(0.92, { duration: MINUTE_MS, easing: Easing.linear });
    let grace: ReturnType<typeof setTimeout>;
    const minute = setTimeout(() => {
      timeUp.current = true;
      grace = setTimeout(() => finishNow.current(), GRACE_MS);
    }, MINUTE_MS);
    return () => {
      clearTimeout(minute);
      clearTimeout(grace);
      cancelAnimation(calm);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const type = (next: string) => {
    latest.current = next;
    setText(next);
    if (timeUp.current && /\s$/.test(next)) finish();
  };

  const line = useAnimatedProps(() => ({ d: tangle(size, calm.value), strokeOpacity: 0.55 + 0.25 * calm.value }));
  const words = useMemo(() => text.split(/\s+/), [text]);
  const word = words[words.length - 1];

  if (phase === 'putRight') return <SmallAct {...props} />;

  return (
    <View style={{ width, height, alignItems: 'center' }}>
      <View style={{ width: size, height: size }}>
        <Svg width={size} height={size} style={StyleSheet.absoluteFill} pointerEvents="none">
          <AnimatedPath animatedProps={line} fill="none" stroke={`rgb(${rgb})`} strokeWidth={1.2} strokeLinejoin="round" />
        </Svg>
      </View>
      {phase === 'write' && (
        <>
          <View style={[styles.wordAt, { width, height: size }]} pointerEvents="none">
            {word ? (
              <Animated.Text
                key={words.length}
                entering={FadeIn.duration(140)}
                exiting={FadeOut.duration(180)}
                style={[styles.word, { color: `rgb(${textRgb})` }]}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {word}
              </Animated.Text>
            ) : null}
          </View>
          <TextInput
            style={[styles.input, { width, height: size }]}
            value={text}
            onChangeText={type}
            accessibilityLabel={say(SPILL.ask, locale)}
            autoFocus
            multiline
            caretHidden
            selectionColor="transparent"
            autoCorrect={false}
            autoCapitalize="none"
            spellCheck={false}
            contextMenuHidden
          />
          <View style={styles.enough}>
            <ActButton label={say(SPILL.enough, locale)} rgb={textRgb} onPress={finish} disabled={!text.trim()} />
          </View>
        </>
      )}
      {phase === 'ready' && (
        <>
          <Words line={say(SPILL.ask, locale)} hint={say(SPILL.hint, locale)} />
          <View style={styles.begin}>
            <ActButton label={say(SPILL.begin, locale)} rgb={textRgb} onPress={() => setPhase('write')} />
          </View>
        </>
      )}
      {phase === 'gone' && (
        <>
          <Words line={say(end.empty ? SPILL.empty : SPILL.gone, locale)} hint={end.empty ? undefined : say(SPILL.goneHint, locale)} />
          {end.danger && <CrisisLine kind="crisis" style={styles.crisis} />}
          <ActButton quiet label={say(SPILL.putRight, locale)} rgb={textRgb} onPress={() => setPhase('putRight')} />
          <ActButton quiet label={say(SPILL.more, locale)} rgb={textRgb} onPress={() => setPhase('write')} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  wordAt: { position: 'absolute', top: 0, alignItems: 'center', justifyContent: 'center' },
  word: { fontFamily: fonts.medium, fontSize: fontSizes.xxl, textAlign: 'center' },
  input: { position: 'absolute', top: 0, color: 'transparent', opacity: 0.02, fontSize: fontSizes.base },
  enough: { marginTop: spacing[4] },
  begin: { marginTop: spacing[6] },
  crisis: { marginBottom: spacing[3] },
});
