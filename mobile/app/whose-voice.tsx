import { FeelingJourneyFlow } from '../src/components/journeys/FeelingJourneyFlow';
import { WHOSE_VOICE_FEELING } from '../src/content/journeys/feeling/whoseVoice';

// "Is this really what I believe or want?" in the feeling-first shape (2027-01-01). The written
// path it replaces (src/content/journeys/whoseVoice.ts) stays in the code,
// unlinked.
export default function WhoseVoiceScreen() {
  return <FeelingJourneyFlow journey={WHOSE_VOICE_FEELING} journeyKey="whose-voice" />;
}
