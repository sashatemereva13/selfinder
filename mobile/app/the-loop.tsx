import { FeelingJourneyFlow } from '../src/components/journeys/FeelingJourneyFlow';
import { THE_LOOP_FEELING } from '../src/content/journeys/feeling/theLoop';

// "Why does this keep happening to me?" in the feeling-first shape (2027-01-01). The written
// path it replaces (src/content/journeys/theLoop.ts) stays in the code,
// unlinked.
export default function TheLoopScreen() {
  return <FeelingJourneyFlow journey={THE_LOOP_FEELING} journeyKey="the-loop" />;
}
