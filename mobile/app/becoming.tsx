import { FeelingJourneyFlow } from '../src/components/journeys/FeelingJourneyFlow';
import { BECOMING_FEELING } from '../src/content/journeys/feeling/becoming';

// "Who am I becoming?" in the feeling-first shape (2027-01-01). The written
// path it replaces (src/content/journeys/becoming.ts) stays in the code,
// unlinked.
export default function BecomingScreen() {
  return <FeelingJourneyFlow journey={BECOMING_FEELING} journeyKey="becoming" />;
}
