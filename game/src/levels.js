// The campaign: six hand-painted scenes whose differences grow smaller, sneakier and
// more numerous. Coordinates live in panel space (760 x 560); r is the click tolerance.

export const LEVELS = [
  {
    id: 'market', name: 'Lantern Row', place: 'Mothlight Market', time: 180, hints: 3,
    blurb: 'Warm up among the lanterns, spice jars and one very smug cat.',
    diffs: [
      { id: 'lantern', x: 148, y: 118, r: 48, label: 'A lantern changed colour' },
      { id: 'moon', x: 672, y: 72, r: 46, label: 'The moon filled in' },
      { id: 'flag', x: 392, y: 150, r: 42, label: 'One bunting flag turned' },
      { id: 'moth', x: 452, y: 238, r: 42, label: 'A moth arrived' },
      { id: 'jars', x: 238, y: 372, r: 44, label: 'A spice jar vanished' },
      { id: 'sign', x: 612, y: 292, r: 46, label: 'The stall number changed' },
      { id: 'cat', x: 548, y: 452, r: 50, label: 'The cat dropped its tail' },
    ],
  },
  {
    id: 'harbor', name: 'Harbor Dawn', place: 'Gullwing Harbor', time: 200, hints: 3,
    blurb: 'Fishing boats, a sleepy lighthouse and gulls with opinions.',
    diffs: [
      { id: 'lamp', x: 118, y: 128, r: 46, label: 'The lighthouse went dark' },
      { id: 'sail', x: 372, y: 238, r: 48, label: 'A sail stripe changed' },
      { id: 'gull', x: 560, y: 110, r: 42, label: 'A gull flew off' },
      { id: 'buoy', x: 648, y: 428, r: 44, label: 'The buoy changed colour' },
      { id: 'boatnum', x: 438, y: 392, r: 44, label: 'The boat number changed' },
      { id: 'window', x: 210, y: 330, r: 42, label: 'A cottage window lit up' },
      { id: 'rope', x: 292, y: 462, r: 44, label: 'A rope coil vanished' },
      { id: 'harborflag', x: 690, y: 210, r: 44, label: 'The harbour flag turned' },
    ],
  },
  {
    id: 'greenhouse', name: 'The Glass Garden', place: 'Fernwick Greenhouse', time: 215, hints: 3,
    blurb: 'Glass panes, hungry leaves and a frog who knows everything.',
    diffs: [
      { id: 'clock', x: 380, y: 96, r: 44, label: 'The clock jumped an hour' },
      { id: 'pane', x: 250, y: 190, r: 44, label: 'A glass pane caught the sun' },
      { id: 'butterfly', x: 540, y: 210, r: 42, label: 'A butterfly arrived' },
      { id: 'leaf', x: 640, y: 300, r: 46, label: 'A new leaf unfurled' },
      { id: 'flower', x: 168, y: 360, r: 46, label: 'A flower changed colour' },
      { id: 'pot', x: 268, y: 452, r: 44, label: 'A little pot vanished' },
      { id: 'can', x: 612, y: 448, r: 46, label: 'The watering can turned' },
      { id: 'frog', x: 452, y: 478, r: 44, label: 'The frog hopped in' },
    ],
  },
  {
    id: 'camp', name: 'Pinefall Camp', place: 'Mount Cinder', time: 235, hints: 3,
    blurb: 'Tents, owls and a campfire that refuses to behave.',
    diffs: [
      { id: 'star', x: 560, y: 84, r: 42, label: 'A bright star went out' },
      { id: 'snow', x: 180, y: 150, r: 46, label: 'Snow melted off the peak' },
      { id: 'owl', x: 612, y: 190, r: 44, label: 'The owl woke up' },
      { id: 'tent', x: 250, y: 360, r: 48, label: 'The tent patch changed' },
      { id: 'signpost', x: 128, y: 398, r: 46, label: 'The signpost flipped' },
      { id: 'fire', x: 400, y: 452, r: 48, label: 'A log left the fire' },
      { id: 'pack', x: 322, y: 468, r: 44, label: 'The backpack pocket changed' },
      { id: 'mug', x: 500, y: 470, r: 42, label: 'The mug changed colour' },
      { id: 'guitar', x: 664, y: 430, r: 46, label: 'The guitar changed colour' },
    ],
  },
  {
    id: 'bakery', name: 'Croissant Corner', place: 'Butter Lane', time: 250, hints: 3,
    blurb: 'Awnings, cherry cakes and a bicycle loaded with flowers.',
    diffs: [
      { id: 'bakeryclock', x: 118, y: 150, r: 44, label: 'The street clock jumped' },
      { id: 'signword', x: 520, y: 128, r: 50, label: 'The bakery sign changed' },
      { id: 'awning', x: 300, y: 212, r: 48, label: 'An awning stripe turned' },
      { id: 'lamp', x: 688, y: 250, r: 44, label: 'The street lamp went out' },
      { id: 'windowcat', x: 612, y: 300, r: 46, label: 'The window cat left' },
      { id: 'wreath', x: 150, y: 330, r: 44, label: 'The wreath bow changed' },
      { id: 'cherry', x: 356, y: 330, r: 42, label: 'A cherry vanished' },
      { id: 'croissants', x: 210, y: 392, r: 46, label: 'A croissant was eaten' },
      { id: 'basket', x: 470, y: 462, r: 46, label: 'The flower basket changed' },
    ],
  },
  {
    id: 'observatory', name: 'Starfall Observatory', place: 'Comet Hill', time: 270, hints: 3,
    blurb: 'The final hunt: planets, comets and ten quiet little lies.',
    diffs: [
      { id: 'comet', x: 400, y: 80, r: 44, label: 'A comet streaked in' },
      { id: 'constellation', x: 180, y: 90, r: 44, label: 'A constellation star went out' },
      { id: 'planet', x: 620, y: 110, r: 50, label: 'The planet lost its ring' },
      { id: 'banner', x: 470, y: 176, r: 44, label: 'A festival flag turned' },
      { id: 'moonphase', x: 96, y: 210, r: 44, label: 'The moon changed phase' },
      { id: 'telescope', x: 360, y: 360, r: 50, label: 'The telescope lens changed' },
      { id: 'rocket', x: 612, y: 360, r: 48, label: 'The rocket window lit up' },
      { id: 'hat', x: 250, y: 452, r: 46, label: 'A hat star vanished' },
      { id: 'chart', x: 520, y: 470, r: 44, label: 'The star chart changed' },
      { id: 'groundlantern', x: 668, y: 470, r: 44, label: 'A ground lantern vanished' },
    ],
  },
];

export function levelById(id) {
  return LEVELS.find((level) => level.id === id) || LEVELS[0];
}
