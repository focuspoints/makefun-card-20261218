import { ELEMENTS, ROUND_NAMES } from './data.js';

function cardMarkup(card, { hidden = false, selected = false, index = null } = {}) {
  if (hidden) return `<div class="card card-back"><span class="back-sigil">✦</span><span class="back-label">TIDEMARK</span></div>`;
  const element = ELEMENTS[card.element];
  const number = index === null ? '' : `<span class="card-index">${index + 1}</span>`;
  return `<button class="card ${selected ? 'is-selected' : ''}" data-card-id="${card.id}" style="--card-color:${element.color};--card-soft:${element.soft}" aria-label="${card.name}, ${element.name}, force ${card.force}">
    ${number}<span class="card-suit">${element.mark}</span><span class="card-element">${element.name}</span>
    <span class="card-name">${card.name}</span><span class="card-icon">${card.icon}</span>
    <span class="card-rule">${card.text}</span><span class="card-footer"><b>FORCE ${card.force}</b><em>COST ${card.cost}</em></span>
  </button>`;
}

function meter(label, value, max, tone) {
  const width = Math.max(0, Math.min(100, (value / max) * 100));
  return `<div class="meter meter-${tone}"><div class="meter-row"><span>${label}</span><strong>${value}<small> / ${max}</small></strong></div><div class="meter-track"><i style="width:${width}%"></i></div></div>`;
}

function topBar(state) {
  return `<header class="topbar"><div class="brand-mark">◎</div><div><p class="eyebrow">TIDEMARK ECHO</p><h1>潮印回响</h1></div><div class="topbar-right"><span class="round-chip">ROUND ${Math.min(state.round + 1, ROUND_NAMES.length)} / ${ROUND_NAMES.length}</span><span class="key-chip">1–5 SELECT · ENTER RESOLVE</span></div></header>`;
}

function logMarkup(log) {
  return `<aside class="battle-log"><div class="section-kicker">CURRENT LOG</div>${log.map((entry) => `<p class="log-${entry.tone}"><span>✦</span>${entry.message}</p>`).join('')}</aside>`;
}

function resultMarkup(state) {
  const won = state.result === 'win';
  return `<section class="result-screen ${won ? 'result-win' : 'result-loss'}">
    <div class="result-orbit"><span>${won ? '✦' : '◌'}</span></div>
    <p class="eyebrow">THE CURRENT HAS SPOKEN</p><h2>${won ? '潮声归你' : '潮声远去'}</h2>
    <p class="result-subtitle">${won ? 'Your line held through the fifth signal.' : 'The other shore read your rhythm first.'}</p>
    <div class="result-cards"><div><span>YOUR LAST CARD</span>${cardMarkup(state.lastPlayerCard)}</div><div class="versus">VS</div><div><span>OPPONENT’S LAST CARD</span>${cardMarkup(state.lastOpponentCard)}</div></div>
    <div class="result-stats"><div><small>PLAYER SCORE</small><b>${state.playerScore}</b></div><div><small>OPPONENT SCORE</small><b>${state.opponentScore}</b></div><div><small>FINAL LIFE</small><b>${state.playerLife}</b></div></div>
    <button class="primary-button" data-action="reset">PLAY ANOTHER CURRENT <span>↗</span></button>
  </section>`;
}

function playMarkup(state) {
  const opponentCards = state.opponentHand.map((card, index) => `<div class="opponent-slot">${state.opponentCard?.id === card.id ? cardMarkup(card) : cardMarkup(card, { hidden: true })}<span>${String(index + 1).padStart(2, '0')}</span></div>`).join('');
  const playerCards = state.playerHand.map((card, index) => cardMarkup(card, { selected: state.selectedId === card.id, index })).join('');
  const focus = state.selectedId ? state.playerHand.find((card) => card.id === state.selectedId) : null;
  const canResolve = Boolean(state.opponentCard || focus);
  return `<section class="game-screen">${topBar(state)}
    <div class="score-ribbon"><div class="player-label"><span class="avatar avatar-player">YOU</span><div><b>THE WAYFINDER</b><small>TACTICIAN OF THE INNER TIDE</small></div></div>${meter('LIFE', state.playerLife, 18, 'player')}<div class="score-core"><small>LIVE SCORE</small><b>${state.playerScore}<i>—</i>${state.opponentScore}</b><span>${ROUND_NAMES[Math.min(state.round, ROUND_NAMES.length - 1)]}</span></div>${meter('LIFE', state.opponentLife, 18, 'opponent')}<div class="player-label opponent-label"><div><b>THE PALE CARTOGRAPHER</b><small>READING YOUR WAKE</small></div><span class="avatar avatar-opponent">AI</span></div></div>
    <div class="table-layout"><div class="side-panel opponent-panel"><div class="section-kicker">OPPONENT HAND <span>HIDDEN</span></div><div class="opponent-hand">${opponentCards}</div><div class="intent"><span class="intent-dot"></span><div><b>INTENT TRACE</b><small>${state.round % 2 === 0 ? 'testing your bright suit' : 'holding a counter-current'}</small></div></div></div>
      <div class="arena"><div class="arena-grid"></div><div class="round-title"><span>✦</span><div><small>THE CURRENT</small><h2>${ROUND_NAMES[Math.min(state.round, ROUND_NAMES.length - 1)]}</h2></div><span>✦</span></div><div class="duel-zone"><div class="played-card ${state.lastPlayerCard ? 'has-card' : ''}">${state.lastPlayerCard ? cardMarkup(state.lastPlayerCard) : '<span class="empty-glyph">YOU<br><b>PLAY</b></span>'}</div><div class="duel-divider"><span>VS</span><i></i><small>${state.opponentCard ? 'RESOLVED' : 'CHOOSE YOUR LINE'}</small></div><div class="played-card ${state.lastOpponentCard ? 'has-card' : ''}">${state.lastOpponentCard ? cardMarkup(state.lastOpponentCard) : '<span class="empty-glyph">THEM<br><b>WAIT</b></span>'}</div></div>${logMarkup(state.log)}</div>
      <div class="side-panel rule-panel"><div class="section-kicker">ELEMENTAL CHAIN</div><div class="chain"><span class="chain-item astra">✦<b>ASTRA</b><small>beats Verdant</small></span><span class="chain-arrow">›</span><span class="chain-item verdant">❋<b>VERDANT</b><small>beats Nacre</small></span><span class="chain-arrow">›</span><span class="chain-item nacre">◌<b>NACRE</b><small>beats Astra</small></span></div><div class="rule-copy"><b>READ THE TIDE</b><p>Elemental advantage adds +2 force. A close line can still save your life.</p></div></div>
    </div>
    <div class="hand-dock"><div class="hand-heading"><div><div class="section-kicker">YOUR HAND <span>CHOOSE ONE</span></div><p>${focus ? `${focus.name} is attuned. Press Enter to resolve.` : 'Pick a card with the mouse or keys 1–5.'}</p></div><button class="primary-button resolve-button ${canResolve ? '' : 'is-muted'}" data-action="resolve" ${canResolve ? '' : 'disabled'}>${state.opponentCard ? 'NEXT CURRENT' : 'RESOLVE LINE'} <span>↗</span></button></div><div class="player-hand">${playerCards}</div></div>
  </section>`;
}

function titleMarkup() {
  return `<section class="title-screen"><div class="title-stars"></div><div class="title-copy"><div class="title-emblem">✦<span>◌</span>❋</div><p class="eyebrow">AN ORIGINAL TACTICAL CARD DUEL</p><h1>潮印<br><em>回响</em></h1><p class="title-english">TIDEMARK <span>ECHO</span></p><p class="title-description">Three currents. Five signals. One line<br>you can hold with nothing but a hand of cards.</p><button class="primary-button title-button" data-action="start">ENTER THE CURRENT <span>↗</span></button><div class="title-hints"><span><b>1–5</b> select a card</span><span><b>ENTER</b> resolve a line</span><span><b>R</b> restart the duel</span></div></div><div class="title-side"><div class="orbit orbit-one"></div><div class="orbit orbit-two"></div><div class="title-card-stack"><div class="floating-card floating-card-back">✦</div><div class="floating-card floating-card-front"><span>◌</span><b>NACRE</b><strong>02</strong></div></div><p>THE TIDE<br><span>REMEMBERS</span></p></div><footer class="title-footer"><span>05 ROUNDS · 12 UNIQUE SIGILS</span><span>BUILT FOR THE INNER TIDE</span></footer></section>`;
}

export function renderGame(app, state, actions) {
  app.innerHTML = state.screen === 'title' ? titleMarkup() : state.screen === 'result' ? resultMarkup(state) : playMarkup(state);
  app.querySelectorAll('[data-action="start"]').forEach((button) => button.addEventListener('click', actions.start));
  app.querySelectorAll('[data-action="reset"]').forEach((button) => button.addEventListener('click', actions.reset));
  app.querySelectorAll('[data-action="resolve"]').forEach((button) => button.addEventListener('click', actions.resolve));
  app.querySelectorAll('[data-card-id]').forEach((card) => card.addEventListener('click', () => actions.select(card.dataset.cardId)));
}

