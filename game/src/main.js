import { cardById } from './data.js';
import { continueRound, createGame, resetGame, resolveRound, selectCard } from './state.js';
import { renderGame } from './ui.js';

const app = document.querySelector('#app');
const shot = new URLSearchParams(window.location.search).get('shot');
let state = createShotState(shot);

function createShotState(name) {
  if (name === 'play') return createGame({ demo: true });
  if (name === 'win' || name === 'loss') {
    const demo = createGame({ demo: true });
    return {
      ...demo,
      screen: 'result',
      result: name,
      round: 5,
      playerLife: name === 'win' ? 14 : 4,
      opponentLife: name === 'win' ? 5 : 13,
      playerScore: name === 'win' ? 31 : 19,
      opponentScore: name === 'win' ? 22 : 28,
      lastPlayerCard: cardById(name === 'win' ? 'astra-comet' : 'verdant-root'),
      lastOpponentCard: cardById(name === 'win' ? 'verdant-moss' : 'astra-rail'),
    };
  }
  return createGame();
}

function update(next) {
  state = next;
  renderGame(app, state, actions);
}

const actions = {
  start: () => update({ ...resetGame(), screen: 'play' }),
  reset: () => update(resetGame()),
  select: (cardId) => update(selectCard(state, cardId)),
  resolve: () => update(state.opponentCard ? continueRound(state) : resolveRound(state)),
};

document.addEventListener('keydown', (event) => {
  if (event.key.toLowerCase() === 'r') {
    actions.reset();
    return;
  }
  if (state.screen !== 'play') {
    if (event.key === 'Enter') actions.start();
    return;
  }
  if (/^[1-5]$/.test(event.key)) {
    const card = state.playerHand[Number(event.key) - 1];
    if (card) actions.select(card.id);
  }
  if (event.key === 'Enter') actions.resolve();
});

renderGame(app, state, actions);

