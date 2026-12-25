import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, TextInput, Pressable, ScrollView, KeyboardAvoidingView, Platform, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useThemeColors } from '../src/theme/useThemeColors';
import { useThemeStore } from '../src/store/themeStore';
import type { Colors } from '../src/theme/colors';
import { fonts, fontSizes, lineHeights } from '../src/theme/typography';
import { spacing, radius } from '../src/theme/spacing';
import { AmbientGlow } from '../src/components/shared/AmbientGlow';
import { BackLink } from '../src/components/shared/BackLink';
import { CrisisLine } from '../src/components/shared/CrisisLine';
import { useDecisionStore } from '../src/store/decisionStore';
import { usePhilosopherStore } from '../src/store/philosopherStore';
import { sendDecisionNote } from '../src/api/decisionNote';
import { mentionsCrisisOnDevice } from '../src/utils/safety';
import { track } from '../src/utils/analytics';

// "Deciding something?" — self-authority, practised on something real. Four
// questions, the person's own answers side by side, and nothing from us about
// which way to go. See decisionStore for what's kept and where.
//
// ?id= opens one decision again, two weeks later.

const QUESTIONS = ['choosing', 'sense', 'alone', 'want'] as const;
type Question = (typeof QUESTIONS)[number];
const NOTE_MAX = 500;

export default function DecidingScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  // Keyed, so opening another decision from a notification starts clean.
  return id ? <LookBack key={id} id={id} /> : <Walk />;
}

function useScreen() {
  const colors = useThemeColors();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const router = useRouter();
  const leave = () => (router.canGoBack() ? router.back() : router.replace('/'));
  return { colors, styles, router, leave };
}

function Frame({ onBack, children }: { onBack: () => void; children: React.ReactNode }) {
  const { styles } = useScreen();
  const insets = useSafeAreaInsets();
  const theme = useThemeStore((s) => s.theme);
  return (
    <KeyboardAvoidingView style={styles.root} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      {theme === 'dark' && <AmbientGlow />}
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + spacing[4], paddingBottom: insets.bottom + spacing[8] }]}
        keyboardShouldPersistTaps="handled"
      >
        <BackLink onPress={onBack} />
        {children}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Answer({ value, onChange, label, maxLength }: { value: string; onChange: (v: string) => void; label: string; maxLength?: number }) {
  const { colors, styles } = useScreen();
  const { t } = useTranslation();
  return (
    <TextInput
      style={styles.input}
      value={value}
      onChangeText={onChange}
      placeholder={t('deciding.placeholder')}
      placeholderTextColor={colors.text.muted}
      accessibilityLabel={label}
      maxLength={maxLength}
      multiline
    />
  );
}

function Said({ label, words }: { label: string; words: string }) {
  const { styles } = useScreen();
  return (
    <View style={styles.said}>
      <Text style={styles.quiet}>{label}</Text>
      <Text style={styles.words}>{words}</Text>
    </View>
  );
}

function Walk() {
  const { t } = useTranslation();
  const { styles, router, leave } = useScreen();
  const philosopher = usePhilosopherStore((s) => s.philosopher);
  const { save, askBack, remove } = useDecisionStore();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<Question, string>>({ choosing: '', sense: '', alone: '', want: '' });
  const [doneId, setDoneId] = useState<string | null>(null);
  const [kept, setKept] = useState(true);
  const [back, setBack] = useState<'offer' | 'on' | 'off'>('offer');
  const [note, setNote] = useState('');
  const [noteState, setNoteState] = useState<'open' | 'sending' | 'sent' | 'failed'>('open');
  const crisis = mentionsCrisisOnDevice(...Object.values(answers), note);

  useEffect(() => {
    track('deciding_opened');
  }, []);

  const question = QUESTIONS[step];
  const answer = answers[question];

  const next = () => {
    if (!answer.trim()) return;
    if (step === 0) track('deciding_started');
    if (step < QUESTIONS.length - 1) {
      setStep(step + 1);
      return;
    }
    const newId = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    const trimmed = Object.fromEntries(QUESTIONS.map((q) => [q, answers[q].trim()])) as Record<Question, string>;
    setKept(save({ id: newId, createdAt: new Date().toISOString(), askedBack: false, ...trimmed }));
    setDoneId(newId);
    track('deciding_finished');
  };

  const handleAskBack = async () => {
    if (!doneId) return;
    const on = await askBack(doneId, t('deciding.notification'));
    if (on) track('deciding_ask_back');
    setBack(on ? 'on' : 'off');
  };

  const handleSend = async () => {
    if (!note.trim() || noteState === 'sending') return;
    setNoteState('sending');
    try {
      await sendDecisionNote(note.trim());
      track('deciding_note_sent');
      setNoteState('sent');
    } catch {
      setNoteState('failed');
    }
  };

  if (!doneId) {
    return (
      <Frame onBack={step === 0 ? leave : () => setStep(step - 1)}>
        <View style={styles.body}>
          <Text style={styles.question} accessibilityRole="header">{t(`deciding.${question}`)}</Text>
          <Answer
            key={question}
            value={answer}
            onChange={(v) => setAnswers((a) => ({ ...a, [question]: v }))}
            label={t(`deciding.${question}`)}
          />
          {crisis && <CrisisLine kind="crisis" />}
          <Pressable onPress={next} disabled={!answer.trim()} accessibilityRole="button" hitSlop={12}>
            <Text style={[styles.action, !answer.trim() && styles.off]}>{t('deciding.next')}</Text>
          </Pressable>
          <Text style={styles.quiet}>{t('deciding.private')}</Text>
        </View>
      </Frame>
    );
  }

  return (
    <Frame onBack={leave}>
      <View style={styles.body}>
        <Said label={t('deciding.youSensed')} words={answers.sense.trim()} />
        <Said label={t('deciding.youWant')} words={answers.want.trim()} />
        <Text style={styles.question}>{t('deciding.onlyYou')}</Text>
        {crisis && <CrisisLine kind="crisis" />}
        {!kept && <Text style={styles.quiet}>{t('deciding.notKept')}</Text>}

        {kept && back === 'offer' && (
          <Pressable onPress={handleAskBack} accessibilityRole="button" hitSlop={12}>
            <Text style={styles.action}>{t('deciding.askBack')}</Text>
          </Pressable>
        )}
        {back === 'on' && <Text style={styles.quiet}>{t('deciding.askBackOn')}</Text>}
        {back === 'off' && <Text style={styles.quiet}>{t('deciding.askBackOff')}</Text>}

        <View style={styles.section}>
          <Text style={styles.plain}>{t('deciding.noteQuestion')}</Text>
          {noteState === 'sent' ? (
            <Text style={styles.quiet}>{t('deciding.noteSent')}</Text>
          ) : (
            <>
              <Answer value={note} onChange={setNote} label={t('deciding.noteQuestion')} maxLength={NOTE_MAX} />
              <Text style={styles.quiet}>{t('deciding.noteWarning')}</Text>
              {noteState === 'failed' && <Text style={styles.quiet}>{t('deciding.noteFailed')}</Text>}
              <Pressable onPress={handleSend} disabled={!note.trim()} accessibilityRole="button" hitSlop={12}>
                <Text style={[styles.action, !note.trim() && styles.off]}>{t('deciding.noteSend')}</Text>
              </Pressable>
            </>
          )}
        </View>

        <View style={styles.section}>
          <Pressable
            onPress={() => {
              // Without a philosopher yet, the way in is the doorway behind this.
              if (!philosopher) return leave();
              track('deciding_deeper_taken');
              router.replace('/the-choice');
            }}
            accessibilityRole="button"
            hitSlop={12}
          >
            <Text style={styles.action}>{philosopher ? t('deciding.deeper') : t('deciding.done')}</Text>
          </Pressable>
          <Pressable
            onPress={() => {
              remove(doneId);
              leave();
            }}
            accessibilityRole="button"
            hitSlop={12}
          >
            <Text style={styles.quiet}>{t('deciding.delete')}</Text>
          </Pressable>
        </View>
      </View>
    </Frame>
  );
}

function LookBack({ id }: { id: string }) {
  const { t } = useTranslation();
  const { styles, leave } = useScreen();
  const { update, remove } = useDecisionStore();
  const decision = useDecisionStore((s) => s.decisions.find((d) => d.id === id));
  const [did, setDid] = useState(decision?.did ?? '');
  const [knew, setKnew] = useState(decision?.knew ?? '');
  const [saved, setSaved] = useState<boolean | null>(null);
  const crisis = mentionsCrisisOnDevice(did, knew);

  useEffect(() => {
    track('deciding_look_back_opened');
  }, []);

  if (!decision) {
    return (
      <Frame onBack={leave}>
        <View style={styles.body}><Text style={styles.plain}>{t('deciding.gone')}</Text></View>
      </Frame>
    );
  }

  return (
    <Frame onBack={leave}>
      <View style={styles.body}>
        <Said label={t('deciding.youWereChoosing')} words={decision.choosing} />
        <Said label={t('deciding.youSensed')} words={decision.sense} />
        <Said label={t('deciding.youWanted')} words={decision.want} />
        <Text style={styles.question}>{t('deciding.whatDid')}</Text>
        <Answer value={did} onChange={setDid} label={t('deciding.whatDid')} />
        <Text style={styles.question}>{t('deciding.whatKnew')}</Text>
        <Answer value={knew} onChange={setKnew} label={t('deciding.whatKnew')} />
        {crisis && <CrisisLine kind="crisis" />}
        <Pressable
          onPress={() => {
            const ok = update(id, { did: did.trim(), knew: knew.trim() });
            setSaved(ok);
            if (ok) track('deciding_looked_back');
          }}
          disabled={!did.trim() && !knew.trim()}
          accessibilityRole="button"
          hitSlop={12}
        >
          <Text style={[styles.action, !did.trim() && !knew.trim() && styles.off]}>{t('deciding.keep')}</Text>
        </Pressable>
        {saved !== null && <Text style={styles.quiet}>{saved ? t('deciding.kept') : t('deciding.notKept')}</Text>}
        <Text style={styles.quiet}>{t('deciding.private')}</Text>
        <Pressable
          onPress={() => {
            leave();
            remove(id);
          }}
          accessibilityRole="button"
          hitSlop={12}
        >
          <Text style={styles.quiet}>{t('deciding.delete')}</Text>
        </Pressable>
      </View>
    </Frame>
  );
}

function makeStyles(colors: Colors) {
  return StyleSheet.create({
    root: { flex: 1, backgroundColor: colors.bg.base },
    content: { flexGrow: 1, paddingHorizontal: spacing[6] },
    body: { flexGrow: 1, justifyContent: 'center', gap: spacing[6], paddingVertical: spacing[8] },
    section: { gap: spacing[4], marginTop: spacing[6] },
    question: { color: colors.text.primary, fontFamily: fonts.voice, fontSize: fontSizes.lg, lineHeight: fontSizes.lg * lineHeights.normal },
    plain: { color: colors.text.secondary, fontFamily: fonts.medium, fontSize: fontSizes.sm, lineHeight: fontSizes.sm * lineHeights.normal },
    said: { gap: spacing[1] },
    words: { color: colors.text.primary, fontFamily: fonts.voice, fontSize: fontSizes.base, lineHeight: fontSizes.base * lineHeights.normal },
    quiet: { color: colors.text.muted, fontFamily: fonts.light, fontSize: fontSizes.xs, lineHeight: fontSizes.xs * lineHeights.normal },
    action: { color: colors.accent.ivory, fontFamily: fonts.medium, fontSize: fontSizes.base },
    off: { opacity: 0.4 },
    input: {
      minHeight: 96,
      maxHeight: 200,
      borderRadius: radius.md,
      backgroundColor: colors.bg.elevated,
      color: colors.text.primary,
      fontFamily: fonts.light,
      fontSize: fontSizes.sm,
      lineHeight: fontSizes.sm * lineHeights.normal,
      paddingHorizontal: spacing[4],
      paddingVertical: spacing[3],
      textAlignVertical: 'top',
    },
  });
}
