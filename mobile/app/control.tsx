import { FeelingJourneyFlow } from '../src/components/journeys/FeelingJourneyFlow';
import { CONTROL_FEELING } from '../src/content/journeys/feeling/control';

// Control — "what am I really trying to control?" — in the feeling-first
// shape (2026-12-28): two cards, the philosopher reading them, a few
// breaths, one word to keep (FeelingJourneyFlow.tsx). The written
// six-stage path it replaces (CONTROL_STAGES with JourneyScreenShell and
// the agency sort, docs/journeys-concept.md) stays in the code, unlinked,
// while this shape is tried on Control first.
export default function ControlScreen() {
  return <FeelingJourneyFlow journey={CONTROL_FEELING} journeyKey="control" />;
}
