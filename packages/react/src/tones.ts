/**
 * The brand's hues as a set, for what is drawn in a colour of its own: a status node, an icon on a disc, a backdrop.
 * Each is `color.tone.<tone>.*` in the tokens. `neutral` is for something with nothing to report.
 */
export type Tone = 'navy' | 'blue' | 'green' | 'lime' | 'yellow' | 'purple' | 'neutral';
/** The brand keeps its glows, halos and rings to its core colours, yellow first. */
export type BackdropTone = 'yellow' | 'blue' | 'green' | 'lime' | 'navy';
