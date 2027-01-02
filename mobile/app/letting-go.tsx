import { FeelingJourneyFlow } from '../src/components/journeys/FeelingJourneyFlow';
import { LETTING_GO_FEELING } from '../src/content/journeys/feeling/lettingGo';

// "What am I actually holding onto?" in the feeling-first shape (2027-01-01). The written
// path it replaces (src/content/journeys/lettingGo.ts) stays in the code,
// unlinked.
export default function LettingGoScreen() {
  return <FeelingJourneyFlow journey={LETTING_GO_FEELING} journeyKey="letting-go" />;
}
