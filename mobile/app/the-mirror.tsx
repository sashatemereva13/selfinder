import { FeelingJourneyFlow } from '../src/components/journeys/FeelingJourneyFlow';
import { THE_MIRROR_FEELING } from '../src/content/journeys/feeling/theMirror';

// "Why does this person affect me so strongly?" in the feeling-first shape (2027-01-01). The written
// path it replaces (src/content/journeys/theMirror.ts) stays in the code,
// unlinked.
export default function TheMirrorScreen() {
  return <FeelingJourneyFlow journey={THE_MIRROR_FEELING} journeyKey="the-mirror" />;
}
