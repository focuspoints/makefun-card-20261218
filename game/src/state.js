import { ELEMENT_BEATS, ROUND_NAMES, cardById, createDeck } from './data.js';

function seededOrder(cards, seed) {
  const ordered = [...cards];
  let cursor = seed >>> 0;
  for (let index = ordered.length - 1; index > 0; index -= 1) {
    cursor = (cursor * 1664525 + 1013904223) >>> 0;
    const swapIndex = cursor % (index + 1);
    [ordered[index], ordered[swapIndex]] = [ordered[swapIndex], ordered[index]];
  }
  return ordered;
}

function opponentPick(hand, round, playerCardId) {
  const playerCard = cardById(playerCardId);
  const readable = hand.filter((card) => ELEMENT_BEATS[card.element] === playerCard.element);
  if (readable.length > 0 && round % 2 === 0) return readable[round % readable.length];
  return [...hand].sort((left, right) => right.force - left.force || right.cost - left.cost)[0];
}

function makeLog(message, tone = 'neutral') {
  return { message, tone, id: `${Date.now()}-${Math.random()}` };
}

export function createGame({ demo = false } = {}) {
  const deck = seededOrder(createDeck(), 20261218);
  const playerHand = deck.slice(0, 5);
  const opponentHand = deck.slice(5, 10);
  const state = {
    screen: demo ? 'play' : 'title',
    round: 0,
    playerLife: 18,
    opponentLife: 18,
    playerScore: 0,
    opponentScore: 0,
    playerHand,
    opponentHand,
    selectedId: demo ? 'nacre-ripple' : null,
    opponentCard: null,
    lastPlayerCard: demo ? cardById('nacre-ripple') : null,
    lastOpponentCard: demo ? cardById('astra-lens') : null,
    log: demo ? [makeLog('The tide is listening. Pick a card to bend the next round.', 'accent')] : [],
    history: [],
    result: null,
  };
  if (demo) state.round = 2;
  return state;
}

export function selectCard(state, cardId) {
  if (state.screen !== 'play' || state.opponentCard) return state;
  if (!state.playerHand.some((card) => card.id === cardId)) return state;
  return { ...state, selectedId: cardId };
}

export function resolveRound(state) {
  if (state.screen !== 'play' || state.opponentCard || !state.selectedId) return state;
  const playerCard = cardById(state.selectedId);
  const opponentCard = opponentPick(state.opponentHand, state.round, state.selectedId);
  const playerAdvantage = ELEMENT_BEATS[playerCard.element] === opponentCard.element ? 2 : 0;
  const opponentAdvantage = ELEMENT_BEATS[opponentCard.element] === playerCard.element ? 2 : 0;
  const playerForce = playerCard.force + playerAdvantage + (playerCard.id === 'nacre-ripple' && state.round % 2 === 1 ? 1 : 0);
  const opponentForce = opponentCard.force + opponentAdvantage;
  let playerScore = state.playerScore;
  let opponentScore = state.opponentScore;
  let playerLife = state.playerLife;
  let opponentLife = state.opponentLife;
  let tone = 'neutral';
  let message = `${playerCard.name} meets ${opponentCard.name}.`;
  if (playerForce > opponentForce) {
    const damage = Math.min(4, Math.max(1, playerForce - opponentForce + 1));
    playerScore += playerForce;
    opponentLife -= damage;
    tone = 'win';
    message = `${playerCard.name} wins the current. −${damage} opponent life.`;
  } else if (playerForce < opponentForce) {
    const damage = Math.min(4, Math.max(1, opponentForce - playerForce + 1));
    opponentScore += opponentForce;
    playerLife -= damage;
    tone = 'loss';
    message = `${opponentCard.name} cuts through. −${damage} player life.`;
  } else {
    playerScore += playerForce;
    opponentScore += opponentForce;
    tone = 'draw';
    message = 'The currents knot. Both sides hold the line.';
  }
  if (playerCard.id === 'astra-bell') playerLife = Math.min(18, playerLife + 1);
  if (playerCard.id === 'verdant-bloom' && playerLife < state.opponentLife) playerLife = Math.min(18, playerLife + 2);
  if (playerCard.id === 'verdant-moss' && state.opponentScore > state.playerScore) opponentScore = Math.max(0, opponentScore - 1);
  const nextRound = state.round + 1;
  const finished = nextRound >= ROUND_NAMES.length || playerLife <= 0 || opponentLife <= 0;
  const result = finished
    ? playerScore > opponentScore || (playerScore === opponentScore && playerLife >= opponentLife) ? 'win' : 'loss'
    : null;
  return {
    ...state,
    round: nextRound,
    playerLife,
    opponentLife,
    playerScore,
    opponentScore,
    selectedId: null,
    opponentCard,
    lastPlayerCard: playerCard,
    lastOpponentCard: opponentCard,
    history: [...state.history, { playerCard, opponentCard, playerForce, opponentForce, tone }],
    log: [makeLog(message, tone), ...state.log].slice(0, 4),
    screen: result ? 'result' : 'play',
    result,
  };
}

export function continueRound(state) {
  if (state.screen !== 'play' || !state.opponentCard) return state;
  const remainingPlayer = state.playerHand.filter((card) => card.id !== state.lastPlayerCard?.id);
  const remainingOpponent = state.opponentHand.filter((card) => card.id !== state.lastOpponentCard?.id);
  return { ...state, playerHand: remainingPlayer, opponentHand: remainingOpponent, opponentCard: null };
}

export function resetGame() {
  return createGame();
}

