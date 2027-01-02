import { memo } from 'react';
import Svg, { Circle, G, Path } from 'react-native-svg';
import { ENERGY_BODY_FLOOR_Y, getEnergyPose, getPosePlacement } from '../../content/energyBodyPoses';
import { Seat } from '../shared/EnergyBody';

// One day as its body (2027-01-01, the founder's favourite part of Your
// Arc): the same figure as Today's, small and still. Its lines are gathered
// into a few paths, since a year of them can be on one page, and every
// other ray is left out so the light stays readable at this size.

const TOP = 40;
// Down to just under the floor, so the feet are always in the picture.
const BOX = { width: 240, height: ENERGY_BODY_FLOOR_Y + 12 - TOP };
export const dayBodyHeight = (width: number) => (width * BOX.height) / BOX.width;

const dot = (x: number, y: number, r: number) => `M${x - r},${y}a${r},${r} 0 1,0 ${2 * r},0a${r},${r} 0 1,0 ${-2 * r},0`;

const shapes = new Map<string, { bones: string; rays: string; stars: string; lines: string }>();
function shapeOf(slug: string | null, px: number) {
  const key = `${slug}-${px}`;
  let shape = shapes.get(key);
  if (!shape) {
    const pose = getEnergyPose(slug);
    shape = {
      bones: pose.strokes.map((s) => s.d).join(' '),
      rays: pose.rays.filter((_, i) => i % 2 === 0).map((r) => r.d).join(' '),
      stars: [...pose.joints.map((j) => dot(j.x, j.y, 1.3 * px)), ...(pose.dots ?? []).map((d) => dot(d.x, d.y, d.r * 1.3))].join(' '),
      lines: (pose.lines ?? []).map((l) => l.d).join(' '),
    };
    shapes.set(key, shape);
  }
  return shape;
}

export const DayBody = memo(function DayBody({
  slug,
  width,
  rgb,
  place,
  placeColor,
}: {
  slug: string | null;
  width: number;
  rgb: string;
  // The philosopher whose seat it is, and the colour of their place.
  place: string | null;
  placeColor: string;
}) {
  const pose = getEnergyPose(slug);
  const { dx, dy } = getPosePlacement(slug);
  const px = BOX.width / width;
  const shape = shapeOf(slug, px);
  const color = `rgb(${rgb})`;
  return (
    <Svg width={width} height={dayBodyHeight(width)} viewBox={`0 ${TOP} ${BOX.width} ${BOX.height}`}>
      <G transform={`translate(${dx}, ${dy})`}>
        {pose.seat && <Seat place={place} backX={pose.seat.backX} frontX={pose.seat.frontX} color={placeColor} width={px} />}
        <G fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
          <Path d={shape.bones} strokeOpacity={0.85} strokeWidth={1.1 * px} />
          <Circle cx={pose.head.x} cy={pose.head.y} r={pose.head.r} strokeWidth={1.1 * px} />
          <G transform={`translate(${pose.burst.x}, ${pose.burst.y})`}>
            <Path d={shape.rays} strokeOpacity={0.45} strokeWidth={0.6 * px} />
          </G>
          {shape.lines ? <Path d={shape.lines} strokeOpacity={0.5} strokeWidth={0.8 * px} /> : null}
        </G>
        <Path d={shape.stars} fill={color} />
        <Circle cx={pose.burst.x} cy={pose.burst.y} r={9} fill="#fffaf0" />
      </G>
    </Svg>
  );
});
