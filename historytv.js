/* Saved-game broadcast: shared TV commentary/timing, isolated exploratory game. */
(function (root, factory) {
    if (typeof module === 'object' && module.exports) module.exports = factory(require('./stockfishtv'));
    else root.ElTaulerHistoryTV = factory(root.ElTaulerStockfishTV);
})(typeof self !== 'undefined' ? self : this, function (TV) {
    'use strict';
    const uci = m => m && (m.from + m.to + (m.promotion || ''));
    function playMove(chess, raw) {
        try {
            return typeof raw === 'string' && /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(raw)
                ? chess.move({ from: raw.slice(0, 2), to: raw.slice(2, 4), promotion: raw[4] || 'q' })
                : chess.move(raw, { sloppy: true });
        } catch (_) { return null; }
    }
    const positionKey = fen => String(fen || '').split(' ').slice(0, 4).join(' ');
    // A jeroglífic is two moves by the viewer, with a verified reply in between.
    // A long PV alone is not evidence that a tactic requires two moves.
    function exerciseLine(ChessCtor, review, fen) {
        const board = new ChessCtor(fen);
        const first = playMove(board, review.bestMoveUci || review.bestMove || review.bestMoveSan);
        if (!first) return [];
        const line = [uci(first)];
        if (board.game_over()) return line;
        const pv = review.bestPv && review.bestPv.length ? review.bestPv : review.bestMovePv || [];
        if (pv.length < 3 || (pv[0] !== line[0] && pv[0] !== first.san)) return line;
        const forced = board.moves().length === 1;
        const reply = playMove(board, pv[1]);
        if (!reply || board.game_over()) return line;
        const second = playMove(board, pv[2]);
        if (!second) return line;
        // A forced reply and concrete payoff, or a provable mate in two against every reply.
        if (forced && (second.captured || board.in_checkmate())) return [line[0], uci(reply), uci(second)];
        // Escac intermedi i guany d'una peça en la resposta del motor: una
        // variant tàctica concreta, no una afirmació que totes les rèpliques
        // possibles siguin iguals.
        if (first.san.includes('+') && second.captured && second.captured !== 'p')
            return [line[0], uci(reply), uci(second)];
        if (board.in_checkmate()) {
            const afterFirst = new ChessCtor(fen);
            playMove(afterFirst, line[0]);
            const replies = afterFirst.moves({ verbose: true });
            if (replies.length && replies.every(m => {
                const b = new ChessCtor(afterFirst.fen());
                playMove(b, uci(m));
                return b.moves({ verbose: true }).some(move => {
                    const test = new ChessCtor(b.fen());
                    playMove(test, uci(move));
                    return test.in_checkmate();
                });
            })) return [line[0], uci(reply), uci(second)];
        }
        return line;
    }
    function selectReviewMoments(ChessCtor, startFen, moves, color, reviews) {
        const board = new ChessCtor(startFen), byFen = new Map(), errors = [], good = [];
        for (const r of reviews || []) {
            if (!r || !(r.beforeFen || r.fen)) continue;
            const key = positionKey(r.beforeFen || r.fen);
            if (!byFen.has(key)) byFen.set(key, []);
            byFen.get(key).push(r);
        }
        let last = -1;
        for (let i = 0; i < moves.length; i++) {
            const fen = board.fen(), mover = board.turn();
            const actual = playMove(board, moves[i]);
            if (!actual) break;
            last = i;
            if (mover !== color) continue;
            const r = (byFen.get(positionKey(fen)) || []).find(r => {
                const played = playMove(new ChessCtor(fen), r.playedMoveUci || r.playerMove || r.playerMoveSan);
                return played && uci(played) === uci(actual);
            });
            if (!r) continue;
            const loss = Number(r.cpLoss ?? r.swing) || 0;
            const line = exerciseLine(ChessCtor, r, fen);
            if (['mistake', 'blunder', 'inaccuracy'].includes(r.quality) && loss >= 50 && line.length && line[0] !== uci(actual)) {
                errors.push({ index: i, kind: line.length === 3 ? 'jeroglific' : 'ho-veus', line, loss });
            } else if (r.quality === 'excel' && line[0] === uci(actual) && (actual.captured || /[+#]/.test(actual.san) || line.length === 3)) {
                good.push({ index: i, kind: 'encert', line: [], loss: 0 });
            }
        }
        const selected = errors.sort((a,b) => b.loss-a.loss || a.index-b.index).slice(0,5)
            .concat(good.slice(0,2));
        if (last >= 0 && !selected.some(m => m.index === last)) selected.push({ index:last, kind:'final', line:[], loss:0 });
        return selected.sort((a,b) => a.index-b.index);
    }
    function starsFor(kind, result) {
        return result === 'solved' ? (kind === 'jeroglific' ? 3 : kind === 'ho-veus' ? 1 : 0) : 0;
    }
    function createPlayer(d) {
        const C = TV.TV_CONFIG, now = d.now || Date.now, random = d.random || Math.random;
        const setT = d.setTimeout || setTimeout, clearT = d.clearTimeout || clearTimeout;
        let chess = null, original = [], startFen = null, index = 0, playerColor = 'w', roc = 1200;
        let running = false, busy = false, control = false, opened = false, epoch = 0, error = null;
        let preview = null, last = null, comment = null, memory = TV.tvEmptyMemory();
        let summaryMode = false, moments = [], challenge = null, resolveChallenge = null;
        let sessionStars = 0, reward = null, credited = new Set();
        let engine = null, caps = null, nextAt = 0, speech = null, ownsSpeech = false, originPly = 0, loads = 0;
        let speed = TV.tvNormalizePrefs(d.loadPrefs ? d.loadPrefs() : {}).speed;
        const timers = new Map(), pending = new Set(), cache = new Map();
        const voice = () => d.getVoice ? d.getVoice() : null;
        const alive = e => e === epoch && opened;
        const copy = () => {
            const out = new d.ChessCtor(startFen);
            chess.history().forEach(m => out.move(m, { sloppy: true }));
            return out;
        };
        const end = () => chess ? TV.tvGameEnd(chess, Number.MAX_SAFE_INTEGER) : null;
        function state() {
            // gameKey: canvia amb cada partida carregada (la música de fons en tria una de nova).
            return { open: opened, paused: !running, busy, control, playerColor, speed, error, gameKey: loads,
                index, total: original.length, fen: chess && chess.fen(), preview, last, comment,
                summaryMode, momentCount: moments.length, momentNumber: moments.filter(m => m.index < index).length,
                sessionStars, reward,
                challenge: challenge ? { kind: challenge.kind, step: challenge.step === 0 ? 1 : 2, feedback: challenge.feedback || '', waiting: !!challenge.waiting } : null,
                yourTurn: !!(running && !busy && chess && !end() && chess.turn() === playerColor && (control || (challenge && !challenge.waiting))),
                finished: !!(chess && !challenge && (end() || (!control && index >= original.length))),
                canUndo: !!(chess && (control ? chess.history().length > originPly : index > 0)),
                variation: control ? chess.history().slice(originPly) : [] };
        }
        function render() { if (d.render) d.render(state(), chess); }
        function wait(ms, e) {
            if (!alive(e)) return Promise.resolve(false);
            return new Promise(resolve => {
                const id = setT(() => { timers.delete(id); resolve(alive(e)); }, Math.max(0, ms));
                timers.set(id, resolve);
            });
        }
        function guarded(job, e) {
            return new Promise(resolve => {
                const cancel = () => { pending.delete(cancel); resolve(null); };
                pending.add(cancel);
                Promise.resolve(job).then(value => { pending.delete(cancel); resolve(alive(e) ? value : null); }, cancel);
            });
        }
        function restoreOriginal(target) {
            chess = new d.ChessCtor(startFen);
            index = 0;
            while (index < target && playMove(chess, original[index])) index++;
            const m = chess.history({ verbose: true }).slice(-1)[0];
            last = m ? { from:m.from, to:m.to, piece:m.piece, color:m.color } : null;
        }
        function halt() {
            epoch++;
            if (challenge || reward) { challenge = null; restoreOriginal(index); comment = null; }
            resolveChallenge = null; reward = null;
            timers.forEach((resolve, id) => { clearT(id); resolve(false); }); timers.clear();
            Array.from(pending).forEach(cancel => cancel());
            if (engine) engine.cancelAll();
            if (ownsSpeech && voice()) voice().stop();
            ownsSpeech = false; speech = null; preview = null; busy = false;
        }
        function pause() { halt(); running = false; render(); }
        function positionCommand(position) {
            const moves = position.history({ verbose: true }).map(m => m.from + m.to + (m.promotion || ''));
            return 'position fen ' + startFen + (moves.length ? ' moves ' + moves.join(' ') : '');
        }
        async function ready(e) {
            if (!engine && d.createEngine) engine = d.createEngine();
            if (!engine) return null;
            if (!caps) {
                const found = await guarded(engine.ready(), e);
                if (!alive(e)) return null;
                caps = found;
            }
            return alive(e) ? caps : null;
        }
        async function analyze(position, e) {
            const command = positionCommand(position);
            if (cache.has(command)) return cache.get(command);
            if (!await ready(e)) return null;
            const result = await guarded(engine.request({ tag: { kind: 'history-analysis', fen: position.fen(), epoch: e },
                position: command, strength: TV.tvStrengthCommands(caps, 'analysis'), multipv: C.ANALYSIS_MULTIPV,
                go: 'go depth ' + C.ANALYSIS_MAX_DEPTH + ' movetime ' + C.ANALYSIS_MOVETIME_MS,
                movetime: C.ANALYSIS_MOVETIME_MS }), e);
            if (!result || !alive(e)) return null;
            const analysis = TV.tvBuildAnalysis(position.fen(), result.infos, result.bestUci);
            cache.set(command, analysis);
            if (cache.size > 120) cache.delete(cache.keys().next().value);
            return analysis;
        }
        async function engineMove(e) {
            if (!await ready(e)) return null;
            const viewer = TV.tvViewerProfile({ known: true, calibrated: true, roc }, caps);
            const level = TV.tvResolveTarget(caps, viewer, TV.tvNormalizePrefs({}));
            const ms = C.PLAYER_MOVETIME_MS[caps.mode] || 500;
            const result = await guarded(engine.request({ tag: { kind: 'history-variation', fen: chess.fen(), epoch: e },
                position: positionCommand(chess), strength: TV.tvStrengthCommands(caps, 'player', level.value),
                multipv: 1, go: 'go movetime ' + ms, movetime: ms }), e);
            return result && result.bestUci;
        }
        function tier() { return TV.tvViewerProfile({ calibrated: true, roc }, caps).tier; }
        function describe(beforePosition, afterPosition, move, before, after) {
            const prev = beforePosition.history({ verbose: true }).slice(-1)[0] || null;
            return TV.tvBroadcastStep({ ChessCtor: d.ChessCtor, fenBefore: beforePosition.fen(), fenAfter: afterPosition.fen(),
                move, prevMove: prev, before, after, tier: tier(), prepared: false,
                end: TV.tvGameEnd(afterPosition, Number.MAX_SAFE_INTEGER), ply: beforePosition.history().length, memory });
        }
        function announce(step, e) {
            memory = step.memory;
            comment = step.comment ? { text: step.comment.say || step.comment.text, kind: step.comment.kind, fen: chess.fen() } : null;
            nextAt = now() + Math.max(TV.tvMoveDelayMs(speed, { tier: tier(), random: random() }),
                comment ? TV.tvReadingTimeMs(comment.text, tier()) : 0);
            render();
            const v = voice();
            if (comment && v && v.isOn()) {
                ownsSpeech = true;
                const text = TV.tvSpeechText(comment.text);
                speech = guarded(v.speak(text, { maxWaitMs: TV.tvSpeechMaxWaitMs(text) }), e).then(r => {
                    if (alive(e)) { ownsSpeech = false; render(); }
                    return r;
                });
                render();
            }
        }
        async function previousDone(e) {
            if (nextAt > now() && !await wait(nextAt - now(), e)) return false;
            if (speech) {
                const spoken = await speech;
                if (!alive(e)) return false;
                speech = null;
                if (spoken && spoken.spoken && !await wait(C.POST_SPEECH_PAUSE_MS, e)) return false;
            }
            return alive(e);
        }
        async function loop(e, once = false) {
            while (alive(e) && running) {
                if (end() || (!control && index >= original.length)) {
                    if (speech) await speech;
                    if (alive(e)) { running = false; busy = false; render(); }
                    return;
                }
                if (control && chess.turn() === playerColor) { busy = false; render(); return; }
                busy = true; render();
                const beforePosition = copy(), fenBefore = chess.fen();
                const before = await analyze(beforePosition, e);
                if (!alive(e)) return;
                const requested = control ? await engineMove(e) : original[index];
                if (!alive(e)) return;
                const afterPosition = copy();
                let move = null;
                try {
                    move = afterPosition.move(control && typeof requested === 'string'
                        ? { from: requested.slice(0, 2), to: requested.slice(2, 4), promotion: requested[4] || 'q' }
                        : requested, { sloppy: true });
                } catch (_) {}
                if (!move) { error = control ? 'Stockfish no ha pogut respondre. Pots reprendre la partida original.' : 'No es pot reproduir aquesta jugada.'; pause(); return; }
                const after = afterPosition.game_over() ? null : await analyze(afterPosition, e);
                if (!alive(e)) return;
                const step = describe(beforePosition, afterPosition, move, before, after);
                if (step.comment && voice() && voice().prefetch) voice().prefetch(TV.tvSpeechText(step.comment.say || step.comment.text));
                if (!await previousDone(e) || chess.fen() !== fenBefore) return;
                preview = { from: move.from, piece: move.piece, color: move.color }; render();
                if (!await wait(C.MOVE_PREVIEW_MS, e) || chess.fen() !== fenBefore) return;
                preview = null;
                chess.move({ from: move.from, to: move.to, promotion: move.promotion || 'q' });
                if (!control) index++;
                last = { from: move.from, to: move.to, piece: move.piece, color: move.color, byUser: false };
                busy = false;
                announce(step, e);
                if (once) {
                    if (speech) await speech;
                    if (alive(e)) { running = false; render(); }
                    return;
                }
            }
        }
        function summarySay(text, e) {
            comment = { text, kind: 'summary', fen: chess.fen() };
            render();
            const v = voice();
            if (v && v.isOn()) {
                ownsSpeech = true;
                return guarded(v.speak(TV.tvSpeechText(text), { maxWaitMs: TV.tvSpeechMaxWaitMs(text) }), e)
                    .then(() => { if (alive(e)) ownsSpeech = false; });
            }
            return wait(Math.min(5000, Math.max(1500, TV.tvReadingTimeMs(text, tier()))), e);
        }
        function finishExercise(result) {
            if (!challenge || challenge.waiting || !resolveChallenge) return false;
            challenge.waiting = true;
            const done = resolveChallenge; resolveChallenge = null; done(result);
            render(); return true;
        }
        async function summaryLoop(e, once) {
            while (alive(e) && running) {
                const m = moments.find(item => item.index >= index);
                if (!m) { running = false; busy = false; render(); return; }
                const from = index;
                const was = chess.fen();
                restoreOriginal(m.index);
                busy = true;
                const pieces = chess.board().flat().filter(Boolean);
                const values = { p:1, n:3, b:3, r:5, q:9, k:0 };
                const material = pieces.reduce((n, p) => n + (p.color === playerColor ? 1 : -1) * values[p.type], 0);
                const phase = chess.in_check() ? 'El rei del jugador que mou està en escac. La seguretat és prioritària.'
                    : material >= 3 ? 'Tens avantatge de material, però encara cal convertir-lo en una bona posició.'
                    : material <= -3 ? 'El rival té avantatge de material. Una bona decisió aquí pot ser molt important.'
                    : pieces.length <= 12 ? 'Queden poques peces i el material està força equilibrat. Cada temps compta.'
                    : m.index < 20 ? 'Som encara a l’obertura. Les peces i la seguretat del rei compten molt.'
                    : 'El material està força equilibrat. Mirem com es poden activar les peces.';
                const hook = m.kind === 'final' ? 'Arribem al desenllaç.'
                    : m.kind === 'encert' ? 'Aquí vas trobar una bona jugada.'
                        : 'En aquesta posició hi havia una oportunitat que se’t va escapar.';
                // No routine move narration, even if the moments are adjacent.
                await summarySay((from === 0 ? 'Benvinguts a la revisió d’El Tauler! ' : was !== chess.fen() ? 'Fem un salt endavant. ' : 'Seguim. ') + phase, e);
                if (!alive(e)) return;
                await summarySay(hook, e);
                if (!alive(e)) return;
                if (m.line.length && !once) {
                    const ask = m.kind === 'jeroglific' ? 'Jeroglífic! Troba dues jugades teves; entre les dues veurem una resposta del motor.'
                        : 'Ho veus? Troba una jugada millor.';
                    await summarySay(ask, e);
                    if (!alive(e)) return;
                    challenge = { ...m, step:0, waiting:false, feedback:'' };
                    busy = false;
                    const answer = new Promise(resolve => { resolveChallenge = resolve; });
                    render();
                    const result = await guarded(answer, e);
                    if (!alive(e)) return;
                    if (result === 'show') {
                        // Show the engine's legal solution, then restore the recorded position.
                        restoreOriginal(m.index);
                        for (const raw of m.line) {
                            const mv = playMove(chess, raw);
                            if (!mv) break;
                            last = { from:mv.from,to:mv.to,piece:mv.piece,color:mv.color };
                            comment = { text:'La solució: ' + mv.san, kind:'summary', fen:chess.fen() };
                            render();
                            if (!await wait(1400,e)) return;
                        }
                    }
                    challenge = null;
                    busy = true;
                    const amount = starsFor(m.kind, result);
                    let earned = 0;
                    if (amount && !credited.has(m.index)) {
                        credited.add(m.index);
                        earned = amount;
                        if (d.awardStars) {
                            try { earned = d.awardStars(m.index, amount) === false ? 0 : amount; } catch (_) {}
                        }
                        sessionStars += earned;
                    }
                    if (result === 'solved') {
                        reward = { earned, amount, kind: m.kind };
                        await summarySay(earned ? (earned === 1 ? 'Molt bé! Guanyes una estrella.' : 'Fantàstic! Guanyes tres estrelles.')
                            : 'Molt bé! Aquest repte ja estava resolt.', e);
                        if (!alive(e) || !await wait(1800, e)) return;
                        reward = null;
                    }
                    restoreOriginal(m.index);
                    await summarySay(result === 'solved' ? 'Tornem a la partida.'
                        : result === 'show' ? 'Aquesta era la variant del motor. Tornem a la partida.'
                        : 'Continuem amb la partida.', e);
                    if (!alive(e)) return;
                }
                const mv = playMove(chess, original[index]);
                if (!mv) { error = 'No es pot reproduir aquesta jugada.'; pause(); return; }
                index++;
                last = { from:mv.from,to:mv.to,piece:mv.piece,color:mv.color };
                busy = false;
                await summarySay(m.kind === 'final' || index >= original.length ? 'I aquí acaba la partida. Has guanyat ' + sessionStars + (sessionStars === 1 ? ' estrella.' : ' estrelles.') + ' Gràcies per jugar amb nosaltres!'
                    : m.kind === 'encert' ? 'Aquesta és la jugada que vas fer. Ben vist!'
                    : 'A la partida es va jugar ' + mv.san + '. Anem al moment següent.', e);
                if (!alive(e)) return;
                if (once || index >= original.length) { running = false; render(); return; }
            }
        }
        function launch(once = false) {
            const e = epoch;
            void (summaryMode && !control ? summaryLoop(e, once) : loop(e, once)).catch(() => {
                if (alive(e)) { error = 'La reproducció s’ha aturat. Pots tornar a prémer Reprodueix.'; pause(); }
            });
        }
        function seek(target) {
            halt(); running = false; control = false; error = null;
            const bounded = Math.max(0, Math.min(original.length, Math.floor(Number(target) || 0)));
            chess = new d.ChessCtor(startFen); index = 0;
            for (let i = 0; i < bounded; i++) { if (!chess.move(original[i], { sloppy: true })) break; index++; }
            const move = chess.history({ verbose: true }).slice(-1)[0];
            last = move ? { from: move.from, to: move.to, piece: move.piece, color: move.color } : null;
            memory = TV.tvEmptyMemory(); comment = null; nextAt = 0; render();
        }
        return {
            state, chess: () => chess, pause,
            load(spec) {
                halt(); if (engine) engine.destroy(); engine = null; caps = null; cache.clear();
                opened = true; loads++; original = (spec.moves || []).slice(); startFen = spec.startFen || new d.ChessCtor().fen();
                playerColor = spec.playerColor === 'b' ? 'b' : 'w'; roc = Number(spec.roc) || 1200;
                summaryMode = !!spec.summary; moments = summaryMode ? selectReviewMoments(d.ChessCtor,startFen,original,playerColor,spec.reviews) : [];
                sessionStars = 0; reward = null; credited = new Set();
                seek(0);
            },
            play() {
                if (!opened || !chess || running) return;
                halt(); error = null; running = true; nextAt = now() + C.RESUME_DELAY_MS;
                if (voice() && voice().unlock) voice().unlock();
                render(); launch();
            },
            step() {
                if (!opened || !chess || running || (control && chess.turn() === playerColor)) return;
                halt(); running = true; error = null; nextAt = 0; render(); launch(true);
            },
            seek,
            setReviews(reviews) { if (summaryMode && !running && !control) { moments = selectReviewMoments(d.ChessCtor,startFen,original,playerColor,reviews); render(); } },
            showSolution() { return finishExercise('show'); },
            skipExercise() { return finishExercise('skip'); },
            back() {
                if (!chess) return;
                if (!control) { seek(summaryMode ? (moments.filter(m => m.index + 1 < index).at(-1)?.index ?? -1) + 1 : index - 1); return; }
                halt(); running = true; error = null;
                if (chess.history().length > originPly) chess.undo();
                while (chess.history().length > originPly && chess.turn() !== playerColor) chess.undo();
                const m = chess.history({ verbose: true }).slice(-1)[0];
                last = m ? { from: m.from, to: m.to, piece: m.piece, color: m.color } : null;
                memory = TV.tvEmptyMemory(); comment = null; nextAt = 0; render(); launch();
            },
            takeControl() {
                if (!opened || !chess || control || challenge || end()) return false;
                halt(); control = true; running = true; error = null; originPly = chess.history().length;
                comment = null; nextAt = now() + C.CONTROL_REPLY_DELAY_MS; render(); launch(); return true;
            },
            releaseControl() { if (!control) return; seek(index); this.play(); },
            userMoves(square) { return state().yourTurn ? chess.moves({ square, verbose: true }) : []; },
            userMove(from, to, promotion = 'q') {
                if (!state().yourTurn) return false;
                if (challenge) {
                    const trial = new d.ChessCtor(chess.fen());
                    const move = playMove(trial, { from, to, promotion });
                    if (!move) return false;
                    if (uci(move) !== challenge.line[challenge.step] && !(challenge.step === 2 && trial.in_checkmate())) { challenge.feedback = 'No és la jugada prevista. Torna-ho a provar!'; render(); return false; }
                    playMove(chess, uci(move));
                    last = { from,to,piece:move.piece,color:move.color,byUser:true };
                    challenge.feedback = '';
                    if (challenge.step === 0 && challenge.line.length === 3) {
                        const reply = playMove(chess, challenge.line[1]);
                        if (!reply) return finishExercise('show');
                        last = { from:reply.from,to:reply.to,piece:reply.piece,color:reply.color };
                        challenge.step = 2; challenge.feedback = 'Bona primera jugada! Ara troba la segona.'; render(); return true;
                    }
                    return finishExercise('solved');
                }
                const beforePosition = copy();
                const move = chess.move({ from, to, promotion });
                if (!move) return false;
                halt(); running = true; busy = true; comment = null;
                last = { from, to, piece: move.piece, color: move.color, byUser: true }; render();
                const e = epoch, afterPosition = copy();
                void (async () => {
                    const before = await analyze(beforePosition, e);
                    if (!alive(e)) return;
                    const after = afterPosition.game_over() ? null : await analyze(afterPosition, e);
                    if (!alive(e)) return;
                    busy = false; announce(describe(beforePosition, afterPosition, move, before, after), e);
                    nextAt = now() + Math.min(C.CONTROL_REPLY_MAX_MS, Math.max(C.CONTROL_REPLY_DELAY_MS,
                        comment ? TV.tvReadingTimeMs(comment.text, tier()) : 0));
                    launch();
                })().catch(() => { if (alive(e)) { error = 'No s’ha pogut continuar la variant.'; pause(); } });
                return true;
            },
            setSpeed(value) {
                if (!C.SPEEDS[value]) return;
                const resume = running;
                halt(); speed = value; running = false;
                if (d.savePrefs) d.savePrefs({ speed });
                render(); if (resume) this.play();
            },
            stopVoice() { if (ownsSpeech && voice()) voice().stop(); ownsSpeech = false; },
            close() {
                halt(); running = false; opened = false; cache.clear();
                if (engine) engine.destroy(); engine = null; caps = null; render();
            }
        };
    }
    return { createPlayer, selectReviewMoments, exerciseLine, starsFor };
});
