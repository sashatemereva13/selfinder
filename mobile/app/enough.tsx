import { FeelingJourneyFlow } from '../src/components/journeys/FeelingJourneyFlow';
import { ENOUGH_FEELING } from '../src/content/journeys/feeling/enough';

// "What would actually be enough for me?" in the feeling-first shape (2027-01-01). The written
// path it replaces (src/content/journeys/enough.ts) stays in the code,
// unlinked.
export default function EnoughScreen() {
  return <FeelingJourneyFlow journey={ENOUGH_FEELING} journeyKey="enough" />;
}
