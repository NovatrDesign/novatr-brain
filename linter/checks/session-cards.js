// Check: session card colours.
//   SD-016  three states. Current: accent 500 pill, accent 100 disc. Completed: Success 500 pill, Success 100 disc.
//           Other sessions: Gray 400 pill, Gray 100 disc, whole card at 40% opacity.
//   SD-093  T07 A: every card current. T07 B: one completed card, the rest "other". T07 C: one current card, the rest "other".
//   SD-025  never mix two tracks' accents
import { finding, nodesNamed, outermost, descendantsOf, sameHex, near, withFix } from './helpers.js';

function fillOf(slide, card, name) {
  var layer = descendantsOf(slide, card).filter(function (n) { return n.name.toLowerCase() === name.toLowerCase() && n.fills && n.fills.length; })[0];
  return layer ? layer.fills[layer.fills.length - 1] : null;
}

export var sessionCardsCheck = {
  id: 'session-cards',
  title: 'Session card colours',
  rules: ['SD-016', 'SD-093', 'SD-025'],
  run: function (slide, rules, colours) {
    var cards = outermost(slide, nodesNamed(slide, 'Session Card'));
    if (!cards.length) return [];
    var out = [], p = colours.palette, other = rules['SD-016'].values.other;
    var states = [];

    cards.forEach(function (card, i) {
      var pill = fillOf(slide, card, 'Label Pill'), disc = fillOf(slide, card, 'Play Disc');
      var name = 'Session card ' + (i + 1);
      if (!pill || !disc) {
        out.push(finding('session-cards', ['SD-016'], 'warning', slide, card, name + ': could not find its "Label Pill" and "Play Disc" layers. Check its colours by hand.'));
        states.push(null);
        return;
      }
      var opacity = card.opacity === undefined ? 1 : card.opacity;
      var state = null, wantDisc = null, wantOpacity = 1, track = null;
      Object.keys(colours.tracks).forEach(function (t) {
        if (sameHex(pill, p[colours.tracks[t]]['500'])) { state = 'current'; track = t; wantDisc = p[colours.tracks[t]]['100']; }
      });
      if (sameHex(pill, p.Success['500'])) { state = 'completed'; wantDisc = p.Success['100']; }
      if (sameHex(pill, p.Gray['400'])) { state = 'other'; wantDisc = p.Gray['100']; wantOpacity = other.card_opacity; }
      states.push(state ? { state: state, track: track, card: card } : null);

      if (!state) {
        out.push(finding('session-cards', ['SD-016'], 'error', slide, card, name + ': the pill is ' + pill.toUpperCase() + '. It must be accent 500 (current), Success 500 (completed) or Gray 400 (other sessions).'));
        return;
      }
      var label = { current: 'current session', completed: 'completed session', other: 'other session' }[state];
      if (!sameHex(disc, wantDisc)) {
        out.push(finding('session-cards', ['SD-016'], 'error', slide, card, name + ' (' + label + '): the play disc is ' + disc.toUpperCase() + ', should be ' + wantDisc + '.'));
      }
      if (!near(opacity, wantOpacity, 0.01)) {
        out.push(withFix(finding('session-cards', ['SD-016'], 'error', slide, card, name + ' (' + label + '): the card is at ' + Math.round(opacity * 100) + '% opacity, should be ' + Math.round(wantOpacity * 100) + '%.'),
          'Set opacity to ' + Math.round(wantOpacity * 100) + '%', card.id, { opacity: wantOpacity }));
      }
    });

    var known = states.filter(Boolean);
    var tracks = known.filter(function (s) { return s.track; }).map(function (s) { return s.track; }).filter(function (t, i, all) { return all.indexOf(t) === i; });
    if (tracks.length > 1) {
      out.push(finding('session-cards', ['SD-025'], 'error', slide, null, 'Session cards use the accents of more than one track (' + tracks.join(', ') + ').'));
    }

    var version = slide.template === 'T07' ? (/\(\s*([ABC])\s*·/.exec(slide.templateName || '') || [])[1] : null;
    if (version && known.length === cards.length) {
      var count = function (s) { return known.filter(function (k) { return k.state === s; }).length; };
      var want = {
        A: { ok: count('current') === cards.length, text: 'every session card must be in the current (accent) state' },
        B: { ok: count('completed') === 1 && count('other') === cards.length - 1, text: 'exactly one card (the last session) must be green and every other card grey at 40%' },
        C: { ok: count('current') === 1 && count('other') === cards.length - 1, text: 'exactly one card (this session) must be in the accent colour and every other card grey at 40%' }
      }[version];
      if (!want.ok) {
        out.push(finding('session-cards', ['SD-093'], 'error', slide, null,
          'T07 version ' + version + ': ' + want.text + '. Found ' + count('current') + ' current, ' + count('completed') + ' completed, ' + count('other') + ' other.'));
      }
    }
    return out;
  }
};
