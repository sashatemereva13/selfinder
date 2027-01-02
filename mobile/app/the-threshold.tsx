import { FeelingJourneyFlow } from '../src/components/journeys/FeelingJourneyFlow';
import { THE_THRESHOLD_FEELING } from '../src/content/journeys/feeling/theThreshold';

// "What is stopping me from moving forward?" in the feeling-first shape (2027-01-01). The written
// path it replaces (src/content/journeys/theThreshold.ts) stays in the code,
// unlinked.
export default function TheThresholdScreen() {
  return <FeelingJourneyFlow journey={THE_THRESHOLD_FEELING} journeyKey="the-threshold" />;
}
