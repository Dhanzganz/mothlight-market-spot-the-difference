// The hunt itself, kept free of DOM and canvas so the rules can be play-tested in Node:
// marking, streaks, wrong-click penalties, hints, the clock and the star rating.
import { LEVELS } from './levels.js';

export const WRONG_TIME_PENALTY = 5;
export const HINT_COST = 150;
export const FIND_POINTS = 200;

export function createGame(levelIndex = 0, relaxed = false) {
  const level = LEVELS[Math.max(0, Math.min(LEVELS.length - 1, levelIndex))];
  return {
    levelIndex: LEVELS.indexOf(level),
    level,
    relaxed,
    status: 'playing', // playing | paused | won | lost
    found: new Set(),
    mistakes: 0,
    hintsLeft: level.hints,
    hintsUsed: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    elapsed: 0,
    timeLeft: level.time,
    lastFindAt: -99,
    hintId: null,
    hintUntil: 0,
    wrongMarks: [], // {x, y, panel, at}
    foundOrder: [],
    message: 'Click a difference in either picture.',
  };
}

export function remaining(game) {
  return game.level.diffs.length - game.found.size;
}

/** The unfound difference nearest a panel-space point, when the click lands inside it. */
export function diffAt(game, x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const diff of game.level.diffs) {
    if (game.found.has(diff.id)) continue;
    const distance = Math.hypot(diff.x - x, diff.y - y);
    if (distance <= diff.r && distance < bestDistance) {
      best = diff;
      bestDistance = distance;
    }
  }
  return best;
}

/**
 * Mark a point in either panel. Returns 'found' | 'wrong' | 'ignored' and updates
 * score, streak, clock and status exactly as the on-screen game shows them.
 */
export function markAt(game, x, y, panel = 0) {
  if (game.status !== 'playing') return 'ignored';
  const diff = diffAt(game, x, y);
  if (!diff) {
    game.mistakes += 1;
    game.streak = 0;
    game.score = Math.max(0, game.score - 25);
    game.wrongMarks.push({ x, y, panel, at: game.elapsed });
    if (!game.relaxed) game.timeLeft = Math.max(0, game.timeLeft - WRONG_TIME_PENALTY);
    game.message = game.relaxed
      ? 'Not there — the pictures agree at that spot.'
      : `Not there — minus ${WRONG_TIME_PENALTY} seconds.`;
    if (!game.relaxed && game.timeLeft <= 0) lose(game);
    return 'wrong';
  }
  const quick = game.elapsed - game.lastFindAt <= 12;
  game.streak = quick ? game.streak + 1 : 1;
  game.bestStreak = Math.max(game.bestStreak, game.streak);
  game.lastFindAt = game.elapsed;
  const points = FIND_POINTS + (game.streak - 1) * 50;
  game.score += points;
  game.found.add(diff.id);
  game.foundOrder.push(diff.id);
  if (game.hintId === diff.id) game.hintId = null;
  game.message = `${diff.label}  +${points}`;
  if (remaining(game) === 0) win(game);
  return 'found';
}

/** Spend a hint: a soft ring breathes around one hiding difference for a few seconds. */
export function useHint(game) {
  if (game.status !== 'playing' || game.hintsLeft <= 0) return null;
  const hiding = game.level.diffs.filter((diff) => !game.found.has(diff.id));
  if (hiding.length === 0) return null;
  const diff = hiding[Math.floor(game.elapsed * 7 + game.hintsUsed * 3) % hiding.length];
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - HINT_COST);
  game.hintId = diff.id;
  game.hintUntil = game.elapsed + 4;
  game.message = 'The moth circles somewhere worth a second look…';
  return diff;
}

export function tick(game, seconds) {
  if (game.status !== 'playing') return game.status;
  game.elapsed += seconds;
  if (!game.relaxed) {
    game.timeLeft = Math.max(0, game.timeLeft - seconds);
    if (game.timeLeft <= 0 && remaining(game) > 0) lose(game);
  }
  game.wrongMarks = game.wrongMarks.filter((mark) => game.elapsed - mark.at < 1.1);
  return game.status;
}

function win(game) {
  game.status = 'won';
  const timeBonus = game.relaxed ? 0 : Math.round(game.timeLeft) * 5;
  game.score += timeBonus;
  game.timeBonus = timeBonus;
  game.message = 'Every difference found.';
}

function lose(game) {
  game.status = 'lost';
  game.message = 'Time ran out — the moths keep their secrets.';
}

/** Three stars for a clean, hint-free hunt; time and mistakes each cost ground. */
export function starRating(game) {
  if (game.status !== 'won') return 0;
  let stars = 3;
  if (game.mistakes >= 3 || game.hintsUsed >= 2) stars -= 1;
  if (game.mistakes >= 6 || game.hintsUsed >= 3) stars -= 1;
  if (!game.relaxed && game.timeLeft < game.level.time * 0.12) stars -= 1;
  return Math.max(1, stars);
}

export function formatClock(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}
