import { FeelingJourneyFlow } from '../src/components/journeys/FeelingJourneyFlow';
import { THE_UNSAID_FEELING } from '../src/content/journeys/feeling/theUnsaid';

// "What do I actually want to say?" in the feeling-first shape (2027-01-01). The written
// path it replaces (src/content/journeys/theUnsaid.ts) stays in the code,
// unlinked.
export default function TheUnsaidScreen() {
  return <FeelingJourneyFlow journey={THE_UNSAID_FEELING} journeyKey="the-unsaid" />;
}
