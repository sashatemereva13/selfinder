import { FeelingJourneyFlow } from '../src/components/journeys/FeelingJourneyFlow';
import { THE_ROAD_NOT_TAKEN_FEELING } from '../src/content/journeys/feeling/theRoadNotTaken';

// "Why can’t I stop thinking about what could have been?" in the feeling-first shape (2027-01-01). The written
// path it replaces (src/content/journeys/theRoadNotTaken.ts) stays in the code,
// unlinked.
export default function TheRoadNotTakenScreen() {
  return <FeelingJourneyFlow journey={THE_ROAD_NOT_TAKEN_FEELING} journeyKey="the-road-not-taken" />;
}
