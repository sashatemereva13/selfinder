import { FeelingJourneyFlow } from '../src/components/journeys/FeelingJourneyFlow';
import { POSSIBLE_SELVES_FEELING } from '../src/content/journeys/feeling/possibleSelves';

// "Which future actually feels like mine?" in the feeling-first shape (2027-01-01). The written
// path it replaces (src/content/journeys/possibleSelves.ts) stays in the code,
// unlinked.
export default function PossibleSelvesScreen() {
  return <FeelingJourneyFlow journey={POSSIBLE_SELVES_FEELING} journeyKey="possible-selves" />;
}
