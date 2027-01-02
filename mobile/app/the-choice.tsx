import { FeelingJourneyFlow } from '../src/components/journeys/FeelingJourneyFlow';
import { THE_CHOICE_FEELING } from '../src/content/journeys/feeling/theChoice';

// "What do I actually want?" in the feeling-first shape (2027-01-01). The written
// path it replaces (src/content/journeys/theChoice.ts) stays in the code,
// unlinked.
export default function TheChoiceScreen() {
  return <FeelingJourneyFlow journey={THE_CHOICE_FEELING} journeyKey="the-choice" />;
}
