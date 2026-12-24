// Reserva de jeroglífics minats per autojoc de Stockfish 19 i verificats amb
// la mateixa prova que el generador de l'app (hieroclosure.js). L'app la fa
// servir com a banc acumulat de nous. No s'edita a mà: es regenera amb
// `node scripts/mine-hieroglyphics.js`.
(function (root) {
    'use strict';
// >>> RESERVA (generat) >>>
const RESERVE = [
 {
  "id": "hgr_6k11q2p2p1pr2bpBp2p4P3P1PP1Q61P5K2R5w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/1q2p2p/1pr2bpB/p2p4/P3P1PP/1Q6/1P5K/2R5 w - - 0 30",
  "sideToMove": "w",
  "line": [
   "b3d5",
   "e7e6",
   "d5c6",
   "b7c6",
   "c1c6"
  ],
  "sanLine": [
   "Qxd5+",
   "e6",
   "Qxc6",
   "Qxc6",
   "Rxc6"
  ],
  "finalType": "fork",
  "difficulty": 55,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b3d5",
  "bestMoveSan": "Qxd5+",
  "solutionMoves": [
   "b3d5",
   "d5c6",
   "c1c6"
  ],
  "replyMoves": [
   "e7e6",
   "b7c6"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/1q2p2p/1pr2bpB/p2p4/P3P1PP/1Q6/1P5K/2R5 w - - 0 30",
   "line": [
    "b3d5",
    "e7e6",
    "d5c6",
    "b7c6",
    "c1c6"
   ],
   "finalFen": "6k1/7p/1pR1pbpB/p7/P3P1PP/8/1P5K/8 b - - 0 32",
   "kind": "material",
   "finalSan": "Rxc6",
   "gain": 5,
   "checkedReplies": 15,
   "checkedAlternatives": 27,
   "explanation": "Rxc6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kg3",
   "alternativeLine": [
    "Kg3",
    "Qxe4",
    "Rc8+",
    "Kf7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -660
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "d5c6",
     "replyUci": "b7c6",
     "square": "c6",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 684
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Primera jugada (Qxd5+): La dama a d5 ataca alhora el rei i la torre. La jugada final (Rxc6) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/1q2p2p/1pr2bpB/p2p4/P3P1PP/1Q6/1P5K/2R5 w - - 0 30",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 55,
  "ratingEstimate": null,
  "pv": [
   "b3d5",
   "e7e6",
   "d5c6",
   "b7c6",
   "c1c6"
  ],
  "evalBefore": 570,
  "publishedAt": 1798153588441
 },
 {
  "id": "hgr_2k3r1B2r1R1pp1p3p12pp42P1n38P1P3PP1R4K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2k3r1/B2r1R1p/p1p3p1/2pp4/2P1n3/8/P1P3PP/1R4K1 w - - 0 22",
  "sideToMove": "w",
  "line": [
   "b1b8",
   "c8c7",
   "f7d7",
   "c7d7",
   "b8g8"
  ],
  "sanLine": [
   "Rb8+",
   "Kc7",
   "Rxd7+",
   "Kxd7",
   "Rxg8"
  ],
  "finalType": "skewer",
  "difficulty": 41,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b1b8",
  "bestMoveSan": "Rb8+",
  "solutionMoves": [
   "b1b8",
   "f7d7",
   "b8g8"
  ],
  "replyMoves": [
   "c8c7",
   "c7d7"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2k3r1/B2r1R1p/p1p3p1/2pp4/2P1n3/8/P1P3PP/1R4K1 w - - 0 22",
   "line": [
    "b1b8",
    "c8c7",
    "f7d7",
    "c7d7",
    "b8g8"
   ],
   "finalFen": "6R1/B2k3p/p1p3p1/2pp4/2P1n3/8/P1P3PP/6K1 b - - 0 24",
   "kind": "material",
   "finalSan": "Rxg8",
   "gain": 4,
   "checkedReplies": 17,
   "checkedAlternatives": 24,
   "explanation": "Rxg8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rb7+",
   "alternativeLine": [
    "Rb7+",
    "Ke6",
    "cxd5+",
    "cxd5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -120
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Primera jugada (Rb8+): La torre a b8 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Rxg8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2k3r1/B2r1R1p/p1p3p1/2pp4/2P1n3/8/P1P3PP/1R4K1 w - - 0 22",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 41,
  "ratingEstimate": null,
  "pv": [
   "b1b8",
   "c8c7",
   "f7d7",
   "c7d7",
   "b8g8"
  ],
  "evalBefore": 526,
  "publishedAt": 1798153464265
 },
 {
  "id": "hgr_r2r45k22p3p1pp2p2pP3P2P1P2BPK12P1bNP14b2",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r2r4/5k2/2p3p1/pp2p2p/P3P2P/1P2BPK1/2P1bNP1/4b2R w - - 0 27",
  "sideToMove": "w",
  "line": [
   "h1e1",
   "b5a4",
   "e1e2",
   "a4b3",
   "c2b3"
  ],
  "sanLine": [
   "Rxe1",
   "bxa4",
   "Rxe2",
   "axb3",
   "cxb3"
  ],
  "finalType": "major_win",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h1e1",
  "bestMoveSan": "Rxe1",
  "solutionMoves": [
   "h1e1",
   "e1e2",
   "c2b3"
  ],
  "replyMoves": [
   "b5a4",
   "a4b3"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r2r4/5k2/2p3p1/pp2p2p/P3P2P/1P2BPK1/2P1bNP1/4b2R w - - 0 27",
   "line": [
    "h1e1",
    "b5a4",
    "e1e2",
    "a4b3",
    "c2b3"
   ],
   "finalFen": "r2r4/5k2/2p3p1/p3p2p/4P2P/1P2BPK1/4RNP1/8 b - - 0 29",
   "kind": "material",
   "finalSan": "cxb3",
   "gain": 5,
   "checkedReplies": 27,
   "checkedAlternatives": 21,
   "explanation": "cxb3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bc1",
   "alternativeLine": [
    "Bc1",
    "a4",
    "Ba3",
    "Rd4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 33
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia guanya material decisiu (5 punts nets).",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r2r4/5k2/2p3p1/pp2p2p/P3P2P/1P2BPK1/2P1bNP1/4b2R w - - 0 27",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "h1e1",
   "b5a4",
   "e1e2",
   "a4b3",
   "c2b3"
  ],
  "evalBefore": 352,
  "publishedAt": 1798153119227
 },
 {
  "fen": "2rr2k1/p6p/3p1pqQ/1p2pP1N/3nP3/8/PPP4P/1K1R2R1 w - - 3 26",
  "solutionMoves": [
   "g1g6",
   "h6g7",
   "h5f6"
  ],
  "replyMoves": [
   "g8f7",
   "f7e8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2rr2k1/p6p/3p1pqQ/1p2pP1N/3nP3/8/PPP4P/1K1R2R1 w - - 3 26",
   "line": [
    "g1g6",
    "g8f7",
    "h6g7",
    "f7e8",
    "h5f6"
   ],
   "finalFen": "2rrk3/p5Qp/3p1NR1/1p2pP2/3nP3/8/PPP4P/1K1R4 b - - 0 28",
   "kind": "mate",
   "finalSan": "Nxf6#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 37,
   "explanation": "Nxf6# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 12853
  },
  "id": "hgr_2rr2k1p6p3p1pqQ1p2pP1N3nP38PPP4P1K1R2R1w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g1g6",
   "g8f7",
   "h6g7",
   "f7e8",
   "h5f6"
  ],
  "sanLine": [
   "Rxg6+",
   "Kf7",
   "Qg7+",
   "Ke8",
   "Nxf6#"
  ],
  "bestMove": "g1g6",
  "bestMoveSan": "Rxg6+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2rr2k1/p6p/3p1pqQ/1p2pP1N/3nP3/8/PPP4P/1K1R2R1 w - - 3 26",
  "sourceMoveNumber": 26,
  "adaptationNote": null,
  "pv": [
   "g1g6",
   "g8f7",
   "h6g7",
   "f7e8",
   "h5f6"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1798138758447
 },
 {
  "fen": "5k2/r1p1r3/5pPp/1P3B2/PK2PB2/5PP1/3R4/3R4 w - - 1 39",
  "solutionMoves": [
   "f4h6",
   "d2d8",
   "d8e8"
  ],
  "replyMoves": [
   "f8g8",
   "e7e8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "5k2/r1p1r3/5pPp/1P3B2/PK2PB2/5PP1/3R4/3R4 w - - 1 39",
   "line": [
    "f4h6",
    "f8g8",
    "d2d8",
    "e7e8",
    "d8e8"
   ],
   "finalFen": "4R1k1/r1p5/5pPB/1P3B2/PK2P3/5PP1/8/3R4 b - - 0 41",
   "kind": "mate",
   "finalSan": "Rxe8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 40,
   "explanation": "Rxe8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 3201
  },
  "id": "hgr_5k2r1p1r35pPp1P3B2PK2PB25PP13R43R4w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "f4h6",
   "f8g8",
   "d2d8",
   "e7e8",
   "d8e8"
  ],
  "sanLine": [
   "Bxh6+",
   "Kg8",
   "Rd8+",
   "Re8",
   "Rxe8#"
  ],
  "bestMove": "f4h6",
  "bestMoveSan": "Bxh6+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "5k2/r1p1r3/5pPp/1P3B2/PK2PB2/5PP1/3R4/3R4 w - - 1 39",
  "sourceMoveNumber": 39,
  "adaptationNote": null,
  "pv": [
   "f4h6",
   "f8g8",
   "d2d8",
   "e7e8",
   "d8e8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1798138699053
 },
 {
  "fen": "5k2/r1p1r2R/5pP1/1P3B2/PK2P3/5PP1/3R4/8 w - - 4 42",
  "solutionMoves": [
   "d2d8",
   "h7f7",
   "d8e8"
  ],
  "replyMoves": [
   "e7e8",
   "f8g8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "5k2/r1p1r2R/5pP1/1P3B2/PK2P3/5PP1/3R4/8 w - - 4 42",
   "line": [
    "d2d8",
    "e7e8",
    "h7f7",
    "f8g8",
    "d8e8"
   ],
   "finalFen": "4R1k1/r1p2R2/5pP1/1P3B2/PK2P3/5PP1/8/8 b - - 0 44",
   "kind": "mate",
   "finalSan": "Rxe8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 39,
   "explanation": "Rxe8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 3155
  },
  "id": "hgr_5k2r1p1r2R5pP11P3B2PK2P35PP13R48w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "d2d8",
   "e7e8",
   "h7f7",
   "f8g8",
   "d8e8"
  ],
  "sanLine": [
   "Rd8+",
   "Re8",
   "Rf7+",
   "Kg8",
   "Rxe8#"
  ],
  "bestMove": "d2d8",
  "bestMoveSan": "Rd8+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "5k2/r1p1r2R/5pP1/1P3B2/PK2P3/5PP1/3R4/8 w - - 4 42",
  "sourceMoveNumber": 42,
  "adaptationNote": null,
  "pv": [
   "d2d8",
   "e7e8",
   "h7f7",
   "f8g8",
   "d8e8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1798138586587
 },
 {
  "id": "hgr_1r2kb1r3b1pN1p1Qp3pqp2p33Rn3P3B31PP2PPP2",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1r2kb1r/3b1pN1/p1Qp3p/qp2p3/3Rn3/P3B3/1PP2PPP/2K2B1R b k - 0 19",
  "sideToMove": "b",
  "line": [
   "f8g7",
   "c6e4",
   "f7f5",
   "e4d5",
   "e5d4"
  ],
  "sanLine": [
   "Bxg7",
   "Qxe4",
   "f5",
   "Qd5",
   "exd4"
  ],
  "finalType": "major_win",
  "difficulty": 39,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f8g7",
  "bestMoveSan": "Bxg7",
  "solutionMoves": [
   "f8g7",
   "f7f5",
   "e5d4"
  ],
  "replyMoves": [
   "c6e4",
   "e4d5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1r2kb1r/3b1pN1/p1Qp3p/qp2p3/3Rn3/P3B3/1PP2PPP/2K2B1R b k - 0 19",
   "line": [
    "f8g7",
    "c6e4",
    "f7f5",
    "e4d5",
    "e5d4"
   ],
   "finalFen": "1r2k2r/3b2b1/p2p3p/qp1Q1p2/3p4/P3B3/1PP2PPP/2K2B1R w k - 0 22",
   "kind": "material",
   "finalSan": "exd4",
   "gain": 4,
   "checkedReplies": 40,
   "checkedAlternatives": 29,
   "explanation": "exd4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rc8",
   "alternativeLine": [
    "Rc8",
    "Rd2",
    "Rc6",
    "Be2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -50
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1r2kb1r/3b1pN1/p1Qp3p/qp2p3/3Rn3/P3B3/1PP2PPP/2K2B1R b k - 0 19",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 39,
  "ratingEstimate": null,
  "pv": [
   "f8g7",
   "c6e4",
   "f7f5",
   "e4d5",
   "e5d4"
  ],
  "evalBefore": 348,
  "publishedAt": 1798121175776
 },
 {
  "id": "hgr_4RQ2p1rB1ppk83n2p18P4P21qPR2PP3K4b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4RQ2/p1rB1ppk/8/3n2p1/8/P4P2/1qPR2PP/3K4 b - - 2 26",
  "sideToMove": "b",
  "line": [
   "d5c3",
   "d1e1",
   "b2c1",
   "e1f2",
   "c1d2"
  ],
  "sanLine": [
   "Nc3+",
   "Ke1",
   "Qc1+",
   "Kf2",
   "Qxd2+"
  ],
  "finalType": "fork",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d5c3",
  "bestMoveSan": "Nc3+",
  "solutionMoves": [
   "d5c3",
   "b2c1",
   "c1d2"
  ],
  "replyMoves": [
   "d1e1",
   "e1f2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4RQ2/p1rB1ppk/8/3n2p1/8/P4P2/1qPR2PP/3K4 b - - 2 26",
   "line": [
    "d5c3",
    "d1e1",
    "b2c1",
    "e1f2",
    "c1d2"
   ],
   "finalFen": "4RQ2/p1rB1ppk/8/6p1/8/P1n2P2/2Pq1KPP/8 w - - 0 29",
   "kind": "material",
   "finalSan": "Qxd2+",
   "gain": 5,
   "checkedReplies": 4,
   "checkedAlternatives": 32,
   "explanation": "Qxd2+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ne4+",
   "alternativeLine": [
    "Ne4+",
    "Rxe4",
    "Qxd2+",
    "Kg3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -5
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "skewer",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "La dama a d2 ataca alhora el rei i l'alfil.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4RQ2/p1rB1ppk/8/3n2p1/8/P4P2/1qPR2PP/3K4 b - - 2 26",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "d5c3",
   "d1e1",
   "b2c1",
   "e1f2",
   "c1d2"
  ],
  "evalBefore": 406,
  "publishedAt": 1798120739514
 },
 {
  "id": "hgr_3rR1k1p2N1p1p1pp55p21bP51P5PP4PP15K2b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3rR1k1/p2N1p1p/1pp5/5p2/1bP5/1P5P/P4PP1/5K2 b - - 4 27",
  "sideToMove": "b",
  "line": [
   "d8e8",
   "d7f6",
   "g8f8",
   "f6e8",
   "f8e8"
  ],
  "sanLine": [
   "Rxe8",
   "Nf6+",
   "Kf8",
   "Nxe8",
   "Kxe8"
  ],
  "finalType": "major_win",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d8e8",
  "bestMoveSan": "Rxe8",
  "solutionMoves": [
   "d8e8",
   "g8f8",
   "f8e8"
  ],
  "replyMoves": [
   "d7f6",
   "f6e8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3rR1k1/p2N1p1p/1pp5/5p2/1bP5/1P5P/P4PP1/5K2 b - - 4 27",
   "line": [
    "d8e8",
    "d7f6",
    "g8f8",
    "f6e8",
    "f8e8"
   ],
   "finalFen": "4k3/p4p1p/1pp5/5p2/1bP5/1P5P/P4PP1/5K2 w - - 0 30",
   "kind": "material",
   "finalSan": "Kxe8",
   "gain": 3,
   "checkedReplies": 10,
   "checkedAlternatives": 18,
   "explanation": "Kxe8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ke7",
   "alternativeLine": [
    "Ke7",
    "Ng7",
    "Kf6",
    "Nh5+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 48
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3rR1k1/p2N1p1p/1pp5/5p2/1bP5/1P5P/P4PP1/5K2 b - - 4 27",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "d8e8",
   "d7f6",
   "g8f8",
   "f6e8",
   "f8e8"
  ],
  "evalBefore": 397,
  "publishedAt": 1798120716772
 },
 {
  "id": "hgr_r1b1r1k1ppb2ppp6n13qN2Q5B22PB3PPP3PP1R3R",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1b1r1k1/ppb2ppp/6n1/3qN2Q/5B2/2PB3P/PP3PP1/R3R1K1 b - - 2 19",
  "sideToMove": "b",
  "line": [
   "d5g2",
   "g1g2",
   "g6f4",
   "g2g1",
   "f4h5"
  ],
  "sanLine": [
   "Qxg2+",
   "Kxg2",
   "Nxf4+",
   "Kg1",
   "Nxh5"
  ],
  "finalType": "fork",
  "difficulty": 60,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d5g2",
  "bestMoveSan": "Qxg2+",
  "solutionMoves": [
   "d5g2",
   "g6f4",
   "f4h5"
  ],
  "replyMoves": [
   "g1g2",
   "g2g1"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1b1r1k1/ppb2ppp/6n1/3qN2Q/5B2/2PB3P/PP3PP1/R3R1K1 b - - 2 19",
   "line": [
    "d5g2",
    "g1g2",
    "g6f4",
    "g2g1",
    "f4h5"
   ],
   "finalFen": "r1b1r1k1/ppb2ppp/8/4N2n/8/2PB3P/PP3P2/R3R1K1 w - - 0 22",
   "kind": "material",
   "finalSan": "Nxh5",
   "gain": 3,
   "checkedReplies": 40,
   "checkedAlternatives": 35,
   "explanation": "Nxh5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "g6",
   "alternativeLine": [
    "g6",
    "Qh6",
    "Rxe5",
    "Rxe5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -392
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "q",
     "offerUci": "d5g2",
     "replyUci": "g1g2",
     "square": "g2",
     "loss": 8,
     "kingInCheck": false,
     "checkedDefenses": 1,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 622
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nxf4+): El cavall a f4 ataca alhora la dama i el rei i l'alfil. La jugada final (Nxh5) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1b1r1k1/ppb2ppp/6n1/3qN2Q/5B2/2PB3P/PP3PP1/R3R1K1 b - - 2 19",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 60,
  "ratingEstimate": null,
  "pv": [
   "d5g2",
   "g1g2",
   "g6f4",
   "g2g1",
   "f4h5"
  ],
  "evalBefore": 643,
  "publishedAt": 1798066990222
 },
 {
  "id": "hgr_r1b1k2r1p2bpppp1n1pn21Q62NP1B25N2PP3PPPR",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1b1k2r/1p2bppp/p1n1pn2/1Q6/2NP1B2/5N2/PP3PPP/R4RK1 b kq - 0 12",
  "sideToMove": "b",
  "line": [
   "a6b5",
   "c4b6",
   "f6d5",
   "b6a8",
   "d5f4"
  ],
  "sanLine": [
   "axb5",
   "Nb6",
   "Nd5",
   "Nxa8",
   "Nxf4"
  ],
  "finalType": "major_win",
  "difficulty": 38,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a6b5",
  "bestMoveSan": "axb5",
  "solutionMoves": [
   "a6b5",
   "f6d5",
   "d5f4"
  ],
  "replyMoves": [
   "c4b6",
   "b6a8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1b1k2r/1p2bppp/p1n1pn2/1Q6/2NP1B2/5N2/PP3PPP/R4RK1 b kq - 0 12",
   "line": [
    "a6b5",
    "c4b6",
    "f6d5",
    "b6a8",
    "d5f4"
   ],
   "finalFen": "N1b1k2r/1p2bppp/2n1p3/1p6/3P1n2/5N2/PP3PPP/R4RK1 w k - 0 15",
   "kind": "material",
   "finalSan": "Nxf4",
   "gain": 7,
   "checkedReplies": 25,
   "checkedAlternatives": 38,
   "explanation": "Nxf4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 7 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bd8",
   "alternativeLine": [
    "Bd8",
    "Bg3",
    "b6",
    "b4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 75
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 7 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1b1k2r/1p2bppp/p1n1pn2/1Q6/2NP1B2/5N2/PP3PPP/R4RK1 b kq - 0 12",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 38,
  "ratingEstimate": null,
  "pv": [
   "a6b5",
   "c4b6",
   "f6d5",
   "b6a8",
   "d5f4"
  ],
  "evalBefore": 407,
  "publishedAt": 1798066858325
 },
 {
  "id": "hgr_4R35p1k6pp7P5PK13QP36P14q2rb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4R3/5p1k/6pp/7P/5PK1/3QP3/6P1/4q2r b - - 4 36",
  "sideToMove": "b",
  "line": [
   "f7f5",
   "g4f3",
   "h1f1",
   "d3f1",
   "e1f1"
  ],
  "sanLine": [
   "f5+",
   "Kf3",
   "Rf1+",
   "Qxf1",
   "Qxf1+"
  ],
  "finalType": "skewer",
  "difficulty": 51,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f7f5",
  "bestMoveSan": "f5+",
  "solutionMoves": [
   "f7f5",
   "h1f1",
   "e1f1"
  ],
  "replyMoves": [
   "g4f3",
   "d3f1"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4R3/5p1k/6pp/7P/5PK1/3QP3/6P1/4q2r b - - 4 36",
   "line": [
    "f7f5",
    "g4f3",
    "h1f1",
    "d3f1",
    "e1f1"
   ],
   "finalFen": "4R3/7k/6pp/5p1P/5P2/4PK2/6P1/5q2 w - - 0 39",
   "kind": "material",
   "finalSan": "Qxf1+",
   "gain": 4,
   "checkedReplies": 1,
   "checkedAlternatives": 16,
   "explanation": "Qxf1+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qb4",
   "alternativeLine": [
    "Qb4",
    "hxg6+",
    "Kxg6",
    "Qa6+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -931
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "h1f1",
     "replyUci": "d3f1",
     "square": "f1",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 1,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 688
    }
   ]
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "La dama a f1 fa una enfilada: el rei s'ha d'apartar i deixa al descobert el peó.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4R3/5p1k/6pp/7P/5PK1/3QP3/6P1/4q2r b - - 4 36",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 51,
  "ratingEstimate": null,
  "pv": [
   "f7f5",
   "g4f3",
   "h1f1",
   "d3f1",
   "e1f1"
  ],
  "evalBefore": 530,
  "publishedAt": 1798066819772
 },
 {
  "fen": "r2k3r/2R1R3/4b2p/8/1p5B/pP6/P1P4P/2K5 w - - 2 37",
  "solutionMoves": [
   "e7h7",
   "h7h8",
   "h8g8"
  ],
  "replyMoves": [
   "d8e8",
   "e6g8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "r2k3r/2R1R3/4b2p/8/1p5B/pP6/P1P4P/2K5 w - - 2 37",
   "line": [
    "e7h7",
    "d8e8",
    "h7h8",
    "e6g8",
    "h8g8"
   ],
   "finalFen": "r3k1R1/2R5/7p/8/1p5B/pP6/P1P4P/2K5 b - - 0 39",
   "kind": "mate",
   "finalSan": "Rxg8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 24,
   "explanation": "Rxg8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 18263
  },
  "id": "hgr_r2k3r2R1R34b2p81p5BpP6P1P4P2K5w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "e7h7",
   "d8e8",
   "h7h8",
   "e6g8",
   "h8g8"
  ],
  "sanLine": [
   "Rh7+",
   "Ke8",
   "Rxh8+",
   "Bg8",
   "Rxg8#"
  ],
  "bestMove": "e7h7",
  "bestMoveSan": "Rh7+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "r2k3r/2R1R3/4b2p/8/1p5B/pP6/P1P4P/2K5 w - - 2 37",
  "sourceMoveNumber": 37,
  "adaptationNote": null,
  "pv": [
   "e7h7",
   "d8e8",
   "h7h8",
   "e6g8",
   "h8g8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1798053046277
 },
 {
  "id": "hgr_3Q2R187b5k25pp16P13K42r5b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3Q2R1/8/7b/5k2/5pp1/6P1/3K4/2r5 b - - 2 46",
  "sideToMove": "b",
  "line": [
   "f4f3",
   "d2d3",
   "c1d1",
   "d3c2",
   "d1d8"
  ],
  "sanLine": [
   "f3+",
   "Kd3",
   "Rd1+",
   "Kc2",
   "Rxd8"
  ],
  "finalType": "skewer",
  "difficulty": 41,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f4f3",
  "bestMoveSan": "f3+",
  "solutionMoves": [
   "f4f3",
   "c1d1",
   "d1d8"
  ],
  "replyMoves": [
   "d2d3",
   "d3c2"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3Q2R1/8/7b/5k2/5pp1/6P1/3K4/2r5 b - - 2 46",
   "line": [
    "f4f3",
    "d2d3",
    "c1d1",
    "d3c2",
    "d1d8"
   ],
   "finalFen": "3r2R1/8/7b/5k2/6p1/5pP1/2K5/8 w - - 0 49",
   "kind": "material",
   "finalSan": "Rxd8",
   "gain": 4,
   "checkedReplies": 12,
   "checkedAlternatives": 24,
   "explanation": "Rxd8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rc1+",
   "alternativeLine": [
    "Rc1+",
    "Kb3",
    "Rb1+",
    "Ka2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -769
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rd1+): La torre a d1 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Rxd8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3Q2R1/8/7b/5k2/5pp1/6P1/3K4/2r5 b - - 2 46",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 41,
  "ratingEstimate": null,
  "pv": [
   "f4f3",
   "d2d3",
   "c1d1",
   "d3c2",
   "d1d8"
  ],
  "evalBefore": 604,
  "publishedAt": 1798034079337
 },
 {
  "id": "hgr_1r1r44k1pp4p33P4Rb61PN1P33K1P1P7Rb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1r1r4/4k1pp/4p3/3P4/Rb6/1PN1P3/3K1P1P/7R b - - 5 30",
  "sideToMove": "b",
  "line": [
   "d8d5",
   "d2c2",
   "d5c5",
   "a4b4",
   "b8b4"
  ],
  "sanLine": [
   "Rxd5+",
   "Kc2",
   "Rc5",
   "Rxb4",
   "Rxb4"
  ],
  "finalType": "major_win",
  "difficulty": 37,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d8d5",
  "bestMoveSan": "Rxd5+",
  "solutionMoves": [
   "d8d5",
   "d5c5",
   "b8b4"
  ],
  "replyMoves": [
   "d2c2",
   "a4b4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1r1r4/4k1pp/4p3/3P4/Rb6/1PN1P3/3K1P1P/7R b - - 5 30",
   "line": [
    "d8d5",
    "d2c2",
    "d5c5",
    "a4b4",
    "b8b4"
   ],
   "finalFen": "8/4k1pp/4p3/2r5/1r6/1PN1P3/2K2P1P/7R w - - 0 33",
   "kind": "material",
   "finalSan": "Rxb4",
   "gain": 3,
   "checkedReplies": 18,
   "checkedAlternatives": 34,
   "explanation": "Rxb4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rbc8",
   "alternativeLine": [
    "Rbc8",
    "Rc4",
    "Rxc4",
    "bxc4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -577
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1r1r4/4k1pp/4p3/3P4/Rb6/1PN1P3/3K1P1P/7R b - - 5 30",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 37,
  "ratingEstimate": null,
  "pv": [
   "d8d5",
   "d2c2",
   "d5c5",
   "a4b4",
   "b8b4"
  ],
  "evalBefore": 341,
  "publishedAt": 1798034036661
 },
 {
  "id": "hgr_2k2rr1pp3Q1p4p34q1P12P54PN1PP3BP25K1Rb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2k2rr1/pp3Q1p/4p3/4q1P1/2P5/4PN1P/P3BP2/5K1R b - - 3 26",
  "sideToMove": "b",
  "line": [
   "e5a1",
   "f1g2",
   "a1h1",
   "g2h1",
   "f8f7"
  ],
  "sanLine": [
   "Qa1+",
   "Kg2",
   "Qxh1+",
   "Kxh1",
   "Rxf7"
  ],
  "finalType": "major_win",
  "difficulty": 54,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e5a1",
  "bestMoveSan": "Qa1+",
  "solutionMoves": [
   "e5a1",
   "a1h1",
   "f8f7"
  ],
  "replyMoves": [
   "f1g2",
   "g2h1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2k2rr1/pp3Q1p/4p3/4q1P1/2P5/4PN1P/P3BP2/5K1R b - - 3 26",
   "line": [
    "e5a1",
    "f1g2",
    "a1h1",
    "g2h1",
    "f8f7"
   ],
   "finalFen": "2k3r1/pp3r1p/4p3/6P1/2P5/4PN1P/P3BP2/7K w - - 0 29",
   "kind": "material",
   "finalSan": "Rxf7",
   "gain": 5,
   "checkedReplies": 19,
   "checkedAlternatives": 15,
   "explanation": "Rxf7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kb8",
   "alternativeLine": [
    "Kb8",
    "Qxh7",
    "Rh8",
    "Qe4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1041
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "a1h1",
     "replyUci": "g2h1",
     "square": "h1",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 357
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2k2rr1/pp3Q1p/4p3/4q1P1/2P5/4PN1P/P3BP2/5K1R b - - 3 26",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 54,
  "ratingEstimate": null,
  "pv": [
   "e5a1",
   "f1g2",
   "a1h1",
   "g2h1",
   "f8f7"
  ],
  "evalBefore": 309,
  "publishedAt": 1798034016788
 },
 {
  "id": "hgr_4Qnk1p71p4p12pP2K12P1N31P6P6q8b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4Qnk1/p7/1p4p1/2pP2K1/2P1N3/1P6/P6q/8 b - - 8 41",
  "sideToMove": "b",
  "line": [
   "h2h5",
   "g5f4",
   "g6g5",
   "f4f5",
   "h5e8"
  ],
  "sanLine": [
   "Qh5+",
   "Kf4",
   "g5+",
   "Kf5",
   "Qxe8"
  ],
  "finalType": "discovery",
  "difficulty": 41,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h2h5",
  "bestMoveSan": "Qh5+",
  "solutionMoves": [
   "h2h5",
   "g6g5",
   "h5e8"
  ],
  "replyMoves": [
   "g5f4",
   "f4f5"
  ],
  "theme": "discovery",
  "tacticKind": "descoberta",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4Qnk1/p7/1p4p1/2pP2K1/2P1N3/1P6/P6q/8 b - - 8 41",
   "line": [
    "h2h5",
    "g5f4",
    "g6g5",
    "f4f5",
    "h5e8"
   ],
   "finalFen": "4qnk1/p7/1p6/2pP1Kp1/2P1N3/1P6/P7/8 w - - 0 44",
   "kind": "material",
   "finalSan": "Qxe8",
   "gain": 8,
   "checkedReplies": 15,
   "checkedAlternatives": 20,
   "explanation": "Qxe8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 8 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qf3+",
   "alternativeLine": [
    "Qf3+",
    "Kxg5",
    "Qg2+",
    "Kf6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -282
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "discovery",
  "finalMotifs": [
   "discovery",
   "major_win"
  ],
  "finalMotifLabel": "descoberta",
  "finalMotifReason": "Segona jugada (g5+): En moure a g5 es destapa un atac de la dama sobre la dama. La jugada final (Qxe8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4Qnk1/p7/1p4p1/2pP2K1/2P1N3/1P6/P6q/8 b - - 8 41",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 41,
  "ratingEstimate": null,
  "pv": [
   "h2h5",
   "g5f4",
   "g6g5",
   "f4f5",
   "h5e8"
  ],
  "evalBefore": 488,
  "publishedAt": 1797981288422
 },
 {
  "id": "hgr_4Qnk1p71p4p12pP2K12P1N31P6P3q38b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4Qnk1/p7/1p4p1/2pP2K1/2P1N3/1P6/P3q3/8 b - - 14 44",
  "sideToMove": "b",
  "line": [
   "e2h5",
   "g5f4",
   "g6g5",
   "f4f5",
   "h5e8"
  ],
  "sanLine": [
   "Qh5+",
   "Kf4",
   "g5+",
   "Kf5",
   "Qxe8"
  ],
  "finalType": "discovery",
  "difficulty": 41,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e2h5",
  "bestMoveSan": "Qh5+",
  "solutionMoves": [
   "e2h5",
   "g6g5",
   "h5e8"
  ],
  "replyMoves": [
   "g5f4",
   "f4f5"
  ],
  "theme": "discovery",
  "tacticKind": "descoberta",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4Qnk1/p7/1p4p1/2pP2K1/2P1N3/1P6/P3q3/8 b - - 14 44",
   "line": [
    "e2h5",
    "g5f4",
    "g6g5",
    "f4f5",
    "h5e8"
   ],
   "finalFen": "4qnk1/p7/1p6/2pP1Kp1/2P1N3/1P6/P7/8 w - - 0 47",
   "kind": "material",
   "finalSan": "Qxe8",
   "gain": 8,
   "checkedReplies": 15,
   "checkedAlternatives": 20,
   "explanation": "Qxe8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 8 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qh7+",
   "alternativeLine": [
    "Qh7+",
    "Kxg5",
    "Qg7+",
    "Kf4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -244
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "discovery",
  "finalMotifs": [
   "discovery",
   "major_win"
  ],
  "finalMotifLabel": "descoberta",
  "finalMotifReason": "Segona jugada (g5+): En moure a g5 es destapa un atac de la dama sobre la dama. La jugada final (Qxe8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4Qnk1/p7/1p4p1/2pP2K1/2P1N3/1P6/P3q3/8 b - - 14 44",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 41,
  "ratingEstimate": null,
  "pv": [
   "e2h5",
   "g5f4",
   "g6g5",
   "f4f5",
   "h5e8"
  ],
  "evalBefore": 433,
  "publishedAt": 1797981287526
 },
 {
  "id": "hgr_1n3rk11r3pp11p2p1q16N11P1b47R2Q2PPP2B2RK",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1n3rk1/1r3pp1/1p2p1q1/6N1/1P1b4/7R/2Q2PPP/2B2RK1 w - - 5 23",
  "sideToMove": "w",
  "line": [
   "c2g6",
   "f7g6",
   "g5e6",
   "d4f6",
   "e6f8"
  ],
  "sanLine": [
   "Qxg6",
   "fxg6",
   "Nxe6",
   "Bf6",
   "Nxf8"
  ],
  "finalType": "fork",
  "difficulty": 37,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c2g6",
  "bestMoveSan": "Qxg6",
  "solutionMoves": [
   "c2g6",
   "g5e6",
   "e6f8"
  ],
  "replyMoves": [
   "f7g6",
   "d4f6"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1n3rk1/1r3pp1/1p2p1q1/6N1/1P1b4/7R/2Q2PPP/2B2RK1 w - - 5 23",
   "line": [
    "c2g6",
    "f7g6",
    "g5e6",
    "d4f6",
    "e6f8"
   ],
   "finalFen": "1n3Nk1/1r4p1/1p3bp1/8/1P6/7R/5PPP/2B2RK1 b - - 0 25",
   "kind": "material",
   "finalSan": "Nxf8",
   "gain": 3,
   "checkedReplies": 21,
   "checkedAlternatives": 34,
   "explanation": "Nxf8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nf4",
   "alternativeLine": [
    "Nf4",
    "Kf7",
    "Nd5",
    "Nd7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 121
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nxe6): El cavall a e6 ataca alhora la torre i l'alfil. La jugada final (Nxf8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1n3rk1/1r3pp1/1p2p1q1/6N1/1P1b4/7R/2Q2PPP/2B2RK1 w - - 5 23",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 37,
  "ratingEstimate": null,
  "pv": [
   "c2g6",
   "f7g6",
   "g5e6",
   "d4f6",
   "e6f8"
  ],
  "evalBefore": 542,
  "publishedAt": 1797981195981
 },
 {
  "fen": "6k1/5p1p/8/P7/1P6/4P1p1/r7/1K6 b - - 1 39",
  "solutionMoves": [
   "a2f2",
   "g3g2",
   "g2g1q"
  ],
  "replyMoves": [
   "a5a6",
   "a6a7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6k1/5p1p/8/P7/1P6/4P1p1/r7/1K6 b - - 1 39",
   "line": [
    "a2f2",
    "a5a6",
    "g3g2",
    "a6a7",
    "g2g1q"
   ],
   "finalFen": "6k1/P4p1p/8/8/1P6/4P3/5r2/1K4q1 w - - 0 42",
   "kind": "mate",
   "finalSan": "g1=Q#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 18,
   "explanation": "g1=Q# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 4564
  },
  "id": "hgr_6k15p1p8P71P64P1p1r71K6b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "a2f2",
   "a5a6",
   "g3g2",
   "a6a7",
   "g2g1q"
  ],
  "sanLine": [
   "Rf2",
   "a6",
   "g2",
   "a7",
   "g1=Q#"
  ],
  "bestMove": "a2f2",
  "bestMoveSan": "Rf2",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6k1/5p1p/8/P7/1P6/4P1p1/r7/1K6 b - - 1 39",
  "sourceMoveNumber": 39,
  "adaptationNote": null,
  "pv": [
   "a2f2",
   "a5a6",
   "g3g2",
   "a6a7",
   "g2g1q"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797967837001
 },
 {
  "fen": "k2rR3/5p1n/3B2p1/P1R4p/1P5P/2P2PP1/2K5/8 w - - 3 45",
  "solutionMoves": [
   "e8d8",
   "b4b5",
   "c5c7"
  ],
  "replyMoves": [
   "a8b7",
   "b7a7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "k2rR3/5p1n/3B2p1/P1R4p/1P5P/2P2PP1/2K5/8 w - - 3 45",
   "line": [
    "e8d8",
    "a8b7",
    "b4b5",
    "b7a7",
    "c5c7"
   ],
   "finalFen": "3R4/k1R2p1n/3B2p1/PP5p/7P/2P2PP1/2K5/8 b - - 2 47",
   "kind": "mate",
   "finalSan": "Rc7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 38,
   "explanation": "Rc7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 13366
  },
  "id": "hgr_k2rR35p1n3B2p1P1R4p1P5P2P2PP12K58w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "e8d8",
   "a8b7",
   "b4b5",
   "b7a7",
   "c5c7"
  ],
  "sanLine": [
   "Rxd8+",
   "Kb7",
   "b5",
   "Ka7",
   "Rc7#"
  ],
  "bestMove": "e8d8",
  "bestMoveSan": "Rxd8+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "k2rR3/5p1n/3B2p1/P1R4p/1P5P/2P2PP1/2K5/8 w - - 3 45",
  "sourceMoveNumber": 45,
  "adaptationNote": null,
  "pv": [
   "e8d8",
   "a8b7",
   "b4b5",
   "b7a7",
   "c5c7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797967833461
 },
 {
  "fen": "8/kr2Rp1n/2RB2p1/P6p/7P/2P2PP1/2K5/8 w - - 2 48",
  "solutionMoves": [
   "d6c5",
   "c6c8",
   "e7a7"
  ],
  "replyMoves": [
   "a7a8",
   "b7b8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/kr2Rp1n/2RB2p1/P6p/7P/2P2PP1/2K5/8 w - - 2 48",
   "line": [
    "d6c5",
    "a7a8",
    "c6c8",
    "b7b8",
    "e7a7"
   ],
   "finalFen": "krR5/R4p1n/6p1/P1B4p/7P/2P2PP1/2K5/8 b - - 7 50",
   "kind": "mate",
   "finalSan": "Ra7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 31,
   "explanation": "Ra7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 8053
  },
  "id": "hgr_8kr2Rp1n2RB2p1P6p7P2P2PP12K58w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "d6c5",
   "a7a8",
   "c6c8",
   "b7b8",
   "e7a7"
  ],
  "sanLine": [
   "Bc5+",
   "Ka8",
   "Rc8+",
   "Rb8",
   "Ra7#"
  ],
  "bestMove": "d6c5",
  "bestMoveSan": "Bc5+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/kr2Rp1n/2RB2p1/P6p/7P/2P2PP1/2K5/8 w - - 2 48",
  "sourceMoveNumber": 48,
  "adaptationNote": null,
  "pv": [
   "d6c5",
   "a7a8",
   "c6c8",
   "b7b8",
   "e7a7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797967700572
 },
 {
  "id": "hgr_2R3nkpr3ppp81n686P14PP1P5RK1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2R3nk/pr3ppp/8/1n6/8/6P1/4PP1P/5RK1 w - - 4 27",
  "sideToMove": "w",
  "line": [
   "f1d1",
   "h7h6",
   "d1d8",
   "h8h7",
   "d8g8"
  ],
  "sanLine": [
   "Rd1",
   "h6",
   "Rdd8",
   "Kh7",
   "Rxg8"
  ],
  "finalType": "pin",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f1d1",
  "bestMoveSan": "Rd1",
  "solutionMoves": [
   "f1d1",
   "d1d8",
   "d8g8"
  ],
  "replyMoves": [
   "h7h6",
   "h8h7"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2R3nk/pr3ppp/8/1n6/8/6P1/4PP1P/5RK1 w - - 4 27",
   "line": [
    "f1d1",
    "h7h6",
    "d1d8",
    "h8h7",
    "d8g8"
   ],
   "finalFen": "2R3R1/pr3ppk/7p/1n6/8/6P1/4PP1P/6K1 b - - 0 29",
   "kind": "material",
   "finalSan": "Rxg8",
   "gain": 3,
   "checkedReplies": 18,
   "checkedAlternatives": 28,
   "explanation": "Rxg8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rb8",
   "alternativeLine": [
    "Rb8",
    "Rxb8",
    "Rxb8",
    "Nd6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "Segona jugada (Rdd8): La torre a d8 clava el cavall contra el rei. La jugada final (Rxg8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2R3nk/pr3ppp/8/1n6/8/6P1/4PP1P/5RK1 w - - 4 27",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "f1d1",
   "h7h6",
   "d1d8",
   "h8h7",
   "d8g8"
  ],
  "evalBefore": 403,
  "publishedAt": 1797948625941
 },
 {
  "id": "hgr_3r3kp1R1R31p5P83qPp285PP14K3w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3r3k/p1R1R3/1p5P/8/3qPp2/8/5PP1/4K3 w - - 0 34",
  "sideToMove": "w",
  "line": [
   "e7h7",
   "h8g8",
   "c7g7",
   "d4g7",
   "h7g7"
  ],
  "sanLine": [
   "Rh7+",
   "Kg8",
   "Rcg7+",
   "Qxg7",
   "Rxg7+"
  ],
  "finalType": "major_win",
  "difficulty": 50,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e7h7",
  "bestMoveSan": "Rh7+",
  "solutionMoves": [
   "e7h7",
   "c7g7",
   "h7g7"
  ],
  "replyMoves": [
   "h8g8",
   "d4g7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3r3k/p1R1R3/1p5P/8/3qPp2/8/5PP1/4K3 w - - 0 34",
   "line": [
    "e7h7",
    "h8g8",
    "c7g7",
    "d4g7",
    "h7g7"
   ],
   "finalFen": "3r2k1/p5R1/1p5P/8/4Pp2/8/5PP1/4K3 b - - 0 36",
   "kind": "material",
   "finalSan": "Rxg7+",
   "gain": 4,
   "checkedReplies": 2,
   "checkedAlternatives": 8,
   "explanation": "Rxg7+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "hxg7",
   "alternativeLine": [
    "hxg7",
    "Kxh7",
    "Ke2",
    "f3+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -791
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "c7g7",
     "replyUci": "d4g7",
     "square": "g7",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 499
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3r3k/p1R1R3/1p5P/8/3qPp2/8/5PP1/4K3 w - - 0 34",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 50,
  "ratingEstimate": null,
  "pv": [
   "e7h7",
   "h8g8",
   "c7g7",
   "d4g7",
   "h7g7"
  ],
  "evalBefore": 389,
  "publishedAt": 1797948512302
 },
 {
  "id": "hgr_3R41r4pn2N2k1p5P21p4PP6K188w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3R4/1r4pn/2N2k1p/5P2/1p4PP/6K1/8/8 w - - 0 51",
  "sideToMove": "w",
  "line": [
   "d8d6",
   "f6f7",
   "c6d8",
   "f7e7",
   "d8b7"
  ],
  "sanLine": [
   "Rd6+",
   "Kf7",
   "Nd8+",
   "Ke7",
   "Nxb7"
  ],
  "finalType": "fork",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d8d6",
  "bestMoveSan": "Rd6+",
  "solutionMoves": [
   "d8d6",
   "c6d8",
   "d8b7"
  ],
  "replyMoves": [
   "f6f7",
   "f7e7"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3R4/1r4pn/2N2k1p/5P2/1p4PP/6K1/8/8 w - - 0 51",
   "line": [
    "d8d6",
    "f6f7",
    "c6d8",
    "f7e7",
    "d8b7"
   ],
   "finalFen": "8/1N2k1pn/3R3p/5P2/1p4PP/6K1/8/8 b - - 0 53",
   "kind": "material",
   "finalSan": "Nxb7",
   "gain": 5,
   "checkedReplies": 10,
   "checkedAlternatives": 25,
   "explanation": "Nxb7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rd4",
   "alternativeLine": [
    "Rd4",
    "Rc7",
    "Ne6",
    "Rc3+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 14
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nd8+): El cavall a d8 ataca alhora el rei i la torre. La jugada final (Nxb7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3R4/1r4pn/2N2k1p/5P2/1p4PP/6K1/8/8 w - - 0 51",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "d8d6",
   "f6f7",
   "c6d8",
   "f7e7",
   "d8b7"
  ],
  "evalBefore": 489,
  "publishedAt": 1797948504983
 },
 {
  "id": "hgr_2r1b2k5p1Pp3pQp13pP35P1Pq1pB4P1P51K3RR1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2r1b2k/5p1P/p3pQp1/3pP3/5P1P/q1pB4/P1P5/1K3RR1 b - - 2 39",
  "sideToMove": "b",
  "line": [
   "h8h7",
   "d3g6",
   "f7g6",
   "f6e7",
   "a3e7"
  ],
  "sanLine": [
   "Kxh7",
   "Bxg6+",
   "fxg6",
   "Qe7+",
   "Qxe7"
  ],
  "finalType": "major_win",
  "difficulty": 32,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h8h7",
  "bestMoveSan": "Kxh7",
  "solutionMoves": [
   "h8h7",
   "f7g6",
   "a3e7"
  ],
  "replyMoves": [
   "d3g6",
   "f6e7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2r1b2k/5p1P/p3pQp1/3pP3/5P1P/q1pB4/P1P5/1K3RR1 b - - 2 39",
   "line": [
    "h8h7",
    "d3g6",
    "f7g6",
    "f6e7",
    "a3e7"
   ],
   "finalFen": "2r1b3/4q2k/p3p1p1/3pP3/5P1P/2p5/P1P5/1K3RR1 w - - 0 42",
   "kind": "material",
   "finalSan": "Qxe7",
   "gain": 11,
   "checkedReplies": 17,
   "checkedAlternatives": 4,
   "explanation": "Qxe7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 11 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kg8",
   "alternativeLine": [
    "Kg8",
    "Qxa3",
    "Rc7",
    "Ka1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -975
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 12 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2r1b2k/5p1P/p3pQp1/3pP3/5P1P/q1pB4/P1P5/1K3RR1 b - - 2 39",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 32,
  "ratingEstimate": null,
  "pv": [
   "h8h7",
   "d3g6",
   "f7g6",
   "f6e7",
   "a3e7"
  ],
  "evalBefore": 718,
  "publishedAt": 1797900348845
 },
 {
  "id": "hgr_r2q45rk1p1n1Q31p63PpBP1P3Pp21P65RK1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r2q4/5rk1/p1n1Q3/1p6/3PpBP1/P3Pp2/1P6/5RK1 w - - 0 32",
  "sideToMove": "w",
  "line": [
   "f4h6",
   "g7g8",
   "e6g6",
   "g8h8",
   "g6f7"
  ],
  "sanLine": [
   "Bh6+",
   "Kg8",
   "Qg6+",
   "Kh8",
   "Qxf7"
  ],
  "finalType": "fork",
  "difficulty": 37,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f4h6",
  "bestMoveSan": "Bh6+",
  "solutionMoves": [
   "f4h6",
   "e6g6",
   "g6f7"
  ],
  "replyMoves": [
   "g7g8",
   "g8h8"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r2q4/5rk1/p1n1Q3/1p6/3PpBP1/P3Pp2/1P6/5RK1 w - - 0 32",
   "line": [
    "f4h6",
    "g7g8",
    "e6g6",
    "g8h8",
    "g6f7"
   ],
   "finalFen": "r2q3k/5Q2/p1n4B/1p6/3Pp1P1/P3Pp2/1P6/5RK1 b - - 0 34",
   "kind": "material",
   "finalSan": "Qxf7",
   "gain": 4,
   "checkedReplies": 29,
   "checkedAlternatives": 30,
   "explanation": "Qxf7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bg5",
   "alternativeLine": [
    "Bg5",
    "Qg8",
    "Bf6+",
    "Rxf6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -142
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qg6+): La dama a g6 ataca alhora la torre i el cavall i el rei. La jugada final (Qxf7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r2q4/5rk1/p1n1Q3/1p6/3PpBP1/P3Pp2/1P6/5RK1 w - - 0 32",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 37,
  "ratingEstimate": null,
  "pv": [
   "f4h6",
   "g7g8",
   "e6g6",
   "g8h8",
   "g6f7"
  ],
  "evalBefore": 437,
  "publishedAt": 1797900155720
 },
 {
  "id": "hgr_r2q45Q2p1n4k1p63Pp1P1P3Pp21P65RK1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r2q4/5Q2/p1n4k/1p6/3Pp1P1/P3Pp2/1P6/5RK1 w - - 0 34",
  "sideToMove": "w",
  "line": [
   "f1f2",
   "d8h4",
   "f2h2",
   "h4h2",
   "g1h2"
  ],
  "sanLine": [
   "Rf2",
   "Qh4",
   "Rh2",
   "Qxh2+",
   "Kxh2"
  ],
  "finalType": "major_win",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f1f2",
  "bestMoveSan": "Rf2",
  "solutionMoves": [
   "f1f2",
   "f2h2",
   "g1h2"
  ],
  "replyMoves": [
   "d8h4",
   "h4h2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r2q4/5Q2/p1n4k/1p6/3Pp1P1/P3Pp2/1P6/5RK1 w - - 0 34",
   "line": [
    "f1f2",
    "d8h4",
    "f2h2",
    "h4h2",
    "g1h2"
   ],
   "finalFen": "r7/5Q2/p1n4k/1p6/3Pp1P1/P3Pp2/1P5K/8 b - - 0 36",
   "kind": "material",
   "finalSan": "Kxh2",
   "gain": 3,
   "checkedReplies": 20,
   "checkedAlternatives": 1,
   "explanation": "Kxh2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kf1",
   "alternativeLine": [
    "Kf1",
    "Qg2+",
    "Ke1",
    "Qe2#"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": -2
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "f2h2",
     "replyUci": "h4h2",
     "square": "h2",
     "loss": 5,
     "kingInCheck": true,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 769
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r2q4/5Q2/p1n4k/1p6/3Pp1P1/P3Pp2/1P6/5RK1 w - - 0 34",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "f1f2",
   "d8h4",
   "f2h2",
   "h4h2",
   "g1h2"
  ],
  "evalBefore": 594,
  "publishedAt": 1797900150943
 },
 {
  "fen": "3r2r1/pp3R2/3p2k1/3Q4/7P/P6q/1PP5/2KR4 w - - 5 35",
  "solutionMoves": [
   "d1g1",
   "f7h7",
   "d5h5"
  ],
  "replyMoves": [
   "g6h6",
   "h6h7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3r2r1/pp3R2/3p2k1/3Q4/7P/P6q/1PP5/2KR4 w - - 5 35",
   "line": [
    "d1g1",
    "g6h6",
    "f7h7",
    "h6h7",
    "d5h5"
   ],
   "finalFen": "3r2r1/pp5k/3p4/7Q/7P/P6q/1PP5/2K3R1 b - - 1 37",
   "kind": "mate",
   "finalSan": "Qh5#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 48,
   "explanation": "Qh5# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 8827
  },
  "id": "hgr_3r2r1pp3R23p2k13Q47PP6q1PP52KR4w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "d1g1",
   "g6h6",
   "f7h7",
   "h6h7",
   "d5h5"
  ],
  "sanLine": [
   "Rg1+",
   "Kh6",
   "Rh7+",
   "Kxh7",
   "Qh5#"
  ],
  "bestMove": "d1g1",
  "bestMoveSan": "Rg1+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3r2r1/pp3R2/3p2k1/3Q4/7P/P6q/1PP5/2KR4 w - - 5 35",
  "sourceMoveNumber": 35,
  "adaptationNote": null,
  "pv": [
   "d1g1",
   "g6h6",
   "f7h7",
   "h6h7",
   "d5h5"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797887653508
 },
 {
  "fen": "4r1k1/2p2p2/6b1/N6p/PpR2b1q/8/1PR1BPK1/4B3 b - - 0 35",
  "solutionMoves": [
   "h4h2",
   "g6f5",
   "f5g4"
  ],
  "replyMoves": [
   "g2f3",
   "a5b7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "4r1k1/2p2p2/6b1/N6p/PpR2b1q/8/1PR1BPK1/4B3 b - - 0 35",
   "line": [
    "h4h2",
    "g2f3",
    "g6f5",
    "a5b7",
    "f5g4"
   ],
   "finalFen": "4r1k1/1Np2p2/8/7p/PpR2bb1/5K2/1PR1BP1q/4B3 w - - 5 38",
   "kind": "mate",
   "finalSan": "Bg4#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 43,
   "explanation": "Bg4# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 37633
  },
  "id": "hgr_4r1k12p2p26b1N6pPpR2b1q81PR1BPK14B3b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "h4h2",
   "g2f3",
   "g6f5",
   "a5b7",
   "f5g4"
  ],
  "sanLine": [
   "Qh2+",
   "Kf3",
   "Bf5",
   "Nb7",
   "Bg4#"
  ],
  "bestMove": "h4h2",
  "bestMoveSan": "Qh2+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "4r1k1/2p2p2/6b1/N6p/PpR2b1q/8/1PR1BPK1/4B3 b - - 0 35",
  "sourceMoveNumber": 35,
  "adaptationNote": null,
  "pv": [
   "h4h2",
   "g2f3",
   "g6f5",
   "a5b7",
   "f5g4"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797887536592
 },
 {
  "id": "hgr_r1bq1rk11p2bpp1p1n4p3NP31P5BP4N25PPPR2Q1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1bq1rk1/1p2bpp1/p1n4p/3NP3/1P5B/P4N2/5PPP/R2Q1RK1 w - - 1 17",
  "sideToMove": "w",
  "line": [
   "d5e7",
   "c6e7",
   "d1d8",
   "f8d8",
   "h4e7"
  ],
  "sanLine": [
   "Nxe7+",
   "Nxe7",
   "Qxd8",
   "Rxd8",
   "Bxe7"
  ],
  "finalType": "major_win",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d5e7",
  "bestMoveSan": "Nxe7+",
  "solutionMoves": [
   "d5e7",
   "d1d8",
   "h4e7"
  ],
  "replyMoves": [
   "c6e7",
   "f8d8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1bq1rk1/1p2bpp1/p1n4p/3NP3/1P5B/P4N2/5PPP/R2Q1RK1 w - - 1 17",
   "line": [
    "d5e7",
    "c6e7",
    "d1d8",
    "f8d8",
    "h4e7"
   ],
   "finalFen": "r1br2k1/1p2Bpp1/p6p/4P3/1P6/P4N2/5PPP/R4RK1 b - - 0 19",
   "kind": "material",
   "finalSan": "Bxe7",
   "gain": 3,
   "checkedReplies": 26,
   "checkedAlternatives": 23,
   "explanation": "Bxe7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rad1",
   "alternativeLine": [
    "Rad1",
    "Rxd1",
    "Rxd1",
    "Nc6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 37
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1bq1rk1/1p2bpp1/p1n4p/3NP3/1P5B/P4N2/5PPP/R2Q1RK1 w - - 1 17",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "d5e7",
   "c6e7",
   "d1d8",
   "f8d8",
   "h4e7"
  ],
  "evalBefore": 503,
  "publishedAt": 1797867326836
 },
 {
  "id": "hgr_87k1p4qN3p41P1P43b1r23B2pQ6K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/7k/1p4qN/3p4/1P1P4/3b1r2/3B2pQ/6K1 w - - 0 54",
  "sideToMove": "w",
  "line": [
   "h6f5",
   "h7g8",
   "f5e7",
   "g8f7",
   "e7g6"
  ],
  "sanLine": [
   "Nf5+",
   "Kg8",
   "Ne7+",
   "Kf7",
   "Nxg6"
  ],
  "finalType": "fork",
  "difficulty": 37,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h6f5",
  "bestMoveSan": "Nf5+",
  "solutionMoves": [
   "h6f5",
   "f5e7",
   "e7g6"
  ],
  "replyMoves": [
   "h7g8",
   "g8f7"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/7k/1p4qN/3p4/1P1P4/3b1r2/3B2pQ/6K1 w - - 0 54",
   "line": [
    "h6f5",
    "h7g8",
    "f5e7",
    "g8f7",
    "e7g6"
   ],
   "finalFen": "8/5k2/1p4N1/3p4/1P1P4/3b1r2/3B2pQ/6K1 b - - 0 56",
   "kind": "material",
   "finalSan": "Nxg6",
   "gain": 6,
   "checkedReplies": 25,
   "checkedAlternatives": 27,
   "explanation": "Nxg6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qf4+",
   "alternativeLine": [
    "Qf4+",
    "Rxf4",
    "Nxg6",
    "Rf1+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -725
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Ne7+): El cavall a e7 ataca alhora el rei i la dama. La jugada final (Nxg6) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/7k/1p4qN/3p4/1P1P4/3b1r2/3B2pQ/6K1 w - - 0 54",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 37,
  "ratingEstimate": null,
  "pv": [
   "h6f5",
   "h7g8",
   "f5e7",
   "g8f7",
   "e7g6"
  ],
  "evalBefore": 562,
  "publishedAt": 1797867139991
 },
 {
  "id": "hgr_8p1R51p2rqk18P6p1Q4P17K8w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/p1R5/1p2rqk1/8/P6p/1Q4P1/7K/8 w - - 8 47",
  "sideToMove": "w",
  "line": [
   "b3d3",
   "f6f5",
   "c7g7",
   "g6g7",
   "d3f5"
  ],
  "sanLine": [
   "Qd3+",
   "Qf5",
   "Rg7+",
   "Kxg7",
   "Qxf5"
  ],
  "finalType": "major_win",
  "difficulty": 56,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b3d3",
  "bestMoveSan": "Qd3+",
  "solutionMoves": [
   "b3d3",
   "c7g7",
   "d3f5"
  ],
  "replyMoves": [
   "f6f5",
   "g6g7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/p1R5/1p2rqk1/8/P6p/1Q4P1/7K/8 w - - 8 47",
   "line": [
    "b3d3",
    "f6f5",
    "c7g7",
    "g6g7",
    "d3f5"
   ],
   "finalFen": "8/p5k1/1p2r3/5Q2/P6p/6P1/7K/8 b - - 0 49",
   "kind": "material",
   "finalSan": "Qxf5",
   "gain": 3,
   "checkedReplies": 20,
   "checkedAlternatives": 26,
   "explanation": "Qxf5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qc3+",
   "alternativeLine": [
    "Qc3+",
    "Kh7",
    "Qb2",
    "hxg3+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -914
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "c7g7",
     "replyUci": "g6g7",
     "square": "g7",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 589
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/p1R5/1p2rqk1/8/P6p/1Q4P1/7K/8 w - - 8 47",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 56,
  "ratingEstimate": null,
  "pv": [
   "b3d3",
   "f6f5",
   "c7g7",
   "g6g7",
   "d3f5"
  ],
  "evalBefore": 532,
  "publishedAt": 1797867091845
 },
 {
  "id": "hgr_85R23p1Ppkppr3qp8P3Q31P3PPK8w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/5R2/3p1Ppk/ppr3qp/8/P3Q3/1P3PPK/8 w - - 2 41",
  "sideToMove": "w",
  "line": [
   "f7h7",
   "h6h7",
   "e3e7",
   "h7h6",
   "e7g7"
  ],
  "sanLine": [
   "Rh7+",
   "Kxh7",
   "Qe7+",
   "Kh6",
   "Qg7#"
  ],
  "finalType": "mate",
  "difficulty": 65,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f7h7",
  "bestMoveSan": "Rh7+",
  "solutionMoves": [
   "f7h7",
   "e3e7",
   "e7g7"
  ],
  "replyMoves": [
   "h6h7",
   "h7h6"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/5R2/3p1Ppk/ppr3qp/8/P3Q3/1P3PPK/8 w - - 2 41",
   "line": [
    "f7h7",
    "h6h7",
    "e3e7",
    "h7h6",
    "e7g7"
   ],
   "finalFen": "8/6Q1/3p1Ppk/ppr3qp/8/P7/1P3PPK/8 b - - 3 43",
   "kind": "mate",
   "finalSan": "Qg7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 27,
   "explanation": "Qg7# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 27 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Qf8+",
   "alternativeLine": [
    "Qf8+",
    "Kh7",
    "Qg7#"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": 2
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "r",
     "offerUci": "f7h7",
     "replyUci": "h6h7",
     "square": "h7",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 1,
     "compensationKind": "mate",
     "continuationType": "mate",
     "continuationEval": 2
    }
   ]
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "pin",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/5R2/3p1Ppk/ppr3qp/8/P3Q3/1P3PPK/8 w - - 2 41",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 65,
  "ratingEstimate": null,
  "pv": [
   "f7h7",
   "h6h7",
   "e3e7",
   "h7h6",
   "e7g7"
  ],
  "evalBefore": 9970,
  "publishedAt": 1797803112710
 },
 {
  "id": "hgr_4r31p3kp1p5p12n51BP51P1p1N1PPq3PP13Q2K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4r3/1p3kp1/p5p1/2n5/1BP5/1P1p1N1P/Pq3PP1/3Q2K1 w - - 0 27",
  "sideToMove": "w",
  "line": [
   "b4c5",
   "b2c2",
   "d1d2",
   "c2d2",
   "f3d2"
  ],
  "sanLine": [
   "Bxc5",
   "Qc2",
   "Qd2",
   "Qxd2",
   "Nxd2"
  ],
  "finalType": "major_win",
  "difficulty": 55,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b4c5",
  "bestMoveSan": "Bxc5",
  "solutionMoves": [
   "b4c5",
   "d1d2",
   "f3d2"
  ],
  "replyMoves": [
   "b2c2",
   "c2d2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4r3/1p3kp1/p5p1/2n5/1BP5/1P1p1N1P/Pq3PP1/3Q2K1 w - - 0 27",
   "line": [
    "b4c5",
    "b2c2",
    "d1d2",
    "c2d2",
    "f3d2"
   ],
   "finalFen": "4r3/1p3kp1/p5p1/2B5/2P5/1P1p3P/P2N1PP1/6K1 b - - 0 29",
   "kind": "material",
   "finalSan": "Nxd2",
   "gain": 3,
   "checkedReplies": 21,
   "checkedAlternatives": 24,
   "explanation": "Nxd2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Be3",
   "alternativeLine": [
    "Be3",
    "Qd1+",
    "Kh2",
    "Kg8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -664
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "d1d2",
     "replyUci": "c2d2",
     "square": "d2",
     "loss": 6,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 439
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4r3/1p3kp1/p5p1/2n5/1BP5/1P1p1N1P/Pq3PP1/3Q2K1 w - - 0 27",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 55,
  "ratingEstimate": null,
  "pv": [
   "b4c5",
   "b2c2",
   "d1d2",
   "c2d2",
   "f3d2"
  ],
  "evalBefore": 452,
  "publishedAt": 1797803013512
 },
 {
  "id": "hgr_7k1R65p21p3r1p4nN24P34K38w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7k/1R6/5p2/1p3r1p/4nN2/4P3/4K3/8 w - - 6 47",
  "sideToMove": "w",
  "line": [
   "f4g6",
   "h8g8",
   "g6e7",
   "g8f7",
   "e7f5"
  ],
  "sanLine": [
   "Ng6+",
   "Kg8",
   "Ne7+",
   "Kf7",
   "Nxf5+"
  ],
  "finalType": "fork",
  "difficulty": 32,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f4g6",
  "bestMoveSan": "Ng6+",
  "solutionMoves": [
   "f4g6",
   "g6e7",
   "e7f5"
  ],
  "replyMoves": [
   "h8g8",
   "g8f7"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7k/1R6/5p2/1p3r1p/4nN2/4P3/4K3/8 w - - 6 47",
   "line": [
    "f4g6",
    "h8g8",
    "g6e7",
    "g8f7",
    "e7f5"
   ],
   "finalFen": "8/1R3k2/5p2/1p3N1p/4n3/4P3/4K3/8 b - - 0 49",
   "kind": "material",
   "finalSan": "Nxf5+",
   "gain": 5,
   "checkedReplies": 5,
   "checkedAlternatives": 14,
   "explanation": "Nxf5+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nc6+",
   "alternativeLine": [
    "Nc6+",
    "Kf8",
    "Nd4",
    "Ng3+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -86
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "discovery",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Ne7+): El cavall a e7 ataca alhora el rei i la torre. La jugada final (Nxf5+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7k/1R6/5p2/1p3r1p/4nN2/4P3/4K3/8 w - - 6 47",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 32,
  "ratingEstimate": null,
  "pv": [
   "f4g6",
   "h8g8",
   "g6e7",
   "g8f7",
   "e7f5"
  ],
  "evalBefore": 456,
  "publishedAt": 1797802953210
 },
 {
  "fen": "8/5pkp/p3pb2/P7/8/4P3/3Q1PPK/1qq5 b - - 1 43",
  "solutionMoves": [
   "c1h1",
   "b1e4",
   "h1g2"
  ],
  "replyMoves": [
   "h2g3",
   "d2c3"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/5pkp/p3pb2/P7/8/4P3/3Q1PPK/1qq5 b - - 1 43",
   "line": [
    "c1h1",
    "h2g3",
    "b1e4",
    "d2c3",
    "h1g2"
   ],
   "finalFen": "8/5pkp/p3pb2/P7/4q3/2Q1P1K1/5Pq1/8 w - - 0 46",
   "kind": "mate",
   "finalSan": "Qhxg2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 45,
   "explanation": "Qhxg2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 27726
  },
  "id": "hgr_85pkpp3pb2P784P33Q1PPK1qq5b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "c1h1",
   "h2g3",
   "b1e4",
   "d2c3",
   "h1g2"
  ],
  "sanLine": [
   "Qh1+",
   "Kg3",
   "Qe4",
   "Qc3",
   "Qhxg2#"
  ],
  "bestMove": "c1h1",
  "bestMoveSan": "Qh1+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/5pkp/p3pb2/P7/8/4P3/3Q1PPK/1qq5 b - - 1 43",
  "sourceMoveNumber": 43,
  "adaptationNote": null,
  "pv": [
   "c1h1",
   "h2g3",
   "b1e4",
   "d2c3",
   "h1g2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797787787159
 },
 {
  "id": "hgr_3r4k3r3p4R2q6p3p1Q26PK81R6w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3r4/k3r3/p4R2/q6p/3p1Q2/6PK/8/1R6 w - - 8 50",
  "sideToMove": "w",
  "line": [
   "f6f7",
   "a5c5",
   "b1c1",
   "d8d7",
   "c1c5"
  ],
  "sanLine": [
   "Rf7",
   "Qc5",
   "Rc1",
   "Rdd7",
   "Rxc5"
  ],
  "finalType": "major_win",
  "difficulty": 68,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f6f7",
  "bestMoveSan": "Rf7",
  "solutionMoves": [
   "f6f7",
   "b1c1",
   "c1c5"
  ],
  "replyMoves": [
   "a5c5",
   "d8d7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3r4/k3r3/p4R2/q6p/3p1Q2/6PK/8/1R6 w - - 8 50",
   "line": [
    "f6f7",
    "a5c5",
    "b1c1",
    "d8d7",
    "c1c5"
   ],
   "finalFen": "8/k2rrR2/p7/2R4p/3p1Q2/6PK/8/8 b - - 0 52",
   "kind": "material",
   "finalSan": "Rxc5",
   "gain": 4,
   "checkedReplies": 19,
   "checkedAlternatives": 37,
   "explanation": "Rxc5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rf6",
   "alternativeLine": [
    "Rf6",
    "Qe5",
    "Ra1",
    "Qxf4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -26
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 1,
     "offered": "r",
     "offerUci": "f6f7",
     "replyUci": "a5c5",
     "captureUci": "e7f7",
     "acceptedFen": "3r4/k4r2/p7/q6p/3p1Q2/6PK/8/1R6 w - - 0 51",
     "square": "f7",
     "loss": 5,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "mate",
     "captureEval": 4
    },
    {
     "kind": "refused",
     "step": 2,
     "offered": "r",
     "offerUci": "b1c1",
     "replyUci": "d8d7",
     "captureUci": "c5c1",
     "acceptedFen": "3r4/k3rR2/p7/7p/3p1Q2/6PK/8/2q5 w - - 0 52",
     "square": "c1",
     "loss": 5,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 1153
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 9 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3r4/k3r3/p4R2/q6p/3p1Q2/6PK/8/1R6 w - - 8 50",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 68,
  "ratingEstimate": null,
  "pv": [
   "f6f7",
   "a5c5",
   "b1c1",
   "d8d7",
   "c1c5"
  ],
  "evalBefore": 538,
  "publishedAt": 1797769568680
 },
 {
  "id": "hgr_2r54r35k21p1Q47PP1p2K2P78w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2r5/4r3/5k2/1p1Q4/7P/P1p2K2/P7/8 w - - 0 47",
  "sideToMove": "w",
  "line": [
   "d5g5",
   "f6e6",
   "g5g4",
   "e6d6",
   "g4c8"
  ],
  "sanLine": [
   "Qg5+",
   "Ke6",
   "Qg4+",
   "Kd6",
   "Qxc8"
  ],
  "finalType": "skewer",
  "difficulty": 42,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d5g5",
  "bestMoveSan": "Qg5+",
  "solutionMoves": [
   "d5g5",
   "g5g4",
   "g4c8"
  ],
  "replyMoves": [
   "f6e6",
   "e6d6"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2r5/4r3/5k2/1p1Q4/7P/P1p2K2/P7/8 w - - 0 47",
   "line": [
    "d5g5",
    "f6e6",
    "g5g4",
    "e6d6",
    "g4c8"
   ],
   "finalFen": "2Q5/4r3/3k4/1p6/7P/P1p2K2/P7/8 b - - 0 49",
   "kind": "material",
   "finalSan": "Qxc8",
   "gain": 5,
   "checkedReplies": 18,
   "checkedAlternatives": 24,
   "explanation": "Qxc8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qd4+",
   "alternativeLine": [
    "Qd4+",
    "Kc7",
    "Qxc3+",
    "Kb7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 56
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Qg4+): La dama a g4 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Qxc8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2r5/4r3/5k2/1p1Q4/7P/P1p2K2/P7/8 w - - 0 47",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 42,
  "ratingEstimate": null,
  "pv": [
   "d5g5",
   "f6e6",
   "g5g4",
   "e6d6",
   "g4c8"
  ],
  "evalBefore": 436,
  "publishedAt": 1797769532982
 },
 {
  "id": "hgr_2Q55k23r43P3p1p2Pq27PP5K15R2b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2Q5/5k2/3r4/3P3p/1p2Pq2/7P/P5K1/5R2 b - - 8 38",
  "sideToMove": "b",
  "line": [
   "d6g6",
   "c8g4",
   "f4f1",
   "g2f1",
   "h5g4"
  ],
  "sanLine": [
   "Rg6+",
   "Qg4",
   "Qxf1+",
   "Kxf1",
   "hxg4"
  ],
  "finalType": "major_win",
  "difficulty": 54,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d6g6",
  "bestMoveSan": "Rg6+",
  "solutionMoves": [
   "d6g6",
   "f4f1",
   "h5g4"
  ],
  "replyMoves": [
   "c8g4",
   "g2f1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2Q5/5k2/3r4/3P3p/1p2Pq2/7P/P5K1/5R2 b - - 8 38",
   "line": [
    "d6g6",
    "c8g4",
    "f4f1",
    "g2f1",
    "h5g4"
   ],
   "finalFen": "8/5k2/6r1/3P4/1p2P1p1/7P/P7/5K2 w - - 0 41",
   "kind": "material",
   "finalSan": "hxg4",
   "gain": 4,
   "checkedReplies": 11,
   "checkedAlternatives": 19,
   "explanation": "hxg4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rf6+",
   "alternativeLine": [
    "Rf6+",
    "Qf5",
    "Kg7",
    "Ke2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -735
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "f4f1",
     "replyUci": "g2f1",
     "square": "f1",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 675
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2Q5/5k2/3r4/3P3p/1p2Pq2/7P/P5K1/5R2 b - - 8 38",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 54,
  "ratingEstimate": null,
  "pv": [
   "d6g6",
   "c8g4",
   "f4f1",
   "g2f1",
   "h5g4"
  ],
  "evalBefore": 692,
  "publishedAt": 1797769505518
 },
 {
  "id": "hgr_1R685n2p1r3Rp2k4P4PKP182r5w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1R6/8/5n2/p1r3Rp/2k4P/4PKP1/8/2r5 w - - 15 55",
  "sideToMove": "w",
  "line": [
   "g5c5",
   "c4c5",
   "b8c8",
   "c5b4",
   "c8c1"
  ],
  "sanLine": [
   "Rxc5+",
   "Kxc5",
   "Rc8+",
   "Kb4",
   "Rxc1"
  ],
  "finalType": "skewer",
  "difficulty": 41,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g5c5",
  "bestMoveSan": "Rxc5+",
  "solutionMoves": [
   "g5c5",
   "b8c8",
   "c8c1"
  ],
  "replyMoves": [
   "c4c5",
   "c5b4"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1R6/8/5n2/p1r3Rp/2k4P/4PKP1/8/2r5 w - - 15 55",
   "line": [
    "g5c5",
    "c4c5",
    "b8c8",
    "c5b4",
    "c8c1"
   ],
   "finalFen": "8/8/5n2/p6p/1k5P/4PKP1/8/2R5 b - - 0 57",
   "kind": "material",
   "finalSan": "Rxc1",
   "gain": 5,
   "checkedReplies": 12,
   "checkedAlternatives": 19,
   "explanation": "Rxc1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rb8+",
   "alternativeLine": [
    "Rb8+",
    "Ka3",
    "e4",
    "Rc5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -328
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rc8+): La torre a c8 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Rxc1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1R6/8/5n2/p1r3Rp/2k4P/4PKP1/8/2r5 w - - 15 55",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 41,
  "ratingEstimate": null,
  "pv": [
   "g5c5",
   "c4c5",
   "b8c8",
   "c5b4",
   "c8c1"
  ],
  "evalBefore": 406,
  "publishedAt": 1797715963823
 },
 {
  "id": "hgr_r3k2r1p1nbpp12b1p1p1p2R42N55Nn1PPP2PPP2K",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r3k2r/1p1nbpp1/2b1p1p1/p2R4/2N5/5Nn1/PPP2PPP/2K1Q2R b kq - 1 15",
  "sideToMove": "b",
  "line": [
   "c6d5",
   "h2g3",
   "h8h1",
   "e1h1",
   "d5c4"
  ],
  "sanLine": [
   "Bxd5",
   "hxg3",
   "Rxh1",
   "Qxh1",
   "Bxc4"
  ],
  "finalType": "fork",
  "difficulty": 38,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c6d5",
  "bestMoveSan": "Bxd5",
  "solutionMoves": [
   "c6d5",
   "h8h1",
   "d5c4"
  ],
  "replyMoves": [
   "h2g3",
   "e1h1"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r3k2r/1p1nbpp1/2b1p1p1/p2R4/2N5/5Nn1/PPP2PPP/2K1Q2R b kq - 1 15",
   "line": [
    "c6d5",
    "h2g3",
    "h8h1",
    "e1h1",
    "d5c4"
   ],
   "finalFen": "r3k3/1p1nbpp1/4p1p1/p7/2b5/5NP1/PPP2PP1/2K4Q w q - 0 18",
   "kind": "material",
   "finalSan": "Bxc4",
   "gain": 5,
   "checkedReplies": 28,
   "checkedAlternatives": 33,
   "explanation": "Bxc4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "f6",
   "alternativeLine": [
    "f6",
    "Qh8+",
    "Bf8",
    "Qh4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -270
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Primera jugada (Bxd5): L'alfil a d5 ataca alhora els dos cavalls. La jugada final (Bxc4) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r3k2r/1p1nbpp1/2b1p1p1/p2R4/2N5/5Nn1/PPP2PPP/2K1Q2R b kq - 1 15",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 38,
  "ratingEstimate": null,
  "pv": [
   "c6d5",
   "h2g3",
   "h8h1",
   "e1h1",
   "d5c4"
  ],
  "evalBefore": 416,
  "publishedAt": 1797715579962
 },
 {
  "id": "hgr_4r1k1p4ppp1p63n1N25q2P75PPP2QR2K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4r1k1/p4ppp/1p6/3n1N2/5q2/P7/5PPP/2QR2K1 w - - 1 26",
  "sideToMove": "w",
  "line": [
   "f5e7",
   "g8f8",
   "e7d5",
   "f4c1",
   "d1c1"
  ],
  "sanLine": [
   "Ne7+",
   "Kf8",
   "Nxd5",
   "Qxc1",
   "Rxc1"
  ],
  "finalType": "major_win",
  "difficulty": 66,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f5e7",
  "bestMoveSan": "Ne7+",
  "solutionMoves": [
   "f5e7",
   "e7d5",
   "d1c1"
  ],
  "replyMoves": [
   "g8f8",
   "f4c1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4r1k1/p4ppp/1p6/3n1N2/5q2/P7/5PPP/2QR2K1 w - - 1 26",
   "line": [
    "f5e7",
    "g8f8",
    "e7d5",
    "f4c1",
    "d1c1"
   ],
   "finalFen": "4rk2/p4ppp/1p6/3N4/8/P7/5PPP/2R3K1 b - - 0 28",
   "kind": "material",
   "finalSan": "Rxc1",
   "gain": 3,
   "checkedReplies": 21,
   "checkedAlternatives": 19,
   "explanation": "Rxc1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rf1",
   "alternativeLine": [
    "Rf1",
    "Re1",
    "Ne3",
    "Rxf1+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -956
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 1,
     "offered": "n",
     "offerUci": "f5e7",
     "replyUci": "g8f8",
     "captureUci": "e8e7",
     "acceptedFen": "6k1/p3rppp/1p6/3n4/5q2/P7/5PPP/2QR2K1 w - - 0 27",
     "square": "e7",
     "loss": 3,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "mate",
     "captureEval": 2
    },
    {
     "kind": "refused",
     "step": 1,
     "offered": "n",
     "offerUci": "f5e7",
     "replyUci": "g8f8",
     "captureUci": "d5e7",
     "acceptedFen": "4r1k1/p3nppp/1p6/8/5q2/P7/5PPP/2QR2K1 w - - 0 27",
     "square": "e7",
     "loss": 3,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 612
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4r1k1/p4ppp/1p6/3n1N2/5q2/P7/5PPP/2QR2K1 w - - 1 26",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 66,
  "ratingEstimate": null,
  "pv": [
   "f5e7",
   "g8f8",
   "e7d5",
   "f4c1",
   "d1c1"
  ],
  "evalBefore": 450,
  "publishedAt": 1797715395154
 },
 {
  "fen": "4r3/pp6/2q3k1/4p1np/7P/P7/1PP5/2KR1RQ1 w - - 2 35",
  "solutionMoves": [
   "g1g5",
   "f1f7",
   "g5g7"
  ],
  "replyMoves": [
   "g6h7",
   "h7h8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "4r3/pp6/2q3k1/4p1np/7P/P7/1PP5/2KR1RQ1 w - - 2 35",
   "line": [
    "g1g5",
    "g6h7",
    "f1f7",
    "h7h8",
    "g5g7"
   ],
   "finalFen": "4r2k/pp3RQ1/2q5/4p2p/7P/P7/1PP5/2KR4 b - - 4 37",
   "kind": "mate",
   "finalSan": "Qg7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 35,
   "explanation": "Qg7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 1796
  },
  "id": "hgr_4r3pp62q3k14p1np7PP71PP52KR1RQ1w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g1g5",
   "g6h7",
   "f1f7",
   "h7h8",
   "g5g7"
  ],
  "sanLine": [
   "Qxg5+",
   "Kh7",
   "Rf7+",
   "Kh8",
   "Qg7#"
  ],
  "bestMove": "g1g5",
  "bestMoveSan": "Qxg5+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "4r3/pp6/2q3k1/4p1np/7P/P7/1PP5/2KR1RQ1 w - - 2 35",
  "sourceMoveNumber": 35,
  "adaptationNote": null,
  "pv": [
   "g1g5",
   "g6h7",
   "f1f7",
   "h7h8",
   "g5g7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797700659591
 },
 {
  "id": "hgr_7k7p3R41PpPp32Pr43q2pP6P14Q1K1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7k/7p/3R4/1PpPp3/2Pr4/3q2pP/6P1/4Q1K1 b - - 0 41",
  "sideToMove": "b",
  "line": [
   "d3e3",
   "e1e3",
   "d4d1",
   "e3e1",
   "d1e1"
  ],
  "sanLine": [
   "Qe3+",
   "Qxe3",
   "Rd1+",
   "Qe1",
   "Rxe1#"
  ],
  "finalType": "mate",
  "difficulty": 63,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d3e3",
  "bestMoveSan": "Qe3+",
  "solutionMoves": [
   "d3e3",
   "d4d1",
   "d1e1"
  ],
  "replyMoves": [
   "e1e3",
   "e3e1"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7k/7p/3R4/1PpPp3/2Pr4/3q2pP/6P1/4Q1K1 b - - 0 41",
   "line": [
    "d3e3",
    "e1e3",
    "d4d1",
    "e3e1",
    "d1e1"
   ],
   "finalFen": "7k/7p/3R4/1PpPp3/2P5/6pP/6P1/4r1K1 w - - 0 44",
   "kind": "mate",
   "finalSan": "Rxe1#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 12,
   "explanation": "Rxe1# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 12 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Kg7",
   "alternativeLine": [
    "Kg7",
    "Qxd1",
    "Kf8",
    "Qf3+"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": -5
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "q",
     "offerUci": "d3e3",
     "replyUci": "e1e3",
     "square": "e3",
     "loss": 9,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "mate",
     "continuationType": "mate",
     "continuationEval": 2
    }
   ]
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "fork",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7k/7p/3R4/1PpPp3/2Pr4/3q2pP/6P1/4Q1K1 b - - 0 41",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 63,
  "ratingEstimate": null,
  "pv": [
   "d3e3",
   "e1e3",
   "d4d1",
   "e3e1",
   "d1e1"
  ],
  "evalBefore": 9970,
  "publishedAt": 1797683458995
 },
 {
  "id": "hgr_2Q51p3k25b23pp2P2B1q3p5PK88w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2Q5/1p3k2/5b2/3pp2P/2B1q3/p5PK/8/8 w - - 2 47",
  "sideToMove": "w",
  "line": [
   "c8d7",
   "f7f8",
   "c4d5",
   "e4d5",
   "d7d5"
  ],
  "sanLine": [
   "Qd7+",
   "Kf8",
   "Bxd5",
   "Qxd5",
   "Qxd5"
  ],
  "finalType": "major_win",
  "difficulty": 54,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c8d7",
  "bestMoveSan": "Qd7+",
  "solutionMoves": [
   "c8d7",
   "c4d5",
   "d7d5"
  ],
  "replyMoves": [
   "f7f8",
   "e4d5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2Q5/1p3k2/5b2/3pp2P/2B1q3/p5PK/8/8 w - - 2 47",
   "line": [
    "c8d7",
    "f7f8",
    "c4d5",
    "e4d5",
    "d7d5"
   ],
   "finalFen": "5k2/1p6/5b2/3Qp2P/8/p5PK/8/8 b - - 0 49",
   "kind": "material",
   "finalSan": "Qxd5",
   "gain": 7,
   "checkedReplies": 13,
   "checkedAlternatives": 20,
   "explanation": "Qxd5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 7 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qf5",
   "alternativeLine": [
    "Qf5",
    "Ke7",
    "Qh7+",
    "Ke8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -660
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "b",
     "offerUci": "c4d5",
     "replyUci": "e4d5",
     "square": "d5",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 1061
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 7 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2Q5/1p3k2/5b2/3pp2P/2B1q3/p5PK/8/8 w - - 2 47",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 54,
  "ratingEstimate": null,
  "pv": [
   "c8d7",
   "f7f8",
   "c4d5",
   "e4d5",
   "d7d5"
  ],
  "evalBefore": 744,
  "publishedAt": 1797682588732
 },
 {
  "id": "hgr_82PR1p26pk6Pp1R5K5r285r2b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/2PR1p2/6pk/6Pp/1R5K/5r2/8/5r2 b - - 0 53",
  "sideToMove": "b",
  "line": [
   "h6g7",
   "d7f7",
   "g7f7",
   "b4f4",
   "f3f4"
  ],
  "sanLine": [
   "Kg7",
   "Rxf7+",
   "Kxf7",
   "Rf4+",
   "Rxf4+"
  ],
  "finalType": "major_win",
  "difficulty": 30,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h6g7",
  "bestMoveSan": "Kg7",
  "solutionMoves": [
   "h6g7",
   "g7f7",
   "f3f4"
  ],
  "replyMoves": [
   "d7f7",
   "b4f4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/2PR1p2/6pk/6Pp/1R5K/5r2/8/5r2 b - - 0 53",
   "line": [
    "h6g7",
    "d7f7",
    "g7f7",
    "b4f4",
    "f3f4"
   ],
   "finalFen": "8/2P2k2/6p1/6Pp/5r1K/8/8/5r2 w - - 0 56",
   "kind": "material",
   "finalSan": "Rxf4+",
   "gain": 9,
   "checkedReplies": 2,
   "checkedAlternatives": 5,
   "explanation": "Rxf4+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 9 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kg7",
   "alternativeLine": [
    "Kg7",
    "Rxf3",
    "Rh1+",
    "Kg3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 36
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 9 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/2PR1p2/6pk/6Pp/1R5K/5r2/8/5r2 b - - 0 53",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 30,
  "ratingEstimate": null,
  "pv": [
   "h6g7",
   "d7f7",
   "g7f7",
   "b4f4",
   "f3f4"
  ],
  "evalBefore": 892,
  "publishedAt": 1797632172672
 },
 {
  "id": "hgr_6k11b5ppp1q2p13pn33Q1r21P6PB3PPP5BK1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/1b5p/pp1q2p1/3pn3/3Q1r2/1P6/PB3PPP/5BK1 w - - 0 28",
  "sideToMove": "w",
  "line": [
   "d4f4",
   "e5c4",
   "b2c1",
   "d6f4",
   "c1f4"
  ],
  "sanLine": [
   "Qxf4",
   "Nc4",
   "Bc1",
   "Qxf4",
   "Bxf4"
  ],
  "finalType": "major_win",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d4f4",
  "bestMoveSan": "Qxf4",
  "solutionMoves": [
   "d4f4",
   "b2c1",
   "c1f4"
  ],
  "replyMoves": [
   "e5c4",
   "d6f4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/1b5p/pp1q2p1/3pn3/3Q1r2/1P6/PB3PPP/5BK1 w - - 0 28",
   "line": [
    "d4f4",
    "e5c4",
    "b2c1",
    "d6f4",
    "c1f4"
   ],
   "finalFen": "6k1/1b5p/pp4p1/3p4/2n2B2/1P6/P4PPP/5BK1 b - - 0 30",
   "kind": "material",
   "finalSan": "Bxf4",
   "gain": 5,
   "checkedReplies": 20,
   "checkedAlternatives": 17,
   "explanation": "Bxf4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "bxc4",
   "alternativeLine": [
    "bxc4",
    "Qxc1",
    "cxd5",
    "Bxd5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1107
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/1b5p/pp1q2p1/3pn3/3Q1r2/1P6/PB3PPP/5BK1 w - - 0 28",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "d4f4",
   "e5c4",
   "b2c1",
   "d6f4",
   "c1f4"
  ],
  "evalBefore": 347,
  "publishedAt": 1797632122262
 },
 {
  "id": "hgr_8r3p32k5ppq2Q281P2PP1P1BP52K5w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/r3p3/2k5/ppq2Q2/8/1P2PP1P/1BP5/2K5 w - - 0 42",
  "sideToMove": "w",
  "line": [
   "f5c5",
   "c6c5",
   "b2d4",
   "c5d6",
   "d4a7"
  ],
  "sanLine": [
   "Qxc5+",
   "Kxc5",
   "Bd4+",
   "Kd6",
   "Bxa7"
  ],
  "finalType": "skewer",
  "difficulty": 40,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f5c5",
  "bestMoveSan": "Qxc5+",
  "solutionMoves": [
   "f5c5",
   "b2d4",
   "d4a7"
  ],
  "replyMoves": [
   "c6c5",
   "c5d6"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/r3p3/2k5/ppq2Q2/8/1P2PP1P/1BP5/2K5 w - - 0 42",
   "line": [
    "f5c5",
    "c6c5",
    "b2d4",
    "c5d6",
    "d4a7"
   ],
   "finalFen": "8/B3p3/3k4/pp6/8/1P2PP1P/2P5/2K5 b - - 0 44",
   "kind": "material",
   "finalSan": "Bxa7",
   "gain": 5,
   "checkedReplies": 10,
   "checkedAlternatives": 19,
   "explanation": "Bxa7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "b4",
   "alternativeLine": [
    "b4",
    "Ra8",
    "bxa5",
    "Rxa5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 3
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Bd4+): L'alfil a d4 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Bxa7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/r3p3/2k5/ppq2Q2/8/1P2PP1P/1BP5/2K5 w - - 0 42",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 40,
  "ratingEstimate": null,
  "pv": [
   "f5c5",
   "c6c5",
   "b2d4",
   "c5d6",
   "d4a7"
  ],
  "evalBefore": 609,
  "publishedAt": 1797631267798
 },
 {
  "fen": "1Q6/R6P/5kr1/3pp3/7K/8/1PP5/8 w - - 1 45",
  "solutionMoves": [
   "h7h8q",
   "b8c8",
   "c8e6"
  ],
  "replyMoves": [
   "g6g7",
   "f6g6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "1Q6/R6P/5kr1/3pp3/7K/8/1PP5/8 w - - 1 45",
   "line": [
    "h7h8q",
    "g6g7",
    "b8c8",
    "f6g6",
    "c8e6"
   ],
   "finalFen": "7Q/R5r1/4Q1k1/3pp3/7K/8/1PP5/8 b - - 4 47",
   "kind": "mate",
   "finalSan": "Qe6#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 37,
   "explanation": "Qe6# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 4607
  },
  "id": "hgr_1Q6R6P5kr13pp37K81PP58w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "h7h8q",
   "g6g7",
   "b8c8",
   "f6g6",
   "c8e6"
  ],
  "sanLine": [
   "h8=Q+",
   "Rg7",
   "Qbc8",
   "Kg6",
   "Qe6#"
  ],
  "bestMove": "h7h8q",
  "bestMoveSan": "h8=Q+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "1Q6/R6P/5kr1/3pp3/7K/8/1PP5/8 w - - 1 45",
  "sourceMoveNumber": 45,
  "adaptationNote": null,
  "pv": [
   "h7h8q",
   "g6g7",
   "b8c8",
   "f6g6",
   "c8e6"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797616218387
 },
 {
  "fen": "8/2b2p1k/6p1/8/6p1/4qP1P/2Q5/7K b - - 1 51",
  "solutionMoves": [
   "e3e1",
   "g4h3",
   "e1g3"
  ],
  "replyMoves": [
   "h1g2",
   "g2h3"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/2b2p1k/6p1/8/6p1/4qP1P/2Q5/7K b - - 1 51",
   "line": [
    "e3e1",
    "h1g2",
    "g4h3",
    "g2h3",
    "e1g3"
   ],
   "finalFen": "8/2b2p1k/6p1/8/8/5PqK/2Q5/8 w - - 1 54",
   "kind": "mate",
   "finalSan": "Qg3#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 40,
   "explanation": "Qg3# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 7258
  },
  "id": "hgr_82b2p1k6p186p14qP1P2Q57Kb",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "e3e1",
   "h1g2",
   "g4h3",
   "g2h3",
   "e1g3"
  ],
  "sanLine": [
   "Qe1+",
   "Kg2",
   "gxh3+",
   "Kxh3",
   "Qg3#"
  ],
  "bestMove": "e3e1",
  "bestMoveSan": "Qe1+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/2b2p1k/6p1/8/6p1/4qP1P/2Q5/7K b - - 1 51",
  "sourceMoveNumber": 51,
  "adaptationNote": null,
  "pv": [
   "e3e1",
   "h1g2",
   "g4h3",
   "g2h3",
   "e1g3"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797616156274
 },
 {
  "fen": "8/5p2/8/4b3/5k1K/6p1/8/8 b - - 1 68",
  "solutionMoves": [
   "g3g2",
   "g2g1q",
   "g1g6"
  ],
  "replyMoves": [
   "h4h5",
   "h5h6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/5p2/8/4b3/5k1K/6p1/8/8 b - - 1 68",
   "line": [
    "g3g2",
    "h4h5",
    "g2g1q",
    "h5h6",
    "g1g6"
   ],
   "finalFen": "8/5p2/6qK/4b3/5k2/8/8/8 w - - 2 71",
   "kind": "mate",
   "finalSan": "Qg6#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 16,
   "explanation": "Qg6# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 4571
  },
  "id": "hgr_85p284b35k1K6p188b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "g3g2",
   "h4h5",
   "g2g1q",
   "h5h6",
   "g1g6"
  ],
  "sanLine": [
   "g2",
   "Kh5",
   "g1=Q",
   "Kh6",
   "Qg6#"
  ],
  "bestMove": "g3g2",
  "bestMoveSan": "g2",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/5p2/8/4b3/5k1K/6p1/8/8 b - - 1 68",
  "sourceMoveNumber": 68,
  "adaptationNote": null,
  "pv": [
   "g3g2",
   "h4h5",
   "g2g1q",
   "h5h6",
   "g1g6"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797616118048
 },
 {
  "id": "hgr_3k47n1p1P4P1p56q12P1R2p1PQ3p15RK1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3k4/7n/1p1P4/P1p5/6q1/2P1R2p/1PQ3p1/5RK1 b - - 1 39",
  "sideToMove": "b",
  "line": [
   "h3h2",
   "g1h2",
   "g2f1q",
   "e3e8",
   "d8e8"
  ],
  "sanLine": [
   "h2+",
   "Kxh2",
   "gxf1=Q",
   "Re8+",
   "Kxe8"
  ],
  "finalType": "major_win",
  "difficulty": 32,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h3h2",
  "bestMoveSan": "h2+",
  "solutionMoves": [
   "h3h2",
   "g2f1q",
   "d8e8"
  ],
  "replyMoves": [
   "g1h2",
   "e3e8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3k4/7n/1p1P4/P1p5/6q1/2P1R2p/1PQ3p1/5RK1 b - - 1 39",
   "line": [
    "h3h2",
    "g1h2",
    "g2f1q",
    "e3e8",
    "d8e8"
   ],
   "finalFen": "4k3/7n/1p1P4/P1p5/6q1/2P5/1PQ4K/5q2 w - - 0 42",
   "kind": "material",
   "finalSan": "Kxe8",
   "gain": 14,
   "checkedReplies": 20,
   "checkedAlternatives": 1,
   "explanation": "Kxe8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 14 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kd7",
   "alternativeLine": [
    "Kd7",
    "Qxh7+",
    "Kc6",
    "Qc7+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 271
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 17 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3k4/7n/1p1P4/P1p5/6q1/2P1R2p/1PQ3p1/5RK1 b - - 1 39",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 32,
  "ratingEstimate": null,
  "pv": [
   "h3h2",
   "g1h2",
   "g2f1q",
   "e3e8",
   "d8e8"
  ],
  "evalBefore": 2034,
  "publishedAt": 1797598501647
 },
 {
  "id": "hgr_4k2Bp2b3P2n1p31B1n1pR13P4b2KPP2r4P26R1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4k2B/p2b3P/2n1p3/1B1n1pR1/3P4/b2KPP2/r4P2/6R1 b - - 2 37",
  "sideToMove": "b",
  "line": [
   "c6e5",
   "d4e5",
   "d7b5",
   "d3d4",
   "a2d2"
  ],
  "sanLine": [
   "Ne5+",
   "dxe5",
   "Bxb5+",
   "Kd4",
   "Rd2#"
  ],
  "finalType": "mate",
  "difficulty": 66,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c6e5",
  "bestMoveSan": "Ne5+",
  "solutionMoves": [
   "c6e5",
   "d7b5",
   "a2d2"
  ],
  "replyMoves": [
   "d4e5",
   "d3d4"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4k2B/p2b3P/2n1p3/1B1n1pR1/3P4/b2KPP2/r4P2/6R1 b - - 2 37",
   "line": [
    "c6e5",
    "d4e5",
    "d7b5",
    "d3d4",
    "a2d2"
   ],
   "finalFen": "4k2B/p6P/4p3/1b1nPpR1/3K4/b3PP2/3r1P2/6R1 w - - 2 40",
   "kind": "mate",
   "finalSan": "Rd2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 36,
   "explanation": "Rd2# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 36 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Bf8",
   "alternativeLine": [
    "Bf8",
    "Rxf5",
    "Ra4#"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": 2
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "n",
     "offerUci": "c6e5",
     "replyUci": "d4e5",
     "square": "e5",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "mate",
     "continuationType": "mate",
     "continuationEval": 2
    }
   ]
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4k2B/p2b3P/2n1p3/1B1n1pR1/3P4/b2KPP2/r4P2/6R1 b - - 2 37",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 66,
  "ratingEstimate": null,
  "pv": [
   "c6e5",
   "d4e5",
   "d7b5",
   "d3d4",
   "a2d2"
  ],
  "evalBefore": 9970,
  "publishedAt": 1797598407176
 },
 {
  "id": "hgr_5n1k8p3Q32p3K14B2P8Pq68w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5n1k/8/p3Q3/2p3K1/4B2P/8/Pq6/8 w - - 0 41",
  "sideToMove": "w",
  "line": [
   "e6h6",
   "h8g8",
   "e4d5",
   "f8e6",
   "d5e6"
  ],
  "sanLine": [
   "Qh6+",
   "Kg8",
   "Bd5+",
   "Ne6+",
   "Bxe6#"
  ],
  "finalType": "mate",
  "difficulty": 49,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e6h6",
  "bestMoveSan": "Qh6+",
  "solutionMoves": [
   "e6h6",
   "e4d5",
   "d5e6"
  ],
  "replyMoves": [
   "h8g8",
   "f8e6"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5n1k/8/p3Q3/2p3K1/4B2P/8/Pq6/8 w - - 0 41",
   "line": [
    "e6h6",
    "h8g8",
    "e4d5",
    "f8e6",
    "d5e6"
   ],
   "finalFen": "6k1/8/p3B2Q/2p3K1/7P/8/Pq6/8 b - - 0 43",
   "kind": "mate",
   "finalSan": "Bxe6#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 5,
   "explanation": "Bxe6# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 5 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Qxe6+",
   "alternativeLine": [
    "Qxe6+",
    "Kf8",
    "Qf7#"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": 2
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5n1k/8/p3Q3/2p3K1/4B2P/8/Pq6/8 w - - 0 41",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 49,
  "ratingEstimate": null,
  "pv": [
   "e6h6",
   "h8g8",
   "e4d5",
   "f8e6",
   "d5e6"
  ],
  "evalBefore": 9970,
  "publishedAt": 1797598322516
 },
 {
  "id": "hgr_5r24kPpNp71pp4p6b18PP1K45R2w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5r2/4kPpN/p7/1pp4p/6b1/8/PP1K4/5R2 w - - 2 33",
  "sideToMove": "w",
  "line": [
   "f1e1",
   "e7f7",
   "e1f1",
   "f7g8",
   "h7f8"
  ],
  "sanLine": [
   "Re1+",
   "Kxf7",
   "Rf1+",
   "Kg8",
   "Nxf8"
  ],
  "finalType": "skewer",
  "difficulty": 42,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f1e1",
  "bestMoveSan": "Re1+",
  "solutionMoves": [
   "f1e1",
   "e1f1",
   "h7f8"
  ],
  "replyMoves": [
   "e7f7",
   "f7g8"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5r2/4kPpN/p7/1pp4p/6b1/8/PP1K4/5R2 w - - 2 33",
   "line": [
    "f1e1",
    "e7f7",
    "e1f1",
    "f7g8",
    "h7f8"
   ],
   "finalFen": "5Nk1/6p1/p7/1pp4p/6b1/8/PP1K4/5R2 b - - 0 35",
   "kind": "material",
   "finalSan": "Nxf8",
   "gain": 4,
   "checkedReplies": 15,
   "checkedAlternatives": 26,
   "explanation": "Nxf8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rxf8+",
   "alternativeLine": [
    "Rxf8+",
    "Kxh7",
    "Ke3",
    "Be6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 42
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rf1+): La torre a f1 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Nxf8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5r2/4kPpN/p7/1pp4p/6b1/8/PP1K4/5R2 w - - 2 33",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 42,
  "ratingEstimate": null,
  "pv": [
   "f1e1",
   "e7f7",
   "e1f1",
   "f7g8",
   "h7f8"
  ],
  "evalBefore": 475,
  "publishedAt": 1797545537432
 },
 {
  "id": "hgr_5rk1pp3p1p4b1p1q2p3Q1brP4P3B1P11P3PBPR4R",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5rk1/pp3p1p/4b1p1/q2p3Q/1brP4/P3B1P1/1P3PBP/R4RK1 w - - 0 18",
  "sideToMove": "w",
  "line": [
   "h5e5",
   "b4d2",
   "b2b4",
   "d2e3",
   "b4a5"
  ],
  "sanLine": [
   "Qe5",
   "Bd2",
   "b4",
   "Bxe3",
   "bxa5"
  ],
  "finalType": "pin",
  "difficulty": 39,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h5e5",
  "bestMoveSan": "Qe5",
  "solutionMoves": [
   "h5e5",
   "b2b4",
   "b4a5"
  ],
  "replyMoves": [
   "b4d2",
   "d2e3"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5rk1/pp3p1p/4b1p1/q2p3Q/1brP4/P3B1P1/1P3PBP/R4RK1 w - - 0 18",
   "line": [
    "h5e5",
    "b4d2",
    "b2b4",
    "d2e3",
    "b4a5"
   ],
   "finalFen": "5rk1/pp3p1p/4b1p1/P2pQ3/2rP4/P3b1P1/5PBP/R4RK1 b - - 0 20",
   "kind": "material",
   "finalSan": "bxa5",
   "gain": 5,
   "checkedReplies": 35,
   "checkedAlternatives": 35,
   "explanation": "bxa5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "fxe3",
   "alternativeLine": [
    "fxe3",
    "Qd8",
    "Rac1",
    "b5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -9
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "Primera jugada (Qe5): La dama a e5 clava el peó contra la dama. La jugada final (bxa5) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5rk1/pp3p1p/4b1p1/q2p3Q/1brP4/P3B1P1/1P3PBP/R4RK1 w - - 0 18",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 39,
  "ratingEstimate": null,
  "pv": [
   "h5e5",
   "b4d2",
   "b2b4",
   "d2e3",
   "b4a5"
  ],
  "evalBefore": 455,
  "publishedAt": 1797545488342
 },
 {
  "id": "hgr_rnb2k1r2N2p2pp5p6p16p14b1B1PqP1B1PPR2Q3K",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "rnb2k1r/2N2p2/pp5p/6p1/6p1/4b1B1/PqP1B1PP/R2Q3K w - - 2 19",
  "sideToMove": "w",
  "line": [
   "d1d6",
   "f8g8",
   "g3e5",
   "b2e5",
   "d6e5"
  ],
  "sanLine": [
   "Qd6+",
   "Kg8",
   "Be5",
   "Qxe5",
   "Qxe5"
  ],
  "finalType": "fork",
  "difficulty": 58,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d1d6",
  "bestMoveSan": "Qd6+",
  "solutionMoves": [
   "d1d6",
   "g3e5",
   "d6e5"
  ],
  "replyMoves": [
   "f8g8",
   "b2e5"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "rnb2k1r/2N2p2/pp5p/6p1/6p1/4b1B1/PqP1B1PP/R2Q3K w - - 2 19",
   "line": [
    "d1d6",
    "f8g8",
    "g3e5",
    "b2e5",
    "d6e5"
   ],
   "finalFen": "rnb3kr/2N2p2/pp5p/4Q1p1/6p1/4b3/P1P1B1PP/R6K b - - 0 21",
   "kind": "material",
   "finalSan": "Qxe5",
   "gain": 6,
   "checkedReplies": 23,
   "checkedAlternatives": 45,
   "explanation": "Qxe5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rd1",
   "alternativeLine": [
    "Rd1",
    "Qxd6",
    "Rxd6",
    "Kg7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -711
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "b",
     "offerUci": "g3e5",
     "replyUci": "b2e5",
     "square": "e5",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 585
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "La dama a e5 ataca alhora la torre i l'alfil.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "rnb2k1r/2N2p2/pp5p/6p1/6p1/4b1B1/PqP1B1PP/R2Q3K w - - 2 19",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 58,
  "ratingEstimate": null,
  "pv": [
   "d1d6",
   "f8g8",
   "g3e5",
   "b2e5",
   "d6e5"
  ],
  "evalBefore": 534,
  "publishedAt": 1797545410288
 },
 {
  "fen": "6r1/4kp1p/4b3/4P2P/1K6/4P1P1/p7/8 b - - 1 42",
  "solutionMoves": [
   "a2a1q",
   "g8b8",
   "a1c3"
  ],
  "replyMoves": [
   "h5h6",
   "b4c5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6r1/4kp1p/4b3/4P2P/1K6/4P1P1/p7/8 b - - 1 42",
   "line": [
    "a2a1q",
    "h5h6",
    "g8b8",
    "b4c5",
    "a1c3"
   ],
   "finalFen": "1r6/4kp1p/4b2P/2K1P3/8/2q1P1P1/8/8 w - - 3 45",
   "kind": "mate",
   "finalSan": "Qc3#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 30,
   "explanation": "Qc3# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 23460
  },
  "id": "hgr_6r14kp1p4b34P2P1K64P1P1p78b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "a2a1q",
   "h5h6",
   "g8b8",
   "b4c5",
   "a1c3"
  ],
  "sanLine": [
   "a1=Q",
   "h6",
   "Rb8+",
   "Kc5",
   "Qc3#"
  ],
  "bestMove": "a2a1q",
  "bestMoveSan": "a1=Q",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6r1/4kp1p/4b3/4P2P/1K6/4P1P1/p7/8 b - - 1 42",
  "sourceMoveNumber": 42,
  "adaptationNote": null,
  "pv": [
   "a2a1q",
   "h5h6",
   "g8b8",
   "b4c5",
   "a1c3"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797530511990
 },
 {
  "fen": "7r/8/1p6/p1r1R3/k2p3p/P2B4/1PP4P/2K1R3 w - - 0 33",
  "solutionMoves": [
   "c1b1",
   "b1a2",
   "b2b3"
  ],
  "replyMoves": [
   "h8h7",
   "h7h8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "7r/8/1p6/p1r1R3/k2p3p/P2B4/1PP4P/2K1R3 w - - 0 33",
   "line": [
    "c1b1",
    "h8h7",
    "b1a2",
    "h7h8",
    "b2b3"
   ],
   "finalFen": "7r/8/1p6/p1r1R3/k2p3p/PP1B4/K1P4P/4R3 b - - 0 35",
   "kind": "mate",
   "finalSan": "b3#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 34,
   "explanation": "b3# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 23044
  },
  "id": "hgr_7r81p6p1r1R3k2p3pP2B41PP4P2K1R3w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "c1b1",
   "h8h7",
   "b1a2",
   "h7h8",
   "b2b3"
  ],
  "sanLine": [
   "Kb1",
   "Rh7",
   "Ka2",
   "Rh8",
   "b3#"
  ],
  "bestMove": "c1b1",
  "bestMoveSan": "Kb1",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "7r/8/1p6/p1r1R3/k2p3p/P2B4/1PP4P/2K1R3 w - - 0 33",
  "sourceMoveNumber": 33,
  "adaptationNote": null,
  "pv": [
   "c1b1",
   "h8h7",
   "b1a2",
   "h7h8",
   "b2b3"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797530332775
 },
 {
  "id": "hgr_4k3pp4p12p1q32p2pr12P4p1PB1PPbbP3QR1PR6K",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4k3/pp4p1/2p1q3/2p2pr1/2P4p/1PB1PPbb/P3QR1P/R6K b - - 3 23",
  "sideToMove": "b",
  "line": [
   "g3f2",
   "e2f2",
   "h3g2",
   "f2g2",
   "g5g2"
  ],
  "sanLine": [
   "Bxf2",
   "Qxf2",
   "Bg2+",
   "Qxg2",
   "Rxg2"
  ],
  "finalType": "major_win",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g3f2",
  "bestMoveSan": "Bxf2",
  "solutionMoves": [
   "g3f2",
   "h3g2",
   "g5g2"
  ],
  "replyMoves": [
   "e2f2",
   "f2g2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4k3/pp4p1/2p1q3/2p2pr1/2P4p/1PB1PPbb/P3QR1P/R6K b - - 3 23",
   "line": [
    "g3f2",
    "e2f2",
    "h3g2",
    "f2g2",
    "g5g2"
   ],
   "finalFen": "4k3/pp4p1/2p1q3/2p2p2/2P4p/1PB1PP2/P5rP/R6K w - - 0 26",
   "kind": "material",
   "finalSan": "Rxg2",
   "gain": 3,
   "checkedReplies": 22,
   "checkedAlternatives": 30,
   "explanation": "Rxg2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qxe3",
   "alternativeLine": [
    "Qxe3",
    "Re1",
    "Qxe1+",
    "Bxe1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -434
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 8 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4k3/pp4p1/2p1q3/2p2pr1/2P4p/1PB1PPbb/P3QR1P/R6K b - - 3 23",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "g3f2",
   "e2f2",
   "h3g2",
   "f2g2",
   "g5g2"
  ],
  "evalBefore": 509,
  "publishedAt": 1797513251741
 },
 {
  "id": "hgr_rnbqk2rpppp1ppp883Pn2N4P3PPP1B1PPRNBQK2R",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "rnbqk2r/pppp1ppp/8/8/3Pn2N/4P3/PPP1B1PP/RNBQK2R b KQkq - 0 7",
  "sideToMove": "b",
  "line": [
   "d8h4",
   "g2g3",
   "e4g3",
   "h2g3",
   "h4h1"
  ],
  "sanLine": [
   "Qxh4+",
   "g3",
   "Nxg3",
   "hxg3",
   "Qxh1+"
  ],
  "finalType": "pin",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d8h4",
  "bestMoveSan": "Qxh4+",
  "solutionMoves": [
   "d8h4",
   "e4g3",
   "h4h1"
  ],
  "replyMoves": [
   "g2g3",
   "h2g3"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "rnbqk2r/pppp1ppp/8/8/3Pn2N/4P3/PPP1B1PP/RNBQK2R b KQkq - 0 7",
   "line": [
    "d8h4",
    "g2g3",
    "e4g3",
    "h2g3",
    "h4h1"
   ],
   "finalFen": "rnb1k2r/pppp1ppp/8/8/3P4/4P1P1/PPP1B3/RNBQK2q w Qkq - 0 10",
   "kind": "material",
   "finalSan": "Qxh1+",
   "gain": 6,
   "checkedReplies": 3,
   "checkedAlternatives": 35,
   "explanation": "Qxh1+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qxg3+",
   "alternativeLine": [
    "Qxg3+",
    "Kd2",
    "d5",
    "Nc3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -462
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "skewer",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "Primera jugada (Qxh4+): La dama a h4 clava el peó contra la torre. La jugada final (Qxh1+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "rnbqk2r/pppp1ppp/8/8/3Pn2N/4P3/PPP1B1PP/RNBQK2R b KQkq - 0 7",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "d8h4",
   "g2g3",
   "e4g3",
   "h2g3",
   "h4h1"
  ],
  "evalBefore": 453,
  "publishedAt": 1797513088178
 },
 {
  "id": "hgr_84qpk16p12Rp1b23P1n24P1KP6P14QN2b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/4qpk1/6p1/2Rp1b2/3P1n2/4P1KP/6P1/4QN2 b - - 2 45",
  "sideToMove": "b",
  "line": [
   "e7g5",
   "g3f3",
   "f5e4",
   "f3f2",
   "g5g2"
  ],
  "sanLine": [
   "Qg5+",
   "Kf3",
   "Be4+",
   "Kf2",
   "Qxg2#"
  ],
  "finalType": "mate",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e7g5",
  "bestMoveSan": "Qg5+",
  "solutionMoves": [
   "e7g5",
   "f5e4",
   "g5g2"
  ],
  "replyMoves": [
   "g3f3",
   "f3f2"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/4qpk1/6p1/2Rp1b2/3P1n2/4P1KP/6P1/4QN2 b - - 2 45",
   "line": [
    "e7g5",
    "g3f3",
    "f5e4",
    "f3f2",
    "g5g2"
   ],
   "finalFen": "8/5pk1/6p1/2Rp4/3Pbn2/4P2P/5Kq1/4QN2 w - - 0 48",
   "kind": "mate",
   "finalSan": "Qxg2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 30,
   "explanation": "Qxg2# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 30 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Nd3+",
   "alternativeLine": [
    "Nd3+",
    "Ke2",
    "Qxg2+",
    "Qf2"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": 4
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "fork",
   "skewer",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/4qpk1/6p1/2Rp1b2/3P1n2/4P1KP/6P1/4QN2 b - - 2 45",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "e7g5",
   "g3f3",
   "f5e4",
   "f3f2",
   "g5g2"
  ],
  "evalBefore": 9940,
  "publishedAt": 1797513051491
 },
 {
  "id": "hgr_r2qr3pb1n1Qpk1p2p1N13p42PP41P3R2P3n1PPR1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r2qr3/pb1n1Qpk/1p2p1N1/3p4/2PP4/1P3R2/P3n1PP/R1b4K w - - 0 22",
  "sideToMove": "w",
  "line": [
   "a1c1",
   "d8g5",
   "f3h3",
   "g5h6",
   "h3h6"
  ],
  "sanLine": [
   "Rxc1",
   "Qg5",
   "Rh3+",
   "Qh6",
   "Rxh6+"
  ],
  "finalType": "major_win",
  "difficulty": 55,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a1c1",
  "bestMoveSan": "Rxc1",
  "solutionMoves": [
   "a1c1",
   "f3h3",
   "h3h6"
  ],
  "replyMoves": [
   "d8g5",
   "g5h6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r2qr3/pb1n1Qpk/1p2p1N1/3p4/2PP4/1P3R2/P3n1PP/R1b4K w - - 0 22",
   "line": [
    "a1c1",
    "d8g5",
    "f3h3",
    "g5h6",
    "h3h6"
   ],
   "finalFen": "r3r3/pb1n1Qpk/1p2p1NR/3p4/2PP4/1P6/P3n1PP/2R4K b - - 0 24",
   "kind": "material",
   "finalSan": "Rxh6+",
   "gain": 7,
   "checkedReplies": 1,
   "checkedAlternatives": 41,
   "explanation": "Rxh6+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 7 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nf4",
   "alternativeLine": [
    "Nf4",
    "Nxf4",
    "Rxh6+",
    "Kxh6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 113
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 1,
     "offered": "r",
     "offerUci": "a1c1",
     "replyUci": "d8g5",
     "captureUci": "e2c1",
     "acceptedFen": "r2qr3/pb1n1Qpk/1p2p1N1/3p4/2PP4/1P3R2/P5PP/2n4K w - - 0 23",
     "square": "c1",
     "loss": 2,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "mate",
     "captureEval": 2
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 12 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r2qr3/pb1n1Qpk/1p2p1N1/3p4/2PP4/1P3R2/P3n1PP/R1b4K w - - 0 22",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 55,
  "ratingEstimate": null,
  "pv": [
   "a1c1",
   "d8g5",
   "f3h3",
   "g5h6",
   "h3h6"
  ],
  "evalBefore": 500,
  "publishedAt": 1797466260007
 },
 {
  "id": "hgr_85qk14p33bN2p3Pp1pP4P1Q13rr1P12R3K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/5qk1/4p3/3bN2p/3Pp1pP/4P1Q1/3rr1P1/2R3K1 w - - 0 36",
  "sideToMove": "w",
  "line": [
   "e5f7",
   "e2g2",
   "g3g2",
   "d2g2",
   "g1g2"
  ],
  "sanLine": [
   "Nxf7",
   "Rxg2+",
   "Qxg2",
   "Rxg2+",
   "Kxg2"
  ],
  "finalType": "major_win",
  "difficulty": 31,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e5f7",
  "bestMoveSan": "Nxf7",
  "solutionMoves": [
   "e5f7",
   "g3g2",
   "g1g2"
  ],
  "replyMoves": [
   "e2g2",
   "d2g2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/5qk1/4p3/3bN2p/3Pp1pP/4P1Q1/3rr1P1/2R3K1 w - - 0 36",
   "line": [
    "e5f7",
    "e2g2",
    "g3g2",
    "d2g2",
    "g1g2"
   ],
   "finalFen": "8/5Nk1/4p3/3b3p/3Pp1pP/4P3/6K1/2R5 b - - 0 38",
   "kind": "material",
   "finalSan": "Kxg2",
   "gain": 6,
   "checkedReplies": 14,
   "checkedAlternatives": 2,
   "explanation": "Kxg2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kf1",
   "alternativeLine": [
    "Kf1",
    "Rh2",
    "Rc7",
    "Kg8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -49
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 9 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/5qk1/4p3/3bN2p/3Pp1pP/4P1Q1/3rr1P1/2R3K1 w - - 0 36",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 31,
  "ratingEstimate": null,
  "pv": [
   "e5f7",
   "e2g2",
   "g3g2",
   "d2g2",
   "g1g2"
  ],
  "evalBefore": 300,
  "publishedAt": 1797466174131
 },
 {
  "id": "hgr_4rk22R3pp8pp1B1p25PP13n4PP3P1P5K2bg3",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4rk2/2R3pp/8/pp1B1p2/5PP1/3n4/PP3P1P/5K2 b - g3 0 33",
  "sideToMove": "b",
  "line": [
   "e8e1",
   "f1g2",
   "d3f4",
   "g2f3",
   "f4d5"
  ],
  "sanLine": [
   "Re1+",
   "Kg2",
   "Nxf4+",
   "Kf3",
   "Nxd5"
  ],
  "finalType": "fork",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e8e1",
  "bestMoveSan": "Re1+",
  "solutionMoves": [
   "e8e1",
   "d3f4",
   "f4d5"
  ],
  "replyMoves": [
   "f1g2",
   "g2f3"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4rk2/2R3pp/8/pp1B1p2/5PP1/3n4/PP3P1P/5K2 b - g3 0 33",
   "line": [
    "e8e1",
    "f1g2",
    "d3f4",
    "g2f3",
    "f4d5"
   ],
   "finalFen": "5k2/2R3pp/8/pp1n1p2/6P1/5K2/PP3P1P/4r3 w - - 0 36",
   "kind": "material",
   "finalSan": "Nxd5",
   "gain": 3,
   "checkedReplies": 23,
   "checkedAlternatives": 29,
   "explanation": "Nxd5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ne6",
   "alternativeLine": [
    "Ne6",
    "Bxe6",
    "Rxe6",
    "g5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -53
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nxf4+): El cavall a f4 ataca alhora l'alfil i el rei. La jugada final (Nxd5) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4rk2/2R3pp/8/pp1B1p2/5PP1/3n4/PP3P1P/5K2 b - g3 0 33",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "e8e1",
   "f1g2",
   "d3f4",
   "g2f3",
   "f4d5"
  ],
  "evalBefore": 411,
  "publishedAt": 1797466137090
 },
 {
  "fen": "8/R7/8/4Q3/5p2/5k2/1PK5/8 w - - 4 52",
  "solutionMoves": [
   "a7g7",
   "e5f4",
   "g7e7"
  ],
  "replyMoves": [
   "f3f2",
   "f2e1"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/R7/8/4Q3/5p2/5k2/1PK5/8 w - - 4 52",
   "line": [
    "a7g7",
    "f3f2",
    "e5f4",
    "f2e1",
    "g7e7"
   ],
   "finalFen": "8/4R3/8/8/5Q2/8/1PK5/4k3 b - - 2 54",
   "kind": "mate",
   "finalSan": "Re7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 45,
   "explanation": "Re7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 56158
  },
  "id": "hgr_8R784Q35p25k21PK58w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "a7g7",
   "f3f2",
   "e5f4",
   "f2e1",
   "g7e7"
  ],
  "sanLine": [
   "Rg7",
   "Kf2",
   "Qxf4+",
   "Ke1",
   "Re7#"
  ],
  "bestMove": "a7g7",
  "bestMoveSan": "Rg7",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/R7/8/4Q3/5p2/5k2/1PK5/8 w - - 4 52",
  "sourceMoveNumber": 52,
  "adaptationNote": null,
  "pv": [
   "a7g7",
   "f3f2",
   "e5f4",
   "f2e1",
   "g7e7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797455665971
 },
 {
  "id": "hgr_b4k22Q54p1p11p3nB12pP2P12P4q1P2KP28w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "b4k2/2Q5/4p1p1/1p3nB1/2pP2P1/2P4q/1P2KP2/8 w - - 2 42",
  "sideToMove": "w",
  "line": [
   "c7b8",
   "f8f7",
   "b8a7",
   "f7g8",
   "a7a8"
  ],
  "sanLine": [
   "Qb8+",
   "Kf7",
   "Qa7+",
   "Kg8",
   "Qxa8+"
  ],
  "finalType": "fork",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c7b8",
  "bestMoveSan": "Qb8+",
  "solutionMoves": [
   "c7b8",
   "b8a7",
   "a7a8"
  ],
  "replyMoves": [
   "f8f7",
   "f7g8"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "b4k2/2Q5/4p1p1/1p3nB1/2pP2P1/2P4q/1P2KP2/8 w - - 2 42",
   "line": [
    "c7b8",
    "f8f7",
    "b8a7",
    "f7g8",
    "a7a8"
   ],
   "finalFen": "Q5k1/8/4p1p1/1p3nB1/2pP2P1/2P4q/1P2KP2/8 b - - 0 44",
   "kind": "material",
   "finalSan": "Qxa8+",
   "gain": 3,
   "checkedReplies": 3,
   "checkedAlternatives": 34,
   "explanation": "Qxa8+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "gxf5",
   "alternativeLine": [
    "gxf5",
    "Qd3+",
    "Ke1",
    "Qb1+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qa7+): La dama a a7 ataca alhora el rei i l'alfil. La jugada final (Qxa8+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "b4k2/2Q5/4p1p1/1p3nB1/2pP2P1/2P4q/1P2KP2/8 w - - 2 42",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "c7b8",
   "f8f7",
   "b8a7",
   "f7g8",
   "a7a8"
  ],
  "evalBefore": 388,
  "publishedAt": 1797442220122
 },
 {
  "id": "hgr_3r2k15pPp2pbb2Pp5P1N1P1p3P1K1Q33q46R1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3r2k1/5pPp/2pbb2P/p5P1/N1P1p3/P1K1Q3/3q4/6R1 w - - 0 36",
  "sideToMove": "w",
  "line": [
   "e3d2",
   "d6e5",
   "c3c2",
   "d8d2",
   "c2d2"
  ],
  "sanLine": [
   "Qxd2",
   "Be5+",
   "Kc2",
   "Rxd2+",
   "Kxd2"
  ],
  "finalType": "major_win",
  "difficulty": 32,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e3d2",
  "bestMoveSan": "Qxd2",
  "solutionMoves": [
   "e3d2",
   "c3c2",
   "c2d2"
  ],
  "replyMoves": [
   "d6e5",
   "d8d2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3r2k1/5pPp/2pbb2P/p5P1/N1P1p3/P1K1Q3/3q4/6R1 w - - 0 36",
   "line": [
    "e3d2",
    "d6e5",
    "c3c2",
    "d8d2",
    "c2d2"
   ],
   "finalFen": "6k1/5pPp/2p1b2P/p3b1P1/N1P1p3/P7/3K4/6R1 b - - 0 38",
   "kind": "material",
   "finalSan": "Kxd2",
   "gain": 4,
   "checkedReplies": 23,
   "checkedAlternatives": 3,
   "explanation": "Kxd2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kb3",
   "alternativeLine": [
    "Kb3",
    "e3",
    "Re1",
    "Rd3+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -562
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3r2k1/5pPp/2pbb2P/p5P1/N1P1p3/P1K1Q3/3q4/6R1 w - - 0 36",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 32,
  "ratingEstimate": null,
  "pv": [
   "e3d2",
   "d6e5",
   "c3c2",
   "d8d2",
   "c2d2"
  ],
  "evalBefore": 357,
  "publishedAt": 1797442047577
 },
 {
  "id": "hgr_rnb1k2rpp3ppp81n2p31b2P37PPP1B1PP1RN2KB1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "rnb1k2r/pp3ppp/8/1n2p3/1b2P3/7P/PP1B1PP1/RN2KB1R w KQkq - 0 11",
  "sideToMove": "w",
  "line": [
   "f1b5",
   "c8d7",
   "b5d7",
   "e8d7",
   "d2b4"
  ],
  "sanLine": [
   "Bxb5+",
   "Bd7",
   "Bxd7+",
   "Kxd7",
   "Bxb4"
  ],
  "finalType": "major_win",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f1b5",
  "bestMoveSan": "Bxb5+",
  "solutionMoves": [
   "f1b5",
   "b5d7",
   "d2b4"
  ],
  "replyMoves": [
   "c8d7",
   "e8d7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "rnb1k2r/pp3ppp/8/1n2p3/1b2P3/7P/PP1B1PP1/RN2KB1R w KQkq - 0 11",
   "line": [
    "f1b5",
    "c8d7",
    "b5d7",
    "e8d7",
    "d2b4"
   ],
   "finalFen": "rn5r/pp1k1ppp/8/4p3/1B2P3/7P/PP3PP1/RN2K2R b KQ - 0 13",
   "kind": "material",
   "finalSan": "Bxb4",
   "gain": 6,
   "checkedReplies": 23,
   "checkedAlternatives": 18,
   "explanation": "Bxb4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nc3",
   "alternativeLine": [
    "Nc3",
    "Bxc3",
    "Bxc3",
    "Nc6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 1
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia guanya material decisiu (6 punts nets).",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "rnb1k2r/pp3ppp/8/1n2p3/1b2P3/7P/PP1B1PP1/RN2KB1R w KQkq - 0 11",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "f1b5",
   "c8d7",
   "b5d7",
   "e8d7",
   "d2b4"
  ],
  "evalBefore": 517,
  "publishedAt": 1797441551340
 },
 {
  "fen": "r4r2/1pR5/8/p1Q1pp2/kN2q3/P7/1PP2P2/1K6 w - - 2 32",
  "solutionMoves": [
   "b1a2",
   "c5d5",
   "b2b3"
  ],
  "replyMoves": [
   "e4d5",
   "a8b8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "r4r2/1pR5/8/p1Q1pp2/kN2q3/P7/1PP2P2/1K6 w - - 2 32",
   "line": [
    "b1a2",
    "e4d5",
    "c5d5",
    "a8b8",
    "b2b3"
   ],
   "finalFen": "1r3r2/1pR5/8/p2Qpp2/kN6/PP6/K1P2P2/8 b - - 0 34",
   "kind": "mate",
   "finalSan": "b3#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 32,
   "explanation": "b3# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 5745
  },
  "id": "hgr_r4r21pR58p1Q1pp2kN2q3P71PP2P21K6w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "b1a2",
   "e4d5",
   "c5d5",
   "a8b8",
   "b2b3"
  ],
  "sanLine": [
   "Ka2",
   "Qd5+",
   "Qxd5",
   "Rab8",
   "b3#"
  ],
  "bestMove": "b1a2",
  "bestMoveSan": "Ka2",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "r4r2/1pR5/8/p1Q1pp2/kN2q3/P7/1PP2P2/1K6 w - - 2 32",
  "sourceMoveNumber": 32,
  "adaptationNote": null,
  "pv": [
   "b1a2",
   "e4d5",
   "c5d5",
   "a8b8",
   "b2b3"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797401281854
 },
 {
  "fen": "8/4RP2/8/2k4p/7P/1PP5/K7/8 w - - 1 52",
  "solutionMoves": [
   "f7f8q",
   "f8h6",
   "e7e5"
  ],
  "replyMoves": [
   "c5b6",
   "b6c5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/4RP2/8/2k4p/7P/1PP5/K7/8 w - - 1 52",
   "line": [
    "f7f8q",
    "c5b6",
    "f8h6",
    "b6c5",
    "e7e5"
   ],
   "finalFen": "8/8/7Q/2k1R2p/7P/1PP5/K7/8 b - - 4 54",
   "kind": "mate",
   "finalSan": "Re5#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 20,
   "explanation": "Re5# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 9658
  },
  "id": "hgr_84RP282k4p7P1PP5K78w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "f7f8q",
   "c5b6",
   "f8h6",
   "b6c5",
   "e7e5"
  ],
  "sanLine": [
   "f8=Q",
   "Kb6",
   "Qh6+",
   "Kc5",
   "Re5#"
  ],
  "bestMove": "f7f8q",
  "bestMoveSan": "f8=Q",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/4RP2/8/2k4p/7P/1PP5/K7/8 w - - 1 52",
  "sourceMoveNumber": 52,
  "adaptationNote": null,
  "pv": [
   "f7f8q",
   "c5b6",
   "f8h6",
   "b6c5",
   "e7e5"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797400937738
 },
 {
  "fen": "8/4RP2/1k6/7p/7P/1PP5/K7/8 w - - 1 52",
  "solutionMoves": [
   "f7f8q",
   "f8f6",
   "e7e5"
  ],
  "replyMoves": [
   "b6c6",
   "c6d5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/4RP2/1k6/7p/7P/1PP5/K7/8 w - - 1 52",
   "line": [
    "f7f8q",
    "b6c6",
    "f8f6",
    "c6d5",
    "e7e5"
   ],
   "finalFen": "8/8/5Q2/3kR2p/7P/1PP5/K7/8 b - - 4 54",
   "kind": "mate",
   "finalSan": "Re5#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 20,
   "explanation": "Re5# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 10298
  },
  "id": "hgr_84RP21k67p7P1PP5K78w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "f7f8q",
   "b6c6",
   "f8f6",
   "c6d5",
   "e7e5"
  ],
  "sanLine": [
   "f8=Q",
   "Kc6",
   "Qf6+",
   "Kd5",
   "Re5#"
  ],
  "bestMove": "f7f8q",
  "bestMoveSan": "f8=Q",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/4RP2/1k6/7p/7P/1PP5/K7/8 w - - 1 52",
  "sourceMoveNumber": 52,
  "adaptationNote": null,
  "pv": [
   "f7f8q",
   "b6c6",
   "f8f6",
   "c6d5",
   "e7e5"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797400882780
 },
 {
  "id": "hgr_2kr4ppb2R287p1P2r3P2p46PP2R3K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2kr4/ppb2R2/8/7p/1P2r3/P2p4/6PP/2R3K1 w - - 0 29",
  "sideToMove": "w",
  "line": [
   "c1c7",
   "c8b8",
   "c7b7",
   "b8a8",
   "b7a7"
  ],
  "sanLine": [
   "Rcxc7+",
   "Kb8",
   "Rxb7+",
   "Ka8",
   "Rxa7+"
  ],
  "finalType": "major_win",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c1c7",
  "bestMoveSan": "Rcxc7+",
  "solutionMoves": [
   "c1c7",
   "c7b7",
   "b7a7"
  ],
  "replyMoves": [
   "c8b8",
   "b8a8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2kr4/ppb2R2/8/7p/1P2r3/P2p4/6PP/2R3K1 w - - 0 29",
   "line": [
    "c1c7",
    "c8b8",
    "c7b7",
    "b8a8",
    "b7a7"
   ],
   "finalFen": "k2r4/R4R2/8/7p/1P2r3/P2p4/6PP/6K1 b - - 0 31",
   "kind": "material",
   "finalSan": "Rxa7+",
   "gain": 5,
   "checkedReplies": 1,
   "checkedAlternatives": 27,
   "explanation": "Rxa7+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rbd7",
   "alternativeLine": [
    "Rbd7",
    "Ree8",
    "Rxd8+",
    "Rxd8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 97
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia guanya material decisiu (5 punts nets).",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2kr4/ppb2R2/8/7p/1P2r3/P2p4/6PP/2R3K1 w - - 0 29",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "c1c7",
   "c8b8",
   "c7b7",
   "b8a8",
   "b7a7"
  ],
  "evalBefore": 532,
  "publishedAt": 1797388052028
 },
 {
  "id": "hgr_rnb2rk1pp1p1pp14pB1pq72PP42b5PP1N1PPPR2Q",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "rnb2rk1/pp1p1pp1/4pB1p/q7/2PP4/2b5/PP1N1PPP/R2QKB1R b KQ - 1 10",
  "sideToMove": "b",
  "line": [
   "c3d2",
   "d1d2",
   "a5d2",
   "e1d2",
   "g7f6"
  ],
  "sanLine": [
   "Bxd2+",
   "Qxd2",
   "Qxd2+",
   "Kxd2",
   "gxf6"
  ],
  "finalType": "major_win",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c3d2",
  "bestMoveSan": "Bxd2+",
  "solutionMoves": [
   "c3d2",
   "a5d2",
   "g7f6"
  ],
  "replyMoves": [
   "d1d2",
   "e1d2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "rnb2rk1/pp1p1pp1/4pB1p/q7/2PP4/2b5/PP1N1PPP/R2QKB1R b KQ - 1 10",
   "line": [
    "c3d2",
    "d1d2",
    "a5d2",
    "e1d2",
    "g7f6"
   ],
   "finalFen": "rnb2rk1/pp1p1p2/4pp1p/8/2PP4/8/PP1K1PPP/R4B1R w - - 0 13",
   "kind": "material",
   "finalSan": "gxf6",
   "gain": 3,
   "checkedReplies": 27,
   "checkedAlternatives": 16,
   "explanation": "gxf6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "d5",
   "alternativeLine": [
    "d5",
    "Be7",
    "Re8",
    "Ba3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "rnb2rk1/pp1p1pp1/4pB1p/q7/2PP4/2b5/PP1N1PPP/R2QKB1R b KQ - 1 10",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "c3d2",
   "d1d2",
   "a5d2",
   "e1d2",
   "g7f6"
  ],
  "evalBefore": 455,
  "publishedAt": 1797387908012
 },
 {
  "id": "hgr_rnbk1b1rpp2p31q1ppnB182N2PP18PPPB4R2QK1N",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "rnbk1b1r/pp2p3/1q1ppnB1/8/2N2PP1/8/PPPB4/R2QK1NR b KQ - 2 15",
  "sideToMove": "b",
  "line": [
   "h8h1",
   "c4b6",
   "h1g1",
   "e1e2",
   "g1d1"
  ],
  "sanLine": [
   "Rxh1",
   "Nxb6",
   "Rxg1+",
   "Ke2",
   "Rxd1"
  ],
  "finalType": "skewer",
  "difficulty": 45,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h8h1",
  "bestMoveSan": "Rxh1",
  "solutionMoves": [
   "h8h1",
   "h1g1",
   "g1d1"
  ],
  "replyMoves": [
   "c4b6",
   "e1e2"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "rnbk1b1r/pp2p3/1q1ppnB1/8/2N2PP1/8/PPPB4/R2QK1NR b KQ - 2 15",
   "line": [
    "h8h1",
    "c4b6",
    "h1g1",
    "e1e2",
    "g1d1"
   ],
   "finalFen": "rnbk1b2/pp2p3/1N1ppnB1/8/5PP1/8/PPPBK3/R2r4 w - - 0 18",
   "kind": "material",
   "finalSan": "Rxd1",
   "gain": 3,
   "checkedReplies": 35,
   "checkedAlternatives": 26,
   "explanation": "Rxd1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rg2+",
   "alternativeLine": [
    "Rg2+",
    "Kf1",
    "Rxg4",
    "Nxa8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -10
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rxg1+): La torre a g1 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Rxd1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "rnbk1b1r/pp2p3/1q1ppnB1/8/2N2PP1/8/PPPB4/R2QK1NR b KQ - 2 15",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 45,
  "ratingEstimate": null,
  "pv": [
   "h8h1",
   "c4b6",
   "h1g1",
   "e1e2",
   "g1d1"
  ],
  "evalBefore": 557,
  "publishedAt": 1797387833123
 },
 {
  "fen": "r7/pppk1P1R/2p4B/8/1P4P1/8/1PK5/8 w - - 1 35",
  "solutionMoves": [
   "f7f8q",
   "f8f5",
   "h7d7"
  ],
  "replyMoves": [
   "d7e6",
   "e6d6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "r7/pppk1P1R/2p4B/8/1P4P1/8/1PK5/8 w - - 1 35",
   "line": [
    "f7f8q",
    "d7e6",
    "f8f5",
    "e6d6",
    "h7d7"
   ],
   "finalFen": "r7/pppR4/2pk3B/5Q2/1P4P1/8/1PK5/8 b - - 4 37",
   "kind": "mate",
   "finalSan": "Rd7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 22,
   "explanation": "Rd7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 13104
  },
  "id": "hgr_r7pppk1P1R2p4B81P4P181PK58w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "f7f8q",
   "d7e6",
   "f8f5",
   "e6d6",
   "h7d7"
  ],
  "sanLine": [
   "f8=Q+",
   "Ke6",
   "Qf5+",
   "Kd6",
   "Rd7#"
  ],
  "bestMove": "f7f8q",
  "bestMoveSan": "f8=Q+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "r7/pppk1P1R/2p4B/8/1P4P1/8/1PK5/8 w - - 1 35",
  "sourceMoveNumber": 35,
  "adaptationNote": null,
  "pv": [
   "f7f8q",
   "d7e6",
   "f8f5",
   "e6d6",
   "h7d7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797329424083
 },
 {
  "id": "hgr_6k15pp11p5p86KP4P1P11r3r2RR6b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/5pp1/1p5p/8/6KP/4P1P1/1r3r2/RR6 b - - 2 33",
  "sideToMove": "b",
  "line": [
   "f7f5",
   "g4h5",
   "g8h7",
   "a1a7",
   "b2b1"
  ],
  "sanLine": [
   "f5+",
   "Kh5",
   "Kh7",
   "Ra7",
   "Rxb1"
  ],
  "finalType": "major_win",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f7f5",
  "bestMoveSan": "f5+",
  "solutionMoves": [
   "f7f5",
   "g8h7",
   "b2b1"
  ],
  "replyMoves": [
   "g4h5",
   "a1a7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/5pp1/1p5p/8/6KP/4P1P1/1r3r2/RR6 b - - 2 33",
   "line": [
    "f7f5",
    "g4h5",
    "g8h7",
    "a1a7",
    "b2b1"
   ],
   "finalFen": "8/R5pk/1p5p/5p1K/7P/4P1P1/5r2/1r6 w - - 0 36",
   "kind": "material",
   "finalSan": "Rxb1",
   "gain": 4,
   "checkedReplies": 15,
   "checkedAlternatives": 19,
   "explanation": "Rxb1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rg2",
   "alternativeLine": [
    "Rg2",
    "Rxb2",
    "Rxb2",
    "g4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 104
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/5pp1/1p5p/8/6KP/4P1P1/1r3r2/RR6 b - - 2 33",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "f7f5",
   "g4h5",
   "g8h7",
   "a1a7",
   "b2b1"
  ],
  "evalBefore": 857,
  "publishedAt": 1797299676124
 },
 {
  "id": "hgr_r3r3p1p2pk11p2p1p1n5B1P1P1N1PQP74PPB1q5K",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r3r3/p1p2pk1/1p2p1p1/n5B1/P1P1N1PQ/P7/4PPB1/q5K1 w - - 0 27",
  "sideToMove": "w",
  "line": [
   "g2f1",
   "e8h8",
   "g5f6",
   "a1f6",
   "h4f6"
  ],
  "sanLine": [
   "Bf1",
   "Rh8",
   "Bf6+",
   "Qxf6",
   "Qxf6+"
  ],
  "finalType": "skewer",
  "difficulty": 65,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g2f1",
  "bestMoveSan": "Bf1",
  "solutionMoves": [
   "g2f1",
   "g5f6",
   "h4f6"
  ],
  "replyMoves": [
   "e8h8",
   "a1f6"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r3r3/p1p2pk1/1p2p1p1/n5B1/P1P1N1PQ/P7/4PPB1/q5K1 w - - 0 27",
   "line": [
    "g2f1",
    "e8h8",
    "g5f6",
    "a1f6",
    "h4f6"
   ],
   "finalFen": "r6r/p1p2pk1/1p2pQp1/n7/P1P1N1P1/P7/4PP2/5BK1 b - - 0 29",
   "kind": "material",
   "finalSan": "Qxf6+",
   "gain": 6,
   "checkedReplies": 4,
   "checkedAlternatives": 26,
   "explanation": "Qxf6+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qg3",
   "alternativeLine": [
    "Qg3",
    "Qd4",
    "Ng5",
    "Rad8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -712
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "b",
     "offerUci": "g5f6",
     "replyUci": "a1f6",
     "square": "f6",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 692
    },
    {
     "kind": "refused",
     "step": 1,
     "offered": "b",
     "offerUci": "g2f1",
     "replyUci": "e8h8",
     "captureUci": "a1f1",
     "acceptedFen": "r3r3/p1p2pk1/1p2p1p1/n5B1/P1P1N1PQ/P7/4PP2/5qK1 w - - 0 28",
     "square": "f1",
     "loss": 3,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "mate",
     "captureEval": 4
    }
   ]
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "La dama a f6 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r3r3/p1p2pk1/1p2p1p1/n5B1/P1P1N1PQ/P7/4PPB1/q5K1 w - - 0 27",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 65,
  "ratingEstimate": null,
  "pv": [
   "g2f1",
   "e8h8",
   "g5f6",
   "a1f6",
   "h4f6"
  ],
  "evalBefore": 635,
  "publishedAt": 1797299666955
 },
 {
  "id": "hgr_83b2Q13Pk2p4Bq23P486PK8w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/3b2Q1/3Pk2p/4Bq2/3P4/8/6PK/8 w - - 7 54",
  "sideToMove": "w",
  "line": [
   "g7g8",
   "f5f7",
   "d4d5",
   "e6e5",
   "g8f7"
  ],
  "sanLine": [
   "Qg8+",
   "Qf7",
   "d5+",
   "Kxe5",
   "Qxf7"
  ],
  "finalType": "major_win",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g7g8",
  "bestMoveSan": "Qg8+",
  "solutionMoves": [
   "g7g8",
   "d4d5",
   "g8f7"
  ],
  "replyMoves": [
   "f5f7",
   "e6e5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/3b2Q1/3Pk2p/4Bq2/3P4/8/6PK/8 w - - 7 54",
   "line": [
    "g7g8",
    "f5f7",
    "d4d5",
    "e6e5",
    "g8f7"
   ],
   "finalFen": "8/3b1Q2/3P3p/3Pk3/8/8/6PK/8 b - - 0 56",
   "kind": "material",
   "finalSan": "Qxf7",
   "gain": 5,
   "checkedReplies": 13,
   "checkedAlternatives": 18,
   "explanation": "Qxf7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qh8+",
   "alternativeLine": [
    "Qh8+",
    "Qf6",
    "Qh7",
    "Kxd6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -34
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 6 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/3b2Q1/3Pk2p/4Bq2/3P4/8/6PK/8 w - - 7 54",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "g7g8",
   "f5f7",
   "d4d5",
   "e6e5",
   "g8f7"
  ],
  "evalBefore": 790,
  "publishedAt": 1797299484400
 },
 {
  "fen": "2r3k1/5pBp/p3p3/8/1Pp1b1P1/P6P/KNr2q2/2R5 b - - 1 37",
  "solutionMoves": [
   "c2c1",
   "f2c2",
   "c2b3"
  ],
  "replyMoves": [
   "g7f8",
   "f8g7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2r3k1/5pBp/p3p3/8/1Pp1b1P1/P6P/KNr2q2/2R5 b - - 1 37",
   "line": [
    "c2c1",
    "g7f8",
    "f2c2",
    "f8g7",
    "c2b3"
   ],
   "finalFen": "2r3k1/5pBp/p3p3/8/1Pp1b1P1/Pq5P/KN6/2r5 w - - 4 40",
   "kind": "mate",
   "finalSan": "Qb3#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 48,
   "explanation": "Qb3# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 77787
  },
  "id": "hgr_2r3k15pBpp3p381Pp1b1P1P6PKNr2q22R5b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "c2c1",
   "g7f8",
   "f2c2",
   "f8g7",
   "c2b3"
  ],
  "sanLine": [
   "Rxc1",
   "Bf8",
   "Qc2",
   "Bg7",
   "Qb3#"
  ],
  "bestMove": "c2c1",
  "bestMoveSan": "Rxc1",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2r3k1/5pBp/p3p3/8/1Pp1b1P1/P6P/KNr2q2/2R5 b - - 1 37",
  "sourceMoveNumber": 37,
  "adaptationNote": null,
  "pv": [
   "c2c1",
   "g7f8",
   "f2c2",
   "f8g7",
   "c2b3"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797220539841
 },
 {
  "fen": "7R/P6p/3B1pp1/3B2k1/8/1P1b1P2/2p3PP/2K5 w - - 2 43",
  "solutionMoves": [
   "h8h7",
   "f3f4",
   "h7f7"
  ],
  "replyMoves": [
   "f6f5",
   "g5f6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "7R/P6p/3B1pp1/3B2k1/8/1P1b1P2/2p3PP/2K5 w - - 2 43",
   "line": [
    "h8h7",
    "f6f5",
    "f3f4",
    "g5f6",
    "h7f7"
   ],
   "finalFen": "8/P4R2/3B1kp1/3B1p2/5P2/1P1b4/2p3PP/2K5 b - - 2 45",
   "kind": "mate",
   "finalSan": "Rf7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 37,
   "explanation": "Rf7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 31189
  },
  "id": "hgr_7RP6p3B1pp13B2k181P1b1P22p3PP2K5w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "h8h7",
   "f6f5",
   "f3f4",
   "g5f6",
   "h7f7"
  ],
  "sanLine": [
   "Rxh7",
   "f5",
   "f4+",
   "Kf6",
   "Rf7#"
  ],
  "bestMove": "h8h7",
  "bestMoveSan": "Rxh7",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "7R/P6p/3B1pp1/3B2k1/8/1P1b1P2/2p3PP/2K5 w - - 2 43",
  "sourceMoveNumber": 43,
  "adaptationNote": null,
  "pv": [
   "h8h7",
   "f6f5",
   "f3f4",
   "g5f6",
   "h7f7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797220530449
 },
 {
  "id": "hgr_2b55r1kr2P1Q1p1p2p31b2P2N1q5P6P15R1Kw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2b5/5r1k/r2P1Q1p/1p2p3/1b2P2N/1q5P/6P1/5R1K w - - 0 32",
  "sideToMove": "w",
  "line": [
   "f6g6",
   "h7h8",
   "f1f7",
   "b3f7",
   "g6f7"
  ],
  "sanLine": [
   "Qg6+",
   "Kh8",
   "Rxf7",
   "Qxf7",
   "Qxf7"
  ],
  "finalType": "fork",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f6g6",
  "bestMoveSan": "Qg6+",
  "solutionMoves": [
   "f6g6",
   "f1f7",
   "g6f7"
  ],
  "replyMoves": [
   "h7h8",
   "b3f7"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2b5/5r1k/r2P1Q1p/1p2p3/1b2P2N/1q5P/6P1/5R1K w - - 0 32",
   "line": [
    "f6g6",
    "h7h8",
    "f1f7",
    "b3f7",
    "g6f7"
   ],
   "finalFen": "2b4k/5Q2/r2P3p/1p2p3/1b2P2N/7P/6P1/7K b - - 0 34",
   "kind": "material",
   "finalSan": "Qxf7",
   "gain": 8,
   "checkedReplies": 24,
   "checkedAlternatives": 18,
   "explanation": "Qxf7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 8 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qxh6+",
   "alternativeLine": [
    "Qxh6+",
    "Kg8",
    "Ng6",
    "Qg7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -558
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Primera jugada (Qg6+): La dama a g6 ataca alhora el rei i la torre. La jugada final (Qxf7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2b5/5r1k/r2P1Q1p/1p2p3/1b2P2N/1q5P/6P1/5R1K w - - 0 32",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "f6g6",
   "h7h8",
   "f1f7",
   "b3f7",
   "g6f7"
  ],
  "evalBefore": 776,
  "publishedAt": 1797198653163
 },
 {
  "id": "hgr_1r4k15R26pr3Bb2p2Pp43b2PP85RK1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1r4k1/5R2/6pr/3Bb2p/2Pp4/3b2PP/8/5RK1 w - - 0 28",
  "sideToMove": "w",
  "line": [
   "f7f8",
   "g8h7",
   "f1f7",
   "e5g7",
   "f8b8"
  ],
  "sanLine": [
   "Rf8+",
   "Kh7",
   "R1f7+",
   "Bg7",
   "Rxb8"
  ],
  "finalType": "fork",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f7f8",
  "bestMoveSan": "Rf8+",
  "solutionMoves": [
   "f7f8",
   "f1f7",
   "f8b8"
  ],
  "replyMoves": [
   "g8h7",
   "e5g7"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1r4k1/5R2/6pr/3Bb2p/2Pp4/3b2PP/8/5RK1 w - - 0 28",
   "line": [
    "f7f8",
    "g8h7",
    "f1f7",
    "e5g7",
    "f8b8"
   ],
   "finalFen": "1R6/5Rbk/6pr/3B3p/2Pp4/3b2PP/8/6K1 b - - 0 30",
   "kind": "material",
   "finalSan": "Rxb8",
   "gain": 4,
   "checkedReplies": 9,
   "checkedAlternatives": 32,
   "explanation": "Rxb8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rxg7+",
   "alternativeLine": [
    "Rxg7+",
    "Kxg7",
    "Rxb8",
    "Kf6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 19
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Primera jugada (Rf8+): La torre a f8 ataca alhora el rei i la torre. La jugada final (Rxb8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1r4k1/5R2/6pr/3Bb2p/2Pp4/3b2PP/8/5RK1 w - - 0 28",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "f7f8",
   "g8h7",
   "f1f7",
   "e5g7",
   "f8b8"
  ],
  "evalBefore": 472,
  "publishedAt": 1797198649365
 },
 {
  "id": "hgr_85kp11P1b3p5p1P2R51K3Q1P3r44q3w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/5kp1/1P1b3p/5p1P/2R5/1K3Q1P/3r4/4q3 w - - 0 56",
  "sideToMove": "w",
  "line": [
   "f3f5",
   "f7e7",
   "c4e4",
   "e1e4",
   "f5e4"
  ],
  "sanLine": [
   "Qxf5+",
   "Ke7",
   "Re4+",
   "Qxe4",
   "Qxe4+"
  ],
  "finalType": "major_win",
  "difficulty": 53,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f3f5",
  "bestMoveSan": "Qxf5+",
  "solutionMoves": [
   "f3f5",
   "c4e4",
   "f5e4"
  ],
  "replyMoves": [
   "f7e7",
   "e1e4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/5kp1/1P1b3p/5p1P/2R5/1K3Q1P/3r4/4q3 w - - 0 56",
   "line": [
    "f3f5",
    "f7e7",
    "c4e4",
    "e1e4",
    "f5e4"
   ],
   "finalFen": "8/4k1p1/1P1b3p/7P/4Q3/1K5P/3r4/8 b - - 0 58",
   "kind": "material",
   "finalSan": "Qxe4+",
   "gain": 5,
   "checkedReplies": 6,
   "checkedAlternatives": 22,
   "explanation": "Qxe4+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qe5+",
   "alternativeLine": [
    "Qe5+",
    "Qxe5",
    "Ka4",
    "Qc5"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": -3
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "c4e4",
     "replyUci": "e1e4",
     "square": "e4",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 653
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/5kp1/1P1b3p/5p1P/2R5/1K3Q1P/3r4/4q3 w - - 0 56",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 53,
  "ratingEstimate": null,
  "pv": [
   "f3f5",
   "f7e7",
   "c4e4",
   "e1e4",
   "f5e4"
  ],
  "evalBefore": 585,
  "publishedAt": 1797198364555
 },
 {
  "fen": "2r4k/5QR1/3p3q/1p2p1R1/1r2p2P/P4P2/2P5/1K6 w - - 0 36",
  "solutionMoves": [
   "a3b4",
   "g7g8",
   "f7g8"
  ],
  "replyMoves": [
   "c8d8",
   "d8g8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2r4k/5QR1/3p3q/1p2p1R1/1r2p2P/P4P2/2P5/1K6 w - - 0 36",
   "line": [
    "a3b4",
    "c8d8",
    "g7g8",
    "d8g8",
    "f7g8"
   ],
   "finalFen": "6Qk/8/3p3q/1p2p1R1/1P2p2P/5P2/2P5/1K6 b - - 0 38",
   "kind": "mate",
   "finalSan": "Qxg8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 4,
   "explanation": "Qxg8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 1747
  },
  "id": "hgr_2r4k5QR13p3q1p2p1R11r2p2PP4P22P51K6w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "a3b4",
   "c8d8",
   "g7g8",
   "d8g8",
   "f7g8"
  ],
  "sanLine": [
   "axb4",
   "Rd8",
   "Rg8+",
   "Rxg8",
   "Qxg8#"
  ],
  "bestMove": "a3b4",
  "bestMoveSan": "axb4",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2r4k/5QR1/3p3q/1p2p1R1/1r2p2P/P4P2/2P5/1K6 w - - 0 36",
  "sourceMoveNumber": 36,
  "adaptationNote": null,
  "pv": [
   "a3b4",
   "c8d8",
   "g7g8",
   "d8g8",
   "f7g8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797137057595
 },
 {
  "fen": "k7/r3R3/1P6/1K4p1/2P5/8/8/8 w - - 0 52",
  "solutionMoves": [
   "b6a7",
   "b5a6",
   "e7e8"
  ],
  "replyMoves": [
   "g5g4",
   "g4g3"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "k7/r3R3/1P6/1K4p1/2P5/8/8/8 w - - 0 52",
   "line": [
    "b6a7",
    "g5g4",
    "b5a6",
    "g4g3",
    "e7e8"
   ],
   "finalFen": "k3R3/P7/K7/8/2P5/6p1/8/8 b - - 1 54",
   "kind": "mate",
   "finalSan": "Re8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 19,
   "explanation": "Re8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 1695
  },
  "id": "hgr_k7r3R31P61K4p12P5888w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "b6a7",
   "g5g4",
   "b5a6",
   "g4g3",
   "e7e8"
  ],
  "sanLine": [
   "bxa7",
   "g4",
   "Ka6",
   "g3",
   "Re8#"
  ],
  "bestMove": "b6a7",
  "bestMoveSan": "bxa7",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "k7/r3R3/1P6/1K4p1/2P5/8/8/8 w - - 0 52",
  "sourceMoveNumber": 52,
  "adaptationNote": null,
  "pv": [
   "b6a7",
   "g5g4",
   "b5a6",
   "g4g3",
   "e7e8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797136857463
 },
 {
  "id": "hgr_5rk11p4p12R1P2b8p75p2PPN1n1NP5R1Kb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5rk1/1p4p1/2R1P2b/8/p7/5p2/PPN1n1NP/5R1K b - - 0 34",
  "sideToMove": "b",
  "line": [
   "f3g2",
   "h1g2",
   "b7c6",
   "f1f8",
   "g8f8"
  ],
  "sanLine": [
   "fxg2+",
   "Kxg2",
   "bxc6",
   "Rxf8+",
   "Kxf8"
  ],
  "finalType": "major_win",
  "difficulty": 31,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f3g2",
  "bestMoveSan": "fxg2+",
  "solutionMoves": [
   "f3g2",
   "b7c6",
   "g8f8"
  ],
  "replyMoves": [
   "h1g2",
   "f1f8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5rk1/1p4p1/2R1P2b/8/p7/5p2/PPN1n1NP/5R1K b - - 0 34",
   "line": [
    "f3g2",
    "h1g2",
    "b7c6",
    "f1f8",
    "g8f8"
   ],
   "finalFen": "5k2/6p1/2p1P2b/8/p7/8/PPN1n1KP/8 w - - 0 37",
   "kind": "material",
   "finalSan": "Kxf8",
   "gain": 7,
   "checkedReplies": 17,
   "checkedAlternatives": 1,
   "explanation": "Kxf8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 7 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kh7",
   "alternativeLine": [
    "Kh7",
    "e7",
    "Nf4+",
    "Rxf4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -767
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 7 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5rk1/1p4p1/2R1P2b/8/p7/5p2/PPN1n1NP/5R1K b - - 0 34",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 31,
  "ratingEstimate": null,
  "pv": [
   "f3g2",
   "h1g2",
   "b7c6",
   "f1f8",
   "g8f8"
  ],
  "evalBefore": 389,
  "publishedAt": 1797114491177
 },
 {
  "id": "hgr_6k16pp4p3B4p23Nn2P4P31r64KR2b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/6pp/4p3/B4p2/3Nn2P/4P3/1r6/4KR2 b - - 1 31",
  "sideToMove": "b",
  "line": [
   "b2b1",
   "e1e2",
   "e4g3",
   "e2f2",
   "g3f1"
  ],
  "sanLine": [
   "Rb1+",
   "Ke2",
   "Ng3+",
   "Kf2",
   "Nxf1"
  ],
  "finalType": "fork",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b2b1",
  "bestMoveSan": "Rb1+",
  "solutionMoves": [
   "b2b1",
   "e4g3",
   "g3f1"
  ],
  "replyMoves": [
   "e1e2",
   "e2f2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/6pp/4p3/B4p2/3Nn2P/4P3/1r6/4KR2 b - - 1 31",
   "line": [
    "b2b1",
    "e1e2",
    "e4g3",
    "e2f2",
    "g3f1"
   ],
   "finalFen": "6k1/6pp/4p3/B4p2/3N3P/4P3/5K2/1r3n2 w - - 0 34",
   "kind": "material",
   "finalSan": "Nxf1",
   "gain": 4,
   "checkedReplies": 21,
   "checkedAlternatives": 25,
   "explanation": "Nxf1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rxf1+",
   "alternativeLine": [
    "Rxf1+",
    "Kxg3",
    "e5",
    "Nf3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 30
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Ng3+): El cavall a g3 ataca alhora la torre i el rei. La jugada final (Nxf1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/6pp/4p3/B4p2/3Nn2P/4P3/1r6/4KR2 b - - 1 31",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "b2b1",
   "e1e2",
   "e4g3",
   "e2f2",
   "g3f1"
  ],
  "evalBefore": 438,
  "publishedAt": 1797114325702
 },
 {
  "id": "hgr_4r1k15pp17pQ2n3bP2P4N4PqP1P1BrRP15RK1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4r1k1/5pp1/7p/Q2n3b/P2P4/N4PqP/1P1BrRP1/5RK1 b - - 8 30",
  "sideToMove": "b",
  "line": [
   "h5f3",
   "a5b5",
   "f3g2",
   "b5e8",
   "e2e8"
  ],
  "sanLine": [
   "Bxf3",
   "Qb5",
   "Bxg2",
   "Qxe8+",
   "Rxe8"
  ],
  "finalType": "major_win",
  "difficulty": 53,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h5f3",
  "bestMoveSan": "Bxf3",
  "solutionMoves": [
   "h5f3",
   "f3g2",
   "e2e8"
  ],
  "replyMoves": [
   "a5b5",
   "b5e8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4r1k1/5pp1/7p/Q2n3b/P2P4/N4PqP/1P1BrRP1/5RK1 b - - 8 30",
   "line": [
    "h5f3",
    "a5b5",
    "f3g2",
    "b5e8",
    "e2e8"
   ],
   "finalFen": "4r1k1/5pp1/7p/3n4/P2P4/N5qP/1P1B1Rb1/5RK1 w - - 0 33",
   "kind": "material",
   "finalSan": "Rxe8",
   "gain": 3,
   "checkedReplies": 29,
   "checkedAlternatives": 1,
   "explanation": "Rxe8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kh7",
   "alternativeLine": [
    "Kh7",
    "Qxe2",
    "Bxh3+",
    "Rg2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -786
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 1,
     "offered": "b",
     "offerUci": "h5f3",
     "replyUci": "a5b5",
     "captureUci": "f2f3",
     "acceptedFen": "4r1k1/5pp1/7p/Q2n4/P2P4/N4RqP/1P1Br1P1/5RK1 b - - 0 31",
     "square": "f3",
     "loss": 2,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "mate",
     "captureEval": 1
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 6 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4r1k1/5pp1/7p/Q2n3b/P2P4/N4PqP/1P1BrRP1/5RK1 b - - 8 30",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 53,
  "ratingEstimate": null,
  "pv": [
   "h5f3",
   "a5b5",
   "f3g2",
   "b5e8",
   "e2e8"
  ],
  "evalBefore": 372,
  "publishedAt": 1797114238549
 },
 {
  "fen": "3r4/3P4/2BR1R2/p3k1pp/5r2/Kp3PP1/1P5P/8 w - - 1 34",
  "solutionMoves": [
   "g3f4",
   "c6e4",
   "d7e8q"
  ],
  "replyMoves": [
   "g5f4",
   "d8e8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3r4/3P4/2BR1R2/p3k1pp/5r2/Kp3PP1/1P5P/8 w - - 1 34",
   "line": [
    "g3f4",
    "g5f4",
    "c6e4",
    "d8e8",
    "d7e8q"
   ],
   "finalFen": "4Q3/8/3R1R2/p3k2p/4Bp2/Kp3P2/1P5P/8 b - - 0 36",
   "kind": "mate",
   "finalSan": "dxe8=Q#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 23,
   "explanation": "dxe8=Q# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 5063
  },
  "id": "hgr_3r43P42BR1R2p3k1pp5r2Kp3PP11P5P8w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g3f4",
   "g5f4",
   "c6e4",
   "d8e8",
   "d7e8q"
  ],
  "sanLine": [
   "gxf4+",
   "gxf4",
   "Be4",
   "Re8",
   "dxe8=Q#"
  ],
  "bestMove": "g3f4",
  "bestMoveSan": "gxf4+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3r4/3P4/2BR1R2/p3k1pp/5r2/Kp3PP1/1P5P/8 w - - 1 34",
  "sourceMoveNumber": 34,
  "adaptationNote": null,
  "pv": [
   "g3f4",
   "g5f4",
   "c6e4",
   "d8e8",
   "d7e8q"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797055206492
 },
 {
  "fen": "3r4/3P4/2BR1R2/p3k1pp/r7/Kp3PP1/1P5P/8 w - - 1 34",
  "solutionMoves": [
   "a3a4",
   "f6e6",
   "c6e4"
  ],
  "replyMoves": [
   "d8f8",
   "e5f5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3r4/3P4/2BR1R2/p3k1pp/r7/Kp3PP1/1P5P/8 w - - 1 34",
   "line": [
    "a3a4",
    "d8f8",
    "f6e6",
    "e5f5",
    "c6e4"
   ],
   "finalFen": "5r2/3P4/3RR3/p4kpp/K3B3/1p3PP1/1P5P/8 b - - 4 36",
   "kind": "mate",
   "finalSan": "Be4#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 2,
   "explanation": "Be4# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 2061
  },
  "id": "hgr_3r43P42BR1R2p3k1ppr7Kp3PP11P5P8w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "a3a4",
   "d8f8",
   "f6e6",
   "e5f5",
   "c6e4"
  ],
  "sanLine": [
   "Kxa4",
   "Rf8",
   "Rfe6+",
   "Kf5",
   "Be4#"
  ],
  "bestMove": "a3a4",
  "bestMoveSan": "Kxa4",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3r4/3P4/2BR1R2/p3k1pp/r7/Kp3PP1/1P5P/8 w - - 1 34",
  "sourceMoveNumber": 34,
  "adaptationNote": null,
  "pv": [
   "a3a4",
   "d8f8",
   "f6e6",
   "e5f5",
   "c6e4"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797055205991
 },
 {
  "fen": "3r4/3P4/2BR3R/p4kp1/r7/Kp3PP1/1P6/8 w - - 1 37",
  "solutionMoves": [
   "a3a4",
   "d7e8q",
   "e8h5"
  ],
  "replyMoves": [
   "d8e8",
   "g5g4"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3r4/3P4/2BR3R/p4kp1/r7/Kp3PP1/1P6/8 w - - 1 37",
   "line": [
    "a3a4",
    "d8e8",
    "d7e8q",
    "g5g4",
    "e8h5"
   ],
   "finalFen": "8/8/2BR3R/p4k1Q/K5p1/1p3PP1/1P6/8 b - - 1 39",
   "kind": "mate",
   "finalSan": "Qh5#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 2,
   "explanation": "Qh5# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 1161
  },
  "id": "hgr_3r43P42BR3Rp4kp1r7Kp3PP11P68w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "a3a4",
   "d8e8",
   "d7e8q",
   "g5g4",
   "e8h5"
  ],
  "sanLine": [
   "Kxa4",
   "Re8",
   "dxe8=Q",
   "g4",
   "Qh5#"
  ],
  "bestMove": "a3a4",
  "bestMoveSan": "Kxa4",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3r4/3P4/2BR3R/p4kp1/r7/Kp3PP1/1P6/8 w - - 1 37",
  "sourceMoveNumber": 37,
  "adaptationNote": null,
  "pv": [
   "a3a4",
   "d8e8",
   "d7e8q",
   "g5g4",
   "e8h5"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1797055137905
 },
 {
  "id": "hgr_5rk1pp2p3n2p2p12pP42q5P1B1R2Q84Kr1Rw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5rk1/pp2p3/n2p2p1/2pP4/2q5/P1B1R2Q/8/4Kr1R w - - 2 31",
  "sideToMove": "w",
  "line": [
   "h1f1",
   "f8f1",
   "h3f1",
   "c4f1",
   "e1f1"
  ],
  "sanLine": [
   "Rxf1",
   "Rxf1+",
   "Qxf1",
   "Qxf1+",
   "Kxf1"
  ],
  "finalType": "major_win",
  "difficulty": 51,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h1f1",
  "bestMoveSan": "Rxf1",
  "solutionMoves": [
   "h1f1",
   "h3f1",
   "e1f1"
  ],
  "replyMoves": [
   "f8f1",
   "c4f1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5rk1/pp2p3/n2p2p1/2pP4/2q5/P1B1R2Q/8/4Kr1R w - - 2 31",
   "line": [
    "h1f1",
    "f8f1",
    "h3f1",
    "c4f1",
    "e1f1"
   ],
   "finalFen": "6k1/pp2p3/n2p2p1/2pP4/8/P1B1R3/8/5K2 b - - 0 33",
   "kind": "material",
   "finalSan": "Kxf1",
   "gain": 5,
   "checkedReplies": 12,
   "checkedAlternatives": 1,
   "explanation": "Kxf1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kd2",
   "alternativeLine": [
    "Kd2",
    "Kf7",
    "Rd3",
    "Qg2+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -909
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "h3f1",
     "replyUci": "c4f1",
     "square": "f1",
     "loss": 4,
     "kingInCheck": true,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 316
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5rk1/pp2p3/n2p2p1/2pP4/2q5/P1B1R2Q/8/4Kr1R w - - 2 31",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 51,
  "ratingEstimate": null,
  "pv": [
   "h1f1",
   "f8f1",
   "h3f1",
   "c4f1",
   "e1f1"
  ],
  "evalBefore": 313,
  "publishedAt": 1797032466043
 },
 {
  "id": "hgr_85p1k5p21P3N24q36P11r3QP15R1Kb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/5p1k/5p2/1P3N2/4q3/6P1/1r3QP1/5R1K b - - 0 50",
  "sideToMove": "b",
  "line": [
   "b2f2",
   "f1f2",
   "e4e1",
   "h1h2",
   "e1f2"
  ],
  "sanLine": [
   "Rxf2",
   "Rxf2",
   "Qe1+",
   "Kh2",
   "Qxf2"
  ],
  "finalType": "fork",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b2f2",
  "bestMoveSan": "Rxf2",
  "solutionMoves": [
   "b2f2",
   "e4e1",
   "e1f2"
  ],
  "replyMoves": [
   "f1f2",
   "h1h2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/5p1k/5p2/1P3N2/4q3/6P1/1r3QP1/5R1K b - - 0 50",
   "line": [
    "b2f2",
    "f1f2",
    "e4e1",
    "h1h2",
    "e1f2"
   ],
   "finalFen": "8/5p1k/5p2/1P3N2/8/6P1/5qPK/8 w - - 0 53",
   "kind": "material",
   "finalSan": "Qxf2",
   "gain": 9,
   "checkedReplies": 11,
   "checkedAlternatives": 21,
   "explanation": "Qxf2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 9 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qe8",
   "alternativeLine": [
    "Qe8",
    "Nh4",
    "Qxb5",
    "Rxf6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qe1+): La dama a e1 ataca alhora la torre i el rei. La jugada final (Qxf2) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/5p1k/5p2/1P3N2/4q3/6P1/1r3QP1/5R1K b - - 0 50",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "b2f2",
   "f1f2",
   "e4e1",
   "h1h2",
   "e1f2"
  ],
  "evalBefore": 450,
  "publishedAt": 1797032279768
 },
 {
  "id": "hgr_r1b2rk14q1p12p1pn2p5N17Q1Bp55PPP2B1R1K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1b2rk1/4q1p1/2p1pn2/p5N1/7Q/1Bp5/5PPP/2B1R1K1 w - - 4 22",
  "sideToMove": "w",
  "line": [
   "e1e6",
   "c8e6",
   "b3e6",
   "e7e6",
   "g5e6"
  ],
  "sanLine": [
   "Rxe6",
   "Bxe6",
   "Bxe6+",
   "Qxe6",
   "Nxe6"
  ],
  "finalType": "major_win",
  "difficulty": 67,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e1e6",
  "bestMoveSan": "Rxe6",
  "solutionMoves": [
   "e1e6",
   "b3e6",
   "g5e6"
  ],
  "replyMoves": [
   "c8e6",
   "e7e6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1b2rk1/4q1p1/2p1pn2/p5N1/7Q/1Bp5/5PPP/2B1R1K1 w - - 4 22",
   "line": [
    "e1e6",
    "c8e6",
    "b3e6",
    "e7e6",
    "g5e6"
   ],
   "finalFen": "r4rk1/6p1/2p1Nn2/p7/7Q/2p5/5PPP/2B3K1 b - - 0 24",
   "kind": "material",
   "finalSan": "Nxe6",
   "gain": 5,
   "checkedReplies": 24,
   "checkedAlternatives": 30,
   "explanation": "Nxe6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "h3",
   "alternativeLine": [
    "h3",
    "Qd5",
    "Qg3",
    "Qc4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -744
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "r",
     "offerUci": "e1e6",
     "replyUci": "c8e6",
     "square": "e6",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 441
    },
    {
     "step": 2,
     "offered": "b",
     "offerUci": "b3e6",
     "replyUci": "e7e6",
     "square": "e6",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 497
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1b2rk1/4q1p1/2p1pn2/p5N1/7Q/1Bp5/5PPP/2B1R1K1 w - - 4 22",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 67,
  "ratingEstimate": null,
  "pv": [
   "e1e6",
   "c8e6",
   "b3e6",
   "e7e6",
   "g5e6"
  ],
  "evalBefore": 409,
  "publishedAt": 1797032193560
 },
 {
  "fen": "5rk1/6pp/p7/8/P3R1pP/1P1nP3/5qPK/8 b - - 1 35",
  "solutionMoves": [
   "f2h4",
   "f8f1",
   "h4f2"
  ],
  "replyMoves": [
   "h2g1",
   "g1f1"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "5rk1/6pp/p7/8/P3R1pP/1P1nP3/5qPK/8 b - - 1 35",
   "line": [
    "f2h4",
    "h2g1",
    "f8f1",
    "g1f1",
    "h4f2"
   ],
   "finalFen": "6k1/6pp/p7/8/P3R1p1/1P1nP3/5qP1/5K2 w - - 1 38",
   "kind": "mate",
   "finalSan": "Qf2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 41,
   "explanation": "Qf2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 11456
  },
  "id": "hgr_5rk16ppp78P3R1pP1P1nP35qPK8b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "f2h4",
   "h2g1",
   "f8f1",
   "g1f1",
   "h4f2"
  ],
  "sanLine": [
   "Qxh4+",
   "Kg1",
   "Rf1+",
   "Kxf1",
   "Qf2#"
  ],
  "bestMove": "f2h4",
  "bestMoveSan": "Qxh4+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "5rk1/6pp/p7/8/P3R1pP/1P1nP3/5qPK/8 b - - 1 35",
  "sourceMoveNumber": 35,
  "adaptationNote": null,
  "pv": [
   "f2h4",
   "h2g1",
   "f8f1",
   "g1f1",
   "h4f2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796968849691
 },
 {
  "fen": "k5r1/2p2p2/2p1rp2/p3n2R/3N4/PR2B3/1PP3B1/2K5 w - - 1 31",
  "solutionMoves": [
   "d4e6",
   "h5e5",
   "e6c7"
  ],
  "replyMoves": [
   "g8c8",
   "c8d8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "k5r1/2p2p2/2p1rp2/p3n2R/3N4/PR2B3/1PP3B1/2K5 w - - 1 31",
   "line": [
    "d4e6",
    "g8c8",
    "h5e5",
    "c8d8",
    "e6c7"
   ],
   "finalFen": "k2r4/2N2p2/2p2p2/p3R3/8/PR2B3/1PP3B1/2K5 b - - 0 33",
   "kind": "mate",
   "finalSan": "Nxc7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 41,
   "explanation": "Nxc7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 6322
  },
  "id": "hgr_k5r12p2p22p1rp2p3n2R3N4PR2B31PP3B12K5w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "d4e6",
   "g8c8",
   "h5e5",
   "c8d8",
   "e6c7"
  ],
  "sanLine": [
   "Nxe6",
   "Rc8",
   "Rxe5",
   "Rd8",
   "Nxc7#"
  ],
  "bestMove": "d4e6",
  "bestMoveSan": "Nxe6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "k5r1/2p2p2/2p1rp2/p3n2R/3N4/PR2B3/1PP3B1/2K5 w - - 1 31",
  "sourceMoveNumber": 31,
  "adaptationNote": null,
  "pv": [
   "d4e6",
   "g8c8",
   "h5e5",
   "c8d8",
   "e6c7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796968848022
 },
 {
  "fen": "6r1/k1p2p2/2B1Np2/8/p7/PR2r3/1PP5/2K5 w - - 0 34",
  "solutionMoves": [
   "b3b7",
   "e6c7",
   "b7b5"
  ],
  "replyMoves": [
   "a7a6",
   "a6a5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6r1/k1p2p2/2B1Np2/8/p7/PR2r3/1PP5/2K5 w - - 0 34",
   "line": [
    "b3b7",
    "a7a6",
    "e6c7",
    "a6a5",
    "b7b5"
   ],
   "finalFen": "6r1/2N2p2/2B2p2/kR6/p7/P3r3/1PP5/2K5 b - - 2 36",
   "kind": "mate",
   "finalSan": "Rb5#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 31,
   "explanation": "Rb5# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 593
  },
  "id": "hgr_6r1k1p2p22B1Np28p7PR2r31PP52K5w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "b3b7",
   "a7a6",
   "e6c7",
   "a6a5",
   "b7b5"
  ],
  "sanLine": [
   "Rb7+",
   "Ka6",
   "Nxc7+",
   "Ka5",
   "Rb5#"
  ],
  "bestMove": "b3b7",
  "bestMoveSan": "Rb7+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6r1/k1p2p2/2B1Np2/8/p7/PR2r3/1PP5/2K5 w - - 0 34",
  "sourceMoveNumber": 34,
  "adaptationNote": null,
  "pv": [
   "b3b7",
   "a7a6",
   "e6c7",
   "a6a5",
   "b7b5"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796968776499
 },
 {
  "id": "hgr_k1r51p6p6pP3Qp21P2n37P3p2P1R6Kb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "k1r5/1p6/p6p/P3Qp2/1P2n3/7P/3p2P1/R6K b - - 0 43",
  "sideToMove": "b",
  "line": [
   "c8c1",
   "h1h2",
   "d2d1q",
   "a1c1",
   "d1c1"
  ],
  "sanLine": [
   "Rc1+",
   "Kh2",
   "d1=Q",
   "Rxc1",
   "Qxc1"
  ],
  "finalType": "major_win",
  "difficulty": 56,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c8c1",
  "bestMoveSan": "Rc1+",
  "solutionMoves": [
   "c8c1",
   "d2d1q",
   "d1c1"
  ],
  "replyMoves": [
   "h1h2",
   "a1c1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "k1r5/1p6/p6p/P3Qp2/1P2n3/7P/3p2P1/R6K b - - 0 43",
   "line": [
    "c8c1",
    "h1h2",
    "d2d1q",
    "a1c1",
    "d1c1"
   ],
   "finalFen": "k7/1p6/p6p/P3Qp2/1P2n3/7P/6PK/2q5 w - - 0 46",
   "kind": "material",
   "finalSan": "Qxc1",
   "gain": 5,
   "checkedReplies": 24,
   "checkedAlternatives": 31,
   "explanation": "Qxc1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qd6",
   "alternativeLine": [
    "Qd6",
    "Rc8+",
    "Ka7",
    "Qxd6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -596
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 1,
     "offered": "r",
     "offerUci": "c8c1",
     "replyUci": "h1h2",
     "captureUci": "a1c1",
     "acceptedFen": "k7/1p6/p6p/P3Qp2/1P2n3/7P/3p2P1/2R4K b - - 0 44",
     "square": "c1",
     "loss": 5,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 490
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 8 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "k1r5/1p6/p6p/P3Qp2/1P2n3/7P/3p2P1/R6K b - - 0 43",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 56,
  "ratingEstimate": null,
  "pv": [
   "c8c1",
   "h1h2",
   "d2d1q",
   "a1c1",
   "d1c1"
  ],
  "evalBefore": 438,
  "publishedAt": 1796943337260
 },
 {
  "id": "hgr_r6kppp3pp2n53B1QN13P44r1P1P3P2Pq6Kw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r6k/ppp3pp/2n5/3B1QN1/3P4/4r1P1/P3P2P/q6K w - - 0 22",
  "sideToMove": "w",
  "line": [
   "h1g2",
   "e3e2",
   "g2h3",
   "a1f1",
   "f5f1"
  ],
  "sanLine": [
   "Kg2",
   "Rxe2+",
   "Kh3",
   "Qf1+",
   "Qxf1"
  ],
  "finalType": "major_win",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h1g2",
  "bestMoveSan": "Kg2",
  "solutionMoves": [
   "h1g2",
   "g2h3",
   "f5f1"
  ],
  "replyMoves": [
   "e3e2",
   "a1f1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r6k/ppp3pp/2n5/3B1QN1/3P4/4r1P1/P3P2P/q6K w - - 0 22",
   "line": [
    "h1g2",
    "e3e2",
    "g2h3",
    "a1f1",
    "f5f1"
   ],
   "finalFen": "r6k/ppp3pp/2n5/3B2N1/3P4/6PK/P3r2P/5Q2 b - - 0 24",
   "kind": "material",
   "finalSan": "Qxf1",
   "gain": 7,
   "checkedReplies": 34,
   "checkedAlternatives": 3,
   "explanation": "Qxf1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 7 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kh4",
   "alternativeLine": [
    "Kh4",
    "Rxh2+",
    "Qh3",
    "Rxh3+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1738
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 8 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r6k/ppp3pp/2n5/3B1QN1/3P4/4r1P1/P3P2P/q6K w - - 0 22",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "h1g2",
   "e3e2",
   "g2h3",
   "a1f1",
   "f5f1"
  ],
  "evalBefore": 659,
  "publishedAt": 1796943150795
 },
 {
  "id": "hgr_86pk6Bp3p46rP5QPq85RK1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/6pk/6Bp/3p4/6rP/5QPq/8/5RK1 b - - 0 40",
  "sideToMove": "b",
  "line": [
   "g4g6",
   "f3d3",
   "h3g3",
   "d3g3",
   "g6g3"
  ],
  "sanLine": [
   "Rxg6",
   "Qd3",
   "Qxg3+",
   "Qxg3",
   "Rxg3+"
  ],
  "finalType": "pin",
  "difficulty": 51,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g4g6",
  "bestMoveSan": "Rxg6",
  "solutionMoves": [
   "g4g6",
   "h3g3",
   "g6g3"
  ],
  "replyMoves": [
   "f3d3",
   "d3g3"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/6pk/6Bp/3p4/6rP/5QPq/8/5RK1 b - - 0 40",
   "line": [
    "g4g6",
    "f3d3",
    "h3g3",
    "d3g3",
    "g6g3"
   ],
   "finalFen": "8/6pk/7p/3p4/7P/6r1/8/5RK1 w - - 0 43",
   "kind": "material",
   "finalSan": "Rxg3+",
   "gain": 4,
   "checkedReplies": 3,
   "checkedAlternatives": 12,
   "explanation": "Rxg3+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "d4",
   "alternativeLine": [
    "d4",
    "Qxg6+",
    "Kxg6",
    "Kh2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -532
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "h3g3",
     "replyUci": "d3g3",
     "square": "g3",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 420
    }
   ]
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "Primera jugada (Rxg6): La torre a g6 clava el peó contra el rei. La jugada final (Rxg3+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/6pk/6Bp/3p4/6rP/5QPq/8/5RK1 b - - 0 40",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 51,
  "ratingEstimate": null,
  "pv": [
   "g4g6",
   "f3d3",
   "h3g3",
   "d3g3",
   "g6g3"
  ],
  "evalBefore": 400,
  "publishedAt": 1796943109030
 },
 {
  "fen": "3r2k1/pp2q3/3p1pp1/4p3/4P3/P6R/1PrQ1PP1/1K5R w - - 0 30",
  "solutionMoves": [
   "h3h8",
   "d2d5",
   "h1h7"
  ],
  "replyMoves": [
   "g8f7",
   "e7e6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3r2k1/pp2q3/3p1pp1/4p3/4P3/P6R/1PrQ1PP1/1K5R w - - 0 30",
   "line": [
    "h3h8",
    "g8f7",
    "d2d5",
    "e7e6",
    "h1h7"
   ],
   "finalFen": "3r3R/pp3k1R/3pqpp1/3Qp3/4P3/P7/1Pr2PP1/1K6 b - - 5 32",
   "kind": "mate",
   "finalSan": "R1h7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 43,
   "explanation": "R1h7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 6314
  },
  "id": "hgr_3r2k1pp2q33p1pp14p34P3P6R1PrQ1PP11K5Rw",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "h3h8",
   "g8f7",
   "d2d5",
   "e7e6",
   "h1h7"
  ],
  "sanLine": [
   "Rh8+",
   "Kf7",
   "Qd5+",
   "Qe6",
   "R1h7#"
  ],
  "bestMove": "h3h8",
  "bestMoveSan": "Rh8+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3r2k1/pp2q3/3p1pp1/4p3/4P3/P6R/1PrQ1PP1/1K5R w - - 0 30",
  "sourceMoveNumber": 30,
  "adaptationNote": null,
  "pv": [
   "h3h8",
   "g8f7",
   "d2d5",
   "e7e6",
   "h1h7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796873101452
 },
 {
  "fen": "8/8/5K1k/5P2/1Rp5/8/1P6/8 w - - 1 45",
  "solutionMoves": [
   "b4c4",
   "c4c8",
   "c8h8"
  ],
  "replyMoves": [
   "h6h7",
   "h7h6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/8/5K1k/5P2/1Rp5/8/1P6/8 w - - 1 45",
   "line": [
    "b4c4",
    "h6h7",
    "c4c8",
    "h7h6",
    "c8h8"
   ],
   "finalFen": "7R/8/5K1k/5P2/8/8/1P6/8 b - - 4 47",
   "kind": "mate",
   "finalSan": "Rh8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 11,
   "explanation": "Rh8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 3067
  },
  "id": "hgr_885K1k5P21Rp581P68w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "b4c4",
   "h6h7",
   "c4c8",
   "h7h6",
   "c8h8"
  ],
  "sanLine": [
   "Rxc4",
   "Kh7",
   "Rc8",
   "Kh6",
   "Rh8#"
  ],
  "bestMove": "b4c4",
  "bestMoveSan": "Rxc4",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/8/5K1k/5P2/1Rp5/8/1P6/8 w - - 1 45",
  "sourceMoveNumber": 45,
  "adaptationNote": null,
  "pv": [
   "b4c4",
   "h6h7",
   "c4c8",
   "h7h6",
   "c8h8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796872826870
 },
 {
  "id": "hgr_2kb43b41p3N23qr2Q1pp2B22P2N1P1P64K3w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2kb4/3b4/1p3N2/3qr2Q/1pp2B2/2P2N1P/1P6/4K3 w - - 0 39",
  "sideToMove": "w",
  "line": [
   "h5e5",
   "d5e5",
   "f4e5",
   "d8f6",
   "e5f6"
  ],
  "sanLine": [
   "Qxe5",
   "Qxe5+",
   "Bxe5",
   "Bxf6",
   "Bxf6"
  ],
  "finalType": "major_win",
  "difficulty": 54,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h5e5",
  "bestMoveSan": "Qxe5",
  "solutionMoves": [
   "h5e5",
   "f4e5",
   "e5f6"
  ],
  "replyMoves": [
   "d5e5",
   "d8f6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2kb4/3b4/1p3N2/3qr2Q/1pp2B2/2P2N1P/1P6/4K3 w - - 0 39",
   "line": [
    "h5e5",
    "d5e5",
    "f4e5",
    "d8f6",
    "e5f6"
   ],
   "finalFen": "2k5/3b4/1p3B2/8/1pp5/2P2N1P/1P6/4K3 b - - 0 41",
   "kind": "material",
   "finalSan": "Bxf6",
   "gain": 4,
   "checkedReplies": 14,
   "checkedAlternatives": 21,
   "explanation": "Bxf6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "cxb4",
   "alternativeLine": [
    "cxb4",
    "Be7",
    "h4",
    "Bxb4+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 6
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "q",
     "offerUci": "h5e5",
     "replyUci": "d5e5",
     "square": "e5",
     "loss": 4,
     "kingInCheck": true,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 416
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2kb4/3b4/1p3N2/3qr2Q/1pp2B2/2P2N1P/1P6/4K3 w - - 0 39",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 54,
  "ratingEstimate": null,
  "pv": [
   "h5e5",
   "d5e5",
   "f4e5",
   "d8f6",
   "e5f6"
  ],
  "evalBefore": 328,
  "publishedAt": 1796850885958
 },
 {
  "id": "hgr_1rbqkb1r5pp1p2P1n1p1p1P1N22n3P1P1N1B2P1P",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1rbqkb1r/5pp1/p2P1n1p/1p1P1N2/2n3P1/P1N1B2P/1PPQ2B1/R3K2R w KQk - 1 18",
  "sideToMove": "w",
  "line": [
   "d2e2",
   "c8f5",
   "e3b6",
   "e8d7",
   "b6d8"
  ],
  "sanLine": [
   "Qe2",
   "Bxf5",
   "Bb6+",
   "Kd7",
   "Bxd8"
  ],
  "finalType": "discovery",
  "difficulty": 49,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d2e2",
  "bestMoveSan": "Qe2",
  "solutionMoves": [
   "d2e2",
   "e3b6",
   "b6d8"
  ],
  "replyMoves": [
   "c8f5",
   "e8d7"
  ],
  "theme": "discovery",
  "tacticKind": "descoberta",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1rbqkb1r/5pp1/p2P1n1p/1p1P1N2/2n3P1/P1N1B2P/1PPQ2B1/R3K2R w KQk - 1 18",
   "line": [
    "d2e2",
    "c8f5",
    "e3b6",
    "e8d7",
    "b6d8"
   ],
   "finalFen": "1r1B1b1r/3k1pp1/p2P1n1p/1p1P1b2/2n3P1/P1N4P/1PP1Q1B1/R3K2R b KQ - 0 20",
   "kind": "material",
   "finalSan": "Bxd8",
   "gain": 3,
   "checkedReplies": 39,
   "checkedAlternatives": 48,
   "explanation": "Bxd8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bc7",
   "alternativeLine": [
    "Bc7",
    "Qc8",
    "Bxb8",
    "Bxd6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -6
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "discovery",
  "finalMotifs": [
   "discovery",
   "major_win"
  ],
  "finalMotifLabel": "descoberta",
  "finalMotifReason": "Segona jugada (Bb6+): En moure a b6 es destapa un escac descobert de la dama. La jugada final (Bxd8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1rbqkb1r/5pp1/p2P1n1p/1p1P1N2/2n3P1/P1N1B2P/1PPQ2B1/R3K2R w KQk - 1 18",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 49,
  "ratingEstimate": null,
  "pv": [
   "d2e2",
   "c8f5",
   "e3b6",
   "e8d7",
   "b6d8"
  ],
  "evalBefore": 473,
  "publishedAt": 1796850760507
 },
 {
  "id": "hgr_1r2k32R3p13P44n3p6PP3q34QN23K3Rb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1r2k3/2R3p1/3P4/4n3/p6P/P3q3/4QN2/3K3R b - - 0 33",
  "sideToMove": "b",
  "line": [
   "b8b1",
   "d1c2",
   "e3e2",
   "c2b1",
   "e2f2"
  ],
  "sanLine": [
   "Rb1+",
   "Kc2",
   "Qxe2+",
   "Kxb1",
   "Qxf2"
  ],
  "finalType": "fork",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b8b1",
  "bestMoveSan": "Rb1+",
  "solutionMoves": [
   "b8b1",
   "e3e2",
   "e2f2"
  ],
  "replyMoves": [
   "d1c2",
   "c2b1"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1r2k3/2R3p1/3P4/4n3/p6P/P3q3/4QN2/3K3R b - - 0 33",
   "line": [
    "b8b1",
    "d1c2",
    "e3e2",
    "c2b1",
    "e2f2"
   ],
   "finalFen": "4k3/2R3p1/3P4/4n3/p6P/P7/5q2/1K5R w - - 0 36",
   "kind": "material",
   "finalSan": "Qxf2",
   "gain": 6,
   "checkedReplies": 24,
   "checkedAlternatives": 28,
   "explanation": "Qxf2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qe3",
   "alternativeLine": [
    "Qe3",
    "Rd1",
    "Qb3+",
    "Kc1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 68
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qxe2+): La dama a e2 ataca alhora el cavall i el rei. La jugada final (Qxf2) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1r2k3/2R3p1/3P4/4n3/p6P/P3q3/4QN2/3K3R b - - 0 33",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "b8b1",
   "d1c2",
   "e3e2",
   "c2b1",
   "e2f2"
  ],
  "evalBefore": 521,
  "publishedAt": 1796850640359
 },
 {
  "fen": "3r2k1/pp3p2/6pQ/3P2P1/4p3/P6R/1r3P2/1K5R w - - 2 31",
  "solutionMoves": [
   "b1b2",
   "h6h8",
   "h3h7"
  ],
  "replyMoves": [
   "f7f6",
   "g8f7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3r2k1/pp3p2/6pQ/3P2P1/4p3/P6R/1r3P2/1K5R w - - 2 31",
   "line": [
    "b1b2",
    "f7f6",
    "h6h8",
    "g8f7",
    "h3h7"
   ],
   "finalFen": "3r3Q/pp3k1R/5pp1/3P2P1/4p3/P7/1K3P2/7R b - - 3 33",
   "kind": "mate",
   "finalSan": "Rh7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 2,
   "explanation": "Rh7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 2402
  },
  "id": "hgr_3r2k1pp3p26pQ3P2P14p3P6R1r3P21K5Rw",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "b1b2",
   "f7f6",
   "h6h8",
   "g8f7",
   "h3h7"
  ],
  "sanLine": [
   "Kxb2",
   "f6",
   "Qh8+",
   "Kf7",
   "Rh7#"
  ],
  "bestMove": "b1b2",
  "bestMoveSan": "Kxb2",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3r2k1/pp3p2/6pQ/3P2P1/4p3/P6R/1r3P2/1K5R w - - 2 31",
  "sourceMoveNumber": 31,
  "adaptationNote": null,
  "pv": [
   "b1b2",
   "f7f6",
   "h6h8",
   "g8f7",
   "h3h7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796773253514
 },
 {
  "fen": "6k1/1bp2p2/8/p5r1/Pp6/3B3p/1P3P1b/R3BK2 b - - 1 38",
  "solutionMoves": [
   "b7f3",
   "g8h7",
   "g5g1"
  ],
  "replyMoves": [
   "d3h7",
   "b2b3"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6k1/1bp2p2/8/p5r1/Pp6/3B3p/1P3P1b/R3BK2 b - - 1 38",
   "line": [
    "b7f3",
    "d3h7",
    "g8h7",
    "b2b3",
    "g5g1"
   ],
   "finalFen": "8/2p2p1k/8/p7/Pp6/1P3b1p/5P1b/R3BKr1 w - - 1 41",
   "kind": "mate",
   "finalSan": "Rg1#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 33,
   "explanation": "Rg1# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 5217
  },
  "id": "hgr_6k11bp2p28p5r1Pp63B3p1P3P1bR3BK2b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "b7f3",
   "d3h7",
   "g8h7",
   "b2b3",
   "g5g1"
  ],
  "sanLine": [
   "Bf3",
   "Bh7+",
   "Kxh7",
   "b3",
   "Rg1#"
  ],
  "bestMove": "b7f3",
  "bestMoveSan": "Bf3",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6k1/1bp2p2/8/p5r1/Pp6/3B3p/1P3P1b/R3BK2 b - - 1 38",
  "sourceMoveNumber": 38,
  "adaptationNote": null,
  "pv": [
   "b7f3",
   "d3h7",
   "g8h7",
   "b2b3",
   "g5g1"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796773250481
 },
 {
  "fen": "rk6/p1p2p1p/1pB2Pp1/4b3/8/2N1R3/2P3PP/4K3 w - - 3 26",
  "solutionMoves": [
   "e3e5",
   "e5e8",
   "e8a8"
  ],
  "replyMoves": [
   "a7a6",
   "b8a7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "rk6/p1p2p1p/1pB2Pp1/4b3/8/2N1R3/2P3PP/4K3 w - - 3 26",
   "line": [
    "e3e5",
    "a7a6",
    "e5e8",
    "b8a7",
    "e8a8"
   ],
   "finalFen": "R7/k1p2p1p/ppB2Pp1/8/8/2N5/2P3PP/4K3 b - - 0 28",
   "kind": "mate",
   "finalSan": "Rxa8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 32,
   "explanation": "Rxa8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 8961
  },
  "id": "hgr_rk6p1p2p1p1pB2Pp14b382N1R32P3PP4K3w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "e3e5",
   "a7a6",
   "e5e8",
   "b8a7",
   "e8a8"
  ],
  "sanLine": [
   "Rxe5",
   "a6",
   "Re8+",
   "Ka7",
   "Rxa8#"
  ],
  "bestMove": "e3e5",
  "bestMoveSan": "Rxe5",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "rk6/p1p2p1p/1pB2Pp1/4b3/8/2N1R3/2P3PP/4K3 w - - 3 26",
  "sourceMoveNumber": 26,
  "adaptationNote": null,
  "pv": [
   "e3e5",
   "a7a6",
   "e5e8",
   "b8a7",
   "e8a8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796773157408
 },
 {
  "id": "hgr_2r51p2bp1k7PB5p17NPP1bPP23P3P4K1R1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2r5/1p2bp1k/7P/B5p1/7N/PP1bPP2/3P3P/4K1R1 b - - 0 30",
  "sideToMove": "b",
  "line": [
   "c8c1",
   "e1f2",
   "c1g1",
   "f2g1",
   "g5h4"
  ],
  "sanLine": [
   "Rc1+",
   "Kf2",
   "Rxg1",
   "Kxg1",
   "gxh4"
  ],
  "finalType": "major_win",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c8c1",
  "bestMoveSan": "Rc1+",
  "solutionMoves": [
   "c8c1",
   "c1g1",
   "g5h4"
  ],
  "replyMoves": [
   "e1f2",
   "f2g1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2r5/1p2bp1k/7P/B5p1/7N/PP1bPP2/3P3P/4K1R1 b - - 0 30",
   "line": [
    "c8c1",
    "e1f2",
    "c1g1",
    "f2g1",
    "g5h4"
   ],
   "finalFen": "8/1p2bp1k/7P/B7/7p/PP1bPP2/3P3P/6K1 w - - 0 33",
   "kind": "material",
   "finalSan": "gxh4",
   "gain": 3,
   "checkedReplies": 13,
   "checkedAlternatives": 25,
   "explanation": "gxh4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "b6",
   "alternativeLine": [
    "b6",
    "Bxb6",
    "gxh4",
    "b4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 19
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2r5/1p2bp1k/7P/B5p1/7N/PP1bPP2/3P3P/4K1R1 b - - 0 30",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "c8c1",
   "e1f2",
   "c1g1",
   "f2g1",
   "g5h4"
  ],
  "evalBefore": 341,
  "publishedAt": 1796755076416
 },
 {
  "id": "hgr_3q45p24pPkp1p1p4p4Q2P1P51P3PP16K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3q4/5p2/4pPkp/1p1p4/p4Q2/P1P5/1P3PP1/6K1 w - - 0 38",
  "sideToMove": "w",
  "line": [
   "f4g4",
   "g6f6",
   "g4h4",
   "f6g6",
   "h4d8"
  ],
  "sanLine": [
   "Qg4+",
   "Kxf6",
   "Qh4+",
   "Kg6",
   "Qxd8"
  ],
  "finalType": "skewer",
  "difficulty": 41,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f4g4",
  "bestMoveSan": "Qg4+",
  "solutionMoves": [
   "f4g4",
   "g4h4",
   "h4d8"
  ],
  "replyMoves": [
   "g6f6",
   "f6g6"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3q4/5p2/4pPkp/1p1p4/p4Q2/P1P5/1P3PP1/6K1 w - - 0 38",
   "line": [
    "f4g4",
    "g6f6",
    "g4h4",
    "f6g6",
    "h4d8"
   ],
   "finalFen": "3Q4/5p2/4p1kp/1p1p4/p7/P1P5/1P3PP1/6K1 b - - 0 40",
   "kind": "material",
   "finalSan": "Qxd8",
   "gain": 8,
   "checkedReplies": 10,
   "checkedAlternatives": 26,
   "explanation": "Qxd8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 8 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qb4",
   "alternativeLine": [
    "Qb4",
    "Qb8",
    "Qg4+",
    "Kf6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -4
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Qh4+): La dama a h4 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Qxd8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3q4/5p2/4pPkp/1p1p4/p4Q2/P1P5/1P3PP1/6K1 w - - 0 38",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 41,
  "ratingEstimate": null,
  "pv": [
   "f4g4",
   "g6f6",
   "g4h4",
   "f6g6",
   "h4d8"
  ],
  "evalBefore": 659,
  "publishedAt": 1796754975022
 },
 {
  "id": "hgr_r1b4k1q6pp4P12pQb1P16r12P3P1PP3PK1R4R2w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1b4k/1q6/pp4P1/2pQb1P1/6r1/2P3P1/PP3PK1/R4R2 w - - 3 29",
  "sideToMove": "w",
  "line": [
   "f1h1",
   "h8g7",
   "h1h7",
   "g7g6",
   "h7b7"
  ],
  "sanLine": [
   "Rh1+",
   "Kg7",
   "Rh7+",
   "Kxg6",
   "Rxb7"
  ],
  "finalType": "skewer",
  "difficulty": 45,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f1h1",
  "bestMoveSan": "Rh1+",
  "solutionMoves": [
   "f1h1",
   "h1h7",
   "h7b7"
  ],
  "replyMoves": [
   "h8g7",
   "g7g6"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1b4k/1q6/pp4P1/2pQb1P1/6r1/2P3P1/PP3PK1/R4R2 w - - 3 29",
   "line": [
    "f1h1",
    "h8g7",
    "h1h7",
    "g7g6",
    "h7b7"
   ],
   "finalFen": "r1b5/1R6/pp4k1/2pQb1P1/6r1/2P3P1/PP3PK1/R7 b - - 0 31",
   "kind": "material",
   "finalSan": "Rxb7",
   "gain": 3,
   "checkedReplies": 31,
   "checkedAlternatives": 36,
   "explanation": "Rxb7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qxb7",
   "alternativeLine": [
    "Qxb7",
    "Bxb7+",
    "Rxb7",
    "Rb8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 9
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rh7+): La torre a h7 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Rxb7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1b4k/1q6/pp4P1/2pQb1P1/6r1/2P3P1/PP3PK1/R4R2 w - - 3 29",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 45,
  "ratingEstimate": null,
  "pv": [
   "f1h1",
   "h8g7",
   "h1h7",
   "g7g6",
   "h7b7"
  ],
  "evalBefore": 681,
  "publishedAt": 1796754898357
 },
 {
  "fen": "2r5/kBp4p/4Pp2/pRK5/5p1P/8/8/8 w - - 4 36",
  "solutionMoves": [
   "c5c6",
   "b5a5",
   "a5a8"
  ],
  "replyMoves": [
   "c8d8",
   "a7b8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2r5/kBp4p/4Pp2/pRK5/5p1P/8/8/8 w - - 4 36",
   "line": [
    "c5c6",
    "c8d8",
    "b5a5",
    "a7b8",
    "a5a8"
   ],
   "finalFen": "Rk1r4/1Bp4p/2K1Pp2/8/5p1P/8/8/8 b - - 2 38",
   "kind": "mate",
   "finalSan": "Ra8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 20,
   "explanation": "Ra8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 5540
  },
  "id": "hgr_2r5kBp4p4Pp2pRK55p1P888w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "c5c6",
   "c8d8",
   "b5a5",
   "a7b8",
   "a5a8"
  ],
  "sanLine": [
   "Kc6",
   "Rd8",
   "Rxa5+",
   "Kb8",
   "Ra8#"
  ],
  "bestMove": "c5c6",
  "bestMoveSan": "Kc6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2r5/kBp4p/4Pp2/pRK5/5p1P/8/8/8 w - - 4 36",
  "sourceMoveNumber": 36,
  "adaptationNote": null,
  "pv": [
   "c5c6",
   "c8d8",
   "b5a5",
   "a7b8",
   "a5a8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796696265955
 },
 {
  "id": "hgr_7k5Qp13p3p2rP2p12q57P6PK5R2w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7k/5Qp1/3p3p/2rP2p1/2q5/7P/6PK/5R2 w - - 14 58",
  "sideToMove": "w",
  "line": [
   "f7e8",
   "h8h7",
   "f1f8",
   "c4f4",
   "f8f4"
  ],
  "sanLine": [
   "Qe8+",
   "Kh7",
   "Rf8",
   "Qf4+",
   "Rxf4"
  ],
  "finalType": "major_win",
  "difficulty": 31,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f7e8",
  "bestMoveSan": "Qe8+",
  "solutionMoves": [
   "f7e8",
   "f1f8",
   "f8f4"
  ],
  "replyMoves": [
   "h8h7",
   "c4f4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7k/5Qp1/3p3p/2rP2p1/2q5/7P/6PK/5R2 w - - 14 58",
   "line": [
    "f7e8",
    "h8h7",
    "f1f8",
    "c4f4",
    "f8f4"
   ],
   "finalFen": "4Q3/6pk/3p3p/2rP2p1/5R2/7P/6PK/8 b - - 0 60",
   "kind": "material",
   "finalSan": "Rxf4",
   "gain": 4,
   "checkedReplies": 14,
   "checkedAlternatives": 3,
   "explanation": "Rxf4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "g3",
   "alternativeLine": [
    "g3",
    "Rc2+",
    "Qe2",
    "Rxe2+"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": -4
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 9 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7k/5Qp1/3p3p/2rP2p1/2q5/7P/6PK/5R2 w - - 14 58",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 31,
  "ratingEstimate": null,
  "pv": [
   "f7e8",
   "h8h7",
   "f1f8",
   "c4f4",
   "f8f4"
  ],
  "evalBefore": 581,
  "publishedAt": 1796672505085
 },
 {
  "id": "hgr_r2qkb1rp3pp1p1pn3p12pP1b24B3P71PP2PPPR1B",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r2qkb1r/p3pp1p/1pn3p1/2pP1b2/4B3/P7/1PP2PPP/R1BQK1NR w KQkq - 1 11",
  "sideToMove": "w",
  "line": [
   "e4f5",
   "g6f5",
   "d5c6",
   "d8d1",
   "e1d1"
  ],
  "sanLine": [
   "Bxf5",
   "gxf5",
   "dxc6",
   "Qxd1+",
   "Kxd1"
  ],
  "finalType": "major_win",
  "difficulty": 32,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e4f5",
  "bestMoveSan": "Bxf5",
  "solutionMoves": [
   "e4f5",
   "d5c6",
   "e1d1"
  ],
  "replyMoves": [
   "g6f5",
   "d8d1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r2qkb1r/p3pp1p/1pn3p1/2pP1b2/4B3/P7/1PP2PPP/R1BQK1NR w KQkq - 1 11",
   "line": [
    "e4f5",
    "g6f5",
    "d5c6",
    "d8d1",
    "e1d1"
   ],
   "finalFen": "r3kb1r/p3pp1p/1pP5/2p2p2/8/P7/1PP2PPP/R1BK2NR b kq - 0 13",
   "kind": "material",
   "finalSan": "Kxd1",
   "gain": 3,
   "checkedReplies": 18,
   "checkedAlternatives": 0,
   "explanation": "Kxd1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r2qkb1r/p3pp1p/1pn3p1/2pP1b2/4B3/P7/1PP2PPP/R1BQK1NR w KQkq - 1 11",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 32,
  "ratingEstimate": null,
  "pv": [
   "e4f5",
   "g6f5",
   "d5c6",
   "d8d1",
   "e1d1"
  ],
  "evalBefore": 464,
  "publishedAt": 1796672436547
 },
 {
  "id": "hgr_886k1p4qp1P1pr45P21P2Q35K1Rw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/8/6k1/p4qp1/P1pr4/5P2/1P2Q3/5K1R w - - 0 43",
  "sideToMove": "w",
  "line": [
   "e2e8",
   "f5f7",
   "h1h6",
   "g6h6",
   "e8f7"
  ],
  "sanLine": [
   "Qe8+",
   "Qf7",
   "Rh6+",
   "Kxh6",
   "Qxf7"
  ],
  "finalType": "major_win",
  "difficulty": 55,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e2e8",
  "bestMoveSan": "Qe8+",
  "solutionMoves": [
   "e2e8",
   "h1h6",
   "e8f7"
  ],
  "replyMoves": [
   "f5f7",
   "g6h6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/8/6k1/p4qp1/P1pr4/5P2/1P2Q3/5K1R w - - 0 43",
   "line": [
    "e2e8",
    "f5f7",
    "h1h6",
    "g6h6",
    "e8f7"
   ],
   "finalFen": "8/5Q2/7k/p5p1/P1pr4/5P2/1P6/5K2 b - - 0 45",
   "kind": "material",
   "finalSan": "Qxf7",
   "gain": 4,
   "checkedReplies": 13,
   "checkedAlternatives": 25,
   "explanation": "Qxf7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qh8+",
   "alternativeLine": [
    "Qh8+",
    "Kg6",
    "Qxd4",
    "Qxf3+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -90
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "h1h6",
     "replyUci": "g6h6",
     "square": "h6",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 776
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/8/6k1/p4qp1/P1pr4/5P2/1P2Q3/5K1R w - - 0 43",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 55,
  "ratingEstimate": null,
  "pv": [
   "e2e8",
   "f5f7",
   "h1h6",
   "g6h6",
   "e8f7"
  ],
  "evalBefore": 542,
  "publishedAt": 1796672432626
 },
 {
  "id": "hgr_4R3pk6b1p1R3B1n4pP2p1b21P1P1p22K55r2w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4R3/pk6/b1p1R3/B1n4p/P2p1b2/1P1P1p2/2K5/5r2 w - - 0 38",
  "sideToMove": "w",
  "line": [
   "e6e7",
   "c5d7",
   "e7d7",
   "f4c7",
   "d7c7"
  ],
  "sanLine": [
   "R6e7+",
   "Nd7",
   "Rxd7+",
   "Bc7",
   "Rxc7#"
  ],
  "finalType": "mate",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e6e7",
  "bestMoveSan": "R6e7+",
  "solutionMoves": [
   "e6e7",
   "e7d7",
   "d7c7"
  ],
  "replyMoves": [
   "c5d7",
   "f4c7"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4R3/pk6/b1p1R3/B1n4p/P2p1b2/1P1P1p2/2K5/5r2 w - - 0 38",
   "line": [
    "e6e7",
    "c5d7",
    "e7d7",
    "f4c7",
    "d7c7"
   ],
   "finalFen": "4R3/pkR5/b1p5/B6p/P2p4/1P1P1p2/2K5/5r2 b - - 0 40",
   "kind": "mate",
   "finalSan": "Rxc7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 31,
   "explanation": "Rxc7# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 31 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Ree7",
   "alternativeLine": [
    "Ree7",
    "Bxd3+",
    "Kxd3",
    "Ka6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 608
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "skewer",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4R3/pk6/b1p1R3/B1n4p/P2p1b2/1P1P1p2/2K5/5r2 w - - 0 38",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "e6e7",
   "c5d7",
   "e7d7",
   "f4c7",
   "d7c7"
  ],
  "evalBefore": 9960,
  "publishedAt": 1796602948277
 },
 {
  "id": "hgr_8p3Q36ppPP65q25k1P2P1rP26K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/p3Q3/6pp/PP6/5q2/5k1P/2P1rP2/6K1 w - - 0 44",
  "sideToMove": "w",
  "line": [
   "e7a3",
   "f3e4",
   "a3d3",
   "e4e5",
   "d3e2"
  ],
  "sanLine": [
   "Qa3+",
   "Ke4",
   "Qd3+",
   "Ke5",
   "Qxe2+"
  ],
  "finalType": "fork",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e7a3",
  "bestMoveSan": "Qa3+",
  "solutionMoves": [
   "e7a3",
   "a3d3",
   "d3e2"
  ],
  "replyMoves": [
   "f3e4",
   "e4e5"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/p3Q3/6pp/PP6/5q2/5k1P/2P1rP2/6K1 w - - 0 44",
   "line": [
    "e7a3",
    "f3e4",
    "a3d3",
    "e4e5",
    "d3e2"
   ],
   "finalFen": "8/p7/6pp/PP2k3/5q2/7P/2P1QP2/6K1 b - - 0 46",
   "kind": "material",
   "finalSan": "Qxe2+",
   "gain": 5,
   "checkedReplies": 7,
   "checkedAlternatives": 26,
   "explanation": "Qxe2+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qc3+",
   "alternativeLine": [
    "Qc3+",
    "Ke6",
    "Qc6+",
    "Kf7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -491
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qd3+): La dama a d3 ataca alhora el rei i la torre. La jugada final (Qxe2+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/p3Q3/6pp/PP6/5q2/5k1P/2P1rP2/6K1 w - - 0 44",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "e7a3",
   "f3e4",
   "a3d3",
   "e4e5",
   "d3e2"
  ],
  "evalBefore": 552,
  "publishedAt": 1796602751097
 },
 {
  "id": "hgr_8pp1kn31b63ppPP16K13q3QP3N37Rb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/pp1kn3/1b6/3ppPP1/6K1/3q3Q/P3N3/7R b - - 1 29",
  "sideToMove": "b",
  "line": [
   "d3e2",
   "h3f3",
   "e2f3",
   "g4f3",
   "e7f5"
  ],
  "sanLine": [
   "Qxe2+",
   "Qf3",
   "Qxf3+",
   "Kxf3",
   "Nxf5"
  ],
  "finalType": "major_win",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d3e2",
  "bestMoveSan": "Qxe2+",
  "solutionMoves": [
   "d3e2",
   "e2f3",
   "e7f5"
  ],
  "replyMoves": [
   "h3f3",
   "g4f3"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/pp1kn3/1b6/3ppPP1/6K1/3q3Q/P3N3/7R b - - 1 29",
   "line": [
    "d3e2",
    "h3f3",
    "e2f3",
    "g4f3",
    "e7f5"
   ],
   "finalFen": "8/pp1k4/1b6/3ppnP1/8/5K2/P7/7R w - - 0 32",
   "kind": "material",
   "finalSan": "Nxf5",
   "gain": 4,
   "checkedReplies": 20,
   "checkedAlternatives": 22,
   "explanation": "Nxf5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "e4+",
   "alternativeLine": [
    "e4+",
    "Kf4",
    "e3",
    "f6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 182
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/pp1kn3/1b6/3ppPP1/6K1/3q3Q/P3N3/7R b - - 1 29",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "d3e2",
   "h3f3",
   "e2f3",
   "g4f3",
   "e7f5"
  ],
  "evalBefore": 494,
  "publishedAt": 1796602711534
 },
 {
  "fen": "3rk3/7p/p4p2/4p3/2p5/3RPbP1/P4P1P/6K1 b - - 5 28",
  "solutionMoves": [
   "d8d3",
   "d3d1",
   "d1h1"
  ],
  "replyMoves": [
   "h2h3",
   "g1h2"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3rk3/7p/p4p2/4p3/2p5/3RPbP1/P4P1P/6K1 b - - 5 28",
   "line": [
    "d8d3",
    "h2h3",
    "d3d1",
    "g1h2",
    "d1h1"
   ],
   "finalFen": "4k3/7p/p4p2/4p3/2p5/4PbPP/P4P1K/7r w - - 3 31",
   "kind": "mate",
   "finalSan": "Rh1#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 28,
   "explanation": "Rh1# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 2840
  },
  "id": "hgr_3rk37pp4p24p32p53RPbP1P4P1P6K1b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "d8d3",
   "h2h3",
   "d3d1",
   "g1h2",
   "d1h1"
  ],
  "sanLine": [
   "Rxd3",
   "h3",
   "Rd1+",
   "Kh2",
   "Rh1#"
  ],
  "bestMove": "d8d3",
  "bestMoveSan": "Rxd3",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3rk3/7p/p4p2/4p3/2p5/3RPbP1/P4P1P/6K1 b - - 5 28",
  "sourceMoveNumber": 28,
  "adaptationNote": null,
  "pv": [
   "d8d3",
   "h2h3",
   "d3d1",
   "g1h2",
   "d1h1"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796589973920
 },
 {
  "fen": "4k3/7p/p4p2/4p2P/6P1/P3Pb2/2p2P1K/r7 b - - 0 33",
  "solutionMoves": [
   "c2c1q",
   "c1h1",
   "a1g1"
  ],
  "replyMoves": [
   "h5h6",
   "h2g3"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "4k3/7p/p4p2/4p2P/6P1/P3Pb2/2p2P1K/r7 b - - 0 33",
   "line": [
    "c2c1q",
    "h5h6",
    "c1h1",
    "h2g3",
    "a1g1"
   ],
   "finalFen": "4k3/7p/p4p1P/4p3/6P1/P3PbK1/5P2/6rq w - - 3 36",
   "kind": "mate",
   "finalSan": "Rg1#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 31,
   "explanation": "Rg1# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 23806
  },
  "id": "hgr_4k37pp4p24p2P6P1P3Pb22p2P1Kr7b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "c2c1q",
   "h5h6",
   "c1h1",
   "h2g3",
   "a1g1"
  ],
  "sanLine": [
   "c1=Q",
   "h6",
   "Qh1+",
   "Kg3",
   "Rg1#"
  ],
  "bestMove": "c2c1q",
  "bestMoveSan": "c1=Q",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "4k3/7p/p4p2/4p2P/6P1/P3Pb2/2p2P1K/r7 b - - 0 33",
  "sourceMoveNumber": 33,
  "adaptationNote": null,
  "pv": [
   "c2c1q",
   "h5h6",
   "c1h1",
   "h2g3",
   "a1g1"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796589918728
 },
 {
  "fen": "4k2r/1R3p1p/p4p2/P2B4/5Pbr/3RB3/2P2KP1/8 w - - 6 38",
  "solutionMoves": [
   "e3c5",
   "d5e6",
   "b7b8"
  ],
  "replyMoves": [
   "e8d8",
   "d8e8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "4k2r/1R3p1p/p4p2/P2B4/5Pbr/3RB3/2P2KP1/8 w - - 6 38",
   "line": [
    "e3c5",
    "e8d8",
    "d5e6",
    "d8e8",
    "b7b8"
   ],
   "finalFen": "1R2k2r/5p1p/p3Bp2/P1B5/5Pbr/3R4/2P2KP1/8 b - - 11 40",
   "kind": "mate",
   "finalSan": "Rb8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 39,
   "explanation": "Rb8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 38513
  },
  "id": "hgr_4k2r1R3p1pp4p2P2B45Pbr3RB32P2KP18w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "e3c5",
   "e8d8",
   "d5e6",
   "d8e8",
   "b7b8"
  ],
  "sanLine": [
   "Bc5",
   "Kd8",
   "Be6+",
   "Ke8",
   "Rb8#"
  ],
  "bestMove": "e3c5",
  "bestMoveSan": "Bc5",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "4k2r/1R3p1p/p4p2/P2B4/5Pbr/3RB3/2P2KP1/8 w - - 6 38",
  "sourceMoveNumber": 38,
  "adaptationNote": null,
  "pv": [
   "e3c5",
   "e8d8",
   "d5e6",
   "d8e8",
   "b7b8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796589907197
 },
 {
  "id": "hgr_6k15p24pbp14q383B1P22P52K1Q2Rb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/5p2/4pbp1/4q3/8/3B1P2/2P5/2K1Q2R b - - 0 36",
  "sideToMove": "b",
  "line": [
   "e5a1",
   "c1d2",
   "f6c3",
   "d2e2",
   "c3e1"
  ],
  "sanLine": [
   "Qa1+",
   "Kd2",
   "Bc3+",
   "Ke2",
   "Bxe1"
  ],
  "finalType": "skewer",
  "difficulty": 43,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e5a1",
  "bestMoveSan": "Qa1+",
  "solutionMoves": [
   "e5a1",
   "f6c3",
   "c3e1"
  ],
  "replyMoves": [
   "c1d2",
   "d2e2"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/5p2/4pbp1/4q3/8/3B1P2/2P5/2K1Q2R b - - 0 36",
   "line": [
    "e5a1",
    "c1d2",
    "f6c3",
    "d2e2",
    "c3e1"
   ],
   "finalFen": "6k1/5p2/4p1p1/8/8/3B1P2/2P1K3/q3b2R w - - 0 39",
   "kind": "material",
   "finalSan": "Bxe1",
   "gain": 6,
   "checkedReplies": 21,
   "checkedAlternatives": 27,
   "explanation": "Bxe1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qxe1+",
   "alternativeLine": [
    "Qxe1+",
    "Rxe1",
    "Bxe1",
    "Kxe1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -532
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Bc3+): L'alfil a c3 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Bxe1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/5p2/4pbp1/4q3/8/3B1P2/2P5/2K1Q2R b - - 0 36",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 43,
  "ratingEstimate": null,
  "pv": [
   "e5a1",
   "c1d2",
   "f6c3",
   "d2e2",
   "c3e1"
  ],
  "evalBefore": 496,
  "publishedAt": 1796572047108
 },
 {
  "id": "hgr_2Q5883p4p7P4kpK1P3p28b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2Q5/8/8/3p4/p7/P4kpK/1P3p2/8 b - - 1 54",
  "sideToMove": "b",
  "line": [
   "f2f1q",
   "h3h4",
   "f1c4",
   "c8c4",
   "d5c4"
  ],
  "sanLine": [
   "f1=Q+",
   "Kh4",
   "Qc4+",
   "Qxc4",
   "dxc4"
  ],
  "finalType": "major_win",
  "difficulty": 31,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f2f1q",
  "bestMoveSan": "f1=Q+",
  "solutionMoves": [
   "f2f1q",
   "f1c4",
   "d5c4"
  ],
  "replyMoves": [
   "h3h4",
   "c8c4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2Q5/8/8/3p4/p7/P4kpK/1P3p2/8 b - - 1 54",
   "line": [
    "f2f1q",
    "h3h4",
    "f1c4",
    "c8c4",
    "d5c4"
   ],
   "finalFen": "8/8/8/8/p1p4K/P4kp1/1P6/8 w - - 0 57",
   "kind": "material",
   "finalSan": "dxc4",
   "gain": 8,
   "checkedReplies": 5,
   "checkedAlternatives": 5,
   "explanation": "dxc4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 8 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "g2",
   "alternativeLine": [
    "g2",
    "Qxd5+",
    "Kf4",
    "Qxg2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1064
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 8 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2Q5/8/8/3p4/p7/P4kpK/1P3p2/8 b - - 1 54",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 31,
  "ratingEstimate": null,
  "pv": [
   "f2f1q",
   "h3h4",
   "f1c4",
   "c8c4",
   "d5c4"
  ],
  "evalBefore": 3897,
  "publishedAt": 1796572025248
 },
 {
  "id": "hgr_85n1R6p16P182N1k2K5r28b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/5n1R/6p1/6P1/8/2N1k2K/5r2/8 b - - 6 58",
  "sideToMove": "b",
  "line": [
   "f7g5",
   "h3g3",
   "f2f3",
   "g3g4",
   "g5h7"
  ],
  "sanLine": [
   "Nxg5+",
   "Kg3",
   "Rf3+",
   "Kg4",
   "Nxh7"
  ],
  "finalType": "fork",
  "difficulty": 32,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f7g5",
  "bestMoveSan": "Nxg5+",
  "solutionMoves": [
   "f7g5",
   "f2f3",
   "g5h7"
  ],
  "replyMoves": [
   "h3g3",
   "g3g4"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/5n1R/6p1/6P1/8/2N1k2K/5r2/8 b - - 6 58",
   "line": [
    "f7g5",
    "h3g3",
    "f2f3",
    "g3g4",
    "g5h7"
   ],
   "finalFen": "8/7n/6p1/8/6K1/2N1kr2/8/8 w - - 0 61",
   "kind": "material",
   "finalSan": "Nxh7",
   "gain": 6,
   "checkedReplies": 9,
   "checkedAlternatives": 17,
   "explanation": "Nxh7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nf7",
   "alternativeLine": [
    "Nf7",
    "Nd5+",
    "Ke4",
    "Nc3+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 10
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Primera jugada (Nxg5+): El cavall a g5 ataca alhora la torre i el rei. La jugada final (Nxh7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/5n1R/6p1/6P1/8/2N1k2K/5r2/8 b - - 6 58",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 32,
  "ratingEstimate": null,
  "pv": [
   "f7g5",
   "h3g3",
   "f2f3",
   "g3g4",
   "g5h7"
  ],
  "evalBefore": 528,
  "publishedAt": 1796571891172
 },
 {
  "id": "hgr_r3k1nrpp1b1pp13p42qNnP22PQP2p8PP2N1BP2RR",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r3k1nr/pp1b1pp1/3p4/2qNnP2/2PQP2p/8/PP2N1BP/2RR2K1 w kq - 2 19",
  "sideToMove": "w",
  "line": [
   "d4c5",
   "d6c5",
   "d5c7",
   "e8d8",
   "c7a8"
  ],
  "sanLine": [
   "Qxc5",
   "dxc5",
   "Nc7+",
   "Kd8",
   "Nxa8"
  ],
  "finalType": "fork",
  "difficulty": 37,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d4c5",
  "bestMoveSan": "Qxc5",
  "solutionMoves": [
   "d4c5",
   "d5c7",
   "c7a8"
  ],
  "replyMoves": [
   "d6c5",
   "e8d8"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r3k1nr/pp1b1pp1/3p4/2qNnP2/2PQP2p/8/PP2N1BP/2RR2K1 w kq - 2 19",
   "line": [
    "d4c5",
    "d6c5",
    "d5c7",
    "e8d8",
    "c7a8"
   ],
   "finalFen": "N2k2nr/pp1b1pp1/8/2p1nP2/2P1P2p/8/PP2N1BP/2RR2K1 b - - 0 21",
   "kind": "material",
   "finalSan": "Nxa8",
   "gain": 4,
   "checkedReplies": 23,
   "checkedAlternatives": 34,
   "explanation": "Nxa8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nd5",
   "alternativeLine": [
    "Nd5",
    "Ne7",
    "Bh3",
    "Nxd5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 59
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nc7+): El cavall a c7 ataca alhora el rei i la torre. La jugada final (Nxa8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r3k1nr/pp1b1pp1/3p4/2qNnP2/2PQP2p/8/PP2N1BP/2RR2K1 w kq - 2 19",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 37,
  "ratingEstimate": null,
  "pv": [
   "d4c5",
   "d6c5",
   "d5c7",
   "e8d8",
   "c7a8"
  ],
  "evalBefore": 499,
  "publishedAt": 1796516157947
 },
 {
  "id": "hgr_3q1kr13r1p27pp1Rn2p15p21P1Q3PP4P1B3R2K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3q1kr1/3r1p2/7p/p1Rn2p1/5p2/1P1Q3P/P4P1B/3R2K1 w - - 2 34",
  "sideToMove": "w",
  "line": [
   "c5d5",
   "d7d5",
   "d3d5",
   "d8d5",
   "d1d5"
  ],
  "sanLine": [
   "Rxd5",
   "Rxd5",
   "Qxd5",
   "Qxd5",
   "Rxd5"
  ],
  "finalType": "major_win",
  "difficulty": 64,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c5d5",
  "bestMoveSan": "Rxd5",
  "solutionMoves": [
   "c5d5",
   "d3d5",
   "d1d5"
  ],
  "replyMoves": [
   "d7d5",
   "d8d5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3q1kr1/3r1p2/7p/p1Rn2p1/5p2/1P1Q3P/P4P1B/3R2K1 w - - 2 34",
   "line": [
    "c5d5",
    "d7d5",
    "d3d5",
    "d8d5",
    "d1d5"
   ],
   "finalFen": "5kr1/5p2/7p/p2R2p1/5p2/1P5P/P4P1B/6K1 b - - 0 36",
   "kind": "material",
   "finalSan": "Rxd5",
   "gain": 3,
   "checkedReplies": 12,
   "checkedAlternatives": 16,
   "explanation": "Rxd5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rc1",
   "alternativeLine": [
    "Rc1",
    "Rg6",
    "Rc3",
    "Qd2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -825
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "r",
     "offerUci": "c5d5",
     "replyUci": "d7d5",
     "square": "d5",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 454
    },
    {
     "step": 2,
     "offered": "q",
     "offerUci": "d3d5",
     "replyUci": "d8d5",
     "square": "d5",
     "loss": 6,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 448
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3q1kr1/3r1p2/7p/p1Rn2p1/5p2/1P1Q3P/P4P1B/3R2K1 w - - 2 34",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 64,
  "ratingEstimate": null,
  "pv": [
   "c5d5",
   "d7d5",
   "d3d5",
   "d8d5",
   "d1d5"
  ],
  "evalBefore": 354,
  "publishedAt": 1796515898477
 },
 {
  "id": "hgr_3r2k1pp3pp12n2n1p3q44P3P3P2P1Q1R1PP1BR4K",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3r2k1/pp3pp1/2n2n1p/3q4/4P3/P3P2P/1Q1R1PP1/BR4K1 b - - 0 25",
  "sideToMove": "b",
  "line": [
   "d5d2",
   "b2d2",
   "d8d2",
   "a1f6",
   "g7f6"
  ],
  "sanLine": [
   "Qxd2",
   "Qxd2",
   "Rxd2",
   "Bxf6",
   "gxf6"
  ],
  "finalType": "major_win",
  "difficulty": 56,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d5d2",
  "bestMoveSan": "Qxd2",
  "solutionMoves": [
   "d5d2",
   "d8d2",
   "g7f6"
  ],
  "replyMoves": [
   "b2d2",
   "a1f6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3r2k1/pp3pp1/2n2n1p/3q4/4P3/P3P2P/1Q1R1PP1/BR4K1 b - - 0 25",
   "line": [
    "d5d2",
    "b2d2",
    "d8d2",
    "a1f6",
    "g7f6"
   ],
   "finalFen": "6k1/pp3p2/2n2p1p/8/4P3/P3P2P/3r1PP1/1R4K1 w - - 0 28",
   "kind": "material",
   "finalSan": "gxf6",
   "gain": 4,
   "checkedReplies": 21,
   "checkedAlternatives": 29,
   "explanation": "gxf6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "a6",
   "alternativeLine": [
    "a6",
    "Ba1",
    "f6",
    "Bc3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -24
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "q",
     "offerUci": "d5d2",
     "replyUci": "b2d2",
     "square": "d2",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 346
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3r2k1/pp3pp1/2n2n1p/3q4/4P3/P3P2P/1Q1R1PP1/BR4K1 b - - 0 25",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 56,
  "ratingEstimate": null,
  "pv": [
   "d5d2",
   "b2d2",
   "d8d2",
   "a1f6",
   "g7f6"
  ],
  "evalBefore": 351,
  "publishedAt": 1796515869075
 },
 {
  "fen": "8/pp1r1pR1/3p1p1k/2r1p2q/8/P4P2/1PP3Q1/1K1R4 w - - 4 30",
  "solutionMoves": [
   "g7g8",
   "d1h1",
   "g8h8"
  ],
  "replyMoves": [
   "h5g6",
   "g6h5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/pp1r1pR1/3p1p1k/2r1p2q/8/P4P2/1PP3Q1/1K1R4 w - - 4 30",
   "line": [
    "g7g8",
    "h5g6",
    "d1h1",
    "g6h5",
    "g8h8"
   ],
   "finalFen": "7R/pp1r1p2/3p1p1k/2r1p2q/8/P4P2/1PP3Q1/1K5R b - - 9 32",
   "kind": "mate",
   "finalSan": "Rh8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 37,
   "explanation": "Rh8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 13919
  },
  "id": "hgr_8pp1r1pR13p1p1k2r1p2q8P4P21PP3Q11K1R4w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g7g8",
   "h5g6",
   "d1h1",
   "g6h5",
   "g8h8"
  ],
  "sanLine": [
   "Rg8",
   "Qg6",
   "Rh1+",
   "Qh5",
   "Rh8#"
  ],
  "bestMove": "g7g8",
  "bestMoveSan": "Rg8",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/pp1r1pR1/3p1p1k/2r1p2q/8/P4P2/1PP3Q1/1K1R4 w - - 4 30",
  "sourceMoveNumber": 30,
  "adaptationNote": null,
  "pv": [
   "g7g8",
   "h5g6",
   "d1h1",
   "g6h5",
   "g8h8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796503568869
 },
 {
  "fen": "2k5/ppp2p2/2p2N2/7p/8/PPP2Bp1/3B4/2K1R2r w - - 3 33",
  "solutionMoves": [
   "f3h1",
   "h1c6",
   "e1e8"
  ],
  "replyMoves": [
   "b7b6",
   "c8d8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2k5/ppp2p2/2p2N2/7p/8/PPP2Bp1/3B4/2K1R2r w - - 3 33",
   "line": [
    "f3h1",
    "b7b6",
    "h1c6",
    "c8d8",
    "e1e8"
   ],
   "finalFen": "3kR3/p1p2p2/1pB2N2/7p/8/PPP3p1/3B4/2K5 b - - 2 35",
   "kind": "mate",
   "finalSan": "Re8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 31,
   "explanation": "Re8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 5927
  },
  "id": "hgr_2k5ppp2p22p2N27p8PPP2Bp13B42K1R2rw",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "f3h1",
   "b7b6",
   "h1c6",
   "c8d8",
   "e1e8"
  ],
  "sanLine": [
   "Bxh1",
   "b6",
   "Bxc6",
   "Kd8",
   "Re8#"
  ],
  "bestMove": "f3h1",
  "bestMoveSan": "Bxh1",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2k5/ppp2p2/2p2N2/7p/8/PPP2Bp1/3B4/2K1R2r w - - 3 33",
  "sourceMoveNumber": 33,
  "adaptationNote": null,
  "pv": [
   "f3h1",
   "b7b6",
   "h1c6",
   "c8d8",
   "e1e8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796503433945
 },
 {
  "id": "hgr_r5k11p4pp2p581p2N31P2B2P5PP1r1R2K2b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r5k1/1p4pp/2p5/8/1p2N3/1P2B2P/5PP1/r1R2K2 b - - 4 30",
  "sideToMove": "b",
  "line": [
   "a1c1",
   "e3c1",
   "a8a1",
   "f1e2",
   "a1c1"
  ],
  "sanLine": [
   "Rxc1+",
   "Bxc1",
   "Ra1",
   "Ke2",
   "Rxc1"
  ],
  "finalType": "pin",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a1c1",
  "bestMoveSan": "Rxc1+",
  "solutionMoves": [
   "a1c1",
   "a8a1",
   "a1c1"
  ],
  "replyMoves": [
   "e3c1",
   "f1e2"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r5k1/1p4pp/2p5/8/1p2N3/1P2B2P/5PP1/r1R2K2 b - - 4 30",
   "line": [
    "a1c1",
    "e3c1",
    "a8a1",
    "f1e2",
    "a1c1"
   ],
   "finalFen": "6k1/1p4pp/2p5/8/1p2N3/1P5P/4KPP1/2r5 w - - 0 33",
   "kind": "material",
   "finalSan": "Rxc1",
   "gain": 3,
   "checkedReplies": 16,
   "checkedAlternatives": 18,
   "explanation": "Rxc1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "c5",
   "alternativeLine": [
    "c5",
    "Kd2",
    "b6",
    "Kc2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -72
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "Segona jugada (Ra1): La torre a a1 clava l'alfil contra el rei. La jugada final (Rxc1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r5k1/1p4pp/2p5/8/1p2N3/1P2B2P/5PP1/r1R2K2 b - - 4 30",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "a1c1",
   "e3c1",
   "a8a1",
   "f1e2",
   "a1c1"
  ],
  "evalBefore": 543,
  "publishedAt": 1796486024426
 },
 {
  "id": "hgr_87p1p2p2Q1P2kp22q3p13R2P15PK1r7w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/7p/1p2p2Q/1P2kp2/2q3p1/3R2P1/5PK1/r7 w - - 6 46",
  "sideToMove": "w",
  "line": [
   "h6g7",
   "e5e4",
   "d3e3",
   "e4d5",
   "g7e5"
  ],
  "sanLine": [
   "Qg7+",
   "Ke4",
   "Re3+",
   "Kd5",
   "Qe5#"
  ],
  "finalType": "mate",
  "difficulty": 53,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h6g7",
  "bestMoveSan": "Qg7+",
  "solutionMoves": [
   "h6g7",
   "d3e3",
   "g7e5"
  ],
  "replyMoves": [
   "e5e4",
   "e4d5"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/7p/1p2p2Q/1P2kp2/2q3p1/3R2P1/5PK1/r7 w - - 6 46",
   "line": [
    "h6g7",
    "e5e4",
    "d3e3",
    "e4d5",
    "g7e5"
   ],
   "finalFen": "8/7p/1p2p3/1P1kQp2/2q3p1/4R1P1/5PK1/r7 b - - 11 48",
   "kind": "mate",
   "finalSan": "Qe5#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 32,
   "explanation": "Qe5# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 32 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Qxa1",
   "alternativeLine": [
    "Qxa1",
    "Kd6",
    "Qa3+",
    "Qc5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 632
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "fork",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/7p/1p2p2Q/1P2kp2/2q3p1/3R2P1/5PK1/r7 w - - 6 46",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 53,
  "ratingEstimate": null,
  "pv": [
   "h6g7",
   "e5e4",
   "d3e3",
   "e4d5",
   "g7e5"
  ],
  "evalBefore": 9970,
  "publishedAt": 1796486008647
 },
 {
  "id": "hgr_5K1k6p12p4r5P21P5R6p188w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5K1k/6p1/2p4r/5P2/1P5R/6p1/8/8 w - - 10 48",
  "sideToMove": "w",
  "line": [
   "f5f6",
   "h8h7",
   "f6g7",
   "h6h4",
   "g7g8q"
  ],
  "sanLine": [
   "f6",
   "Kh7",
   "fxg7",
   "Rxh4",
   "g8=Q+"
  ],
  "finalType": "promotion",
  "difficulty": 37,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f5f6",
  "bestMoveSan": "f6",
  "solutionMoves": [
   "f5f6",
   "f6g7",
   "g7g8q"
  ],
  "replyMoves": [
   "h8h7",
   "h6h4"
  ],
  "theme": "promotion",
  "tacticKind": "promoció",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5K1k/6p1/2p4r/5P2/1P5R/6p1/8/8 w - - 10 48",
   "line": [
    "f5f6",
    "h8h7",
    "f6g7",
    "h6h4",
    "g7g8q"
   ],
   "finalFen": "5KQ1/7k/2p5/8/1P5r/6p1/8/8 b - - 0 50",
   "kind": "promotion",
   "finalSan": "g8=Q+",
   "gain": 4,
   "checkedReplies": 1,
   "checkedAlternatives": 7,
   "explanation": "g8=Q+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "g8=B+",
   "alternativeLine": [
    "g8=B+",
    "Kh6",
    "Ke7",
    "Rxb4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -776
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "promotion",
  "finalMotifs": [
   "promotion",
   "check"
  ],
  "finalMotifLabel": "promoció",
  "finalMotifReason": "La jugada final corona un peó a g8.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5K1k/6p1/2p4r/5P2/1P5R/6p1/8/8 w - - 10 48",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 37,
  "ratingEstimate": null,
  "pv": [
   "f5f6",
   "h8h7",
   "f6g7",
   "h6h4",
   "g7g8q"
  ],
  "evalBefore": 650,
  "publishedAt": 1796485267273
 },
 {
  "id": "hgr_r4rk1pb2ppbp1pn3p12q5Q2N42P1P1P1P2B1PBP2",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r4rk1/pb2ppbp/1pn3p1/2q5/Q2N4/2P1P1P1/P2B1PBP/2R1K2R w K - 2 17",
  "sideToMove": "w",
  "line": [
   "g2c6",
   "b6b5",
   "a4b4",
   "c5b6",
   "c6b7"
  ],
  "sanLine": [
   "Bxc6",
   "b5",
   "Qb4",
   "Qb6",
   "Bxb7"
  ],
  "finalType": "pin",
  "difficulty": 60,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g2c6",
  "bestMoveSan": "Bxc6",
  "solutionMoves": [
   "g2c6",
   "a4b4",
   "c6b7"
  ],
  "replyMoves": [
   "b6b5",
   "c5b6"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r4rk1/pb2ppbp/1pn3p1/2q5/Q2N4/2P1P1P1/P2B1PBP/2R1K2R w K - 2 17",
   "line": [
    "g2c6",
    "b6b5",
    "a4b4",
    "c5b6",
    "c6b7"
   ],
   "finalFen": "r4rk1/pB2ppbp/1q4p1/1p6/1Q1N4/2P1P1P1/P2B1P1P/2R1K2R b K - 0 19",
   "kind": "material",
   "finalSan": "Bxb7",
   "gain": 3,
   "checkedReplies": 34,
   "checkedAlternatives": 44,
   "explanation": "Bxb7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "c4",
   "alternativeLine": [
    "c4",
    "Bxc6",
    "Nxc6",
    "Qxc6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 7
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 2,
     "offered": "q",
     "offerUci": "a4b4",
     "replyUci": "c5b6",
     "captureUci": "c5b4",
     "acceptedFen": "r4rk1/pb2ppbp/2B3p1/1p6/1q1N4/2P1P1P1/P2B1P1P/2R1K2R w K - 0 19",
     "square": "b4",
     "loss": 6,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 566
    }
   ]
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "Primera jugada (Bxc6): L'alfil a c6 clava l'alfil contra la torre. La jugada final (Bxb7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r4rk1/pb2ppbp/1pn3p1/2q5/Q2N4/2P1P1P1/P2B1PBP/2R1K2R w K - 2 17",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 60,
  "ratingEstimate": null,
  "pv": [
   "g2c6",
   "b6b5",
   "a4b4",
   "c5b6",
   "c6b7"
  ],
  "evalBefore": 393,
  "publishedAt": 1796432698017
 },
 {
  "id": "hgr_N1bk3rpp1p1ppp2n52b1p34n2q5QN1PPPP1PPPR1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "N1bk3r/pp1p1ppp/2n5/2b1p3/4n2q/5QN1/PPPP1PPP/R1B1KB1R b KQ - 3 8",
  "sideToMove": "b",
  "line": [
   "c5f2",
   "e1d1",
   "f2g3",
   "h2g3",
   "h4h1"
  ],
  "sanLine": [
   "Bxf2+",
   "Kd1",
   "Bxg3",
   "hxg3",
   "Qxh1"
  ],
  "finalType": "pin",
  "difficulty": 59,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c5f2",
  "bestMoveSan": "Bxf2+",
  "solutionMoves": [
   "c5f2",
   "f2g3",
   "h4h1"
  ],
  "replyMoves": [
   "e1d1",
   "h2g3"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "N1bk3r/pp1p1ppp/2n5/2b1p3/4n2q/5QN1/PPPP1PPP/R1B1KB1R b KQ - 3 8",
   "line": [
    "c5f2",
    "e1d1",
    "f2g3",
    "h2g3",
    "h4h1"
   ],
   "finalFen": "N1bk3r/pp1p1ppp/2n5/4p3/4n3/5QP1/PPPP2P1/R1BK1B1q w - - 0 11",
   "kind": "material",
   "finalSan": "Qxh1",
   "gain": 3,
   "checkedReplies": 28,
   "checkedAlternatives": 40,
   "explanation": "Qxh1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nf2+",
   "alternativeLine": [
    "Nf2+",
    "Qxf2",
    "Qxh1",
    "Qxf7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -189
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 1,
     "offered": "b",
     "offerUci": "c5f2",
     "replyUci": "e1d1",
     "captureUci": "f3f2",
     "acceptedFen": "N1bk3r/pp1p1ppp/2n5/4p3/4n2q/6N1/PPPP1QPP/R1B1KB1R b KQ - 0 9",
     "square": "f2",
     "loss": 2,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 599
    }
   ]
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "La dama a h1 clava el peó contra la dama.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "N1bk3r/pp1p1ppp/2n5/2b1p3/4n2q/5QN1/PPPP1PPP/R1B1KB1R b KQ - 3 8",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 59,
  "ratingEstimate": null,
  "pv": [
   "c5f2",
   "e1d1",
   "f2g3",
   "h2g3",
   "h4h1"
  ],
  "evalBefore": 434,
  "publishedAt": 1796432670814
 },
 {
  "id": "hgr_3kr3Q5p12b4p1pP1rp2p76P13N3P6K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3kr3/Q5p1/2b4p/1pP1rp2/p7/6P1/3N3P/6K1 w - - 0 42",
  "sideToMove": "w",
  "line": [
   "a7b8",
   "d8d7",
   "b8d6",
   "d7c8",
   "d6c6"
  ],
  "sanLine": [
   "Qb8+",
   "Kd7",
   "Qd6+",
   "Kc8",
   "Qxc6+"
  ],
  "finalType": "fork",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a7b8",
  "bestMoveSan": "Qb8+",
  "solutionMoves": [
   "a7b8",
   "b8d6",
   "d6c6"
  ],
  "replyMoves": [
   "d8d7",
   "d7c8"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3kr3/Q5p1/2b4p/1pP1rp2/p7/6P1/3N3P/6K1 w - - 0 42",
   "line": [
    "a7b8",
    "d8d7",
    "b8d6",
    "d7c8",
    "d6c6"
   ],
   "finalFen": "2k1r3/6p1/2Q4p/1pP1rp2/p7/6P1/3N3P/6K1 b - - 0 44",
   "kind": "material",
   "finalSan": "Qxc6+",
   "gain": 3,
   "checkedReplies": 2,
   "checkedAlternatives": 25,
   "explanation": "Qxc6+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nf1",
   "alternativeLine": [
    "Nf1",
    "Kb7",
    "g4",
    "Rd5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -617
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "La dama a c6 ataca alhora la torre i el rei.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3kr3/Q5p1/2b4p/1pP1rp2/p7/6P1/3N3P/6K1 w - - 0 42",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "a7b8",
   "d8d7",
   "b8d6",
   "d7c8",
   "d6c6"
  ],
  "evalBefore": 452,
  "publishedAt": 1796432586185
 },
 {
  "fen": "7r/2N1bpk1/3p4/5Q2/4P3/p7/K1P5/7R w - - 4 40",
  "solutionMoves": [
   "h1g1",
   "f5g5",
   "g5d8"
  ],
  "replyMoves": [
   "e7g5",
   "g7f8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "7r/2N1bpk1/3p4/5Q2/4P3/p7/K1P5/7R w - - 4 40",
   "line": [
    "h1g1",
    "e7g5",
    "f5g5",
    "g7f8",
    "g5d8"
   ],
   "finalFen": "3Q1k1r/2N2p2/3p4/8/4P3/p7/K1P5/6R1 b - - 2 42",
   "kind": "mate",
   "finalSan": "Qd8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 46,
   "explanation": "Qd8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 22438
  },
  "id": "hgr_7r2N1bpk13p45Q24P3p7K1P57Rw",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "h1g1",
   "e7g5",
   "f5g5",
   "g7f8",
   "g5d8"
  ],
  "sanLine": [
   "Rg1+",
   "Bg5",
   "Qxg5+",
   "Kf8",
   "Qd8#"
  ],
  "bestMove": "h1g1",
  "bestMoveSan": "Rg1+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "7r/2N1bpk1/3p4/5Q2/4P3/p7/K1P5/7R w - - 4 40",
  "sourceMoveNumber": 40,
  "adaptationNote": null,
  "pv": [
   "h1g1",
   "e7g5",
   "f5g5",
   "g7f8",
   "g5d8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796418121503
 },
 {
  "fen": "6R1/8/1P6/8/7k/8/8/1K6 w - - 1 50",
  "solutionMoves": [
   "b6b7",
   "b7b8q",
   "b8h2"
  ],
  "replyMoves": [
   "h4h5",
   "h5h6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6R1/8/1P6/8/7k/8/8/1K6 w - - 1 50",
   "line": [
    "b6b7",
    "h4h5",
    "b7b8q",
    "h5h6",
    "b8h2"
   ],
   "finalFen": "6R1/8/7k/8/8/8/7Q/1K6 b - - 2 52",
   "kind": "mate",
   "finalSan": "Qh2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 19,
   "explanation": "Qh2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 5499
  },
  "id": "hgr_6R181P687k881K6w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "b6b7",
   "h4h5",
   "b7b8q",
   "h5h6",
   "b8h2"
  ],
  "sanLine": [
   "b7",
   "Kh5",
   "b8=Q",
   "Kh6",
   "Qh2#"
  ],
  "bestMove": "b6b7",
  "bestMoveSan": "b7",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6R1/8/1P6/8/7k/8/8/1K6 w - - 1 50",
  "sourceMoveNumber": 50,
  "adaptationNote": null,
  "pv": [
   "b6b7",
   "h4h5",
   "b7b8q",
   "h5h6",
   "b8h2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796418052645
 },
 {
  "id": "hgr_6r11kp2p283b43P43B2p1PP3P2R5K1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6r1/1kp2p2/8/3b4/3P4/3B2p1/PP3P2/R5K1 b - - 2 39",
  "sideToMove": "b",
  "line": [
   "g8h8",
   "f2g3",
   "h8h1",
   "g1f2",
   "h1a1"
  ],
  "sanLine": [
   "Rh8",
   "fxg3",
   "Rh1+",
   "Kf2",
   "Rxa1"
  ],
  "finalType": "skewer",
  "difficulty": 43,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g8h8",
  "bestMoveSan": "Rh8",
  "solutionMoves": [
   "g8h8",
   "h8h1",
   "h1a1"
  ],
  "replyMoves": [
   "f2g3",
   "g1f2"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6r1/1kp2p2/8/3b4/3P4/3B2p1/PP3P2/R5K1 b - - 2 39",
   "line": [
    "g8h8",
    "f2g3",
    "h8h1",
    "g1f2",
    "h1a1"
   ],
   "finalFen": "8/1kp2p2/8/3b4/3P4/3B2P1/PP3K2/r7 w - - 0 42",
   "kind": "material",
   "finalSan": "Rxa1",
   "gain": 4,
   "checkedReplies": 18,
   "checkedAlternatives": 31,
   "explanation": "Rxa1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rh2+",
   "alternativeLine": [
    "Rh2+",
    "Ke3",
    "Rg2",
    "Be4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -60
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rh1+): La torre a h1 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Rxa1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6r1/1kp2p2/8/3b4/3P4/3B2p1/PP3P2/R5K1 b - - 2 39",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 43,
  "ratingEstimate": null,
  "pv": [
   "g8h8",
   "f2g3",
   "h8h1",
   "g1f2",
   "h1a1"
  ],
  "evalBefore": 547,
  "publishedAt": 1796377721377
 },
 {
  "id": "hgr_5r1kpR5p83p3q2p52P5PPKR1r1P6Q1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5r1k/pR5p/8/3p3q/2p5/2P5/PPKR1r1P/6Q1 b - - 2 37",
  "sideToMove": "b",
  "line": [
   "h5f5",
   "c2c1",
   "f2f1",
   "g1f1",
   "f5f1"
  ],
  "sanLine": [
   "Qf5+",
   "Kc1",
   "Rf1+",
   "Qxf1",
   "Qxf1+"
  ],
  "finalType": "major_win",
  "difficulty": 54,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h5f5",
  "bestMoveSan": "Qf5+",
  "solutionMoves": [
   "h5f5",
   "f2f1",
   "f5f1"
  ],
  "replyMoves": [
   "c2c1",
   "g1f1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5r1k/pR5p/8/3p3q/2p5/2P5/PPKR1r1P/6Q1 b - - 2 37",
   "line": [
    "h5f5",
    "c2c1",
    "f2f1",
    "g1f1",
    "f5f1"
   ],
   "finalFen": "5r1k/pR5p/8/3p4/2p5/2P5/PP1R3P/2K2q2 w - - 0 40",
   "kind": "material",
   "finalSan": "Qxf1+",
   "gain": 4,
   "checkedReplies": 2,
   "checkedAlternatives": 32,
   "explanation": "Qxf1+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "a6",
   "alternativeLine": [
    "a6",
    "Qxf5",
    "Rxf5",
    "Rd7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -888
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "f2f1",
     "replyUci": "g1f1",
     "square": "f1",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 886
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5r1k/pR5p/8/3p3q/2p5/2P5/PPKR1r1P/6Q1 b - - 2 37",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 54,
  "ratingEstimate": null,
  "pv": [
   "h5f5",
   "c2c1",
   "f2f1",
   "g1f1",
   "f5f1"
  ],
  "evalBefore": 636,
  "publishedAt": 1796377620685
 },
 {
  "id": "hgr_1R4R1r3k35p23B3pP2p1p23P44PP1q5K2w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1R4R1/r3k3/5p2/3B3p/P2p1p2/3P4/4PP1q/5K2 w - - 7 49",
  "sideToMove": "w",
  "line": [
   "g8g7",
   "e7d6",
   "b8d8",
   "d6c5",
   "g7a7"
  ],
  "sanLine": [
   "Rg7+",
   "Kd6",
   "Rd8+",
   "Kc5",
   "Rxa7"
  ],
  "finalType": "skewer",
  "difficulty": 44,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g8g7",
  "bestMoveSan": "Rg7+",
  "solutionMoves": [
   "g8g7",
   "b8d8",
   "g7a7"
  ],
  "replyMoves": [
   "e7d6",
   "d6c5"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1R4R1/r3k3/5p2/3B3p/P2p1p2/3P4/4PP1q/5K2 w - - 7 49",
   "line": [
    "g8g7",
    "e7d6",
    "b8d8",
    "d6c5",
    "g7a7"
   ],
   "finalFen": "3R4/R7/5p2/2kB3p/P2p1p2/3P4/4PP1q/5K2 b - - 0 51",
   "kind": "material",
   "finalSan": "Rxa7",
   "gain": 4,
   "checkedReplies": 12,
   "checkedAlternatives": 40,
   "explanation": "Rxa7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rb7",
   "alternativeLine": [
    "Rb7",
    "Rxb7",
    "Bxb7",
    "Kb4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 34
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Primera jugada (Rg7+): La torre a g7 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Rxa7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1R4R1/r3k3/5p2/3B3p/P2p1p2/3P4/4PP1q/5K2 w - - 7 49",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 44,
  "ratingEstimate": null,
  "pv": [
   "g8g7",
   "e7d6",
   "b8d8",
   "d6c5",
   "g7a7"
  ],
  "evalBefore": 385,
  "publishedAt": 1796377463821
 },
 {
  "fen": "2r2k2/5rbR/p2p1PQ1/1p2p3/8/2P5/PP3P2/1K6 w - - 3 36",
  "solutionMoves": [
   "h7g7",
   "g7f7",
   "g6g8"
  ],
  "replyMoves": [
   "f8e8",
   "c8d8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2r2k2/5rbR/p2p1PQ1/1p2p3/8/2P5/PP3P2/1K6 w - - 3 36",
   "line": [
    "h7g7",
    "f8e8",
    "g7f7",
    "c8d8",
    "g6g8"
   ],
   "finalFen": "3rk1Q1/5R2/p2p1P2/1p2p3/8/2P5/PP3P2/1K6 b - - 2 38",
   "kind": "mate",
   "finalSan": "Qg8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 31,
   "explanation": "Qg8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 12089
  },
  "id": "hgr_2r2k25rbRp2p1PQ11p2p382P5PP3P21K6w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "h7g7",
   "f8e8",
   "g7f7",
   "c8d8",
   "g6g8"
  ],
  "sanLine": [
   "Rxg7",
   "Ke8",
   "Rxf7",
   "Rd8",
   "Qg8#"
  ],
  "bestMove": "h7g7",
  "bestMoveSan": "Rxg7",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2r2k2/5rbR/p2p1PQ1/1p2p3/8/2P5/PP3P2/1K6 w - - 3 36",
  "sourceMoveNumber": 36,
  "adaptationNote": null,
  "pv": [
   "h7g7",
   "f8e8",
   "g7f7",
   "c8d8",
   "g6g8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796310883941
 },
 {
  "fen": "1rk2b2/2p2P2/1pp1RN1p/p5p1/4B3/2P4P/PP6/1K6 w - - 2 35",
  "solutionMoves": [
   "e4c6",
   "e6e7",
   "e7e8"
  ],
  "replyMoves": [
   "f8e7",
   "b8b7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "1rk2b2/2p2P2/1pp1RN1p/p5p1/4B3/2P4P/PP6/1K6 w - - 2 35",
   "line": [
    "e4c6",
    "f8e7",
    "e6e7",
    "b8b7",
    "e7e8"
   ],
   "finalFen": "2k1R3/1rp2P2/1pB2N1p/p5p1/8/2P4P/PP6/1K6 b - - 2 37",
   "kind": "mate",
   "finalSan": "Re8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 30,
   "explanation": "Re8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 29320
  },
  "id": "hgr_1rk2b22p2P21pp1RN1pp5p14B32P4PPP61K6w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "e4c6",
   "f8e7",
   "e6e7",
   "b8b7",
   "e7e8"
  ],
  "sanLine": [
   "Bxc6",
   "Be7",
   "Rxe7",
   "Rb7",
   "Re8#"
  ],
  "bestMove": "e4c6",
  "bestMoveSan": "Bxc6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "1rk2b2/2p2P2/1pp1RN1p/p5p1/4B3/2P4P/PP6/1K6 w - - 2 35",
  "sourceMoveNumber": 35,
  "adaptationNote": null,
  "pv": [
   "e4c6",
   "f8e7",
   "e6e7",
   "b8b7",
   "e7e8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796310561793
 },
 {
  "id": "hgr_r1bqkb1rppp4p2n3p13n1P1Q4p32N5PP1P1PPPR1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1bqkb1r/ppp4p/2n3p1/3n1P1Q/4p3/2N5/PP1P1PPP/R1B1KBNR w KQkq - 0 9",
  "sideToMove": "w",
  "line": [
   "f5g6",
   "d5f4",
   "g6g7",
   "f4h5",
   "g7h8q"
  ],
  "sanLine": [
   "fxg6",
   "Nf4",
   "g7+",
   "Nxh5",
   "gxh8=Q"
  ],
  "finalType": "promotion",
  "difficulty": 47,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f5g6",
  "bestMoveSan": "fxg6",
  "solutionMoves": [
   "f5g6",
   "g6g7",
   "g7h8q"
  ],
  "replyMoves": [
   "d5f4",
   "f4h5"
  ],
  "theme": "promotion",
  "tacticKind": "promoció",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1bqkb1r/ppp4p/2n3p1/3n1P1Q/4p3/2N5/PP1P1PPP/R1B1KBNR w KQkq - 0 9",
   "line": [
    "f5g6",
    "d5f4",
    "g6g7",
    "f4h5",
    "g7h8q"
   ],
   "finalFen": "r1bqkb1Q/ppp4p/2n5/7n/4p3/2N5/PP1P1PPP/R1B1KBNR b KQq - 0 11",
   "kind": "promotion",
   "finalSan": "gxh8=Q",
   "gain": 4,
   "checkedReplies": 35,
   "checkedAlternatives": 41,
   "explanation": "gxh8=Q culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "gxh8=R",
   "alternativeLine": [
    "gxh8=R",
    "Nb4",
    "d3",
    "Qf6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -270
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "promotion",
  "finalMotifs": [
   "promotion",
   "fork",
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "promoció",
  "finalMotifReason": "La jugada final corona un peó a h8.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1bqkb1r/ppp4p/2n3p1/3n1P1Q/4p3/2N5/PP1P1PPP/R1B1KBNR w KQkq - 0 9",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 47,
  "ratingEstimate": null,
  "pv": [
   "f5g6",
   "d5f4",
   "g6g7",
   "f4h5",
   "g7h8q"
  ],
  "evalBefore": 384,
  "publishedAt": 1796283294120
 },
 {
  "id": "hgr_83q1pk16pp2p3b13P41PP1RpP11Q3P1P5K2b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/3q1pk1/6pp/2p3b1/3P4/1PP1RpP1/1Q3P1P/5K2 b - - 0 35",
  "sideToMove": "b",
  "line": [
   "d7h3",
   "f1e1",
   "h3g2",
   "e3f3",
   "g2f3"
  ],
  "sanLine": [
   "Qh3+",
   "Ke1",
   "Qg2",
   "Rxf3",
   "Qxf3"
  ],
  "finalType": "major_win",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d7h3",
  "bestMoveSan": "Qh3+",
  "solutionMoves": [
   "d7h3",
   "h3g2",
   "g2f3"
  ],
  "replyMoves": [
   "f1e1",
   "e3f3"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/3q1pk1/6pp/2p3b1/3P4/1PP1RpP1/1Q3P1P/5K2 b - - 0 35",
   "line": [
    "d7h3",
    "f1e1",
    "h3g2",
    "e3f3",
    "g2f3"
   ],
   "finalFen": "8/5pk1/6pp/2p3b1/3P4/1PP2qP1/1Q3P1P/4K3 w - - 0 38",
   "kind": "material",
   "finalSan": "Qxf3",
   "gain": 3,
   "checkedReplies": 16,
   "checkedAlternatives": 24,
   "explanation": "Qxf3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "cxd4",
   "alternativeLine": [
    "cxd4",
    "Rf4",
    "Bxf4",
    "gxf4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 5
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/3q1pk1/6pp/2p3b1/3P4/1PP1RpP1/1Q3P1P/5K2 b - - 0 35",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "d7h3",
   "f1e1",
   "h3g2",
   "e3f3",
   "g2f3"
  ],
  "evalBefore": 375,
  "publishedAt": 1796283153659
 },
 {
  "id": "hgr_1r3k25R2K1n57P1p2R31r2P381B6b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1r3k2/5R2/K1n5/7P/1p2R3/1r2P3/8/1B6 b - - 0 39",
  "sideToMove": "b",
  "line": [
   "f8f7",
   "b1a2",
   "b8a8",
   "a6b6",
   "a8a2"
  ],
  "sanLine": [
   "Kxf7",
   "Ba2",
   "Ra8+",
   "Kb6",
   "Rxa2"
  ],
  "finalType": "skewer",
  "difficulty": 41,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f8f7",
  "bestMoveSan": "Kxf7",
  "solutionMoves": [
   "f8f7",
   "b8a8",
   "a8a2"
  ],
  "replyMoves": [
   "b1a2",
   "a6b6"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1r3k2/5R2/K1n5/7P/1p2R3/1r2P3/8/1B6 b - - 0 39",
   "line": [
    "f8f7",
    "b1a2",
    "b8a8",
    "a6b6",
    "a8a2"
   ],
   "finalFen": "8/5k2/1Kn5/7P/1p2R3/1r2P3/r7/8 w - - 0 42",
   "kind": "material",
   "finalSan": "Rxa2",
   "gain": 5,
   "checkedReplies": 16,
   "checkedAlternatives": 23,
   "explanation": "Rxa2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nd4",
   "alternativeLine": [
    "Nd4",
    "Rf4+",
    "Kg7",
    "Bxb3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 16
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Ra8+): La torre a a8 fa una enfilada: el rei s'ha d'apartar i deixa al descobert l'alfil. La jugada final (Rxa2) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1r3k2/5R2/K1n5/7P/1p2R3/1r2P3/8/1B6 b - - 0 39",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 41,
  "ratingEstimate": null,
  "pv": [
   "f8f7",
   "b1a2",
   "b8a8",
   "a6b6",
   "a8a2"
  ],
  "evalBefore": 483,
  "publishedAt": 1796283121717
 },
 {
  "fen": "4RB2/r1p2p2/p4kpp/P2R4/4KP2/6P1/7P/6b1 w - - 0 37",
  "solutionMoves": [
   "e8d8",
   "d8d6",
   "d5d6"
  ],
  "replyMoves": [
   "a7a8",
   "c7d6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "4RB2/r1p2p2/p4kpp/P2R4/4KP2/6P1/7P/6b1 w - - 0 37",
   "line": [
    "e8d8",
    "a7a8",
    "d8d6",
    "c7d6",
    "d5d6"
   ],
   "finalFen": "r4B2/5p2/p2R1kpp/P7/4KP2/6P1/7P/6b1 b - - 0 39",
   "kind": "mate",
   "finalSan": "Rxd6#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 32,
   "explanation": "Rxd6# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 20817
  },
  "id": "hgr_4RB2r1p2p2p4kppP2R44KP26P17P6b1w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "e8d8",
   "a7a8",
   "d8d6",
   "c7d6",
   "d5d6"
  ],
  "sanLine": [
   "Red8",
   "Ra8",
   "R8d6+",
   "cxd6",
   "Rxd6#"
  ],
  "bestMove": "e8d8",
  "bestMoveSan": "Red8",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "4RB2/r1p2p2/p4kpp/P2R4/4KP2/6P1/7P/6b1 w - - 0 37",
  "sourceMoveNumber": 37,
  "adaptationNote": null,
  "pv": [
   "e8d8",
   "a7a8",
   "d8d6",
   "c7d6",
   "d5d6"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796209367783
 },
 {
  "fen": "4RB2/r1p2ppp/p4k2/P5R1/4PP2/5KP1/7P/3b2b1 w - - 6 35",
  "solutionMoves": [
   "f3g2",
   "g2f3",
   "f8g7"
  ],
  "replyMoves": [
   "d1f3",
   "a7a8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "4RB2/r1p2ppp/p4k2/P5R1/4PP2/5KP1/7P/3b2b1 w - - 6 35",
   "line": [
    "f3g2",
    "d1f3",
    "g2f3",
    "a7a8",
    "f8g7"
   ],
   "finalFen": "r3R3/2p2pBp/p4k2/P5R1/4PP2/5KP1/7P/6b1 b - - 0 37",
   "kind": "mate",
   "finalSan": "Bxg7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 0,
   "explanation": "Bxg7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 282
  },
  "id": "hgr_4RB2r1p2pppp4k2P5R14PP25KP17P3b2b1w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "f3g2",
   "d1f3",
   "g2f3",
   "a7a8",
   "f8g7"
  ],
  "sanLine": [
   "Kg2",
   "Bf3+",
   "Kxf3",
   "Ra8",
   "Bxg7#"
  ],
  "bestMove": "f3g2",
  "bestMoveSan": "Kg2",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "4RB2/r1p2ppp/p4k2/P5R1/4PP2/5KP1/7P/3b2b1 w - - 6 35",
  "sourceMoveNumber": 35,
  "adaptationNote": null,
  "pv": [
   "f3g2",
   "d1f3",
   "g2f3",
   "a7a8",
   "f8g7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796209365422
 },
 {
  "fen": "4R3/5pkp/p5p1/P1p5/3RKPP1/2B5/7P/8 w - - 1 41",
  "solutionMoves": [
   "d4d7",
   "d7f7",
   "e8e6"
  ],
  "replyMoves": [
   "g7h6",
   "g6g5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "4R3/5pkp/p5p1/P1p5/3RKPP1/2B5/7P/8 w - - 1 41",
   "line": [
    "d4d7",
    "g7h6",
    "d7f7",
    "g6g5",
    "e8e6"
   ],
   "finalFen": "8/5R1p/p3R2k/P1p3p1/4KPP1/2B5/7P/8 b - - 1 43",
   "kind": "mate",
   "finalSan": "Re6#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 33,
   "explanation": "Re6# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 13300
  },
  "id": "hgr_4R35pkpp5p1P1p53RKPP12B57P8w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "d4d7",
   "g7h6",
   "d7f7",
   "g6g5",
   "e8e6"
  ],
  "sanLine": [
   "Rd7+",
   "Kh6",
   "Rxf7",
   "g5",
   "Re6#"
  ],
  "bestMove": "d4d7",
  "bestMoveSan": "Rd7+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "4R3/5pkp/p5p1/P1p5/3RKPP1/2B5/7P/8 w - - 1 41",
  "sourceMoveNumber": 41,
  "adaptationNote": null,
  "pv": [
   "d4d7",
   "g7h6",
   "d7f7",
   "g6g5",
   "e8e6"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796209260022
 },
 {
  "id": "hgr_1Q61p1r1k1q4r3p2b4P72B2P1P1PP3P13R2K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1Q6/1p1r1k1q/4r3/p2b4/P7/2B2P1P/1PP3P1/3R2K1 w - - 7 38",
  "sideToMove": "w",
  "line": [
   "d1d5",
   "d7d5",
   "b8b7",
   "f7g6",
   "b7d5"
  ],
  "sanLine": [
   "Rxd5",
   "Rxd5",
   "Qxb7+",
   "Kg6",
   "Qxd5"
  ],
  "finalType": "fork",
  "difficulty": 58,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d1d5",
  "bestMoveSan": "Rxd5",
  "solutionMoves": [
   "d1d5",
   "b8b7",
   "b7d5"
  ],
  "replyMoves": [
   "d7d5",
   "f7g6"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1Q6/1p1r1k1q/4r3/p2b4/P7/2B2P1P/1PP3P1/3R2K1 w - - 7 38",
   "line": [
    "d1d5",
    "d7d5",
    "b8b7",
    "f7g6",
    "b7d5"
   ],
   "finalFen": "8/7q/4r1k1/p2Q4/P7/2B2P1P/1PP3P1/6K1 b - - 0 40",
   "kind": "material",
   "finalSan": "Qxd5",
   "gain": 3,
   "checkedReplies": 27,
   "checkedAlternatives": 35,
   "explanation": "Qxd5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qb8",
   "alternativeLine": [
    "Qb8",
    "Qf7",
    "Qg3+",
    "Kh7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -325
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "r",
     "offerUci": "d1d5",
     "replyUci": "d7d5",
     "square": "d5",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 563
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qxb7+): La dama a b7 ataca alhora la torre i el rei. La jugada final (Qxd5) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1Q6/1p1r1k1q/4r3/p2b4/P7/2B2P1P/1PP3P1/3R2K1 w - - 7 38",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 58,
  "ratingEstimate": null,
  "pv": [
   "d1d5",
   "d7d5",
   "b8b7",
   "f7g6",
   "b7d5"
  ],
  "evalBefore": 535,
  "publishedAt": 1796179377527
 },
 {
  "id": "hgr_r6Q1p1rk38p2b4P3q32B4P1PP2PP1R5K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r6Q/1p1rk3/8/p2b4/P3q3/2B4P/1PP2PP1/R5K1 w - - 8 31",
  "sideToMove": "w",
  "line": [
   "h8f6",
   "e7e8",
   "a1e1",
   "e4e1",
   "c3e1"
  ],
  "sanLine": [
   "Qf6+",
   "Ke8",
   "Re1",
   "Qxe1+",
   "Bxe1"
  ],
  "finalType": "major_win",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h8f6",
  "bestMoveSan": "Qf6+",
  "solutionMoves": [
   "h8f6",
   "a1e1",
   "c3e1"
  ],
  "replyMoves": [
   "e7e8",
   "e4e1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r6Q/1p1rk3/8/p2b4/P3q3/2B4P/1PP2PP1/R5K1 w - - 8 31",
   "line": [
    "h8f6",
    "e7e8",
    "a1e1",
    "e4e1",
    "c3e1"
   ],
   "finalFen": "r3k3/1p1r4/5Q2/p2b4/P7/7P/1PP2PP1/4B1K1 b - - 0 33",
   "kind": "material",
   "finalSan": "Bxe1",
   "gain": 3,
   "checkedReplies": 24,
   "checkedAlternatives": 1,
   "explanation": "Bxe1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kh2",
   "alternativeLine": [
    "Kh2",
    "Qe6",
    "Qg5",
    "Ra6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -621
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "a1e1",
     "replyUci": "e4e1",
     "square": "e1",
     "loss": 5,
     "kingInCheck": true,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 697
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r6Q/1p1rk3/8/p2b4/P3q3/2B4P/1PP2PP1/R5K1 w - - 8 31",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "h8f6",
   "e7e8",
   "a1e1",
   "e4e1",
   "c3e1"
  ],
  "evalBefore": 681,
  "publishedAt": 1796179374703
 },
 {
  "id": "hgr_r3kbnrpp1bpppp81BP51n2p32P1B3PP3PPPR2NK1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r3kbnr/pp1bpppp/8/1BP5/1n2p3/2P1B3/PP3PPP/R2NK1NR b KQkq - 0 8",
  "sideToMove": "b",
  "line": [
   "b4c2",
   "e1d2",
   "c2a1",
   "b5d7",
   "e8d7"
  ],
  "sanLine": [
   "Nc2+",
   "Kd2",
   "Nxa1",
   "Bxd7+",
   "Kxd7"
  ],
  "finalType": "major_win",
  "difficulty": 32,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b4c2",
  "bestMoveSan": "Nc2+",
  "solutionMoves": [
   "b4c2",
   "c2a1",
   "e8d7"
  ],
  "replyMoves": [
   "e1d2",
   "b5d7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r3kbnr/pp1bpppp/8/1BP5/1n2p3/2P1B3/PP3PPP/R2NK1NR b KQkq - 0 8",
   "line": [
    "b4c2",
    "e1d2",
    "c2a1",
    "b5d7",
    "e8d7"
   ],
   "finalFen": "r4bnr/pp1kpppp/8/2P5/4p3/2P1B3/PP1K1PPP/n2N2NR w - - 0 11",
   "kind": "material",
   "finalSan": "Kxd7",
   "gain": 5,
   "checkedReplies": 22,
   "checkedAlternatives": 1,
   "explanation": "Kxd7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kd8",
   "alternativeLine": [
    "Kd8",
    "c6",
    "Nf6",
    "cxb7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -309
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r3kbnr/pp1bpppp/8/1BP5/1n2p3/2P1B3/PP3PPP/R2NK1NR b KQkq - 0 8",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 32,
  "ratingEstimate": null,
  "pv": [
   "b4c2",
   "e1d2",
   "c2a1",
   "b5d7",
   "e8d7"
  ],
  "evalBefore": 363,
  "publishedAt": 1796179349878
 },
 {
  "fen": "6k1/1bp2p2/3b4/p4Q1p/PpR3pq/4P3/1P2N2r/R2B1K2 b - - 2 31",
  "solutionMoves": [
   "b7g2",
   "h4e1",
   "e1f1"
  ],
  "replyMoves": [
   "f1g1",
   "f5f1"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6k1/1bp2p2/3b4/p4Q1p/PpR3pq/4P3/1P2N2r/R2B1K2 b - - 2 31",
   "line": [
    "b7g2",
    "f1g1",
    "h4e1",
    "f5f1",
    "e1f1"
   ],
   "finalFen": "6k1/2p2p2/3b4/p6p/PpR3p1/4P3/1P2N1br/R2B1qK1 w - - 0 34",
   "kind": "mate",
   "finalSan": "Qxf1#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 35,
   "explanation": "Qxf1# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 2737
  },
  "id": "hgr_6k11bp2p23b4p4Q1pPpR3pq4P31P2N2rR2B1K2b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "b7g2",
   "f1g1",
   "h4e1",
   "f5f1",
   "e1f1"
  ],
  "sanLine": [
   "Bg2+",
   "Kg1",
   "Qe1+",
   "Qf1",
   "Qxf1#"
  ],
  "bestMove": "b7g2",
  "bestMoveSan": "Bg2+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6k1/1bp2p2/3b4/p4Q1p/PpR3pq/4P3/1P2N2r/R2B1K2 b - - 2 31",
  "sourceMoveNumber": 31,
  "adaptationNote": null,
  "pv": [
   "b7g2",
   "f1g1",
   "h4e1",
   "f5f1",
   "e1f1"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796092615873
 },
 {
  "fen": "6k1/2p2p2/3b4/p7/PpR3p1/4PQq1/1PN4r/R2K4 b - - 0 35",
  "solutionMoves": [
   "g3f3",
   "f3h1",
   "h1e1"
  ],
  "replyMoves": [
   "d1c1",
   "c2e1"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6k1/2p2p2/3b4/p7/PpR3p1/4PQq1/1PN4r/R2K4 b - - 0 35",
   "line": [
    "g3f3",
    "d1c1",
    "f3h1",
    "c2e1",
    "h1e1"
   ],
   "finalFen": "6k1/2p2p2/3b4/p7/PpR3p1/4P3/1P5r/R1K1q3 w - - 0 38",
   "kind": "mate",
   "finalSan": "Qxe1#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 35,
   "explanation": "Qxe1# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 2550
  },
  "id": "hgr_6k12p2p23b4p7PpR3p14PQq11PN4rR2K4b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "g3f3",
   "d1c1",
   "f3h1",
   "c2e1",
   "h1e1"
  ],
  "sanLine": [
   "Qxf3+",
   "Kc1",
   "Qh1+",
   "Ne1",
   "Qxe1#"
  ],
  "bestMove": "g3f3",
  "bestMoveSan": "Qxf3+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6k1/2p2p2/3b4/p7/PpR3p1/4PQq1/1PN4r/R2K4 b - - 0 35",
  "sourceMoveNumber": 35,
  "adaptationNote": null,
  "pv": [
   "g3f3",
   "d1c1",
   "f3h1",
   "c2e1",
   "h1e1"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796092524844
 },
 {
  "fen": "6r1/7p/b1B1P2k/2KN2R1/P1P3n1/8/3B4/8 w - - 1 40",
  "solutionMoves": [
   "g5g8",
   "d2g5",
   "c6e8"
  ],
  "replyMoves": [
   "h6h5",
   "h7h6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6r1/7p/b1B1P2k/2KN2R1/P1P3n1/8/3B4/8 w - - 1 40",
   "line": [
    "g5g8",
    "h6h5",
    "d2g5",
    "h7h6",
    "c6e8"
   ],
   "finalFen": "4B1R1/8/b3P2p/2KN2Bk/P1P3n1/8/8/8 b - - 1 42",
   "kind": "mate",
   "finalSan": "Be8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 32,
   "explanation": "Be8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 11767
  },
  "id": "hgr_6r17pb1B1P2k2KN2R1P1P3n183B48w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g5g8",
   "h6h5",
   "d2g5",
   "h7h6",
   "c6e8"
  ],
  "sanLine": [
   "Rxg8+",
   "Kh5",
   "Bg5",
   "h6",
   "Be8#"
  ],
  "bestMove": "g5g8",
  "bestMoveSan": "Rxg8+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6r1/7p/b1B1P2k/2KN2R1/P1P3n1/8/3B4/8 w - - 1 40",
  "sourceMoveNumber": 40,
  "adaptationNote": null,
  "pv": [
   "g5g8",
   "h6h5",
   "d2g5",
   "h7h6",
   "c6e8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1796092522272
 },
 {
  "id": "hgr_r7P1P1k381B3pp13p45P27K8w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r7/P1P1k3/8/1B3pp1/3p4/5P2/7K/8 w - - 0 54",
  "sideToMove": "w",
  "line": [
   "b5a6",
   "d4d3",
   "c7c8q",
   "a8c8",
   "a6c8"
  ],
  "sanLine": [
   "Ba6",
   "d3",
   "c8=Q",
   "Rxc8",
   "Bxc8"
  ],
  "finalType": "major_win",
  "difficulty": 32,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b5a6",
  "bestMoveSan": "Ba6",
  "solutionMoves": [
   "b5a6",
   "c7c8q",
   "a6c8"
  ],
  "replyMoves": [
   "d4d3",
   "a8c8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r7/P1P1k3/8/1B3pp1/3p4/5P2/7K/8 w - - 0 54",
   "line": [
    "b5a6",
    "d4d3",
    "c7c8q",
    "a8c8",
    "a6c8"
   ],
   "finalFen": "2B5/P3k3/8/5pp1/8/3p1P2/7K/8 b - - 0 56",
   "kind": "material",
   "finalSan": "Bxc8",
   "gain": 4,
   "checkedReplies": 9,
   "checkedAlternatives": 14,
   "explanation": "Bxc8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "f4",
   "alternativeLine": [
    "f4",
    "Ra8",
    "Bxd3",
    "Kf6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -534
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r7/P1P1k3/8/1B3pp1/3p4/5P2/7K/8 w - - 0 54",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 32,
  "ratingEstimate": null,
  "pv": [
   "b5a6",
   "d4d3",
   "c7c8q",
   "a8c8",
   "a6c8"
  ],
  "evalBefore": 348,
  "publishedAt": 1796066610504
 },
 {
  "id": "hgr_2rqr1k1ppN2ppp1P1n48P73Q4B4PPP5RK1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2rqr1k1/ppN2ppp/1P1n4/8/P7/3Q4/B4PPP/5RK1 w - - 3 23",
  "sideToMove": "w",
  "line": [
   "c7e8",
   "d6e8",
   "d3b3",
   "d8e7",
   "b6a7"
  ],
  "sanLine": [
   "Nxe8",
   "Nxe8",
   "Qb3",
   "Qe7",
   "bxa7"
  ],
  "finalType": "major_win",
  "difficulty": 38,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c7e8",
  "bestMoveSan": "Nxe8",
  "solutionMoves": [
   "c7e8",
   "d3b3",
   "b6a7"
  ],
  "replyMoves": [
   "d6e8",
   "d8e7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2rqr1k1/ppN2ppp/1P1n4/8/P7/3Q4/B4PPP/5RK1 w - - 3 23",
   "line": [
    "c7e8",
    "d6e8",
    "d3b3",
    "d8e7",
    "b6a7"
   ],
   "finalFen": "2r1n1k1/Pp2qppp/8/8/P7/1Q6/B4PPP/5RK1 b - - 0 25",
   "kind": "material",
   "finalSan": "bxa7",
   "gain": 3,
   "checkedReplies": 38,
   "checkedAlternatives": 31,
   "explanation": "bxa7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qe3",
   "alternativeLine": [
    "Qe3",
    "Kf8",
    "Qh3",
    "Ra8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 196
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2rqr1k1/ppN2ppp/1P1n4/8/P7/3Q4/B4PPP/5RK1 w - - 3 23",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 38,
  "ratingEstimate": null,
  "pv": [
   "c7e8",
   "d6e8",
   "d3b3",
   "d8e7",
   "b6a7"
  ],
  "evalBefore": 406,
  "publishedAt": 1796066552333
 },
 {
  "id": "hgr_1rb4kpp4rp2p1Bnpn4PpN11P3p22N4PP1P3P13R2",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1rb4k/pp4rp/2p1Bnpn/4PpN1/1P3p2/2N4P/P1P3P1/3R2K1 w - - 0 26",
  "sideToMove": "w",
  "line": [
   "e5f6",
   "c8e6",
   "f6g7",
   "h8g7",
   "g5e6"
  ],
  "sanLine": [
   "exf6",
   "Bxe6",
   "fxg7+",
   "Kxg7",
   "Nxe6+"
  ],
  "finalType": "major_win",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e5f6",
  "bestMoveSan": "exf6",
  "solutionMoves": [
   "e5f6",
   "f6g7",
   "g5e6"
  ],
  "replyMoves": [
   "c8e6",
   "h8g7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1rb4k/pp4rp/2p1Bnpn/4PpN1/1P3p2/2N4P/P1P3P1/3R2K1 w - - 0 26",
   "line": [
    "e5f6",
    "c8e6",
    "f6g7",
    "h8g7",
    "g5e6"
   ],
   "finalFen": "1r6/pp4kp/2p1N1pn/5p2/1P3p2/2N4P/P1P3P1/3R2K1 b - - 0 28",
   "kind": "material",
   "finalSan": "Nxe6+",
   "gain": 7,
   "checkedReplies": 4,
   "checkedAlternatives": 32,
   "explanation": "Nxe6+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 7 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rd8",
   "alternativeLine": [
    "Rd8",
    "Bc8",
    "Ne2",
    "Nf7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 41
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 7 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1rb4k/pp4rp/2p1Bnpn/4PpN1/1P3p2/2N4P/P1P3P1/3R2K1 w - - 0 26",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "e5f6",
   "c8e6",
   "f6g7",
   "h8g7",
   "g5e6"
  ],
  "evalBefore": 474,
  "publishedAt": 1796066315273
 },
 {
  "id": "hgr_4r1k11p3p1pp2p2p17nPq2P32Q4P1PP1R1P11R5K",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4r1k1/1p3p1p/p2p2p1/7n/Pq2P3/2Q4P/1PP1R1P1/1R5K b - - 0 31",
  "sideToMove": "b",
  "line": [
   "b4c3",
   "b2c3",
   "h5g3",
   "h1h2",
   "g3e2"
  ],
  "sanLine": [
   "Qxc3",
   "bxc3",
   "Ng3+",
   "Kh2",
   "Nxe2"
  ],
  "finalType": "fork",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b4c3",
  "bestMoveSan": "Qxc3",
  "solutionMoves": [
   "b4c3",
   "h5g3",
   "g3e2"
  ],
  "replyMoves": [
   "b2c3",
   "h1h2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4r1k1/1p3p1p/p2p2p1/7n/Pq2P3/2Q4P/1PP1R1P1/1R5K b - - 0 31",
   "line": [
    "b4c3",
    "b2c3",
    "h5g3",
    "h1h2",
    "g3e2"
   ],
   "finalFen": "4r1k1/1p3p1p/p2p2p1/8/P3P3/2P4P/2P1n1PK/1R6 w - - 0 34",
   "kind": "material",
   "finalSan": "Nxe2",
   "gain": 4,
   "checkedReplies": 20,
   "checkedAlternatives": 26,
   "explanation": "Nxe2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nxe4",
   "alternativeLine": [
    "Nxe4",
    "Rxb7",
    "g5",
    "Ra7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -384
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Ng3+): El cavall a g3 ataca alhora el rei i la torre. La jugada final (Nxe2) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4r1k1/1p3p1p/p2p2p1/7n/Pq2P3/2Q4P/1PP1R1P1/1R5K b - - 0 31",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "b4c3",
   "b2c3",
   "h5g3",
   "h1h2",
   "g3e2"
  ],
  "evalBefore": 430,
  "publishedAt": 1795998350536
 },
 {
  "id": "hgr_4Q36kp1p1p2p12pP1p22P2P26KPPP1B2P11q4b1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4Q3/6kp/1p1p2p1/2pP1p2/2P2P2/6KP/PP1B2P1/1q4b1 b - - 5 35",
  "sideToMove": "b",
  "line": [
   "b1d3",
   "d2e3",
   "d3e3",
   "e8e3",
   "g1e3"
  ],
  "sanLine": [
   "Qd3+",
   "Be3",
   "Qxe3+",
   "Qxe3",
   "Bxe3"
  ],
  "finalType": "major_win",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b1d3",
  "bestMoveSan": "Qd3+",
  "solutionMoves": [
   "b1d3",
   "d3e3",
   "g1e3"
  ],
  "replyMoves": [
   "d2e3",
   "e8e3"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4Q3/6kp/1p1p2p1/2pP1p2/2P2P2/6KP/PP1B2P1/1q4b1 b - - 5 35",
   "line": [
    "b1d3",
    "d2e3",
    "d3e3",
    "e8e3",
    "g1e3"
   ],
   "finalFen": "8/6kp/1p1p2p1/2pP1p2/2P2P2/4b1KP/PP4P1/8 w - - 0 38",
   "kind": "material",
   "finalSan": "Bxe3",
   "gain": 3,
   "checkedReplies": 8,
   "checkedAlternatives": 12,
   "explanation": "Bxe3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "b5",
   "alternativeLine": [
    "b5",
    "Qxg1",
    "bxc4",
    "Qe3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1092
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "d3e3",
     "replyUci": "e8e3",
     "square": "e3",
     "loss": 6,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 498
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4Q3/6kp/1p1p2p1/2pP1p2/2P2P2/6KP/PP1B2P1/1q4b1 b - - 5 35",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "b1d3",
   "d2e3",
   "d3e3",
   "e8e3",
   "g1e3"
  ],
  "evalBefore": 404,
  "publishedAt": 1795998304405
 },
 {
  "id": "hgr_84Q2p1p1p2pk2pP1p22P2P26KPPP1B2P11q4b1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/4Q2p/1p1p2pk/2pP1p2/2P2P2/6KP/PP1B2P1/1q4b1 b - - 7 36",
  "sideToMove": "b",
  "line": [
   "b1d3",
   "d2e3",
   "d3e3",
   "e7e3",
   "g1e3"
  ],
  "sanLine": [
   "Qd3+",
   "Be3",
   "Qxe3+",
   "Qxe3",
   "Bxe3"
  ],
  "finalType": "major_win",
  "difficulty": 51,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b1d3",
  "bestMoveSan": "Qd3+",
  "solutionMoves": [
   "b1d3",
   "d3e3",
   "g1e3"
  ],
  "replyMoves": [
   "d2e3",
   "e7e3"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/4Q2p/1p1p2pk/2pP1p2/2P2P2/6KP/PP1B2P1/1q4b1 b - - 7 36",
   "line": [
    "b1d3",
    "d2e3",
    "d3e3",
    "e7e3",
    "g1e3"
   ],
   "finalFen": "8/7p/1p1p2pk/2pP1p2/2P2P2/4b1KP/PP4P1/8 w - - 0 39",
   "kind": "material",
   "finalSan": "Bxe3",
   "gain": 3,
   "checkedReplies": 8,
   "checkedAlternatives": 6,
   "explanation": "Bxe3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "g5",
   "alternativeLine": [
    "g5",
    "Qxg1",
    "Kg6",
    "Qe3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1190
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "d3e3",
     "replyUci": "e7e3",
     "square": "e3",
     "loss": 6,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 452
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/4Q2p/1p1p2pk/2pP1p2/2P2P2/6KP/PP1B2P1/1q4b1 b - - 7 36",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 51,
  "ratingEstimate": null,
  "pv": [
   "b1d3",
   "d2e3",
   "d3e3",
   "e7e3",
   "g1e3"
  ],
  "evalBefore": 373,
  "publishedAt": 1795998296258
 },
 {
  "fen": "4r1k1/2B2ppp/5n2/p1Q5/Pp1P4/4q3/1P4PK/2R5 b - - 2 29",
  "solutionMoves": [
   "f6g4",
   "e3e1",
   "e8e1"
  ],
  "replyMoves": [
   "h2h1",
   "c1e1"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "4r1k1/2B2ppp/5n2/p1Q5/Pp1P4/4q3/1P4PK/2R5 b - - 2 29",
   "line": [
    "f6g4",
    "h2h1",
    "e3e1",
    "c1e1",
    "e8e1"
   ],
   "finalFen": "6k1/2B2ppp/8/p1Q5/Pp1P2n1/8/1P4P1/4r2K w - - 0 32",
   "kind": "mate",
   "finalSan": "Rxe1#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 40,
   "explanation": "Rxe1# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 4328
  },
  "id": "hgr_4r1k12B2ppp5n2p1Q5Pp1P44q31P4PK2R5b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "f6g4",
   "h2h1",
   "e3e1",
   "c1e1",
   "e8e1"
  ],
  "sanLine": [
   "Ng4+",
   "Kh1",
   "Qe1+",
   "Rxe1",
   "Rxe1#"
  ],
  "bestMove": "f6g4",
  "bestMoveSan": "Ng4+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "4r1k1/2B2ppp/5n2/p1Q5/Pp1P4/4q3/1P4PK/2R5 b - - 2 29",
  "sourceMoveNumber": 29,
  "adaptationNote": null,
  "pv": [
   "f6g4",
   "h2h1",
   "e3e1",
   "c1e1",
   "e8e1"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795985108072
 },
 {
  "fen": "6k1/2B3pp/4p3/p7/Pp1P4/4n3/1P2q1P1/6RK b - - 7 38",
  "solutionMoves": [
   "e2h5",
   "e3g4",
   "h5h2"
  ],
  "replyMoves": [
   "c7h2",
   "d4d5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6k1/2B3pp/4p3/p7/Pp1P4/4n3/1P2q1P1/6RK b - - 7 38",
   "line": [
    "e2h5",
    "c7h2",
    "e3g4",
    "d4d5",
    "h5h2"
   ],
   "finalFen": "6k1/6pp/4p3/p2P4/Pp4n1/8/1P4Pq/6RK w - - 0 41",
   "kind": "mate",
   "finalSan": "Qxh2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 31,
   "explanation": "Qxh2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 21429
  },
  "id": "hgr_6k12B3pp4p3p7Pp1P44n31P2q1P16RKb",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "e2h5",
   "c7h2",
   "e3g4",
   "d4d5",
   "h5h2"
  ],
  "sanLine": [
   "Qh5+",
   "Bh2",
   "Ng4",
   "d5",
   "Qxh2#"
  ],
  "bestMove": "e2h5",
  "bestMoveSan": "Qh5+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6k1/2B3pp/4p3/p7/Pp1P4/4n3/1P2q1P1/6RK b - - 7 38",
  "sourceMoveNumber": 38,
  "adaptationNote": null,
  "pv": [
   "e2h5",
   "c7h2",
   "e3g4",
   "d4d5",
   "h5h2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795985049274
 },
 {
  "fen": "8/6P1/7R/k7/4B3/P2p4/1P2K2P/8 w - - 0 48",
  "solutionMoves": [
   "e4d3",
   "g7g8q",
   "g8a8"
  ],
  "replyMoves": [
   "a5a4",
   "a4a5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/6P1/7R/k7/4B3/P2p4/1P2K2P/8 w - - 0 48",
   "line": [
    "e4d3",
    "a5a4",
    "g7g8q",
    "a4a5",
    "g8a8"
   ],
   "finalFen": "Q7/8/7R/k7/8/P2B4/1P2K2P/8 b - - 2 50",
   "kind": "mate",
   "finalSan": "Qa8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 8,
   "explanation": "Qa8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 9640
  },
  "id": "hgr_86P17Rk74B3P2p41P2K2P8w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "e4d3",
   "a5a4",
   "g7g8q",
   "a4a5",
   "g8a8"
  ],
  "sanLine": [
   "Bxd3",
   "Ka4",
   "g8=Q",
   "Ka5",
   "Qa8#"
  ],
  "bestMove": "e4d3",
  "bestMoveSan": "Bxd3",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/6P1/7R/k7/4B3/P2p4/1P2K2P/8 w - - 0 48",
  "sourceMoveNumber": 48,
  "adaptationNote": null,
  "pv": [
   "e4d3",
   "a5a4",
   "g7g8q",
   "a4a5",
   "g8a8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795985047409
 },
 {
  "id": "hgr_87p1P2R35r1P2K2k24p388w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/7p/1P2R3/5r1P/2K2k2/4p3/8/8 w - - 6 58",
  "sideToMove": "w",
  "line": [
   "b6b7",
   "f5f8",
   "e6f6",
   "f8f6",
   "b7b8q"
  ],
  "sanLine": [
   "b7",
   "Rf8",
   "Rf6+",
   "Rxf6",
   "b8=Q+"
  ],
  "finalType": "promotion",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b6b7",
  "bestMoveSan": "b7",
  "solutionMoves": [
   "b6b7",
   "e6f6",
   "b7b8q"
  ],
  "replyMoves": [
   "f5f8",
   "f8f6"
  ],
  "theme": "promotion",
  "tacticKind": "promoció",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/7p/1P2R3/5r1P/2K2k2/4p3/8/8 w - - 6 58",
   "line": [
    "b6b7",
    "f5f8",
    "e6f6",
    "f8f6",
    "b7b8q"
   ],
   "finalFen": "1Q6/7p/5r2/7P/2K2k2/4p3/8/8 b - - 0 60",
   "kind": "promotion",
   "finalSan": "b8=Q+",
   "gain": 3,
   "checkedReplies": 6,
   "checkedAlternatives": 12,
   "explanation": "b8=Q+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "b8=R",
   "alternativeLine": [
    "b8=R",
    "e2",
    "Re8",
    "Kf3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -609
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "e6f6",
     "replyUci": "f8f6",
     "square": "f6",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "promotion",
     "continuationType": "cp",
     "continuationEval": 450
    }
   ]
  },
  "finalMotif": "promotion",
  "finalMotifs": [
   "promotion",
   "check"
  ],
  "finalMotifLabel": "promoció",
  "finalMotifReason": "La jugada final corona un peó a b8.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/7p/1P2R3/5r1P/2K2k2/4p3/8/8 w - - 6 58",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "b6b7",
   "f5f8",
   "e6f6",
   "f8f6",
   "b7b8q"
  ],
  "evalBefore": 405,
  "publishedAt": 1795967181155
 },
 {
  "id": "hgr_2kr41p2n32n4pp4pp18P1P2P1B1P5PR1BR3Kb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2kr4/1p2n3/2n4p/p4pp1/8/P1P2P1B/1P5P/R1BR3K b - - 0 24",
  "sideToMove": "b",
  "line": [
   "d8d1",
   "h1g2",
   "c6e5",
   "c1g5",
   "d1a1"
  ],
  "sanLine": [
   "Rxd1+",
   "Kg2",
   "Ne5",
   "Bxg5",
   "Rxa1"
  ],
  "finalType": "pin",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d8d1",
  "bestMoveSan": "Rxd1+",
  "solutionMoves": [
   "d8d1",
   "c6e5",
   "d1a1"
  ],
  "replyMoves": [
   "h1g2",
   "c1g5"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2kr4/1p2n3/2n4p/p4pp1/8/P1P2P1B/1P5P/R1BR3K b - - 0 24",
   "line": [
    "d8d1",
    "h1g2",
    "c6e5",
    "c1g5",
    "d1a1"
   ],
   "finalFen": "2k5/1p2n3/7p/p3npB1/8/P1P2P1B/1P4KP/r7 w - - 0 27",
   "kind": "material",
   "finalSan": "Rxa1",
   "gain": 6,
   "checkedReplies": 17,
   "checkedAlternatives": 34,
   "explanation": "Rxa1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rd5",
   "alternativeLine": [
    "Rd5",
    "Bxe7",
    "Ng6",
    "Re1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -347
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "Primera jugada (Rxd1+): La torre a d1 clava l'alfil contra la torre. La jugada final (Rxa1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2kr4/1p2n3/2n4p/p4pp1/8/P1P2P1B/1P5P/R1BR3K b - - 0 24",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "d8d1",
   "h1g2",
   "c6e5",
   "c1g5",
   "d1a1"
  ],
  "evalBefore": 383,
  "publishedAt": 1795966898034
 },
 {
  "id": "hgr_r1b2rk1pp3p1p6pQ2nP44B32q2N2P4PPPR3R1K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1b2rk1/pp3p1p/6pQ/2nP4/4B3/2q2N2/P4PPP/R3R1K1 w - - 7 23",
  "sideToMove": "w",
  "line": [
   "a1c1",
   "c3g7",
   "h6g7",
   "g8g7",
   "c1c5"
  ],
  "sanLine": [
   "Rac1",
   "Qg7",
   "Qxg7+",
   "Kxg7",
   "Rxc5"
  ],
  "finalType": "skewer",
  "difficulty": 56,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a1c1",
  "bestMoveSan": "Rac1",
  "solutionMoves": [
   "a1c1",
   "h6g7",
   "c1c5"
  ],
  "replyMoves": [
   "c3g7",
   "g8g7"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1b2rk1/pp3p1p/6pQ/2nP4/4B3/2q2N2/P4PPP/R3R1K1 w - - 7 23",
   "line": [
    "a1c1",
    "c3g7",
    "h6g7",
    "g8g7",
    "c1c5"
   ],
   "finalFen": "r1b2r2/pp3pkp/6p1/2RP4/4B3/5N2/P4PPP/4R1K1 b - - 0 25",
   "kind": "material",
   "finalSan": "Rxc5",
   "gain": 3,
   "checkedReplies": 23,
   "checkedAlternatives": 29,
   "explanation": "Rxc5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bxg6",
   "alternativeLine": [
    "Bxg6",
    "hxg6",
    "Rxc5",
    "Bf5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 161
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 1,
     "offered": "r",
     "offerUci": "a1c1",
     "replyUci": "c3g7",
     "captureUci": "c3c1",
     "acceptedFen": "r1b2rk1/pp3p1p/6pQ/2nP4/4B3/5N2/P4PPP/2q1R1K1 w - - 0 24",
     "square": "c1",
     "loss": 5,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 604
    }
   ]
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Primera jugada (Rac1): La torre a c1 fa una enfilada: la dama s'ha d'apartar i deixa al descobert el cavall. La jugada final (Rxc5) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1b2rk1/pp3p1p/6pQ/2nP4/4B3/2q2N2/P4PPP/R3R1K1 w - - 7 23",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 56,
  "ratingEstimate": null,
  "pv": [
   "a1c1",
   "c3g7",
   "h6g7",
   "g8g7",
   "c1c5"
  ],
  "evalBefore": 523,
  "publishedAt": 1795966894613
 },
 {
  "id": "hgr_7k3P2p17q3Q42P2r26K14R38b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7k/3P2p1/7q/3Q4/2P2r2/6K1/4R3/8 b - - 6 54",
  "sideToMove": "b",
  "line": [
   "h6h4",
   "g3g2",
   "h4g4",
   "g2h2",
   "g4e2"
  ],
  "sanLine": [
   "Qh4+",
   "Kg2",
   "Qg4+",
   "Kh2",
   "Qxe2+"
  ],
  "finalType": "fork",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h6h4",
  "bestMoveSan": "Qh4+",
  "solutionMoves": [
   "h6h4",
   "h4g4",
   "g4e2"
  ],
  "replyMoves": [
   "g3g2",
   "g2h2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7k/3P2p1/7q/3Q4/2P2r2/6K1/4R3/8 b - - 6 54",
   "line": [
    "h6h4",
    "g3g2",
    "h4g4",
    "g2h2",
    "g4e2"
   ],
   "finalFen": "7k/3P2p1/8/3Q4/2P2r2/8/4q2K/8 w - - 0 57",
   "kind": "material",
   "finalSan": "Qxe2+",
   "gain": 5,
   "checkedReplies": 5,
   "checkedAlternatives": 25,
   "explanation": "Qxe2+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qh4+",
   "alternativeLine": [
    "Qh4+",
    "Kg1",
    "Rg4+",
    "Kf1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qg4+): La dama a g4 ataca alhora la torre i el rei. La jugada final (Qxe2+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7k/3P2p1/7q/3Q4/2P2r2/6K1/4R3/8 b - - 6 54",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "h6h4",
   "g3g2",
   "h4g4",
   "g2h2",
   "g4e2"
  ],
  "evalBefore": 9900,
  "publishedAt": 1795909965671
 },
 {
  "id": "hgr_r1bq1rk11p1pbppp4p31Pn51p6P1N1PN21B3PPPR",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1bq1rk1/1p1pbppp/4p3/1Pn5/1p6/P1N1PN2/1B3PPP/R2QK2R w KQ - 0 13",
  "sideToMove": "w",
  "line": [
   "a3b4",
   "a8a1",
   "b2a1",
   "c5a6",
   "b5a6"
  ],
  "sanLine": [
   "axb4",
   "Rxa1",
   "Bxa1",
   "Na6",
   "bxa6"
  ],
  "finalType": "major_win",
  "difficulty": 37,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a3b4",
  "bestMoveSan": "axb4",
  "solutionMoves": [
   "a3b4",
   "b2a1",
   "b5a6"
  ],
  "replyMoves": [
   "a8a1",
   "c5a6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1bq1rk1/1p1pbppp/4p3/1Pn5/1p6/P1N1PN2/1B3PPP/R2QK2R w KQ - 0 13",
   "line": [
    "a3b4",
    "a8a1",
    "b2a1",
    "c5a6",
    "b5a6"
   ],
   "finalFen": "2bq1rk1/1p1pbppp/P3p3/8/1P6/2N1PN2/5PPP/B2QK2R b K - 0 15",
   "kind": "material",
   "finalSan": "bxa6",
   "gain": 3,
   "checkedReplies": 24,
   "checkedAlternatives": 37,
   "explanation": "bxa6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "O-O",
   "alternativeLine": [
    "O-O",
    "Nxb4",
    "Bb2",
    "f6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -56
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1bq1rk1/1p1pbppp/4p3/1Pn5/1p6/P1N1PN2/1B3PPP/R2QK2R w KQ - 0 13",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 37,
  "ratingEstimate": null,
  "pv": [
   "a3b4",
   "a8a1",
   "b2a1",
   "c5a6",
   "b5a6"
  ],
  "evalBefore": 378,
  "publishedAt": 1795909677390
 },
 {
  "id": "hgr_r3r1k1B2p1pp15n1p3b2q11Q65B2PP3PPP2R1R2K",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r3r1k1/B2p1pp1/5n1p/3b2q1/1Q6/5B2/PP3PPP/2R1R2K b - - 2 22",
  "sideToMove": "b",
  "line": [
   "d5f3",
   "g2f3",
   "a8a7",
   "e1e8",
   "f6e8"
  ],
  "sanLine": [
   "Bxf3",
   "gxf3",
   "Rxa7",
   "Rxe8+",
   "Nxe8"
  ],
  "finalType": "major_win",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d5f3",
  "bestMoveSan": "Bxf3",
  "solutionMoves": [
   "d5f3",
   "a8a7",
   "f6e8"
  ],
  "replyMoves": [
   "g2f3",
   "e1e8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r3r1k1/B2p1pp1/5n1p/3b2q1/1Q6/5B2/PP3PPP/2R1R2K b - - 2 22",
   "line": [
    "d5f3",
    "g2f3",
    "a8a7",
    "e1e8",
    "f6e8"
   ],
   "finalFen": "4n1k1/r2p1pp1/7p/6q1/1Q6/5P2/PP3P1P/2R4K w - - 0 25",
   "kind": "material",
   "finalSan": "Nxe8",
   "gain": 3,
   "checkedReplies": 40,
   "checkedAlternatives": 1,
   "explanation": "Nxe8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kh7",
   "alternativeLine": [
    "Kh7",
    "Rg1",
    "Qg6",
    "Rxg6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -534
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r3r1k1/B2p1pp1/5n1p/3b2q1/1Q6/5B2/PP3PPP/2R1R2K b - - 2 22",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "d5f3",
   "g2f3",
   "a8a7",
   "e1e8",
   "f6e8"
  ],
  "evalBefore": 454,
  "publishedAt": 1795909501233
 },
 {
  "fen": "1r5r/1p1Q4/3p2k1/p5q1/4P3/P7/1PP5/1K4R1 w - - 2 36",
  "solutionMoves": [
   "d7f5",
   "g1g5",
   "f5g6"
  ],
  "replyMoves": [
   "g6g7",
   "g7h6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "1r5r/1p1Q4/3p2k1/p5q1/4P3/P7/1PP5/1K4R1 w - - 2 36",
   "line": [
    "d7f5",
    "g6g7",
    "g1g5",
    "g7h6",
    "f5g6"
   ],
   "finalFen": "1r5r/1p6/3p2Qk/p5R1/4P3/P7/1PP5/1K6 b - - 2 38",
   "kind": "mate",
   "finalSan": "Qg6#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 33,
   "explanation": "Qg6# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 2552
  },
  "id": "hgr_1r5r1p1Q43p2k1p5q14P3P71PP51K4R1w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "d7f5",
   "g6g7",
   "g1g5",
   "g7h6",
   "f5g6"
  ],
  "sanLine": [
   "Qf5+",
   "Kg7",
   "Rxg5+",
   "Kh6",
   "Qg6#"
  ],
  "bestMove": "d7f5",
  "bestMoveSan": "Qf5+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "1r5r/1p1Q4/3p2k1/p5q1/4P3/P7/1PP5/1K4R1 w - - 2 36",
  "sourceMoveNumber": 36,
  "adaptationNote": null,
  "pv": [
   "d7f5",
   "g6g7",
   "g1g5",
   "g7h6",
   "f5g6"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795897503851
 },
 {
  "fen": "1r5r/1p1Q4/3p3k/p3q3/4P3/P7/1PP5/1K4R1 w - - 2 36",
  "solutionMoves": [
   "d7g4",
   "g1h1",
   "h1h5"
  ],
  "replyMoves": [
   "b8g8",
   "e5h5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "1r5r/1p1Q4/3p3k/p3q3/4P3/P7/1PP5/1K4R1 w - - 2 36",
   "line": [
    "d7g4",
    "b8g8",
    "g1h1",
    "e5h5",
    "h1h5"
   ],
   "finalFen": "6rr/1p6/3p3k/p6R/4P1Q1/P7/1PP5/1K6 b - - 0 38",
   "kind": "mate",
   "finalSan": "Rxh5#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 36,
   "explanation": "Rxh5# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 8309
  },
  "id": "hgr_1r5r1p1Q43p3kp3q34P3P71PP51K4R1w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "d7g4",
   "b8g8",
   "g1h1",
   "e5h5",
   "h1h5"
  ],
  "sanLine": [
   "Qg4",
   "Rbg8",
   "Rh1+",
   "Qh5",
   "Rxh5#"
  ],
  "bestMove": "d7g4",
  "bestMoveSan": "Qg4",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "1r5r/1p1Q4/3p3k/p3q3/4P3/P7/1PP5/1K4R1 w - - 2 36",
  "sourceMoveNumber": 36,
  "adaptationNote": null,
  "pv": [
   "d7g4",
   "b8g8",
   "g1h1",
   "e5h5",
   "h1h5"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795897503144
 },
 {
  "fen": "1r4kr/1p1Q4/3p2p1/p3q3/4P3/P7/1PP5/1K4RR w - - 4 34",
  "solutionMoves": [
   "g1g6",
   "h1f1",
   "f1f6"
  ],
  "replyMoves": [
   "g8f8",
   "e5f6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "1r4kr/1p1Q4/3p2p1/p3q3/4P3/P7/1PP5/1K4RR w - - 4 34",
   "line": [
    "g1g6",
    "g8f8",
    "h1f1",
    "e5f6",
    "f1f6"
   ],
   "finalFen": "1r3k1r/1p1Q4/3p1RR1/p7/4P3/P7/1PP5/1K6 b - - 0 36",
   "kind": "mate",
   "finalSan": "Rfxf6#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 40,
   "explanation": "Rfxf6# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 3109
  },
  "id": "hgr_1r4kr1p1Q43p2p1p3q34P3P71PP51K4RRw",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g1g6",
   "g8f8",
   "h1f1",
   "e5f6",
   "f1f6"
  ],
  "sanLine": [
   "Rxg6+",
   "Kf8",
   "Rf1+",
   "Qf6",
   "Rfxf6#"
  ],
  "bestMove": "g1g6",
  "bestMoveSan": "Rxg6+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "1r4kr/1p1Q4/3p2p1/p3q3/4P3/P7/1PP5/1K4RR w - - 4 34",
  "sourceMoveNumber": 34,
  "adaptationNote": null,
  "pv": [
   "g1g6",
   "g8f8",
   "h1f1",
   "e5f6",
   "f1f6"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795897501117
 },
 {
  "id": "hgr_r1b1r1k1p4pb12ppN2p5P1n4PQpP2NB41qP2BP11",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1b1r1k1/p4pb1/2ppN2p/5P1n/4PQpP/2NB4/1qP2BP1/1R4K1 w - - 4 25",
  "sideToMove": "w",
  "line": [
   "f4g4",
   "b2c3",
   "f2d4",
   "c3d4",
   "e6d4"
  ],
  "sanLine": [
   "Qxg4",
   "Qxc3",
   "Bd4",
   "Qxd4+",
   "Nxd4"
  ],
  "finalType": "major_win",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f4g4",
  "bestMoveSan": "Qxg4",
  "solutionMoves": [
   "f4g4",
   "f2d4",
   "e6d4"
  ],
  "replyMoves": [
   "b2c3",
   "c3d4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1b1r1k1/p4pb1/2ppN2p/5P1n/4PQpP/2NB4/1qP2BP1/1R4K1 w - - 4 25",
   "line": [
    "f4g4",
    "b2c3",
    "f2d4",
    "c3d4",
    "e6d4"
   ],
   "finalFen": "r1b1r1k1/p4pb1/2pp3p/5P1n/3NP1QP/3B4/2P3P1/1R4K1 b - - 0 27",
   "kind": "material",
   "finalSan": "Nxd4",
   "gain": 3,
   "checkedReplies": 23,
   "checkedAlternatives": 3,
   "explanation": "Nxd4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kh1",
   "alternativeLine": [
    "Kh1",
    "Bxe6",
    "Qxh5",
    "Ba2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -642
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "b",
     "offerUci": "f2d4",
     "replyUci": "c3d4",
     "square": "d4",
     "loss": 5,
     "kingInCheck": true,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 374
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1b1r1k1/p4pb1/2ppN2p/5P1n/4PQpP/2NB4/1qP2BP1/1R4K1 w - - 4 25",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "f4g4",
   "b2c3",
   "f2d4",
   "c3d4",
   "e6d4"
  ],
  "evalBefore": 351,
  "publishedAt": 1795880211836
 },
 {
  "id": "hgr_5rk11b2ppbpBp4p18Q2Nq3P3B31P3PPP4K2RbK",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5rk1/1b2ppbp/Bp4p1/8/Q2Nq3/P3B3/1P3PPP/4K2R b K - 2 18",
  "sideToMove": "b",
  "line": [
   "b7a6",
   "a4a6",
   "e4b1",
   "e1d2",
   "b1h1"
  ],
  "sanLine": [
   "Bxa6",
   "Qxa6",
   "Qb1+",
   "Kd2",
   "Qxh1"
  ],
  "finalType": "skewer",
  "difficulty": 45,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b7a6",
  "bestMoveSan": "Bxa6",
  "solutionMoves": [
   "b7a6",
   "e4b1",
   "b1h1"
  ],
  "replyMoves": [
   "a4a6",
   "e1d2"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5rk1/1b2ppbp/Bp4p1/8/Q2Nq3/P3B3/1P3PPP/4K2R b K - 2 18",
   "line": [
    "b7a6",
    "a4a6",
    "e4b1",
    "e1d2",
    "b1h1"
   ],
   "finalFen": "5rk1/4ppbp/Qp4p1/8/3N4/P3B3/1P1K1PPP/7q w - - 0 21",
   "kind": "material",
   "finalSan": "Qxh1",
   "gain": 4,
   "checkedReplies": 36,
   "checkedAlternatives": 31,
   "explanation": "Qxh1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qxb2+",
   "alternativeLine": [
    "Qxb2+",
    "Kd3",
    "Rd8",
    "Rc1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 97
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Qb1+): La dama a b1 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Qxh1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5rk1/1b2ppbp/Bp4p1/8/Q2Nq3/P3B3/1P3PPP/4K2R b K - 2 18",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 45,
  "ratingEstimate": null,
  "pv": [
   "b7a6",
   "a4a6",
   "e4b1",
   "e1d2",
   "b1h1"
  ],
  "evalBefore": 452,
  "publishedAt": 1795880204922
 },
 {
  "id": "hgr_r3r3pp1Nkp22nb3p3b2p14P35N1PPP1B1PP1R4RK",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r3r3/pp1Nkp2/2nb3p/3b2p1/4P3/5N1P/PP1B1PP1/R4RK1 b - - 0 21",
  "sideToMove": "b",
  "line": [
   "d5e4",
   "d7e5",
   "c6e5",
   "f3e5",
   "d6e5"
  ],
  "sanLine": [
   "Bxe4",
   "Nde5",
   "Nxe5",
   "Nxe5",
   "Bxe5"
  ],
  "finalType": "pin",
  "difficulty": 38,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d5e4",
  "bestMoveSan": "Bxe4",
  "solutionMoves": [
   "d5e4",
   "c6e5",
   "d6e5"
  ],
  "replyMoves": [
   "d7e5",
   "f3e5"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r3r3/pp1Nkp2/2nb3p/3b2p1/4P3/5N1P/PP1B1PP1/R4RK1 b - - 0 21",
   "line": [
    "d5e4",
    "d7e5",
    "c6e5",
    "f3e5",
    "d6e5"
   ],
   "finalFen": "r3r3/pp2kp2/7p/4b1p1/4b3/7P/PP1B1PP1/R4RK1 w - - 0 24",
   "kind": "material",
   "finalSan": "Bxe5",
   "gain": 3,
   "checkedReplies": 26,
   "checkedAlternatives": 36,
   "explanation": "Bxe5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bxg2",
   "alternativeLine": [
    "Bxg2",
    "Kxg2",
    "Bxe5",
    "Rae1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 151
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "L'alfil a e5 clava el peó contra la torre.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r3r3/pp1Nkp2/2nb3p/3b2p1/4P3/5N1P/PP1B1PP1/R4RK1 b - - 0 21",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 38,
  "ratingEstimate": null,
  "pv": [
   "d5e4",
   "d7e5",
   "c6e5",
   "f3e5",
   "d6e5"
  ],
  "evalBefore": 385,
  "publishedAt": 1795880150427
 },
 {
  "id": "hgr_2r3k11Q3r1pp3q33p1p1R6p1P1bB2P15PP11R3K2",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2r3k1/1Q3r1p/p3q3/3p1p1R/6p1/P1bB2P1/5PP1/1R3K2 w - - 1 29",
  "sideToMove": "w",
  "line": [
   "d3f5",
   "e6f5",
   "h5f5",
   "f7b7",
   "b1b7"
  ],
  "sanLine": [
   "Bxf5",
   "Qxf5",
   "Rxf5",
   "Rxb7",
   "Rxb7"
  ],
  "finalType": "major_win",
  "difficulty": 56,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d3f5",
  "bestMoveSan": "Bxf5",
  "solutionMoves": [
   "d3f5",
   "h5f5",
   "b1b7"
  ],
  "replyMoves": [
   "e6f5",
   "f7b7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2r3k1/1Q3r1p/p3q3/3p1p1R/6p1/P1bB2P1/5PP1/1R3K2 w - - 1 29",
   "line": [
    "d3f5",
    "e6f5",
    "h5f5",
    "f7b7",
    "b1b7"
   ],
   "finalFen": "2r3k1/1R5p/p7/3p1R2/6p1/P1b3P1/5PP1/5K2 b - - 0 31",
   "kind": "material",
   "finalSan": "Rxb7",
   "gain": 3,
   "checkedReplies": 25,
   "checkedAlternatives": 23,
   "explanation": "Rxb7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rg5+",
   "alternativeLine": [
    "Rg5+",
    "Rg7",
    "Rxd5",
    "Re8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -438
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "b",
     "offerUci": "d3f5",
     "replyUci": "e6f5",
     "square": "f5",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 432
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2r3k1/1Q3r1p/p3q3/3p1p1R/6p1/P1bB2P1/5PP1/1R3K2 w - - 1 29",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 56,
  "ratingEstimate": null,
  "pv": [
   "d3f5",
   "e6f5",
   "h5f5",
   "f7b7",
   "b1b7"
  ],
  "evalBefore": 461,
  "publishedAt": 1795829403167
 },
 {
  "id": "hgr_7k87p3p46rbP1rB1K1R85R2b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7k/8/7p/3p4/6rb/P1rB1K1R/8/5R2 b - - 12 44",
  "sideToMove": "b",
  "line": [
   "g4g3",
   "h3g3",
   "c3d3",
   "f3g4",
   "h4g3"
  ],
  "sanLine": [
   "Rg3+",
   "Rxg3",
   "Rxd3+",
   "Kg4",
   "Bxg3"
  ],
  "finalType": "skewer",
  "difficulty": 55,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g4g3",
  "bestMoveSan": "Rg3+",
  "solutionMoves": [
   "g4g3",
   "c3d3",
   "h4g3"
  ],
  "replyMoves": [
   "h3g3",
   "f3g4"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7k/8/7p/3p4/6rb/P1rB1K1R/8/5R2 b - - 12 44",
   "line": [
    "g4g3",
    "h3g3",
    "c3d3",
    "f3g4",
    "h4g3"
   ],
   "finalFen": "7k/8/7p/3p4/6K1/P2r2b1/8/5R2 w - - 0 47",
   "kind": "material",
   "finalSan": "Bxg3",
   "gain": 3,
   "checkedReplies": 18,
   "checkedAlternatives": 18,
   "explanation": "Bxg3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rxg3+",
   "alternativeLine": [
    "Rxg3+",
    "Kxh4",
    "Rxa3",
    "Rf7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 30
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "r",
     "offerUci": "g4g3",
     "replyUci": "h3g3",
     "square": "g3",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 536
    }
   ]
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rxd3+): La torre a d3 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Bxg3) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7k/8/7p/3p4/6rb/P1rB1K1R/8/5R2 b - - 12 44",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 55,
  "ratingEstimate": null,
  "pv": [
   "g4g3",
   "h3g3",
   "c3d3",
   "f3g4",
   "h4g3"
  ],
  "evalBefore": 492,
  "publishedAt": 1795829400043
 },
 {
  "id": "hgr_1r4k16p188P72P4R4K2p8b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1r4k1/6p1/8/8/P7/2P4R/4K2p/8 b - - 0 51",
  "sideToMove": "b",
  "line": [
   "b8b1",
   "h3h2",
   "b1b2",
   "e2d3",
   "b2h2"
  ],
  "sanLine": [
   "Rb1",
   "Rxh2",
   "Rb2+",
   "Kd3",
   "Rxh2"
  ],
  "finalType": "skewer",
  "difficulty": 39,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b8b1",
  "bestMoveSan": "Rb1",
  "solutionMoves": [
   "b8b1",
   "b1b2",
   "b2h2"
  ],
  "replyMoves": [
   "h3h2",
   "e2d3"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1r4k1/6p1/8/8/P7/2P4R/4K2p/8 b - - 0 51",
   "line": [
    "b8b1",
    "h3h2",
    "b1b2",
    "e2d3",
    "b2h2"
   ],
   "finalFen": "6k1/6p1/8/8/P7/2PK4/7r/8 w - - 0 54",
   "kind": "material",
   "finalSan": "Rxh2",
   "gain": 4,
   "checkedReplies": 6,
   "checkedAlternatives": 17,
   "explanation": "Rxh2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rb8",
   "alternativeLine": [
    "Rb8",
    "a5",
    "Kf7",
    "Kc4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -125
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rb2+): La torre a b2 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Rxh2) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1r4k1/6p1/8/8/P7/2P4R/4K2p/8 b - - 0 51",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 39,
  "ratingEstimate": null,
  "pv": [
   "b8b1",
   "h3h2",
   "b1b2",
   "e2d3",
   "b2h2"
  ],
  "evalBefore": 630,
  "publishedAt": 1795829390905
 },
 {
  "fen": "2r1rbk1/4q1p1/2np1Pp1/3Np1Q1/4P3/Pp6/1P2N3/1K3R1R w - - 4 29",
  "solutionMoves": [
   "g5g6",
   "f6f7",
   "g6f7"
  ],
  "replyMoves": [
   "c8d8",
   "e7f7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2r1rbk1/4q1p1/2np1Pp1/3Np1Q1/4P3/Pp6/1P2N3/1K3R1R w - - 4 29",
   "line": [
    "g5g6",
    "c8d8",
    "f6f7",
    "e7f7",
    "g6f7"
   ],
   "finalFen": "3rrbk1/5Qp1/2np4/3Np3/4P3/Pp6/1P2N3/1K3R1R b - - 0 31",
   "kind": "mate",
   "finalSan": "Qxf7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 48,
   "explanation": "Qxf7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 41481
  },
  "id": "hgr_2r1rbk14q1p12np1Pp13Np1Q14P3Pp61P2N31K3R",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g5g6",
   "c8d8",
   "f6f7",
   "e7f7",
   "g6f7"
  ],
  "sanLine": [
   "Qxg6",
   "Rcd8",
   "f7+",
   "Qxf7",
   "Qxf7#"
  ],
  "bestMove": "g5g6",
  "bestMoveSan": "Qxg6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2r1rbk1/4q1p1/2np1Pp1/3Np1Q1/4P3/Pp6/1P2N3/1K3R1R w - - 4 29",
  "sourceMoveNumber": 29,
  "adaptationNote": null,
  "pv": [
   "g5g6",
   "c8d8",
   "f6f7",
   "e7f7",
   "g6f7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795815240457
 },
 {
  "fen": "3r4/2q2p1k/2b5/2b5/Pp4P1/1P2p2P/3n2Q1/R1B1R1K1 b - - 1 42",
  "solutionMoves": [
   "e3e2",
   "c7g3",
   "c6g2"
  ],
  "replyMoves": [
   "g1h1",
   "a4a5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3r4/2q2p1k/2b5/2b5/Pp4P1/1P2p2P/3n2Q1/R1B1R1K1 b - - 1 42",
   "line": [
    "e3e2",
    "g1h1",
    "c7g3",
    "a4a5",
    "c6g2"
   ],
   "finalFen": "3r4/5p1k/8/P1b5/1p4P1/1P4qP/3np1b1/R1B1R2K w - - 0 45",
   "kind": "mate",
   "finalSan": "Bxg2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 54,
   "explanation": "Bxg2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 14217
  },
  "id": "hgr_3r42q2p1k2b52b5Pp4P11P2p2P3n2Q1R1B1R1K1b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "e3e2",
   "g1h1",
   "c7g3",
   "a4a5",
   "c6g2"
  ],
  "sanLine": [
   "e2+",
   "Kh1",
   "Qg3",
   "a5",
   "Bxg2#"
  ],
  "bestMove": "e3e2",
  "bestMoveSan": "e2+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3r4/2q2p1k/2b5/2b5/Pp4P1/1P2p2P/3n2Q1/R1B1R1K1 b - - 1 42",
  "sourceMoveNumber": 42,
  "adaptationNote": null,
  "pv": [
   "e3e2",
   "g1h1",
   "c7g3",
   "a4a5",
   "c6g2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795814951780
 },
 {
  "fen": "r6r/2p2p2/2p1k1p1/R3n1Pp/Pp2P2P/1P2KP2/1P2B3/3R4 w - - 3 27",
  "solutionMoves": [
   "a5e5",
   "e2c4",
   "f3f4"
  ],
  "replyMoves": [
   "e6e5",
   "a8b8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "r6r/2p2p2/2p1k1p1/R3n1Pp/Pp2P2P/1P2KP2/1P2B3/3R4 w - - 3 27",
   "line": [
    "a5e5",
    "e6e5",
    "e2c4",
    "a8b8",
    "f3f4"
   ],
   "finalFen": "1r5r/2p2p2/2p3p1/4k1Pp/PpB1PP1P/1P2K3/1P6/3R4 b - - 0 29",
   "kind": "mate",
   "finalSan": "f4#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 30,
   "explanation": "f4# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 2900
  },
  "id": "hgr_r6r2p2p22p1k1p1R3n1PpPp2P2P1P2KP21P2B33R",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "a5e5",
   "e6e5",
   "e2c4",
   "a8b8",
   "f3f4"
  ],
  "sanLine": [
   "Rxe5+",
   "Kxe5",
   "Bc4",
   "Rab8",
   "f4#"
  ],
  "bestMove": "a5e5",
  "bestMoveSan": "Rxe5+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "r6r/2p2p2/2p1k1p1/R3n1Pp/Pp2P2P/1P2KP2/1P2B3/3R4 w - - 3 27",
  "sourceMoveNumber": 27,
  "adaptationNote": null,
  "pv": [
   "a5e5",
   "e6e5",
   "e2c4",
   "a8b8",
   "f3f4"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795814893387
 },
 {
  "id": "hgr_84R32k585n22P1pK2P75Br1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/4R3/2k5/8/5n2/2P1pK2/P7/5Br1 b - - 10 54",
  "sideToMove": "b",
  "line": [
   "g1f1",
   "f3e3",
   "f1e1",
   "e3f4",
   "e1e7"
  ],
  "sanLine": [
   "Rxf1+",
   "Kxe3",
   "Re1+",
   "Kxf4",
   "Rxe7"
  ],
  "finalType": "skewer",
  "difficulty": 39,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g1f1",
  "bestMoveSan": "Rxf1+",
  "solutionMoves": [
   "g1f1",
   "f1e1",
   "e1e7"
  ],
  "replyMoves": [
   "f3e3",
   "e3f4"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/4R3/2k5/8/5n2/2P1pK2/P7/5Br1 b - - 10 54",
   "line": [
    "g1f1",
    "f3e3",
    "f1e1",
    "e3f4",
    "e1e7"
   ],
   "finalFen": "8/4r3/2k5/8/5K2/2P5/P7/8 w - - 0 57",
   "kind": "material",
   "finalSan": "Rxe7",
   "gain": 4,
   "checkedReplies": 8,
   "checkedAlternatives": 17,
   "explanation": "Rxe7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rf1+",
   "alternativeLine": [
    "Rf1+",
    "Ke5",
    "Re1+",
    "Kf6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -6
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Re1+): La torre a e1 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Rxe7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/4R3/2k5/8/5n2/2P1pK2/P7/5Br1 b - - 10 54",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 39,
  "ratingEstimate": null,
  "pv": [
   "g1f1",
   "f3e3",
   "f1e1",
   "e3f4",
   "e1e7"
  ],
  "evalBefore": 531,
  "publishedAt": 1795798069933
 },
 {
  "id": "hgr_8pp5r2kp3q2p1pQ22P1P1PP3P2K1PP6R7bh3",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/pp5r/2kp3q/2p1pQ2/2P1P1PP/3P2K1/PP6/R7 b - h3 0 36",
  "sideToMove": "b",
  "line": [
   "h6h4",
   "g3f3",
   "h4h2",
   "f5h7",
   "h2h7"
  ],
  "sanLine": [
   "Qxh4+",
   "Kf3",
   "Qh2",
   "Qxh7",
   "Qxh7"
  ],
  "finalType": "major_win",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h6h4",
  "bestMoveSan": "Qxh4+",
  "solutionMoves": [
   "h6h4",
   "h4h2",
   "h2h7"
  ],
  "replyMoves": [
   "g3f3",
   "f5h7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/pp5r/2kp3q/2p1pQ2/2P1P1PP/3P2K1/PP6/R7 b - h3 0 36",
   "line": [
    "h6h4",
    "g3f3",
    "h4h2",
    "f5h7",
    "h2h7"
   ],
   "finalFen": "8/pp5q/2kp4/2p1p3/2P1P1P1/3P1K2/PP6/R7 w - - 0 39",
   "kind": "material",
   "finalSan": "Qxh7",
   "gain": 5,
   "checkedReplies": 18,
   "checkedAlternatives": 20,
   "explanation": "Qxh7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qf4+",
   "alternativeLine": [
    "Qf4+",
    "Ke2",
    "Qxg4+",
    "Kd2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -414
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/pp5r/2kp3q/2p1pQ2/2P1P1PP/3P2K1/PP6/R7 b - h3 0 36",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "h6h4",
   "g3f3",
   "h4h2",
   "f5h7",
   "h2h7"
  ],
  "evalBefore": 490,
  "publishedAt": 1795797997623
 },
 {
  "id": "hgr_3bk3R6p7P3Pp1p13pP31p1P45KR12r5b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3bk3/R6p/7P/3Pp1p1/3pP3/1p1P4/5KR1/2r5 b - - 2 44",
  "sideToMove": "b",
  "line": [
   "b3b2",
   "a7b7",
   "b2b1q",
   "b7b1",
   "c1b1"
  ],
  "sanLine": [
   "b2",
   "Rb7",
   "b1=Q",
   "Rxb1",
   "Rxb1"
  ],
  "finalType": "major_win",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b3b2",
  "bestMoveSan": "b2",
  "solutionMoves": [
   "b3b2",
   "b2b1q",
   "c1b1"
  ],
  "replyMoves": [
   "a7b7",
   "b7b1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3bk3/R6p/7P/3Pp1p1/3pP3/1p1P4/5KR1/2r5 b - - 2 44",
   "line": [
    "b3b2",
    "a7b7",
    "b2b1q",
    "b7b1",
    "c1b1"
   ],
   "finalFen": "3bk3/7p/7P/3Pp1p1/3pP3/3P4/5KR1/1r6 w - - 0 47",
   "kind": "material",
   "finalSan": "Rxb1",
   "gain": 3,
   "checkedReplies": 9,
   "checkedAlternatives": 22,
   "explanation": "Rxb1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rc3",
   "alternativeLine": [
    "Rc3",
    "Rb8",
    "Kd7",
    "Ke2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -474
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3bk3/R6p/7P/3Pp1p1/3pP3/1p1P4/5KR1/2r5 b - - 2 44",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "b3b2",
   "a7b7",
   "b2b1q",
   "b7b1",
   "c1b1"
  ],
  "evalBefore": 430,
  "publishedAt": 1795797910162
 },
 {
  "id": "hgr_82p2p1k2p1P35rpp5P2RQ1K45P1PB3q3b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/2p2p1k/2p1P3/5rpp/5P2/RQ1K4/5P1P/B3q3 b - - 3 35",
  "sideToMove": "b",
  "line": [
   "f5f4",
   "a1d4",
   "e1e4",
   "d3d2",
   "e4d4"
  ],
  "sanLine": [
   "Rxf4",
   "Bd4",
   "Qe4+",
   "Kd2",
   "Qxd4+"
  ],
  "finalType": "fork",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f5f4",
  "bestMoveSan": "Rxf4",
  "solutionMoves": [
   "f5f4",
   "e1e4",
   "e4d4"
  ],
  "replyMoves": [
   "a1d4",
   "d3d2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/2p2p1k/2p1P3/5rpp/5P2/RQ1K4/5P1P/B3q3 b - - 3 35",
   "line": [
    "f5f4",
    "a1d4",
    "e1e4",
    "d3d2",
    "e4d4"
   ],
   "finalFen": "8/2p2p1k/2p1P3/6pp/3q1r2/RQ6/3K1P1P/8 w - - 0 38",
   "kind": "material",
   "finalSan": "Qxd4+",
   "gain": 4,
   "checkedReplies": 5,
   "checkedAlternatives": 29,
   "explanation": "Qxd4+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "fxe6",
   "alternativeLine": [
    "fxe6",
    "Be3",
    "Rf5",
    "Ra4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -274
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qe4+): La dama a e4 ataca alhora el rei i l'alfil. La jugada final (Qxd4+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/2p2p1k/2p1P3/5rpp/5P2/RQ1K4/5P1P/B3q3 b - - 3 35",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "f5f4",
   "a1d4",
   "e1e4",
   "d3d2",
   "e4d4"
  ],
  "evalBefore": 359,
  "publishedAt": 1795743995372
 },
 {
  "id": "hgr_85k1p6p13R4p1P2B2P72rp2P16K1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/5k1p/6p1/3R4/p1P2B2/P7/2rp2P1/6K1 b - - 1 37",
  "sideToMove": "b",
  "line": [
   "c2c1",
   "g1f2",
   "d2d1q",
   "d5d1",
   "c1d1"
  ],
  "sanLine": [
   "Rc1+",
   "Kf2",
   "d1=Q",
   "Rxd1",
   "Rxd1"
  ],
  "finalType": "major_win",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c2c1",
  "bestMoveSan": "Rc1+",
  "solutionMoves": [
   "c2c1",
   "d2d1q",
   "c1d1"
  ],
  "replyMoves": [
   "g1f2",
   "d5d1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/5k1p/6p1/3R4/p1P2B2/P7/2rp2P1/6K1 b - - 1 37",
   "line": [
    "c2c1",
    "g1f2",
    "d2d1q",
    "d5d1",
    "c1d1"
   ],
   "finalFen": "8/5k1p/6p1/8/p1P2B2/P7/5KP1/3r4 w - - 0 40",
   "kind": "material",
   "finalSan": "Rxd1",
   "gain": 4,
   "checkedReplies": 18,
   "checkedAlternatives": 15,
   "explanation": "Rxd1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rxc4",
   "alternativeLine": [
    "Rxc4",
    "Bh6",
    "Rc2+",
    "Kg1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -380
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/5k1p/6p1/3R4/p1P2B2/P7/2rp2P1/6K1 b - - 1 37",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "c2c1",
   "g1f2",
   "d2d1q",
   "d5d1",
   "c1d1"
  ],
  "evalBefore": 508,
  "publishedAt": 1795743983785
 },
 {
  "id": "hgr_bn2r1k15ppp1q3n21p1p41BpP44PN21P2BPPPQ4R",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "bn2r1k1/5ppp/1q3n2/1p1p4/1BpP4/4PN2/1P2BPPP/Q4RK1 w - - 2 18",
  "sideToMove": "w",
  "line": [
   "a1a8",
   "b8a6",
   "b4c5",
   "e8a8",
   "c5b6"
  ],
  "sanLine": [
   "Qxa8",
   "Na6",
   "Bc5",
   "Rxa8",
   "Bxb6"
  ],
  "finalType": "major_win",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a1a8",
  "bestMoveSan": "Qxa8",
  "solutionMoves": [
   "a1a8",
   "b4c5",
   "c5b6"
  ],
  "replyMoves": [
   "b8a6",
   "e8a8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "bn2r1k1/5ppp/1q3n2/1p1p4/1BpP4/4PN2/1P2BPPP/Q4RK1 w - - 2 18",
   "line": [
    "a1a8",
    "b8a6",
    "b4c5",
    "e8a8",
    "c5b6"
   ],
   "finalFen": "r5k1/5ppp/nB3n2/1p1p4/2pP4/4PN2/1P2BPPP/5RK1 b - - 0 20",
   "kind": "material",
   "finalSan": "Bxb6",
   "gain": 3,
   "checkedReplies": 23,
   "checkedAlternatives": 26,
   "explanation": "Bxb6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bxc4",
   "alternativeLine": [
    "Bxc4",
    "Nxc5",
    "dxc5",
    "Qxc5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -516
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "bn2r1k1/5ppp/1q3n2/1p1p4/1BpP4/4PN2/1P2BPPP/Q4RK1 w - - 2 18",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "a1a8",
   "b8a6",
   "b4c5",
   "e8a8",
   "c5b6"
  ],
  "evalBefore": 342,
  "publishedAt": 1795743963433
 },
 {
  "id": "hgr_83P1pR14k36p13K45P24r38w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/3P1pR1/4k3/6p1/3K4/5P2/4r3/8 w - - 3 51",
  "sideToMove": "w",
  "line": [
   "d4d3",
   "e2e1",
   "d3d2",
   "e6d7",
   "d2e1"
  ],
  "sanLine": [
   "Kd3",
   "Re1",
   "Kd2",
   "Kxd7",
   "Kxe1"
  ],
  "finalType": "major_win",
  "difficulty": 31,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d4d3",
  "bestMoveSan": "Kd3",
  "solutionMoves": [
   "d4d3",
   "d3d2",
   "d2e1"
  ],
  "replyMoves": [
   "e2e1",
   "e6d7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/3P1pR1/4k3/6p1/3K4/5P2/4r3/8 w - - 3 51",
   "line": [
    "d4d3",
    "e2e1",
    "d3d2",
    "e6d7",
    "d2e1"
   ],
   "finalFen": "8/3k1pR1/8/6p1/8/5P2/8/4K3 b - - 0 53",
   "kind": "material",
   "finalSan": "Kxe1",
   "gain": 4,
   "checkedReplies": 9,
   "checkedAlternatives": 9,
   "explanation": "Kxe1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rxg5",
   "alternativeLine": [
    "Rxg5",
    "Ra1",
    "Re5",
    "f6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 13
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/3P1pR1/4k3/6p1/3K4/5P2/4r3/8 w - - 3 51",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 31,
  "ratingEstimate": null,
  "pv": [
   "d4d3",
   "e2e1",
   "d3d2",
   "e6d7",
   "d2e1"
  ],
  "evalBefore": 662,
  "publishedAt": 1795712796524
 },
 {
  "id": "hgr_4R2rp4k21n3b281Pp2pQ12p5P2r1PP16K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4R2r/p4k2/1n3b2/8/1Pp2pQ1/2p5/P2r1PP1/6K1 w - - 0 33",
  "sideToMove": "w",
  "line": [
   "g4e6",
   "f7g7",
   "e8h8",
   "g7h8",
   "e6f6"
  ],
  "sanLine": [
   "Qe6+",
   "Kg7",
   "Rxh8",
   "Kxh8",
   "Qxf6+"
  ],
  "finalType": "fork",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g4e6",
  "bestMoveSan": "Qe6+",
  "solutionMoves": [
   "g4e6",
   "e8h8",
   "e6f6"
  ],
  "replyMoves": [
   "f7g7",
   "g7h8"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4R2r/p4k2/1n3b2/8/1Pp2pQ1/2p5/P2r1PP1/6K1 w - - 0 33",
   "line": [
    "g4e6",
    "f7g7",
    "e8h8",
    "g7h8",
    "e6f6"
   ],
   "finalFen": "7k/p7/1n3Q2/8/1Pp2p2/2p5/P2r1PP1/6K1 b - - 0 35",
   "kind": "material",
   "finalSan": "Qxf6+",
   "gain": 3,
   "checkedReplies": 2,
   "checkedAlternatives": 28,
   "explanation": "Qxf6+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kf1",
   "alternativeLine": [
    "Kf1",
    "Kg7",
    "Qg4+",
    "Kf7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -406
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "La dama a f6 ataca alhora el rei i el cavall.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4R2r/p4k2/1n3b2/8/1Pp2pQ1/2p5/P2r1PP1/6K1 w - - 0 33",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "g4e6",
   "f7g7",
   "e8h8",
   "g7h8",
   "e6f6"
  ],
  "evalBefore": 456,
  "publishedAt": 1795712654470
 },
 {
  "id": "hgr_r1b1k2rppBp1pp184p2p1b1nP36N1nP1Q1PPPR3K",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1b1k2r/ppBp1pp1/8/4p2p/1b1nP3/6N1/nP1Q1PPP/R3KB1R b KQkq - 0 11",
  "sideToMove": "b",
  "line": [
   "b4d2",
   "e1d2",
   "d4b3",
   "d2c2",
   "b3a1"
  ],
  "sanLine": [
   "Bxd2+",
   "Kxd2",
   "Nb3+",
   "Kc2",
   "Nxa1+"
  ],
  "finalType": "fork",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b4d2",
  "bestMoveSan": "Bxd2+",
  "solutionMoves": [
   "b4d2",
   "d4b3",
   "b3a1"
  ],
  "replyMoves": [
   "e1d2",
   "d2c2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1b1k2r/ppBp1pp1/8/4p2p/1b1nP3/6N1/nP1Q1PPP/R3KB1R b KQkq - 0 11",
   "line": [
    "b4d2",
    "e1d2",
    "d4b3",
    "d2c2",
    "b3a1"
   ],
   "finalFen": "r1b1k2r/ppBp1pp1/8/4p2p/4P3/6N1/nPK2PPP/n4B1R w kq - 0 14",
   "kind": "material",
   "finalSan": "Nxa1+",
   "gain": 11,
   "checkedReplies": 4,
   "checkedAlternatives": 27,
   "explanation": "Nxa1+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 11 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nd4+",
   "alternativeLine": [
    "Nd4+",
    "Kd1",
    "h4",
    "Nf5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -74
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nb3+): El cavall a b3 ataca alhora el rei i la torre. La jugada final (Nxa1+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1b1k2r/ppBp1pp1/8/4p2p/1b1nP3/6N1/nP1Q1PPP/R3KB1R b KQkq - 0 11",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "b4d2",
   "e1d2",
   "d4b3",
   "d2c2",
   "b3a1"
  ],
  "evalBefore": 384,
  "publishedAt": 1795712500296
 },
 {
  "id": "hgr_r4r1k1pq1bpppp1bp2n15N24PB22N5PPP4P2KR1R",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r4r1k/1pq1bppp/p1bp2n1/5N2/4PB2/2N5/PPP4P/2KR1RQ1 w - - 6 21",
  "sideToMove": "w",
  "line": [
   "f5e7",
   "c7e7",
   "f4d6",
   "e7e6",
   "d6f8"
  ],
  "sanLine": [
   "Nxe7",
   "Qxe7",
   "Bxd6",
   "Qe6",
   "Bxf8"
  ],
  "finalType": "skewer",
  "difficulty": 62,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f5e7",
  "bestMoveSan": "Nxe7",
  "solutionMoves": [
   "f5e7",
   "f4d6",
   "d6f8"
  ],
  "replyMoves": [
   "c7e7",
   "e7e6"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r4r1k/1pq1bppp/p1bp2n1/5N2/4PB2/2N5/PPP4P/2KR1RQ1 w - - 6 21",
   "line": [
    "f5e7",
    "c7e7",
    "f4d6",
    "e7e6",
    "d6f8"
   ],
   "finalFen": "r4B1k/1p3ppp/p1b1q1n1/8/4P3/2N5/PPP4P/2KR1RQ1 b - - 0 23",
   "kind": "material",
   "finalSan": "Bxf8",
   "gain": 3,
   "checkedReplies": 40,
   "checkedAlternatives": 47,
   "explanation": "Bxf8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qg3",
   "alternativeLine": [
    "Qg3",
    "Rfe8",
    "Nd5",
    "Rad8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 23
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 2,
     "offered": "b",
     "offerUci": "f4d6",
     "replyUci": "e7e6",
     "captureUci": "e7d6",
     "acceptedFen": "r4r1k/1p3ppp/p1bq2n1/8/4P3/2N5/PPP4P/2KR1RQ1 w - - 0 23",
     "square": "d6",
     "loss": 2,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 662
    }
   ]
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Bxd6): L'alfil a d6 fa una enfilada: la dama s'ha d'apartar i deixa al descobert la torre. La jugada final (Bxf8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r4r1k/1pq1bppp/p1bp2n1/5N2/4PB2/2N5/PPP4P/2KR1RQ1 w - - 6 21",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 62,
  "ratingEstimate": null,
  "pv": [
   "f5e7",
   "c7e7",
   "f4d6",
   "e7e6",
   "d6f8"
  ],
  "evalBefore": 382,
  "publishedAt": 1795657822135
 },
 {
  "id": "hgr_rn2k2rpp1qpp1p1n4p1P781Qb2N21P1P1PPPR1B1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "rn2k2r/pp1qpp1p/1n4p1/P7/8/1Qb2N2/1P1P1PPP/R1B1K2R w KQkq - 0 13",
  "sideToMove": "w",
  "line": [
   "b3c3",
   "d7e6",
   "e1d1",
   "e8g8",
   "a5b6"
  ],
  "sanLine": [
   "Qxc3",
   "Qe6+",
   "Kd1",
   "O-O",
   "axb6"
  ],
  "finalType": "major_win",
  "difficulty": 40,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b3c3",
  "bestMoveSan": "Qxc3",
  "solutionMoves": [
   "b3c3",
   "e1d1",
   "a5b6"
  ],
  "replyMoves": [
   "d7e6",
   "e8g8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "rn2k2r/pp1qpp1p/1n4p1/P7/8/1Qb2N2/1P1P1PPP/R1B1K2R w KQkq - 0 13",
   "line": [
    "b3c3",
    "d7e6",
    "e1d1",
    "e8g8",
    "a5b6"
   ],
   "finalFen": "rn3rk1/pp2pp1p/1P2q1p1/8/8/2Q2N2/1P1P1PPP/R1BK3R b - - 0 15",
   "kind": "material",
   "finalSan": "axb6",
   "gain": 5,
   "checkedReplies": 32,
   "checkedAlternatives": 39,
   "explanation": "axb6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qe3",
   "alternativeLine": [
    "Qe3",
    "Nd5",
    "Qxe6",
    "fxe6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 5
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia guanya material decisiu (6 punts nets).",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "rn2k2r/pp1qpp1p/1n4p1/P7/8/1Qb2N2/1P1P1PPP/R1B1K2R w KQkq - 0 13",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 40,
  "ratingEstimate": null,
  "pv": [
   "b3c3",
   "d7e6",
   "e1d1",
   "e8g8",
   "a5b6"
  ],
  "evalBefore": 384,
  "publishedAt": 1795657778201
 },
 {
  "id": "hgr_84Rpkp5r22r52R1QP26qP1P4P15K2b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/4Rpkp/5r2/2r5/2R1QP2/6qP/1P4P1/5K2 b - - 4 42",
  "sideToMove": "b",
  "line": [
   "c5c4",
   "e4c4",
   "f6f4",
   "c4f4",
   "g3f4"
  ],
  "sanLine": [
   "Rxc4",
   "Qxc4",
   "Rxf4+",
   "Qxf4",
   "Qxf4+"
  ],
  "finalType": "major_win",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c5c4",
  "bestMoveSan": "Rxc4",
  "solutionMoves": [
   "c5c4",
   "f6f4",
   "g3f4"
  ],
  "replyMoves": [
   "e4c4",
   "c4f4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/4Rpkp/5r2/2r5/2R1QP2/6qP/1P4P1/5K2 b - - 4 42",
   "line": [
    "c5c4",
    "e4c4",
    "f6f4",
    "c4f4",
    "g3f4"
   ],
   "finalFen": "8/4Rpkp/8/8/5q2/7P/1P4P1/5K2 w - - 0 45",
   "kind": "material",
   "finalSan": "Qxf4+",
   "gain": 5,
   "checkedReplies": 3,
   "checkedAlternatives": 21,
   "explanation": "Qxf4+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qg6",
   "alternativeLine": [
    "Qg6",
    "Qg4",
    "Qxg4",
    "hxg4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -846
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "f6f4",
     "replyUci": "c4f4",
     "square": "f4",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 735
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/4Rpkp/5r2/2r5/2R1QP2/6qP/1P4P1/5K2 b - - 4 42",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "c5c4",
   "e4c4",
   "f6f4",
   "c4f4",
   "g3f4"
  ],
  "evalBefore": 720,
  "publishedAt": 1795657687825
 },
 {
  "fen": "2r2r2/pp3pkp/2nb1Np1/4p3/4P2Q/P4P2/1PP1N3/1K4R1 w - - 1 26",
  "solutionMoves": [
   "f6h5",
   "h4f6",
   "f6g7"
  ],
  "replyMoves": [
   "g7g8",
   "c8d8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2r2r2/pp3pkp/2nb1Np1/4p3/4P2Q/P4P2/1PP1N3/1K4R1 w - - 1 26",
   "line": [
    "f6h5",
    "g7g8",
    "h4f6",
    "c8d8",
    "f6g7"
   ],
   "finalFen": "3r1rk1/pp3pQp/2nb2p1/4p2N/4P3/P4P2/1PP1N3/1K4R1 b - - 6 28",
   "kind": "mate",
   "finalSan": "Qg7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 42,
   "explanation": "Qg7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 40052
  },
  "id": "hgr_2r2r2pp3pkp2nb1Np14p34P2QP4P21PP1N31K4R1",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "f6h5",
   "g7g8",
   "h4f6",
   "c8d8",
   "f6g7"
  ],
  "sanLine": [
   "Nh5+",
   "Kg8",
   "Qf6",
   "Rcd8",
   "Qg7#"
  ],
  "bestMove": "f6h5",
  "bestMoveSan": "Nh5+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2r2r2/pp3pkp/2nb1Np1/4p3/4P2Q/P4P2/1PP1N3/1K4R1 w - - 1 26",
  "sourceMoveNumber": 26,
  "adaptationNote": null,
  "pv": [
   "f6h5",
   "g7g8",
   "h4f6",
   "c8d8",
   "f6g7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795643613992
 },
 {
  "fen": "2r2r2/pp3p1k/2nb2p1/4p1QN/4P3/P4P2/1PP1N3/1K4R1 w - - 1 28",
  "solutionMoves": [
   "g5f6",
   "g1h1",
   "h5g7"
  ],
  "replyMoves": [
   "f8g8",
   "c8d8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2r2r2/pp3p1k/2nb2p1/4p1QN/4P3/P4P2/1PP1N3/1K4R1 w - - 1 28",
   "line": [
    "g5f6",
    "f8g8",
    "g1h1",
    "c8d8",
    "h5g7"
   ],
   "finalFen": "3r2r1/pp3pNk/2nb1Qp1/4p3/4P3/P4P2/1PP1N3/1K5R b - - 6 30",
   "kind": "mate",
   "finalSan": "Ng7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 40,
   "explanation": "Ng7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 39509
  },
  "id": "hgr_2r2r2pp3p1k2nb2p14p1QN4P3P4P21PP1N31K4R1",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g5f6",
   "f8g8",
   "g1h1",
   "c8d8",
   "h5g7"
  ],
  "sanLine": [
   "Qf6",
   "Rg8",
   "Rh1",
   "Rcd8",
   "Ng7#"
  ],
  "bestMove": "g5f6",
  "bestMoveSan": "Qf6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2r2r2/pp3p1k/2nb2p1/4p1QN/4P3/P4P2/1PP1N3/1K4R1 w - - 1 28",
  "sourceMoveNumber": 28,
  "adaptationNote": null,
  "pv": [
   "g5f6",
   "f8g8",
   "g1h1",
   "c8d8",
   "h5g7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795643534751
 },
 {
  "fen": "2r1k1r1/5p1p/p3p1q1/1p6/3B4/P3Pb1P/4nPP1/3R1Q1K b - - 0 27",
  "solutionMoves": [
   "f3g2",
   "g2f1",
   "g6g2"
  ],
  "replyMoves": [
   "h1h2",
   "d4c5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2r1k1r1/5p1p/p3p1q1/1p6/3B4/P3Pb1P/4nPP1/3R1Q1K b - - 0 27",
   "line": [
    "f3g2",
    "h1h2",
    "g2f1",
    "d4c5",
    "g6g2"
   ],
   "finalFen": "2r1k1r1/5p1p/p3p3/1pB5/8/P3P2P/4nPqK/3R1b2 w - - 2 30",
   "kind": "mate",
   "finalSan": "Qg2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 50,
   "explanation": "Qg2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 38180
  },
  "id": "hgr_2r1k1r15p1pp3p1q11p63B4P3Pb1P4nPP13R1Q1K",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "f3g2",
   "h1h2",
   "g2f1",
   "d4c5",
   "g6g2"
  ],
  "sanLine": [
   "Bxg2+",
   "Kh2",
   "Bxf1",
   "Bc5",
   "Qg2#"
  ],
  "bestMove": "f3g2",
  "bestMoveSan": "Bxg2+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2r1k1r1/5p1p/p3p1q1/1p6/3B4/P3Pb1P/4nPP1/3R1Q1K b - - 0 27",
  "sourceMoveNumber": 27,
  "adaptationNote": null,
  "pv": [
   "f3g2",
   "h1h2",
   "g2f1",
   "d4c5",
   "g6g2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795643526925
 },
 {
  "id": "hgr_883k46p1P2p42n1pKR16P18b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/8/3k4/6p1/P2p4/2n1pKR1/6P1/8 b - - 4 48",
  "sideToMove": "b",
  "line": [
   "e3e2",
   "f3f2",
   "c3e4",
   "f2e2",
   "e4g3"
  ],
  "sanLine": [
   "e2",
   "Kf2",
   "Ne4+",
   "Kxe2",
   "Nxg3+"
  ],
  "finalType": "fork",
  "difficulty": 32,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e3e2",
  "bestMoveSan": "e2",
  "solutionMoves": [
   "e3e2",
   "c3e4",
   "e4g3"
  ],
  "replyMoves": [
   "f3f2",
   "f2e2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/8/3k4/6p1/P2p4/2n1pKR1/6P1/8 b - - 4 48",
   "line": [
    "e3e2",
    "f3f2",
    "c3e4",
    "f2e2",
    "e4g3"
   ],
   "finalFen": "8/8/3k4/6p1/P2p4/6n1/4K1P1/8 w - - 0 51",
   "kind": "material",
   "finalSan": "Nxg3+",
   "gain": 4,
   "checkedReplies": 6,
   "checkedAlternatives": 15,
   "explanation": "Nxg3+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nc3+",
   "alternativeLine": [
    "Nc3+",
    "Kd3",
    "Nxa4",
    "Kxd4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -540
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Ne4+): El cavall a e4 ataca alhora el rei i la torre. La jugada final (Nxg3+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/8/3k4/6p1/P2p4/2n1pKR1/6P1/8 b - - 4 48",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 32,
  "ratingEstimate": null,
  "pv": [
   "e3e2",
   "f3f2",
   "c3e4",
   "f2e2",
   "e4g3"
  ],
  "evalBefore": 716,
  "publishedAt": 1795627214275
 },
 {
  "id": "hgr_883k46p1P2p42nKp1R16P18b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/8/3k4/6p1/P2p4/2nKp1R1/6P1/8 b - - 4 48",
  "sideToMove": "b",
  "line": [
   "e3e2",
   "d3d2",
   "c3e4",
   "d2e2",
   "e4g3"
  ],
  "sanLine": [
   "e2",
   "Kd2",
   "Ne4+",
   "Kxe2",
   "Nxg3+"
  ],
  "finalType": "fork",
  "difficulty": 32,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e3e2",
  "bestMoveSan": "e2",
  "solutionMoves": [
   "e3e2",
   "c3e4",
   "e4g3"
  ],
  "replyMoves": [
   "d3d2",
   "d2e2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/8/3k4/6p1/P2p4/2nKp1R1/6P1/8 b - - 4 48",
   "line": [
    "e3e2",
    "d3d2",
    "c3e4",
    "d2e2",
    "e4g3"
   ],
   "finalFen": "8/8/3k4/6p1/P2p4/6n1/4K1P1/8 w - - 0 51",
   "kind": "material",
   "finalSan": "Nxg3+",
   "gain": 4,
   "checkedReplies": 6,
   "checkedAlternatives": 15,
   "explanation": "Nxg3+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kc5",
   "alternativeLine": [
    "Kc5",
    "Rf3",
    "Kc4",
    "a5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -487
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Ne4+): El cavall a e4 ataca alhora la torre i el rei. La jugada final (Nxg3+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/8/3k4/6p1/P2p4/2nKp1R1/6P1/8 b - - 4 48",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 32,
  "ratingEstimate": null,
  "pv": [
   "e3e2",
   "d3d2",
   "c3e4",
   "d2e2",
   "e4g3"
  ],
  "evalBefore": 458,
  "publishedAt": 1795627210869
 },
 {
  "id": "hgr_2k3r1pp3p22pPp34P2pP2p1P23Pn32PB1KB1R3Qn",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2k3r1/pp3p2/2pPp3/4P2p/P2p1P2/3Pn3/2PB1KB1/R3Qn2 b - - 0 30",
  "sideToMove": "b",
  "line": [
   "g8g2",
   "f2f3",
   "f1d2",
   "e1d2",
   "g2d2"
  ],
  "sanLine": [
   "Rxg2+",
   "Kf3",
   "Nxd2+",
   "Qxd2",
   "Rxd2"
  ],
  "finalType": "skewer",
  "difficulty": 42,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g8g2",
  "bestMoveSan": "Rxg2+",
  "solutionMoves": [
   "g8g2",
   "f1d2",
   "g2d2"
  ],
  "replyMoves": [
   "f2f3",
   "e1d2"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2k3r1/pp3p2/2pPp3/4P2p/P2p1P2/3Pn3/2PB1KB1/R3Qn2 b - - 0 30",
   "line": [
    "g8g2",
    "f2f3",
    "f1d2",
    "e1d2",
    "g2d2"
   ],
   "finalFen": "2k5/pp3p2/2pPp3/4P2p/P2p1P2/3PnK2/2Pr4/R7 w - - 0 33",
   "kind": "material",
   "finalSan": "Rxd2",
   "gain": 12,
   "checkedReplies": 16,
   "checkedAlternatives": 28,
   "explanation": "Rxd2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 12 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "h4",
   "alternativeLine": [
    "h4",
    "Qxg2",
    "Nxg2",
    "Kxg2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -622
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Primera jugada (Rxg2+): La torre a g2 fa una enfilada: el rei s'ha d'apartar i deixa al descobert l'alfil. La jugada final (Rxd2) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2k3r1/pp3p2/2pPp3/4P2p/P2p1P2/3Pn3/2PB1KB1/R3Qn2 b - - 0 30",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 42,
  "ratingEstimate": null,
  "pv": [
   "g8g2",
   "f2f3",
   "f1d2",
   "e1d2",
   "g2d2"
  ],
  "evalBefore": 444,
  "publishedAt": 1795627145088
 },
 {
  "id": "hgr_3k41r1nr3p3p2R1p67Q5qP1PP61K1R4w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3k4/1r1nr3/p3p2R/1p6/7Q/5qP1/PP6/1K1R4 w - - 1 34",
  "sideToMove": "w",
  "line": [
   "h6h8",
   "d8c7",
   "d1c1",
   "c7b6",
   "h4e7"
  ],
  "sanLine": [
   "Rh8+",
   "Kc7",
   "Rc1+",
   "Kb6",
   "Qxe7"
  ],
  "finalType": "pin",
  "difficulty": 40,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h6h8",
  "bestMoveSan": "Rh8+",
  "solutionMoves": [
   "h6h8",
   "d1c1",
   "h4e7"
  ],
  "replyMoves": [
   "d8c7",
   "c7b6"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3k4/1r1nr3/p3p2R/1p6/7Q/5qP1/PP6/1K1R4 w - - 1 34",
   "line": [
    "h6h8",
    "d8c7",
    "d1c1",
    "c7b6",
    "h4e7"
   ],
   "finalFen": "7R/1r1nQ3/pk2p3/1p6/8/5qP1/PP6/1KR5 b - - 0 36",
   "kind": "material",
   "finalSan": "Qxe7",
   "gain": 4,
   "checkedReplies": 35,
   "checkedAlternatives": 44,
   "explanation": "Qxe7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qd4+",
   "alternativeLine": [
    "Qd4+",
    "Ka5",
    "Ra8",
    "Rb6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 90
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "La dama a e7 clava el cavall contra la torre.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3k4/1r1nr3/p3p2R/1p6/7Q/5qP1/PP6/1K1R4 w - - 1 34",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 40,
  "ratingEstimate": null,
  "pv": [
   "h6h8",
   "d8c7",
   "d1c1",
   "c7b6",
   "h4e7"
  ],
  "evalBefore": 492,
  "publishedAt": 1795574631712
 },
 {
  "id": "hgr_4k3R2N44K36bpPrp5888w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4k3/R2N4/4K3/6bp/Prp5/8/8/8 w - - 2 51",
  "sideToMove": "w",
  "line": [
   "a7a8",
   "g5d8",
   "d7f6",
   "e8f8",
   "a8d8"
  ],
  "sanLine": [
   "Ra8+",
   "Bd8",
   "Nf6+",
   "Kf8",
   "Rxd8+"
  ],
  "finalType": "check",
  "difficulty": 39,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a7a8",
  "bestMoveSan": "Ra8+",
  "solutionMoves": [
   "a7a8",
   "d7f6",
   "a8d8"
  ],
  "replyMoves": [
   "g5d8",
   "e8f8"
  ],
  "theme": "check",
  "tacticKind": "escac",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4k3/R2N4/4K3/6bp/Prp5/8/8/8 w - - 2 51",
   "line": [
    "a7a8",
    "g5d8",
    "d7f6",
    "e8f8",
    "a8d8"
   ],
   "finalFen": "3R1k2/8/4KN2/7p/Prp5/8/8/8 b - - 0 53",
   "kind": "material",
   "finalSan": "Rxd8+",
   "gain": 3,
   "checkedReplies": 1,
   "checkedAlternatives": 19,
   "explanation": "Rxd8+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nd5",
   "alternativeLine": [
    "Nd5",
    "Rb2",
    "Rxd8+",
    "Kg7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 248
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "check",
  "finalMotifs": [
   "check"
  ],
  "finalMotifLabel": "escac",
  "finalMotifReason": "La jugada final dona un escac amb avantatge decisiu.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4k3/R2N4/4K3/6bp/Prp5/8/8/8 w - - 2 51",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 39,
  "ratingEstimate": null,
  "pv": [
   "a7a8",
   "g5d8",
   "d7f6",
   "e8f8",
   "a8d8"
  ],
  "evalBefore": 9930,
  "publishedAt": 1795574363627
 },
 {
  "id": "hgr_1N6p5pp1pp51k1r45Q282p2PPP4K3b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1N6/p5pp/1pp5/1k1r4/5Q2/8/2p2PPP/4K3 b - - 0 34",
  "sideToMove": "b",
  "line": [
   "d5d1",
   "e1e2",
   "c2c1q",
   "f4c1",
   "d1c1"
  ],
  "sanLine": [
   "Rd1+",
   "Ke2",
   "c1=Q",
   "Qxc1",
   "Rxc1"
  ],
  "finalType": "major_win",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d5d1",
  "bestMoveSan": "Rd1+",
  "solutionMoves": [
   "d5d1",
   "c2c1q",
   "d1c1"
  ],
  "replyMoves": [
   "e1e2",
   "f4c1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1N6/p5pp/1pp5/1k1r4/5Q2/8/2p2PPP/4K3 b - - 0 34",
   "line": [
    "d5d1",
    "e1e2",
    "c2c1q",
    "f4c1",
    "d1c1"
   ],
   "finalFen": "1N6/p5pp/1pp5/1k6/8/8/4KPPP/2r5 w - - 0 37",
   "kind": "material",
   "finalSan": "Rxc1",
   "gain": 7,
   "checkedReplies": 13,
   "checkedAlternatives": 21,
   "explanation": "Rxc1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 7 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rd6",
   "alternativeLine": [
    "Rd6",
    "Qb2+",
    "Kc4",
    "Qe5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -723
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 8 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1N6/p5pp/1pp5/1k1r4/5Q2/8/2p2PPP/4K3 b - - 0 34",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "d5d1",
   "e1e2",
   "c2c1q",
   "f4c1",
   "d1c1"
  ],
  "evalBefore": 663,
  "publishedAt": 1795573961170
 },
 {
  "fen": "6k1/5ppp/p5q1/1p2r3/5p2/PP2Q3/4KRr1/R7 b - - 1 39",
  "solutionMoves": [
   "e5e3",
   "g2f2",
   "g6g1"
  ],
  "replyMoves": [
   "e2d1",
   "a3a4"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6k1/5ppp/p5q1/1p2r3/5p2/PP2Q3/4KRr1/R7 b - - 1 39",
   "line": [
    "e5e3",
    "e2d1",
    "g2f2",
    "a3a4",
    "g6g1"
   ],
   "finalFen": "6k1/5ppp/p7/1p6/P4p2/1P2r3/5r2/R2K2q1 w - - 1 42",
   "kind": "mate",
   "finalSan": "Qg1#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 40,
   "explanation": "Qg1# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 16979
  },
  "id": "hgr_6k15pppp5q11p2r35p2PP2Q34KRr1R7b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "e5e3",
   "e2d1",
   "g2f2",
   "a3a4",
   "g6g1"
  ],
  "sanLine": [
   "Rxe3+",
   "Kd1",
   "Rxf2",
   "a4",
   "Qg1#"
  ],
  "bestMove": "e5e3",
  "bestMoveSan": "Rxe3+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6k1/5ppp/p5q1/1p2r3/5p2/PP2Q3/4KRr1/R7 b - - 1 39",
  "sourceMoveNumber": 39,
  "adaptationNote": null,
  "pv": [
   "e5e3",
   "e2d1",
   "g2f2",
   "a3a4",
   "g6g1"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795560025043
 },
 {
  "fen": "r1k5/p1p2p2/2B2p2/1p5r/7R/P1N5/1PPB4/2Kn4 w - - 1 26",
  "solutionMoves": [
   "h4h5",
   "c3d5",
   "h5h8"
  ],
  "replyMoves": [
   "c8d8",
   "a8b8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "r1k5/p1p2p2/2B2p2/1p5r/7R/P1N5/1PPB4/2Kn4 w - - 1 26",
   "line": [
    "h4h5",
    "c8d8",
    "c3d5",
    "a8b8",
    "h5h8"
   ],
   "finalFen": "1r1k3R/p1p2p2/2B2p2/1p1N4/8/P7/1PPB4/2Kn4 b - - 4 28",
   "kind": "mate",
   "finalSan": "Rh8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 38,
   "explanation": "Rh8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 23022
  },
  "id": "hgr_r1k5p1p2p22B2p21p5r7RP1N51PPB42Kn4w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "h4h5",
   "c8d8",
   "c3d5",
   "a8b8",
   "h5h8"
  ],
  "sanLine": [
   "Rxh5",
   "Kd8",
   "Nd5",
   "Rb8",
   "Rh8#"
  ],
  "bestMove": "h4h5",
  "bestMoveSan": "Rxh5",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "r1k5/p1p2p2/2B2p2/1p5r/7R/P1N5/1PPB4/2Kn4 w - - 1 26",
  "sourceMoveNumber": 26,
  "adaptationNote": null,
  "pv": [
   "h4h5",
   "c8d8",
   "c3d5",
   "a8b8",
   "h5h8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795559850261
 },
 {
  "fen": "8/6R1/8/1B5k/5p2/P2NBp2/1PP5/2K5 w - - 0 40",
  "solutionMoves": [
   "e3f4",
   "g7h7",
   "b5d7"
  ],
  "replyMoves": [
   "h5h4",
   "h4g4"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/6R1/8/1B5k/5p2/P2NBp2/1PP5/2K5 w - - 0 40",
   "line": [
    "e3f4",
    "h5h4",
    "g7h7",
    "h4g4",
    "b5d7"
   ],
   "finalFen": "8/3B3R/8/8/5Bk1/P2N1p2/1PP5/2K5 b - - 4 42",
   "kind": "mate",
   "finalSan": "Bd7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 41,
   "explanation": "Bd7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 35056
  },
  "id": "hgr_86R181B5k5p2P2NBp21PP52K5w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "e3f4",
   "h5h4",
   "g7h7",
   "h4g4",
   "b5d7"
  ],
  "sanLine": [
   "Bxf4",
   "Kh4",
   "Rh7+",
   "Kg4",
   "Bd7#"
  ],
  "bestMove": "e3f4",
  "bestMoveSan": "Bxf4",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/6R1/8/1B5k/5p2/P2NBp2/1PP5/2K5 w - - 0 40",
  "sourceMoveNumber": 40,
  "adaptationNote": null,
  "pv": [
   "e3f4",
   "h5h4",
   "g7h7",
   "h4g4",
   "b5d7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795559783908
 },
 {
  "id": "hgr_5k21p6p72n2r23B44K3PP4R18w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5k2/1p6/p7/2n2r2/3B4/4K3/PP4R1/8 w - - 6 46",
  "sideToMove": "w",
  "line": [
   "g2f2",
   "f5f2",
   "d4c5",
   "f8f7",
   "e3f2"
  ],
  "sanLine": [
   "Rf2",
   "Rxf2",
   "Bxc5+",
   "Kf7",
   "Kxf2"
  ],
  "finalType": "major_win",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g2f2",
  "bestMoveSan": "Rf2",
  "solutionMoves": [
   "g2f2",
   "d4c5",
   "e3f2"
  ],
  "replyMoves": [
   "f5f2",
   "f8f7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5k2/1p6/p7/2n2r2/3B4/4K3/PP4R1/8 w - - 6 46",
   "line": [
    "g2f2",
    "f5f2",
    "d4c5",
    "f8f7",
    "e3f2"
   ],
   "finalFen": "8/1p3k2/p7/2B5/8/8/PP3K2/8 b - - 0 48",
   "kind": "material",
   "finalSan": "Kxf2",
   "gain": 3,
   "checkedReplies": 9,
   "checkedAlternatives": 15,
   "explanation": "Kxf2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bd4",
   "alternativeLine": [
    "Bd4",
    "Rf1",
    "Kd3",
    "Ke6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -123
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "r",
     "offerUci": "g2f2",
     "replyUci": "f5f2",
     "square": "f2",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 553
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5k2/1p6/p7/2n2r2/3B4/4K3/PP4R1/8 w - - 6 46",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "g2f2",
   "f5f2",
   "d4c5",
   "f8f7",
   "e3f2"
  ],
  "evalBefore": 482,
  "publishedAt": 1795543177535
 },
 {
  "id": "hgr_3r1k2R4pqp83P1p21P2pQ2P74KP23R2r1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3r1k2/R4pqp/8/3P1p2/1P2pQ2/P7/4KP2/3R2r1 b - - 3 47",
  "sideToMove": "b",
  "line": [
   "g1d1",
   "e2d1",
   "g7d4",
   "d1e1",
   "d4a7"
  ],
  "sanLine": [
   "Rxd1",
   "Kxd1",
   "Qd4+",
   "Ke1",
   "Qxa7"
  ],
  "finalType": "fork",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g1d1",
  "bestMoveSan": "Rxd1",
  "solutionMoves": [
   "g1d1",
   "g7d4",
   "d4a7"
  ],
  "replyMoves": [
   "e2d1",
   "d1e1"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3r1k2/R4pqp/8/3P1p2/1P2pQ2/P7/4KP2/3R2r1 b - - 3 47",
   "line": [
    "g1d1",
    "e2d1",
    "g7d4",
    "d1e1",
    "d4a7"
   ],
   "finalFen": "3r1k2/q4p1p/8/3P1p2/1P2pQ2/P7/5P2/4K3 w - - 0 50",
   "kind": "material",
   "finalSan": "Qxa7",
   "gain": 4,
   "checkedReplies": 24,
   "checkedAlternatives": 31,
   "explanation": "Qxa7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qxd5",
   "alternativeLine": [
    "Qxd5",
    "Kf1",
    "Qd1+",
    "Kg2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 75
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qd4+): La dama a d4 ataca alhora la torre i el rei. La jugada final (Qxa7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3r1k2/R4pqp/8/3P1p2/1P2pQ2/P7/4KP2/3R2r1 b - - 3 47",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "g1d1",
   "e2d1",
   "g7d4",
   "d1e1",
   "d4a7"
  ],
  "evalBefore": 500,
  "publishedAt": 1795543040532
 },
 {
  "id": "hgr_5r1kpp4pb7p4Q1q12pP3nP1B1RPP18R5K1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5r1k/pp4pb/7p/4Q1q1/2pP3n/P1B1RPP1/8/R5K1 b - - 6 30",
  "sideToMove": "b",
  "line": [
   "h4f3",
   "e3f3",
   "f8f3",
   "e5g5",
   "h6g5"
  ],
  "sanLine": [
   "Nxf3+",
   "Rxf3",
   "Rxf3",
   "Qxg5",
   "hxg5"
  ],
  "finalType": "major_win",
  "difficulty": 55,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h4f3",
  "bestMoveSan": "Nxf3+",
  "solutionMoves": [
   "h4f3",
   "f8f3",
   "h6g5"
  ],
  "replyMoves": [
   "e3f3",
   "e5g5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5r1k/pp4pb/7p/4Q1q1/2pP3n/P1B1RPP1/8/R5K1 b - - 6 30",
   "line": [
    "h4f3",
    "e3f3",
    "f8f3",
    "e5g5",
    "h6g5"
   ],
   "finalFen": "7k/pp4pb/8/6p1/2pP4/P1B2rP1/8/R5K1 w - - 0 33",
   "kind": "material",
   "finalSan": "hxg5",
   "gain": 3,
   "checkedReplies": 17,
   "checkedAlternatives": 25,
   "explanation": "hxg5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rxc3",
   "alternativeLine": [
    "Rxc3",
    "Qd8+",
    "Bg8",
    "Qd6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -466
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "n",
     "offerUci": "h4f3",
     "replyUci": "e3f3",
     "square": "f3",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 440
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5r1k/pp4pb/7p/4Q1q1/2pP3n/P1B1RPP1/8/R5K1 b - - 6 30",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 55,
  "ratingEstimate": null,
  "pv": [
   "h4f3",
   "e3f3",
   "f8f3",
   "e5g5",
   "h6g5"
  ],
  "evalBefore": 393,
  "publishedAt": 1795542572585
 },
 {
  "id": "hgr_r4k25pp1p1p1qR283Pp2p1PN4PP2Qr1P13R2K1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r4k2/5pp1/p1p1qR2/8/3Pp2p/1PN4P/P2Qr1P1/3R2K1 b - - 0 25",
  "sideToMove": "b",
  "line": [
   "e2d2",
   "f6e6",
   "d2d1",
   "c3d1",
   "f7e6"
  ],
  "sanLine": [
   "Rxd2",
   "Rxe6",
   "Rxd1+",
   "Nxd1",
   "fxe6"
  ],
  "finalType": "major_win",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e2d2",
  "bestMoveSan": "Rxd2",
  "solutionMoves": [
   "e2d2",
   "d2d1",
   "f7e6"
  ],
  "replyMoves": [
   "f6e6",
   "c3d1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r4k2/5pp1/p1p1qR2/8/3Pp2p/1PN4P/P2Qr1P1/3R2K1 b - - 0 25",
   "line": [
    "e2d2",
    "f6e6",
    "d2d1",
    "c3d1",
    "f7e6"
   ],
   "finalFen": "r4k2/6p1/p1p1p3/8/3Pp2p/1P5P/P5P1/3N2K1 w - - 0 28",
   "kind": "material",
   "finalSan": "fxe6",
   "gain": 5,
   "checkedReplies": 14,
   "checkedAlternatives": 13,
   "explanation": "fxe6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "a5",
   "alternativeLine": [
    "a5",
    "Rxe4",
    "a4",
    "bxa4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -435
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r4k2/5pp1/p1p1qR2/8/3Pp2p/1PN4P/P2Qr1P1/3R2K1 b - - 0 25",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "e2d2",
   "f6e6",
   "d2d1",
   "c3d1",
   "f7e6"
  ],
  "evalBefore": 491,
  "publishedAt": 1795493060354
 },
 {
  "id": "hgr_r3brk1p1qNppbpPp3np13p43p1P21PP1P33NB1PP",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r3brk1/p1qNppbp/Pp3np1/3p4/3p1P2/1PP1P3/3NB1PP/R1BQ1RK1 b - - 0 14",
  "sideToMove": "b",
  "line": [
   "e8d7",
   "c3d4",
   "c7c3",
   "a1a2",
   "c3e3"
  ],
  "sanLine": [
   "Bxd7",
   "cxd4",
   "Qc3",
   "Ra2",
   "Qxe3+"
  ],
  "finalType": "fork",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e8d7",
  "bestMoveSan": "Bxd7",
  "solutionMoves": [
   "e8d7",
   "c7c3",
   "c3e3"
  ],
  "replyMoves": [
   "c3d4",
   "a1a2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r3brk1/p1qNppbp/Pp3np1/3p4/3p1P2/1PP1P3/3NB1PP/R1BQ1RK1 b - - 0 14",
   "line": [
    "e8d7",
    "c3d4",
    "c7c3",
    "a1a2",
    "c3e3"
   ],
   "finalFen": "r4rk1/p2bppbp/Pp3np1/3p4/3P1P2/1P2q3/R2NB1PP/2BQ1RK1 w - - 0 17",
   "kind": "material",
   "finalSan": "Qxe3+",
   "gain": 3,
   "checkedReplies": 2,
   "checkedAlternatives": 45,
   "explanation": "Qxe3+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rac8",
   "alternativeLine": [
    "Rac8",
    "Nf3",
    "Ne4",
    "Bd3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 76
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "La dama a e3 ataca alhora el rei i el cavall i l'alfil.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r3brk1/p1qNppbp/Pp3np1/3p4/3p1P2/1PP1P3/3NB1PP/R1BQ1RK1 b - - 0 14",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "e8d7",
   "c3d4",
   "c7c3",
   "a1a2",
   "c3e3"
  ],
  "evalBefore": 326,
  "publishedAt": 1795492928098
 },
 {
  "id": "hgr_4R387P1p62p2k22P5P2rp1P11K6b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4R3/8/7P/1p6/2p2k2/2P5/P2rp1P1/1K6 b - - 0 44",
  "sideToMove": "b",
  "line": [
   "d2d1",
   "b1b2",
   "e2e1q",
   "e8e1",
   "d1e1"
  ],
  "sanLine": [
   "Rd1+",
   "Kb2",
   "e1=Q",
   "Rxe1",
   "Rxe1"
  ],
  "finalType": "major_win",
  "difficulty": 32,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d2d1",
  "bestMoveSan": "Rd1+",
  "solutionMoves": [
   "d2d1",
   "e2e1q",
   "d1e1"
  ],
  "replyMoves": [
   "b1b2",
   "e8e1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4R3/8/7P/1p6/2p2k2/2P5/P2rp1P1/1K6 b - - 0 44",
   "line": [
    "d2d1",
    "b1b2",
    "e2e1q",
    "e8e1",
    "d1e1"
   ],
   "finalFen": "8/8/7P/1p6/2p2k2/2P5/PK4P1/4r3 w - - 0 47",
   "kind": "material",
   "finalSan": "Rxe1",
   "gain": 4,
   "checkedReplies": 7,
   "checkedAlternatives": 15,
   "explanation": "Rxe1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rd8",
   "alternativeLine": [
    "Rd8",
    "h7",
    "Rh8",
    "Rh1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -612
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4R3/8/7P/1p6/2p2k2/2P5/P2rp1P1/1K6 b - - 0 44",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 32,
  "ratingEstimate": null,
  "pv": [
   "d2d1",
   "b1b2",
   "e2e1q",
   "e8e1",
   "d1e1"
  ],
  "evalBefore": 515,
  "publishedAt": 1795492881926
 },
 {
  "fen": "3r4/1P3p1k/6p1/6P1/5P2/P1p1b1KP/q2rR3/3b4 b - - 3 49",
  "solutionMoves": [
   "d2e2",
   "e2g2",
   "e3f2"
  ],
  "replyMoves": [
   "b7b8q",
   "g3h4"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3r4/1P3p1k/6p1/6P1/5P2/P1p1b1KP/q2rR3/3b4 b - - 3 49",
   "line": [
    "d2e2",
    "b7b8q",
    "e2g2",
    "g3h4",
    "e3f2"
   ],
   "finalFen": "1Q1r4/5p1k/6p1/6P1/5P1K/P1p4P/q4br1/3b4 w - - 3 52",
   "kind": "mate",
   "finalSan": "Bf2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 45,
   "explanation": "Bf2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 56817
  },
  "id": "hgr_3r41P3p1k6p16P15P2P1p1b1KPq2rR33b4b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "d2e2",
   "b7b8q",
   "e2g2",
   "g3h4",
   "e3f2"
  ],
  "sanLine": [
   "Rxe2",
   "b8=Q",
   "Rg2+",
   "Kh4",
   "Bf2#"
  ],
  "bestMove": "d2e2",
  "bestMoveSan": "Rxe2",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3r4/1P3p1k/6p1/6P1/5P2/P1p1b1KP/q2rR3/3b4 b - - 3 49",
  "sourceMoveNumber": 49,
  "adaptationNote": null,
  "pv": [
   "d2e2",
   "b7b8q",
   "e2g2",
   "g3h4",
   "e3f2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795478761691
 },
 {
  "fen": "7r/k1pB1pp1/p7/P6p/1R2P3/8/2P1K1PP/1R6 w - - 0 32",
  "solutionMoves": [
   "d7c6",
   "b4b7",
   "b7c7"
  ],
  "replyMoves": [
   "h8h7",
   "a7a8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "7r/k1pB1pp1/p7/P6p/1R2P3/8/2P1K1PP/1R6 w - - 0 32",
   "line": [
    "d7c6",
    "h8h7",
    "b4b7",
    "a7a8",
    "b7c7"
   ],
   "finalFen": "k7/2R2ppr/p1B5/P6p/4P3/8/2P1K1PP/1R6 b - - 0 34",
   "kind": "mate",
   "finalSan": "Rxc7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 41,
   "explanation": "Rxc7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 56435
  },
  "id": "hgr_7rk1pB1pp1p7P6p1R2P382P1K1PP1R6w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "d7c6",
   "h8h7",
   "b4b7",
   "a7a8",
   "b7c7"
  ],
  "sanLine": [
   "Bc6",
   "Rh7",
   "Rb7+",
   "Ka8",
   "Rxc7#"
  ],
  "bestMove": "d7c6",
  "bestMoveSan": "Bc6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "7r/k1pB1pp1/p7/P6p/1R2P3/8/2P1K1PP/1R6 w - - 0 32",
  "sourceMoveNumber": 32,
  "adaptationNote": null,
  "pv": [
   "d7c6",
   "h8h7",
   "b4b7",
   "a7a8",
   "b7c7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795478591194
 },
 {
  "id": "hgr_4rk2ppr52p2P22n1p2R7K2P3P1P6P5R2w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4rk2/ppr5/2p2P2/2n1p2R/7K/2P3P1/P6P/5R2 w - - 1 36",
  "sideToMove": "w",
  "line": [
   "h5h8",
   "f8f7",
   "h8h7",
   "f7e6",
   "h7c7"
  ],
  "sanLine": [
   "Rh8+",
   "Kf7",
   "Rh7+",
   "Ke6",
   "Rxc7"
  ],
  "finalType": "skewer",
  "difficulty": 43,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h5h8",
  "bestMoveSan": "Rh8+",
  "solutionMoves": [
   "h5h8",
   "h8h7",
   "h7c7"
  ],
  "replyMoves": [
   "f8f7",
   "f7e6"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4rk2/ppr5/2p2P2/2n1p2R/7K/2P3P1/P6P/5R2 w - - 1 36",
   "line": [
    "h5h8",
    "f8f7",
    "h8h7",
    "f7e6",
    "h7c7"
   ],
   "finalFen": "4r3/ppR5/2p1kP2/2n1p3/7K/2P3P1/P6P/5R2 b - - 0 38",
   "kind": "material",
   "finalSan": "Rxc7",
   "gain": 5,
   "checkedReplies": 21,
   "checkedAlternatives": 28,
   "explanation": "Rxc7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "f7",
   "alternativeLine": [
    "f7",
    "Rf8",
    "Rh6+",
    "Kd5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -298
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rh7+): La torre a h7 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Rxc7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4rk2/ppr5/2p2P2/2n1p2R/7K/2P3P1/P6P/5R2 w - - 1 36",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 43,
  "ratingEstimate": null,
  "pv": [
   "h5h8",
   "f8f7",
   "h8h7",
   "f7e6",
   "h7c7"
  ],
  "evalBefore": 385,
  "publishedAt": 1795458281307
 },
 {
  "id": "hgr_qn1Q45pkp2R1p1p185P1P6P1PP66K1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "qn1Q4/5pkp/2R1p1p1/8/5P1P/6P1/PP6/6K1 b - - 2 42",
  "sideToMove": "b",
  "line": [
   "a8a7",
   "d8b6",
   "b8c6",
   "b6a7",
   "c6a7"
  ],
  "sanLine": [
   "Qa7+",
   "Qb6",
   "Nxc6",
   "Qxa7",
   "Nxa7"
  ],
  "finalType": "major_win",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a8a7",
  "bestMoveSan": "Qa7+",
  "solutionMoves": [
   "a8a7",
   "b8c6",
   "c6a7"
  ],
  "replyMoves": [
   "d8b6",
   "b6a7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "qn1Q4/5pkp/2R1p1p1/8/5P1P/6P1/PP6/6K1 b - - 2 42",
   "line": [
    "a8a7",
    "d8b6",
    "b8c6",
    "b6a7",
    "c6a7"
   ],
   "finalFen": "8/n4pkp/4p1p1/8/5P1P/6P1/PP6/6K1 w - - 0 45",
   "kind": "material",
   "finalSan": "Nxa7",
   "gain": 5,
   "checkedReplies": 12,
   "checkedAlternatives": 16,
   "explanation": "Nxa7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "e5",
   "alternativeLine": [
    "e5",
    "Qc5",
    "Nd8",
    "Qxe5+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -874
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "qn1Q4/5pkp/2R1p1p1/8/5P1P/6P1/PP6/6K1 b - - 2 42",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "a8a7",
   "d8b6",
   "b8c6",
   "b6a7",
   "c6a7"
  ],
  "evalBefore": 305,
  "publishedAt": 1795458275574
 },
 {
  "id": "hgr_6k1p1r3q13Qp1b13p43P1P2P5P16K17Rw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/p1r3q1/3Qp1b1/3p4/3P1P2/P5P1/6K1/7R w - - 2 46",
  "sideToMove": "w",
  "line": [
   "d6d8",
   "g7f8",
   "h1h8",
   "g8h8",
   "d8f8"
  ],
  "sanLine": [
   "Qd8+",
   "Qf8",
   "Rh8+",
   "Kxh8",
   "Qxf8+"
  ],
  "finalType": "skewer",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d6d8",
  "bestMoveSan": "Qd8+",
  "solutionMoves": [
   "d6d8",
   "h1h8",
   "d8f8"
  ],
  "replyMoves": [
   "g7f8",
   "g8h8"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/p1r3q1/3Qp1b1/3p4/3P1P2/P5P1/6K1/7R w - - 2 46",
   "line": [
    "d6d8",
    "g7f8",
    "h1h8",
    "g8h8",
    "d8f8"
   ],
   "finalFen": "5Q1k/p1r5/4p1b1/3p4/3P1P2/P5P1/6K1/8 b - - 0 48",
   "kind": "material",
   "finalSan": "Qxf8+",
   "gain": 4,
   "checkedReplies": 1,
   "checkedAlternatives": 22,
   "explanation": "Qxf8+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qxc7",
   "alternativeLine": [
    "Qxc7",
    "Qxa3",
    "Qc8+",
    "Kg7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -348
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "h1h8",
     "replyUci": "g8h8",
     "square": "h8",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 661
    }
   ]
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rh8+): La torre a h8 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Qxf8+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/p1r3q1/3Qp1b1/3p4/3P1P2/P5P1/6K1/7R w - - 2 46",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "d6d8",
   "g7f8",
   "h1h8",
   "g8h8",
   "d8f8"
  ],
  "evalBefore": 536,
  "publishedAt": 1795458001127
 },
 {
  "id": "hgr_3kr3R6Q1p1p1R22r52p3n12P3PKPP4P13q4b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3kr3/R6Q/1p1p1R2/2r5/2p3n1/2P3PK/PP4P1/3q4 b - - 4 37",
  "sideToMove": "b",
  "line": [
   "g4f2",
   "f6f2",
   "c5h5",
   "h7h5",
   "d1h5"
  ],
  "sanLine": [
   "Nf2+",
   "Rxf2",
   "Rh5+",
   "Qxh5",
   "Qxh5#"
  ],
  "finalType": "mate",
  "difficulty": 76,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g4f2",
  "bestMoveSan": "Nf2+",
  "solutionMoves": [
   "g4f2",
   "c5h5",
   "d1h5"
  ],
  "replyMoves": [
   "f6f2",
   "h7h5"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3kr3/R6Q/1p1p1R2/2r5/2p3n1/2P3PK/PP4P1/3q4 b - - 4 37",
   "line": [
    "g4f2",
    "f6f2",
    "c5h5",
    "h7h5",
    "d1h5"
   ],
   "finalFen": "3kr3/R7/1p1p4/7q/2p5/2P3PK/PP3RP1/8 w - - 0 40",
   "kind": "mate",
   "finalSan": "Qxh5#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 30,
   "explanation": "Qxh5# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 30 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Qh1+",
   "alternativeLine": [
    "Qh1+",
    "Kg4",
    "Re4+",
    "Kf3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -169
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "n",
     "offerUci": "g4f2",
     "replyUci": "f6f2",
     "square": "f2",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "mate",
     "continuationType": "mate",
     "continuationEval": 2
    },
    {
     "step": 2,
     "offered": "r",
     "offerUci": "c5h5",
     "replyUci": "h7h5",
     "square": "h5",
     "loss": 8,
     "kingInCheck": false,
     "checkedDefenses": 1,
     "compensationKind": "mate",
     "continuationType": "mate",
     "continuationEval": 1
    }
   ]
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3kr3/R6Q/1p1p1R2/2r5/2p3n1/2P3PK/PP4P1/3q4 b - - 4 37",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 76,
  "ratingEstimate": null,
  "pv": [
   "g4f2",
   "f6f2",
   "c5h5",
   "h7h5",
   "d1h5"
  ],
  "evalBefore": 9960,
  "publishedAt": 1795391251947
 },
 {
  "id": "hgr_84Q2p6pk5p23Nn31P2P1PKP4q1P8b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/4Q2p/6pk/5p2/3Nn3/1P2P1PK/P4q1P/8 b - - 6 37",
  "sideToMove": "b",
  "line": [
   "f2f1",
   "h3h4",
   "g6g5",
   "e7g5",
   "e4g5"
  ],
  "sanLine": [
   "Qf1+",
   "Kh4",
   "g5+",
   "Qxg5+",
   "Nxg5"
  ],
  "finalType": "major_win",
  "difficulty": 31,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f2f1",
  "bestMoveSan": "Qf1+",
  "solutionMoves": [
   "f2f1",
   "g6g5",
   "e4g5"
  ],
  "replyMoves": [
   "h3h4",
   "e7g5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/4Q2p/6pk/5p2/3Nn3/1P2P1PK/P4q1P/8 b - - 6 37",
   "line": [
    "f2f1",
    "h3h4",
    "g6g5",
    "e7g5",
    "e4g5"
   ],
   "finalFen": "8/7p/7k/5pn1/3N3K/1P2P1P1/P6P/5q2 w - - 0 40",
   "kind": "material",
   "finalSan": "Nxg5",
   "gain": 7,
   "checkedReplies": 13,
   "checkedAlternatives": 0,
   "explanation": "Nxg5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 7 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 8 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/4Q2p/6pk/5p2/3Nn3/1P2P1PK/P4q1P/8 b - - 6 37",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 31,
  "ratingEstimate": null,
  "pv": [
   "f2f1",
   "h3h4",
   "g6g5",
   "e7g5",
   "e4g5"
  ],
  "evalBefore": 9930,
  "publishedAt": 1795391235703
 },
 {
  "id": "hgr_r7pp1k1p23Np1pr4q36R18PP3PP13R2K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r7/pp1k1p2/3Np1pr/4q3/6R1/8/PP3PP1/3R2K1 w - - 0 26",
  "sideToMove": "w",
  "line": [
   "d6f7",
   "e5d5",
   "d1d5",
   "e6d5",
   "f7h6"
  ],
  "sanLine": [
   "Nxf7+",
   "Qd5",
   "Rxd5+",
   "exd5",
   "Nxh6"
  ],
  "finalType": "fork",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d6f7",
  "bestMoveSan": "Nxf7+",
  "solutionMoves": [
   "d6f7",
   "d1d5",
   "f7h6"
  ],
  "replyMoves": [
   "e5d5",
   "e6d5"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r7/pp1k1p2/3Np1pr/4q3/6R1/8/PP3PP1/3R2K1 w - - 0 26",
   "line": [
    "d6f7",
    "e5d5",
    "d1d5",
    "e6d5",
    "f7h6"
   ],
   "finalFen": "r7/pp1k4/6pN/3p4/6R1/8/PP3PP1/6K1 b - - 0 28",
   "kind": "material",
   "finalSan": "Nxh6",
   "gain": 10,
   "checkedReplies": 21,
   "checkedAlternatives": 23,
   "explanation": "Nxh6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 10 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rb4",
   "alternativeLine": [
    "Rb4",
    "Rh5",
    "g4",
    "Rh4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -159
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Primera jugada (Nxf7+): El cavall a f7 ataca alhora la torre i la dama. La jugada final (Nxh6) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r7/pp1k1p2/3Np1pr/4q3/6R1/8/PP3PP1/3R2K1 w - - 0 26",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "d6f7",
   "e5d5",
   "d1d5",
   "e6d5",
   "f7h6"
  ],
  "evalBefore": 560,
  "publishedAt": 1795390945079
 },
 {
  "fen": "3r1r2/pp2NpQ1/3p1Np1/6n1/q3P2k/P7/1PP5/2KR1R2 w - - 2 35",
  "solutionMoves": [
   "g7h6",
   "h6g5",
   "f1h1"
  ],
  "replyMoves": [
   "h4g3",
   "g3h3"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3r1r2/pp2NpQ1/3p1Np1/6n1/q3P2k/P7/1PP5/2KR1R2 w - - 2 35",
   "line": [
    "g7h6",
    "h4g3",
    "h6g5",
    "g3h3",
    "f1h1"
   ],
   "finalFen": "3r1r2/pp2Np2/3p1Np1/6Q1/q3P3/P6k/1PP5/2KR3R b - - 2 37",
   "kind": "mate",
   "finalSan": "Rh1#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 39,
   "explanation": "Rh1# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 3037
  },
  "id": "hgr_3r1r2pp2NpQ13p1Np16n1q3P2kP71PP52KR1R2w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g7h6",
   "h4g3",
   "h6g5",
   "g3h3",
   "f1h1"
  ],
  "sanLine": [
   "Qh6+",
   "Kg3",
   "Qxg5+",
   "Kh3",
   "Rh1#"
  ],
  "bestMove": "g7h6",
  "bestMoveSan": "Qh6+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3r1r2/pp2NpQ1/3p1Np1/6n1/q3P2k/P7/1PP5/2KR1R2 w - - 2 35",
  "sourceMoveNumber": 35,
  "adaptationNote": null,
  "pv": [
   "g7h6",
   "h4g3",
   "h6g5",
   "g3h3",
   "f1h1"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795377262451
 },
 {
  "fen": "6k1/2p2p1Q/3b4/p6p/PpRNb1Bq/4P3/1P5r/R4K2 b - - 2 32",
  "solutionMoves": [
   "e4h7",
   "h7c2",
   "h4f2"
  ],
  "replyMoves": [
   "c4c2",
   "d4b5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6k1/2p2p1Q/3b4/p6p/PpRNb1Bq/4P3/1P5r/R4K2 b - - 2 32",
   "line": [
    "e4h7",
    "c4c2",
    "h7c2",
    "d4b5",
    "h4f2"
   ],
   "finalFen": "6k1/2p2p2/3b4/pN5p/Pp4B1/4P3/1Pb2q1r/R4K2 w - - 2 35",
   "kind": "mate",
   "finalSan": "Qf2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 2,
   "explanation": "Qf2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 1886
  },
  "id": "hgr_6k12p2p1Q3b4p6pPpRNb1Bq4P31P5rR4K2b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "e4h7",
   "c4c2",
   "h7c2",
   "d4b5",
   "h4f2"
  ],
  "sanLine": [
   "Bxh7",
   "Rc2",
   "Bxc2",
   "Nb5",
   "Qf2#"
  ],
  "bestMove": "e4h7",
  "bestMoveSan": "Bxh7",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6k1/2p2p1Q/3b4/p6p/PpRNb1Bq/4P3/1P5r/R4K2 b - - 2 32",
  "sourceMoveNumber": 32,
  "adaptationNote": null,
  "pv": [
   "e4h7",
   "c4c2",
   "h7c2",
   "d4b5",
   "h4f2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795377261952
 },
 {
  "id": "hgr_7k5p1rp3p2BPp2P33p41P5K6Q18b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7k/5p1r/p3p2B/Pp2P3/3p4/1P5K/6Q1/8 b - - 2 48",
  "sideToMove": "b",
  "line": [
   "h7h6",
   "h3g4",
   "h6g6",
   "g4f3",
   "g6g2"
  ],
  "sanLine": [
   "Rxh6+",
   "Kg4",
   "Rg6+",
   "Kf3",
   "Rxg2"
  ],
  "finalType": "skewer",
  "difficulty": 39,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h7h6",
  "bestMoveSan": "Rxh6+",
  "solutionMoves": [
   "h7h6",
   "h6g6",
   "g6g2"
  ],
  "replyMoves": [
   "h3g4",
   "g4f3"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7k/5p1r/p3p2B/Pp2P3/3p4/1P5K/6Q1/8 b - - 2 48",
   "line": [
    "h7h6",
    "h3g4",
    "h6g6",
    "g4f3",
    "g6g2"
   ],
   "finalFen": "7k/5p2/p3p3/Pp2P3/3p4/1P3K2/6r1/8 w - - 0 51",
   "kind": "material",
   "finalSan": "Rxg2",
   "gain": 7,
   "checkedReplies": 4,
   "checkedAlternatives": 14,
   "explanation": "Rxg2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 7 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kg7",
   "alternativeLine": [
    "Kg7",
    "Qd2",
    "Rh6",
    "Kg4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -483
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rg6+): La torre a g6 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Rxg2) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7k/5p1r/p3p2B/Pp2P3/3p4/1P5K/6Q1/8 b - - 2 48",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 39,
  "ratingEstimate": null,
  "pv": [
   "h7h6",
   "h3g4",
   "h6g6",
   "g4f3",
   "g6g2"
  ],
  "evalBefore": 543,
  "publishedAt": 1795358378141
 },
 {
  "id": "hgr_6rk1p3Rp15NQp6n11p2P2P3P46PK4q3w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6rk/1p3Rp1/5NQp/6n1/1p2P2P/3P4/6PK/4q3 w - - 2 36",
  "sideToMove": "w",
  "line": [
   "g6g7",
   "g8g7",
   "f7f8",
   "g7g8",
   "f8g8"
  ],
  "sanLine": [
   "Qxg7+",
   "Rxg7",
   "Rf8+",
   "Rg8",
   "Rxg8#"
  ],
  "finalType": "mate",
  "difficulty": 64,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g6g7",
  "bestMoveSan": "Qxg7+",
  "solutionMoves": [
   "g6g7",
   "f7f8",
   "f8g8"
  ],
  "replyMoves": [
   "g8g7",
   "g7g8"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6rk/1p3Rp1/5NQp/6n1/1p2P2P/3P4/6PK/4q3 w - - 2 36",
   "line": [
    "g6g7",
    "g8g7",
    "f7f8",
    "g7g8",
    "f8g8"
   ],
   "finalFen": "6Rk/1p6/5N1p/6n1/1p2P2P/3P4/6PK/4q3 b - - 0 38",
   "kind": "mate",
   "finalSan": "Rxg8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 19,
   "explanation": "Rxg8# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 19 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Nxg8",
   "alternativeLine": [
    "Nxg8",
    "Qxh4+",
    "Kg1",
    "Qe1+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -675
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "q",
     "offerUci": "g6g7",
     "replyUci": "g8g7",
     "square": "g7",
     "loss": 8,
     "kingInCheck": false,
     "checkedDefenses": 1,
     "compensationKind": "mate",
     "continuationType": "mate",
     "continuationEval": 2
    }
   ]
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "fork",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6rk/1p3Rp1/5NQp/6n1/1p2P2P/3P4/6PK/4q3 w - - 2 36",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 64,
  "ratingEstimate": null,
  "pv": [
   "g6g7",
   "g8g7",
   "f7f8",
   "g7g8",
   "f8g8"
  ],
  "evalBefore": 9970,
  "publishedAt": 1795358371374
 },
 {
  "id": "hgr_3r2k16p1p2N3p5p21Pn5P2R1P1P2r3P13R2K1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3r2k1/6p1/p2N3p/5p2/1Pn5/P2R1P1P/2r3P1/3R2K1 b - - 3 35",
  "sideToMove": "b",
  "line": [
   "c4b2",
   "d3d2",
   "b2d1",
   "d2c2",
   "d8d6"
  ],
  "sanLine": [
   "Nb2",
   "R3d2",
   "Nxd1",
   "Rxc2",
   "Rxd6"
  ],
  "finalType": "major_win",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c4b2",
  "bestMoveSan": "Nb2",
  "solutionMoves": [
   "c4b2",
   "b2d1",
   "d8d6"
  ],
  "replyMoves": [
   "d3d2",
   "d2c2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3r2k1/6p1/p2N3p/5p2/1Pn5/P2R1P1P/2r3P1/3R2K1 b - - 3 35",
   "line": [
    "c4b2",
    "d3d2",
    "b2d1",
    "d2c2",
    "d8d6"
   ],
   "finalFen": "6k1/6p1/p2r3p/5p2/1P6/P4P1P/2R3P1/3n2K1 w - - 0 38",
   "kind": "material",
   "finalSan": "Rxd6",
   "gain": 3,
   "checkedReplies": 21,
   "checkedAlternatives": 18,
   "explanation": "Rxd6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "f4",
   "alternativeLine": [
    "f4",
    "Rc6",
    "Ra8",
    "Ne4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -286
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3r2k1/6p1/p2N3p/5p2/1Pn5/P2R1P1P/2r3P1/3R2K1 b - - 3 35",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "c4b2",
   "d3d2",
   "b2d1",
   "d2c2",
   "d8d6"
  ],
  "evalBefore": 349,
  "publishedAt": 1795358329565
 },
 {
  "id": "hgr_r1b3R11pk2p1pp1nb43pBB281P2P32QN1q21K6w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1b3R1/1pk2p1p/p1nb4/3pBB2/8/1P2P3/2QN1q2/1K6 w - - 4 28",
  "sideToMove": "w",
  "line": [
   "e5d6",
   "c7d6",
   "d2e4",
   "d5e4",
   "c2f2"
  ],
  "sanLine": [
   "Bxd6+",
   "Kxd6",
   "Ne4+",
   "dxe4",
   "Qxf2"
  ],
  "finalType": "fork",
  "difficulty": 57,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e5d6",
  "bestMoveSan": "Bxd6+",
  "solutionMoves": [
   "e5d6",
   "d2e4",
   "c2f2"
  ],
  "replyMoves": [
   "c7d6",
   "d5e4"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1b3R1/1pk2p1p/p1nb4/3pBB2/8/1P2P3/2QN1q2/1K6 w - - 4 28",
   "line": [
    "e5d6",
    "c7d6",
    "d2e4",
    "d5e4",
    "c2f2"
   ],
   "finalFen": "r1b3R1/1p3p1p/p1nk4/5B2/4p3/1P2P3/5Q2/1K6 b - - 0 30",
   "kind": "material",
   "finalSan": "Qxf2",
   "gain": 3,
   "checkedReplies": 24,
   "checkedAlternatives": 37,
   "explanation": "Qxf2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rd8+",
   "alternativeLine": [
    "Rd8+",
    "Nxd8",
    "Qxf2",
    "Bxf5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 26
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "n",
     "offerUci": "d2e4",
     "replyUci": "d5e4",
     "square": "e4",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 668
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Ne4+): El cavall a e4 ataca alhora el rei i la dama. La jugada final (Qxf2) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1b3R1/1pk2p1p/p1nb4/3pBB2/8/1P2P3/2QN1q2/1K6 w - - 4 28",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 57,
  "ratingEstimate": null,
  "pv": [
   "e5d6",
   "c7d6",
   "d2e4",
   "d5e4",
   "c2f2"
  ],
  "evalBefore": 516,
  "publishedAt": 1795303383740
 },
 {
  "id": "hgr_3q2k1RRr4pp1r1ppp13p43p1Q22P4PP4PP16K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3q2k1/RRr4p/p1r1ppp1/3p4/3p1Q2/2P4P/P4PP1/6K1 w - - 0 28",
  "sideToMove": "w",
  "line": [
   "b7c7",
   "c6c7",
   "f4c7",
   "d8c7",
   "a7c7"
  ],
  "sanLine": [
   "Rxc7",
   "Rxc7",
   "Qxc7",
   "Qxc7",
   "Rxc7"
  ],
  "finalType": "major_win",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b7c7",
  "bestMoveSan": "Rxc7",
  "solutionMoves": [
   "b7c7",
   "f4c7",
   "a7c7"
  ],
  "replyMoves": [
   "c6c7",
   "d8c7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3q2k1/RRr4p/p1r1ppp1/3p4/3p1Q2/2P4P/P4PP1/6K1 w - - 0 28",
   "line": [
    "b7c7",
    "c6c7",
    "f4c7",
    "d8c7",
    "a7c7"
   ],
   "finalFen": "6k1/2R4p/p3ppp1/3p4/3p4/2P4P/P4PP1/6K1 b - - 0 30",
   "kind": "material",
   "finalSan": "Rxc7",
   "gain": 4,
   "checkedReplies": 10,
   "checkedAlternatives": 14,
   "explanation": "Rxc7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ra8+",
   "alternativeLine": [
    "Ra8+",
    "Kg7",
    "cxd4",
    "e5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -636
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "f4c7",
     "replyUci": "d8c7",
     "square": "c7",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 584
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3q2k1/RRr4p/p1r1ppp1/3p4/3p1Q2/2P4P/P4PP1/6K1 w - - 0 28",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "b7c7",
   "c6c7",
   "f4c7",
   "d8c7",
   "a7c7"
  ],
  "evalBefore": 513,
  "publishedAt": 1795303271560
 },
 {
  "id": "hgr_r1b1kb1r8p1P1p1n11N2qpBp3Qp1p18PP3PPPR3N",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1b1kb1r/8/p1P1p1n1/1N2qpBp/3Qp1p1/8/PP3PPP/R3NRK1 w kq - 8 21",
  "sideToMove": "w",
  "line": [
   "d4e5",
   "g6e5",
   "b5c7",
   "e8f7",
   "c7a8"
  ],
  "sanLine": [
   "Qxe5",
   "Nxe5",
   "Nc7+",
   "Kf7",
   "Nxa8"
  ],
  "finalType": "fork",
  "difficulty": 37,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d4e5",
  "bestMoveSan": "Qxe5",
  "solutionMoves": [
   "d4e5",
   "b5c7",
   "c7a8"
  ],
  "replyMoves": [
   "g6e5",
   "e8f7"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1b1kb1r/8/p1P1p1n1/1N2qpBp/3Qp1p1/8/PP3PPP/R3NRK1 w kq - 8 21",
   "line": [
    "d4e5",
    "g6e5",
    "b5c7",
    "e8f7",
    "c7a8"
   ],
   "finalFen": "N1b2b1r/5k2/p1P1p3/4npBp/4p1p1/8/PP3PPP/R3NRK1 b - - 0 23",
   "kind": "material",
   "finalSan": "Nxa8",
   "gain": 4,
   "checkedReplies": 27,
   "checkedAlternatives": 30,
   "explanation": "Nxa8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bf4",
   "alternativeLine": [
    "Bf4",
    "Ng6",
    "Nxa8",
    "Nxf4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 42
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nc7+): El cavall a c7 ataca alhora el rei i la torre. La jugada final (Nxa8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1b1kb1r/8/p1P1p1n1/1N2qpBp/3Qp1p1/8/PP3PPP/R3NRK1 w kq - 8 21",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 37,
  "ratingEstimate": null,
  "pv": [
   "d4e5",
   "g6e5",
   "b5c7",
   "e8f7",
   "c7a8"
  ],
  "evalBefore": 516,
  "publishedAt": 1795303240052
 },
 {
  "fen": "6k1/4b1pp/4p3/1q4P1/4pQ2/5rP1/1P6/4K3 b - - 3 36",
  "solutionMoves": [
   "b5f1",
   "f3d3",
   "f1d1"
  ],
  "replyMoves": [
   "e1d2",
   "d2c2"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6k1/4b1pp/4p3/1q4P1/4pQ2/5rP1/1P6/4K3 b - - 3 36",
   "line": [
    "b5f1",
    "e1d2",
    "f3d3",
    "d2c2",
    "f1d1"
   ],
   "finalFen": "6k1/4b1pp/4p3/6P1/4pQ2/3r2P1/1PK5/3q4 w - - 8 39",
   "kind": "mate",
   "finalSan": "Qd1#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 43,
   "explanation": "Qd1# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 7990
  },
  "id": "hgr_6k14b1pp4p31q4P14pQ25rP11P64K3b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "b5f1",
   "e1d2",
   "f3d3",
   "d2c2",
   "f1d1"
  ],
  "sanLine": [
   "Qf1+",
   "Kd2",
   "Rd3+",
   "Kc2",
   "Qd1#"
  ],
  "bestMove": "b5f1",
  "bestMoveSan": "Qf1+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6k1/4b1pp/4p3/1q4P1/4pQ2/5rP1/1P6/4K3 b - - 3 36",
  "sourceMoveNumber": 36,
  "adaptationNote": null,
  "pv": [
   "b5f1",
   "e1d2",
   "f3d3",
   "d2c2",
   "f1d1"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795289566902
 },
 {
  "fen": "8/1rR4R/k1p5/p7/P1pB4/5b2/1P5P/6K1 w - - 2 43",
  "solutionMoves": [
   "d4c5",
   "h7c7",
   "c7a7"
  ],
  "replyMoves": [
   "b7c7",
   "c4c3"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/1rR4R/k1p5/p7/P1pB4/5b2/1P5P/6K1 w - - 2 43",
   "line": [
    "d4c5",
    "b7c7",
    "h7c7",
    "c4c3",
    "c7a7"
   ],
   "finalFen": "8/R7/k1p5/p1B5/P7/2p2b2/1P5P/6K1 b - - 1 45",
   "kind": "mate",
   "finalSan": "Ra7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 31,
   "explanation": "Ra7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 6455
  },
  "id": "hgr_81rR4Rk1p5p7P1pB45b21P5P6K1w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "d4c5",
   "b7c7",
   "h7c7",
   "c4c3",
   "c7a7"
  ],
  "sanLine": [
   "Bc5",
   "Rxc7",
   "Rxc7",
   "c3",
   "Ra7#"
  ],
  "bestMove": "d4c5",
  "bestMoveSan": "Bc5",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/1rR4R/k1p5/p7/P1pB4/5b2/1P5P/6K1 w - - 2 43",
  "sourceMoveNumber": 43,
  "adaptationNote": null,
  "pv": [
   "d4c5",
   "b7c7",
   "h7c7",
   "c4c3",
   "c7a7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795289294423
 },
 {
  "id": "hgr_1r1qnrk1pp1bppbp3p2p12pPP3PnP1QP22N2N1P1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1r1qnrk1/pp1bppbp/3p2p1/2pPP3/PnP1QP2/2N2N1P/1P2B1P1/R1B2RK1 b - - 4 17",
  "sideToMove": "b",
  "line": [
   "d7f5",
   "e4e3",
   "b4c2",
   "e3d2",
   "c2a1"
  ],
  "sanLine": [
   "Bf5",
   "Qe3",
   "Nc2",
   "Qd2",
   "Nxa1"
  ],
  "finalType": "fork",
  "difficulty": 59,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d7f5",
  "bestMoveSan": "Bf5",
  "solutionMoves": [
   "d7f5",
   "b4c2",
   "c2a1"
  ],
  "replyMoves": [
   "e4e3",
   "e3d2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1r1qnrk1/pp1bppbp/3p2p1/2pPP3/PnP1QP2/2N2N1P/1P2B1P1/R1B2RK1 b - - 4 17",
   "line": [
    "d7f5",
    "e4e3",
    "b4c2",
    "e3d2",
    "c2a1"
   ],
   "finalFen": "1r1qnrk1/pp2ppbp/3p2p1/2pPPb2/P1P2P2/2N2N1P/1P1QB1P1/n1B2RK1 w - - 0 20",
   "kind": "material",
   "finalSan": "Nxa1",
   "gain": 4,
   "checkedReplies": 32,
   "checkedAlternatives": 36,
   "explanation": "Nxa1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "dxe5",
   "alternativeLine": [
    "dxe5",
    "Ra2",
    "exf4",
    "Qxf4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 196
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 1,
     "offered": "b",
     "offerUci": "d7f5",
     "replyUci": "e4e3",
     "captureUci": "e4f5",
     "acceptedFen": "1r1qnrk1/pp2ppbp/3p2p1/2pPPQ2/PnP2P2/2N2N1P/1P2B1P1/R1B2RK1 b - - 0 18",
     "square": "f5",
     "loss": 3,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 551
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nc2): El cavall a c2 ataca alhora la dama i la torre. La jugada final (Nxa1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1r1qnrk1/pp1bppbp/3p2p1/2pPP3/PnP1QP2/2N2N1P/1P2B1P1/R1B2RK1 b - - 4 17",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 59,
  "ratingEstimate": null,
  "pv": [
   "d7f5",
   "e4e3",
   "b4c2",
   "e3d2",
   "c2a1"
  ],
  "evalBefore": 378,
  "publishedAt": 1795272676374
 },
 {
  "id": "hgr_84n2B4kp1P4p34P385K28w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/4n2B/4kp1P/4p3/4P3/8/5K2/8 w - - 1 57",
  "sideToMove": "w",
  "line": [
   "h7g8",
   "e7g8",
   "h6h7",
   "g8e7",
   "h7h8q"
  ],
  "sanLine": [
   "Bg8+",
   "Nxg8",
   "h7",
   "Ne7",
   "h8=Q"
  ],
  "finalType": "promotion",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h7g8",
  "bestMoveSan": "Bg8+",
  "solutionMoves": [
   "h7g8",
   "h6h7",
   "h7h8q"
  ],
  "replyMoves": [
   "e7g8",
   "g8e7"
  ],
  "theme": "promotion",
  "tacticKind": "promoció",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/4n2B/4kp1P/4p3/4P3/8/5K2/8 w - - 1 57",
   "line": [
    "h7g8",
    "e7g8",
    "h6h7",
    "g8e7",
    "h7h8q"
   ],
   "finalFen": "7Q/4n3/4kp2/4p3/4P3/8/5K2/8 b - - 0 59",
   "kind": "promotion",
   "finalSan": "h8=Q",
   "gain": 5,
   "checkedReplies": 10,
   "checkedAlternatives": 11,
   "explanation": "h8=Q culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "h8=R",
   "alternativeLine": [
    "h8=R",
    "f5",
    "Rh6+",
    "Kf7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 10
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "b",
     "offerUci": "h7g8",
     "replyUci": "e7g8",
     "square": "g8",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "promotion",
     "continuationType": "cp",
     "continuationEval": 643
    }
   ]
  },
  "finalMotif": "promotion",
  "finalMotifs": [
   "promotion",
   "major_win"
  ],
  "finalMotifLabel": "promoció",
  "finalMotifReason": "La jugada final corona un peó a h8.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/4n2B/4kp1P/4p3/4P3/8/5K2/8 w - - 1 57",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "h7g8",
   "e7g8",
   "h6h7",
   "g8e7",
   "h7h8q"
  ],
  "evalBefore": 585,
  "publishedAt": 1795272470310
 },
 {
  "id": "hgr_1N6p71p2k382P1bp2PP2b33R3P2K5b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1N6/p7/1p2k3/8/2P1bp2/PP2b3/3R3P/2K5 b - - 0 42",
  "sideToMove": "b",
  "line": [
   "f4f3",
   "c1d1",
   "f3f2",
   "d2f2",
   "e3f2"
  ],
  "sanLine": [
   "f3",
   "Kd1",
   "f2",
   "Rxf2",
   "Bxf2"
  ],
  "finalType": "major_win",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f4f3",
  "bestMoveSan": "f3",
  "solutionMoves": [
   "f4f3",
   "f3f2",
   "e3f2"
  ],
  "replyMoves": [
   "c1d1",
   "d2f2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1N6/p7/1p2k3/8/2P1bp2/PP2b3/3R3P/2K5 b - - 0 42",
   "line": [
    "f4f3",
    "c1d1",
    "f3f2",
    "d2f2",
    "e3f2"
   ],
   "finalFen": "1N6/p7/1p2k3/8/2P1b3/PP6/5b1P/3K4 w - - 0 45",
   "kind": "material",
   "finalSan": "Bxf2",
   "gain": 4,
   "checkedReplies": 11,
   "checkedAlternatives": 26,
   "explanation": "Bxf2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ke5",
   "alternativeLine": [
    "Ke5",
    "Rf7",
    "Kd4",
    "Ke2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -403
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1N6/p7/1p2k3/8/2P1bp2/PP2b3/3R3P/2K5 b - - 0 42",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "f4f3",
   "c1d1",
   "f3f2",
   "d2f2",
   "e3f2"
  ],
  "evalBefore": 437,
  "publishedAt": 1795272299745
 },
 {
  "id": "hgr_k72r52b53p1Q1p3q47P6P11R5Kw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "k7/2r5/2b5/3p1Q1p/3q4/7P/6P1/1R5K w - - 19 60",
  "sideToMove": "w",
  "line": [
   "f5f8",
   "a8a7",
   "f8b8",
   "a7a6",
   "b8c7"
  ],
  "sanLine": [
   "Qf8+",
   "Ka7",
   "Qb8+",
   "Ka6",
   "Qxc7"
  ],
  "finalType": "fork",
  "difficulty": 37,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f5f8",
  "bestMoveSan": "Qf8+",
  "solutionMoves": [
   "f5f8",
   "f8b8",
   "b8c7"
  ],
  "replyMoves": [
   "a8a7",
   "a7a6"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "k7/2r5/2b5/3p1Q1p/3q4/7P/6P1/1R5K w - - 19 60",
   "line": [
    "f5f8",
    "a8a7",
    "f8b8",
    "a7a6",
    "b8c7"
   ],
   "finalFen": "8/2Q5/k1b5/3p3p/3q4/7P/6P1/1R5K b - - 0 62",
   "kind": "material",
   "finalSan": "Qxc7",
   "gain": 5,
   "checkedReplies": 30,
   "checkedAlternatives": 30,
   "explanation": "Qxc7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rc1",
   "alternativeLine": [
    "Rc1",
    "Qg7",
    "Kh2",
    "h4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -10
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qb8+): La dama a b8 ataca alhora la torre i el rei. La jugada final (Qxc7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "k7/2r5/2b5/3p1Q1p/3q4/7P/6P1/1R5K w - - 19 60",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 37,
  "ratingEstimate": null,
  "pv": [
   "f5f8",
   "a8a7",
   "f8b8",
   "a7a6",
   "b8c7"
  ],
  "evalBefore": 670,
  "publishedAt": 1795219875659
 },
 {
  "id": "hgr_81b4q186k12rP4p2Q44p1P15RK1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/1b4q1/8/6k1/2rP4/p2Q4/4p1P1/5RK1 w - - 2 52",
  "sideToMove": "w",
  "line": [
   "f1f5",
   "g5g6",
   "f5f4",
   "b7e4",
   "d3e4"
  ],
  "sanLine": [
   "Rf5+",
   "Kg6",
   "Rf4+",
   "Be4",
   "Qxe4+"
  ],
  "finalType": "discovery",
  "difficulty": 40,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f1f5",
  "bestMoveSan": "Rf5+",
  "solutionMoves": [
   "f1f5",
   "f5f4",
   "d3e4"
  ],
  "replyMoves": [
   "g5g6",
   "b7e4"
  ],
  "theme": "discovery",
  "tacticKind": "descoberta",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/1b4q1/8/6k1/2rP4/p2Q4/4p1P1/5RK1 w - - 2 52",
   "line": [
    "f1f5",
    "g5g6",
    "f5f4",
    "b7e4",
    "d3e4"
   ],
   "finalFen": "8/6q1/6k1/8/2rPQR2/p7/4p1P1/6K1 b - - 0 54",
   "kind": "material",
   "finalSan": "Qxe4+",
   "gain": 3,
   "checkedReplies": 3,
   "checkedAlternatives": 29,
   "explanation": "Qxe4+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rg4+",
   "alternativeLine": [
    "Rg4+",
    "Kf6",
    "Rf4+",
    "Ke7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 683
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "discovery",
  "finalMotifs": [
   "discovery",
   "check"
  ],
  "finalMotifLabel": "descoberta",
  "finalMotifReason": "Segona jugada (Rf4+): En moure a f4 es destapa un escac descobert de la dama. La jugada final (Qxe4+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/1b4q1/8/6k1/2rP4/p2Q4/4p1P1/5RK1 w - - 2 52",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 40,
  "ratingEstimate": null,
  "pv": [
   "f1f5",
   "g5g6",
   "f5f4",
   "b7e4",
   "d3e4"
  ],
  "evalBefore": 9910,
  "publishedAt": 1795219621316
 },
 {
  "id": "hgr_4rrk11N2q1pp882P3p1BQ2P2n4BR1P1R3K2b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4rrk1/1N2q1pp/8/8/2P3p1/BQ2P2n/4BR1P/1R3K2 b - - 0 29",
  "sideToMove": "b",
  "line": [
   "f8f2",
   "f1e1",
   "e7e3",
   "b3e3",
   "e8e3"
  ],
  "sanLine": [
   "Rxf2+",
   "Ke1",
   "Qxe3",
   "Qxe3",
   "Rxe3"
  ],
  "finalType": "fork",
  "difficulty": 56,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f8f2",
  "bestMoveSan": "Rxf2+",
  "solutionMoves": [
   "f8f2",
   "e7e3",
   "e8e3"
  ],
  "replyMoves": [
   "f1e1",
   "b3e3"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4rrk1/1N2q1pp/8/8/2P3p1/BQ2P2n/4BR1P/1R3K2 b - - 0 29",
   "line": [
    "f8f2",
    "f1e1",
    "e7e3",
    "b3e3",
    "e8e3"
   ],
   "finalFen": "6k1/1N4pp/8/8/2P3p1/B3r2n/4Br1P/1R2K3 w - - 0 32",
   "kind": "material",
   "finalSan": "Rxe3",
   "gain": 6,
   "checkedReplies": 22,
   "checkedAlternatives": 29,
   "explanation": "Rxe3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rf1+",
   "alternativeLine": [
    "Rf1+",
    "Kxf1",
    "Rxe3",
    "Bc5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -707
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "e7e3",
     "replyUci": "b3e3",
     "square": "e3",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 650
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "La torre a e3 ataca alhora els dos alfils.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4rrk1/1N2q1pp/8/8/2P3p1/BQ2P2n/4BR1P/1R3K2 b - - 0 29",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 56,
  "ratingEstimate": null,
  "pv": [
   "f8f2",
   "f1e1",
   "e7e3",
   "b3e3",
   "e8e3"
  ],
  "evalBefore": 522,
  "publishedAt": 1795219481512
 },
 {
  "fen": "2k5/4P1p1/3K2P1/p7/8/1PP4p/7P/8 w - - 1 51",
  "solutionMoves": [
   "d6c6",
   "c6b6",
   "e7e8q"
  ],
  "replyMoves": [
   "c8b8",
   "b8c8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2k5/4P1p1/3K2P1/p7/8/1PP4p/7P/8 w - - 1 51",
   "line": [
    "d6c6",
    "c8b8",
    "c6b6",
    "b8c8",
    "e7e8q"
   ],
   "finalFen": "2k1Q3/6p1/1K4P1/p7/8/1PP4p/7P/8 b - - 0 53",
   "kind": "mate",
   "finalSan": "e8=Q#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 10,
   "explanation": "e8=Q# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 2348
  },
  "id": "hgr_2k54P1p13K2P1p781PP4p7P8w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "d6c6",
   "c8b8",
   "c6b6",
   "b8c8",
   "e7e8q"
  ],
  "sanLine": [
   "Kc6",
   "Kb8",
   "Kb6",
   "Kc8",
   "e8=Q#"
  ],
  "bestMove": "d6c6",
  "bestMoveSan": "Kc6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2k5/4P1p1/3K2P1/p7/8/1PP4p/7P/8 w - - 1 51",
  "sourceMoveNumber": 51,
  "adaptationNote": null,
  "pv": [
   "d6c6",
   "c8b8",
   "c6b6",
   "b8c8",
   "e7e8q"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795206769112
 },
 {
  "fen": "5k2/6p1/3KP1P1/p7/8/1PP4p/7P/8 w - - 5 50",
  "solutionMoves": [
   "d6d7",
   "e6e7",
   "e7e8q"
  ],
  "replyMoves": [
   "f8g8",
   "g8h8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "5k2/6p1/3KP1P1/p7/8/1PP4p/7P/8 w - - 5 50",
   "line": [
    "d6d7",
    "f8g8",
    "e6e7",
    "g8h8",
    "e7e8q"
   ],
   "finalFen": "4Q2k/3K2p1/6P1/p7/8/1PP4p/7P/8 b - - 0 52",
   "kind": "mate",
   "finalSan": "e8=Q#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 8,
   "explanation": "e8=Q# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 959
  },
  "id": "hgr_5k26p13KP1P1p781PP4p7P8w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "d6d7",
   "f8g8",
   "e6e7",
   "g8h8",
   "e7e8q"
  ],
  "sanLine": [
   "Kd7",
   "Kg8",
   "e7",
   "Kh8",
   "e8=Q#"
  ],
  "bestMove": "d6d7",
  "bestMoveSan": "Kd7",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "5k2/6p1/3KP1P1/p7/8/1PP4p/7P/8 w - - 5 50",
  "sourceMoveNumber": 50,
  "adaptationNote": null,
  "pv": [
   "d6d7",
   "f8g8",
   "e6e7",
   "g8h8",
   "e7e8q"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795206768915
 },
 {
  "fen": "4k3/4P1p1/3K2P1/2P5/8/1p5p/7P/8 w - - 0 53",
  "solutionMoves": [
   "c5c6",
   "c6c7",
   "c7c8q"
  ],
  "replyMoves": [
   "b3b2",
   "b2b1q"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "4k3/4P1p1/3K2P1/2P5/8/1p5p/7P/8 w - - 0 53",
   "line": [
    "c5c6",
    "b3b2",
    "c6c7",
    "b2b1q",
    "c7c8q"
   ],
   "finalFen": "2Q1k3/4P1p1/3K2P1/8/8/7p/7P/1q6 b - - 0 55",
   "kind": "mate",
   "finalSan": "c8=Q#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 5,
   "explanation": "c8=Q# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 281
  },
  "id": "hgr_4k34P1p13K2P12P581p5p7P8w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "c5c6",
   "b3b2",
   "c6c7",
   "b2b1q",
   "c7c8q"
  ],
  "sanLine": [
   "c6",
   "b2",
   "c7",
   "b1=Q",
   "c8=Q#"
  ],
  "bestMove": "c5c6",
  "bestMoveSan": "c6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "4k3/4P1p1/3K2P1/2P5/8/1p5p/7P/8 w - - 0 53",
  "sourceMoveNumber": 53,
  "adaptationNote": null,
  "pv": [
   "c5c6",
   "b3b2",
   "c6c7",
   "b2b1q",
   "c7c8q"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795206722087
 },
 {
  "id": "hgr_7k1qb3p17p886PKQ6PB7w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7k/1qb3p1/7p/8/8/6PK/Q6P/B7 w - - 6 37",
  "sideToMove": "w",
  "line": [
   "a2f7",
   "b7c8",
   "g3g4",
   "c8g8",
   "f7c7"
  ],
  "sanLine": [
   "Qf7",
   "Qc8+",
   "g4",
   "Qg8",
   "Qxc7"
  ],
  "finalType": "pin",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a2f7",
  "bestMoveSan": "Qf7",
  "solutionMoves": [
   "a2f7",
   "g3g4",
   "f7c7"
  ],
  "replyMoves": [
   "b7c8",
   "c8g8"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7k/1qb3p1/7p/8/8/6PK/Q6P/B7 w - - 6 37",
   "line": [
    "a2f7",
    "b7c8",
    "g3g4",
    "c8g8",
    "f7c7"
   ],
   "finalFen": "6qk/2Q3p1/7p/8/6P1/7K/7P/B7 b - - 0 39",
   "kind": "material",
   "finalSan": "Qxc7",
   "gain": 3,
   "checkedReplies": 15,
   "checkedAlternatives": 28,
   "explanation": "Qxc7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qd7",
   "alternativeLine": [
    "Qd7",
    "Qf8",
    "Qxc7",
    "Qf1+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "Primera jugada (Qf7): La dama a f7 clava l'alfil contra la dama. La jugada final (Qxc7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7k/1qb3p1/7p/8/8/6PK/Q6P/B7 w - - 6 37",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "a2f7",
   "b7c8",
   "g3g4",
   "c8g8",
   "f7c7"
  ],
  "evalBefore": 450,
  "publishedAt": 1795189049287
 },
 {
  "id": "hgr_r2q1rk1p2n1ppp2pbp382PP44QP2PB2BP1PR4RK1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r2q1rk1/p2n1ppp/2pbp3/8/2PP4/4QP2/PB2BP1P/R4RK1 b - - 0 15",
  "sideToMove": "b",
  "line": [
   "d8h4",
   "f3f4",
   "d6f4",
   "e3g3",
   "f4g3"
  ],
  "sanLine": [
   "Qh4",
   "f4",
   "Bxf4",
   "Qg3",
   "Bxg3"
  ],
  "finalType": "major_win",
  "difficulty": 59,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d8h4",
  "bestMoveSan": "Qh4",
  "solutionMoves": [
   "d8h4",
   "d6f4",
   "f4g3"
  ],
  "replyMoves": [
   "f3f4",
   "e3g3"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r2q1rk1/p2n1ppp/2pbp3/8/2PP4/4QP2/PB2BP1P/R4RK1 b - - 0 15",
   "line": [
    "d8h4",
    "f3f4",
    "d6f4",
    "e3g3",
    "f4g3"
   ],
   "finalFen": "r4rk1/p2n1ppp/2p1p3/8/2PP3q/6b1/PB2BP1P/R4RK1 w - - 0 18",
   "kind": "material",
   "finalSan": "Bxg3",
   "gain": 7,
   "checkedReplies": 27,
   "checkedAlternatives": 43,
   "explanation": "Bxg3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 7 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qf6",
   "alternativeLine": [
    "Qf6",
    "Qh3",
    "c5",
    "Rad1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 199
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 2,
     "offered": "b",
     "offerUci": "d6f4",
     "replyUci": "e3g3",
     "captureUci": "e3f4",
     "acceptedFen": "r4rk1/p2n1ppp/2p1p3/8/2PP1Q1q/8/PB2BP1P/R4RK1 b - - 0 17",
     "square": "f4",
     "loss": 2,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 707
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 10 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r2q1rk1/p2n1ppp/2pbp3/8/2PP4/4QP2/PB2BP1P/R4RK1 b - - 0 15",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 59,
  "ratingEstimate": null,
  "pv": [
   "d8h4",
   "f3f4",
   "d6f4",
   "e3g3",
   "f4g3"
  ],
  "evalBefore": 670,
  "publishedAt": 1795188996505
 },
 {
  "id": "hgr_81Q62p52k3pp4P31P61KP2q22B2r2w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/1Q6/2p5/2k3pp/4P3/1P6/1KP2q2/2B2r2 w - - 21 48",
  "sideToMove": "w",
  "line": [
   "c1e3",
   "f2e3",
   "b7a7",
   "c5d6",
   "a7e3"
  ],
  "sanLine": [
   "Be3+",
   "Qxe3",
   "Qa7+",
   "Kd6",
   "Qxe3"
  ],
  "finalType": "skewer",
  "difficulty": 55,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c1e3",
  "bestMoveSan": "Be3+",
  "solutionMoves": [
   "c1e3",
   "b7a7",
   "a7e3"
  ],
  "replyMoves": [
   "f2e3",
   "c5d6"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/1Q6/2p5/2k3pp/4P3/1P6/1KP2q2/2B2r2 w - - 21 48",
   "line": [
    "c1e3",
    "f2e3",
    "b7a7",
    "c5d6",
    "a7e3"
   ],
   "finalFen": "8/8/2pk4/6pp/4P3/1P2Q3/1KP5/5r2 b - - 0 50",
   "kind": "material",
   "finalSan": "Qxe3",
   "gain": 6,
   "checkedReplies": 22,
   "checkedAlternatives": 24,
   "explanation": "Qxe3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qb8+",
   "alternativeLine": [
    "Qb8+",
    "Ke7",
    "Qe5+",
    "Kf7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -684
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "b",
     "offerUci": "c1e3",
     "replyUci": "f2e3",
     "square": "e3",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 721
    }
   ]
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Qa7+): La dama a a7 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Qxe3) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/1Q6/2p5/2k3pp/4P3/1P6/1KP2q2/2B2r2 w - - 21 48",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 55,
  "ratingEstimate": null,
  "pv": [
   "c1e3",
   "f2e3",
   "b7a7",
   "c5d6",
   "a7e3"
  ],
  "evalBefore": 674,
  "publishedAt": 1795188662503
 },
 {
  "id": "hgr_3rR35p1k3p2pp6b13q1nP11Q3P2PR5N7Kb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3rR3/5p1k/3p2pp/6b1/3q1nP1/1Q3P2/PR5N/7K b - - 1 42",
  "sideToMove": "b",
  "line": [
   "d8e8",
   "b3f7",
   "d4g7",
   "f7e8",
   "g7b2"
  ],
  "sanLine": [
   "Rxe8",
   "Qxf7+",
   "Qg7",
   "Qxe8",
   "Qxb2"
  ],
  "finalType": "major_win",
  "difficulty": 56,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d8e8",
  "bestMoveSan": "Rxe8",
  "solutionMoves": [
   "d8e8",
   "d4g7",
   "g7b2"
  ],
  "replyMoves": [
   "b3f7",
   "f7e8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3rR3/5p1k/3p2pp/6b1/3q1nP1/1Q3P2/PR5N/7K b - - 1 42",
   "line": [
    "d8e8",
    "b3f7",
    "d4g7",
    "f7e8",
    "g7b2"
   ],
   "finalFen": "4Q3/7k/3p2pp/6b1/5nP1/5P2/Pq5N/7K w - - 0 45",
   "kind": "material",
   "finalSan": "Qxb2",
   "gain": 3,
   "checkedReplies": 24,
   "checkedAlternatives": 26,
   "explanation": "Qxb2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nd3",
   "alternativeLine": [
    "Nd3",
    "Rb1",
    "Be7",
    "a4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -268
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 2,
     "offered": "q",
     "offerUci": "d4g7",
     "replyUci": "f7e8",
     "captureUci": "f7g7",
     "acceptedFen": "4r3/6Qk/3p2pp/6b1/5nP1/5P2/PR5N/7K b - - 0 44",
     "square": "g7",
     "loss": 5,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 596
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3rR3/5p1k/3p2pp/6b1/3q1nP1/1Q3P2/PR5N/7K b - - 1 42",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 56,
  "ratingEstimate": null,
  "pv": [
   "d8e8",
   "b3f7",
   "d4g7",
   "f7e8",
   "g7b2"
  ],
  "evalBefore": 458,
  "publishedAt": 1795135981769
 },
 {
  "id": "hgr_4r1k15pp12Qp3p6b13q1nP15P2PR5N7Kw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4r1k1/5pp1/2Qp3p/6b1/3q1nP1/5P2/PR5N/7K w - - 0 41",
  "sideToMove": "w",
  "line": [
   "c6e8",
   "g8h7",
   "e8e4",
   "d4e4",
   "f3e4"
  ],
  "sanLine": [
   "Qxe8+",
   "Kh7",
   "Qe4+",
   "Qxe4",
   "fxe4"
  ],
  "finalType": "major_win",
  "difficulty": 54,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c6e8",
  "bestMoveSan": "Qxe8+",
  "solutionMoves": [
   "c6e8",
   "e8e4",
   "f3e4"
  ],
  "replyMoves": [
   "g8h7",
   "d4e4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4r1k1/5pp1/2Qp3p/6b1/3q1nP1/5P2/PR5N/7K w - - 0 41",
   "line": [
    "c6e8",
    "g8h7",
    "e8e4",
    "d4e4",
    "f3e4"
   ],
   "finalFen": "8/5ppk/3p3p/6b1/4PnP1/8/PR5N/7K b - - 0 43",
   "kind": "material",
   "finalSan": "fxe4",
   "gain": 5,
   "checkedReplies": 20,
   "checkedAlternatives": 16,
   "explanation": "fxe4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nf1",
   "alternativeLine": [
    "Nf1",
    "Qxf3+",
    "Kh2",
    "Qxf1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1472
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "e8e4",
     "replyUci": "d4e4",
     "square": "e4",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 394
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4r1k1/5pp1/2Qp3p/6b1/3q1nP1/5P2/PR5N/7K w - - 0 41",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 54,
  "ratingEstimate": null,
  "pv": [
   "c6e8",
   "g8h7",
   "e8e4",
   "d4e4",
   "f3e4"
  ],
  "evalBefore": 382,
  "publishedAt": 1795135978089
 },
 {
  "id": "hgr_8p4p1k1p1p43r1P26R1P71P2r1P15RK1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/p4p1k/1p1p4/3r1P2/6R1/P7/1P2r1P1/5RK1 w - - 1 37",
  "sideToMove": "w",
  "line": [
   "f1f3",
   "e2e1",
   "g1h2",
   "e1e6",
   "f5e6"
  ],
  "sanLine": [
   "Rf3",
   "Re1+",
   "Kh2",
   "Re6",
   "fxe6"
  ],
  "finalType": "major_win",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f1f3",
  "bestMoveSan": "Rf3",
  "solutionMoves": [
   "f1f3",
   "g1h2",
   "f5e6"
  ],
  "replyMoves": [
   "e2e1",
   "e1e6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/p4p1k/1p1p4/3r1P2/6R1/P7/1P2r1P1/5RK1 w - - 1 37",
   "line": [
    "f1f3",
    "e2e1",
    "g1h2",
    "e1e6",
    "f5e6"
   ],
   "finalFen": "8/p4p1k/1p1pP3/3r4/6R1/P4R2/1P4PK/8 b - - 0 39",
   "kind": "material",
   "finalSan": "fxe6",
   "gain": 4,
   "checkedReplies": 19,
   "checkedAlternatives": 30,
   "explanation": "fxe6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "f6",
   "alternativeLine": [
    "f6",
    "Rh5+",
    "Kg1",
    "Kh6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 47
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/p4p1k/1p1p4/3r1P2/6R1/P7/1P2r1P1/5RK1 w - - 1 37",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "f1f3",
   "e2e1",
   "g1h2",
   "e1e6",
   "f5e6"
  ],
  "evalBefore": 798,
  "publishedAt": 1795135798414
 },
 {
  "fen": "6Q1/b4ppk/4p1bp/7r/6N1/5P1q/1N3R2/6K1 b - - 11 47",
  "solutionMoves": [
   "h7g8",
   "g7f6",
   "h3h1"
  ],
  "replyMoves": [
   "g4f6",
   "f3f4"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6Q1/b4ppk/4p1bp/7r/6N1/5P1q/1N3R2/6K1 b - - 11 47",
   "line": [
    "h7g8",
    "g4f6",
    "g7f6",
    "f3f4",
    "h3h1"
   ],
   "finalFen": "6k1/b4p2/4ppbp/7r/5P2/8/1N3R2/6Kq w - - 1 50",
   "kind": "mate",
   "finalSan": "Qh1#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 0,
   "explanation": "Qh1# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 716
  },
  "id": "hgr_6Q1b4ppk4p1bp7r6N15P1q1N3R26K1b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "h7g8",
   "g4f6",
   "g7f6",
   "f3f4",
   "h3h1"
  ],
  "sanLine": [
   "Kxg8",
   "Nf6+",
   "gxf6",
   "f4",
   "Qh1#"
  ],
  "bestMove": "h7g8",
  "bestMoveSan": "Kxg8",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6Q1/b4ppk/4p1bp/7r/6N1/5P1q/1N3R2/6K1 b - - 11 47",
  "sourceMoveNumber": 47,
  "adaptationNote": null,
  "pv": [
   "h7g8",
   "g4f6",
   "g7f6",
   "f3f4",
   "h3h1"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795121555700
 },
 {
  "fen": "7Q/b4ppk/4p1bp/7r/6N1/5P1q/1N3R2/6K1 b - - 11 47",
  "solutionMoves": [
   "h7h8",
   "h3h2",
   "h2f2"
  ],
  "replyMoves": [
   "g4h2",
   "g1f1"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "7Q/b4ppk/4p1bp/7r/6N1/5P1q/1N3R2/6K1 b - - 11 47",
   "line": [
    "h7h8",
    "g4h2",
    "h3h2",
    "g1f1",
    "h2f2"
   ],
   "finalFen": "7k/b4pp1/4p1bp/7r/8/5P2/1N3q2/5K2 w - - 0 50",
   "kind": "mate",
   "finalSan": "Qxf2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 0,
   "explanation": "Qxf2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 1837
  },
  "id": "hgr_7Qb4ppk4p1bp7r6N15P1q1N3R26K1b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "h7h8",
   "g4h2",
   "h3h2",
   "g1f1",
   "h2f2"
  ],
  "sanLine": [
   "Kxh8",
   "Nh2",
   "Qxh2+",
   "Kf1",
   "Qxf2#"
  ],
  "bestMove": "h7h8",
  "bestMoveSan": "Kxh8",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "7Q/b4ppk/4p1bp/7r/6N1/5P1q/1N3R2/6K1 b - - 11 47",
  "sourceMoveNumber": 47,
  "adaptationNote": null,
  "pv": [
   "h7h8",
   "g4h2",
   "h3h2",
   "g1f1",
   "h2f2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795121432041
 },
 {
  "fen": "4k3/2R5/2R5/1p6/rP6/p4P2/P1P2K2/8 w - - 3 40",
  "solutionMoves": [
   "c6h6",
   "c7g7",
   "h6h8"
  ],
  "replyMoves": [
   "e8d8",
   "d8e8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "4k3/2R5/2R5/1p6/rP6/p4P2/P1P2K2/8 w - - 3 40",
   "line": [
    "c6h6",
    "e8d8",
    "c7g7",
    "d8e8",
    "h6h8"
   ],
   "finalFen": "4k2R/6R1/8/1p6/rP6/p4P2/P1P2K2/8 b - - 8 42",
   "kind": "mate",
   "finalSan": "Rh8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 27,
   "explanation": "Rh8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 16694
  },
  "id": "hgr_4k32R52R51p6rP6p4P2P1P2K28w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "c6h6",
   "e8d8",
   "c7g7",
   "d8e8",
   "h6h8"
  ],
  "sanLine": [
   "Rh6",
   "Kd8",
   "Rg7",
   "Ke8",
   "Rh8#"
  ],
  "bestMove": "c6h6",
  "bestMoveSan": "Rh6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "4k3/2R5/2R5/1p6/rP6/p4P2/P1P2K2/8 w - - 3 40",
  "sourceMoveNumber": 40,
  "adaptationNote": null,
  "pv": [
   "c6h6",
   "e8d8",
   "c7g7",
   "d8e8",
   "h6h8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795121314946
 },
 {
  "id": "hgr_82P1kp24N3K5p182r53R48w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/2P1kp2/4N3/K5p1/8/2r5/3R4/8 w - - 7 57",
  "sideToMove": "w",
  "line": [
   "a5b4",
   "c3c6",
   "b4b5",
   "c6c7",
   "e6c7"
  ],
  "sanLine": [
   "Kb4",
   "Rc6",
   "Kb5",
   "Rxc7",
   "Nxc7"
  ],
  "finalType": "major_win",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a5b4",
  "bestMoveSan": "Kb4",
  "solutionMoves": [
   "a5b4",
   "b4b5",
   "e6c7"
  ],
  "replyMoves": [
   "c3c6",
   "c6c7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/2P1kp2/4N3/K5p1/8/2r5/3R4/8 w - - 7 57",
   "line": [
    "a5b4",
    "c3c6",
    "b4b5",
    "c6c7",
    "e6c7"
   ],
   "finalFen": "8/2N1kp2/8/1K4p1/8/8/3R4/8 b - - 0 59",
   "kind": "material",
   "finalSan": "Nxc7",
   "gain": 4,
   "checkedReplies": 5,
   "checkedAlternatives": 26,
   "explanation": "Nxc7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nxg5",
   "alternativeLine": [
    "Nxg5",
    "Rc1",
    "Rf2",
    "f6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -3
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/2P1kp2/4N3/K5p1/8/2r5/3R4/8 w - - 7 57",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "a5b4",
   "c3c6",
   "b4b5",
   "c6c7",
   "e6c7"
  ],
  "evalBefore": 575,
  "publishedAt": 1795103620651
 },
 {
  "id": "hgr_3R4pp3pk14r382Q5P71PP2q1P2K5b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3R4/pp3pk1/4r3/8/2Q5/P7/1PP2q1P/2K5 b - - 4 34",
  "sideToMove": "b",
  "line": [
   "e6e1",
   "d8d1",
   "f2e3",
   "c1b1",
   "e1d1"
  ],
  "sanLine": [
   "Re1+",
   "Rd1",
   "Qe3+",
   "Kb1",
   "Rxd1+"
  ],
  "finalType": "major_win",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e6e1",
  "bestMoveSan": "Re1+",
  "solutionMoves": [
   "e6e1",
   "f2e3",
   "e1d1"
  ],
  "replyMoves": [
   "d8d1",
   "c1b1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3R4/pp3pk1/4r3/8/2Q5/P7/1PP2q1P/2K5 b - - 4 34",
   "line": [
    "e6e1",
    "d8d1",
    "f2e3",
    "c1b1",
    "e1d1"
   ],
   "finalFen": "8/pp3pk1/8/8/2Q5/P3q3/1PP4P/1K1r4 w - - 0 37",
   "kind": "material",
   "finalSan": "Rxd1+",
   "gain": 5,
   "checkedReplies": 1,
   "checkedAlternatives": 40,
   "explanation": "Rxd1+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "f5",
   "alternativeLine": [
    "f5",
    "Rxe1",
    "Qxe1+",
    "Ka2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3R4/pp3pk1/4r3/8/2Q5/P7/1PP2q1P/2K5 b - - 4 34",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "e6e1",
   "d8d1",
   "f2e3",
   "c1b1",
   "e1d1"
  ],
  "evalBefore": 603,
  "publishedAt": 1795103495231
 },
 {
  "id": "hgr_5kr14r2p4R34p1n14p34P35PPPR5K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5kr1/4r2p/4R3/4p1n1/4p3/4P3/5PPP/R5K1 w - - 0 37",
  "sideToMove": "w",
  "line": [
   "a1a8",
   "f8f7",
   "e6e7",
   "f7e7",
   "a8g8"
  ],
  "sanLine": [
   "Ra8+",
   "Kf7",
   "Rxe7+",
   "Kxe7",
   "Rxg8"
  ],
  "finalType": "skewer",
  "difficulty": 41,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a1a8",
  "bestMoveSan": "Ra8+",
  "solutionMoves": [
   "a1a8",
   "e6e7",
   "a8g8"
  ],
  "replyMoves": [
   "f8f7",
   "f7e7"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5kr1/4r2p/4R3/4p1n1/4p3/4P3/5PPP/R5K1 w - - 0 37",
   "line": [
    "a1a8",
    "f8f7",
    "e6e7",
    "f7e7",
    "a8g8"
   ],
   "finalFen": "6R1/4k2p/8/4p1n1/4p3/4P3/5PPP/6K1 b - - 0 39",
   "kind": "material",
   "finalSan": "Rxg8",
   "gain": 5,
   "checkedReplies": 11,
   "checkedAlternatives": 20,
   "explanation": "Rxg8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ra6",
   "alternativeLine": [
    "Ra6",
    "h5",
    "Rh6",
    "h4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -226
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Primera jugada (Ra8+): La torre a a8 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Rxg8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5kr1/4r2p/4R3/4p1n1/4p3/4P3/5PPP/R5K1 w - - 0 37",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 41,
  "ratingEstimate": null,
  "pv": [
   "a1a8",
   "f8f7",
   "e6e7",
   "f7e7",
   "a8g8"
  ],
  "evalBefore": 600,
  "publishedAt": 1795103420605
 },
 {
  "id": "hgr_8p5kp6p11pp56P16PKP3Qr2q2R4w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/p5kp/6p1/1pp5/6P1/6PK/P3Qr2/q2R4 w - - 4 35",
  "sideToMove": "w",
  "line": [
   "e2e7",
   "f2f7",
   "e7f7",
   "g7f7",
   "d1a1"
  ],
  "sanLine": [
   "Qe7+",
   "Rf7",
   "Qxf7+",
   "Kxf7",
   "Rxa1"
  ],
  "finalType": "major_win",
  "difficulty": 54,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e2e7",
  "bestMoveSan": "Qe7+",
  "solutionMoves": [
   "e2e7",
   "e7f7",
   "d1a1"
  ],
  "replyMoves": [
   "f2f7",
   "g7f7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/p5kp/6p1/1pp5/6P1/6PK/P3Qr2/q2R4 w - - 4 35",
   "line": [
    "e2e7",
    "f2f7",
    "e7f7",
    "g7f7",
    "d1a1"
   ],
   "finalFen": "8/p4k1p/6p1/1pp5/6P1/6PK/P7/R7 b - - 0 37",
   "kind": "material",
   "finalSan": "Rxa1",
   "gain": 5,
   "checkedReplies": 14,
   "checkedAlternatives": 19,
   "explanation": "Rxa1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rd2",
   "alternativeLine": [
    "Rd2",
    "Qh1+",
    "Rh2",
    "Qf1+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -823
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "e7f7",
     "replyUci": "g7f7",
     "square": "f7",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 529
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/p5kp/6p1/1pp5/6P1/6PK/P3Qr2/q2R4 w - - 4 35",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 54,
  "ratingEstimate": null,
  "pv": [
   "e2e7",
   "f2f7",
   "e7f7",
   "g7f7",
   "d1a1"
  ],
  "evalBefore": 434,
  "publishedAt": 1795048389294
 },
 {
  "id": "hgr_6k1r4q22p1p1p12P3Q1p77R1P2bPP16K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/r4q2/2p1p1p1/2P3Q1/p7/7R/1P2bPP1/6K1 w - - 0 36",
  "sideToMove": "w",
  "line": [
   "g5d8",
   "f7f8",
   "h3h8",
   "g8h8",
   "d8f8"
  ],
  "sanLine": [
   "Qd8+",
   "Qf8",
   "Rh8+",
   "Kxh8",
   "Qxf8+"
  ],
  "finalType": "skewer",
  "difficulty": 53,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g5d8",
  "bestMoveSan": "Qd8+",
  "solutionMoves": [
   "g5d8",
   "h3h8",
   "d8f8"
  ],
  "replyMoves": [
   "f7f8",
   "g8h8"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/r4q2/2p1p1p1/2P3Q1/p7/7R/1P2bPP1/6K1 w - - 0 36",
   "line": [
    "g5d8",
    "f7f8",
    "h3h8",
    "g8h8",
    "d8f8"
   ],
   "finalFen": "5Q1k/r7/2p1p1p1/2P5/p7/8/1P2bPP1/6K1 b - - 0 38",
   "kind": "material",
   "finalSan": "Qxf8+",
   "gain": 4,
   "checkedReplies": 1,
   "checkedAlternatives": 26,
   "explanation": "Qxf8+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qg5",
   "alternativeLine": [
    "Qg5",
    "Rd7",
    "Qe5+",
    "Kh7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -593
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "h3h8",
     "replyUci": "g8h8",
     "square": "h8",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 608
    }
   ]
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rh8+): La torre a h8 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Qxf8+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/r4q2/2p1p1p1/2P3Q1/p7/7R/1P2bPP1/6K1 w - - 0 36",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 53,
  "ratingEstimate": null,
  "pv": [
   "g5d8",
   "f7f8",
   "h3h8",
   "g8h8",
   "d8f8"
  ],
  "evalBefore": 477,
  "publishedAt": 1795048368112
 },
 {
  "id": "hgr_r2k3r1qp3pp1p3p21Pn2QB12P585PPP4R1K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r2k3r/1qp3pp/1p3p2/1Pn2QB1/2P5/8/5PPP/4R1K1 w - - 2 31",
  "sideToMove": "w",
  "line": [
   "g5f6",
   "g7f6",
   "f5f6",
   "d8c8",
   "f6h8"
  ],
  "sanLine": [
   "Bxf6+",
   "gxf6",
   "Qxf6+",
   "Kc8",
   "Qxh8+"
  ],
  "finalType": "fork",
  "difficulty": 55,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g5f6",
  "bestMoveSan": "Bxf6+",
  "solutionMoves": [
   "g5f6",
   "f5f6",
   "f6h8"
  ],
  "replyMoves": [
   "g7f6",
   "d8c8"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r2k3r/1qp3pp/1p3p2/1Pn2QB1/2P5/8/5PPP/4R1K1 w - - 2 31",
   "line": [
    "g5f6",
    "g7f6",
    "f5f6",
    "d8c8",
    "f6h8"
   ],
   "finalFen": "r1k4Q/1qp4p/1p6/1Pn5/2P5/8/5PPP/4R1K1 b - - 0 33",
   "kind": "material",
   "finalSan": "Qxh8+",
   "gain": 4,
   "checkedReplies": 1,
   "checkedAlternatives": 41,
   "explanation": "Qxh8+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "f3",
   "alternativeLine": [
    "f3",
    "Rd8",
    "h4",
    "Ra7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -588
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "b",
     "offerUci": "g5f6",
     "replyUci": "g7f6",
     "square": "f6",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 1,
     "compensationKind": "material",
     "continuationType": "mate",
     "continuationEval": 5
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "skewer",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qxf6+): La dama a f6 ataca alhora la torre i el rei. La jugada final (Qxh8+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r2k3r/1qp3pp/1p3p2/1Pn2QB1/2P5/8/5PPP/4R1K1 w - - 2 31",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 55,
  "ratingEstimate": null,
  "pv": [
   "g5f6",
   "g7f6",
   "f5f6",
   "d8c8",
   "f6h8"
  ],
  "evalBefore": 1291,
  "publishedAt": 1795048304674
 },
 {
  "fen": "5k2/p1rr3Q/3p1N2/1pq1ppp1/4P1Pb/1P6/P1P4R/1K3R2 w - - 4 33",
  "solutionMoves": [
   "h7g8",
   "g8g7",
   "g7f8"
  ],
  "replyMoves": [
   "f8e7",
   "e7d8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "5k2/p1rr3Q/3p1N2/1pq1ppp1/4P1Pb/1P6/P1P4R/1K3R2 w - - 4 33",
   "line": [
    "h7g8",
    "f8e7",
    "g8g7",
    "e7d8",
    "g7f8"
   ],
   "finalFen": "3k1Q2/p1rr4/3p1N2/1pq1ppp1/4P1Pb/1P6/P1P4R/1K3R2 b - - 9 35",
   "kind": "mate",
   "finalSan": "Qf8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 41,
   "explanation": "Qf8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 4714
  },
  "id": "hgr_5k2p1rr3Q3p1N21pq1ppp14P1Pb1P6P1P4R1K3R2",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "h7g8",
   "f8e7",
   "g8g7",
   "e7d8",
   "g7f8"
  ],
  "sanLine": [
   "Qg8+",
   "Ke7",
   "Qg7+",
   "Kd8",
   "Qf8#"
  ],
  "bestMove": "h7g8",
  "bestMoveSan": "Qg8+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "5k2/p1rr3Q/3p1N2/1pq1ppp1/4P1Pb/1P6/P1P4R/1K3R2 w - - 4 33",
  "sourceMoveNumber": 33,
  "adaptationNote": null,
  "pv": [
   "h7g8",
   "f8e7",
   "g8g7",
   "e7d8",
   "g7f8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795034815619
 },
 {
  "fen": "8/p1rrk3/3p2Q1/1pq1pPp1/6Pb/1P6/P1P4R/1K3R2 w - - 2 35",
  "solutionMoves": [
   "g6g7",
   "g7g8",
   "f5f6"
  ],
  "replyMoves": [
   "e7e8",
   "e8e7"
  ],
  "stepAlternatives": [
   [
    {
     "depth": 20,
     "rank": 1,
     "evalType": "mate",
     "eval": 3,
     "bound": false,
     "move": "g6g7",
     "pv": [
      "g6g7",
      "e7e8",
      "g7g8",
      "e8e7",
      "f5f6"
     ]
    },
    {
     "depth": 20,
     "rank": 2,
     "evalType": "cp",
     "eval": 8,
     "bound": false,
     "move": "g6h7",
     "pv": [
      "g6h7",
      "e7f8",
      "h7h8",
      "f8f7",
      "f5f6",
      "c5d5",
      "h2e2",
      "b5b4",
      "a2a4",
      "b4a3",
      "e2h2",
      "d5d4",
      "h8h7",
      "f7e6"
     ]
    },
    {
     "depth": 20,
     "rank": 3,
     "evalType": "cp",
     "eval": 0,
     "bound": false,
     "move": "g6e6",
     "pv": [
      "g6e6",
      "e7f8",
      "e6h6",
      "f8g8",
      "h6g6",
      "g8f8"
     ]
    }
   ],
   [
    {
     "depth": 20,
     "rank": 1,
     "evalType": "mate",
     "eval": 2,
     "bound": false,
     "move": "g7g8",
     "pv": [
      "g7g8",
      "e8e7",
      "f5f6"
     ]
    },
    {
     "depth": 20,
     "rank": 2,
     "evalType": "cp",
     "eval": 0,
     "bound": false,
     "move": "g7h8",
     "pv": [
      "g7h8",
      "e8f7",
      "f5f6",
      "c5d5",
      "h2h3",
      "d5g2",
      "h8h7",
      "f7f8",
      "h7h6",
      "f8g8",
      "h6g6",
      "g8f8",
      "g6h6"
     ]
    },
    {
     "depth": 20,
     "rank": 3,
     "evalType": "cp",
     "eval": -144,
     "bound": false,
     "move": "g7g6",
     "pv": [
      "g7g6",
      "d7f7",
      "h2d2",
      "d6d5",
      "f5f6",
      "c7d7",
      "f1f5",
      "e8d8",
      "f5e5",
      "c5c6",
      "d2d5",
      "d7d5",
      "g6g8",
      "d8c7",
      "g8f7",
      "d5d7"
     ]
    }
   ],
   [
    {
     "depth": 20,
     "rank": 1,
     "evalType": "mate",
     "eval": 1,
     "bound": false,
     "move": "f5f6",
     "pv": [
      "f5f6"
     ]
    },
    {
     "depth": 20,
     "rank": 2,
     "evalType": "mate",
     "eval": 3,
     "bound": false,
     "move": "g8g7",
     "pv": [
      "g8g7",
      "e7e8",
      "g7g8",
      "e8e7",
      "f5f6"
     ]
    },
    {
     "depth": 20,
     "rank": 3,
     "evalType": "cp",
     "eval": 454,
     "bound": false,
     "move": "h2d2",
     "pv": [
      "h2d2",
      "d7d8",
      "f5f6",
      "e7d7",
      "f6f7",
      "c7c8",
      "f7f8r",
      "d8f8",
      "f1f8",
      "c8f8",
      "g8f8",
      "h4e1",
      "d2h2",
      "e1d2",
      "h2h7",
      "d7c6",
      "f8a8",
      "c6b6",
      "a8a7",
      "b6c6"
     ]
    }
   ]
  ],
  "stepEvals": [
   3,
   2,
   1
  ],
  "stepPvs": [
   [
    "g6g7",
    "e7e8",
    "g7g8",
    "e8e7",
    "f5f6"
   ],
   [
    "g7g8",
    "e8e7",
    "f5f6"
   ],
   [
    "f5f6"
   ]
  ],
  "conclusion": {
   "version": 1,
   "fen": "8/p1rrk3/3p2Q1/1pq1pPp1/6Pb/1P6/P1P4R/1K3R2 w - - 2 35",
   "line": [
    "g6g7",
    "e7e8",
    "g7g8",
    "e8e7",
    "f5f6"
   ],
   "finalFen": "6Q1/p1rrk3/3p1P2/1pq1p1p1/6Pb/1P6/P1P4R/1K3R2 b - - 0 37",
   "kind": "mate",
   "finalSan": "f6#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 38,
   "explanation": "f6# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 38 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Qg7+",
   "alternativeLine": [
    "Qg7+",
    "Ke8",
    "Qg8+",
    "Ke7"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": 3
   },
   "minDepth": 14,
   "requestedDepth": 20,
   "sacrifices": []
  },
  "id": "hgr_8p1rrk33p2Q11pq1pPp16Pb1P6P1P4R1K3R2w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g6g7",
   "e7e8",
   "g7g8",
   "e8e7",
   "f5f6"
  ],
  "sanLine": [
   "Qg7+",
   "Ke8",
   "Qg8+",
   "Ke7",
   "f6#"
  ],
  "bestMove": "g6g7",
  "bestMoveSan": "Qg7+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/p1rrk3/3p2Q1/1pq1pPp1/6Pb/1P6/P1P4R/1K3R2 w - - 2 35",
  "sourceMoveNumber": 35,
  "adaptationNote": null,
  "pv": [
   "g6g7",
   "e7e8",
   "g7g8",
   "e8e7",
   "f5f6"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795034752558
 },
 {
  "fen": "1B4k1/7p/5p2/p1q5/4b3/6KP/P5P1/8 b - - 3 43",
  "solutionMoves": [
   "c5e3",
   "e3f2",
   "f2g2"
  ],
  "replyMoves": [
   "g3h2",
   "b8c7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "1B4k1/7p/5p2/p1q5/4b3/6KP/P5P1/8 b - - 3 43",
   "line": [
    "c5e3",
    "g3h2",
    "e3f2",
    "b8c7",
    "f2g2"
   ],
   "finalFen": "6k1/2B4p/5p2/p7/4b3/7P/P5qK/8 w - - 0 46",
   "kind": "mate",
   "finalSan": "Qxg2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 42,
   "explanation": "Qxg2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 33481
  },
  "id": "hgr_1B4k17p5p2p1q54b36KPP5P18b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "c5e3",
   "g3h2",
   "e3f2",
   "b8c7",
   "f2g2"
  ],
  "sanLine": [
   "Qe3+",
   "Kh2",
   "Qf2",
   "Bc7",
   "Qxg2#"
  ],
  "bestMove": "c5e3",
  "bestMoveSan": "Qe3+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "1B4k1/7p/5p2/p1q5/4b3/6KP/P5P1/8 b - - 3 43",
  "sourceMoveNumber": 43,
  "adaptationNote": null,
  "pv": [
   "c5e3",
   "g3h2",
   "e3f2",
   "b8c7",
   "f2g2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1795034587738
 },
 {
  "id": "hgr_7r4r32p2p2p5kpP1PN42K1Pp21P3P27Rw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7r/4r3/2p2p2/p5kp/P1PN4/2K1Pp2/1P3P2/7R w - - 2 37",
  "sideToMove": "w",
  "line": [
   "h1g1",
   "g5h6",
   "d4f5",
   "h6h7",
   "f5e7"
  ],
  "sanLine": [
   "Rg1+",
   "Kh6",
   "Nf5+",
   "Kh7",
   "Nxe7"
  ],
  "finalType": "fork",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h1g1",
  "bestMoveSan": "Rg1+",
  "solutionMoves": [
   "h1g1",
   "d4f5",
   "f5e7"
  ],
  "replyMoves": [
   "g5h6",
   "h6h7"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7r/4r3/2p2p2/p5kp/P1PN4/2K1Pp2/1P3P2/7R w - - 2 37",
   "line": [
    "h1g1",
    "g5h6",
    "d4f5",
    "h6h7",
    "f5e7"
   ],
   "finalFen": "7r/4N2k/2p2p2/p6p/P1P5/2K1Pp2/1P3P2/6R1 b - - 0 39",
   "kind": "material",
   "finalSan": "Nxe7",
   "gain": 5,
   "checkedReplies": 11,
   "checkedAlternatives": 29,
   "explanation": "Nxe7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rh1",
   "alternativeLine": [
    "Rh1",
    "Re5",
    "Rxh5+",
    "Kg8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -52
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nf5+): El cavall a f5 ataca alhora el rei i la torre. La jugada final (Nxe7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7r/4r3/2p2p2/p5kp/P1PN4/2K1Pp2/1P3P2/7R w - - 2 37",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "h1g1",
   "g5h6",
   "d4f5",
   "h6h7",
   "f5e7"
  ],
  "evalBefore": 533,
  "publishedAt": 1795017662359
 },
 {
  "id": "hgr_2b3k11p4p1p2r1p1pP2q485N1P5PP11Q2R1K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2b3k1/1p4p1/p2r1p1p/P2q4/8/5N1P/5PP1/1Q2R1K1 w - - 6 42",
  "sideToMove": "w",
  "line": [
   "e1e8",
   "g8f7",
   "e8c8",
   "d5d1",
   "b1d1"
  ],
  "sanLine": [
   "Re8+",
   "Kf7",
   "Rxc8",
   "Qd1+",
   "Qxd1"
  ],
  "finalType": "major_win",
  "difficulty": 32,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e1e8",
  "bestMoveSan": "Re8+",
  "solutionMoves": [
   "e1e8",
   "e8c8",
   "b1d1"
  ],
  "replyMoves": [
   "g8f7",
   "d5d1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2b3k1/1p4p1/p2r1p1p/P2q4/8/5N1P/5PP1/1Q2R1K1 w - - 6 42",
   "line": [
    "e1e8",
    "g8f7",
    "e8c8",
    "d5d1",
    "b1d1"
   ],
   "finalFen": "2R5/1p3kp1/p2r1p1p/P7/8/5N1P/5PP1/3Q2K1 b - - 0 44",
   "kind": "material",
   "finalSan": "Qxd1",
   "gain": 3,
   "checkedReplies": 19,
   "checkedAlternatives": 2,
   "explanation": "Qxd1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kh2",
   "alternativeLine": [
    "Kh2",
    "Qxb1",
    "Rc7+",
    "Ke8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -690
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 12 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2b3k1/1p4p1/p2r1p1p/P2q4/8/5N1P/5PP1/1Q2R1K1 w - - 6 42",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 32,
  "ratingEstimate": null,
  "pv": [
   "e1e8",
   "g8f7",
   "e8c8",
   "d5d1",
   "b1d1"
  ],
  "evalBefore": 459,
  "publishedAt": 1795017382867
 },
 {
  "id": "hgr_5kr1p2b2r12p4Q2P2p1NP6q4R2P2P3P17Kw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5kr1/p2b2r1/2p4Q/2P2p1N/P6q/4R2P/2P3P1/7K w - - 8 44",
  "sideToMove": "w",
  "line": [
   "h6d6",
   "g7e7",
   "h5f6",
   "g8g7",
   "f6d7"
  ],
  "sanLine": [
   "Qd6+",
   "Re7",
   "Nf6",
   "Rg7",
   "Nxd7+"
  ],
  "finalType": "fork",
  "difficulty": 55,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h6d6",
  "bestMoveSan": "Qd6+",
  "solutionMoves": [
   "h6d6",
   "h5f6",
   "f6d7"
  ],
  "replyMoves": [
   "g7e7",
   "g8g7"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5kr1/p2b2r1/2p4Q/2P2p1N/P6q/4R2P/2P3P1/7K w - - 8 44",
   "line": [
    "h6d6",
    "g7e7",
    "h5f6",
    "g8g7",
    "f6d7"
   ],
   "finalFen": "5k2/p2Nr1r1/2pQ4/2P2p2/P6q/4R2P/2P3P1/7K b - - 0 46",
   "kind": "material",
   "finalSan": "Nxd7+",
   "gain": 3,
   "checkedReplies": 3,
   "checkedAlternatives": 41,
   "explanation": "Nxd7+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kh2",
   "alternativeLine": [
    "Kh2",
    "Be8",
    "g3",
    "Qxa4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 2,
     "offered": "n",
     "offerUci": "h5f6",
     "replyUci": "g8g7",
     "captureUci": "h4f6",
     "acceptedFen": "5kr1/p2br3/2pQ1q2/2P2p2/P7/4R2P/2P3P1/7K w - - 0 46",
     "square": "f6",
     "loss": 3,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "mate",
     "captureEval": 9
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Primera jugada (Qd6+): La dama a d6 ataca alhora el rei i l'alfil. La jugada final (Nxd7+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5kr1/p2b2r1/2p4Q/2P2p1N/P6q/4R2P/2P3P1/7K w - - 8 44",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 55,
  "ratingEstimate": null,
  "pv": [
   "h6d6",
   "g7e7",
   "h5f6",
   "g8g7",
   "f6d7"
  ],
  "evalBefore": 439,
  "publishedAt": 1795017075757
 },
 {
  "id": "hgr_1r63R1kpp1n62B5pP1p1PP14p3K6P3R4b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1r6/3R1kpp/1n6/2B5/pP1p1PP1/4p3/K6P/3R4 b - - 0 41",
  "sideToMove": "b",
  "line": [
   "b6d7",
   "c5d4",
   "e3e2",
   "d1e1",
   "b8b4"
  ],
  "sanLine": [
   "Nxd7",
   "Bxd4",
   "e2",
   "Re1",
   "Rxb4"
  ],
  "finalType": "major_win",
  "difficulty": 37,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b6d7",
  "bestMoveSan": "Nxd7",
  "solutionMoves": [
   "b6d7",
   "e3e2",
   "b8b4"
  ],
  "replyMoves": [
   "c5d4",
   "d1e1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1r6/3R1kpp/1n6/2B5/pP1p1PP1/4p3/K6P/3R4 b - - 0 41",
   "line": [
    "b6d7",
    "c5d4",
    "e3e2",
    "d1e1",
    "b8b4"
   ],
   "finalFen": "8/3n1kpp/8/8/pr1B1PP1/8/K3p2P/4R3 w - - 0 44",
   "kind": "material",
   "finalSan": "Rxb4",
   "gain": 4,
   "checkedReplies": 26,
   "checkedAlternatives": 26,
   "explanation": "Rxb4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Re8",
   "alternativeLine": [
    "Re8",
    "b5",
    "Re4",
    "Bf2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 77
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1r6/3R1kpp/1n6/2B5/pP1p1PP1/4p3/K6P/3R4 b - - 0 41",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 37,
  "ratingEstimate": null,
  "pv": [
   "b6d7",
   "c5d4",
   "e3e2",
   "d1e1",
   "b8b4"
  ],
  "evalBefore": 387,
  "publishedAt": 1794963790265
 },
 {
  "id": "hgr_2r1r1k12Q2pp1p6p4nq22p2R26BPPP3PPKR7b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2r1r1k1/2Q2pp1/p6p/4nq2/2p2R2/6BP/PP3PPK/R7 b - - 3 27",
  "sideToMove": "b",
  "line": [
   "f5f4",
   "c7c8",
   "f4g3",
   "h2g3",
   "e8c8"
  ],
  "sanLine": [
   "Qxf4",
   "Qxc8",
   "Qxg3+",
   "Kxg3",
   "Rxc8"
  ],
  "finalType": "major_win",
  "difficulty": 54,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f5f4",
  "bestMoveSan": "Qxf4",
  "solutionMoves": [
   "f5f4",
   "f4g3",
   "e8c8"
  ],
  "replyMoves": [
   "c7c8",
   "h2g3"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2r1r1k1/2Q2pp1/p6p/4nq2/2p2R2/6BP/PP3PPK/R7 b - - 3 27",
   "line": [
    "f5f4",
    "c7c8",
    "f4g3",
    "h2g3",
    "e8c8"
   ],
   "finalFen": "2r3k1/5pp1/p6p/4n3/2p5/6KP/PP3PP1/R7 w - - 0 30",
   "kind": "material",
   "finalSan": "Rxc8",
   "gain": 3,
   "checkedReplies": 17,
   "checkedAlternatives": 18,
   "explanation": "Rxc8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rf8",
   "alternativeLine": [
    "Rf8",
    "Qc7",
    "Nd3",
    "Qxc4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -534
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 1,
     "offered": "q",
     "offerUci": "f5f4",
     "replyUci": "c7c8",
     "captureUci": "g3f4",
     "acceptedFen": "2r1r1k1/2Q2pp1/p6p/4n3/2p2B2/7P/PP3PPK/R7 b - - 0 28",
     "square": "f4",
     "loss": 4,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 644
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2r1r1k1/2Q2pp1/p6p/4nq2/2p2R2/6BP/PP3PPK/R7 b - - 3 27",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 54,
  "ratingEstimate": null,
  "pv": [
   "f5f4",
   "c7c8",
   "f4g3",
   "h2g3",
   "e8c8"
  ],
  "evalBefore": 500,
  "publishedAt": 1794963727490
 },
 {
  "id": "hgr_2b3k1p6p1p4p13P43PBn21P5Pr4PP14NK1Rb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2b3k1/p6p/1p4p1/3P4/3PBn2/1P5P/r4PP1/4NK1R b - - 1 32",
  "sideToMove": "b",
  "line": [
   "c8a6",
   "f1g1",
   "a2e2",
   "e1f3",
   "e2e4"
  ],
  "sanLine": [
   "Ba6+",
   "Kg1",
   "Re2",
   "Nf3",
   "Rxe4"
  ],
  "finalType": "fork",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c8a6",
  "bestMoveSan": "Ba6+",
  "solutionMoves": [
   "c8a6",
   "a2e2",
   "e2e4"
  ],
  "replyMoves": [
   "f1g1",
   "e1f3"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2b3k1/p6p/1p4p1/3P4/3PBn2/1P5P/r4PP1/4NK1R b - - 1 32",
   "line": [
    "c8a6",
    "f1g1",
    "a2e2",
    "e1f3",
    "e2e4"
   ],
   "finalFen": "6k1/p6p/bp4p1/3P4/3Prn2/1P3N1P/5PP1/6KR w - - 0 35",
   "kind": "material",
   "finalSan": "Rxe4",
   "gain": 3,
   "checkedReplies": 13,
   "checkedAlternatives": 26,
   "explanation": "Rxe4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kf8",
   "alternativeLine": [
    "Kf8",
    "Bb1",
    "Bb7",
    "Kh2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 73
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Re2): La torre a e2 ataca alhora l'alfil i el cavall. La jugada final (Rxe4) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2b3k1/p6p/1p4p1/3P4/3PBn2/1P5P/r4PP1/4NK1R b - - 1 32",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "c8a6",
   "f1g1",
   "a2e2",
   "e1f3",
   "e2e4"
  ],
  "evalBefore": 413,
  "publishedAt": 1794963615346
 },
 {
  "fen": "2rr2Q1/7R/p1kp2p1/1p1Np3/4P3/P7/1PP2P2/1K6 w - - 3 34",
  "solutionMoves": [
   "g8d8",
   "d8b6",
   "d5e3"
  ],
  "replyMoves": [
   "c6c5",
   "c5c4"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2rr2Q1/7R/p1kp2p1/1p1Np3/4P3/P7/1PP2P2/1K6 w - - 3 34",
   "line": [
    "g8d8",
    "c6c5",
    "d8b6",
    "c5c4",
    "d5e3"
   ],
   "finalFen": "2r5/7R/pQ1p2p1/1p2p3/2k1P3/P3N3/1PP2P2/1K6 b - - 4 36",
   "kind": "mate",
   "finalSan": "Ne3#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 39,
   "explanation": "Ne3# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 29464
  },
  "id": "hgr_2rr2Q17Rp1kp2p11p1Np34P3P71PP2P21K6w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g8d8",
   "c6c5",
   "d8b6",
   "c5c4",
   "d5e3"
  ],
  "sanLine": [
   "Qxd8",
   "Kc5",
   "Qb6+",
   "Kc4",
   "Ne3#"
  ],
  "bestMove": "g8d8",
  "bestMoveSan": "Qxd8",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2rr2Q1/7R/p1kp2p1/1p1Np3/4P3/P7/1PP2P2/1K6 w - - 3 34",
  "sourceMoveNumber": 34,
  "adaptationNote": null,
  "pv": [
   "g8d8",
   "c6c5",
   "d8b6",
   "c5c4",
   "d5e3"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794949905249
 },
 {
  "fen": "1n1r2k1/r4ppp/p7/8/1p2b3/1P2PNbq/P2BB3/3RR1K1 b - - 3 33",
  "solutionMoves": [
   "e4f3",
   "h3h2",
   "h2f2"
  ],
  "replyMoves": [
   "e2f3",
   "g1f1"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "1n1r2k1/r4ppp/p7/8/1p2b3/1P2PNbq/P2BB3/3RR1K1 b - - 3 33",
   "line": [
    "e4f3",
    "e2f3",
    "h3h2",
    "g1f1",
    "h2f2"
   ],
   "finalFen": "1n1r2k1/r4ppp/p7/8/1p6/1P2PBb1/P2B1q2/3RRK2 w - - 3 36",
   "kind": "mate",
   "finalSan": "Qf2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 54,
   "explanation": "Qf2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 56678
  },
  "id": "hgr_1n1r2k1r4pppp781p2b31P2PNbqP2BB33RR1K1b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "e4f3",
   "e2f3",
   "h3h2",
   "g1f1",
   "h2f2"
  ],
  "sanLine": [
   "Bxf3",
   "Bxf3",
   "Qh2+",
   "Kf1",
   "Qf2#"
  ],
  "bestMove": "e4f3",
  "bestMoveSan": "Bxf3",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "1n1r2k1/r4ppp/p7/8/1p2b3/1P2PNbq/P2BB3/3RR1K1 b - - 3 33",
  "sourceMoveNumber": 33,
  "adaptationNote": null,
  "pv": [
   "e4f3",
   "e2f3",
   "h3h2",
   "g1f1",
   "h2f2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794949719861
 },
 {
  "fen": "4Q3/1kN5/2r4r/2p2ppp/p1B5/P1B5/1PP5/1K1bR3 w - - 1 38",
  "solutionMoves": [
   "e8a8",
   "e1e7",
   "a8d8"
  ],
  "replyMoves": [
   "b7c7",
   "c7d6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "4Q3/1kN5/2r4r/2p2ppp/p1B5/P1B5/1PP5/1K1bR3 w - - 1 38",
   "line": [
    "e8a8",
    "b7c7",
    "e1e7",
    "c7d6",
    "a8d8"
   ],
   "finalFen": "3Q4/4R3/2rk3r/2p2ppp/p1B5/P1B5/1PP5/1K1b4 b - - 3 40",
   "kind": "mate",
   "finalSan": "Qd8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 56,
   "explanation": "Qd8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 22845
  },
  "id": "hgr_4Q31kN52r4r2p2pppp1B5P1B51PP51K1bR3w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "e8a8",
   "b7c7",
   "e1e7",
   "c7d6",
   "a8d8"
  ],
  "sanLine": [
   "Qa8+",
   "Kxc7",
   "Re7+",
   "Kd6",
   "Qd8#"
  ],
  "bestMove": "e8a8",
  "bestMoveSan": "Qa8+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "4Q3/1kN5/2r4r/2p2ppp/p1B5/P1B5/1PP5/1K1bR3 w - - 1 38",
  "sourceMoveNumber": 38,
  "adaptationNote": null,
  "pv": [
   "e8a8",
   "b7c7",
   "e1e7",
   "c7d6",
   "a8d8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794949688062
 },
 {
  "id": "hgr_3qr2k1p4Npp1n5P2pp382P3Pb1PB2R1P5R1Kw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3qr2k/1p4Np/p1n5/P2pp3/8/2P3Pb/1PB2R1P/5R1K w - - 0 33",
  "sideToMove": "w",
  "line": [
   "g7e8",
   "d8e8",
   "f2f8",
   "e8f8",
   "f1f8"
  ],
  "sanLine": [
   "Nxe8",
   "Qxe8",
   "Rf8+",
   "Qxf8",
   "Rxf8+"
  ],
  "finalType": "major_win",
  "difficulty": 53,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g7e8",
  "bestMoveSan": "Nxe8",
  "solutionMoves": [
   "g7e8",
   "f2f8",
   "f1f8"
  ],
  "replyMoves": [
   "d8e8",
   "e8f8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3qr2k/1p4Np/p1n5/P2pp3/8/2P3Pb/1PB2R1P/5R1K w - - 0 33",
   "line": [
    "g7e8",
    "d8e8",
    "f2f8",
    "e8f8",
    "f1f8"
   ],
   "finalFen": "5R1k/1p5p/p1n5/P2pp3/8/2P3Pb/1PB4P/7K b - - 0 35",
   "kind": "material",
   "finalSan": "Rxf8+",
   "gain": 6,
   "checkedReplies": 1,
   "checkedAlternatives": 26,
   "explanation": "Rxf8+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rf5",
   "alternativeLine": [
    "Rf5",
    "Qh6",
    "Rf1",
    "Bxf1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1521
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "f2f8",
     "replyUci": "e8f8",
     "square": "f8",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 360
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 6 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3qr2k/1p4Np/p1n5/P2pp3/8/2P3Pb/1PB2R1P/5R1K w - - 0 33",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 53,
  "ratingEstimate": null,
  "pv": [
   "g7e8",
   "d8e8",
   "f2f8",
   "e8f8",
   "f1f8"
  ],
  "evalBefore": 320,
  "publishedAt": 1794931601506
 },
 {
  "id": "hgr_2kr3r2p3p1b3p3p2qPp2PbpnnN1p4QN1P2B2PP1R",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2kr3r/2p3p1/b3p3/p2qPp2/PbpnnN1p/4QN1P/2B2PP1/R1B2RK1 w - - 0 24",
  "sideToMove": "w",
  "line": [
   "f4d5",
   "d4c2",
   "e3a7",
   "a6b7",
   "d5b4"
  ],
  "sanLine": [
   "Nxd5",
   "Nxc2",
   "Qa7",
   "Bb7",
   "Nxb4"
  ],
  "finalType": "major_win",
  "difficulty": 40,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f4d5",
  "bestMoveSan": "Nxd5",
  "solutionMoves": [
   "f4d5",
   "e3a7",
   "d5b4"
  ],
  "replyMoves": [
   "d4c2",
   "a6b7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2kr3r/2p3p1/b3p3/p2qPp2/PbpnnN1p/4QN1P/2B2PP1/R1B2RK1 w - - 0 24",
   "line": [
    "f4d5",
    "d4c2",
    "e3a7",
    "a6b7",
    "d5b4"
   ],
   "finalFen": "2kr3r/Qbp3p1/4p3/p3Pp2/PNp1n2p/5N1P/2n2PP1/R1B2RK1 b - - 0 26",
   "kind": "material",
   "finalSan": "Nxb4",
   "gain": 4,
   "checkedReplies": 42,
   "checkedAlternatives": 38,
   "explanation": "Nxb4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nxc7",
   "alternativeLine": [
    "Nxc7",
    "Kxc7",
    "Be3",
    "Nxe3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 116
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 9 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2kr3r/2p3p1/b3p3/p2qPp2/PbpnnN1p/4QN1P/2B2PP1/R1B2RK1 w - - 0 24",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 40,
  "ratingEstimate": null,
  "pv": [
   "f4d5",
   "d4c2",
   "e3a7",
   "a6b7",
   "d5b4"
  ],
  "evalBefore": 404,
  "publishedAt": 1794931559718
 },
 {
  "id": "hgr_4nk1r5p26pp1Bq51P3p25P25P24RK2w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4nk1r/5p2/6pp/1Bq5/1P3p2/5P2/5P2/4RK2 w - - 0 39",
  "sideToMove": "w",
  "line": [
   "e1e8",
   "f8g7",
   "b4c5",
   "h8e8",
   "b5e8"
  ],
  "sanLine": [
   "Rxe8+",
   "Kg7",
   "bxc5",
   "Rxe8",
   "Bxe8"
  ],
  "finalType": "major_win",
  "difficulty": 31,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e1e8",
  "bestMoveSan": "Rxe8+",
  "solutionMoves": [
   "e1e8",
   "b4c5",
   "b5e8"
  ],
  "replyMoves": [
   "f8g7",
   "h8e8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4nk1r/5p2/6pp/1Bq5/1P3p2/5P2/5P2/4RK2 w - - 0 39",
   "line": [
    "e1e8",
    "f8g7",
    "b4c5",
    "h8e8",
    "b5e8"
   ],
   "finalFen": "4B3/5pk1/6pp/2P5/5p2/5P2/5P2/5K2 b - - 0 41",
   "kind": "material",
   "finalSan": "Bxe8",
   "gain": 12,
   "checkedReplies": 9,
   "checkedAlternatives": 10,
   "explanation": "Bxe8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 12 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bd7",
   "alternativeLine": [
    "Bd7",
    "Re5",
    "c6",
    "Rc5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -500
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 12 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4nk1r/5p2/6pp/1Bq5/1P3p2/5P2/5P2/4RK2 w - - 0 39",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 31,
  "ratingEstimate": null,
  "pv": [
   "e1e8",
   "f8g7",
   "b4c5",
   "h8e8",
   "b5e8"
  ],
  "evalBefore": 413,
  "publishedAt": 1794931477608
 },
 {
  "id": "hgr_1r3k1rpbqp1pp14p32pnP1B13R3P2P2N1BPP2QP1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1r3k1r/pbqp1pp1/4p3/2pnP1B1/3R3P/2P2N1B/PP2QP1P/2K3R1 b - - 0 18",
  "sideToMove": "b",
  "line": [
   "c5d4",
   "f3d4",
   "d5c3",
   "b2c3",
   "c7c3"
  ],
  "sanLine": [
   "cxd4",
   "Nxd4",
   "Nxc3",
   "bxc3",
   "Qxc3+"
  ],
  "finalType": "fork",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c5d4",
  "bestMoveSan": "cxd4",
  "solutionMoves": [
   "c5d4",
   "d5c3",
   "c7c3"
  ],
  "replyMoves": [
   "f3d4",
   "b2c3"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1r3k1r/pbqp1pp1/4p3/2pnP1B1/3R3P/2P2N1B/PP2QP1P/2K3R1 b - - 0 18",
   "line": [
    "c5d4",
    "f3d4",
    "d5c3",
    "b2c3",
    "c7c3"
   ],
   "finalFen": "1r3k1r/pb1p1pp1/4p3/4P1B1/3N3P/2q4B/P3QP1P/2K3R1 w - - 0 21",
   "kind": "material",
   "finalSan": "Qxc3+",
   "gain": 3,
   "checkedReplies": 4,
   "checkedAlternatives": 36,
   "explanation": "Qxc3+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bd5",
   "alternativeLine": [
    "Bd5",
    "Rg3",
    "Qa5",
    "c4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -59
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "La dama a c3 ataca alhora el cavall i l'alfil i el rei.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1r3k1r/pbqp1pp1/4p3/2pnP1B1/3R3P/2P2N1B/PP2QP1P/2K3R1 b - - 0 18",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "c5d4",
   "f3d4",
   "d5c3",
   "b2c3",
   "c7c3"
  ],
  "evalBefore": 463,
  "publishedAt": 1794880931358
 },
 {
  "id": "hgr_4k3p4ppp4p383B1P21P2nbP1R5rP2R1K3b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4k3/p4ppp/4p3/8/3B1P2/1P2nbP1/R5rP/2R1K3 b - - 9 33",
  "sideToMove": "b",
  "line": [
   "g2a2",
   "d4e3",
   "a2e2",
   "e1f1",
   "e2e3"
  ],
  "sanLine": [
   "Rxa2",
   "Bxe3",
   "Re2+",
   "Kf1",
   "Rxe3"
  ],
  "finalType": "fork",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g2a2",
  "bestMoveSan": "Rxa2",
  "solutionMoves": [
   "g2a2",
   "a2e2",
   "e2e3"
  ],
  "replyMoves": [
   "d4e3",
   "e1f1"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4k3/p4ppp/4p3/8/3B1P2/1P2nbP1/R5rP/2R1K3 b - - 9 33",
   "line": [
    "g2a2",
    "d4e3",
    "a2e2",
    "e1f1",
    "e2e3"
   ],
   "finalFen": "4k3/p4ppp/4p3/8/5P2/1P2rbP1/7P/2R2K2 w - - 0 36",
   "kind": "material",
   "finalSan": "Rxe3",
   "gain": 5,
   "checkedReplies": 18,
   "checkedAlternatives": 30,
   "explanation": "Rxe3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "a5",
   "alternativeLine": [
    "a5",
    "Bd4",
    "Rxh2",
    "Rc3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 38
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Re2+): La torre a e2 ataca alhora l'alfil i el rei. La jugada final (Rxe3) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4k3/p4ppp/4p3/8/3B1P2/1P2nbP1/R5rP/2R1K3 b - - 9 33",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "g2a2",
   "d4e3",
   "a2e2",
   "e1f1",
   "e2e3"
  ],
  "evalBefore": 468,
  "publishedAt": 1794880782618
 },
 {
  "id": "hgr_5rk14R33p3p5Pp11pq3Pn2B4P1P5K5R2w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5rk1/4R3/3p3p/5Pp1/1pq3Pn/2B4P/1P5K/5R2 w - - 0 38",
  "sideToMove": "w",
  "line": [
   "e7g7",
   "g8h8",
   "g7c7",
   "b4c3",
   "c7c4"
  ],
  "sanLine": [
   "Rg7+",
   "Kh8",
   "Rc7+",
   "bxc3",
   "Rxc4"
  ],
  "finalType": "discovery",
  "difficulty": 43,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e7g7",
  "bestMoveSan": "Rg7+",
  "solutionMoves": [
   "e7g7",
   "g7c7",
   "c7c4"
  ],
  "replyMoves": [
   "g8h8",
   "b4c3"
  ],
  "theme": "discovery",
  "tacticKind": "descoberta",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5rk1/4R3/3p3p/5Pp1/1pq3Pn/2B4P/1P5K/5R2 w - - 0 38",
   "line": [
    "e7g7",
    "g8h8",
    "g7c7",
    "b4c3",
    "c7c4"
   ],
   "finalFen": "5r1k/8/3p3p/5Pp1/2R3Pn/2p4P/1P5K/5R2 b - - 0 40",
   "kind": "material",
   "finalSan": "Rxc4",
   "gain": 5,
   "checkedReplies": 20,
   "checkedAlternatives": 27,
   "explanation": "Rxc4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rf2",
   "alternativeLine": [
    "Rf2",
    "Qxc7",
    "Rc2",
    "d5+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1578
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "discovery",
  "finalMotifs": [
   "discovery",
   "major_win"
  ],
  "finalMotifLabel": "descoberta",
  "finalMotifReason": "Segona jugada (Rc7+): En moure a c7 es destapa un escac descobert de l'alfil. La jugada final (Rxc4) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5rk1/4R3/3p3p/5Pp1/1pq3Pn/2B4P/1P5K/5R2 w - - 0 38",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 43,
  "ratingEstimate": null,
  "pv": [
   "e7g7",
   "g8h8",
   "g7c7",
   "b4c3",
   "c7c4"
  ],
  "evalBefore": 350,
  "publishedAt": 1794880425329
 },
 {
  "fen": "3r4/pp1kqQ1R/3p1P2/3Np3/2r1P3/PnP2P2/1P6/1K1R4 w - - 1 33",
  "solutionMoves": [
   "f7e7",
   "e7b7",
   "h7c7"
  ],
  "replyMoves": [
   "d7c6",
   "c6c5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3r4/pp1kqQ1R/3p1P2/3Np3/2r1P3/PnP2P2/1P6/1K1R4 w - - 1 33",
   "line": [
    "f7e7",
    "d7c6",
    "e7b7",
    "c6c5",
    "h7c7"
   ],
   "finalFen": "3r4/pQR5/3p1P2/2kNp3/2r1P3/PnP2P2/1P6/1K1R4 b - - 2 35",
   "kind": "mate",
   "finalSan": "Rc7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 34,
   "explanation": "Rc7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 3900
  },
  "id": "hgr_3r4pp1kqQ1R3p1P23Np32r1P3PnP2P21P61K1R4w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "f7e7",
   "d7c6",
   "e7b7",
   "c6c5",
   "h7c7"
  ],
  "sanLine": [
   "Qxe7+",
   "Kc6",
   "Qxb7+",
   "Kc5",
   "Rc7#"
  ],
  "bestMove": "f7e7",
  "bestMoveSan": "Qxe7+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3r4/pp1kqQ1R/3p1P2/3Np3/2r1P3/PnP2P2/1P6/1K1R4 w - - 1 33",
  "sourceMoveNumber": 33,
  "adaptationNote": null,
  "pv": [
   "f7e7",
   "d7c6",
   "e7b7",
   "c6c5",
   "h7c7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794867819507
 },
 {
  "fen": "3r3k/6pp/b7/8/8/1P3qPP/5Q2/6K1 b - - 1 39",
  "solutionMoves": [
   "d8d1",
   "a6f1",
   "f3g2"
  ],
  "replyMoves": [
   "f2f1",
   "b3b4"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3r3k/6pp/b7/8/8/1P3qPP/5Q2/6K1 b - - 1 39",
   "line": [
    "d8d1",
    "f2f1",
    "a6f1",
    "b3b4",
    "f3g2"
   ],
   "finalFen": "7k/6pp/8/8/1P6/6PP/6q1/3r1bK1 w - - 1 42",
   "kind": "mate",
   "finalSan": "Qg2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 46,
   "explanation": "Qg2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 7634
  },
  "id": "hgr_3r3k6ppb7881P3qPP5Q26K1b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "d8d1",
   "f2f1",
   "a6f1",
   "b3b4",
   "f3g2"
  ],
  "sanLine": [
   "Rd1+",
   "Qf1",
   "Bxf1",
   "b4",
   "Qg2#"
  ],
  "bestMove": "d8d1",
  "bestMoveSan": "Rd1+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3r3k/6pp/b7/8/8/1P3qPP/5Q2/6K1 b - - 1 39",
  "sourceMoveNumber": 39,
  "adaptationNote": null,
  "pv": [
   "d8d1",
   "f2f1",
   "a6f1",
   "b3b4",
   "f3g2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794867601516
 },
 {
  "fen": "3r1n2/1R4p1/5pP1/k1N2P1p/7P/2KP4/6B1/8 w - - 5 44",
  "solutionMoves": [
   "g2c6",
   "c3d3",
   "b7b5"
  ],
  "replyMoves": [
   "d8d3",
   "f8h7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3r1n2/1R4p1/5pP1/k1N2P1p/7P/2KP4/6B1/8 w - - 5 44",
   "line": [
    "g2c6",
    "d8d3",
    "c3d3",
    "f8h7",
    "b7b5"
   ],
   "finalFen": "8/6pn/2B2pP1/kRN2P1p/7P/3K4/8/8 b - - 2 46",
   "kind": "mate",
   "finalSan": "Rb5#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 31,
   "explanation": "Rb5# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 5317
  },
  "id": "hgr_3r1n21R4p15pP1k1N2P1p7P2KP46B18w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g2c6",
   "d8d3",
   "c3d3",
   "f8h7",
   "b7b5"
  ],
  "sanLine": [
   "Bc6",
   "Rxd3+",
   "Kxd3",
   "Nh7",
   "Rb5#"
  ],
  "bestMove": "g2c6",
  "bestMoveSan": "Bc6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3r1n2/1R4p1/5pP1/k1N2P1p/7P/2KP4/6B1/8 w - - 5 44",
  "sourceMoveNumber": 44,
  "adaptationNote": null,
  "pv": [
   "g2c6",
   "d8d3",
   "c3d3",
   "f8h7",
   "b7b5"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794867597319
 },
 {
  "id": "hgr_6k1pQR3p11p3pn1q7P6p1P2B2P5PP13r2K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/pQR3p1/1p3pn1/q7/P6p/1P2B2P/5PP1/3r2K1 w - - 2 33",
  "sideToMove": "w",
  "line": [
   "g1h2",
   "a5e5",
   "f2f4",
   "e5c7",
   "b7c7"
  ],
  "sanLine": [
   "Kh2",
   "Qe5+",
   "f4",
   "Qxc7",
   "Qxc7"
  ],
  "finalType": "major_win",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g1h2",
  "bestMoveSan": "Kh2",
  "solutionMoves": [
   "g1h2",
   "f2f4",
   "b7c7"
  ],
  "replyMoves": [
   "a5e5",
   "e5c7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/pQR3p1/1p3pn1/q7/P6p/1P2B2P/5PP1/3r2K1 w - - 2 33",
   "line": [
    "g1h2",
    "a5e5",
    "f2f4",
    "e5c7",
    "b7c7"
   ],
   "finalFen": "6k1/p1Q3p1/1p3pn1/8/P4P1p/1P2B2P/6PK/3r4 b - - 0 35",
   "kind": "material",
   "finalSan": "Qxc7",
   "gain": 3,
   "checkedReplies": 26,
   "checkedAlternatives": 21,
   "explanation": "Qxc7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qe4",
   "alternativeLine": [
    "Qe4",
    "Nf8",
    "Bd4",
    "Rxd4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -481
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/pQR3p1/1p3pn1/q7/P6p/1P2B2P/5PP1/3r2K1 w - - 2 33",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "g1h2",
   "a5e5",
   "f2f4",
   "e5c7",
   "b7c7"
  ],
  "evalBefore": 552,
  "publishedAt": 1794844898072
 },
 {
  "id": "hgr_6k1pp1B1p23Q2p12r4p7PP3K1P14RP24q3b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/pp1B1p2/3Q2p1/2r4p/7P/P3K1P1/4RP2/4q3 b - - 4 42",
  "sideToMove": "b",
  "line": [
   "c5c3",
   "e3d4",
   "e1d1",
   "d4c3",
   "d1d6"
  ],
  "sanLine": [
   "Rc3+",
   "Kd4",
   "Qd1+",
   "Kxc3",
   "Qxd6"
  ],
  "finalType": "skewer",
  "difficulty": 44,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c5c3",
  "bestMoveSan": "Rc3+",
  "solutionMoves": [
   "c5c3",
   "e1d1",
   "d1d6"
  ],
  "replyMoves": [
   "e3d4",
   "d4c3"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/pp1B1p2/3Q2p1/2r4p/7P/P3K1P1/4RP2/4q3 b - - 4 42",
   "line": [
    "c5c3",
    "e3d4",
    "e1d1",
    "d4c3",
    "d1d6"
   ],
   "finalFen": "6k1/pp1B1p2/3q2p1/7p/7P/P1K3P1/4RP2/8 w - - 0 45",
   "kind": "material",
   "finalSan": "Qxd6",
   "gain": 4,
   "checkedReplies": 28,
   "checkedAlternatives": 25,
   "explanation": "Qxd6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qxe2",
   "alternativeLine": [
    "Qxe2",
    "Qd4",
    "b5",
    "Bc6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -355
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Qd1+): La dama a d1 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Qxd6) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/pp1B1p2/3Q2p1/2r4p/7P/P3K1P1/4RP2/4q3 b - - 4 42",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 44,
  "ratingEstimate": null,
  "pv": [
   "c5c3",
   "e3d4",
   "e1d1",
   "d4c3",
   "d1d6"
  ],
  "evalBefore": 612,
  "publishedAt": 1794844602776
 },
 {
  "id": "hgr_5rk16pppp5b83Q2PPPb63Bp34K3b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5rk1/6pp/pp5b/8/3Q2PP/Pb6/3Bp3/4K3 b - - 1 41",
  "sideToMove": "b",
  "line": [
   "b3d1",
   "d4c4",
   "g8h8",
   "c4e2",
   "d1e2"
  ],
  "sanLine": [
   "Bd1",
   "Qc4+",
   "Kh8",
   "Qxe2",
   "Bxe2"
  ],
  "finalType": "major_win",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b3d1",
  "bestMoveSan": "Bd1",
  "solutionMoves": [
   "b3d1",
   "g8h8",
   "d1e2"
  ],
  "replyMoves": [
   "d4c4",
   "c4e2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5rk1/6pp/pp5b/8/3Q2PP/Pb6/3Bp3/4K3 b - - 1 41",
   "line": [
    "b3d1",
    "d4c4",
    "g8h8",
    "c4e2",
    "d1e2"
   ],
   "finalFen": "5r1k/6pp/pp5b/8/6PP/P7/3Bb3/4K3 w - - 0 44",
   "kind": "material",
   "finalSan": "Bxe2",
   "gain": 5,
   "checkedReplies": 12,
   "checkedAlternatives": 25,
   "explanation": "Bxe2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bxd2+",
   "alternativeLine": [
    "Bxd2+",
    "Kxd1",
    "Ba5",
    "Qxa6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -107
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 8 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5rk1/6pp/pp5b/8/3Q2PP/Pb6/3Bp3/4K3 b - - 1 41",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "b3d1",
   "d4c4",
   "g8h8",
   "c4e2",
   "d1e2"
  ],
  "evalBefore": 693,
  "publishedAt": 1794844559422
 },
 {
  "id": "hgr_r2qkr2pp2b1p181PP3Np4Q1nPP2p2P11B1PnP24R",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r2qkr2/pp2b1p1/8/1PP3Np/4Q1nP/P2p2P1/1B1PnP2/4RR1K b q - 0 22",
  "sideToMove": "b",
  "line": [
   "g4f2",
   "f1f2",
   "e2g3",
   "h1g1",
   "g3e4"
  ],
  "sanLine": [
   "Nxf2+",
   "Rxf2",
   "Nxg3+",
   "Kg1",
   "Nxe4"
  ],
  "finalType": "fork",
  "difficulty": 58,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g4f2",
  "bestMoveSan": "Nxf2+",
  "solutionMoves": [
   "g4f2",
   "e2g3",
   "g3e4"
  ],
  "replyMoves": [
   "f1f2",
   "h1g1"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r2qkr2/pp2b1p1/8/1PP3Np/4Q1nP/P2p2P1/1B1PnP2/4RR1K b q - 0 22",
   "line": [
    "g4f2",
    "f1f2",
    "e2g3",
    "h1g1",
    "g3e4"
   ],
   "finalFen": "r2qkr2/pp2b1p1/8/1PP3Np/4n2P/P2p4/1B1P1R2/4R1K1 w q - 0 25",
   "kind": "material",
   "finalSan": "Nxe4",
   "gain": 3,
   "checkedReplies": 38,
   "checkedAlternatives": 28,
   "explanation": "Nxe4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rf6",
   "alternativeLine": [
    "Rf6",
    "Qxb7",
    "Ne2+",
    "Rfxe2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -686
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "n",
     "offerUci": "g4f2",
     "replyUci": "f1f2",
     "square": "f2",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 533
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nxg3+): El cavall a g3 ataca alhora la dama i el rei. La jugada final (Nxe4) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r2qkr2/pp2b1p1/8/1PP3Np/4Q1nP/P2p2P1/1B1PnP2/4RR1K b q - 0 22",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 58,
  "ratingEstimate": null,
  "pv": [
   "g4f2",
   "f1f2",
   "e2g3",
   "h1g1",
   "g3e4"
  ],
  "evalBefore": 458,
  "publishedAt": 1794783213708
 },
 {
  "id": "hgr_rq2r1k12p1bpppp1Qpb3P2N43BP382P2PPPR2R2K",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "rq2r1k1/2p1bppp/p1Qpb3/P2N4/3BP3/8/2P2PPP/R2R2K1 w - - 2 19",
  "sideToMove": "w",
  "line": [
   "d5c7",
   "e8c8",
   "c6a8",
   "b8a8",
   "c7a8"
  ],
  "sanLine": [
   "Nxc7",
   "Rc8",
   "Qxa8",
   "Qxa8",
   "Nxa8"
  ],
  "finalType": "major_win",
  "difficulty": 70,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d5c7",
  "bestMoveSan": "Nxc7",
  "solutionMoves": [
   "d5c7",
   "c6a8",
   "c7a8"
  ],
  "replyMoves": [
   "e8c8",
   "b8a8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "rq2r1k1/2p1bppp/p1Qpb3/P2N4/3BP3/8/2P2PPP/R2R2K1 w - - 2 19",
   "line": [
    "d5c7",
    "e8c8",
    "c6a8",
    "b8a8",
    "c7a8"
   ],
   "finalFen": "N1r3k1/4bppp/p2pb3/P7/3BP3/8/2P2PPP/R2R2K1 b - - 0 21",
   "kind": "material",
   "finalSan": "Nxa8",
   "gain": 3,
   "checkedReplies": 33,
   "checkedAlternatives": 36,
   "explanation": "Nxa8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nxe6",
   "alternativeLine": [
    "Nxe6",
    "fxe6",
    "e5",
    "dxe5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -505
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "c6a8",
     "replyUci": "b8a8",
     "square": "a8",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 547
    },
    {
     "kind": "refused",
     "step": 1,
     "offered": "n",
     "offerUci": "d5c7",
     "replyUci": "e8c8",
     "captureUci": "b8c7",
     "acceptedFen": "r3r1k1/2q1bppp/p1Qpb3/P7/3BP3/8/2P2PPP/R2R2K1 w - - 0 20",
     "square": "c7",
     "loss": 2,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 634
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 6 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "rq2r1k1/2p1bppp/p1Qpb3/P2N4/3BP3/8/2P2PPP/R2R2K1 w - - 2 19",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 70,
  "ratingEstimate": null,
  "pv": [
   "d5c7",
   "e8c8",
   "c6a8",
   "b8a8",
   "c7a8"
  ],
  "evalBefore": 532,
  "publishedAt": 1794783141293
 },
 {
  "id": "hgr_2qR1bk1r6p4pp2Q4p1B2p2P24P2P5P26K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2qR1bk1/r6p/4pp2/Q4p1B/2p2P2/4P2P/5P2/6K1 w - - 8 39",
  "sideToMove": "w",
  "line": [
   "d8f8",
   "c8f8",
   "a5a7",
   "f8g7",
   "a7g7"
  ],
  "sanLine": [
   "Rxf8+",
   "Qxf8",
   "Qxa7",
   "Qg7+",
   "Qxg7+"
  ],
  "finalType": "major_win",
  "difficulty": 50,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d8f8",
  "bestMoveSan": "Rxf8+",
  "solutionMoves": [
   "d8f8",
   "a5a7",
   "a7g7"
  ],
  "replyMoves": [
   "c8f8",
   "f8g7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2qR1bk1/r6p/4pp2/Q4p1B/2p2P2/4P2P/5P2/6K1 w - - 8 39",
   "line": [
    "d8f8",
    "c8f8",
    "a5a7",
    "f8g7",
    "a7g7"
   ],
   "finalFen": "6k1/6Qp/4pp2/5p1B/2p2P2/4P2P/5P2/6K1 b - - 0 41",
   "kind": "material",
   "finalSan": "Qxg7+",
   "gain": 3,
   "checkedReplies": 1,
   "checkedAlternatives": 5,
   "explanation": "Qxg7+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kf1",
   "alternativeLine": [
    "Kf1",
    "Qxa7",
    "Be2",
    "c3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -798
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "r",
     "offerUci": "d8f8",
     "replyUci": "c8f8",
     "square": "f8",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 556
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 12 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2qR1bk1/r6p/4pp2/Q4p1B/2p2P2/4P2P/5P2/6K1 w - - 8 39",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 50,
  "ratingEstimate": null,
  "pv": [
   "d8f8",
   "c8f8",
   "a5a7",
   "f8g7",
   "a7g7"
  ],
  "evalBefore": 385,
  "publishedAt": 1794783132686
 },
 {
  "fen": "1Q6/p2Q4/kp6/2r1p2p/4P3/P1P2P2/1P1n4/1K6 w - - 5 42",
  "solutionMoves": [
   "b1a2",
   "a3a4",
   "b8a7"
  ],
  "replyMoves": [
   "c5c6",
   "a6a5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "1Q6/p2Q4/kp6/2r1p2p/4P3/P1P2P2/1P1n4/1K6 w - - 5 42",
   "line": [
    "b1a2",
    "c5c6",
    "a3a4",
    "a6a5",
    "b8a7"
   ],
   "finalFen": "8/Q2Q4/1pr5/k3p2p/P3P3/2P2P2/KP1n4/8 b - - 0 44",
   "kind": "mate",
   "finalSan": "Qbxa7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 4,
   "explanation": "Qbxa7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 3278
  },
  "id": "hgr_1Q6p2Q4kp62r1p2p4P3P1P2P21P1n41K6w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "b1a2",
   "c5c6",
   "a3a4",
   "a6a5",
   "b8a7"
  ],
  "sanLine": [
   "Ka2",
   "Rc6",
   "a4",
   "Ka5",
   "Qbxa7#"
  ],
  "bestMove": "b1a2",
  "bestMoveSan": "Ka2",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "1Q6/p2Q4/kp6/2r1p2p/4P3/P1P2P2/1P1n4/1K6 w - - 5 42",
  "sourceMoveNumber": 42,
  "adaptationNote": null,
  "pv": [
   "b1a2",
   "c5c6",
   "a3a4",
   "a6a5",
   "b8a7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794769236800
 },
 {
  "id": "hgr_1k5rp6r5p2Q3pb21PP3p14B1R15P1P3R3Kb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1k5r/p6r/5p2/Q3pb2/1PP3p1/4B1R1/5P1P/3R3K b - - 0 35",
  "sideToMove": "b",
  "line": [
   "h7h2",
   "h1g1",
   "h2h1",
   "g1g2",
   "h8h2"
  ],
  "sanLine": [
   "Rxh2+",
   "Kg1",
   "Rh1+",
   "Kg2",
   "R8h2#"
  ],
  "finalType": "mate",
  "difficulty": 53,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h7h2",
  "bestMoveSan": "Rxh2+",
  "solutionMoves": [
   "h7h2",
   "h2h1",
   "h8h2"
  ],
  "replyMoves": [
   "h1g1",
   "g1g2"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1k5r/p6r/5p2/Q3pb2/1PP3p1/4B1R1/5P1P/3R3K b - - 0 35",
   "line": [
    "h7h2",
    "h1g1",
    "h2h1",
    "g1g2",
    "h8h2"
   ],
   "finalFen": "1k6/p7/5p2/Q3pb2/1PP3p1/4B1R1/5PKr/3R3r w - - 4 38",
   "kind": "mate",
   "finalSan": "R8h2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 34,
   "explanation": "R8h2# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 34 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Be4+",
   "alternativeLine": [
    "Be4+",
    "Rf3",
    "Bxf3+",
    "Kg3"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": 3
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "skewer",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1k5r/p6r/5p2/Q3pb2/1PP3p1/4B1R1/5P1P/3R3K b - - 0 35",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 53,
  "ratingEstimate": null,
  "pv": [
   "h7h2",
   "h1g1",
   "h2h1",
   "g1g2",
   "h8h2"
  ],
  "evalBefore": 9970,
  "publishedAt": 1794751493204
 },
 {
  "id": "hgr_1R66pk8p4q24R32P3P11PKQ1P1Pr7b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1R6/6pk/8/p4q2/4R3/2P3P1/1PKQ1P1P/r7 b - - 0 33",
  "sideToMove": "b",
  "line": [
   "f5e4",
   "d2d3",
   "a1c1",
   "c2c1",
   "e4d3"
  ],
  "sanLine": [
   "Qxe4+",
   "Qd3",
   "Rc1+",
   "Kxc1",
   "Qxd3"
  ],
  "finalType": "major_win",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f5e4",
  "bestMoveSan": "Qxe4+",
  "solutionMoves": [
   "f5e4",
   "a1c1",
   "e4d3"
  ],
  "replyMoves": [
   "d2d3",
   "c2c1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1R6/6pk/8/p4q2/4R3/2P3P1/1PKQ1P1P/r7 b - - 0 33",
   "line": [
    "f5e4",
    "d2d3",
    "a1c1",
    "c2c1",
    "e4d3"
   ],
   "finalFen": "1R6/6pk/8/p7/8/2Pq2P1/1P3P1P/2K5 w - - 0 36",
   "kind": "material",
   "finalSan": "Qxd3",
   "gain": 9,
   "checkedReplies": 20,
   "checkedAlternatives": 7,
   "explanation": "Qxd3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 9 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qg6",
   "alternativeLine": [
    "Qg6",
    "Rh8+",
    "Kxh8",
    "Qxg6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1369
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 9 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1R6/6pk/8/p4q2/4R3/2P3P1/1PKQ1P1P/r7 b - - 0 33",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "f5e4",
   "d2d3",
   "a1c1",
   "c2c1",
   "e4d3"
  ],
  "evalBefore": 314,
  "publishedAt": 1794751357353
 },
 {
  "id": "hgr_6rkpp2bp1p2n4Q3b1p2q72P2N2P3RP1P4K1R1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6rk/pp2bp1p/2n4Q/3b1p2/q7/2P2N2/P3RP1P/4K1R1 w - - 2 24",
  "sideToMove": "w",
  "line": [
   "g1g8",
   "h8g8",
   "f3g5",
   "a4h4",
   "h6h4"
  ],
  "sanLine": [
   "Rxg8+",
   "Kxg8",
   "Ng5",
   "Qh4",
   "Qxh4"
  ],
  "finalType": "major_win",
  "difficulty": 58,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g1g8",
  "bestMoveSan": "Rxg8+",
  "solutionMoves": [
   "g1g8",
   "f3g5",
   "h6h4"
  ],
  "replyMoves": [
   "h8g8",
   "a4h4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6rk/pp2bp1p/2n4Q/3b1p2/q7/2P2N2/P3RP1P/4K1R1 w - - 2 24",
   "line": [
    "g1g8",
    "h8g8",
    "f3g5",
    "a4h4",
    "h6h4"
   ],
   "finalFen": "6k1/pp2bp1p/2n5/3b1pN1/7Q/2P5/P3RP1P/4K3 b - - 0 26",
   "kind": "material",
   "finalSan": "Qxh4",
   "gain": 6,
   "checkedReplies": 33,
   "checkedAlternatives": 30,
   "explanation": "Qxh4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qxh7+",
   "alternativeLine": [
    "Qxh7+",
    "Qxh7",
    "Nxh7",
    "Kxh7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -674
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 2,
     "offered": "n",
     "offerUci": "f3g5",
     "replyUci": "a4h4",
     "captureUci": "e7g5",
     "acceptedFen": "6k1/pp3p1p/2n4Q/3b1pb1/q7/2P5/P3RP1P/4K3 w - - 0 26",
     "square": "g5",
     "loss": 3,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "mate",
     "captureEval": 1
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 9 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6rk/pp2bp1p/2n4Q/3b1p2/q7/2P2N2/P3RP1P/4K1R1 w - - 2 24",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 58,
  "ratingEstimate": null,
  "pv": [
   "g1g8",
   "h8g8",
   "f3g5",
   "a4h4",
   "h6h4"
  ],
  "evalBefore": 831,
  "publishedAt": 1794751290512
 },
 {
  "id": "hgr_1R3b1kp6p4pp1P5q26r14Pn21Q3P25R1Kw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1R3b1k/p6p/4pp1P/5q2/6r1/4Pn2/1Q3P2/5R1K w - - 0 40",
  "sideToMove": "w",
  "line": [
   "b8f8",
   "g4g8",
   "b2f6",
   "f5f6",
   "f8f6"
  ],
  "sanLine": [
   "Rxf8+",
   "Rg8",
   "Qxf6+",
   "Qxf6",
   "Rxf6"
  ],
  "finalType": "pin",
  "difficulty": 54,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b8f8",
  "bestMoveSan": "Rxf8+",
  "solutionMoves": [
   "b8f8",
   "b2f6",
   "f8f6"
  ],
  "replyMoves": [
   "g4g8",
   "f5f6"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1R3b1k/p6p/4pp1P/5q2/6r1/4Pn2/1Q3P2/5R1K w - - 0 40",
   "line": [
    "b8f8",
    "g4g8",
    "b2f6",
    "f5f6",
    "f8f6"
   ],
   "finalFen": "6rk/p6p/4pR1P/8/8/4Pn2/5P2/5R1K b - - 0 42",
   "kind": "material",
   "finalSan": "Rxf6",
   "gain": 4,
   "checkedReplies": 24,
   "checkedAlternatives": 14,
   "explanation": "Rxf6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rxg8+",
   "alternativeLine": [
    "Rxg8+",
    "Kxg8",
    "Kg2",
    "Nh4+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -748
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "b2f6",
     "replyUci": "f5f6",
     "square": "f6",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 1,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 621
    }
   ]
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "Primera jugada (Rxf8+): La torre a f8 clava el peó contra la dama. La jugada final (Rxf6) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1R3b1k/p6p/4pp1P/5q2/6r1/4Pn2/1Q3P2/5R1K w - - 0 40",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 54,
  "ratingEstimate": null,
  "pv": [
   "b8f8",
   "g4g8",
   "b2f6",
   "f5f6",
   "f8f6"
  ],
  "evalBefore": 536,
  "publishedAt": 1794695641113
 },
 {
  "id": "hgr_85p2p3p35p2PPp1nP1k2Nr1R1P1K4P18b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/5p2/p3p3/5p2/PPp1nP1k/2Nr1R1P/1K4P1/8 b - - 2 47",
  "sideToMove": "b",
  "line": [
   "e4c3",
   "f3d3",
   "c3a4",
   "b2c2",
   "c4d3"
  ],
  "sanLine": [
   "Nxc3",
   "Rxd3",
   "Nxa4+",
   "Kc2",
   "cxd3+"
  ],
  "finalType": "major_win",
  "difficulty": 31,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e4c3",
  "bestMoveSan": "Nxc3",
  "solutionMoves": [
   "e4c3",
   "c3a4",
   "c4d3"
  ],
  "replyMoves": [
   "f3d3",
   "b2c2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/5p2/p3p3/5p2/PPp1nP1k/2Nr1R1P/1K4P1/8 b - - 2 47",
   "line": [
    "e4c3",
    "f3d3",
    "c3a4",
    "b2c2",
    "c4d3"
   ],
   "finalFen": "8/5p2/p3p3/5p2/nP3P1k/3p3P/2K3P1/8 w - - 0 50",
   "kind": "material",
   "finalSan": "cxd3+",
   "gain": 3,
   "checkedReplies": 6,
   "checkedAlternatives": 9,
   "explanation": "cxd3+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nb6",
   "alternativeLine": [
    "Nb6",
    "Rc3",
    "Nd5",
    "Ra3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -117
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/5p2/p3p3/5p2/PPp1nP1k/2Nr1R1P/1K4P1/8 b - - 2 47",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 31,
  "ratingEstimate": null,
  "pv": [
   "e4c3",
   "f3d3",
   "c3a4",
   "b2c2",
   "c4d3"
  ],
  "evalBefore": 457,
  "publishedAt": 1794695544799
 },
 {
  "id": "hgr_4r1k12q2pb12p1B1p1pr2p2p2Q1n2P3NB1P11PPR",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4r1k1/2q2pb1/2p1B1p1/pr2p2p/2Q1n2P/3NB1P1/1PPR1P2/3R2K1 b - - 1 27",
  "sideToMove": "b",
  "line": [
   "e4d2",
   "e6f7",
   "c7f7",
   "c4f7",
   "g8f7"
  ],
  "sanLine": [
   "Nxd2",
   "Bxf7+",
   "Qxf7",
   "Qxf7+",
   "Kxf7"
  ],
  "finalType": "major_win",
  "difficulty": 53,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e4d2",
  "bestMoveSan": "Nxd2",
  "solutionMoves": [
   "e4d2",
   "c7f7",
   "g8f7"
  ],
  "replyMoves": [
   "e6f7",
   "c4f7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4r1k1/2q2pb1/2p1B1p1/pr2p2p/2Q1n2P/3NB1P1/1PPR1P2/3R2K1 b - - 1 27",
   "line": [
    "e4d2",
    "e6f7",
    "c7f7",
    "c4f7",
    "g8f7"
   ],
   "finalFen": "4r3/5kb1/2p3p1/pr2p2p/7P/3NB1P1/1PPn1P2/3R2K1 w - - 0 30",
   "kind": "material",
   "finalSan": "Kxf7",
   "gain": 4,
   "checkedReplies": 30,
   "checkedAlternatives": 2,
   "explanation": "Kxf7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kh7",
   "alternativeLine": [
    "Kh7",
    "Qxe8",
    "e4",
    "Rxd2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -982
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "c7f7",
     "replyUci": "c4f7",
     "square": "f7",
     "loss": 2,
     "kingInCheck": true,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 361
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 7 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4r1k1/2q2pb1/2p1B1p1/pr2p2p/2Q1n2P/3NB1P1/1PPR1P2/3R2K1 b - - 1 27",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 53,
  "ratingEstimate": null,
  "pv": [
   "e4d2",
   "e6f7",
   "c7f7",
   "c4f7",
   "g8f7"
  ],
  "evalBefore": 378,
  "publishedAt": 1794695294428
 },
 {
  "fen": "3r2k1/1p3p2/3pqPp1/p1rNp1Q1/4P2P/PnP2P2/1P6/1K1R3R w - a6 0 28",
  "solutionMoves": [
   "g5h6",
   "d1d2",
   "h6g7"
  ],
  "replyMoves": [
   "b3d2",
   "d8e8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3r2k1/1p3p2/3pqPp1/p1rNp1Q1/4P2P/PnP2P2/1P6/1K1R3R w - a6 0 28",
   "line": [
    "g5h6",
    "b3d2",
    "d1d2",
    "d8e8",
    "h6g7"
   ],
   "finalFen": "4r1k1/1p3pQ1/3pqPp1/p1rNp3/4P2P/P1P2P2/1P1R4/1K5R b - - 2 30",
   "kind": "mate",
   "finalSan": "Qg7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 36,
   "explanation": "Qg7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 4397
  },
  "id": "hgr_3r2k11p3p23pqPp1p1rNp1Q14P2PPnP2P21P61K1",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g5h6",
   "b3d2",
   "d1d2",
   "d8e8",
   "h6g7"
  ],
  "sanLine": [
   "Qh6",
   "Nd2+",
   "Rxd2",
   "Re8",
   "Qg7#"
  ],
  "bestMove": "g5h6",
  "bestMoveSan": "Qh6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3r2k1/1p3p2/3pqPp1/p1rNp1Q1/4P2P/PnP2P2/1P6/1K1R3R w - a6 0 28",
  "sourceMoveNumber": 28,
  "adaptationNote": null,
  "pv": [
   "g5h6",
   "b3d2",
   "d1d2",
   "d8e8",
   "h6g7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794680619630
 },
 {
  "id": "hgr_6rk1b3p1ppp3P22p2B22P5P6Q1P1qN1PP5RK1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6rk/1b3p1p/pp3P2/2p2B2/2P5/P6Q/1P1qN1PP/5RK1 b - - 2 28",
  "sideToMove": "b",
  "line": [
   "g8g2",
   "h3g2",
   "b7g2",
   "g1g2",
   "d2e2"
  ],
  "sanLine": [
   "Rxg2+",
   "Qxg2",
   "Bxg2",
   "Kxg2",
   "Qxe2+"
  ],
  "finalType": "fork",
  "difficulty": 53,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g8g2",
  "bestMoveSan": "Rxg2+",
  "solutionMoves": [
   "g8g2",
   "b7g2",
   "d2e2"
  ],
  "replyMoves": [
   "h3g2",
   "g1g2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6rk/1b3p1p/pp3P2/2p2B2/2P5/P6Q/1P1qN1PP/5RK1 b - - 2 28",
   "line": [
    "g8g2",
    "h3g2",
    "b7g2",
    "g1g2",
    "d2e2"
   ],
   "finalFen": "7k/5p1p/pp3P2/2p2B2/2P5/P7/1P2q1KP/5R2 w - - 0 31",
   "kind": "material",
   "finalSan": "Qxe2+",
   "gain": 5,
   "checkedReplies": 5,
   "checkedAlternatives": 23,
   "explanation": "Qxe2+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "b5",
   "alternativeLine": [
    "b5",
    "Bg4",
    "Qxb2",
    "Rf5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -101
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "r",
     "offerUci": "g8g2",
     "replyUci": "h3g2",
     "square": "g2",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 375
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "skewer",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "La dama a e2 ataca alhora la torre i el rei.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6rk/1b3p1p/pp3P2/2p2B2/2P5/P6Q/1P1qN1PP/5RK1 b - - 2 28",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 53,
  "ratingEstimate": null,
  "pv": [
   "g8g2",
   "h3g2",
   "b7g2",
   "g1g2",
   "d2e2"
  ],
  "evalBefore": 325,
  "publishedAt": 1794663665152
 },
 {
  "id": "hgr_7k6p11P1p2Qpp2P1K1P1r4P1r788b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7k/6p1/1P1p2Qp/p2P1K1P/1r4P1/r7/8/8 b - - 7 42",
  "sideToMove": "b",
  "line": [
   "a3f3",
   "f5e6",
   "f3f6",
   "g6f6",
   "g7f6"
  ],
  "sanLine": [
   "Rf3+",
   "Ke6",
   "Rf6+",
   "Qxf6",
   "gxf6"
  ],
  "finalType": "major_win",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a3f3",
  "bestMoveSan": "Rf3+",
  "solutionMoves": [
   "a3f3",
   "f3f6",
   "g7f6"
  ],
  "replyMoves": [
   "f5e6",
   "g6f6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7k/6p1/1P1p2Qp/p2P1K1P/1r4P1/r7/8/8 b - - 7 42",
   "line": [
    "a3f3",
    "f5e6",
    "f3f6",
    "g6f6",
    "g7f6"
   ],
   "finalFen": "7k/8/1P1pKp1p/p2P3P/1r4P1/8/8/8 w - - 0 45",
   "kind": "material",
   "finalSan": "gxf6",
   "gain": 3,
   "checkedReplies": 8,
   "checkedAlternatives": 14,
   "explanation": "gxf6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rb3",
   "alternativeLine": [
    "Rb3",
    "Qd8+",
    "Kh7",
    "Qxd6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -722
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "f3f6",
     "replyUci": "g6f6",
     "square": "f6",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 791
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7k/6p1/1P1p2Qp/p2P1K1P/1r4P1/r7/8/8 b - - 7 42",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "a3f3",
   "f5e6",
   "f3f6",
   "g6f6",
   "g7f6"
  ],
  "evalBefore": 518,
  "publishedAt": 1794663565851
 },
 {
  "id": "hgr_4k2r1p4pp3Q1pb11p2n384P1P1PPqN1P1P4KB1Rb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4k2r/1p4pp/3Q1pb1/1p2n3/8/4P1P1/PPqN1P1P/4KB1R b k - 2 20",
  "sideToMove": "b",
  "line": [
   "c2c1",
   "e1e2",
   "g6d3",
   "d6d3",
   "e5d3"
  ],
  "sanLine": [
   "Qc1+",
   "Ke2",
   "Bd3+",
   "Qxd3",
   "Nxd3"
  ],
  "finalType": "major_win",
  "difficulty": 57,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c2c1",
  "bestMoveSan": "Qc1+",
  "solutionMoves": [
   "c2c1",
   "g6d3",
   "e5d3"
  ],
  "replyMoves": [
   "e1e2",
   "d6d3"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4k2r/1p4pp/3Q1pb1/1p2n3/8/4P1P1/PPqN1P1P/4KB1R b k - 2 20",
   "line": [
    "c2c1",
    "e1e2",
    "g6d3",
    "d6d3",
    "e5d3"
   ],
   "finalFen": "4k2r/1p4pp/5p2/1p6/8/3nP1P1/PP1NKP1P/2q2B1R w k - 0 23",
   "kind": "material",
   "finalSan": "Nxd3",
   "gain": 3,
   "checkedReplies": 20,
   "checkedAlternatives": 34,
   "explanation": "Nxd3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "O-O",
   "alternativeLine": [
    "O-O",
    "Qd5+",
    "Kh8",
    "Bg2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -505
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "b",
     "offerUci": "g6d3",
     "replyUci": "d6d3",
     "square": "d3",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 1,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 665
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 6 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4k2r/1p4pp/3Q1pb1/1p2n3/8/4P1P1/PPqN1P1P/4KB1R b k - 2 20",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 57,
  "ratingEstimate": null,
  "pv": [
   "c2c1",
   "e1e2",
   "g6d3",
   "d6d3",
   "e5d3"
  ],
  "evalBefore": 544,
  "publishedAt": 1794663349411
 },
 {
  "id": "hgr_bn3k27p4P1pN1ppPB33r482P2PPPq3QK1Rb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "bn3k2/7p/4P1pN/1ppPB3/3r4/8/2P2PPP/q3QK1R b - - 6 28",
  "sideToMove": "b",
  "line": [
   "a1e1",
   "f1e1",
   "d4e4",
   "e1d2",
   "e4e5"
  ],
  "sanLine": [
   "Qxe1+",
   "Kxe1",
   "Re4+",
   "Kd2",
   "Rxe5"
  ],
  "finalType": "fork",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a1e1",
  "bestMoveSan": "Qxe1+",
  "solutionMoves": [
   "a1e1",
   "d4e4",
   "e4e5"
  ],
  "replyMoves": [
   "f1e1",
   "e1d2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "bn3k2/7p/4P1pN/1ppPB3/3r4/8/2P2PPP/q3QK1R b - - 6 28",
   "line": [
    "a1e1",
    "f1e1",
    "d4e4",
    "e1d2",
    "e4e5"
   ],
   "finalFen": "bn3k2/7p/4P1pN/1ppPr3/8/8/2PK1PPP/7R w - - 0 31",
   "kind": "material",
   "finalSan": "Rxe5",
   "gain": 3,
   "checkedReplies": 25,
   "checkedAlternatives": 21,
   "explanation": "Rxe5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nc6",
   "alternativeLine": [
    "Nc6",
    "Bf6",
    "Na5",
    "f3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -265
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Re4+): La torre a e4 ataca alhora l'alfil i el rei. La jugada final (Rxe5) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "bn3k2/7p/4P1pN/1ppPB3/3r4/8/2P2PPP/q3QK1R b - - 6 28",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "a1e1",
   "f1e1",
   "d4e4",
   "e1d2",
   "e4e5"
  ],
  "evalBefore": 377,
  "publishedAt": 1794613215498
 },
 {
  "id": "hgr_6kr1p3p2pR2pBp13pP2p3n3P85PPK8w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6kr/1p3p2/pR2pBp1/3pP2p/3n3P/8/5PPK/8 w - - 1 37",
  "sideToMove": "w",
  "line": [
   "b6b7",
   "g8h7",
   "f6h8",
   "h7h8",
   "b7f7"
  ],
  "sanLine": [
   "Rxb7",
   "Kh7",
   "Bxh8",
   "Kxh8",
   "Rxf7"
  ],
  "finalType": "major_win",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b6b7",
  "bestMoveSan": "Rxb7",
  "solutionMoves": [
   "b6b7",
   "f6h8",
   "b7f7"
  ],
  "replyMoves": [
   "g8h7",
   "h7h8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6kr/1p3p2/pR2pBp1/3pP2p/3n3P/8/5PPK/8 w - - 1 37",
   "line": [
    "b6b7",
    "g8h7",
    "f6h8",
    "h7h8",
    "b7f7"
   ],
   "finalFen": "7k/5R2/p3p1p1/3pP2p/3n3P/8/5PPK/8 b - - 0 39",
   "kind": "material",
   "finalSan": "Rxf7",
   "gain": 4,
   "checkedReplies": 10,
   "checkedAlternatives": 19,
   "explanation": "Rxf7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kg3",
   "alternativeLine": [
    "Kg3",
    "Kg7",
    "Kf4",
    "Nc2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 74
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6kr/1p3p2/pR2pBp1/3pP2p/3n3P/8/5PPK/8 w - - 1 37",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "b6b7",
   "g8h7",
   "f6h8",
   "h7h8",
   "b7f7"
  ],
  "evalBefore": 314,
  "publishedAt": 1794613194434
 },
 {
  "id": "hgr_4r1k1p4pp14r2pP1p1n32p1QqPB5B1P1P4K1R6Rb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4r1k1/p4pp1/4r2p/P1p1n3/2p1QqPB/5B1P/1P4K1/R6R b - - 8 29",
  "sideToMove": "b",
  "line": [
   "f4d2",
   "e4e2",
   "e5f3",
   "e2d2",
   "f3d2"
  ],
  "sanLine": [
   "Qd2+",
   "Qe2",
   "Nxf3",
   "Qxd2",
   "Nxd2"
  ],
  "finalType": "major_win",
  "difficulty": 38,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f4d2",
  "bestMoveSan": "Qd2+",
  "solutionMoves": [
   "f4d2",
   "e5f3",
   "f3d2"
  ],
  "replyMoves": [
   "e4e2",
   "e2d2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4r1k1/p4pp1/4r2p/P1p1n3/2p1QqPB/5B1P/1P4K1/R6R b - - 8 29",
   "line": [
    "f4d2",
    "e4e2",
    "e5f3",
    "e2d2",
    "f3d2"
   ],
   "finalFen": "4r1k1/p4pp1/4r2p/P1p5/2p3PB/7P/1P1n2K1/R6R w - - 0 32",
   "kind": "material",
   "finalSan": "Nxd2",
   "gain": 3,
   "checkedReplies": 31,
   "checkedAlternatives": 35,
   "explanation": "Nxd2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nxh4+",
   "alternativeLine": [
    "Nxh4+",
    "Kg3",
    "Ng6",
    "Rhe1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -371
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4r1k1/p4pp1/4r2p/P1p1n3/2p1QqPB/5B1P/1P4K1/R6R b - - 8 29",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 38,
  "ratingEstimate": null,
  "pv": [
   "f4d2",
   "e4e2",
   "e5f3",
   "e2d2",
   "f3d2"
  ],
  "evalBefore": 374,
  "publishedAt": 1794613122438
 },
 {
  "fen": "5k2/7p/1r2p3/7B/p5PP/4P3/p7/3K4 b - - 1 45",
  "solutionMoves": [
   "b6b2",
   "h7g6",
   "a2a1q"
  ],
  "replyMoves": [
   "h5g6",
   "g4g5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "5k2/7p/1r2p3/7B/p5PP/4P3/p7/3K4 b - - 1 45",
   "line": [
    "b6b2",
    "h5g6",
    "h7g6",
    "g4g5",
    "a2a1q"
   ],
   "finalFen": "5k2/8/4p1p1/6P1/p6P/4P3/1r6/q2K4 w - - 0 48",
   "kind": "mate",
   "finalSan": "a1=Q#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 19,
   "explanation": "a1=Q# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 8474
  },
  "id": "hgr_5k27p1r2p37Bp5PP4P3p73K4b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "b6b2",
   "h5g6",
   "h7g6",
   "g4g5",
   "a2a1q"
  ],
  "sanLine": [
   "Rb2",
   "Bg6",
   "hxg6",
   "g5",
   "a1=Q#"
  ],
  "bestMove": "b6b2",
  "bestMoveSan": "Rb2",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "5k2/7p/1r2p3/7B/p5PP/4P3/p7/3K4 b - - 1 45",
  "sourceMoveNumber": 45,
  "adaptationNote": null,
  "pv": [
   "b6b2",
   "h5g6",
   "h7g6",
   "g4g5",
   "a2a1q"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794599713998
 },
 {
  "id": "hgr_8p2k4P71p5p2pp1prR82P2PQ17Kb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/p2k4/P7/1p5p/2pp1prR/8/2P2PQ1/7K b - - 0 52",
  "sideToMove": "b",
  "line": [
   "g4h4",
   "h1g1",
   "h4g4",
   "g2g4",
   "h5g4"
  ],
  "sanLine": [
   "Rxh4+",
   "Kg1",
   "Rg4",
   "Qxg4+",
   "hxg4"
  ],
  "finalType": "major_win",
  "difficulty": 31,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g4h4",
  "bestMoveSan": "Rxh4+",
  "solutionMoves": [
   "g4h4",
   "h4g4",
   "h5g4"
  ],
  "replyMoves": [
   "h1g1",
   "g2g4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/p2k4/P7/1p5p/2pp1prR/8/2P2PQ1/7K b - - 0 52",
   "line": [
    "g4h4",
    "h1g1",
    "h4g4",
    "g2g4",
    "h5g4"
   ],
   "finalFen": "8/p2k4/P7/1p6/2pp1pp1/8/2P2P2/6K1 w - - 0 55",
   "kind": "material",
   "finalSan": "hxg4",
   "gain": 9,
   "checkedReplies": 6,
   "checkedAlternatives": 6,
   "explanation": "hxg4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 9 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kc6",
   "alternativeLine": [
    "Kc6",
    "Qe6+",
    "Kc5",
    "Qe7+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -798
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 9 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/p2k4/P7/1p5p/2pp1prR/8/2P2PQ1/7K b - - 0 52",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 31,
  "ratingEstimate": null,
  "pv": [
   "g4h4",
   "h1g1",
   "h4g4",
   "g2g4",
   "h5g4"
  ],
  "evalBefore": 617,
  "publishedAt": 1794581124493
 },
 {
  "id": "hgr_1n2rbk1p1r2pp1qpN2n1N3p43P41P2P3PBQ2PPP2",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1n2rbk1/p1r2pp1/qpN2n1N/3p4/3P4/1P2P3/PBQ2PPP/2RR2K1 b - - 0 21",
  "sideToMove": "b",
  "line": [
   "g7h6",
   "c6b8",
   "c7c2",
   "b8a6",
   "c2b2"
  ],
  "sanLine": [
   "gxh6",
   "Nxb8",
   "Rxc2",
   "Nxa6",
   "Rxb2"
  ],
  "finalType": "major_win",
  "difficulty": 38,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g7h6",
  "bestMoveSan": "gxh6",
  "solutionMoves": [
   "g7h6",
   "c7c2",
   "c2b2"
  ],
  "replyMoves": [
   "c6b8",
   "b8a6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1n2rbk1/p1r2pp1/qpN2n1N/3p4/3P4/1P2P3/PBQ2PPP/2RR2K1 b - - 0 21",
   "line": [
    "g7h6",
    "c6b8",
    "c7c2",
    "b8a6",
    "c2b2"
   ],
   "finalFen": "4rbk1/p4p2/Np3n1p/3p4/3P4/1P2P3/Pr3PPP/2RR2K1 w - - 0 24",
   "kind": "material",
   "finalSan": "Rxb2",
   "gain": 3,
   "checkedReplies": 29,
   "checkedAlternatives": 35,
   "explanation": "Rxb2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Re2",
   "alternativeLine": [
    "Re2",
    "Bc3",
    "Rxa2",
    "Ra1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -83
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1n2rbk1/p1r2pp1/qpN2n1N/3p4/3P4/1P2P3/PBQ2PPP/2RR2K1 b - - 0 21",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 38,
  "ratingEstimate": null,
  "pv": [
   "g7h6",
   "c6b8",
   "c7c2",
   "b8a6",
   "c2b2"
  ],
  "evalBefore": 431,
  "publishedAt": 1794580923565
 },
 {
  "id": "hgr_6k1RR3pp185r22P1p31P4B1P2r2nP2K5b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/RR3pp1/8/5r2/2P1p3/1P4B1/P2r2nP/2K5 b - - 5 44",
  "sideToMove": "b",
  "line": [
   "e4e3",
   "b7f7",
   "f5f7",
   "a7f7",
   "g8f7"
  ],
  "sanLine": [
   "e3",
   "Rxf7",
   "Rxf7",
   "Rxf7",
   "Kxf7"
  ],
  "finalType": "major_win",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e4e3",
  "bestMoveSan": "e3",
  "solutionMoves": [
   "e4e3",
   "f5f7",
   "g8f7"
  ],
  "replyMoves": [
   "b7f7",
   "a7f7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/RR3pp1/8/5r2/2P1p3/1P4B1/P2r2nP/2K5 b - - 5 44",
   "line": [
    "e4e3",
    "b7f7",
    "f5f7",
    "a7f7",
    "g8f7"
   ],
   "finalFen": "8/5kp1/8/8/2P5/1P2p1B1/P2r2nP/2K5 w - - 0 47",
   "kind": "material",
   "finalSan": "Kxf7",
   "gain": 4,
   "checkedReplies": 15,
   "checkedAlternatives": 20,
   "explanation": "Kxf7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rxa2",
   "alternativeLine": [
    "Rxa2",
    "Re7",
    "e2",
    "c5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -257
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/RR3pp1/8/5r2/2P1p3/1P4B1/P2r2nP/2K5 b - - 5 44",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "e4e3",
   "b7f7",
   "f5f7",
   "a7f7",
   "g8f7"
  ],
  "evalBefore": 552,
  "publishedAt": 1794580758152
 },
 {
  "id": "hgr_R1Q54qpkp3p2p12pP1n282P4P3B1PP14r1K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "R1Q5/4qpkp/3p2p1/2pP1n2/8/2P4P/3B1PP1/4r1K1 w - - 9 30",
  "sideToMove": "w",
  "line": [
   "g1h2",
   "e7e5",
   "f2f4",
   "e1h1",
   "h2h1"
  ],
  "sanLine": [
   "Kh2",
   "Qe5+",
   "f4",
   "Rh1+",
   "Kxh1"
  ],
  "finalType": "major_win",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g1h2",
  "bestMoveSan": "Kh2",
  "solutionMoves": [
   "g1h2",
   "f2f4",
   "h2h1"
  ],
  "replyMoves": [
   "e7e5",
   "e1h1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "R1Q5/4qpkp/3p2p1/2pP1n2/8/2P4P/3B1PP1/4r1K1 w - - 9 30",
   "line": [
    "g1h2",
    "e7e5",
    "f2f4",
    "e1h1",
    "h2h1"
   ],
   "finalFen": "R1Q5/5pkp/3p2p1/2pPqn2/5P2/2P4P/3B2P1/7K b - - 0 32",
   "kind": "material",
   "finalSan": "Kxh1",
   "gain": 4,
   "checkedReplies": 25,
   "checkedAlternatives": 0,
   "explanation": "Kxh1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "R1Q5/4qpkp/3p2p1/2pP1n2/8/2P4P/3B1PP1/4r1K1 w - - 9 30",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "g1h2",
   "e7e5",
   "f2f4",
   "e1h1",
   "h2h1"
  ],
  "evalBefore": 453,
  "publishedAt": 1794527297430
 },
 {
  "id": "hgr_r5k1q4ppp84RP25N21Q61P5P1K6b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r5k1/q4ppp/8/4RP2/5N2/1Q6/1P5P/1K6 b - - 0 31",
  "sideToMove": "b",
  "line": [
   "a7g1",
   "b1c2",
   "g1h2",
   "e5e2",
   "h2f4"
  ],
  "sanLine": [
   "Qg1+",
   "Kc2",
   "Qxh2+",
   "Re2",
   "Qxf4"
  ],
  "finalType": "fork",
  "difficulty": 38,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a7g1",
  "bestMoveSan": "Qg1+",
  "solutionMoves": [
   "a7g1",
   "g1h2",
   "h2f4"
  ],
  "replyMoves": [
   "b1c2",
   "e5e2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r5k1/q4ppp/8/4RP2/5N2/1Q6/1P5P/1K6 b - - 0 31",
   "line": [
    "a7g1",
    "b1c2",
    "g1h2",
    "e5e2",
    "h2f4"
   ],
   "finalFen": "r5k1/5ppp/8/5P2/5q2/1Q6/1PK1R3/8 w - - 0 34",
   "kind": "material",
   "finalSan": "Qxf4",
   "gain": 3,
   "checkedReplies": 34,
   "checkedAlternatives": 28,
   "explanation": "Qxf4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qg1",
   "alternativeLine": [
    "Qg1",
    "Qc4",
    "Qg4",
    "Qe4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -276
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qxh2+): La dama a h2 ataca alhora el cavall i el rei. La jugada final (Qxf4) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r5k1/q4ppp/8/4RP2/5N2/1Q6/1P5P/1K6 b - - 0 31",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 38,
  "ratingEstimate": null,
  "pv": [
   "a7g1",
   "b1c2",
   "g1h2",
   "e5e2",
   "h2f4"
  ],
  "evalBefore": 460,
  "publishedAt": 1794527013884
 },
 {
  "id": "hgr_r6k3b2ppppNPrpn11Pp52B54PN2P2R1KPP8w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r6k/3b2pp/ppNPrpn1/1Pp5/2B5/4PN2/P2R1KPP/8 w - - 0 28",
  "sideToMove": "w",
  "line": [
   "c4e6",
   "d7e6",
   "d6d7",
   "e6d7",
   "d2d7"
  ],
  "sanLine": [
   "Bxe6",
   "Bxe6",
   "d7",
   "Bxd7",
   "Rxd7"
  ],
  "finalType": "major_win",
  "difficulty": 37,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c4e6",
  "bestMoveSan": "Bxe6",
  "solutionMoves": [
   "c4e6",
   "d6d7",
   "d2d7"
  ],
  "replyMoves": [
   "d7e6",
   "e6d7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r6k/3b2pp/ppNPrpn1/1Pp5/2B5/4PN2/P2R1KPP/8 w - - 0 28",
   "line": [
    "c4e6",
    "d7e6",
    "d6d7",
    "e6d7",
    "d2d7"
   ],
   "finalFen": "r6k/3R2pp/ppN2pn1/1Pp5/8/4PN2/P4KPP/8 b - - 0 30",
   "kind": "material",
   "finalSan": "Rxd7",
   "gain": 3,
   "checkedReplies": 19,
   "checkedAlternatives": 35,
   "explanation": "Rxd7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "a4",
   "alternativeLine": [
    "a4",
    "Nf8",
    "e4",
    "axb5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -85
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r6k/3b2pp/ppNPrpn1/1Pp5/2B5/4PN2/P2R1KPP/8 w - - 0 28",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 37,
  "ratingEstimate": null,
  "pv": [
   "c4e6",
   "d7e6",
   "d6d7",
   "e6d7",
   "d2d7"
  ],
  "evalBefore": 414,
  "publishedAt": 1794526954807
 },
 {
  "fen": "5rk1/3Rr3/p5pQ/1p3p1p/4P3/P1N5/1PP4P/1K6 w - - 3 38",
  "solutionMoves": [
   "d7e7",
   "e7e8",
   "e8f8"
  ],
  "replyMoves": [
   "f8f7",
   "f7f8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "5rk1/3Rr3/p5pQ/1p3p1p/4P3/P1N5/1PP4P/1K6 w - - 3 38",
   "line": [
    "d7e7",
    "f8f7",
    "e7e8",
    "f7f8",
    "e8f8"
   ],
   "finalFen": "5Rk1/8/p5pQ/1p3p1p/4P3/P1N5/1PP4P/1K6 b - - 0 40",
   "kind": "mate",
   "finalSan": "Rxf8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 37,
   "explanation": "Rxf8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 18118
  },
  "id": "hgr_5rk13Rr3p5pQ1p3p1p4P3P1N51PP4P1K6w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "d7e7",
   "f8f7",
   "e7e8",
   "f7f8",
   "e8f8"
  ],
  "sanLine": [
   "Rxe7",
   "Rf7",
   "Re8+",
   "Rf8",
   "Rxf8#"
  ],
  "bestMove": "d7e7",
  "bestMoveSan": "Rxe7",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "5rk1/3Rr3/p5pQ/1p3p1p/4P3/P1N5/1PP4P/1K6 w - - 3 38",
  "sourceMoveNumber": 38,
  "adaptationNote": null,
  "pv": [
   "d7e7",
   "f8f7",
   "e7e8",
   "f7f8",
   "e8f8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794514284697
 },
 {
  "fen": "6k1/2q2ppp/8/p3Q3/Pp2b3/1P1r2NP/2p3PK/6R1 b - - 9 47",
  "solutionMoves": [
   "c7e5",
   "e5g3",
   "g3h4"
  ],
  "replyMoves": [
   "h3h4",
   "h2h1"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6k1/2q2ppp/8/p3Q3/Pp2b3/1P1r2NP/2p3PK/6R1 b - - 9 47",
   "line": [
    "c7e5",
    "h3h4",
    "e5g3",
    "h2h1",
    "g3h4"
   ],
   "finalFen": "6k1/5ppp/8/p7/Pp2b2q/1P1r4/2p3P1/6RK w - - 0 50",
   "kind": "mate",
   "finalSan": "Qxh4#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 45,
   "explanation": "Qxh4# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 2876
  },
  "id": "hgr_6k12q2ppp8p3Q3Pp2b31P1r2NP2p3PK6R1b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "c7e5",
   "h3h4",
   "e5g3",
   "h2h1",
   "g3h4"
  ],
  "sanLine": [
   "Qxe5",
   "h4",
   "Qxg3+",
   "Kh1",
   "Qxh4#"
  ],
  "bestMove": "c7e5",
  "bestMoveSan": "Qxe5",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6k1/2q2ppp/8/p3Q3/Pp2b3/1P1r2NP/2p3PK/6R1 b - - 9 47",
  "sourceMoveNumber": 47,
  "adaptationNote": null,
  "pv": [
   "c7e5",
   "h3h4",
   "e5g3",
   "h2h1",
   "g3h4"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794514282602
 },
 {
  "id": "hgr_r4rk11pb52P52Ppp37p2B1P1qP1Q1R2P13R2K1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r4rk1/1pb5/2P5/2Ppp3/7p/2B1P1qP/1Q1R2P1/3R2K1 b - - 2 32",
  "sideToMove": "b",
  "line": [
   "e5e4",
   "c3e5",
   "c7e5",
   "b2e5",
   "g3e5"
  ],
  "sanLine": [
   "e4",
   "Be5",
   "Bxe5",
   "Qxe5",
   "Qxe5"
  ],
  "finalType": "major_win",
  "difficulty": 38,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e5e4",
  "bestMoveSan": "e4",
  "solutionMoves": [
   "e5e4",
   "c7e5",
   "g3e5"
  ],
  "replyMoves": [
   "c3e5",
   "b2e5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r4rk1/1pb5/2P5/2Ppp3/7p/2B1P1qP/1Q1R2P1/3R2K1 b - - 2 32",
   "line": [
    "e5e4",
    "c3e5",
    "c7e5",
    "b2e5",
    "g3e5"
   ],
   "finalFen": "r4rk1/1p6/2P5/2Ppq3/4p2p/4P2P/3R2P1/3R2K1 w - - 0 35",
   "kind": "material",
   "finalSan": "Qxe5",
   "gain": 8,
   "checkedReplies": 18,
   "checkedAlternatives": 40,
   "explanation": "Qxe5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 8 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rf1+",
   "alternativeLine": [
    "Rf1+",
    "Rxf1",
    "Qxe5",
    "cxb7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -4
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 9 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r4rk1/1pb5/2P5/2Ppp3/7p/2B1P1qP/1Q1R2P1/3R2K1 b - - 2 32",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 38,
  "ratingEstimate": null,
  "pv": [
   "e5e4",
   "c3e5",
   "c7e5",
   "b2e5",
   "g3e5"
  ],
  "evalBefore": 414,
  "publishedAt": 1794497124864
 },
 {
  "id": "hgr_r1b1kb1r1p2pp2p5p12pq3p1n2Q1P1P4N1P1P1N1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1b1kb1r/1p2pp2/p5p1/2pq3p/1n2Q1P1/P4N1P/1P1N1P2/R1B1KB1R b KQkq - 1 13",
  "sideToMove": "b",
  "line": [
   "d5e4",
   "d2e4",
   "b4c2",
   "e1d1",
   "c2a1"
  ],
  "sanLine": [
   "Qxe4+",
   "Nxe4",
   "Nc2+",
   "Kd1",
   "Nxa1"
  ],
  "finalType": "fork",
  "difficulty": 38,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d5e4",
  "bestMoveSan": "Qxe4+",
  "solutionMoves": [
   "d5e4",
   "b4c2",
   "c2a1"
  ],
  "replyMoves": [
   "d2e4",
   "e1d1"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1b1kb1r/1p2pp2/p5p1/2pq3p/1n2Q1P1/P4N1P/1P1N1P2/R1B1KB1R b KQkq - 1 13",
   "line": [
    "d5e4",
    "d2e4",
    "b4c2",
    "e1d1",
    "c2a1"
   ],
   "finalFen": "r1b1kb1r/1p2pp2/p5p1/2p4p/4N1P1/P4N1P/1P3P2/n1BK1B1R w kq - 0 16",
   "kind": "material",
   "finalSan": "Nxa1",
   "gain": 4,
   "checkedReplies": 37,
   "checkedAlternatives": 29,
   "explanation": "Nxa1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bxg4",
   "alternativeLine": [
    "Bxg4",
    "hxg4",
    "Nxa1",
    "Nxc5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -19
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nc2+): El cavall a c2 ataca alhora el rei i la torre. La jugada final (Nxa1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1b1kb1r/1p2pp2/p5p1/2pq3p/1n2Q1P1/P4N1P/1P1N1P2/R1B1KB1R b KQkq - 1 13",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 38,
  "ratingEstimate": null,
  "pv": [
   "d5e4",
   "d2e4",
   "b4c2",
   "e1d1",
   "c2a1"
  ],
  "evalBefore": 450,
  "publishedAt": 1794497036109
 },
 {
  "id": "hgr_5rk15qnppp1p1rp12pP4PPP1RR1P2N2P23Q1P25K",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5rk1/5qnp/pp1p1rp1/2pP4/PPP1RR1P/2N2P2/3Q1P2/5K2 b - b3 0 31",
  "sideToMove": "b",
  "line": [
   "f6f4",
   "e4f4",
   "f7f4",
   "d2f4",
   "f8f4"
  ],
  "sanLine": [
   "Rxf4",
   "Rxf4",
   "Qxf4",
   "Qxf4",
   "Rxf4"
  ],
  "finalType": "major_win",
  "difficulty": 54,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f6f4",
  "bestMoveSan": "Rxf4",
  "solutionMoves": [
   "f6f4",
   "f7f4",
   "f8f4"
  ],
  "replyMoves": [
   "e4f4",
   "d2f4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5rk1/5qnp/pp1p1rp1/2pP4/PPP1RR1P/2N2P2/3Q1P2/5K2 b - b3 0 31",
   "line": [
    "f6f4",
    "e4f4",
    "f7f4",
    "d2f4",
    "f8f4"
   ],
   "finalFen": "6k1/6np/pp1p2p1/2pP4/PPP2r1P/2N2P2/5P2/5K2 w - - 0 34",
   "kind": "material",
   "finalSan": "Rxf4",
   "gain": 4,
   "checkedReplies": 14,
   "checkedAlternatives": 19,
   "explanation": "Rxf4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "cxb4",
   "alternativeLine": [
    "cxb4",
    "Qxd6",
    "bxc3",
    "Qxb6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -442
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "f7f4",
     "replyUci": "d2f4",
     "square": "f4",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 621
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5rk1/5qnp/pp1p1rp1/2pP4/PPP1RR1P/2N2P2/3Q1P2/5K2 b - b3 0 31",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 54,
  "ratingEstimate": null,
  "pv": [
   "f6f4",
   "e4f4",
   "f7f4",
   "d2f4",
   "f8f4"
  ],
  "evalBefore": 521,
  "publishedAt": 1794496995995
 },
 {
  "id": "hgr_84R1B17p2R2ppP5k2PPKp2r16r18b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/4R1B1/7p/2R2ppP/5k2/PPKp2r1/6r1/8 b - - 3 54",
  "sideToMove": "b",
  "line": [
   "d3d2",
   "c3c2",
   "g3d3",
   "c2d3",
   "d2d1q"
  ],
  "sanLine": [
   "d2+",
   "Kc2",
   "Rd3",
   "Kxd3",
   "d1=Q+"
  ],
  "finalType": "promotion",
  "difficulty": 51,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d3d2",
  "bestMoveSan": "d2+",
  "solutionMoves": [
   "d3d2",
   "g3d3",
   "d2d1q"
  ],
  "replyMoves": [
   "c3c2",
   "c2d3"
  ],
  "theme": "promotion",
  "tacticKind": "promoció",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/4R1B1/7p/2R2ppP/5k2/PPKp2r1/6r1/8 b - - 3 54",
   "line": [
    "d3d2",
    "c3c2",
    "g3d3",
    "c2d3",
    "d2d1q"
   ],
   "finalFen": "8/4R1B1/7p/2R2ppP/5k2/PP1K4/6r1/3q4 w - - 0 57",
   "kind": "promotion",
   "finalSan": "d1=Q+",
   "gain": 3,
   "checkedReplies": 2,
   "checkedAlternatives": 13,
   "explanation": "d1=Q+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "d1=R+",
   "alternativeLine": [
    "d1=R+",
    "Kc4",
    "Kg4",
    "b4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -317
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "g3d3",
     "replyUci": "c2d3",
     "square": "d3",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "promotion",
     "continuationType": "cp",
     "continuationEval": 633
    }
   ]
  },
  "finalMotif": "promotion",
  "finalMotifs": [
   "promotion",
   "check"
  ],
  "finalMotifLabel": "promoció",
  "finalMotifReason": "La jugada final corona un peó a d1.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/4R1B1/7p/2R2ppP/5k2/PPKp2r1/6r1/8 b - - 3 54",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 51,
  "ratingEstimate": null,
  "pv": [
   "d3d2",
   "c3c2",
   "g3d3",
   "c2d3",
   "d2d1q"
  ],
  "evalBefore": 476,
  "publishedAt": 1794444647243
 },
 {
  "id": "hgr_4bk24r2p2p2Np1p71q61P5P4Q1P14R2Kw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4bk2/4r2p/2p2Np1/p7/1q6/1P5P/4Q1P1/4R2K w - - 3 39",
  "sideToMove": "w",
  "line": [
   "f6h7",
   "f8g8",
   "e2e7",
   "b4e7",
   "e1e7"
  ],
  "sanLine": [
   "Nxh7+",
   "Kg8",
   "Qxe7",
   "Qxe7",
   "Rxe7"
  ],
  "finalType": "major_win",
  "difficulty": 64,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f6h7",
  "bestMoveSan": "Nxh7+",
  "solutionMoves": [
   "f6h7",
   "e2e7",
   "e1e7"
  ],
  "replyMoves": [
   "f8g8",
   "b4e7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4bk2/4r2p/2p2Np1/p7/1q6/1P5P/4Q1P1/4R2K w - - 3 39",
   "line": [
    "f6h7",
    "f8g8",
    "e2e7",
    "b4e7",
    "e1e7"
   ],
   "finalFen": "4b1k1/4R2N/2p3p1/p7/8/1P5P/6P1/7K b - - 0 41",
   "kind": "material",
   "finalSan": "Rxe7",
   "gain": 6,
   "checkedReplies": 6,
   "checkedAlternatives": 20,
   "explanation": "Rxe7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Re4",
   "alternativeLine": [
    "Re4",
    "Qxh7",
    "Rxe8+",
    "Kf7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -539
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "e2e7",
     "replyUci": "b4e7",
     "square": "e7",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 724
    },
    {
     "kind": "refused",
     "step": 1,
     "offered": "n",
     "offerUci": "f6h7",
     "replyUci": "f8g8",
     "captureUci": "e7h7",
     "acceptedFen": "4bk2/7r/2p3p1/p7/1q6/1P5P/4Q1P1/4R2K w - - 0 40",
     "square": "h7",
     "loss": 2,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 736
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 6 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4bk2/4r2p/2p2Np1/p7/1q6/1P5P/4Q1P1/4R2K w - - 3 39",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 64,
  "ratingEstimate": null,
  "pv": [
   "f6h7",
   "f8g8",
   "e2e7",
   "b4e7",
   "e1e7"
  ],
  "evalBefore": 603,
  "publishedAt": 1794444498828
 },
 {
  "id": "hgr_3r3k5p1ppp3N2P1p1Q37P1P61K3Pq18w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3r3k/5p1p/pp3N2/P1p1Q3/7P/1P6/1K3Pq1/8 w - - 1 37",
  "sideToMove": "w",
  "line": [
   "f6g4",
   "h8g8",
   "e5g5",
   "g8f8",
   "g5d8"
  ],
  "sanLine": [
   "Ng4+",
   "Kg8",
   "Qg5+",
   "Kf8",
   "Qxd8+"
  ],
  "finalType": "fork",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f6g4",
  "bestMoveSan": "Ng4+",
  "solutionMoves": [
   "f6g4",
   "e5g5",
   "g5d8"
  ],
  "replyMoves": [
   "h8g8",
   "g8f8"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3r3k/5p1p/pp3N2/P1p1Q3/7P/1P6/1K3Pq1/8 w - - 1 37",
   "line": [
    "f6g4",
    "h8g8",
    "e5g5",
    "g8f8",
    "g5d8"
   ],
   "finalFen": "3Q1k2/5p1p/pp6/P1p5/6NP/1P6/1K3Pq1/8 b - - 0 39",
   "kind": "material",
   "finalSan": "Qxd8+",
   "gain": 5,
   "checkedReplies": 1,
   "checkedAlternatives": 30,
   "explanation": "Qxd8+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "axb6",
   "alternativeLine": [
    "axb6",
    "Rd6",
    "Qe5",
    "Rxb6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qg5+): La dama a g5 ataca alhora la torre i el rei. La jugada final (Qxd8+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3r3k/5p1p/pp3N2/P1p1Q3/7P/1P6/1K3Pq1/8 w - - 1 37",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "f6g4",
   "h8g8",
   "e5g5",
   "g8f8",
   "g5d8"
  ],
  "evalBefore": 775,
  "publishedAt": 1794444422200
 },
 {
  "fen": "8/8/p7/1b6/1P2k1n1/8/1K6/7q b - - 1 60",
  "solutionMoves": [
   "e4d3",
   "h1a1",
   "b5c4"
  ],
  "replyMoves": [
   "b2a3",
   "a3b3"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/8/p7/1b6/1P2k1n1/8/1K6/7q b - - 1 60",
   "line": [
    "e4d3",
    "b2a3",
    "h1a1",
    "a3b3",
    "b5c4"
   ],
   "finalFen": "8/8/p7/8/1Pb3n1/1K1k4/8/q7 w - - 6 63",
   "kind": "mate",
   "finalSan": "Bc4#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 38,
   "explanation": "Bc4# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 49686
  },
  "id": "hgr_88p71b61P2k1n181K67qb",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "e4d3",
   "b2a3",
   "h1a1",
   "a3b3",
   "b5c4"
  ],
  "sanLine": [
   "Kd3",
   "Ka3",
   "Qa1+",
   "Kb3",
   "Bc4#"
  ],
  "bestMove": "e4d3",
  "bestMoveSan": "Kd3",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/8/p7/1b6/1P2k1n1/8/1K6/7q b - - 1 60",
  "sourceMoveNumber": 60,
  "adaptationNote": null,
  "pv": [
   "e4d3",
   "b2a3",
   "h1a1",
   "a3b3",
   "b5c4"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794426376541
 },
 {
  "fen": "5n2/1R6/3r1pP1/k1N2P1p/3P3P/2K5/6B1/8 w - - 3 47",
  "solutionMoves": [
   "g2f1",
   "b7a7",
   "a7a6"
  ],
  "replyMoves": [
   "d6b6",
   "b6a6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "5n2/1R6/3r1pP1/k1N2P1p/3P3P/2K5/6B1/8 w - - 3 47",
   "line": [
    "g2f1",
    "d6b6",
    "b7a7",
    "b6a6",
    "a7a6"
   ],
   "finalFen": "5n2/8/R4pP1/k1N2P1p/3P3P/2K5/8/5B2 b - - 0 49",
   "kind": "mate",
   "finalSan": "Rxa6#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 35,
   "explanation": "Rxa6# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 16044
  },
  "id": "hgr_5n21R63r1pP1k1N2P1p3P3P2K56B18w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g2f1",
   "d6b6",
   "b7a7",
   "b6a6",
   "a7a6"
  ],
  "sanLine": [
   "Bf1",
   "Rb6",
   "Ra7+",
   "Ra6",
   "Rxa6#"
  ],
  "bestMove": "g2f1",
  "bestMoveSan": "Bf1",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "5n2/1R6/3r1pP1/k1N2P1p/3P3P/2K5/6B1/8 w - - 3 47",
  "sourceMoveNumber": 47,
  "adaptationNote": null,
  "pv": [
   "g2f1",
   "d6b6",
   "b7a7",
   "b6a6",
   "a7a6"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794426367959
 },
 {
  "id": "hgr_7k1p62p5Q5p13P2n1P1P2B22q54K3b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7k/1p6/2p5/Q5p1/3P2n1/P1P2B2/2q5/4K3 b - - 4 37",
  "sideToMove": "b",
  "line": [
   "c2f2",
   "e1d1",
   "g4e3",
   "d1c1",
   "f2c2"
  ],
  "sanLine": [
   "Qf2+",
   "Kd1",
   "Ne3+",
   "Kc1",
   "Qc2#"
  ],
  "finalType": "mate",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c2f2",
  "bestMoveSan": "Qf2+",
  "solutionMoves": [
   "c2f2",
   "g4e3",
   "f2c2"
  ],
  "replyMoves": [
   "e1d1",
   "d1c1"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7k/1p6/2p5/Q5p1/3P2n1/P1P2B2/2q5/4K3 b - - 4 37",
   "line": [
    "c2f2",
    "e1d1",
    "g4e3",
    "d1c1",
    "f2c2"
   ],
   "finalFen": "7k/1p6/2p5/Q5p1/3P4/P1P1nB2/2q5/2K5 w - - 9 40",
   "kind": "mate",
   "finalSan": "Qc2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 27,
   "explanation": "Qc2# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 27 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Qe1+",
   "alternativeLine": [
    "Qe1+",
    "Kb2",
    "Nc4+",
    "Kb3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 1101
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7k/1p6/2p5/Q5p1/3P2n1/P1P2B2/2q5/4K3 b - - 4 37",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "c2f2",
   "e1d1",
   "g4e3",
   "d1c1",
   "f2c2"
  ],
  "evalBefore": 9960,
  "publishedAt": 1794353196378
 },
 {
  "id": "hgr_4r2k1p1qbp1p1Pr2p25N2p7P2P1Q25PPPR3R1K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4r2k/1p1qbp1p/1Pr2p2/5N2/p7/P2P1Q2/5PPP/R3R1K1 w - - 7 26",
  "sideToMove": "w",
  "line": [
   "e1e7",
   "e8e7",
   "f3g4",
   "d7f5",
   "g4f5"
  ],
  "sanLine": [
   "Rxe7",
   "Rxe7",
   "Qg4",
   "Qxf5",
   "Qxf5"
  ],
  "finalType": "major_win",
  "difficulty": 56,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e1e7",
  "bestMoveSan": "Rxe7",
  "solutionMoves": [
   "e1e7",
   "f3g4",
   "g4f5"
  ],
  "replyMoves": [
   "e8e7",
   "d7f5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4r2k/1p1qbp1p/1Pr2p2/5N2/p7/P2P1Q2/5PPP/R3R1K1 w - - 7 26",
   "line": [
    "e1e7",
    "e8e7",
    "f3g4",
    "d7f5",
    "g4f5"
   ],
   "finalFen": "7k/1p2rp1p/1Pr2p2/5Q2/p7/P2P4/5PPP/R5K1 b - - 0 28",
   "kind": "material",
   "finalSan": "Qxf5",
   "gain": 3,
   "checkedReplies": 23,
   "checkedAlternatives": 31,
   "explanation": "Qxf5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "h3",
   "alternativeLine": [
    "h3",
    "Qxg4",
    "hxg4",
    "f5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -567
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "r",
     "offerUci": "e1e7",
     "replyUci": "e8e7",
     "square": "e7",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 661
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4r2k/1p1qbp1p/1Pr2p2/5N2/p7/P2P1Q2/5PPP/R3R1K1 w - - 7 26",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 56,
  "ratingEstimate": null,
  "pv": [
   "e1e7",
   "e8e7",
   "f3g4",
   "d7f5",
   "g4f5"
  ],
  "evalBefore": 550,
  "publishedAt": 1794353181765
 },
 {
  "id": "hgr_5k2p3qp21p3p21P3Q1pr1P56RP6P16K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5k2/p3qp2/1p3p2/1P3Q1p/r1P5/6RP/6P1/6K1 w - - 5 38",
  "sideToMove": "w",
  "line": [
   "f5c8",
   "e7e8",
   "g3g8",
   "f8g8",
   "c8e8"
  ],
  "sanLine": [
   "Qc8+",
   "Qe8",
   "Rg8+",
   "Kxg8",
   "Qxe8+"
  ],
  "finalType": "skewer",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f5c8",
  "bestMoveSan": "Qc8+",
  "solutionMoves": [
   "f5c8",
   "g3g8",
   "c8e8"
  ],
  "replyMoves": [
   "e7e8",
   "f8g8"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5k2/p3qp2/1p3p2/1P3Q1p/r1P5/6RP/6P1/6K1 w - - 5 38",
   "line": [
    "f5c8",
    "e7e8",
    "g3g8",
    "f8g8",
    "c8e8"
   ],
   "finalFen": "4Q1k1/p4p2/1p3p2/1P5p/r1P5/7P/6P1/6K1 b - - 0 40",
   "kind": "material",
   "finalSan": "Qxe8+",
   "gain": 4,
   "checkedReplies": 2,
   "checkedAlternatives": 20,
   "explanation": "Qxe8+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qc7",
   "alternativeLine": [
    "Qc7",
    "Ra1+",
    "Kh2",
    "Qe5+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -894
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "g3g8",
     "replyUci": "f8g8",
     "square": "g8",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 630
    }
   ]
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rg8+): La torre a g8 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Qxe8+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5k2/p3qp2/1p3p2/1P3Q1p/r1P5/6RP/6P1/6K1 w - - 5 38",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "f5c8",
   "e7e8",
   "g3g8",
   "f8g8",
   "c8e8"
  ],
  "evalBefore": 539,
  "publishedAt": 1794353150451
 },
 {
  "fen": "3r3k/6pp/8/p7/Pp3PP1/4P1qP/1Pb1B3/5K2 b - - 1 34",
  "solutionMoves": [
   "d8d2",
   "c2d3",
   "d3e2"
  ],
  "replyMoves": [
   "f4f5",
   "f5f6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "3r3k/6pp/8/p7/Pp3PP1/4P1qP/1Pb1B3/5K2 b - - 1 34",
   "line": [
    "d8d2",
    "f4f5",
    "c2d3",
    "f5f6",
    "d3e2"
   ],
   "finalFen": "7k/6pp/5P2/p7/Pp4P1/4P1qP/1P1rb3/5K2 w - - 0 37",
   "kind": "mate",
   "finalSan": "Bxe2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 37,
   "explanation": "Bxe2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 35228
  },
  "id": "hgr_3r3k6pp8p7Pp3PP14P1qP1Pb1B35K2b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "d8d2",
   "f4f5",
   "c2d3",
   "f5f6",
   "d3e2"
  ],
  "sanLine": [
   "Rd2",
   "f5",
   "Bd3",
   "f6",
   "Bxe2#"
  ],
  "bestMove": "d8d2",
  "bestMoveSan": "Rd2",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "3r3k/6pp/8/p7/Pp3PP1/4P1qP/1Pb1B3/5K2 b - - 1 34",
  "sourceMoveNumber": 34,
  "adaptationNote": null,
  "pv": [
   "d8d2",
   "f4f5",
   "c2d3",
   "f5f6",
   "d3e2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794340369109
 },
 {
  "fen": "6Q1/8/8/8/p3Kp2/P7/8/4k3 w - - 4 49",
  "solutionMoves": [
   "g8a2",
   "e4e3",
   "a2e2"
  ],
  "replyMoves": [
   "f4f3",
   "f3f2"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6Q1/8/8/8/p3Kp2/P7/8/4k3 w - - 4 49",
   "line": [
    "g8a2",
    "f4f3",
    "e4e3",
    "f3f2",
    "a2e2"
   ],
   "finalFen": "8/8/8/8/p7/P3K3/4Qp2/4k3 b - - 1 51",
   "kind": "mate",
   "finalSan": "Qe2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 27,
   "explanation": "Qe2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 12269
  },
  "id": "hgr_6Q1888p3Kp2P784k3w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g8a2",
   "f4f3",
   "e4e3",
   "f3f2",
   "a2e2"
  ],
  "sanLine": [
   "Qa2",
   "f3",
   "Ke3",
   "f2",
   "Qe2#"
  ],
  "bestMove": "g8a2",
  "bestMoveSan": "Qa2",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6Q1/8/8/8/p3Kp2/P7/8/4k3 w - - 4 49",
  "sourceMoveNumber": 49,
  "adaptationNote": null,
  "pv": [
   "g8a2",
   "f4f3",
   "e4e3",
   "f3f2",
   "a2e2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794340366694
 },
 {
  "fen": "6Q1/8/8/8/p3Kp2/P7/8/5k2 w - - 4 49",
  "solutionMoves": [
   "e4f3",
   "g8d5",
   "d5d1"
  ],
  "replyMoves": [
   "f1e1",
   "e1f1"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6Q1/8/8/8/p3Kp2/P7/8/5k2 w - - 4 49",
   "line": [
    "e4f3",
    "f1e1",
    "g8d5",
    "e1f1",
    "d5d1"
   ],
   "finalFen": "8/8/8/8/p4p2/P4K2/8/3Q1k2 b - - 9 51",
   "kind": "mate",
   "finalSan": "Qd1#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 27,
   "explanation": "Qd1# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 10683
  },
  "id": "hgr_6Q1888p3Kp2P785k2w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "e4f3",
   "f1e1",
   "g8d5",
   "e1f1",
   "d5d1"
  ],
  "sanLine": [
   "Kf3",
   "Ke1",
   "Qd5",
   "Kf1",
   "Qd1#"
  ],
  "bestMove": "e4f3",
  "bestMoveSan": "Kf3",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6Q1/8/8/8/p3Kp2/P7/8/5k2 w - - 4 49",
  "sourceMoveNumber": 49,
  "adaptationNote": null,
  "pv": [
   "e4f3",
   "f1e1",
   "g8d5",
   "e1f1",
   "d5d1"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794340366118
 },
 {
  "id": "hgr_4r1k11b3Rp12q52P3pQ2P53r46PP5RK1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4r1k1/1b3Rp1/2q5/2P3pQ/2P5/3r4/6PP/5RK1 w - - 1 38",
  "sideToMove": "w",
  "line": [
   "f7g7",
   "g8g7",
   "f1f7",
   "g7g8",
   "h5h7"
  ],
  "sanLine": [
   "Rxg7+",
   "Kxg7",
   "Rf7+",
   "Kg8",
   "Qh7#"
  ],
  "finalType": "mate",
  "difficulty": 65,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f7g7",
  "bestMoveSan": "Rxg7+",
  "solutionMoves": [
   "f7g7",
   "f1f7",
   "h5h7"
  ],
  "replyMoves": [
   "g8g7",
   "g7g8"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4r1k1/1b3Rp1/2q5/2P3pQ/2P5/3r4/6PP/5RK1 w - - 1 38",
   "line": [
    "f7g7",
    "g8g7",
    "f1f7",
    "g7g8",
    "h5h7"
   ],
   "finalFen": "4r1k1/1b3R1Q/2q5/2P3p1/2P5/3r4/6PP/6K1 b - - 3 40",
   "kind": "mate",
   "finalSan": "Qh7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 30,
   "explanation": "Qh7# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 30 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Rf8+",
   "alternativeLine": [
    "Rf8+",
    "Kxf8",
    "Qh8+",
    "Kf7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -746
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "r",
     "offerUci": "f7g7",
     "replyUci": "g8g7",
     "square": "g7",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 1,
     "compensationKind": "mate",
     "continuationType": "mate",
     "continuationEval": 2
    }
   ]
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "fork",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4r1k1/1b3Rp1/2q5/2P3pQ/2P5/3r4/6PP/5RK1 w - - 1 38",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 65,
  "ratingEstimate": null,
  "pv": [
   "f7g7",
   "g8g7",
   "f1f7",
   "g7g8",
   "h5h7"
  ],
  "evalBefore": 9970,
  "publishedAt": 1794323122086
 },
 {
  "id": "hgr_4rqk16p1pp5R8P1PQ2p12P4P2b3P16NKw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4rqk1/6p1/pp5R/8/P1PQ2p1/2P4P/2b3P1/6NK w - - 4 37",
  "sideToMove": "w",
  "line": [
   "d4d5",
   "f8f7",
   "h6h8",
   "g8h8",
   "d5f7"
  ],
  "sanLine": [
   "Qd5+",
   "Qf7",
   "Rh8+",
   "Kxh8",
   "Qxf7"
  ],
  "finalType": "major_win",
  "difficulty": 57,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d4d5",
  "bestMoveSan": "Qd5+",
  "solutionMoves": [
   "d4d5",
   "h6h8",
   "d5f7"
  ],
  "replyMoves": [
   "f8f7",
   "g8h8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4rqk1/6p1/pp5R/8/P1PQ2p1/2P4P/2b3P1/6NK w - - 4 37",
   "line": [
    "d4d5",
    "f8f7",
    "h6h8",
    "g8h8",
    "d5f7"
   ],
   "finalFen": "4r2k/5Qp1/pp6/8/P1P3p1/2P4P/2b3P1/6NK b - - 0 39",
   "kind": "material",
   "finalSan": "Qxf7",
   "gain": 3,
   "checkedReplies": 29,
   "checkedAlternatives": 28,
   "explanation": "Qxf7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qg5",
   "alternativeLine": [
    "Qg5",
    "Qe6",
    "Qh5+",
    "Kg8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -579
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "h6h8",
     "replyUci": "g8h8",
     "square": "h8",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 1,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 731
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4rqk1/6p1/pp5R/8/P1PQ2p1/2P4P/2b3P1/6NK w - - 4 37",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 57,
  "ratingEstimate": null,
  "pv": [
   "d4d5",
   "f8f7",
   "h6h8",
   "g8h8",
   "d5f7"
  ],
  "evalBefore": 580,
  "publishedAt": 1794322749617
 },
 {
  "id": "hgr_4rrk12q2p22p3p1p1P2n1p4Q1PP5N2P4P23RR1K1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4rrk1/2q2p2/2p3p1/p1P2n1p/4Q1PP/5N2/P4P2/3RR1K1 w - - 1 28",
  "sideToMove": "w",
  "line": [
   "e4e8",
   "f8e8",
   "e1e8",
   "g8g7",
   "g4f5"
  ],
  "sanLine": [
   "Qxe8",
   "Rxe8",
   "Rxe8+",
   "Kg7",
   "gxf5"
  ],
  "finalType": "major_win",
  "difficulty": 58,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e4e8",
  "bestMoveSan": "Qxe8",
  "solutionMoves": [
   "e4e8",
   "e1e8",
   "g4f5"
  ],
  "replyMoves": [
   "f8e8",
   "g8g7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4rrk1/2q2p2/2p3p1/p1P2n1p/4Q1PP/5N2/P4P2/3RR1K1 w - - 1 28",
   "line": [
    "e4e8",
    "f8e8",
    "e1e8",
    "g8g7",
    "g4f5"
   ],
   "finalFen": "4R3/2q2pk1/2p3p1/p1P2P1p/7P/5N2/P4P2/3R2K1 b - - 0 30",
   "kind": "material",
   "finalSan": "gxf5",
   "gain": 3,
   "checkedReplies": 20,
   "checkedAlternatives": 39,
   "explanation": "gxf5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ne5",
   "alternativeLine": [
    "Ne5",
    "Ne7",
    "Rd6",
    "hxg4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 79
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "q",
     "offerUci": "e4e8",
     "replyUci": "f8e8",
     "square": "e8",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 494
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4rrk1/2q2p2/2p3p1/p1P2n1p/4Q1PP/5N2/P4P2/3RR1K1 w - - 1 28",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 58,
  "ratingEstimate": null,
  "pv": [
   "e4e8",
   "f8e8",
   "e1e8",
   "g8g7",
   "g4f5"
  ],
  "evalBefore": 480,
  "publishedAt": 1794322741214
 },
 {
  "id": "hgr_k1bR482r3p12P1Qp21p4p11Pq1P1P1P4PK18w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "k1bR4/8/2r3p1/2P1Qp2/1p4p1/1Pq1P1P1/P4PK1/8 w - - 2 47",
  "sideToMove": "w",
  "line": [
   "e5d5",
   "a8b7",
   "d8c8",
   "b7c8",
   "d5c6"
  ],
  "sanLine": [
   "Qd5",
   "Kb7",
   "Rxc8",
   "Kxc8",
   "Qxc6+"
  ],
  "finalType": "pin",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e5d5",
  "bestMoveSan": "Qd5",
  "solutionMoves": [
   "e5d5",
   "d8c8",
   "d5c6"
  ],
  "replyMoves": [
   "a8b7",
   "b7c8"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "k1bR4/8/2r3p1/2P1Qp2/1p4p1/1Pq1P1P1/P4PK1/8 w - - 2 47",
   "line": [
    "e5d5",
    "a8b7",
    "d8c8",
    "b7c8",
    "d5c6"
   ],
   "finalFen": "2k5/8/2Q3p1/2P2p2/1p4p1/1Pq1P1P1/P4PK1/8 b - - 0 49",
   "kind": "material",
   "finalSan": "Qxc6+",
   "gain": 3,
   "checkedReplies": 2,
   "checkedAlternatives": 24,
   "explanation": "Qxc6+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "a3",
   "alternativeLine": [
    "a3",
    "Qxc5",
    "Qg8+",
    "Kb7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -536
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "d8c8",
     "replyUci": "b7c8",
     "square": "c8",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 675
    }
   ]
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "Primera jugada (Qd5): La dama a d5 clava la torre contra el rei. La jugada final (Qxc6+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "k1bR4/8/2r3p1/2P1Qp2/1p4p1/1Pq1P1P1/P4PK1/8 w - - 2 47",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "e5d5",
   "a8b7",
   "d8c8",
   "b7c8",
   "d5c6"
  ],
  "evalBefore": 657,
  "publishedAt": 1794274655278
 },
 {
  "id": "hgr_4Qnk15p27pp2q41p3R21P4P1P4P23r1NK1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4Qnk1/5p2/7p/p2q4/1p3R2/1P4P1/P4P2/3r1NK1 w - - 5 45",
  "sideToMove": "w",
  "line": [
   "f4g4",
   "g8h7",
   "e8f8",
   "d1f1",
   "g1f1"
  ],
  "sanLine": [
   "Rg4+",
   "Kh7",
   "Qxf8",
   "Rxf1+",
   "Kxf1"
  ],
  "finalType": "major_win",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f4g4",
  "bestMoveSan": "Rg4+",
  "solutionMoves": [
   "f4g4",
   "e8f8",
   "g1f1"
  ],
  "replyMoves": [
   "g8h7",
   "d1f1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4Qnk1/5p2/7p/p2q4/1p3R2/1P4P1/P4P2/3r1NK1 w - - 5 45",
   "line": [
    "f4g4",
    "g8h7",
    "e8f8",
    "d1f1",
    "g1f1"
   ],
   "finalFen": "5Q2/5p1k/7p/p2q4/1p4R1/1P4P1/P4P2/5K2 b - - 0 47",
   "kind": "material",
   "finalSan": "Kxf1",
   "gain": 4,
   "checkedReplies": 27,
   "checkedAlternatives": 1,
   "explanation": "Kxf1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kh2",
   "alternativeLine": [
    "Kh2",
    "Rh1#"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": -1
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4Qnk1/5p2/7p/p2q4/1p3R2/1P4P1/P4P2/3r1NK1 w - - 5 45",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "f4g4",
   "g8h7",
   "e8f8",
   "d1f1",
   "g1f1"
  ],
  "evalBefore": 404,
  "publishedAt": 1794274598570
 },
 {
  "id": "hgr_4Qnk15p27pp2q41p5R1P4P1P4P23r1NK1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4Qnk1/5p2/7p/p2q4/1p5R/1P4P1/P4P2/3r1NK1 w - - 7 46",
  "sideToMove": "w",
  "line": [
   "h4g4",
   "g8h7",
   "e8f8",
   "d1f1",
   "g1f1"
  ],
  "sanLine": [
   "Rg4+",
   "Kh7",
   "Qxf8",
   "Rxf1+",
   "Kxf1"
  ],
  "finalType": "major_win",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h4g4",
  "bestMoveSan": "Rg4+",
  "solutionMoves": [
   "h4g4",
   "e8f8",
   "g1f1"
  ],
  "replyMoves": [
   "g8h7",
   "d1f1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4Qnk1/5p2/7p/p2q4/1p5R/1P4P1/P4P2/3r1NK1 w - - 7 46",
   "line": [
    "h4g4",
    "g8h7",
    "e8f8",
    "d1f1",
    "g1f1"
   ],
   "finalFen": "5Q2/5p1k/7p/p2q4/1p4R1/1P4P1/P4P2/5K2 b - - 0 48",
   "kind": "material",
   "finalSan": "Kxf1",
   "gain": 4,
   "checkedReplies": 27,
   "checkedAlternatives": 1,
   "explanation": "Kxf1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kh2",
   "alternativeLine": [
    "Kh2",
    "Rh1#"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": -1
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4Qnk1/5p2/7p/p2q4/1p5R/1P4P1/P4P2/3r1NK1 w - - 7 46",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "h4g4",
   "g8h7",
   "e8f8",
   "d1f1",
   "g1f1"
  ],
  "evalBefore": 398,
  "publishedAt": 1794274596683
 },
 {
  "fen": "6rk/1R6/7p/4q3/8/1p2P2P/5P2/5R1K b - - 9 49",
  "solutionMoves": [
   "e5g5",
   "g8g7",
   "g5g2"
  ],
  "replyMoves": [
   "b7g7",
   "e3e4"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6rk/1R6/7p/4q3/8/1p2P2P/5P2/5R1K b - - 9 49",
   "line": [
    "e5g5",
    "b7g7",
    "g8g7",
    "e3e4",
    "g5g2"
   ],
   "finalFen": "7k/6r1/7p/8/4P3/1p5P/5Pq1/5R1K w - - 1 52",
   "kind": "mate",
   "finalSan": "Qg2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 38,
   "explanation": "Qg2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 2909
  },
  "id": "hgr_6rk1R67p4q381p2P2P5P25R1Kb",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "e5g5",
   "b7g7",
   "g8g7",
   "e3e4",
   "g5g2"
  ],
  "sanLine": [
   "Qg5",
   "Rg7",
   "Rxg7",
   "e4",
   "Qg2#"
  ],
  "bestMove": "e5g5",
  "bestMoveSan": "Qg5",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6rk/1R6/7p/4q3/8/1p2P2P/5P2/5R1K b - - 9 49",
  "sourceMoveNumber": 49,
  "adaptationNote": null,
  "pv": [
   "e5g5",
   "b7g7",
   "g8g7",
   "e3e4",
   "g5g2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794263585707
 },
 {
  "fen": "1k4r1/2p2RP1/1pB5/p1p5/P1P2B2/7p/1P6/2K5 w - - 5 44",
  "solutionMoves": [
   "f7c7",
   "c7e7",
   "e7e8"
  ],
  "replyMoves": [
   "g8g7",
   "b8c8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "1k4r1/2p2RP1/1pB5/p1p5/P1P2B2/7p/1P6/2K5 w - - 5 44",
   "line": [
    "f7c7",
    "g8g7",
    "c7e7",
    "b8c8",
    "e7e8"
   ],
   "finalFen": "2k1R3/6r1/1pB5/p1p5/P1P2B2/7p/1P6/2K5 b - - 3 46",
   "kind": "mate",
   "finalSan": "Re8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 30,
   "explanation": "Re8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 24205
  },
  "id": "hgr_1k4r12p2RP11pB5p1p5P1P2B27p1P62K5w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "f7c7",
   "g8g7",
   "c7e7",
   "b8c8",
   "e7e8"
  ],
  "sanLine": [
   "Rxc7",
   "Rxg7",
   "Re7+",
   "Kc8",
   "Re8#"
  ],
  "bestMove": "f7c7",
  "bestMoveSan": "Rxc7",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "1k4r1/2p2RP1/1pB5/p1p5/P1P2B2/7p/1P6/2K5 w - - 5 44",
  "sourceMoveNumber": 44,
  "adaptationNote": null,
  "pv": [
   "f7c7",
   "g8g7",
   "c7e7",
   "b8c8",
   "e7e8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794263471859
 },
 {
  "id": "hgr_6k14qpp15r1pPQ1R3P3p43P2P1r4P25RK1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/4qpp1/5r1p/PQ1R3P/3p4/3P2P1/r4P2/5RK1 w - - 3 34",
  "sideToMove": "w",
  "line": [
   "b5b8",
   "g8h7",
   "d5d8",
   "e7d8",
   "b8d8"
  ],
  "sanLine": [
   "Qb8+",
   "Kh7",
   "Rd8",
   "Qxd8",
   "Qxd8"
  ],
  "finalType": "major_win",
  "difficulty": 56,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b5b8",
  "bestMoveSan": "Qb8+",
  "solutionMoves": [
   "b5b8",
   "d5d8",
   "b8d8"
  ],
  "replyMoves": [
   "g8h7",
   "e7d8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/4qpp1/5r1p/PQ1R3P/3p4/3P2P1/r4P2/5RK1 w - - 3 34",
   "line": [
    "b5b8",
    "g8h7",
    "d5d8",
    "e7d8",
    "b8d8"
   ],
   "finalFen": "3Q4/5ppk/5r1p/P6P/3p4/3P2P1/r4P2/5RK1 b - - 0 36",
   "kind": "material",
   "finalSan": "Qxd8",
   "gain": 3,
   "checkedReplies": 21,
   "checkedAlternatives": 26,
   "explanation": "Qxd8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qb7",
   "alternativeLine": [
    "Qb7",
    "Rxa5",
    "Qe4+",
    "g6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -563
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "d5d8",
     "replyUci": "e7d8",
     "square": "d8",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 606
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/4qpp1/5r1p/PQ1R3P/3p4/3P2P1/r4P2/5RK1 w - - 3 34",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 56,
  "ratingEstimate": null,
  "pv": [
   "b5b8",
   "g8h7",
   "d5d8",
   "e7d8",
   "b8d8"
  ],
  "evalBefore": 550,
  "publishedAt": 1794241925747
 },
 {
  "id": "hgr_4k1r11p1rpp26Ppp2qb32p55Q2PP2RB1P5R1Kw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4k1r1/1p1rpp2/6Pp/p2qb3/2p5/5Q2/PP2RB1P/5R1K w - - 0 26",
  "sideToMove": "w",
  "line": [
   "g6f7",
   "d5f7",
   "f3f7",
   "e8f7",
   "e2e5"
  ],
  "sanLine": [
   "gxf7+",
   "Qxf7",
   "Qxf7+",
   "Kxf7",
   "Rxe5"
  ],
  "finalType": "major_win",
  "difficulty": 38,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g6f7",
  "bestMoveSan": "gxf7+",
  "solutionMoves": [
   "g6f7",
   "f3f7",
   "e2e5"
  ],
  "replyMoves": [
   "d5f7",
   "e8f7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4k1r1/1p1rpp2/6Pp/p2qb3/2p5/5Q2/PP2RB1P/5R1K w - - 0 26",
   "line": [
    "g6f7",
    "d5f7",
    "f3f7",
    "e8f7",
    "e2e5"
   ],
   "finalFen": "6r1/1p1rpk2/7p/p3R3/2p5/8/PP3B1P/5R1K b - - 0 28",
   "kind": "material",
   "finalSan": "Rxe5",
   "gain": 3,
   "checkedReplies": 33,
   "checkedAlternatives": 26,
   "explanation": "Rxe5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bb6+",
   "alternativeLine": [
    "Bb6+",
    "Bf6",
    "Rc2",
    "Rd5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -192
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4k1r1/1p1rpp2/6Pp/p2qb3/2p5/5Q2/PP2RB1P/5R1K w - - 0 26",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 38,
  "ratingEstimate": null,
  "pv": [
   "g6f7",
   "d5f7",
   "f3f7",
   "e8f7",
   "e2e5"
  ],
  "evalBefore": 542,
  "publishedAt": 1794241793449
 },
 {
  "id": "hgr_7rpp1k42pp2Pq4n31PPpPN23P2P1P3Q35RK1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7r/pp1k4/2pp2Pq/4n3/1PPpPN2/3P2P1/P3Q3/5RK1 b - - 4 30",
  "sideToMove": "b",
  "line": [
   "h6h1",
   "g1f2",
   "h8h2",
   "f2e1",
   "h2e2"
  ],
  "sanLine": [
   "Qh1+",
   "Kf2",
   "Rh2+",
   "Ke1",
   "Rxe2+"
  ],
  "finalType": "skewer",
  "difficulty": 40,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h6h1",
  "bestMoveSan": "Qh1+",
  "solutionMoves": [
   "h6h1",
   "h8h2",
   "h2e2"
  ],
  "replyMoves": [
   "g1f2",
   "f2e1"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7r/pp1k4/2pp2Pq/4n3/1PPpPN2/3P2P1/P3Q3/5RK1 b - - 4 30",
   "line": [
    "h6h1",
    "g1f2",
    "h8h2",
    "f2e1",
    "h2e2"
   ],
   "finalFen": "8/pp1k4/2pp2P1/4n3/1PPpPN2/3P2P1/P3r3/4KR1q w - - 0 33",
   "kind": "material",
   "finalSan": "Rxe2+",
   "gain": 4,
   "checkedReplies": 3,
   "checkedAlternatives": 30,
   "explanation": "Rxe2+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ke7",
   "alternativeLine": [
    "Ke7",
    "Rxh1",
    "Rxh1+",
    "Kd2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -481
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rh2+): La torre a h2 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Rxe2+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7r/pp1k4/2pp2Pq/4n3/1PPpPN2/3P2P1/P3Q3/5RK1 b - - 4 30",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 40,
  "ratingEstimate": null,
  "pv": [
   "h6h1",
   "g1f2",
   "h8h2",
   "f2e1",
   "h2e2"
  ],
  "evalBefore": 594,
  "publishedAt": 1794241544117
 },
 {
  "id": "hgr_r1b1k2r2pn1pppq1B1pn2p1B52p5Q5P1P3PP1P1R",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1b1k2r/2pn1ppp/q1B1pn2/p1B5/2p5/Q5P1/P3PP1P/1R3RK1 w kq - 2 17",
  "sideToMove": "w",
  "line": [
   "c6b5",
   "a6b7",
   "b5d7",
   "f6d7",
   "b1b7"
  ],
  "sanLine": [
   "Bb5",
   "Qb7",
   "Bxd7+",
   "Nxd7",
   "Rxb7"
  ],
  "finalType": "discovery",
  "difficulty": 57,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c6b5",
  "bestMoveSan": "Bb5",
  "solutionMoves": [
   "c6b5",
   "b5d7",
   "b1b7"
  ],
  "replyMoves": [
   "a6b7",
   "f6d7"
  ],
  "theme": "discovery",
  "tacticKind": "descoberta",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1b1k2r/2pn1ppp/q1B1pn2/p1B5/2p5/Q5P1/P3PP1P/1R3RK1 w kq - 2 17",
   "line": [
    "c6b5",
    "a6b7",
    "b5d7",
    "f6d7",
    "b1b7"
   ],
   "finalFen": "r1b1k2r/1Rpn1ppp/4p3/p1B5/2p5/Q5P1/P3PP1P/5RK1 b kq - 0 19",
   "kind": "material",
   "finalSan": "Rxb7",
   "gain": 4,
   "checkedReplies": 23,
   "checkedAlternatives": 37,
   "explanation": "Rxb7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bf8",
   "alternativeLine": [
    "Bf8",
    "Rxf8",
    "Rxb7",
    "Bxb7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -375
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 1,
     "offered": "b",
     "offerUci": "c6b5",
     "replyUci": "a6b7",
     "captureUci": "a6b5",
     "acceptedFen": "r1b1k2r/2pn1ppp/4pn2/pqB5/2p5/Q5P1/P3PP1P/1R3RK1 w kq - 0 18",
     "square": "b5",
     "loss": 3,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 552
    }
   ]
  },
  "finalMotif": "discovery",
  "finalMotifs": [
   "discovery",
   "major_win"
  ],
  "finalMotifLabel": "descoberta",
  "finalMotifReason": "Segona jugada (Bxd7+): En moure a d7 es destapa un atac de la torre sobre la dama. La jugada final (Rxb7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1b1k2r/2pn1ppp/q1B1pn2/p1B5/2p5/Q5P1/P3PP1P/1R3RK1 w kq - 2 17",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 57,
  "ratingEstimate": null,
  "pv": [
   "c6b5",
   "a6b7",
   "b5d7",
   "f6d7",
   "b1b7"
  ],
  "evalBefore": 328,
  "publishedAt": 1794175819275
 },
 {
  "id": "hgr_r6k1b5pp3q31p1p2pn1p63BRP1PP1P3KQ5R2b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r6k/1b5p/p3q3/1p1p2pn/1p6/3BRP1P/P1P3KQ/5R2 b - - 0 30",
  "sideToMove": "b",
  "line": [
   "e6e3",
   "h2c7",
   "h5f4",
   "g2h1",
   "f4d3"
  ],
  "sanLine": [
   "Qxe3",
   "Qc7",
   "Nf4+",
   "Kh1",
   "Nxd3"
  ],
  "finalType": "fork",
  "difficulty": 40,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e6e3",
  "bestMoveSan": "Qxe3",
  "solutionMoves": [
   "e6e3",
   "h5f4",
   "f4d3"
  ],
  "replyMoves": [
   "h2c7",
   "g2h1"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r6k/1b5p/p3q3/1p1p2pn/1p6/3BRP1P/P1P3KQ/5R2 b - - 0 30",
   "line": [
    "e6e3",
    "h2c7",
    "h5f4",
    "g2h1",
    "f4d3"
   ],
   "finalFen": "r6k/1bQ4p/p7/1p1p2p1/1p6/3nqP1P/P1P5/5R1K w - - 0 33",
   "kind": "material",
   "finalSan": "Nxd3",
   "gain": 5,
   "checkedReplies": 36,
   "checkedAlternatives": 39,
   "explanation": "Nxd3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ng6",
   "alternativeLine": [
    "Ng6",
    "Bxg6",
    "hxg6",
    "Qxb7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 166
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nf4+): El cavall a f4 ataca alhora el rei i l'alfil. La jugada final (Nxd3) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r6k/1b5p/p3q3/1p1p2pn/1p6/3BRP1P/P1P3KQ/5R2 b - - 0 30",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 40,
  "ratingEstimate": null,
  "pv": [
   "e6e3",
   "h2c7",
   "h5f4",
   "g2h1",
   "f4d3"
  ],
  "evalBefore": 340,
  "publishedAt": 1794175804096
 },
 {
  "id": "hgr_2r1r1k1pQ3p1p6p12q2n25B22N2K1PPP4P1R2R4b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2r1r1k1/pQ3p1p/6p1/2q2n2/5B2/2N2K1P/PP4P1/R2R4 b - - 2 25",
  "sideToMove": "b",
  "line": [
   "e8e3",
   "f3f2",
   "e3e4",
   "f2f1",
   "e4f4"
  ],
  "sanLine": [
   "Re3+",
   "Kf2",
   "Re4+",
   "Kf1",
   "Rxf4+"
  ],
  "finalType": "discovery",
  "difficulty": 57,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e8e3",
  "bestMoveSan": "Re3+",
  "solutionMoves": [
   "e8e3",
   "e3e4",
   "e4f4"
  ],
  "replyMoves": [
   "f3f2",
   "f2f1"
  ],
  "theme": "discovery",
  "tacticKind": "descoberta",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2r1r1k1/pQ3p1p/6p1/2q2n2/5B2/2N2K1P/PP4P1/R2R4 b - - 2 25",
   "line": [
    "e8e3",
    "f3f2",
    "e3e4",
    "f2f1",
    "e4f4"
   ],
   "finalFen": "2r3k1/pQ3p1p/6p1/2q2n2/5r2/2N4P/PP4P1/R2R1K2 w - - 0 28",
   "kind": "material",
   "finalSan": "Rxf4+",
   "gain": 3,
   "checkedReplies": 3,
   "checkedAlternatives": 53,
   "explanation": "Rxf4+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qc4+",
   "alternativeLine": [
    "Qc4+",
    "Kg1",
    "Qc5+",
    "Kh2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 1,
     "offered": "r",
     "offerUci": "e8e3",
     "replyUci": "f3f2",
     "captureUci": "f4e3",
     "acceptedFen": "2r3k1/pQ3p1p/6p1/2q2n2/8/2N1BK1P/PP4P1/R2R4 b - - 0 26",
     "square": "e3",
     "loss": 5,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "mate",
     "captureEval": 2
    }
   ]
  },
  "finalMotif": "discovery",
  "finalMotifs": [
   "discovery",
   "check"
  ],
  "finalMotifLabel": "descoberta",
  "finalMotifReason": "Segona jugada (Re4+): En moure a e4 es destapa un escac descobert de la dama. La jugada final (Rxf4+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2r1r1k1/pQ3p1p/6p1/2q2n2/5B2/2N2K1P/PP4P1/R2R4 b - - 2 25",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 57,
  "ratingEstimate": null,
  "pv": [
   "e8e3",
   "f3f2",
   "e3e4",
   "f2f1",
   "e4f4"
  ],
  "evalBefore": 888,
  "publishedAt": 1794175737698
 },
 {
  "fen": "5b2/1k3P1R/8/4P2P/8/4P1K1/3r4/2q5 b - - 1 38",
  "solutionMoves": [
   "c1f1",
   "d2g2",
   "f1h1"
  ],
  "replyMoves": [
   "h7h8",
   "g3h4"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "5b2/1k3P1R/8/4P2P/8/4P1K1/3r4/2q5 b - - 1 38",
   "line": [
    "c1f1",
    "h7h8",
    "d2g2",
    "g3h4",
    "f1h1"
   ],
   "finalFen": "5b1R/1k3P2/8/4P2P/7K/4P3/6r1/7q w - - 6 41",
   "kind": "mate",
   "finalSan": "Qh1#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 44,
   "explanation": "Qh1# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 28844
  },
  "id": "hgr_5b21k3P1R84P2P84P1K13r42q5b",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "c1f1",
   "h7h8",
   "d2g2",
   "g3h4",
   "f1h1"
  ],
  "sanLine": [
   "Qf1",
   "Rh8",
   "Rg2+",
   "Kh4",
   "Qh1#"
  ],
  "bestMove": "c1f1",
  "bestMoveSan": "Qf1",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "5b2/1k3P1R/8/4P2P/8/4P1K1/3r4/2q5 b - - 1 38",
  "sourceMoveNumber": 38,
  "adaptationNote": null,
  "pv": [
   "c1f1",
   "h7h8",
   "d2g2",
   "g3h4",
   "f1h1"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794160880705
 },
 {
  "fen": "8/4P2p/b1B4k/2KN2R1/P1P3n1/8/3B4/5r2 w - - 1 41",
  "solutionMoves": [
   "e7e8q",
   "e8f7",
   "f7f8"
  ],
  "replyMoves": [
   "f1f7",
   "a6b7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/4P2p/b1B4k/2KN2R1/P1P3n1/8/3B4/5r2 w - - 1 41",
   "line": [
    "e7e8q",
    "f1f7",
    "e8f7",
    "a6b7",
    "f7f8"
   ],
   "finalFen": "5Q2/1b5p/2B4k/2KN2R1/P1P3n1/8/3B4/8 b - - 2 43",
   "kind": "mate",
   "finalSan": "Qf8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 34,
   "explanation": "Qf8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 25234
  },
  "id": "hgr_84P2pb1B4k2KN2R1P1P3n183B45r2w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "e7e8q",
   "f1f7",
   "e8f7",
   "a6b7",
   "f7f8"
  ],
  "sanLine": [
   "e8=Q",
   "Rf7",
   "Qxf7",
   "Bb7",
   "Qf8#"
  ],
  "bestMove": "e7e8q",
  "bestMoveSan": "e8=Q",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/4P2p/b1B4k/2KN2R1/P1P3n1/8/3B4/5r2 w - - 1 41",
  "sourceMoveNumber": 41,
  "adaptationNote": null,
  "pv": [
   "e7e8q",
   "f1f7",
   "e8f7",
   "a6b7",
   "f7f8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794160876465
 },
 {
  "id": "hgr_1Q62N2pkp3p3b1p688P1r2RPP6K1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1Q6/2N2pkp/3p3b/1p6/8/8/P1r2RPP/6K1 b - - 0 34",
  "sideToMove": "b",
  "line": [
   "c2c1",
   "f2f1",
   "h6e3",
   "g1h1",
   "c1f1"
  ],
  "sanLine": [
   "Rc1+",
   "Rf1",
   "Be3+",
   "Kh1",
   "Rxf1#"
  ],
  "finalType": "mate",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c2c1",
  "bestMoveSan": "Rc1+",
  "solutionMoves": [
   "c2c1",
   "h6e3",
   "c1f1"
  ],
  "replyMoves": [
   "f2f1",
   "g1h1"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1Q6/2N2pkp/3p3b/1p6/8/8/P1r2RPP/6K1 b - - 0 34",
   "line": [
    "c2c1",
    "f2f1",
    "h6e3",
    "g1h1",
    "c1f1"
   ],
   "finalFen": "1Q6/2N2pkp/3p4/1p6/8/4b3/P5PP/5r1K w - - 0 37",
   "kind": "mate",
   "finalSan": "Rxf1#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 28,
   "explanation": "Rxf1# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 28 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "f5",
   "alternativeLine": [
    "f5",
    "Rxc1",
    "Bxc1",
    "Qxb5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -940
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1Q6/2N2pkp/3p3b/1p6/8/8/P1r2RPP/6K1 b - - 0 34",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "c2c1",
   "f2f1",
   "h6e3",
   "g1h1",
   "c1f1"
  ],
  "evalBefore": 9970,
  "publishedAt": 1794144683584
 },
 {
  "id": "hgr_6k11Q1q1ppp83B1b23P1N24P2Pr5P16K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/1Q1q1ppp/8/3B1b2/3P1N2/4P2P/r5P1/6K1 w - - 2 29",
  "sideToMove": "w",
  "line": [
   "b7b8",
   "d7c8",
   "b8c8",
   "f5c8",
   "d5a2"
  ],
  "sanLine": [
   "Qb8+",
   "Qc8",
   "Qxc8+",
   "Bxc8",
   "Bxa2"
  ],
  "finalType": "pin",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b7b8",
  "bestMoveSan": "Qb8+",
  "solutionMoves": [
   "b7b8",
   "b8c8",
   "d5a2"
  ],
  "replyMoves": [
   "d7c8",
   "f5c8"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/1Q1q1ppp/8/3B1b2/3P1N2/4P2P/r5P1/6K1 w - - 2 29",
   "line": [
    "b7b8",
    "d7c8",
    "b8c8",
    "f5c8",
    "d5a2"
   ],
   "finalFen": "2b3k1/5ppp/8/8/3P1N2/4P2P/B5P1/6K1 b - - 0 31",
   "kind": "material",
   "finalSan": "Bxa2",
   "gain": 4,
   "checkedReplies": 13,
   "checkedAlternatives": 21,
   "explanation": "Bxa2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "h4",
   "alternativeLine": [
    "h4",
    "Rd2",
    "Kh2",
    "g6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -88
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "L'alfil a a2 clava el peó contra el rei.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/1Q1q1ppp/8/3B1b2/3P1N2/4P2P/r5P1/6K1 w - - 2 29",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "b7b8",
   "d7c8",
   "b8c8",
   "f5c8",
   "d5a2"
  ],
  "evalBefore": 554,
  "publishedAt": 1794144544305
 },
 {
  "id": "hgr_6k11R6r6pp2p42pP1QK12P2NP11P3P27qb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/1R6/r6p/p2p4/2pP1QK1/2P2NP1/1P3P2/7q b - - 0 32",
  "sideToMove": "b",
  "line": [
   "a6g6",
   "f3g5",
   "g6g5",
   "f4g5",
   "h6g5"
  ],
  "sanLine": [
   "Rg6+",
   "Ng5",
   "Rxg5+",
   "Qxg5+",
   "hxg5"
  ],
  "finalType": "major_win",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a6g6",
  "bestMoveSan": "Rg6+",
  "solutionMoves": [
   "a6g6",
   "g6g5",
   "h6g5"
  ],
  "replyMoves": [
   "f3g5",
   "f4g5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/1R6/r6p/p2p4/2pP1QK1/2P2NP1/1P3P2/7q b - - 0 32",
   "line": [
    "a6g6",
    "f3g5",
    "g6g5",
    "f4g5",
    "h6g5"
   ],
   "finalFen": "6k1/1R6/8/p2p2p1/2pP2K1/2P3P1/1P3P2/7q w - - 0 35",
   "kind": "material",
   "finalSan": "hxg5",
   "gain": 6,
   "checkedReplies": 18,
   "checkedAlternatives": 2,
   "explanation": "hxg5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kh8",
   "alternativeLine": [
    "Kh8",
    "Qd8#"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": -1
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "g6g5",
     "replyUci": "f4g5",
     "square": "g5",
     "loss": 2,
     "kingInCheck": true,
     "checkedDefenses": 1,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 354
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 7 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/1R6/r6p/p2p4/2pP1QK1/2P2NP1/1P3P2/7q b - - 0 32",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "a6g6",
   "f3g5",
   "g6g5",
   "f4g5",
   "h6g5"
  ],
  "evalBefore": 330,
  "publishedAt": 1794144515023
 },
 {
  "id": "hgr_5k2B4n282p53p2R12n52P1B2r4K3b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5k2/B4n2/8/2p5/3p2R1/2n5/2P1B2r/4K3 b - - 15 45",
  "sideToMove": "b",
  "line": [
   "h2e2",
   "e1f1",
   "e2e5",
   "a7c5",
   "e5c5"
  ],
  "sanLine": [
   "Rxe2+",
   "Kf1",
   "Re5",
   "Bxc5+",
   "Rxc5"
  ],
  "finalType": "major_win",
  "difficulty": 31,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h2e2",
  "bestMoveSan": "Rxe2+",
  "solutionMoves": [
   "h2e2",
   "e2e5",
   "e5c5"
  ],
  "replyMoves": [
   "e1f1",
   "a7c5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5k2/B4n2/8/2p5/3p2R1/2n5/2P1B2r/4K3 b - - 15 45",
   "line": [
    "h2e2",
    "e1f1",
    "e2e5",
    "a7c5",
    "e5c5"
   ],
   "finalFen": "5k2/5n2/8/2r5/3p2R1/2n5/2P5/5K2 w - - 0 48",
   "kind": "material",
   "finalSan": "Rxc5",
   "gain": 4,
   "checkedReplies": 15,
   "checkedAlternatives": 3,
   "explanation": "Rxc5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ke8",
   "alternativeLine": [
    "Ke8",
    "Bxd4",
    "Rf5+",
    "Ke1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 20
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia guanya material decisiu (5 punts nets).",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5k2/B4n2/8/2p5/3p2R1/2n5/2P1B2r/4K3 b - - 15 45",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 31,
  "ratingEstimate": null,
  "pv": [
   "h2e2",
   "e1f1",
   "e2e5",
   "a7c5",
   "e5c5"
  ],
  "evalBefore": 389,
  "publishedAt": 1794088725323
 },
 {
  "id": "hgr_r2q1rk11p3pppp5b12b1P34n1P11BNQ1N1PPP3P2",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r2q1rk1/1p3ppp/p5b1/2b1P3/4n1P1/1BNQ1N1P/PP3P2/3R1RK1 b - - 0 19",
  "sideToMove": "b",
  "line": [
   "e4f2",
   "d3d8",
   "f2d1",
   "d8d4",
   "c5d4"
  ],
  "sanLine": [
   "Nxf2",
   "Qxd8",
   "Nxd1+",
   "Qd4",
   "Bxd4+"
  ],
  "finalType": "fork",
  "difficulty": 54,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e4f2",
  "bestMoveSan": "Nxf2",
  "solutionMoves": [
   "e4f2",
   "f2d1",
   "c5d4"
  ],
  "replyMoves": [
   "d3d8",
   "d8d4"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r2q1rk1/1p3ppp/p5b1/2b1P3/4n1P1/1BNQ1N1P/PP3P2/3R1RK1 b - - 0 19",
   "line": [
    "e4f2",
    "d3d8",
    "f2d1",
    "d8d4",
    "c5d4"
   ],
   "finalFen": "r4rk1/1p3ppp/p5b1/4P3/3b2P1/1BN2N1P/PP6/3n1RK1 w - - 0 22",
   "kind": "material",
   "finalSan": "Bxd4+",
   "gain": 3,
   "checkedReplies": 5,
   "checkedAlternatives": 31,
   "explanation": "Bxd4+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rac8",
   "alternativeLine": [
    "Rac8",
    "Rxd1",
    "Rfd8",
    "e6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -394
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 1,
     "offered": "n",
     "offerUci": "e4f2",
     "replyUci": "d3d8",
     "captureUci": "f1f2",
     "acceptedFen": "r2q1rk1/1p3ppp/p5b1/2b1P3/6P1/1BNQ1N1P/PP3R2/3R2K1 b - - 0 20",
     "square": "f2",
     "loss": 2,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 649
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "discovery",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "L'alfil a d4 ataca alhora el rei i el cavall.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r2q1rk1/1p3ppp/p5b1/2b1P3/4n1P1/1BNQ1N1P/PP3P2/3R1RK1 b - - 0 19",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 54,
  "ratingEstimate": null,
  "pv": [
   "e4f2",
   "d3d8",
   "f2d1",
   "d8d4",
   "c5d4"
  ],
  "evalBefore": 318,
  "publishedAt": 1794088483821
 },
 {
  "id": "hgr_87pr2k45p25K1P3R44p38b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/7p/r2k4/5p2/5K1P/3R4/4p3/8 b - - 1 50",
  "sideToMove": "b",
  "line": [
   "d6e7",
   "d3e3",
   "a6e6",
   "e3e2",
   "e6e2"
  ],
  "sanLine": [
   "Ke7",
   "Re3+",
   "Re6",
   "Rxe2",
   "Rxe2"
  ],
  "finalType": "major_win",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d6e7",
  "bestMoveSan": "Ke7",
  "solutionMoves": [
   "d6e7",
   "a6e6",
   "e6e2"
  ],
  "replyMoves": [
   "d3e3",
   "e3e2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/7p/r2k4/5p2/5K1P/3R4/4p3/8 b - - 1 50",
   "line": [
    "d6e7",
    "d3e3",
    "a6e6",
    "e3e2",
    "e6e2"
   ],
   "finalFen": "8/4k2p/8/5p2/5K1P/8/4r3/8 w - - 0 53",
   "kind": "material",
   "finalSan": "Rxe2",
   "gain": 3,
   "checkedReplies": 5,
   "checkedAlternatives": 12,
   "explanation": "Rxe2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kf6",
   "alternativeLine": [
    "Kf6",
    "Rc2",
    "Re4+",
    "Kg3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 4
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 2,
     "offered": "r",
     "offerUci": "a6e6",
     "replyUci": "e3e2",
     "captureUci": "e3e6",
     "acceptedFen": "8/4k2p/4R3/5p2/5K1P/8/4p3/8 b - - 0 52",
     "square": "e6",
     "loss": 5,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 1055
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/7p/r2k4/5p2/5K1P/3R4/4p3/8 b - - 1 50",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "d6e7",
   "d3e3",
   "a6e6",
   "e3e2",
   "e6e2"
  ],
  "evalBefore": 724,
  "publishedAt": 1794088423410
 },
 {
  "fen": "5r1k/3rNp1p/p2p1Pp1/bp1Np3/4P3/P3Q1P1/1PP5/1K6 w - b6 0 36",
  "solutionMoves": [
   "e3h6",
   "e7g8",
   "h6g7"
  ],
  "replyMoves": [
   "f8g8",
   "h8g8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "5r1k/3rNp1p/p2p1Pp1/bp1Np3/4P3/P3Q1P1/1PP5/1K6 w - b6 0 36",
   "line": [
    "e3h6",
    "f8g8",
    "e7g8",
    "h8g8",
    "h6g7"
   ],
   "finalFen": "6k1/3r1pQp/p2p1Pp1/bp1Np3/4P3/P5P1/1PP5/1K6 b - - 1 38",
   "kind": "mate",
   "finalSan": "Qg7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 35,
   "explanation": "Qg7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 20256
  },
  "id": "hgr_5r1k3rNp1pp2p1Pp1bp1Np34P3P3Q1P11PP51K6w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "e3h6",
   "f8g8",
   "e7g8",
   "h8g8",
   "h6g7"
  ],
  "sanLine": [
   "Qh6",
   "Rg8",
   "Nxg8",
   "Kxg8",
   "Qg7#"
  ],
  "bestMove": "e3h6",
  "bestMoveSan": "Qh6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "5r1k/3rNp1p/p2p1Pp1/bp1Np3/4P3/P3Q1P1/1PP5/1K6 w - b6 0 36",
  "sourceMoveNumber": 36,
  "adaptationNote": null,
  "pv": [
   "e3h6",
   "f8g8",
   "e7g8",
   "h8g8",
   "h6g7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794073827513
 },
 {
  "fen": "8/8/1p3p1k/4R2p/p6P/P7/1PP5/2K3R1 w - - 1 44",
  "solutionMoves": [
   "e5e7",
   "e7g7",
   "g1g6"
  ],
  "replyMoves": [
   "b6b5",
   "f6f5"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/8/1p3p1k/4R2p/p6P/P7/1PP5/2K3R1 w - - 1 44",
   "line": [
    "e5e7",
    "b6b5",
    "e7g7",
    "f6f5",
    "g1g6"
   ],
   "finalFen": "8/6R1/6Rk/1p3p1p/p6P/P7/1PP5/2K5 b - - 1 46",
   "kind": "mate",
   "finalSan": "R1g6#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 31,
   "explanation": "R1g6# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 12176
  },
  "id": "hgr_881p3p1k4R2pp6PP71PP52K3R1w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "e5e7",
   "b6b5",
   "e7g7",
   "f6f5",
   "g1g6"
  ],
  "sanLine": [
   "Re7",
   "b5",
   "Reg7",
   "f5",
   "R1g6#"
  ],
  "bestMove": "e5e7",
  "bestMoveSan": "Re7",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/8/1p3p1k/4R2p/p6P/P7/1PP5/2K3R1 w - - 1 44",
  "sourceMoveNumber": 44,
  "adaptationNote": null,
  "pv": [
   "e5e7",
   "b6b5",
   "e7g7",
   "f6f5",
   "g1g6"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1794073762314
 },
 {
  "id": "hgr_Q4b1rppkn42pp2p13p3N3q42N5PPP3PPRK2R3b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "Q4b1r/ppkn4/2pp2p1/3p3N/3q4/2N5/PPP3PP/RK2R3 b - - 1 23",
  "sideToMove": "b",
  "line": [
   "f8h6",
   "e1d1",
   "d4d1",
   "c3d1",
   "h8a8"
  ],
  "sanLine": [
   "Bh6",
   "Rd1",
   "Qxd1+",
   "Nxd1",
   "Rxa8"
  ],
  "finalType": "discovery",
  "difficulty": 55,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f8h6",
  "bestMoveSan": "Bh6",
  "solutionMoves": [
   "f8h6",
   "d4d1",
   "h8a8"
  ],
  "replyMoves": [
   "e1d1",
   "c3d1"
  ],
  "theme": "discovery",
  "tacticKind": "descoberta",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "Q4b1r/ppkn4/2pp2p1/3p3N/3q4/2N5/PPP3PP/RK2R3 b - - 1 23",
   "line": [
    "f8h6",
    "e1d1",
    "d4d1",
    "c3d1",
    "h8a8"
   ],
   "finalFen": "r7/ppkn4/2pp2pb/3p3N/8/8/PPP3PP/RK1N4 w - - 0 26",
   "kind": "material",
   "finalSan": "Rxa8",
   "gain": 5,
   "checkedReplies": 17,
   "checkedAlternatives": 29,
   "explanation": "Rxa8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bg7",
   "alternativeLine": [
    "Bg7",
    "Qxh8",
    "Bxh8",
    "Nf4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -540
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "d4d1",
     "replyUci": "c3d1",
     "square": "d1",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 1,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 553
    }
   ]
  },
  "finalMotif": "discovery",
  "finalMotifs": [
   "discovery",
   "major_win"
  ],
  "finalMotifLabel": "descoberta",
  "finalMotifReason": "Primera jugada (Bh6): En moure a h6 es destapa un atac de la torre sobre la dama. La jugada final (Rxa8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "Q4b1r/ppkn4/2pp2p1/3p3N/3q4/2N5/PPP3PP/RK2R3 b - - 1 23",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 55,
  "ratingEstimate": null,
  "pv": [
   "f8h6",
   "e1d1",
   "d4d1",
   "c3d1",
   "h8a8"
  ],
  "evalBefore": 547,
  "publishedAt": 1794056940707
 },
 {
  "id": "hgr_84Rppp3R45r2rp3Pk16P1P5KP8w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/4Rppp/3R4/5r2/rp3Pk1/6P1/P5KP/8 w - - 1 33",
  "sideToMove": "w",
  "line": [
   "h2h3",
   "g4h5",
   "g3g4",
   "h5h4",
   "g4f5"
  ],
  "sanLine": [
   "h3+",
   "Kh5",
   "g4+",
   "Kh4",
   "gxf5"
  ],
  "finalType": "fork",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h2h3",
  "bestMoveSan": "h3+",
  "solutionMoves": [
   "h2h3",
   "g3g4",
   "g4f5"
  ],
  "replyMoves": [
   "g4h5",
   "h5h4"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/4Rppp/3R4/5r2/rp3Pk1/6P1/P5KP/8 w - - 1 33",
   "line": [
    "h2h3",
    "g4h5",
    "g3g4",
    "h5h4",
    "g4f5"
   ],
   "finalFen": "8/4Rppp/3R4/5P2/rp3P1k/7P/P5K1/8 b - - 0 35",
   "kind": "material",
   "finalSan": "gxf5",
   "gain": 4,
   "checkedReplies": 13,
   "checkedAlternatives": 34,
   "explanation": "gxf5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kf3",
   "alternativeLine": [
    "Kf3",
    "Rfa5",
    "Rd3",
    "Rxa2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 11
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (g4+): El peó a g4 ataca alhora la torre i el rei. La jugada final (gxf5) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/4Rppp/3R4/5r2/rp3Pk1/6P1/P5KP/8 w - - 1 33",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "h2h3",
   "g4h5",
   "g3g4",
   "h5h4",
   "g4f5"
  ],
  "evalBefore": 572,
  "publishedAt": 1794056836334
 },
 {
  "id": "hgr_2rB1bk1p4p1p2Q3p186q11P4P15P1P2R1R1K1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2rB1bk1/p4p1p/2Q3p1/8/6q1/1P4P1/5P1P/2R1R1K1 b - - 0 23",
  "sideToMove": "b",
  "line": [
   "c8c6",
   "c1c6",
   "g4d7",
   "c6c7",
   "d7d8"
  ],
  "sanLine": [
   "Rxc6",
   "Rxc6",
   "Qd7",
   "Rc7",
   "Qxd8"
  ],
  "finalType": "fork",
  "difficulty": 39,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c8c6",
  "bestMoveSan": "Rxc6",
  "solutionMoves": [
   "c8c6",
   "g4d7",
   "d7d8"
  ],
  "replyMoves": [
   "c1c6",
   "c6c7"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2rB1bk1/p4p1p/2Q3p1/8/6q1/1P4P1/5P1P/2R1R1K1 b - - 0 23",
   "line": [
    "c8c6",
    "c1c6",
    "g4d7",
    "c6c7",
    "d7d8"
   ],
   "finalFen": "3q1bk1/p1R2p1p/6p1/8/8/1P4P1/5P1P/4R1K1 w - - 0 26",
   "kind": "material",
   "finalSan": "Qxd8",
   "gain": 6,
   "checkedReplies": 33,
   "checkedAlternatives": 33,
   "explanation": "Qxd8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qd2",
   "alternativeLine": [
    "Qd2",
    "Re8",
    "Qd1+",
    "Kg2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qd7): La dama a d7 ataca alhora la torre i l'alfil. La jugada final (Qxd8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2rB1bk1/p4p1p/2Q3p1/8/6q1/1P4P1/5P1P/2R1R1K1 b - - 0 23",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 39,
  "ratingEstimate": null,
  "pv": [
   "c8c6",
   "c1c6",
   "g4d7",
   "c6c7",
   "d7d8"
  ],
  "evalBefore": 358,
  "publishedAt": 1794056753810
 },
 {
  "id": "hgr_5r1kp1p4p2p52r1P32n51P2P3P1Q2P22K3R1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5r1k/p1p4p/2p5/2r1P3/2n5/1P2P3/P1Q2P2/2K3R1 b - - 0 26",
  "sideToMove": "b",
  "line": [
   "c4e5",
   "c2c5",
   "e5d3",
   "c1d2",
   "d3c5"
  ],
  "sanLine": [
   "Nxe5",
   "Qxc5",
   "Nd3+",
   "Kd2",
   "Nxc5"
  ],
  "finalType": "fork",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c4e5",
  "bestMoveSan": "Nxe5",
  "solutionMoves": [
   "c4e5",
   "e5d3",
   "d3c5"
  ],
  "replyMoves": [
   "c2c5",
   "c1d2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5r1k/p1p4p/2p5/2r1P3/2n5/1P2P3/P1Q2P2/2K3R1 b - - 0 26",
   "line": [
    "c4e5",
    "c2c5",
    "e5d3",
    "c1d2",
    "d3c5"
   ],
   "finalFen": "5r1k/p1p4p/2p5/2n5/8/1P2P3/P2K1P2/6R1 w - - 0 29",
   "kind": "material",
   "finalSan": "Nxc5",
   "gain": 5,
   "checkedReplies": 26,
   "checkedAlternatives": 23,
   "explanation": "Nxc5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rxf2+",
   "alternativeLine": [
    "Rxf2+",
    "Kxd3",
    "Rf6",
    "Qc3"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": -4
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nd3+): El cavall a d3 ataca alhora la dama i el rei. La jugada final (Nxc5) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5r1k/p1p4p/2p5/2r1P3/2n5/1P2P3/P1Q2P2/2K3R1 b - - 0 26",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "c4e5",
   "c2c5",
   "e5d3",
   "c1d2",
   "d3c5"
  ],
  "evalBefore": 368,
  "publishedAt": 1794006942928
 },
 {
  "id": "hgr_81p1kbp26p15p1pP2N41b2B1P11r3P1PR5K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/1p1kbp2/6p1/5p1p/P2N4/1b2B1P1/1r3P1P/R5K1 w - - 0 29",
  "sideToMove": "w",
  "line": [
   "e3c1",
   "b2a2",
   "d4b3",
   "a2a1",
   "b3a1"
  ],
  "sanLine": [
   "Bc1",
   "Ra2",
   "Nxb3",
   "Rxa1",
   "Nxa1"
  ],
  "finalType": "major_win",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e3c1",
  "bestMoveSan": "Bc1",
  "solutionMoves": [
   "e3c1",
   "d4b3",
   "b3a1"
  ],
  "replyMoves": [
   "b2a2",
   "a2a1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/1p1kbp2/6p1/5p1p/P2N4/1b2B1P1/1r3P1P/R5K1 w - - 0 29",
   "line": [
    "e3c1",
    "b2a2",
    "d4b3",
    "a2a1",
    "b3a1"
   ],
   "finalFen": "8/1p1kbp2/6p1/5p1p/P7/6P1/5P1P/N1B3K1 b - - 0 31",
   "kind": "material",
   "finalSan": "Nxa1",
   "gain": 3,
   "checkedReplies": 22,
   "checkedAlternatives": 13,
   "explanation": "Nxa1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kg2",
   "alternativeLine": [
    "Kg2",
    "Rxa4",
    "Be3",
    "Ke8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -531
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/1p1kbp2/6p1/5p1p/P2N4/1b2B1P1/1r3P1P/R5K1 w - - 0 29",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "e3c1",
   "b2a2",
   "d4b3",
   "a2a1",
   "b3a1"
  ],
  "evalBefore": 428,
  "publishedAt": 1794006903062
 },
 {
  "id": "hgr_7Qp3k388r6p1P1p47r3K4b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7Q/p3k3/8/8/r6p/1P1p4/7r/3K4 b - - 0 44",
  "sideToMove": "b",
  "line": [
   "a4a1",
   "h8a1",
   "h2h1",
   "d1d2",
   "h1a1"
  ],
  "sanLine": [
   "Ra1+",
   "Qxa1",
   "Rh1+",
   "Kd2",
   "Rxa1"
  ],
  "finalType": "skewer",
  "difficulty": 53,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a4a1",
  "bestMoveSan": "Ra1+",
  "solutionMoves": [
   "a4a1",
   "h2h1",
   "h1a1"
  ],
  "replyMoves": [
   "h8a1",
   "d1d2"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7Q/p3k3/8/8/r6p/1P1p4/7r/3K4 b - - 0 44",
   "line": [
    "a4a1",
    "h8a1",
    "h2h1",
    "d1d2",
    "h1a1"
   ],
   "finalFen": "8/p3k3/8/8/7p/1P1p4/3K4/r7 w - - 0 47",
   "kind": "material",
   "finalSan": "Rxa1",
   "gain": 3,
   "checkedReplies": 4,
   "checkedAlternatives": 18,
   "explanation": "Rxa1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rh2+",
   "alternativeLine": [
    "Rh2+",
    "Kxd3",
    "Rh3+",
    "Kc4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -617
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "r",
     "offerUci": "a4a1",
     "replyUci": "h8a1",
     "square": "a1",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 1,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 1267
    }
   ]
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rh1+): La torre a h1 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Rxa1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7Q/p3k3/8/8/r6p/1P1p4/7r/3K4 b - - 0 44",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 53,
  "ratingEstimate": null,
  "pv": [
   "a4a1",
   "h8a1",
   "h2h1",
   "d1d2",
   "h1a1"
  ],
  "evalBefore": 771,
  "publishedAt": 1794006816840
 },
 {
  "fen": "2rr1k2/7Q/p2pq1p1/1p1Np3/4P3/P7/1PP2P2/1K5R w - - 5 31",
  "solutionMoves": [
   "h7h8",
   "h8f6",
   "f6e7"
  ],
  "replyMoves": [
   "e6g8",
   "f8e8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2rr1k2/7Q/p2pq1p1/1p1Np3/4P3/P7/1PP2P2/1K5R w - - 5 31",
   "line": [
    "h7h8",
    "e6g8",
    "h8f6",
    "f8e8",
    "f6e7"
   ],
   "finalFen": "2rrk1q1/4Q3/p2p2p1/1p1Np3/4P3/P7/1PP2P2/1K5R b - - 10 33",
   "kind": "mate",
   "finalSan": "Qe7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 42,
   "explanation": "Qe7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 13723
  },
  "id": "hgr_2rr1k27Qp2pq1p11p1Np34P3P71PP2P21K5Rw",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "h7h8",
   "e6g8",
   "h8f6",
   "f8e8",
   "f6e7"
  ],
  "sanLine": [
   "Qh8+",
   "Qg8",
   "Qf6+",
   "Ke8",
   "Qe7#"
  ],
  "bestMove": "h7h8",
  "bestMoveSan": "Qh8+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2rr1k2/7Q/p2pq1p1/1p1Np3/4P3/P7/1PP2P2/1K5R w - - 5 31",
  "sourceMoveNumber": 31,
  "adaptationNote": null,
  "pv": [
   "h7h8",
   "e6g8",
   "h8f6",
   "f8e8",
   "f6e7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1793993843528
 },
 {
  "fen": "2rr3R/5Q2/p1kp2p1/1p1Np3/4P3/P7/1PP2P2/1K6 w - - 1 34",
  "solutionMoves": [
   "f7a7",
   "a3a4",
   "a7c7"
  ],
  "replyMoves": [
   "b5b4",
   "c8c7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2rr3R/5Q2/p1kp2p1/1p1Np3/4P3/P7/1PP2P2/1K6 w - - 1 34",
   "line": [
    "f7a7",
    "b5b4",
    "a3a4",
    "c8c7",
    "a7c7"
   ],
   "finalFen": "3r3R/2Q5/p1kp2p1/3Np3/Pp2P3/8/1PP2P2/1K6 b - - 0 36",
   "kind": "mate",
   "finalSan": "Qxc7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 44,
   "explanation": "Qxc7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 36897
  },
  "id": "hgr_2rr3R5Q2p1kp2p11p1Np34P3P71PP2P21K6w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "f7a7",
   "b5b4",
   "a3a4",
   "c8c7",
   "a7c7"
  ],
  "sanLine": [
   "Qa7",
   "b4",
   "a4",
   "Rc7",
   "Qxc7#"
  ],
  "bestMove": "f7a7",
  "bestMoveSan": "Qa7",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2rr3R/5Q2/p1kp2p1/1p1Np3/4P3/P7/1PP2P2/1K6 w - - 1 34",
  "sourceMoveNumber": 34,
  "adaptationNote": null,
  "pv": [
   "f7a7",
   "b5b4",
   "a3a4",
   "c8c7",
   "a7c7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1793993748150
 },
 {
  "id": "hgr_6k14qppp83R4r2pP37P5PP12R3K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/4qppp/8/3R4/r2pP3/7P/5PP1/2R3K1 w - - 0 34",
  "sideToMove": "w",
  "line": [
   "c1c8",
   "e7f8",
   "d5d8",
   "g7g6",
   "d8f8"
  ],
  "sanLine": [
   "Rc8+",
   "Qf8",
   "Rdd8",
   "g6",
   "Rxf8+"
  ],
  "finalType": "pin",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c1c8",
  "bestMoveSan": "Rc8+",
  "solutionMoves": [
   "c1c8",
   "d5d8",
   "d8f8"
  ],
  "replyMoves": [
   "e7f8",
   "g7g6"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/4qppp/8/3R4/r2pP3/7P/5PP1/2R3K1 w - - 0 34",
   "line": [
    "c1c8",
    "e7f8",
    "d5d8",
    "g7g6",
    "d8f8"
   ],
   "finalFen": "2R2Rk1/5p1p/6p1/8/r2pP3/7P/5PP1/6K1 b - - 0 36",
   "kind": "material",
   "finalSan": "Rxf8+",
   "gain": 9,
   "checkedReplies": 1,
   "checkedAlternatives": 23,
   "explanation": "Rxf8+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 9 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "f3",
   "alternativeLine": [
    "f3",
    "Qxd8",
    "Rxd8+",
    "Kg7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 15
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 2,
     "offered": "r",
     "offerUci": "d5d8",
     "replyUci": "g7g6",
     "captureUci": "f8d8",
     "acceptedFen": "2Rq2k1/5ppp/8/8/r2pP3/7P/5PP1/6K1 w - - 0 36",
     "square": "d8",
     "loss": 5,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "mate",
     "captureEval": 1
    }
   ]
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "Segona jugada (Rdd8): La torre a d8 clava la dama contra el rei. La jugada final (Rxf8+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/4qppp/8/3R4/r2pP3/7P/5PP1/2R3K1 w - - 0 34",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "c1c8",
   "e7f8",
   "d5d8",
   "g7g6",
   "d8f8"
  ],
  "evalBefore": 502,
  "publishedAt": 1793975227023
 },
 {
  "id": "hgr_6k11p61r2pr2p2p2p13P1N1bP3P3KP3n2R3BR2wg",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/1p6/1r2pr2/p2p2p1/3P1N1b/P3P3/KP3n2/R3BR2 w - g6 0 32",
  "sideToMove": "w",
  "line": [
   "e1f2",
   "h4f2",
   "f4d3",
   "f2e3",
   "f1f6"
  ],
  "sanLine": [
   "Bxf2",
   "Bxf2",
   "Nd3",
   "Bxe3",
   "Rxf6"
  ],
  "finalType": "pin",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e1f2",
  "bestMoveSan": "Bxf2",
  "solutionMoves": [
   "e1f2",
   "f4d3",
   "f1f6"
  ],
  "replyMoves": [
   "h4f2",
   "f2e3"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/1p6/1r2pr2/p2p2p1/3P1N1b/P3P3/KP3n2/R3BR2 w - g6 0 32",
   "line": [
    "e1f2",
    "h4f2",
    "f4d3",
    "f2e3",
    "f1f6"
   ],
   "finalFen": "6k1/1p6/1r2pR2/p2p2p1/3P4/P2Nb3/KP6/R7 b - - 0 34",
   "kind": "material",
   "finalSan": "Rxf6",
   "gain": 3,
   "checkedReplies": 19,
   "checkedAlternatives": 25,
   "explanation": "Rxf6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rg1",
   "alternativeLine": [
    "Rg1",
    "Bxg1",
    "Rxg1",
    "Rf5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -483
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "La torre a f6 clava el peó contra la torre.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/1p6/1r2pr2/p2p2p1/3P1N1b/P3P3/KP3n2/R3BR2 w - g6 0 32",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "e1f2",
   "h4f2",
   "f4d3",
   "f2e3",
   "f1f6"
  ],
  "evalBefore": 470,
  "publishedAt": 1793975090533
 },
 {
  "id": "hgr_3r3k3q2pp2rb4p3Bp22QP41P4P1P4P1P2R3K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3r3k/3q2pp/2rb4/p3Bp2/2QP4/1P4P1/P4P1P/2R3K1 w - - 0 23",
  "sideToMove": "w",
  "line": [
   "c4c6",
   "d7c6",
   "c1c6",
   "d6e5",
   "d4e5"
  ],
  "sanLine": [
   "Qxc6",
   "Qxc6",
   "Rxc6",
   "Bxe5",
   "dxe5"
  ],
  "finalType": "major_win",
  "difficulty": 56,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c4c6",
  "bestMoveSan": "Qxc6",
  "solutionMoves": [
   "c4c6",
   "c1c6",
   "d4e5"
  ],
  "replyMoves": [
   "d7c6",
   "d6e5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3r3k/3q2pp/2rb4/p3Bp2/2QP4/1P4P1/P4P1P/2R3K1 w - - 0 23",
   "line": [
    "c4c6",
    "d7c6",
    "c1c6",
    "d6e5",
    "d4e5"
   ],
   "finalFen": "3r3k/6pp/2R5/p3Pp2/8/1P4P1/P4P1P/6K1 b - - 0 25",
   "kind": "material",
   "finalSan": "dxe5",
   "gain": 5,
   "checkedReplies": 20,
   "checkedAlternatives": 26,
   "explanation": "dxe5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rc5",
   "alternativeLine": [
    "Rc5",
    "Bxd4",
    "Rxa5",
    "g6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -218
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "q",
     "offerUci": "c4c6",
     "replyUci": "d7c6",
     "square": "c6",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 526
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3r3k/3q2pp/2rb4/p3Bp2/2QP4/1P4P1/P4P1P/2R3K1 w - - 0 23",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 56,
  "ratingEstimate": null,
  "pv": [
   "c4c6",
   "d7c6",
   "c1c6",
   "d6e5",
   "d4e5"
  ],
  "evalBefore": 492,
  "publishedAt": 1793975049522
 },
 {
  "id": "hgr_r75r2pq3nk13p1N1p1P1P1PpPP5P12Q54R1K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r7/5r2/pq3nk1/3p1N1p/1P1P1PpP/P5P1/2Q5/4R1K1 w - - 1 43",
  "sideToMove": "w",
  "line": [
   "f5e7",
   "g6g7",
   "c2g6",
   "g7h8",
   "g6f7"
  ],
  "sanLine": [
   "Ne7+",
   "Kg7",
   "Qg6+",
   "Kh8",
   "Qxf7"
  ],
  "finalType": "fork",
  "difficulty": 38,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f5e7",
  "bestMoveSan": "Ne7+",
  "solutionMoves": [
   "f5e7",
   "c2g6",
   "g6f7"
  ],
  "replyMoves": [
   "g6g7",
   "g7h8"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r7/5r2/pq3nk1/3p1N1p/1P1P1PpP/P5P1/2Q5/4R1K1 w - - 1 43",
   "line": [
    "f5e7",
    "g6g7",
    "c2g6",
    "g7h8",
    "g6f7"
   ],
   "finalFen": "r6k/4NQ2/pq3n2/3p3p/1P1P1PpP/P5P1/8/4R1K1 b - - 0 45",
   "kind": "material",
   "finalSan": "Qxf7",
   "gain": 4,
   "checkedReplies": 26,
   "checkedAlternatives": 36,
   "explanation": "Qxf7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kg2",
   "alternativeLine": [
    "Kg2",
    "Rh7",
    "Qg5",
    "Qd6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -48
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qg6+): La dama a g6 ataca alhora la torre i el cavall i el rei. La jugada final (Qxf7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r7/5r2/pq3nk1/3p1N1p/1P1P1PpP/P5P1/2Q5/4R1K1 w - - 1 43",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 38,
  "ratingEstimate": null,
  "pv": [
   "f5e7",
   "g6g7",
   "c2g6",
   "g7h8",
   "g6f7"
  ],
  "evalBefore": 539,
  "publishedAt": 1793922666025
 },
 {
  "id": "hgr_1brr2k11bqn1pp11p2p2pp6n2PPB3P1N2N1P1B2Q",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1brr2k1/1bqn1pp1/1p2p2p/p6n/2PPB3/P1N2N1P/1B2QPP1/3RR1K1 w - - 5 23",
  "sideToMove": "w",
  "line": [
   "c3b5",
   "h5f4",
   "e2f1",
   "b7e4",
   "b5c7"
  ],
  "sanLine": [
   "Nb5",
   "Nf4",
   "Qf1",
   "Bxe4",
   "Nxc7"
  ],
  "finalType": "major_win",
  "difficulty": 38,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c3b5",
  "bestMoveSan": "Nb5",
  "solutionMoves": [
   "c3b5",
   "e2f1",
   "b5c7"
  ],
  "replyMoves": [
   "h5f4",
   "b7e4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1brr2k1/1bqn1pp1/1p2p2p/p6n/2PPB3/P1N2N1P/1B2QPP1/3RR1K1 w - - 5 23",
   "line": [
    "c3b5",
    "h5f4",
    "e2f1",
    "b7e4",
    "b5c7"
   ],
   "finalFen": "1brr2k1/2Nn1pp1/1p2p2p/p7/2PPbn2/P4N1P/1B3PP1/3RRQK1 b - - 0 25",
   "kind": "material",
   "finalSan": "Nxc7",
   "gain": 3,
   "checkedReplies": 38,
   "checkedAlternatives": 29,
   "explanation": "Nxc7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rxe4",
   "alternativeLine": [
    "Rxe4",
    "Qxc4",
    "Ree1",
    "Nf6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -324
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 6 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1brr2k1/1bqn1pp1/1p2p2p/p6n/2PPB3/P1N2N1P/1B2QPP1/3RR1K1 w - - 5 23",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 38,
  "ratingEstimate": null,
  "pv": [
   "c3b5",
   "h5f4",
   "e2f1",
   "b7e4",
   "b5c7"
  ],
  "evalBefore": 362,
  "publishedAt": 1793922408364
 },
 {
  "id": "hgr_8pp2bqk14R32r1p1p14P31P4PQP4P1P6K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/pp2bqk1/4R3/2r1p1p1/4P3/1P4PQ/P4P1P/6K1 w - - 3 31",
  "sideToMove": "w",
  "line": [
   "h3h6",
   "g7g8",
   "e6g6",
   "f7g6",
   "h6g6"
  ],
  "sanLine": [
   "Qh6+",
   "Kg8",
   "Rg6+",
   "Qxg6",
   "Qxg6+"
  ],
  "finalType": "major_win",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h3h6",
  "bestMoveSan": "Qh6+",
  "solutionMoves": [
   "h3h6",
   "e6g6",
   "h6g6"
  ],
  "replyMoves": [
   "g7g8",
   "f7g6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/pp2bqk1/4R3/2r1p1p1/4P3/1P4PQ/P4P1P/6K1 w - - 3 31",
   "line": [
    "h3h6",
    "g7g8",
    "e6g6",
    "f7g6",
    "h6g6"
   ],
   "finalFen": "6k1/pp2b3/6Q1/2r1p1p1/4P3/1P4P1/P4P1P/6K1 b - - 0 33",
   "kind": "material",
   "finalSan": "Qxg6+",
   "gain": 4,
   "checkedReplies": 2,
   "checkedAlternatives": 19,
   "explanation": "Qxg6+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qh3",
   "alternativeLine": [
    "Qh3",
    "Rc1+",
    "Qf1",
    "Rxf1+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1290
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "e6g6",
     "replyUci": "f7g6",
     "square": "g6",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 612
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/pp2bqk1/4R3/2r1p1p1/4P3/1P4PQ/P4P1P/6K1 w - - 3 31",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "h3h6",
   "g7g8",
   "e6g6",
   "f7g6",
   "h6g6"
  ],
  "evalBefore": 608,
  "publishedAt": 1793922226361
 },
 {
  "fen": "6k1/1p3rq1/4Q1R1/6p1/5p2/P3p3/1PP2PP1/2K4R w - - 0 40",
  "solutionMoves": [
   "g6g7",
   "e6h6",
   "h6h8"
  ],
  "replyMoves": [
   "g8g7",
   "g7g8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6k1/1p3rq1/4Q1R1/6p1/5p2/P3p3/1PP2PP1/2K4R w - - 0 40",
   "line": [
    "g6g7",
    "g8g7",
    "e6h6",
    "g7g8",
    "h6h8"
   ],
   "finalFen": "6kQ/1p3r2/8/6p1/5p2/P3p3/1PP2PP1/2K4R b - - 3 42",
   "kind": "mate",
   "finalSan": "Qh8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 45,
   "explanation": "Qh8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 28373
  },
  "id": "hgr_6k11p3rq14Q1R16p15p2P3p31PP2PP12K4Rw",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g6g7",
   "g8g7",
   "e6h6",
   "g7g8",
   "h6h8"
  ],
  "sanLine": [
   "Rxg7+",
   "Kxg7",
   "Qh6+",
   "Kg8",
   "Qh8#"
  ],
  "bestMove": "g6g7",
  "bestMoveSan": "Rxg7+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6k1/1p3rq1/4Q1R1/6p1/5p2/P3p3/1PP2PP1/2K4R w - - 0 40",
  "sourceMoveNumber": 40,
  "adaptationNote": null,
  "pv": [
   "g6g7",
   "g8g7",
   "e6h6",
   "g7g8",
   "h6h8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1793909402967
 },
 {
  "fen": "5k2/1R4p1/3rBp2/B4P2/P2p4/6Pp/3K3P/8 w - - 1 35",
  "solutionMoves": [
   "a5b4",
   "b4d6",
   "b7b8"
  ],
  "replyMoves": [
   "f8e8",
   "e8d8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "5k2/1R4p1/3rBp2/B4P2/P2p4/6Pp/3K3P/8 w - - 1 35",
   "line": [
    "a5b4",
    "f8e8",
    "b4d6",
    "e8d8",
    "b7b8"
   ],
   "finalFen": "1R1k4/6p1/3BBp2/5P2/P2p4/6Pp/3K3P/8 b - - 2 37",
   "kind": "mate",
   "finalSan": "Rb8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 32,
   "explanation": "Rb8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 11586
  },
  "id": "hgr_5k21R4p13rBp2B4P2P2p46Pp3K3P8w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "a5b4",
   "f8e8",
   "b4d6",
   "e8d8",
   "b7b8"
  ],
  "sanLine": [
   "Bb4",
   "Ke8",
   "Bxd6",
   "Kd8",
   "Rb8#"
  ],
  "bestMove": "a5b4",
  "bestMoveSan": "Bb4",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "5k2/1R4p1/3rBp2/B4P2/P2p4/6Pp/3K3P/8 w - - 1 35",
  "sourceMoveNumber": 35,
  "adaptationNote": null,
  "pv": [
   "a5b4",
   "f8e8",
   "b4d6",
   "e8d8",
   "b7b8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1793909295734
 },
 {
  "fen": "5k2/1R3B2/3r1p2/5Pp1/PB1p4/6Pp/3K3P/8 w - g6 0 37",
  "solutionMoves": [
   "f7e6",
   "b4d6",
   "b7b8"
  ],
  "replyMoves": [
   "f8e8",
   "e8d8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "5k2/1R3B2/3r1p2/5Pp1/PB1p4/6Pp/3K3P/8 w - g6 0 37",
   "line": [
    "f7e6",
    "f8e8",
    "b4d6",
    "e8d8",
    "b7b8"
   ],
   "finalFen": "1R1k4/8/3BBp2/5Pp1/P2p4/6Pp/3K3P/8 b - - 2 39",
   "kind": "mate",
   "finalSan": "Rb8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 29,
   "explanation": "Rb8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 17999
  },
  "id": "hgr_5k21R3B23r1p25Pp1PB1p46Pp3K3P8wg6",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "f7e6",
   "f8e8",
   "b4d6",
   "e8d8",
   "b7b8"
  ],
  "sanLine": [
   "Be6",
   "Ke8",
   "Bxd6",
   "Kd8",
   "Rb8#"
  ],
  "bestMove": "f7e6",
  "bestMoveSan": "Be6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "5k2/1R3B2/3r1p2/5Pp1/PB1p4/6Pp/3K3P/8 w - g6 0 37",
  "sourceMoveNumber": 37,
  "adaptationNote": null,
  "pv": [
   "f7e6",
   "f8e8",
   "b4d6",
   "e8d8",
   "b7b8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1793909189354
 },
 {
  "id": "hgr_r1q55k24p1pp2Np1p21brP1P21R2P36PPRQ4K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1q5/5k2/4p1pp/2Np1p2/1brP1P2/1R2P3/6PP/RQ4K1 w - - 6 30",
  "sideToMove": "w",
  "line": [
   "a1a8",
   "c8a8",
   "b3b4",
   "c4b4",
   "b1b4"
  ],
  "sanLine": [
   "Rxa8",
   "Qxa8",
   "Rxb4",
   "Rxb4",
   "Qxb4"
  ],
  "finalType": "major_win",
  "difficulty": 57,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a1a8",
  "bestMoveSan": "Rxa8",
  "solutionMoves": [
   "a1a8",
   "b3b4",
   "b1b4"
  ],
  "replyMoves": [
   "c8a8",
   "c4b4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1q5/5k2/4p1pp/2Np1p2/1brP1P2/1R2P3/6PP/RQ4K1 w - - 6 30",
   "line": [
    "a1a8",
    "c8a8",
    "b3b4",
    "c4b4",
    "b1b4"
   ],
   "finalFen": "q7/5k2/4p1pp/2Np1p2/1Q1P1P2/4P3/6PP/6K1 b - - 0 32",
   "kind": "material",
   "finalSan": "Qxb4",
   "gain": 3,
   "checkedReplies": 25,
   "checkedAlternatives": 28,
   "explanation": "Qxb4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qe1",
   "alternativeLine": [
    "Qe1",
    "Qb8",
    "Kf2",
    "Rb2+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -262
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "b3b4",
     "replyUci": "c4b4",
     "square": "b4",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 588
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1q5/5k2/4p1pp/2Np1p2/1brP1P2/1R2P3/6PP/RQ4K1 w - - 6 30",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 57,
  "ratingEstimate": null,
  "pv": [
   "a1a8",
   "c8a8",
   "b3b4",
   "c4b4",
   "b1b4"
  ],
  "evalBefore": 589,
  "publishedAt": 1793890616637
 },
 {
  "id": "hgr_81p4k12bp1Np12p1bPKp2P1P31P1B1QP17r5R2b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/1p4k1/2bp1Np1/2p1bPKp/2P1P3/1P1B1QP1/7r/5R2 b - - 0 46",
  "sideToMove": "b",
  "line": [
   "e5f6",
   "g5f4",
   "g6g5",
   "f4e3",
   "f6d4"
  ],
  "sanLine": [
   "Bxf6+",
   "Kf4",
   "g5+",
   "Ke3",
   "Bd4#"
  ],
  "finalType": "mate",
  "difficulty": 53,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e5f6",
  "bestMoveSan": "Bxf6+",
  "solutionMoves": [
   "e5f6",
   "g6g5",
   "f6d4"
  ],
  "replyMoves": [
   "g5f4",
   "f4e3"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/1p4k1/2bp1Np1/2p1bPKp/2P1P3/1P1B1QP1/7r/5R2 b - - 0 46",
   "line": [
    "e5f6",
    "g5f4",
    "g6g5",
    "f4e3",
    "f6d4"
   ],
   "finalFen": "8/1p4k1/2bp4/2p2Ppp/2PbP3/1P1BKQP1/7r/5R2 w - - 2 49",
   "kind": "mate",
   "finalSan": "Bd4#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 33,
   "explanation": "Bd4# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 33 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "g4",
   "alternativeLine": [
    "g4",
    "Qd1",
    "Bd4+",
    "Kf4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/1p4k1/2bp1Np1/2p1bPKp/2P1P3/1P1B1QP1/7r/5R2 b - - 0 46",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 53,
  "ratingEstimate": null,
  "pv": [
   "e5f6",
   "g5f4",
   "g6g5",
   "f4e3",
   "f6d4"
  ],
  "evalBefore": 9970,
  "publishedAt": 1793890279326
 },
 {
  "id": "hgr_2r5P3k1p181N4p1P782P4P2K5w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2r5/P3k1p1/8/1N4p1/P7/8/2P4P/2K5 w - - 1 44",
  "sideToMove": "w",
  "line": [
   "b5c7",
   "e7d6",
   "a7a8q",
   "c8a8",
   "c7a8"
  ],
  "sanLine": [
   "Nc7",
   "Kd6",
   "a8=Q",
   "Rxa8",
   "Nxa8"
  ],
  "finalType": "major_win",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b5c7",
  "bestMoveSan": "Nc7",
  "solutionMoves": [
   "b5c7",
   "a7a8q",
   "c7a8"
  ],
  "replyMoves": [
   "e7d6",
   "c8a8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2r5/P3k1p1/8/1N4p1/P7/8/2P4P/2K5 w - - 1 44",
   "line": [
    "b5c7",
    "e7d6",
    "a7a8q",
    "c8a8",
    "c7a8"
   ],
   "finalFen": "N7/6p1/3k4/6p1/P7/8/2P4P/2K5 b - - 0 46",
   "kind": "material",
   "finalSan": "Nxa8",
   "gain": 4,
   "checkedReplies": 9,
   "checkedAlternatives": 14,
   "explanation": "Nxa8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nb5+",
   "alternativeLine": [
    "Nb5+",
    "Ke5",
    "Nc3",
    "Rh8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -478
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 1,
     "offered": "n",
     "offerUci": "b5c7",
     "replyUci": "e7d6",
     "captureUci": "c8c7",
     "acceptedFen": "8/P1r1k1p1/8/6p1/P7/8/2P4P/2K5 w - - 0 45",
     "square": "c7",
     "loss": 3,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 830
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2r5/P3k1p1/8/1N4p1/P7/8/2P4P/2K5 w - - 1 44",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "b5c7",
   "e7d6",
   "a7a8q",
   "c8a8",
   "c7a8"
  ],
  "evalBefore": 716,
  "publishedAt": 1793890234751
 },
 {
  "id": "hgr_3q1rk16Bp4p1p12r2p21PB4P85PP14Q1K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3q1rk1/6Bp/4p1p1/2r2p2/1PB4P/8/5PP1/4Q1K1 w - - 0 40",
  "sideToMove": "w",
  "line": [
   "g7f8",
   "c5c4",
   "e1e6",
   "g8f8",
   "e6c4"
  ],
  "sanLine": [
   "Bxf8",
   "Rxc4",
   "Qxe6+",
   "Kxf8",
   "Qxc4"
  ],
  "finalType": "fork",
  "difficulty": 37,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g7f8",
  "bestMoveSan": "Bxf8",
  "solutionMoves": [
   "g7f8",
   "e1e6",
   "e6c4"
  ],
  "replyMoves": [
   "c5c4",
   "g8f8"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3q1rk1/6Bp/4p1p1/2r2p2/1PB4P/8/5PP1/4Q1K1 w - - 0 40",
   "line": [
    "g7f8",
    "c5c4",
    "e1e6",
    "g8f8",
    "e6c4"
   ],
   "finalFen": "3q1k2/7p/6p1/5p2/1PQ4P/8/5PP1/6K1 b - - 0 42",
   "kind": "material",
   "finalSan": "Qxc4",
   "gain": 4,
   "checkedReplies": 25,
   "checkedAlternatives": 28,
   "explanation": "Qxc4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "g3",
   "alternativeLine": [
    "g3",
    "Qd4",
    "b5",
    "Rc2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -628
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qxe6+): La dama a e6 ataca alhora el rei i la torre. La jugada final (Qxc4) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3q1rk1/6Bp/4p1p1/2r2p2/1PB4P/8/5PP1/4Q1K1 w - - 0 40",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 37,
  "ratingEstimate": null,
  "pv": [
   "g7f8",
   "c5c4",
   "e1e6",
   "g8f8",
   "e6c4"
  ],
  "evalBefore": 398,
  "publishedAt": 1793836011395
 },
 {
  "id": "hgr_k4q27pPpNr2p184Q2P6p15P1K8w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "k4q2/7p/PpNr2p1/8/4Q2P/6p1/5P1K/8 w - - 0 49",
  "sideToMove": "w",
  "line": [
   "h2g3",
   "d6d7",
   "c6e5",
   "a8a7",
   "e5d7"
  ],
  "sanLine": [
   "Kxg3",
   "Rd7",
   "Ne5+",
   "Ka7",
   "Nxd7"
  ],
  "finalType": "discovery",
  "difficulty": 45,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h2g3",
  "bestMoveSan": "Kxg3",
  "solutionMoves": [
   "h2g3",
   "c6e5",
   "e5d7"
  ],
  "replyMoves": [
   "d6d7",
   "a8a7"
  ],
  "theme": "discovery",
  "tacticKind": "descoberta",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "k4q2/7p/PpNr2p1/8/4Q2P/6p1/5P1K/8 w - - 0 49",
   "line": [
    "h2g3",
    "d6d7",
    "c6e5",
    "a8a7",
    "e5d7"
   ],
   "finalFen": "5q2/k2N3p/Pp4p1/8/4Q2P/6K1/5P2/8 b - - 0 51",
   "kind": "material",
   "finalSan": "Nxd7",
   "gain": 5,
   "checkedReplies": 25,
   "checkedAlternatives": 35,
   "explanation": "Nxd7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nc6+",
   "alternativeLine": [
    "Nc6+",
    "Kxa6",
    "Qa4+",
    "Kb7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "discovery",
  "finalMotifs": [
   "discovery",
   "major_win"
  ],
  "finalMotifLabel": "descoberta",
  "finalMotifReason": "Segona jugada (Ne5+): En moure a e5 es destapa un escac descobert de la dama. La jugada final (Nxd7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "k4q2/7p/PpNr2p1/8/4Q2P/6p1/5P1K/8 w - - 0 49",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 45,
  "ratingEstimate": null,
  "pv": [
   "h2g3",
   "d6d7",
   "c6e5",
   "a8a7",
   "e5d7"
  ],
  "evalBefore": 477,
  "publishedAt": 1793836007288
 },
 {
  "id": "hgr_5rk12R2p1p5rp13pQ3p3P1PqP3P31P2B33R2K1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5rk1/2R2p1p/5rp1/3pQ3/p3P1Pq/P3P3/1P2B3/3R2K1 b - - 2 39",
  "sideToMove": "b",
  "line": [
   "h4f2",
   "g1h1",
   "f2e2",
   "e5f6",
   "e2d1"
  ],
  "sanLine": [
   "Qf2+",
   "Kh1",
   "Qxe2",
   "Qxf6",
   "Qxd1+"
  ],
  "finalType": "major_win",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h4f2",
  "bestMoveSan": "Qf2+",
  "solutionMoves": [
   "h4f2",
   "f2e2",
   "e2d1"
  ],
  "replyMoves": [
   "g1h1",
   "e5f6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5rk1/2R2p1p/5rp1/3pQ3/p3P1Pq/P3P3/1P2B3/3R2K1 b - - 2 39",
   "line": [
    "h4f2",
    "g1h1",
    "f2e2",
    "e5f6",
    "e2d1"
   ],
   "finalFen": "5rk1/2R2p1p/5Qp1/3p4/p3P1P1/P3P3/1P6/3q3K w - - 0 42",
   "kind": "material",
   "finalSan": "Qxd1+",
   "gain": 3,
   "checkedReplies": 3,
   "checkedAlternatives": 25,
   "explanation": "Qxd1+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qxg4",
   "alternativeLine": [
    "Qxg4",
    "Rd2",
    "Qg3",
    "Rc1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -382
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5rk1/2R2p1p/5rp1/3pQ3/p3P1Pq/P3P3/1P2B3/3R2K1 b - - 2 39",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "h4f2",
   "g1h1",
   "f2e2",
   "e5f6",
   "e2d1"
  ],
  "evalBefore": 445,
  "publishedAt": 1793835785067
 },
 {
  "fen": "6k1/2p2p2/8/p2r3p/Pp6/3bbPBp/1P5P/R2B3K b - - 4 37",
  "solutionMoves": [
   "d3f1",
   "e3f2",
   "f1g2"
  ],
  "replyMoves": [
   "g3f2",
   "f3f4"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "6k1/2p2p2/8/p2r3p/Pp6/3bbPBp/1P5P/R2B3K b - - 4 37",
   "line": [
    "d3f1",
    "g3f2",
    "e3f2",
    "f3f4",
    "f1g2"
   ],
   "finalFen": "6k1/2p2p2/8/p2r3p/Pp3P2/7p/1P3bbP/R2B3K w - - 1 40",
   "kind": "mate",
   "finalSan": "Bg2#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 40,
   "explanation": "Bg2# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 45509
  },
  "id": "hgr_6k12p2p28p2r3pPp63bbPBp1P5PR2B3Kb",
  "source": "reserve",
  "sideToMove": "b",
  "line": [
   "d3f1",
   "g3f2",
   "e3f2",
   "f3f4",
   "f1g2"
  ],
  "sanLine": [
   "Bf1",
   "Bf2",
   "Bxf2",
   "f4",
   "Bg2#"
  ],
  "bestMove": "d3f1",
  "bestMoveSan": "Bf1",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "6k1/2p2p2/8/p2r3p/Pp6/3bbPBp/1P5P/R2B3K b - - 4 37",
  "sourceMoveNumber": 37,
  "adaptationNote": null,
  "pv": [
   "d3f1",
   "g3f2",
   "e3f2",
   "f3f4",
   "f1g2"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1793822129545
 },
 {
  "id": "hgr_r1kb3r1p3pppp3pn2Q1p1q34NB23P2P1PPP4PR3K",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1kb3r/1p3ppp/p3pn2/Q1p1q3/4NB2/3P2P1/PPP4P/R3K2R w KQ - 2 16",
  "sideToMove": "w",
  "line": [
   "a5d8",
   "h8d8",
   "f4e5",
   "f6e4",
   "d3e4"
  ],
  "sanLine": [
   "Qxd8+",
   "Rxd8",
   "Bxe5",
   "Nxe4",
   "dxe4"
  ],
  "finalType": "major_win",
  "difficulty": 56,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a5d8",
  "bestMoveSan": "Qxd8+",
  "solutionMoves": [
   "a5d8",
   "f4e5",
   "d3e4"
  ],
  "replyMoves": [
   "h8d8",
   "f6e4"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1kb3r/1p3ppp/p3pn2/Q1p1q3/4NB2/3P2P1/PPP4P/R3K2R w KQ - 2 16",
   "line": [
    "a5d8",
    "h8d8",
    "f4e5",
    "f6e4",
    "d3e4"
   ],
   "finalFen": "r1kr4/1p3ppp/p3p3/2p1B3/4P3/6P1/PPP4P/R3K2R b KQ - 0 18",
   "kind": "material",
   "finalSan": "dxe4",
   "gain": 3,
   "checkedReplies": 24,
   "checkedAlternatives": 28,
   "explanation": "dxe4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "O-O",
   "alternativeLine": [
    "O-O",
    "f6",
    "dxe4",
    "fxe5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 56
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "q",
     "offerUci": "a5d8",
     "replyUci": "h8d8",
     "square": "d8",
     "loss": 6,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 462
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1kb3r/1p3ppp/p3pn2/Q1p1q3/4NB2/3P2P1/PPP4P/R3K2R w KQ - 2 16",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 56,
  "ratingEstimate": null,
  "pv": [
   "a5d8",
   "h8d8",
   "f4e5",
   "f6e4",
   "d3e4"
  ],
  "evalBefore": 478,
  "publishedAt": 1793803824056
 },
 {
  "id": "hgr_84Rp1p5rpkP1q583r2P1PQ3P24R1K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/4Rp1p/5rpk/P1q5/8/3r2P1/PQ3P2/4R1K1 w - - 0 33",
  "sideToMove": "w",
  "line": [
   "b2f6",
   "d3g3",
   "g1h2",
   "c5g5",
   "f6g5"
  ],
  "sanLine": [
   "Qxf6",
   "Rxg3+",
   "Kh2",
   "Qg5",
   "Qxg5+"
  ],
  "finalType": "fork",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b2f6",
  "bestMoveSan": "Qxf6",
  "solutionMoves": [
   "b2f6",
   "g1h2",
   "f6g5"
  ],
  "replyMoves": [
   "d3g3",
   "c5g5"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/4Rp1p/5rpk/P1q5/8/3r2P1/PQ3P2/4R1K1 w - - 0 33",
   "line": [
    "b2f6",
    "d3g3",
    "g1h2",
    "c5g5",
    "f6g5"
   ],
   "finalFen": "8/4Rp1p/6pk/P5Q1/8/6r1/P4P1K/4R3 b - - 0 35",
   "kind": "material",
   "finalSan": "Qxg5+",
   "gain": 4,
   "checkedReplies": 3,
   "checkedAlternatives": 47,
   "explanation": "Qxg5+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "R7e6",
   "alternativeLine": [
    "R7e6",
    "Rg2+",
    "Kh1",
    "fxe6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 12
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "La dama a g5 ataca alhora el rei i la torre.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/4Rp1p/5rpk/P1q5/8/3r2P1/PQ3P2/4R1K1 w - - 0 33",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "b2f6",
   "d3g3",
   "g1h2",
   "c5g5",
   "f6g5"
  ],
  "evalBefore": 691,
  "publishedAt": 1793803170756
 },
 {
  "id": "hgr_1r3k2R4p27p1P685R1Pp4PPK1r6b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1r3k2/R4p2/7p/1P6/8/5R1P/p4PPK/1r6 b - - 3 38",
  "sideToMove": "b",
  "line": [
   "a2a1q",
   "f3f7",
   "f8g8",
   "a7a1",
   "b1a1"
  ],
  "sanLine": [
   "a1=Q",
   "Rfxf7+",
   "Kg8",
   "Rxa1",
   "Rxa1"
  ],
  "finalType": "major_win",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a2a1q",
  "bestMoveSan": "a1=Q",
  "solutionMoves": [
   "a2a1q",
   "f8g8",
   "b1a1"
  ],
  "replyMoves": [
   "f3f7",
   "a7a1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1r3k2/R4p2/7p/1P6/8/5R1P/p4PPK/1r6 b - - 3 38",
   "line": [
    "a2a1q",
    "f3f7",
    "f8g8",
    "a7a1",
    "b1a1"
   ],
   "finalFen": "1r4k1/5R2/7p/1P6/8/7P/5PPK/r7 w - - 0 41",
   "kind": "material",
   "finalSan": "Rxa1",
   "gain": 3,
   "checkedReplies": 19,
   "checkedAlternatives": 21,
   "explanation": "Rxa1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "R1xb5",
   "alternativeLine": [
    "R1xb5",
    "Raa7",
    "R5b6",
    "Rg7+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -484
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1r3k2/R4p2/7p/1P6/8/5R1P/p4PPK/1r6 b - - 3 38",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "a2a1q",
   "f3f7",
   "f8g8",
   "a7a1",
   "b1a1"
  ],
  "evalBefore": 480,
  "publishedAt": 1793803105963
 },
 {
  "id": "hgr_r3k3pp2b2p83pn2n3p46P1PqbN2PPR3QRK1wq",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r3k3/pp2b2p/8/3pn2n/3p4/6P1/PqbN2PP/R3QRK1 w q - 0 19",
  "sideToMove": "w",
  "line": [
   "e1e5",
   "h5f6",
   "a1e1",
   "e8c8",
   "e5e7"
  ],
  "sanLine": [
   "Qxe5",
   "Nf6",
   "Rae1",
   "O-O-O",
   "Qxe7"
  ],
  "finalType": "fork",
  "difficulty": 39,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e1e5",
  "bestMoveSan": "Qxe5",
  "solutionMoves": [
   "e1e5",
   "a1e1",
   "e5e7"
  ],
  "replyMoves": [
   "h5f6",
   "e8c8"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r3k3/pp2b2p/8/3pn2n/3p4/6P1/PqbN2PP/R3QRK1 w q - 0 19",
   "line": [
    "e1e5",
    "h5f6",
    "a1e1",
    "e8c8",
    "e5e7"
   ],
   "finalFen": "2kr4/pp2Q2p/5n2/3p4/3p4/6P1/PqbN2PP/4RRK1 b - - 0 21",
   "kind": "material",
   "finalSan": "Qxe7",
   "gain": 5,
   "checkedReplies": 38,
   "checkedAlternatives": 38,
   "explanation": "Qxe7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nb3",
   "alternativeLine": [
    "Nb3",
    "Bb4",
    "Qxf6",
    "Bxe1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "La dama a e7 ataca alhora la torre i el cavall.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r3k3/pp2b2p/8/3pn2n/3p4/6P1/PqbN2PP/R3QRK1 w q - 0 19",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 39,
  "ratingEstimate": null,
  "pv": [
   "e1e5",
   "h5f6",
   "a1e1",
   "e8c8",
   "e5e7"
  ],
  "evalBefore": 340,
  "publishedAt": 1793748528125
 },
 {
  "id": "hgr_1k1r4pp3R1p4Q1n13p3B3p46P1Pqbb2PP4R1K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1k1r4/pp3R1p/4Q1n1/3p3B/3p4/6P1/Pqbb2PP/4R1K1 w - - 0 23",
  "sideToMove": "w",
  "line": [
   "e6d6",
   "d8d6",
   "e1e8",
   "d6d8",
   "e8d8"
  ],
  "sanLine": [
   "Qd6+",
   "Rxd6",
   "Re8+",
   "Rd8",
   "Rxd8#"
  ],
  "finalType": "mate",
  "difficulty": 66,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e6d6",
  "bestMoveSan": "Qd6+",
  "solutionMoves": [
   "e6d6",
   "e1e8",
   "e8d8"
  ],
  "replyMoves": [
   "d8d6",
   "d6d8"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1k1r4/pp3R1p/4Q1n1/3p3B/3p4/6P1/Pqbb2PP/4R1K1 w - - 0 23",
   "line": [
    "e6d6",
    "d8d6",
    "e1e8",
    "d6d8",
    "e8d8"
   ],
   "finalFen": "1k1R4/pp3R1p/6n1/3p3B/3p4/6P1/Pqbb2PP/6K1 b - - 0 25",
   "kind": "mate",
   "finalSan": "Rxd8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 36,
   "explanation": "Rxd8# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 36 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Rfe7",
   "alternativeLine": [
    "Rfe7",
    "Qc1+",
    "Kf2",
    "Be3+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1986
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "q",
     "offerUci": "e6d6",
     "replyUci": "d8d6",
     "square": "d6",
     "loss": 9,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "mate",
     "continuationType": "mate",
     "continuationEval": 2
    }
   ]
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "fork",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1k1r4/pp3R1p/4Q1n1/3p3B/3p4/6P1/Pqbb2PP/4R1K1 w - - 0 23",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 66,
  "ratingEstimate": null,
  "pv": [
   "e6d6",
   "d8d6",
   "e1e8",
   "d6d8",
   "e8d8"
  ],
  "evalBefore": 9970,
  "publishedAt": 1793748522201
 },
 {
  "id": "hgr_5k21P3pp17pp3q2P83p2P15P22R3K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5k2/1P3pp1/7p/p3q2P/8/3p2P1/5P2/2R3K1 w - - 0 61",
  "sideToMove": "w",
  "line": [
   "c1c8",
   "f8e7",
   "b7b8q",
   "e5b8",
   "c8b8"
  ],
  "sanLine": [
   "Rc8+",
   "Ke7",
   "b8=Q",
   "Qxb8",
   "Rxb8"
  ],
  "finalType": "major_win",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c1c8",
  "bestMoveSan": "Rc8+",
  "solutionMoves": [
   "c1c8",
   "b7b8q",
   "c8b8"
  ],
  "replyMoves": [
   "f8e7",
   "e5b8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5k2/1P3pp1/7p/p3q2P/8/3p2P1/5P2/2R3K1 w - - 0 61",
   "line": [
    "c1c8",
    "f8e7",
    "b7b8q",
    "e5b8",
    "c8b8"
   ],
   "finalFen": "1R6/4kpp1/7p/p6P/8/3p2P1/5P2/6K1 b - - 0 63",
   "kind": "material",
   "finalSan": "Rxb8",
   "gain": 8,
   "checkedReplies": 10,
   "checkedAlternatives": 19,
   "explanation": "Rxb8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 8 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rc1",
   "alternativeLine": [
    "Rc1",
    "d2",
    "Rd1",
    "Qe5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1006
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 8 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5k2/1P3pp1/7p/p3q2P/8/3p2P1/5P2/2R3K1 w - - 0 61",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "c1c8",
   "f8e7",
   "b7b8q",
   "e5b8",
   "c8b8"
  ],
  "evalBefore": 556,
  "publishedAt": 1793748521934
 },
 {
  "fen": "2r2b1k/5q2/p2p3P/1p1Np1Q1/2r1p3/8/PPPR1P2/1K4R1 w - - 3 31",
  "solutionMoves": [
   "d5f6",
   "g5g8",
   "g1g8"
  ],
  "replyMoves": [
   "c8d8",
   "f7g8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2r2b1k/5q2/p2p3P/1p1Np1Q1/2r1p3/8/PPPR1P2/1K4R1 w - - 3 31",
   "line": [
    "d5f6",
    "c8d8",
    "g5g8",
    "f7g8",
    "g1g8"
   ],
   "finalFen": "3r1bRk/8/p2p1N1P/1p2p3/2r1p3/8/PPPR1P2/1K6 b - - 0 33",
   "kind": "mate",
   "finalSan": "Rxg8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 44,
   "explanation": "Rxg8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 43660
  },
  "id": "hgr_2r2b1k5q2p2p3P1p1Np1Q12r1p38PPPR1P21K4R1",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "d5f6",
   "c8d8",
   "g5g8",
   "f7g8",
   "g1g8"
  ],
  "sanLine": [
   "Nf6",
   "Rd8",
   "Qg8+",
   "Qxg8",
   "Rxg8#"
  ],
  "bestMove": "d5f6",
  "bestMoveSan": "Nf6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2r2b1k/5q2/p2p3P/1p1Np1Q1/2r1p3/8/PPPR1P2/1K4R1 w - - 3 31",
  "sourceMoveNumber": 31,
  "adaptationNote": null,
  "pv": [
   "d5f6",
   "c8d8",
   "g5g8",
   "f7g8",
   "g1g8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1793734823313
 },
 {
  "fen": "k5r1/2B3R1/1p5P/pBp5/P7/6P1/1P4K1/8 w - - 1 45",
  "solutionMoves": [
   "b5c6",
   "g7g8",
   "g8a8"
  ],
  "replyMoves": [
   "a8a7",
   "a7a6"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "k5r1/2B3R1/1p5P/pBp5/P7/6P1/1P4K1/8 w - - 1 45",
   "line": [
    "b5c6",
    "a8a7",
    "g7g8",
    "a7a6",
    "g8a8"
   ],
   "finalFen": "R7/2B5/kpB4P/p1p5/P7/6P1/1P4K1/8 b - - 2 47",
   "kind": "mate",
   "finalSan": "Ra8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 32,
   "explanation": "Ra8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 9350
  },
  "id": "hgr_k5r12B3R11p5PpBp5P76P11P4K18w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "b5c6",
   "a8a7",
   "g7g8",
   "a7a6",
   "g8a8"
  ],
  "sanLine": [
   "Bc6+",
   "Ka7",
   "Rxg8",
   "Ka6",
   "Ra8#"
  ],
  "bestMove": "b5c6",
  "bestMoveSan": "Bc6+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "k5r1/2B3R1/1p5P/pBp5/P7/6P1/1P4K1/8 w - - 1 45",
  "sourceMoveNumber": 45,
  "adaptationNote": null,
  "pv": [
   "b5c6",
   "a8a7",
   "g7g8",
   "a7a6",
   "g8a8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1793734740491
 },
 {
  "fen": "8/k1r3RP/1p6/pBp5/P7/6P1/1P4K1/8 w - - 0 46",
  "solutionMoves": [
   "g7c7",
   "c7d7",
   "h7h8q"
  ],
  "replyMoves": [
   "a7b8",
   "b8c8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "8/k1r3RP/1p6/pBp5/P7/6P1/1P4K1/8 w - - 0 46",
   "line": [
    "g7c7",
    "a7b8",
    "c7d7",
    "b8c8",
    "h7h8q"
   ],
   "finalFen": "2k4Q/3R4/1p6/pBp5/P7/6P1/1P4K1/8 b - - 0 48",
   "kind": "mate",
   "finalSan": "h8=Q#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 29,
   "explanation": "h8=Q# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 4798
  },
  "id": "hgr_8k1r3RP1p6pBp5P76P11P4K18w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "g7c7",
   "a7b8",
   "c7d7",
   "b8c8",
   "h7h8q"
  ],
  "sanLine": [
   "Rxc7+",
   "Kb8",
   "Rd7",
   "Kc8",
   "h8=Q#"
  ],
  "bestMove": "g7c7",
  "bestMoveSan": "Rxc7+",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "8/k1r3RP/1p6/pBp5/P7/6P1/1P4K1/8 w - - 0 46",
  "sourceMoveNumber": 46,
  "adaptationNote": null,
  "pv": [
   "g7c7",
   "a7b8",
   "c7d7",
   "b8c8",
   "h7h8q"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1793734629839
 },
 {
  "id": "hgr_5k23Rb34P3p6QP4r281q3BK18w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5k2/3Rb3/4P3/p6Q/P4r2/8/1q3BK1/8 w - - 0 58",
  "sideToMove": "w",
  "line": [
   "h5h6",
   "b2g7",
   "h6g7",
   "f8g7",
   "d7e7"
  ],
  "sanLine": [
   "Qh6+",
   "Qg7+",
   "Qxg7+",
   "Kxg7",
   "Rxe7+"
  ],
  "finalType": "fork",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h5h6",
  "bestMoveSan": "Qh6+",
  "solutionMoves": [
   "h5h6",
   "h6g7",
   "d7e7"
  ],
  "replyMoves": [
   "b2g7",
   "f8g7"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5k2/3Rb3/4P3/p6Q/P4r2/8/1q3BK1/8 w - - 0 58",
   "line": [
    "h5h6",
    "b2g7",
    "h6g7",
    "f8g7",
    "d7e7"
   ],
   "finalFen": "8/4R1k1/4P3/p7/P4r2/8/5BK1/8 b - - 0 60",
   "kind": "material",
   "finalSan": "Rxe7+",
   "gain": 3,
   "checkedReplies": 7,
   "checkedAlternatives": 25,
   "explanation": "Rxe7+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rd4",
   "alternativeLine": [
    "Rd4",
    "Rf6",
    "Re4",
    "Rf5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 4
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qxg7+): La dama a g7 ataca alhora el rei i l'alfil. La jugada final (Rxe7+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5k2/3Rb3/4P3/p6Q/P4r2/8/1q3BK1/8 w - - 0 58",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "h5h6",
   "b2g7",
   "h6g7",
   "f8g7",
   "d7e7"
  ],
  "evalBefore": 531,
  "publishedAt": 1793715851487
 },
 {
  "id": "hgr_7R1p2rk22p1p1p1p5r1P71P1P42PK47Rw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7R/1p2rk2/2p1p1p1/p5r1/P7/1P1P4/2PK4/7R w - - 0 33",
  "sideToMove": "w",
  "line": [
   "h1h7",
   "f7f6",
   "h8f8",
   "f6e5",
   "h7e7"
  ],
  "sanLine": [
   "R1h7+",
   "Kf6",
   "Rf8+",
   "Ke5",
   "Rxe7"
  ],
  "finalType": "pin",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h1h7",
  "bestMoveSan": "R1h7+",
  "solutionMoves": [
   "h1h7",
   "h8f8",
   "h7e7"
  ],
  "replyMoves": [
   "f7f6",
   "f6e5"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7R/1p2rk2/2p1p1p1/p5r1/P7/1P1P4/2PK4/7R w - - 0 33",
   "line": [
    "h1h7",
    "f7f6",
    "h8f8",
    "f6e5",
    "h7e7"
   ],
   "finalFen": "5R2/1p2R3/2p1p1p1/p3k1r1/P7/1P1P4/2PK4/8 b - - 0 35",
   "kind": "material",
   "finalSan": "Rxe7",
   "gain": 5,
   "checkedReplies": 12,
   "checkedAlternatives": 33,
   "explanation": "Rxe7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "d4+",
   "alternativeLine": [
    "d4+",
    "Kd6",
    "Rd8+",
    "Kc7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 18
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "La torre a e7 clava el peó contra el rei.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7R/1p2rk2/2p1p1p1/p5r1/P7/1P1P4/2PK4/7R w - - 0 33",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "h1h7",
   "f7f6",
   "h8f8",
   "f6e5",
   "h7e7"
  ],
  "evalBefore": 532,
  "publishedAt": 1793715708145
 },
 {
  "id": "hgr_6k11Q2q36pp6n17K6P13r3P5R2w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/1Q2q3/6pp/6n1/7K/6P1/3r3P/5R2 w - - 0 48",
  "sideToMove": "w",
  "line": [
   "b7e7",
   "d2d4",
   "g3g4",
   "g5f3",
   "f1f3"
  ],
  "sanLine": [
   "Qxe7",
   "Rd4+",
   "g4",
   "Nf3+",
   "Rxf3"
  ],
  "finalType": "major_win",
  "difficulty": 31,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b7e7",
  "bestMoveSan": "Qxe7",
  "solutionMoves": [
   "b7e7",
   "g3g4",
   "f1f3"
  ],
  "replyMoves": [
   "d2d4",
   "g5f3"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/1Q2q3/6pp/6n1/7K/6P1/3r3P/5R2 w - - 0 48",
   "line": [
    "b7e7",
    "d2d4",
    "g3g4",
    "g5f3",
    "f1f3"
   ],
   "finalFen": "6k1/4Q3/6pp/8/3r2PK/5R2/7P/8 b - - 0 50",
   "kind": "material",
   "finalSan": "Rxf3",
   "gain": 11,
   "checkedReplies": 16,
   "checkedAlternatives": 2,
   "explanation": "Rxf3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 11 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kg3",
   "alternativeLine": [
    "Kg3",
    "Rxg4+",
    "Kxf3",
    "Rg5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 1120
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 12 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/1Q2q3/6pp/6n1/7K/6P1/3r3P/5R2 w - - 0 48",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 31,
  "ratingEstimate": null,
  "pv": [
   "b7e7",
   "d2d4",
   "g3g4",
   "g5f3",
   "f1f3"
  ],
  "evalBefore": 9930,
  "publishedAt": 1793715704961
 },
 {
  "id": "hgr_2q1Rbk15p1pp2n2p11p1N45B2P4P1P1PP3K18w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2q1Rbk1/5p1p/p2n2p1/1p1N4/5B2/P4P1P/1PP3K1/8 w - - 0 30",
  "sideToMove": "w",
  "line": [
   "d5e7",
   "g8g7",
   "e8c8",
   "d6c8",
   "e7c8"
  ],
  "sanLine": [
   "Ne7+",
   "Kg7",
   "Rxc8",
   "Nxc8",
   "Nxc8"
  ],
  "finalType": "fork",
  "difficulty": 35,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d5e7",
  "bestMoveSan": "Ne7+",
  "solutionMoves": [
   "d5e7",
   "e8c8",
   "e7c8"
  ],
  "replyMoves": [
   "g8g7",
   "d6c8"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2q1Rbk1/5p1p/p2n2p1/1p1N4/5B2/P4P1P/1PP3K1/8 w - - 0 30",
   "line": [
    "d5e7",
    "g8g7",
    "e8c8",
    "d6c8",
    "e7c8"
   ],
   "finalFen": "2N2b2/5pkp/p5p1/1p6/5B2/P4P1P/1PP3K1/8 b - - 0 32",
   "kind": "material",
   "finalSan": "Nxc8",
   "gain": 6,
   "checkedReplies": 15,
   "checkedAlternatives": 28,
   "explanation": "Nxc8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nd5",
   "alternativeLine": [
    "Nd5",
    "Bd6",
    "Bxd6",
    "Nxd6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 9
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Primera jugada (Ne7+): El cavall a e7 ataca alhora el rei i la dama. La jugada final (Nxc8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2q1Rbk1/5p1p/p2n2p1/1p1N4/5B2/P4P1P/1PP3K1/8 w - - 0 30",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 35,
  "ratingEstimate": null,
  "pv": [
   "d5e7",
   "g8g7",
   "e8c8",
   "d6c8",
   "e7c8"
  ],
  "evalBefore": 374,
  "publishedAt": 1793667881607
 },
 {
  "id": "hgr_2k1rr21bpp2pp1p61P6P74P1PN3K1nBPR4R2b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2k1rr2/1bpp2pp/1p6/1P6/P7/4P1PN/3K1nBP/R4R2 b - - 2 26",
  "sideToMove": "b",
  "line": [
   "b7g2",
   "f1f2",
   "g2h3",
   "f2f8",
   "e8f8"
  ],
  "sanLine": [
   "Bxg2",
   "Rxf2",
   "Bxh3",
   "Rxf8",
   "Rxf8"
  ],
  "finalType": "major_win",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b7g2",
  "bestMoveSan": "Bxg2",
  "solutionMoves": [
   "b7g2",
   "g2h3",
   "e8f8"
  ],
  "replyMoves": [
   "f1f2",
   "f2f8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2k1rr2/1bpp2pp/1p6/1P6/P7/4P1PN/3K1nBP/R4R2 b - - 2 26",
   "line": [
    "b7g2",
    "f1f2",
    "g2h3",
    "f2f8",
    "e8f8"
   ],
   "finalFen": "2k2r2/2pp2pp/1p6/1P6/P7/4P1Pb/3K3P/R7 w - - 0 29",
   "kind": "material",
   "finalSan": "Rxf8",
   "gain": 3,
   "checkedReplies": 19,
   "checkedAlternatives": 17,
   "explanation": "Rxf8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rd8",
   "alternativeLine": [
    "Rd8",
    "Rxd8+",
    "Kxd8",
    "Kc3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -433
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2k1rr2/1bpp2pp/1p6/1P6/P7/4P1PN/3K1nBP/R4R2 b - - 2 26",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "b7g2",
   "f1f2",
   "g2h3",
   "f2f8",
   "e8f8"
  ],
  "evalBefore": 516,
  "publishedAt": 1793667750289
 },
 {
  "id": "hgr_5rk13Q4p1pPn2q2N54P1pP6b1P3NpK15R2b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5rk1/3Q4/p1pPn2q/2N5/4P1pP/6b1/P3NpK1/5R2 b - - 1 29",
  "sideToMove": "b",
  "line": [
   "h6h4",
   "d7e6",
   "g8h8",
   "e6e5",
   "g3e5"
  ],
  "sanLine": [
   "Qxh4",
   "Qxe6+",
   "Kh8",
   "Qe5+",
   "Bxe5"
  ],
  "finalType": "major_win",
  "difficulty": 33,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h6h4",
  "bestMoveSan": "Qxh4",
  "solutionMoves": [
   "h6h4",
   "g8h8",
   "g3e5"
  ],
  "replyMoves": [
   "d7e6",
   "e6e5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5rk1/3Q4/p1pPn2q/2N5/4P1pP/6b1/P3NpK1/5R2 b - - 1 29",
   "line": [
    "h6h4",
    "d7e6",
    "g8h8",
    "e6e5",
    "g3e5"
   ],
   "finalFen": "5r1k/8/p1pP4/2N1b3/4P1pq/8/P3NpK1/5R2 w - - 0 32",
   "kind": "material",
   "finalSan": "Bxe5",
   "gain": 6,
   "checkedReplies": 24,
   "checkedAlternatives": 4,
   "explanation": "Bxe5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rf6",
   "alternativeLine": [
    "Rf6",
    "Qxg3",
    "Qh3+",
    "Qxh3+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -736
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 7 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5rk1/3Q4/p1pPn2q/2N5/4P1pP/6b1/P3NpK1/5R2 b - - 1 29",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 33,
  "ratingEstimate": null,
  "pv": [
   "h6h4",
   "d7e6",
   "g8h8",
   "e6e5",
   "g3e5"
  ],
  "evalBefore": 1348,
  "publishedAt": 1793667657134
 },
 {
  "id": "hgr_6Q18p5pk4q2p7PP5r1KP65R2w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6Q1/8/p5pk/4q2p/7P/P5r1/KP6/5R2 w - - 2 43",
  "sideToMove": "w",
  "line": [
   "g8f8",
   "e5g7",
   "f8f4",
   "h6h7",
   "f4g3"
  ],
  "sanLine": [
   "Qf8+",
   "Qg7",
   "Qf4+",
   "Kh7",
   "Qxg3"
  ],
  "finalType": "fork",
  "difficulty": 37,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g8f8",
  "bestMoveSan": "Qf8+",
  "solutionMoves": [
   "g8f8",
   "f8f4",
   "f4g3"
  ],
  "replyMoves": [
   "e5g7",
   "h6h7"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6Q1/8/p5pk/4q2p/7P/P5r1/KP6/5R2 w - - 2 43",
   "line": [
    "g8f8",
    "e5g7",
    "f8f4",
    "h6h7",
    "f4g3"
   ],
   "finalFen": "8/6qk/p5p1/7p/7P/P5Q1/KP6/5R2 b - - 0 45",
   "kind": "material",
   "finalSan": "Qxg3",
   "gain": 4,
   "checkedReplies": 20,
   "checkedAlternatives": 35,
   "explanation": "Qxg3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qe4",
   "alternativeLine": [
    "Qe4",
    "Qd7",
    "Rf8",
    "Rg4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 14
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qf4+): La dama a f4 ataca alhora el rei i la torre. La jugada final (Qxg3) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6Q1/8/p5pk/4q2p/7P/P5r1/KP6/5R2 w - - 2 43",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 37,
  "ratingEstimate": null,
  "pv": [
   "g8f8",
   "e5g7",
   "f8f4",
   "h6h7",
   "f4g3"
  ],
  "evalBefore": 716,
  "publishedAt": 1793635335248
 },
 {
  "id": "hgr_85ppk7p3p4n74PP2r3BKPP1R6b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/5ppk/7p/3p4/n7/4PP2/r3BKPP/1R6 b - - 7 34",
  "sideToMove": "b",
  "line": [
   "a2e2",
   "f2e2",
   "a4c3",
   "e2d3",
   "c3b1"
  ],
  "sanLine": [
   "Rxe2+",
   "Kxe2",
   "Nc3+",
   "Kd3",
   "Nxb1"
  ],
  "finalType": "fork",
  "difficulty": 52,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a2e2",
  "bestMoveSan": "Rxe2+",
  "solutionMoves": [
   "a2e2",
   "a4c3",
   "c3b1"
  ],
  "replyMoves": [
   "f2e2",
   "e2d3"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/5ppk/7p/3p4/n7/4PP2/r3BKPP/1R6 b - - 7 34",
   "line": [
    "a2e2",
    "f2e2",
    "a4c3",
    "e2d3",
    "c3b1"
   ],
   "finalFen": "8/5ppk/7p/3p4/8/3KPP2/6PP/1n6 w - - 0 37",
   "kind": "material",
   "finalSan": "Nxb1",
   "gain": 3,
   "checkedReplies": 9,
   "checkedAlternatives": 15,
   "explanation": "Nxb1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "d4",
   "alternativeLine": [
    "d4",
    "Rb4",
    "Nd5",
    "Rxd4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -524
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "r",
     "offerUci": "a2e2",
     "replyUci": "f2e2",
     "square": "e2",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 514
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nc3+): El cavall a c3 ataca alhora el rei i la torre. La jugada final (Nxb1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/5ppk/7p/3p4/n7/4PP2/r3BKPP/1R6 b - - 7 34",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 52,
  "ratingEstimate": null,
  "pv": [
   "a2e2",
   "f2e2",
   "a4c3",
   "e2d3",
   "c3b1"
  ],
  "evalBefore": 331,
  "publishedAt": 1793635310342
 },
 {
  "id": "hgr_2q2rk1p2nbppp1p2p3881PB1Pb2P2NBPPPR2Q2K1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2q2rk1/p2nbppp/1p2p3/8/8/1PB1Pb2/P2NBPPP/R2Q2K1 w - - 0 17",
  "sideToMove": "w",
  "line": [
   "d2f3",
   "c8c3",
   "a1c1",
   "c3c1",
   "d1c1"
  ],
  "sanLine": [
   "Nxf3",
   "Qxc3",
   "Rc1",
   "Qxc1",
   "Qxc1"
  ],
  "finalType": "major_win",
  "difficulty": 36,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d2f3",
  "bestMoveSan": "Nxf3",
  "solutionMoves": [
   "d2f3",
   "a1c1",
   "d1c1"
  ],
  "replyMoves": [
   "c8c3",
   "c3c1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2q2rk1/p2nbppp/1p2p3/8/8/1PB1Pb2/P2NBPPP/R2Q2K1 w - - 0 17",
   "line": [
    "d2f3",
    "c8c3",
    "a1c1",
    "c3c1",
    "d1c1"
   ],
   "finalFen": "5rk1/p2nbppp/1p2p3/8/8/1P2PN2/P3BPPP/2Q3K1 b - - 0 19",
   "kind": "material",
   "finalSan": "Qxc1",
   "gain": 4,
   "checkedReplies": 28,
   "checkedAlternatives": 23,
   "explanation": "Qxc1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qf1",
   "alternativeLine": [
    "Qf1",
    "Qxf1+",
    "Kxf1",
    "Rc8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -644
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2q2rk1/p2nbppp/1p2p3/8/8/1PB1Pb2/P2NBPPP/R2Q2K1 w - - 0 17",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 36,
  "ratingEstimate": null,
  "pv": [
   "d2f3",
   "c8c3",
   "a1c1",
   "c3c1",
   "d1c1"
  ],
  "evalBefore": 503,
  "publishedAt": 1793635234391
 },
 {
  "fen": "2rr2k1/pp3p2/3p1qpQ/3np3/4P3/P1N2R2/1PP2PP1/1K5R w - - 2 25",
  "solutionMoves": [
   "f3f6",
   "b2c3",
   "h6h8"
  ],
  "replyMoves": [
   "d5c3",
   "c8c7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2rr2k1/pp3p2/3p1qpQ/3np3/4P3/P1N2R2/1PP2PP1/1K5R w - - 2 25",
   "line": [
    "f3f6",
    "d5c3",
    "b2c3",
    "c8c7",
    "h6h8"
   ],
   "finalFen": "3r2kQ/ppr2p2/3p1Rp1/4p3/4P3/P1P5/2P2PP1/1K5R b - - 2 27",
   "kind": "mate",
   "finalSan": "Qh8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 44,
   "explanation": "Qh8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 14892
  },
  "id": "hgr_2rr2k1pp3p23p1qpQ3np34P3P1N2R21PP2PP11K5",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "f3f6",
   "d5c3",
   "b2c3",
   "c8c7",
   "h6h8"
  ],
  "sanLine": [
   "Rxf6",
   "Nxc3+",
   "bxc3",
   "Rc7",
   "Qh8#"
  ],
  "bestMove": "f3f6",
  "bestMoveSan": "Rxf6",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2rr2k1/pp3p2/3p1qpQ/3np3/4P3/P1N2R2/1PP2PP1/1K5R w - - 2 25",
  "sourceMoveNumber": 25,
  "adaptationNote": null,
  "pv": [
   "f3f6",
   "d5c3",
   "b2c3",
   "c8c7",
   "h6h8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1793626503762
 },
 {
  "fen": "2r2k2/pp5r/3p2Q1/3Ppp2/8/P7/1PP2PP1/1K5R w - - 1 35",
  "solutionMoves": [
   "h1h7",
   "h7h8",
   "g6g7"
  ],
  "replyMoves": [
   "c8c7",
   "f8e7"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "2r2k2/pp5r/3p2Q1/3Ppp2/8/P7/1PP2PP1/1K5R w - - 1 35",
   "line": [
    "h1h7",
    "c8c7",
    "h7h8",
    "f8e7",
    "g6g7"
   ],
   "finalFen": "7R/ppr1k1Q1/3p4/3Ppp2/8/P7/1PP2PP1/1K6 b - - 4 37",
   "kind": "mate",
   "finalSan": "Qg7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 36,
   "explanation": "Qg7# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 8806
  },
  "id": "hgr_2r2k2pp5r3p2Q13Ppp28P71PP2PP11K5Rw",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "h1h7",
   "c8c7",
   "h7h8",
   "f8e7",
   "g6g7"
  ],
  "sanLine": [
   "Rxh7",
   "Rc7",
   "Rh8+",
   "Ke7",
   "Qg7#"
  ],
  "bestMove": "h1h7",
  "bestMoveSan": "Rxh7",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "2r2k2/pp5r/3p2Q1/3Ppp2/8/P7/1PP2PP1/1K5R w - - 1 35",
  "sourceMoveNumber": 35,
  "adaptationNote": null,
  "pv": [
   "h1h7",
   "c8c7",
   "h7h8",
   "f8e7",
   "g6g7"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1793626387845
 },
 {
  "fen": "r4k2/8/2B1R1PP/p7/1p4p1/1P4K1/2P5/8 w - - 3 43",
  "solutionMoves": [
   "c6a8",
   "a8c6",
   "e6e8"
  ],
  "replyMoves": [
   "a5a4",
   "f8g8"
  ],
  "stepAlternatives": [],
  "stepEvals": [],
  "stepPvs": [],
  "conclusion": {
   "version": 1,
   "fen": "r4k2/8/2B1R1PP/p7/1p4p1/1P4K1/2P5/8 w - - 3 43",
   "line": [
    "c6a8",
    "a5a4",
    "a8c6",
    "f8g8",
    "e6e8"
   ],
   "finalFen": "4R1k1/8/2B3PP/8/pp4p1/1P4K1/2P5/8 b - - 3 45",
   "kind": "mate",
   "finalSan": "Re8#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 29,
   "explanation": "Re8# culmina un mat forçat en tres jugades, demostrat comprovant totes les defenses legals.",
   "uniqueness": "Una única primera jugada força mat en tres; s’han comprovat exhaustivament les defenses possibles.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 0,
   "requestedDepth": 0,
   "sacrifices": [],
   "proofMethod": "exhaustive_mate_tree",
   "proofNodes": 15833
  },
  "id": "hgr_r4k282B1R1PPp71p4p11P4K12P58w",
  "source": "reserve",
  "sideToMove": "w",
  "line": [
   "c6a8",
   "a5a4",
   "a8c6",
   "f8g8",
   "e6e8"
  ],
  "sanLine": [
   "Bxa8",
   "a4",
   "Bc6",
   "Kg8",
   "Re8#"
  ],
  "bestMove": "c6a8",
  "bestMoveSan": "Bxa8",
  "finalType": "mate",
  "finalMotif": "mate",
  "finalMotifs": [
   "mate"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "difficulty": 75,
  "difficultyPercent": 75,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "playerMove": null,
  "origin": "stockfish19_lozza3_mate3",
  "sourceGameId": null,
  "sourceFen": "r4k2/8/2B1R1PP/p7/1p4p1/1P4K1/2P5/8 w - - 3 43",
  "sourceMoveNumber": 43,
  "adaptationNote": null,
  "pv": [
   "c6a8",
   "a5a4",
   "a8c6",
   "f8g8",
   "e6e8"
  ],
  "evalBefore": null,
  "ratingEstimate": null,
  "createdAt": 0,
  "updatedAt": 0,
  "publishedAt": 1793626199858
 },
 {
  "id": "hgr_6k14r2R3p2K181p3b2888w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/4r2R/3p2K1/8/1p3b2/8/8/8 w - - 0 57",
  "sideToMove": "w",
  "line": [
   "h7e7",
   "g8f8",
   "e7f7",
   "f8e8",
   "f7f4"
  ],
  "sanLine": [
   "Rxe7",
   "Kf8",
   "Rf7+",
   "Ke8",
   "Rxf4"
  ],
  "finalType": "fork",
  "difficulty": 32,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h7e7",
  "bestMoveSan": "Rxe7",
  "solutionMoves": [
   "h7e7",
   "e7f7",
   "f7f4"
  ],
  "replyMoves": [
   "g8f8",
   "f8e8"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/4r2R/3p2K1/8/1p3b2/8/8/8 w - - 0 57",
   "line": [
    "h7e7",
    "g8f8",
    "e7f7",
    "f8e8",
    "f7f4"
   ],
   "finalFen": "4k3/8/3p2K1/8/1p3R2/8/8/8 b - - 0 59",
   "kind": "material",
   "finalSan": "Rxf4",
   "gain": 8,
   "checkedReplies": 5,
   "checkedAlternatives": 15,
   "explanation": "Rxf4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 8 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kf6",
   "alternativeLine": [
    "Kf6",
    "Be5+",
    "Ke6",
    "b3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 6
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Rf7+): La torre a f7 ataca alhora el rei i l'alfil. La jugada final (Rxf4) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/4r2R/3p2K1/8/1p3b2/8/8/8 w - - 0 57",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 32,
  "ratingEstimate": null,
  "pv": [
   "h7e7",
   "g8f8",
   "e7f7",
   "f8e8",
   "f7f4"
  ],
  "evalBefore": 511,
  "publishedAt": 1793571038563
 },
 {
  "id": "hgr_1rb2q21pb2pk1p3p2p1B3p28P3Q31PP2PPP3R2K1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1rb2q2/1pb2pk1/p3p2p/1B3p2/8/P3Q3/1PP2PPP/3R2K1 w - - 0 28",
  "sideToMove": "w",
  "line": [
   "e3c3",
   "e6e5",
   "c3c7",
   "c8e6",
   "c7e5"
  ],
  "sanLine": [
   "Qc3+",
   "e5",
   "Qxc7",
   "Be6",
   "Qxe5+"
  ],
  "finalType": "fork",
  "difficulty": 37,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e3c3",
  "bestMoveSan": "Qc3+",
  "solutionMoves": [
   "e3c3",
   "c3c7",
   "c7e5"
  ],
  "replyMoves": [
   "e6e5",
   "c8e6"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1rb2q2/1pb2pk1/p3p2p/1B3p2/8/P3Q3/1PP2PPP/3R2K1 w - - 0 28",
   "line": [
    "e3c3",
    "e6e5",
    "c3c7",
    "c8e6",
    "c7e5"
   ],
   "finalFen": "1r3q2/1p3pk1/p3b2p/1B2Qp2/8/P7/1PP2PPP/3R2K1 b - - 0 30",
   "kind": "material",
   "finalSan": "Qxe5+",
   "gain": 4,
   "checkedReplies": 4,
   "checkedAlternatives": 48,
   "explanation": "Qxe5+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ba4",
   "alternativeLine": [
    "Ba4",
    "e4",
    "Bb3",
    "Bxb3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 90
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "La dama a e5 ataca alhora el rei i la torre i l'alfil.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1rb2q2/1pb2pk1/p3p2p/1B3p2/8/P3Q3/1PP2PPP/3R2K1 w - - 0 28",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 37,
  "ratingEstimate": null,
  "pv": [
   "e3c3",
   "e6e5",
   "c3c7",
   "c8e6",
   "c7e5"
  ],
  "evalBefore": 342,
  "publishedAt": 1793570753122
 },
 {
  "id": "hgr_r1b5p4kp13Rp1Np3nPp1P3P481P3PP16K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1b5/p4kp1/3Rp1Np/3nPp1P/3P4/8/1P3PP1/6K1 w - - 0 28",
  "sideToMove": "w",
  "line": [
   "d6d8",
   "c8b7",
   "d8d7",
   "f7g8",
   "d7b7"
  ],
  "sanLine": [
   "Rd8",
   "Bb7",
   "Rd7+",
   "Kg8",
   "Rxb7"
  ],
  "finalType": "fork",
  "difficulty": 34,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d6d8",
  "bestMoveSan": "Rd8",
  "solutionMoves": [
   "d6d8",
   "d8d7",
   "d7b7"
  ],
  "replyMoves": [
   "c8b7",
   "f7g8"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1b5/p4kp1/3Rp1Np/3nPp1P/3P4/8/1P3PP1/6K1 w - - 0 28",
   "line": [
    "d6d8",
    "c8b7",
    "d8d7",
    "f7g8",
    "d7b7"
   ],
   "finalFen": "r5k1/pR4p1/4p1Np/3nPp1P/3P4/8/1P3PP1/6K1 b - - 0 30",
   "kind": "material",
   "finalSan": "Rxb7",
   "gain": 3,
   "checkedReplies": 17,
   "checkedAlternatives": 21,
   "explanation": "Rxb7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "g4",
   "alternativeLine": [
    "g4",
    "Rb8",
    "gxf5",
    "exf5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -147
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Rd7+): La torre a d7 ataca alhora el rei i l'alfil i el cavall. La jugada final (Rxb7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1b5/p4kp1/3Rp1Np/3nPp1P/3P4/8/1P3PP1/6K1 w - - 0 28",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": 34,
  "ratingEstimate": null,
  "pv": [
   "d6d8",
   "c8b7",
   "d8d7",
   "f7g8",
   "d7b7"
  ],
  "evalBefore": 338,
  "publishedAt": 1793570710347
 },
 {
  "id": "hgr_81p3p1p2p2Ppk6r17P1P2P36RK3q1B2w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/1p3p1p/2p2Ppk/6r1/7P/1P2P3/6RK/3q1B2 w - - 0 46",
  "sideToMove": "w",
  "line": [
   "h4g5",
   "h6h5",
   "f1e2",
   "d1e2",
   "g2e2"
  ],
  "sanLine": [
   "hxg5+",
   "Kh5",
   "Be2+",
   "Qxe2",
   "Rxe2"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h4g5",
  "bestMoveSan": "hxg5+",
  "solutionMoves": [
   "h4g5",
   "f1e2",
   "g2e2"
  ],
  "replyMoves": [
   "h6h5",
   "d1e2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/1p3p1p/2p2Ppk/6r1/7P/1P2P3/6RK/3q1B2 w - - 0 46",
   "line": [
    "h4g5",
    "h6h5",
    "f1e2",
    "d1e2",
    "g2e2"
   ],
   "finalFen": "8/1p3p1p/2p2Pp1/6Pk/8/1P2P3/4R2K/8 b - - 0 48",
   "kind": "material",
   "finalSan": "Rxe2",
   "gain": 10,
   "checkedReplies": 7,
   "checkedAlternatives": 7,
   "explanation": "Rxe2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 10 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "e4",
   "alternativeLine": [
    "e4",
    "Qxe4",
    "Rf2",
    "Kxg5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -801
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 11 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/1p3p1p/2p2Ppk/6r1/7P/1P2P3/6RK/3q1B2 w - - 0 46",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "h4g5",
   "h6h5",
   "f1e2",
   "d1e2",
   "g2e2"
  ],
  "evalBefore": 470,
  "publishedAt": 1793539993986
 },
 {
  "id": "hgr_rr4k1pRpb1p1pB1pp1p2882P1P3P1P2PPP4K2RbK",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "rr4k1/pRpb1p1p/B1pp1p2/8/8/2P1P3/P1P2PPP/4K2R b K - 3 15",
  "sideToMove": "b",
  "line": [
   "b8b7",
   "a6b7",
   "a8b8",
   "e1d2",
   "b8b7"
  ],
  "sanLine": [
   "Rxb7",
   "Bxb7",
   "Rb8",
   "Kd2",
   "Rxb7"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b8b7",
  "bestMoveSan": "Rxb7",
  "solutionMoves": [
   "b8b7",
   "a8b8",
   "b8b7"
  ],
  "replyMoves": [
   "a6b7",
   "e1d2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "rr4k1/pRpb1p1p/B1pp1p2/8/8/2P1P3/P1P2PPP/4K2R b K - 3 15",
   "line": [
    "b8b7",
    "a6b7",
    "a8b8",
    "e1d2",
    "b8b7"
   ],
   "finalFen": "6k1/prpb1p1p/2pp1p2/8/8/2P1P3/P1PK1PPP/7R w - - 0 18",
   "kind": "material",
   "finalSan": "Rxb7",
   "gain": 3,
   "checkedReplies": 22,
   "checkedAlternatives": 21,
   "explanation": "Rxb7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kg7",
   "alternativeLine": [
    "Kg7",
    "Ba6",
    "f5",
    "a3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "rr4k1/pRpb1p1p/B1pp1p2/8/8/2P1P3/P1P2PPP/4K2R b K - 3 15",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "b8b7",
   "a6b7",
   "a8b8",
   "e1d2",
   "b8b7"
  ],
  "evalBefore": 478,
  "publishedAt": 1793539954808
 },
 {
  "id": "hgr_4k35p26pB1P1R3pn7P2b2rP6P16K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4k3/5p2/6pB/1P1R3p/n7/P2b2rP/6P1/6K1 w - - 4 35",
  "sideToMove": "w",
  "line": [
   "d5e5",
   "e8d7",
   "h6f4",
   "g3g2",
   "g1g2"
  ],
  "sanLine": [
   "Re5+",
   "Kd7",
   "Bf4",
   "Rxg2+",
   "Kxg2"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d5e5",
  "bestMoveSan": "Re5+",
  "solutionMoves": [
   "d5e5",
   "h6f4",
   "g1g2"
  ],
  "replyMoves": [
   "e8d7",
   "g3g2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4k3/5p2/6pB/1P1R3p/n7/P2b2rP/6P1/6K1 w - - 4 35",
   "line": [
    "d5e5",
    "e8d7",
    "h6f4",
    "g3g2",
    "g1g2"
   ],
   "finalFen": "8/3k1p2/6p1/1P2R2p/n4B2/P2b3P/6K1/8 b - - 0 37",
   "kind": "material",
   "finalSan": "Kxg2",
   "gain": 3,
   "checkedReplies": 20,
   "checkedAlternatives": 1,
   "explanation": "Kxg2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kh1",
   "alternativeLine": [
    "Kh1",
    "Rf2",
    "Rd5+",
    "Kc8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -486
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4k3/5p2/6pB/1P1R3p/n7/P2b2rP/6P1/6K1 w - - 4 35",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "d5e5",
   "e8d7",
   "h6f4",
   "g3g2",
   "g1g2"
  ],
  "evalBefore": 403,
  "publishedAt": 1793539942913
 },
 {
  "id": "hgr_r1b1kbn1q3ppp1pQp585Bp18PP2NP2R3K2BwQq",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1b1kbn1/q3ppp1/pQp5/8/5Bp1/8/PP2NP2/R3K2B w Qq - 2 19",
  "sideToMove": "w",
  "line": [
   "b6c6",
   "c8d7",
   "c6a8",
   "a7a8",
   "h1a8"
  ],
  "sanLine": [
   "Qxc6+",
   "Bd7",
   "Qxa8+",
   "Qxa8",
   "Bxa8"
  ],
  "finalType": "fork",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b6c6",
  "bestMoveSan": "Qxc6+",
  "solutionMoves": [
   "b6c6",
   "c6a8",
   "h1a8"
  ],
  "replyMoves": [
   "c8d7",
   "a7a8"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1b1kbn1/q3ppp1/pQp5/8/5Bp1/8/PP2NP2/R3K2B w Qq - 2 19",
   "line": [
    "b6c6",
    "c8d7",
    "c6a8",
    "a7a8",
    "h1a8"
   ],
   "finalFen": "B3kbn1/3bppp1/p7/8/5Bp1/8/PP2NP2/R3K3 b Q - 0 21",
   "kind": "material",
   "finalSan": "Bxa8",
   "gain": 6,
   "checkedReplies": 17,
   "checkedAlternatives": 34,
   "explanation": "Bxa8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ng3",
   "alternativeLine": [
    "Ng3",
    "Bc6",
    "Bxc6+",
    "Qxc6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -612
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "c6a8",
     "replyUci": "a7a8",
     "square": "a8",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 545
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Primera jugada (Qxc6+): La dama a c6 ataca alhora el rei i la torre i l'alfil. La jugada final (Bxa8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1b1kbn1/q3ppp1/pQp5/8/5Bp1/8/PP2NP2/R3K2B w Qq - 2 19",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "b6c6",
   "c8d7",
   "c6a8",
   "a7a8",
   "h1a8"
  ],
  "evalBefore": 480,
  "publishedAt": 1793527464646
 },
 {
  "id": "hgr_r1bR1b1kpp5p6pB4p34N31Q3r2PP3Pq14K2RwK",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1bR1b1k/pp5p/6pB/4p3/4N3/1Q3r2/PP3Pq1/4K2R w K - 8 28",
  "sideToMove": "w",
  "line": [
   "b3f3",
   "g2f3",
   "d8f8",
   "f3f8",
   "h6f8"
  ],
  "sanLine": [
   "Qxf3",
   "Qxf3",
   "Rxf8+",
   "Qxf8",
   "Bxf8"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b3f3",
  "bestMoveSan": "Qxf3",
  "solutionMoves": [
   "b3f3",
   "d8f8",
   "h6f8"
  ],
  "replyMoves": [
   "g2f3",
   "f3f8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1bR1b1k/pp5p/6pB/4p3/4N3/1Q3r2/PP3Pq1/4K2R w K - 8 28",
   "line": [
    "b3f3",
    "g2f3",
    "d8f8",
    "f3f8",
    "h6f8"
   ],
   "finalFen": "r1b2B1k/pp5p/6p1/4p3/4N3/8/PP3P2/4K2R b K - 0 30",
   "kind": "material",
   "finalSan": "Bxf8",
   "gain": 3,
   "checkedReplies": 14,
   "checkedAlternatives": 30,
   "explanation": "Bxf8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rh4",
   "alternativeLine": [
    "Rh4",
    "Qb4+",
    "Bd2",
    "Qxb2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -617
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "q",
     "offerUci": "b3f3",
     "replyUci": "g2f3",
     "square": "f3",
     "loss": 4,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 486
    },
    {
     "step": 2,
     "offered": "r",
     "offerUci": "d8f8",
     "replyUci": "f3f8",
     "square": "f8",
     "loss": 6,
     "kingInCheck": false,
     "checkedDefenses": 1,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 502
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1bR1b1k/pp5p/6pB/4p3/4N3/1Q3r2/PP3Pq1/4K2R w K - 8 28",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "b3f3",
   "g2f3",
   "d8f8",
   "f3f8",
   "h6f8"
  ],
  "evalBefore": 320,
  "publishedAt": 1793527463148
 },
 {
  "id": "hgr_r7pp3pk12pn1q1rN2n2pp1Q1P43N3PPP2R1P15RK",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r7/pp3pk1/2pn1q1r/N2n2pp/1Q1P4/3N3P/PP2R1P1/5RK1 w - - 5 26",
  "sideToMove": "w",
  "line": [
   "f1f6",
   "d5b4",
   "f6h6",
   "g7h6",
   "d3b4"
  ],
  "sanLine": [
   "Rxf6",
   "Nxb4",
   "Rxh6",
   "Kxh6",
   "Nxb4"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f1f6",
  "bestMoveSan": "Rxf6",
  "solutionMoves": [
   "f1f6",
   "f6h6",
   "d3b4"
  ],
  "replyMoves": [
   "d5b4",
   "g7h6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r7/pp3pk1/2pn1q1r/N2n2pp/1Q1P4/3N3P/PP2R1P1/5RK1 w - - 5 26",
   "line": [
    "f1f6",
    "d5b4",
    "f6h6",
    "g7h6",
    "d3b4"
   ],
   "finalFen": "r7/pp3p2/2pn3k/N5pp/1N1P4/7P/PP2R1P1/6K1 b - - 0 28",
   "kind": "material",
   "finalSan": "Nxb4",
   "gain": 3,
   "checkedReplies": 24,
   "checkedAlternatives": 31,
   "explanation": "Nxb4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nxb7",
   "alternativeLine": [
    "Nxb7",
    "Nxd3",
    "Nxd6",
    "Kg6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 26
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r7/pp3pk1/2pn1q1r/N2n2pp/1Q1P4/3N3P/PP2R1P1/5RK1 w - - 5 26",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "f1f6",
   "d5b4",
   "f6h6",
   "g7h6",
   "d3b4"
  ],
  "evalBefore": 421,
  "publishedAt": 1793527451159
 },
 {
  "id": "hgr_r1bq1rk11p1nb1pp4pn22P5p72PB1N2PP2QPPPR1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1bq1rk1/1p1nb1pp/4pn2/2P5/p7/2PB1N2/PP2QPPP/R1B1R1K1 w - - 0 15",
  "sideToMove": "w",
  "line": [
   "e2e6",
   "g8h8",
   "e6e7",
   "d8e7",
   "e1e7"
  ],
  "sanLine": [
   "Qxe6+",
   "Kh8",
   "Qxe7",
   "Qxe7",
   "Rxe7"
  ],
  "finalType": "fork",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e2e6",
  "bestMoveSan": "Qxe6+",
  "solutionMoves": [
   "e2e6",
   "e6e7",
   "e1e7"
  ],
  "replyMoves": [
   "g8h8",
   "d8e7"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1bq1rk1/1p1nb1pp/4pn2/2P5/p7/2PB1N2/PP2QPPP/R1B1R1K1 w - - 0 15",
   "line": [
    "e2e6",
    "g8h8",
    "e6e7",
    "d8e7",
    "e1e7"
   ],
   "finalFen": "r1b2r1k/1p1nR1pp/5n2/2P5/p7/2PB1N2/PP3PPP/R1B3K1 b - - 0 17",
   "kind": "material",
   "finalSan": "Rxe7",
   "gain": 3,
   "checkedReplies": 26,
   "checkedAlternatives": 40,
   "explanation": "Rxe7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bf4",
   "alternativeLine": [
    "Bf4",
    "Qxc5",
    "Bf1",
    "Ng8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -521
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "q",
     "offerUci": "e6e7",
     "replyUci": "d8e7",
     "square": "e7",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 487
    }
   ]
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Primera jugada (Qxe6+): La dama a e6 ataca alhora el rei i els dos cavalls i l'alfil. La jugada final (Rxe7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1bq1rk1/1p1nb1pp/4pn2/2P5/p7/2PB1N2/PP2QPPP/R1B1R1K1 w - - 0 15",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "e2e6",
   "g8h8",
   "e6e7",
   "d8e7",
   "e1e7"
  ],
  "evalBefore": 583,
  "publishedAt": 1793522597500
 },
 {
  "id": "hgr_rnbqkbnr1p2p1ppp4p23pN33P48PPP2PPPRNBQKB",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "rnbqkbnr/1p2p1pp/p4p2/3pN3/3P4/8/PPP2PPP/RNBQKB1R w KQkq - 0 6",
  "sideToMove": "w",
  "line": [
   "d1h5",
   "g7g6",
   "e5g6",
   "h7g6",
   "h5h8"
  ],
  "sanLine": [
   "Qh5+",
   "g6",
   "Nxg6",
   "hxg6",
   "Qxh8"
  ],
  "finalType": "pin",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d1h5",
  "bestMoveSan": "Qh5+",
  "solutionMoves": [
   "d1h5",
   "e5g6",
   "h5h8"
  ],
  "replyMoves": [
   "g7g6",
   "h7g6"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "rnbqkbnr/1p2p1pp/p4p2/3pN3/3P4/8/PPP2PPP/RNBQKB1R w KQkq - 0 6",
   "line": [
    "d1h5",
    "g7g6",
    "e5g6",
    "h7g6",
    "h5h8"
   ],
   "finalFen": "rnbqkbnQ/1p2p3/p4pp1/3p4/3P4/8/PPP2PPP/RNB1KB1R b KQq - 0 8",
   "kind": "material",
   "finalSan": "Qxh8",
   "gain": 3,
   "checkedReplies": 25,
   "checkedAlternatives": 42,
   "explanation": "Qxh8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qxg6+",
   "alternativeLine": [
    "Qxg6+",
    "Kd7",
    "c4",
    "Qe8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -97
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "n",
     "offerUci": "e5g6",
     "replyUci": "h7g6",
     "square": "g6",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 466
    }
   ]
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "Primera jugada (Qh5+): La dama a h5 clava el peó contra la torre. La jugada final (Qxh8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "rnbqkbnr/1p2p1pp/p4p2/3pN3/3P4/8/PPP2PPP/RNBQKB1R w KQkq - 0 6",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "d1h5",
   "g7g6",
   "e5g6",
   "h7g6",
   "h5h8"
  ],
  "evalBefore": 370,
  "publishedAt": 1793522513724
 },
 {
  "id": "hgr_81p61B2R36pkP1P4p82q3BK8b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/1p6/1B2R3/6pk/P1P4p/8/2q3BK/8 b - - 6 46",
  "sideToMove": "b",
  "line": [
   "h4h3",
   "h2h3",
   "c2f5",
   "h3h2",
   "f5e6"
  ],
  "sanLine": [
   "h3",
   "Kxh3",
   "Qf5+",
   "Kh2",
   "Qxe6"
  ],
  "finalType": "fork",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h4h3",
  "bestMoveSan": "h3",
  "solutionMoves": [
   "h4h3",
   "c2f5",
   "f5e6"
  ],
  "replyMoves": [
   "h2h3",
   "h3h2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/1p6/1B2R3/6pk/P1P4p/8/2q3BK/8 b - - 6 46",
   "line": [
    "h4h3",
    "h2h3",
    "c2f5",
    "h3h2",
    "f5e6"
   ],
   "finalFen": "8/1p6/1B2q3/6pk/P1P5/8/6BK/8 w - - 0 49",
   "kind": "material",
   "finalSan": "Qxe6",
   "gain": 3,
   "checkedReplies": 22,
   "checkedAlternatives": 23,
   "explanation": "Qxe6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qf4+",
   "alternativeLine": [
    "Qf4+",
    "Kg1",
    "Qxc4",
    "Re4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -28
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Qf5+): La dama a f5 ataca alhora la torre i el rei. La jugada final (Qxe6) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/1p6/1B2R3/6pk/P1P4p/8/2q3BK/8 b - - 6 46",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "h4h3",
   "h2h3",
   "c2f5",
   "h3h2",
   "f5e6"
  ],
  "evalBefore": 342,
  "publishedAt": 1793522493642
 },
 {
  "id": "hgr_3r1k21R2pp1p2Pp2p11p61p2P34B2P1b3PP16K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3r1k2/1R2pp1p/2Pp2p1/1p6/1p2P3/4B2P/1b3PP1/6K1 w - - 2 26",
  "sideToMove": "w",
  "line": [
   "c6c7",
   "d8c8",
   "b7b8",
   "f8e8",
   "b8c8"
  ],
  "sanLine": [
   "c7",
   "Rc8",
   "Rb8",
   "Ke8",
   "Rxc8+"
  ],
  "finalType": "pin",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c6c7",
  "bestMoveSan": "c7",
  "solutionMoves": [
   "c6c7",
   "b7b8",
   "b8c8"
  ],
  "replyMoves": [
   "d8c8",
   "f8e8"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3r1k2/1R2pp1p/2Pp2p1/1p6/1p2P3/4B2P/1b3PP1/6K1 w - - 2 26",
   "line": [
    "c6c7",
    "d8c8",
    "b7b8",
    "f8e8",
    "b8c8"
   ],
   "finalFen": "2R1k3/2P1pp1p/3p2p1/1p6/1p2P3/4B2P/1b3PP1/6K1 b - - 0 28",
   "kind": "material",
   "finalSan": "Rxc8+",
   "gain": 5,
   "checkedReplies": 1,
   "checkedAlternatives": 22,
   "explanation": "Rxc8+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bc1",
   "alternativeLine": [
    "Bc1",
    "Bxc1",
    "Rxc8+",
    "Kd7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 2,
     "offered": "r",
     "offerUci": "b7b8",
     "replyUci": "f8e8",
     "captureUci": "c8b8",
     "acceptedFen": "1r3k2/2P1pp1p/3p2p1/1p6/1p2P3/4B2P/1b3PP1/6K1 w - - 0 28",
     "square": "b8",
     "loss": 5,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 789
    }
   ]
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "Segona jugada (Rb8): La torre a b8 clava la torre contra el rei. La jugada final (Rxc8+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3r1k2/1R2pp1p/2Pp2p1/1p6/1p2P3/4B2P/1b3PP1/6K1 w - - 2 26",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "c6c7",
   "d8c8",
   "b7b8",
   "f8e8",
   "b8c8"
  ],
  "evalBefore": 480,
  "publishedAt": 1793522020467
 },
 {
  "id": "hgr_8p75k2KQqn4P787P8b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/p7/5k2/KQqn4/P7/8/7P/8 b - - 1 55",
  "sideToMove": "b",
  "line": [
   "c5c3",
   "a5a6",
   "d5c7",
   "a6a7",
   "c7b5"
  ],
  "sanLine": [
   "Qc3+",
   "Ka6",
   "Nc7+",
   "Kxa7",
   "Nxb5+"
  ],
  "finalType": "fork",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c5c3",
  "bestMoveSan": "Qc3+",
  "solutionMoves": [
   "c5c3",
   "d5c7",
   "c7b5"
  ],
  "replyMoves": [
   "a5a6",
   "a6a7"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/p7/5k2/KQqn4/P7/8/7P/8 b - - 1 55",
   "line": [
    "c5c3",
    "a5a6",
    "d5c7",
    "a6a7",
    "c7b5"
   ],
   "finalFen": "8/K7/5k2/1n6/P7/2q5/7P/8 w - - 0 58",
   "kind": "material",
   "finalSan": "Nxb5+",
   "gain": 5,
   "checkedReplies": 6,
   "checkedAlternatives": 30,
   "explanation": "Nxb5+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ke6",
   "alternativeLine": [
    "Ke6",
    "Qb1",
    "Nd5",
    "Qg6+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 27
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nc7+): El cavall a c7 ataca alhora la dama i el rei. La jugada final (Nxb5+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/p7/5k2/KQqn4/P7/8/7P/8 b - - 1 55",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "c5c3",
   "a5a6",
   "d5c7",
   "a6a7",
   "c7b5"
  ],
  "evalBefore": 691,
  "publishedAt": 1793521954562
 },
 {
  "id": "hgr_3k4Q1r1nR2p5p14p34N1P181P3P1K4q3w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3k4/Q1r1nR2/p5p1/4p3/4N1P1/8/1P3P1K/4q3 w - - 8 35",
  "sideToMove": "w",
  "line": [
   "a7b8",
   "d8d7",
   "f7e7",
   "d7e7",
   "b8c7"
  ],
  "sanLine": [
   "Qb8+",
   "Kd7",
   "Rxe7+",
   "Kxe7",
   "Qxc7+"
  ],
  "finalType": "skewer",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "a7b8",
  "bestMoveSan": "Qb8+",
  "solutionMoves": [
   "a7b8",
   "f7e7",
   "b8c7"
  ],
  "replyMoves": [
   "d8d7",
   "d7e7"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3k4/Q1r1nR2/p5p1/4p3/4N1P1/8/1P3P1K/4q3 w - - 8 35",
   "line": [
    "a7b8",
    "d8d7",
    "f7e7",
    "d7e7",
    "b8c7"
   ],
   "finalFen": "8/2Q1k3/p5p1/4p3/4N1P1/8/1P3P1K/4q3 b - - 0 37",
   "kind": "material",
   "finalSan": "Qxc7+",
   "gain": 3,
   "checkedReplies": 3,
   "checkedAlternatives": 28,
   "explanation": "Qxc7+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qb6",
   "alternativeLine": [
    "Qb6",
    "Qxe4",
    "Qxc7+",
    "Kf8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "f7e7",
     "replyUci": "d7e7",
     "square": "e7",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "mate",
     "continuationEval": 12
    }
   ]
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rxe7+): La torre a e7 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Qxc7+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3k4/Q1r1nR2/p5p1/4p3/4N1P1/8/1P3P1K/4q3 w - - 8 35",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "a7b8",
   "d8d7",
   "f7e7",
   "d7e7",
   "b8c7"
  ],
  "evalBefore": 716,
  "publishedAt": 1793521930254
 },
 {
  "id": "hgr_6k12q4p1p4p1r1rn41p1RQ36NP3R1PPK8w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/2q4p/1p4p1/r1rn4/1p1RQ3/6NP/3R1PPK/8 w - - 5 39",
  "sideToMove": "w",
  "line": [
   "d4d5",
   "c5d5",
   "d2d5",
   "a5d5",
   "e4d5"
  ],
  "sanLine": [
   "Rxd5",
   "Rxd5",
   "Rxd5",
   "Rxd5",
   "Qxd5+"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d4d5",
  "bestMoveSan": "Rxd5",
  "solutionMoves": [
   "d4d5",
   "d2d5",
   "e4d5"
  ],
  "replyMoves": [
   "c5d5",
   "a5d5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/2q4p/1p4p1/r1rn4/1p1RQ3/6NP/3R1PPK/8 w - - 5 39",
   "line": [
    "d4d5",
    "c5d5",
    "d2d5",
    "a5d5",
    "e4d5"
   ],
   "finalFen": "6k1/2q4p/1p4p1/3Q4/1p6/6NP/5PPK/8 b - - 0 41",
   "kind": "material",
   "finalSan": "Qxd5+",
   "gain": 3,
   "checkedReplies": 4,
   "checkedAlternatives": 24,
   "explanation": "Qxd5+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qxb4",
   "alternativeLine": [
    "Qxb4",
    "h5",
    "h4",
    "Qd6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -374
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "r",
     "offerUci": "d4d5",
     "replyUci": "c5d5",
     "square": "d5",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 506
    },
    {
     "step": 2,
     "offered": "r",
     "offerUci": "d2d5",
     "replyUci": "a5d5",
     "square": "d5",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 500
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/2q4p/1p4p1/r1rn4/1p1RQ3/6NP/3R1PPK/8 w - - 5 39",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "d4d5",
   "c5d5",
   "d2d5",
   "a5d5",
   "e4d5"
  ],
  "evalBefore": 470,
  "publishedAt": 1793483213615
 },
 {
  "id": "hgr_r2q1k1r1p4p14p1P1pB1p3pP5n12P4Q5PP1R3K2R",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r2q1k1r/1p4p1/4p1P1/pB1p3p/P5n1/2P4Q/5PP1/R3K2R w KQ - 1 23",
  "sideToMove": "w",
  "line": [
   "h3g4",
   "h5g4",
   "h1h8",
   "f8e7",
   "h8d8"
  ],
  "sanLine": [
   "Qxg4",
   "hxg4",
   "Rxh8+",
   "Ke7",
   "Rxd8"
  ],
  "finalType": "skewer",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h3g4",
  "bestMoveSan": "Qxg4",
  "solutionMoves": [
   "h3g4",
   "h1h8",
   "h8d8"
  ],
  "replyMoves": [
   "h5g4",
   "f8e7"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r2q1k1r/1p4p1/4p1P1/pB1p3p/P5n1/2P4Q/5PP1/R3K2R w KQ - 1 23",
   "line": [
    "h3g4",
    "h5g4",
    "h1h8",
    "f8e7",
    "h8d8"
   ],
   "finalFen": "r2R4/1p2k1p1/4p1P1/pB1p4/P5p1/2P5/5PP1/R3K3 b Q - 0 25",
   "kind": "material",
   "finalSan": "Rxd8",
   "gain": 3,
   "checkedReplies": 11,
   "checkedAlternatives": 32,
   "explanation": "Rxd8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Re8+",
   "alternativeLine": [
    "Re8+",
    "Qxe8",
    "Bxe8",
    "Rxe8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -232
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "q",
     "offerUci": "h3g4",
     "replyUci": "h5g4",
     "square": "g4",
     "loss": 6,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 479
    }
   ]
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rxh8+): La torre a h8 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Rxd8) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r2q1k1r/1p4p1/4p1P1/pB1p3p/P5n1/2P4Q/5PP1/R3K2R w KQ - 1 23",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "h3g4",
   "h5g4",
   "h1h8",
   "f8e7",
   "h8d8"
  ],
  "evalBefore": 427,
  "publishedAt": 1793482781765
 },
 {
  "id": "hgr_r2qkb1r5pppp3pn21pN53P46P14PPbPR1BQNRK1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r2qkb1r/5ppp/p3pn2/1pN5/3P4/6P1/4PPbP/R1BQNRK1 w kq - 0 14",
  "sideToMove": "w",
  "line": [
   "e1g2",
   "f8c5",
   "d4c5",
   "d8d1",
   "f1d1"
  ],
  "sanLine": [
   "Nxg2",
   "Bxc5",
   "dxc5",
   "Qxd1",
   "Rxd1"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e1g2",
  "bestMoveSan": "Nxg2",
  "solutionMoves": [
   "e1g2",
   "d4c5",
   "f1d1"
  ],
  "replyMoves": [
   "f8c5",
   "d8d1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r2qkb1r/5ppp/p3pn2/1pN5/3P4/6P1/4PPbP/R1BQNRK1 w kq - 0 14",
   "line": [
    "e1g2",
    "f8c5",
    "d4c5",
    "d8d1",
    "f1d1"
   ],
   "finalFen": "r3k2r/5ppp/p3pn2/1pP5/8/6P1/4PPNP/R1BR2K1 b kq - 0 16",
   "kind": "material",
   "finalSan": "Rxd1",
   "gain": 3,
   "checkedReplies": 22,
   "checkedAlternatives": 27,
   "explanation": "Rxd1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "c6",
   "alternativeLine": [
    "c6",
    "Qxf1+",
    "Kxf1",
    "O-O"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -497
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r2qkb1r/5ppp/p3pn2/1pN5/3P4/6P1/4PPbP/R1BQNRK1 w kq - 0 14",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "e1g2",
   "f8c5",
   "d4c5",
   "d8d1",
   "f1d1"
  ],
  "evalBefore": 438,
  "publishedAt": 1793482762901
 },
 {
  "id": "hgr_2r3k1p2nnrpp1p2B33p486P1PPP4P3RR1K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2r3k1/p2nnrpp/1p2B3/3p4/8/6P1/PPP4P/3RR1K1 w - - 1 22",
  "sideToMove": "w",
  "line": [
   "e6d7",
   "c8c2",
   "d7e6",
   "g8f8",
   "e6f7"
  ],
  "sanLine": [
   "Bxd7",
   "Rxc2",
   "Be6",
   "Kf8",
   "Bxf7"
  ],
  "finalType": "pin",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e6d7",
  "bestMoveSan": "Bxd7",
  "solutionMoves": [
   "e6d7",
   "d7e6",
   "e6f7"
  ],
  "replyMoves": [
   "c8c2",
   "g8f8"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2r3k1/p2nnrpp/1p2B3/3p4/8/6P1/PPP4P/3RR1K1 w - - 1 22",
   "line": [
    "e6d7",
    "c8c2",
    "d7e6",
    "g8f8",
    "e6f7"
   ],
   "finalFen": "5k2/p3nBpp/1p6/3p4/8/6P1/PPr4P/3RR1K1 b - - 0 24",
   "kind": "material",
   "finalSan": "Bxf7",
   "gain": 4,
   "checkedReplies": 27,
   "checkedAlternatives": 26,
   "explanation": "Bxf7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bxd5",
   "alternativeLine": [
    "Bxd5",
    "Nxd5",
    "Rxd5",
    "g6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -99
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "Segona jugada (Be6): L'alfil a e6 clava la torre contra el rei. La jugada final (Bxf7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2r3k1/p2nnrpp/1p2B3/3p4/8/6P1/PPP4P/3RR1K1 w - - 1 22",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "e6d7",
   "c8c2",
   "d7e6",
   "g8f8",
   "e6f7"
  ],
  "evalBefore": 429,
  "publishedAt": 1793450935312
 },
 {
  "id": "hgr_r1bq1rk15pp14p3p2p2bp6n11PN2QPPPB2PPB1R4",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1bq1rk1/5pp1/4p3/p2p2bp/6n1/1PN2QPP/PB2PPB1/R4RK1 b - - 2 19",
  "sideToMove": "b",
  "line": [
   "g4e5",
   "f3h5",
   "g7g6",
   "h5g5",
   "d8g5"
  ],
  "sanLine": [
   "Ne5",
   "Qxh5",
   "g6",
   "Qxg5",
   "Qxg5"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g4e5",
  "bestMoveSan": "Ne5",
  "solutionMoves": [
   "g4e5",
   "g7g6",
   "d8g5"
  ],
  "replyMoves": [
   "f3h5",
   "h5g5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1bq1rk1/5pp1/4p3/p2p2bp/6n1/1PN2QPP/PB2PPB1/R4RK1 b - - 2 19",
   "line": [
    "g4e5",
    "f3h5",
    "g7g6",
    "h5g5",
    "d8g5"
   ],
   "finalFen": "r1b2rk1/5p2/4p1p1/p2pn1q1/8/1PN3PP/PB2PPB1/R4RK1 w - - 0 22",
   "kind": "material",
   "finalSan": "Qxg5",
   "gain": 4,
   "checkedReplies": 31,
   "checkedAlternatives": 27,
   "explanation": "Qxg5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nf3+",
   "alternativeLine": [
    "Nf3+",
    "exf3",
    "Qxg5",
    "f4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 164
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1bq1rk1/5pp1/4p3/p2p2bp/6n1/1PN2QPP/PB2PPB1/R4RK1 b - - 2 19",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "g4e5",
   "f3h5",
   "g7g6",
   "h5g5",
   "d8g5"
  ],
  "evalBefore": 374,
  "publishedAt": 1793450702404
 },
 {
  "id": "hgr_6k11p3pPp83P1r22P1p2P1N1n3b1R2K31R6b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/1p3pPp/8/3P1r2/2P1p2P/1N1n3b/1R2K3/1R6 b - - 0 32",
  "sideToMove": "b",
  "line": [
   "f5f2",
   "e2e3",
   "f2b2",
   "b1b2",
   "d3b2"
  ],
  "sanLine": [
   "Rf2+",
   "Ke3",
   "Rxb2",
   "Rxb2",
   "Nxb2"
  ],
  "finalType": "skewer",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f5f2",
  "bestMoveSan": "Rf2+",
  "solutionMoves": [
   "f5f2",
   "f2b2",
   "d3b2"
  ],
  "replyMoves": [
   "e2e3",
   "b1b2"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/1p3pPp/8/3P1r2/2P1p2P/1N1n3b/1R2K3/1R6 b - - 0 32",
   "line": [
    "f5f2",
    "e2e3",
    "f2b2",
    "b1b2",
    "d3b2"
   ],
   "finalFen": "6k1/1p3pPp/8/3P4/2P1p2P/1N2K2b/1n6/8 w - - 0 35",
   "kind": "material",
   "finalSan": "Nxb2",
   "gain": 4,
   "checkedReplies": 15,
   "checkedAlternatives": 21,
   "explanation": "Nxb2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "b5",
   "alternativeLine": [
    "b5",
    "Rh2",
    "bxc4",
    "Nd4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -330
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Primera jugada (Rf2+): La torre a f2 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Nxb2) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/1p3pPp/8/3P1r2/2P1p2P/1N1n3b/1R2K3/1R6 b - - 0 32",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "f5f2",
   "e2e3",
   "f2b2",
   "b1b2",
   "d3b2"
  ],
  "evalBefore": 417,
  "publishedAt": 1793450454444
 },
 {
  "id": "hgr_4r1k13R46p11p66P12q2P25Q27Kw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4r1k1/3R4/6p1/1p6/6P1/2q2P2/5Q2/7K w - - 6 38",
  "sideToMove": "w",
  "line": [
   "f2a2",
   "c3c4",
   "a2a1",
   "c4f7",
   "d7f7"
  ],
  "sanLine": [
   "Qa2+",
   "Qc4",
   "Qa1",
   "Qf7",
   "Rxf7"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f2a2",
  "bestMoveSan": "Qa2+",
  "solutionMoves": [
   "f2a2",
   "a2a1",
   "d7f7"
  ],
  "replyMoves": [
   "c3c4",
   "c4f7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4r1k1/3R4/6p1/1p6/6P1/2q2P2/5Q2/7K w - - 6 38",
   "line": [
    "f2a2",
    "c3c4",
    "a2a1",
    "c4f7",
    "d7f7"
   ],
   "finalFen": "4r1k1/5R2/6p1/1p6/6P1/5P2/8/Q6K b - - 0 40",
   "kind": "material",
   "finalSan": "Rxf7",
   "gain": 4,
   "checkedReplies": 15,
   "checkedAlternatives": 36,
   "explanation": "Rxf7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rd3",
   "alternativeLine": [
    "Rd3",
    "Qe6",
    "Qd1",
    "Qe5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 11
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 9 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4r1k1/3R4/6p1/1p6/6P1/2q2P2/5Q2/7K w - - 6 38",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "f2a2",
   "c3c4",
   "a2a1",
   "c4f7",
   "d7f7"
  ],
  "evalBefore": 663,
  "publishedAt": 1793441096520
 },
 {
  "id": "hgr_4rrk1p71n4NQ81Pp3pPP3R1P15PK1q7w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4rrk1/p7/1n4NQ/8/1Pp3pP/P3R1P1/5PK1/q7 w - - 2 31",
  "sideToMove": "w",
  "line": [
   "g6e7",
   "e8e7",
   "e3e7",
   "f8f2",
   "g2f2"
  ],
  "sanLine": [
   "Ne7+",
   "Rxe7",
   "Rxe7",
   "Rxf2+",
   "Kxf2"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g6e7",
  "bestMoveSan": "Ne7+",
  "solutionMoves": [
   "g6e7",
   "e3e7",
   "g2f2"
  ],
  "replyMoves": [
   "e8e7",
   "f8f2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4rrk1/p7/1n4NQ/8/1Pp3pP/P3R1P1/5PK1/q7 w - - 2 31",
   "line": [
    "g6e7",
    "e8e7",
    "e3e7",
    "f8f2",
    "g2f2"
   ],
   "finalFen": "6k1/p3R3/1n5Q/8/1Pp3pP/P5P1/5K2/q7 b - - 0 33",
   "kind": "material",
   "finalSan": "Kxf2",
   "gain": 5,
   "checkedReplies": 24,
   "checkedAlternatives": 0,
   "explanation": "Kxf2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": null,
   "alternativeLine": [],
   "alternativeEval": null,
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "n",
     "offerUci": "g6e7",
     "replyUci": "e8e7",
     "square": "e7",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 767
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 6 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4rrk1/p7/1n4NQ/8/1Pp3pP/P3R1P1/5PK1/q7 w - - 2 31",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "g6e7",
   "e8e7",
   "e3e7",
   "f8f2",
   "g2f2"
  ],
  "evalBefore": 649,
  "publishedAt": 1793441052286
 },
 {
  "id": "hgr_7rp4pk1PpP1pbp16p12P3B14R1P15P1r3R2K1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7r/p4pk1/PpP1pbp1/6p1/2P3B1/4R1P1/5P1r/3R2K1 b - - 1 30",
  "sideToMove": "b",
  "line": [
   "h2h1",
   "g1g2",
   "h8h2",
   "g2f3",
   "h1d1"
  ],
  "sanLine": [
   "Rh1+",
   "Kg2",
   "R8h2+",
   "Kf3",
   "Rxd1"
  ],
  "finalType": "skewer",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h2h1",
  "bestMoveSan": "Rh1+",
  "solutionMoves": [
   "h2h1",
   "h8h2",
   "h1d1"
  ],
  "replyMoves": [
   "g1g2",
   "g2f3"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7r/p4pk1/PpP1pbp1/6p1/2P3B1/4R1P1/5P1r/3R2K1 b - - 1 30",
   "line": [
    "h2h1",
    "g1g2",
    "h8h2",
    "g2f3",
    "h1d1"
   ],
   "finalFen": "8/p4pk1/PpP1pbp1/6p1/2P3B1/4RKP1/5P1r/3r4 w - - 0 33",
   "kind": "material",
   "finalSan": "Rxd1",
   "gain": 4,
   "checkedReplies": 17,
   "checkedAlternatives": 25,
   "explanation": "Rxd1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Be7",
   "alternativeLine": [
    "Be7",
    "Rd7",
    "Kf6",
    "c7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -340
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Primera jugada (Rh1+): La torre a h1 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Rxd1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7r/p4pk1/PpP1pbp1/6p1/2P3B1/4R1P1/5P1r/3R2K1 b - - 1 30",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "h2h1",
   "g1g2",
   "h8h2",
   "g2f3",
   "h1d1"
  ],
  "evalBefore": 479,
  "publishedAt": 1793441042093
 },
 {
  "id": "hgr_6k12R3p13p1b1p3N44P3r4PP13q3P1Q4K1b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "6k1/2R3p1/3p1b1p/3N4/4P3/r4PP1/3q3P/1Q4K1 b - - 14 40",
  "sideToMove": "b",
  "line": [
   "f6d4",
   "g1h1",
   "a3a1",
   "b1a1",
   "d4a1"
  ],
  "sanLine": [
   "Bd4+",
   "Kh1",
   "Ra1",
   "Qxa1",
   "Bxa1"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f6d4",
  "bestMoveSan": "Bd4+",
  "solutionMoves": [
   "f6d4",
   "a3a1",
   "d4a1"
  ],
  "replyMoves": [
   "g1h1",
   "b1a1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "6k1/2R3p1/3p1b1p/3N4/4P3/r4PP1/3q3P/1Q4K1 b - - 14 40",
   "line": [
    "f6d4",
    "g1h1",
    "a3a1",
    "b1a1",
    "d4a1"
   ],
   "finalFen": "6k1/2R3p1/3p3p/3N4/4P3/5PP1/3q3P/b6K w - - 0 43",
   "kind": "material",
   "finalSan": "Bxa1",
   "gain": 3,
   "checkedReplies": 26,
   "checkedAlternatives": 33,
   "explanation": "Bxa1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qe2",
   "alternativeLine": [
    "Qe2",
    "Rc3",
    "Kh7",
    "Qc1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -341
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "a3a1",
     "replyUci": "b1a1",
     "square": "a1",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 674
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "6k1/2R3p1/3p1b1p/3N4/4P3/r4PP1/3q3P/1Q4K1 b - - 14 40",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "f6d4",
   "g1h1",
   "a3a1",
   "b1a1",
   "d4a1"
  ],
  "evalBefore": 436,
  "publishedAt": 1793401330082
 },
 {
  "id": "hgr_5r1k1pp5p4N1p6p11P2b1P18P4q1PQ5K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5r1k/1pp5/p4N1p/6p1/1P2b1P1/8/P4q1P/Q5K1 w - - 0 39",
  "sideToMove": "w",
  "line": [
   "g1f2",
   "h8g7",
   "f2e3",
   "f8f6",
   "e3e4"
  ],
  "sanLine": [
   "Kxf2",
   "Kg7",
   "Ke3",
   "Rxf6",
   "Kxe4"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g1f2",
  "bestMoveSan": "Kxf2",
  "solutionMoves": [
   "g1f2",
   "f2e3",
   "e3e4"
  ],
  "replyMoves": [
   "h8g7",
   "f8f6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5r1k/1pp5/p4N1p/6p1/1P2b1P1/8/P4q1P/Q5K1 w - - 0 39",
   "line": [
    "g1f2",
    "h8g7",
    "f2e3",
    "f8f6",
    "e3e4"
   ],
   "finalFen": "8/1pp3k1/p4r1p/6p1/1P2K1P1/8/P6P/Q7 b - - 0 41",
   "kind": "material",
   "finalSan": "Kxe4",
   "gain": 9,
   "checkedReplies": 12,
   "checkedAlternatives": 20,
   "explanation": "Kxe4 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 9 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qc3",
   "alternativeLine": [
    "Qc3",
    "Bc6",
    "Qe5",
    "Kg6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 56
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 9 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5r1k/1pp5/p4N1p/6p1/1P2b1P1/8/P4q1P/Q5K1 w - - 0 39",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "g1f2",
   "h8g7",
   "f2e3",
   "f8f6",
   "e3e4"
  ],
  "evalBefore": 382,
  "publishedAt": 1793401095282
 },
 {
  "id": "hgr_81pnrkr22p1p1p12P3Pp1p2RN1P5P2P72K1R3w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/1pnrkr2/2p1p1p1/2P3Pp/1p2RN1P/5P2/P7/2K1R3 w - - 1 34",
  "sideToMove": "w",
  "line": [
   "f4g6",
   "e7e8",
   "g6e5",
   "d7d5",
   "e5f7"
  ],
  "sanLine": [
   "Nxg6+",
   "Ke8",
   "Ne5",
   "Rd5",
   "Nxf7"
  ],
  "finalType": "fork",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f4g6",
  "bestMoveSan": "Nxg6+",
  "solutionMoves": [
   "f4g6",
   "g6e5",
   "e5f7"
  ],
  "replyMoves": [
   "e7e8",
   "d7d5"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/1pnrkr2/2p1p1p1/2P3Pp/1p2RN1P/5P2/P7/2K1R3 w - - 1 34",
   "line": [
    "f4g6",
    "e7e8",
    "g6e5",
    "d7d5",
    "e5f7"
   ],
   "finalFen": "4k3/1pn2N2/2p1p3/2Pr2Pp/1p2R2P/5P2/P7/2K1R3 b - - 0 36",
   "kind": "material",
   "finalSan": "Nxf7",
   "gain": 3,
   "checkedReplies": 22,
   "checkedAlternatives": 26,
   "explanation": "Nxf7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "f4",
   "alternativeLine": [
    "f4",
    "Rxc5+",
    "Kb1",
    "Rg7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 76
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Ne5): El cavall a e5 ataca alhora les dues torres. La jugada final (Nxf7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/1pnrkr2/2p1p1p1/2P3Pp/1p2RN1P/5P2/P7/2K1R3 w - - 1 34",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "f4g6",
   "e7e8",
   "g6e5",
   "d7d5",
   "e5f7"
  ],
  "evalBefore": 435,
  "publishedAt": 1793401058864
 },
 {
  "id": "hgr_5k24qP25Qp1p7P4PK15BPpP72r5w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "5k2/4qP2/5Qp1/p7/P4PK1/5BPp/P7/2r5 w - - 4 45",
  "sideToMove": "w",
  "line": [
   "f6h8",
   "f8f7",
   "f3d5",
   "e7e6",
   "d5e6"
  ],
  "sanLine": [
   "Qh8+",
   "Kxf7",
   "Bd5+",
   "Qe6+",
   "Bxe6+"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f6h8",
  "bestMoveSan": "Qh8+",
  "solutionMoves": [
   "f6h8",
   "f3d5",
   "d5e6"
  ],
  "replyMoves": [
   "f8f7",
   "e7e6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "5k2/4qP2/5Qp1/p7/P4PK1/5BPp/P7/2r5 w - - 4 45",
   "line": [
    "f6h8",
    "f8f7",
    "f3d5",
    "e7e6",
    "d5e6"
   ],
   "finalFen": "7Q/5k2/4B1p1/p7/P4PK1/6Pp/P7/2r5 b - - 0 47",
   "kind": "material",
   "finalSan": "Bxe6+",
   "gain": 5,
   "checkedReplies": 2,
   "checkedAlternatives": 4,
   "explanation": "Bxe6+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "f5",
   "alternativeLine": [
    "f5",
    "Qxd5",
    "Qh7+",
    "Ke8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -659
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 8 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "5k2/4qP2/5Qp1/p7/P4PK1/5BPp/P7/2r5 w - - 4 45",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "f6h8",
   "f8f7",
   "f3d5",
   "e7e6",
   "d5e6"
  ],
  "evalBefore": 638,
  "publishedAt": 1793400647019
 },
 {
  "id": "hgr_3R3Qp72r2qk12p56p14P386K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3R3Q/p7/2r2qk1/2p5/6p1/4P3/8/6K1 w - - 4 54",
  "sideToMove": "w",
  "line": [
   "d8g8",
   "g6f5",
   "g8f8",
   "f6f8",
   "h8f8"
  ],
  "sanLine": [
   "Rg8+",
   "Kf5",
   "Rf8",
   "Qxf8",
   "Qxf8+"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d8g8",
  "bestMoveSan": "Rg8+",
  "solutionMoves": [
   "d8g8",
   "g8f8",
   "h8f8"
  ],
  "replyMoves": [
   "g6f5",
   "f6f8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3R3Q/p7/2r2qk1/2p5/6p1/4P3/8/6K1 w - - 4 54",
   "line": [
    "d8g8",
    "g6f5",
    "g8f8",
    "f6f8",
    "h8f8"
   ],
   "finalFen": "5Q2/p7/2r5/2p2k2/6p1/4P3/8/6K1 b - - 0 56",
   "kind": "material",
   "finalSan": "Qxf8+",
   "gain": 4,
   "checkedReplies": 6,
   "checkedAlternatives": 21,
   "explanation": "Qxf8+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "e4+",
   "alternativeLine": [
    "e4+",
    "Kxe4",
    "Qxf8",
    "c4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 136
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "g8f8",
     "replyUci": "f6f8",
     "square": "f8",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 621
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3R3Q/p7/2r2qk1/2p5/6p1/4P3/8/6K1 w - - 4 54",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "d8g8",
   "g6f5",
   "g8f8",
   "f6f8",
   "h8f8"
  ],
  "evalBefore": 471,
  "publishedAt": 1793400602387
 },
 {
  "id": "hgr_rn1qk2rpp2ppbp4b1p12p51nBP41QN1PN2PP3PPP",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "rn1qk2r/pp2ppbp/4b1p1/2p5/1nBP4/1QN1PN2/PP3PPP/R1B1K2R b KQkq - 4 9",
  "sideToMove": "b",
  "line": [
   "e6c4",
   "b3c4",
   "b4c2",
   "e1e2",
   "c2a1"
  ],
  "sanLine": [
   "Bxc4",
   "Qxc4",
   "Nc2+",
   "Ke2",
   "Nxa1"
  ],
  "finalType": "fork",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e6c4",
  "bestMoveSan": "Bxc4",
  "solutionMoves": [
   "e6c4",
   "b4c2",
   "c2a1"
  ],
  "replyMoves": [
   "b3c4",
   "e1e2"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "rn1qk2r/pp2ppbp/4b1p1/2p5/1nBP4/1QN1PN2/PP3PPP/R1B1K2R b KQkq - 4 9",
   "line": [
    "e6c4",
    "b3c4",
    "b4c2",
    "e1e2",
    "c2a1"
   ],
   "finalFen": "rn1qk2r/pp2ppbp/6p1/2p5/2QP4/2N1PN2/PP2KPPP/n1B4R w kq - 0 12",
   "kind": "material",
   "finalSan": "Nxa1",
   "gain": 4,
   "checkedReplies": 43,
   "checkedAlternatives": 38,
   "explanation": "Nxa1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "cxd4",
   "alternativeLine": [
    "cxd4",
    "Qa4+",
    "Nd7",
    "Rb1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 126
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nc2+): El cavall a c2 ataca alhora el rei i la torre. La jugada final (Nxa1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "rn1qk2r/pp2ppbp/4b1p1/2p5/1nBP4/1QN1PN2/PP3PPP/R1B1K2R b KQkq - 4 9",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "e6c4",
   "b3c4",
   "b4c2",
   "e1e2",
   "c2a1"
  ],
  "evalBefore": 373,
  "publishedAt": 1793400239809
 },
 {
  "id": "hgr_1k61r2b1p1p6pB1p2Bp181R6PPP2n1r2KR4w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1k6/1r2b1p1/p6p/B1p2Bp1/8/1R6/PPP2n1r/2KR4 w - - 5 38",
  "sideToMove": "w",
  "line": [
   "b3b7",
   "b8b7",
   "d1d7",
   "b7c6",
   "d7e7"
  ],
  "sanLine": [
   "Rxb7+",
   "Kxb7",
   "Rd7+",
   "Kc6",
   "Rxe7"
  ],
  "finalType": "fork",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "b3b7",
  "bestMoveSan": "Rxb7+",
  "solutionMoves": [
   "b3b7",
   "d1d7",
   "d7e7"
  ],
  "replyMoves": [
   "b8b7",
   "b7c6"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1k6/1r2b1p1/p6p/B1p2Bp1/8/1R6/PPP2n1r/2KR4 w - - 5 38",
   "line": [
    "b3b7",
    "b8b7",
    "d1d7",
    "b7c6",
    "d7e7"
   ],
   "finalFen": "8/4R1p1/p1k4p/B1p2Bp1/8/8/PPP2n1r/2K5 b - - 0 40",
   "kind": "material",
   "finalSan": "Rxe7",
   "gain": 3,
   "checkedReplies": 18,
   "checkedAlternatives": 32,
   "explanation": "Rxe7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ra7",
   "alternativeLine": [
    "Ra7",
    "Bd6",
    "c4",
    "Bb8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 0
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Rd7+): La torre a d7 ataca alhora l'alfil i el rei. La jugada final (Rxe7) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1k6/1r2b1p1/p6p/B1p2Bp1/8/1R6/PPP2n1r/2KR4 w - - 5 38",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "b3b7",
   "b8b7",
   "d1d7",
   "b7c6",
   "d7e7"
  ],
  "evalBefore": 433
 },
 {
  "id": "hgr_83Rrkp1p6p5p25N1PP1b3P15P26K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/3Rrkp1/p6p/5p2/5N1P/P1b3P1/5P2/6K1 w - - 9 47",
  "sideToMove": "w",
  "line": [
   "d7e7",
   "f7e7",
   "f4d5",
   "e7d6",
   "d5c3"
  ],
  "sanLine": [
   "Rxe7+",
   "Kxe7",
   "Nd5+",
   "Kd6",
   "Nxc3"
  ],
  "finalType": "fork",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d7e7",
  "bestMoveSan": "Rxe7+",
  "solutionMoves": [
   "d7e7",
   "f4d5",
   "d5c3"
  ],
  "replyMoves": [
   "f7e7",
   "e7d6"
  ],
  "theme": "fork",
  "tacticKind": "forquilla",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/3Rrkp1/p6p/5p2/5N1P/P1b3P1/5P2/6K1 w - - 9 47",
   "line": [
    "d7e7",
    "f7e7",
    "f4d5",
    "e7d6",
    "d5c3"
   ],
   "finalFen": "8/6p1/p2k3p/5p2/7P/P1N3P1/5P2/6K1 b - - 0 49",
   "kind": "material",
   "finalSan": "Nxc3",
   "gain": 3,
   "checkedReplies": 12,
   "checkedAlternatives": 16,
   "explanation": "Nxc3 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ne3",
   "alternativeLine": [
    "Ne3",
    "f4",
    "gxf4",
    "Kc5"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -134
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "fork",
  "finalMotifs": [
   "fork",
   "major_win"
  ],
  "finalMotifLabel": "forquilla",
  "finalMotifReason": "Segona jugada (Nd5+): El cavall a d5 ataca alhora el rei i l'alfil. La jugada final (Nxc3) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/3Rrkp1/p6p/5p2/5N1P/P1b3P1/5P2/6K1 w - - 9 47",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "d7e7",
   "f7e7",
   "f4d5",
   "e7d6",
   "d5c3"
  ],
  "evalBefore": 360
 },
 {
  "id": "hgr_3qk2rp4p1p1pr2np12b2n22P52QP2P1PB4BPRN5K",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3qk2r/p4p1p/1pr2np1/2b2n2/2P5/2QP2P1/PB4BP/RN5K w k - 0 19",
  "sideToMove": "w",
  "line": [
   "g2c6",
   "e8f8",
   "c3f6",
   "d8f6",
   "b2f6"
  ],
  "sanLine": [
   "Bxc6+",
   "Kf8",
   "Qxf6",
   "Qxf6",
   "Bxf6"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g2c6",
  "bestMoveSan": "Bxc6+",
  "solutionMoves": [
   "g2c6",
   "c3f6",
   "b2f6"
  ],
  "replyMoves": [
   "e8f8",
   "d8f6"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3qk2r/p4p1p/1pr2np1/2b2n2/2P5/2QP2P1/PB4BP/RN5K w k - 0 19",
   "line": [
    "g2c6",
    "e8f8",
    "c3f6",
    "d8f6",
    "b2f6"
   ],
   "finalFen": "5k1r/p4p1p/1pB2Bp1/2b2n2/2P5/3P2P1/P6P/RN5K b - - 0 21",
   "kind": "material",
   "finalSan": "Bxf6",
   "gain": 7,
   "checkedReplies": 24,
   "checkedAlternatives": 25,
   "explanation": "Bxf6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 7 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Nc3",
   "alternativeLine": [
    "Nc3",
    "Qxc6+",
    "Ne4",
    "Nd6"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -759
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 8 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3qk2r/p4p1p/1pr2np1/2b2n2/2P5/2QP2P1/PB4BP/RN5K w k - 0 19",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "g2c6",
   "e8f8",
   "c3f6",
   "d8f6",
   "b2f6"
  ],
  "evalBefore": 334
 },
 {
  "id": "hgr_3r2k1p1q1Rr22p2p1p6p16P12Bb4PP2QP1P4R1K1",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3r2k1/p1q1Rr2/2p2p1p/6p1/6P1/2Bb4/PP2QP1P/4R1K1 w - - 0 29",
  "sideToMove": "w",
  "line": [
   "e7c7",
   "d3e2",
   "c7f7",
   "g8f7",
   "e1e2"
  ],
  "sanLine": [
   "Rxc7",
   "Bxe2",
   "Rxf7",
   "Kxf7",
   "Rxe2"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e7c7",
  "bestMoveSan": "Rxc7",
  "solutionMoves": [
   "e7c7",
   "c7f7",
   "e1e2"
  ],
  "replyMoves": [
   "d3e2",
   "g8f7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3r2k1/p1q1Rr2/2p2p1p/6p1/6P1/2Bb4/PP2QP1P/4R1K1 w - - 0 29",
   "line": [
    "e7c7",
    "d3e2",
    "c7f7",
    "g8f7",
    "e1e2"
   ],
   "finalFen": "3r4/p4k2/2p2p1p/6p1/6P1/2B5/PP2RP1P/6K1 b - - 0 31",
   "kind": "material",
   "finalSan": "Rxe2",
   "gain": 3,
   "checkedReplies": 23,
   "checkedAlternatives": 21,
   "explanation": "Rxe2 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bxf6",
   "alternativeLine": [
    "Bxf6",
    "Rd1",
    "Rxd1",
    "Bxd1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 21
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3r2k1/p1q1Rr2/2p2p1p/6p1/6P1/2Bb4/PP2QP1P/4R1K1 w - - 0 29",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "e7c7",
   "d3e2",
   "c7f7",
   "g8f7",
   "e1e2"
  ],
  "evalBefore": 569
 },
 {
  "id": "hgr_r3rk2p4p1Q3b1qp13Pp3P2p3R6PP5P2R1B3K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r3rk2/p4p1Q/3b1qp1/3Pp3/P2p3R/6PP/5P2/R1B3K1 w - - 6 25",
  "sideToMove": "w",
  "line": [
   "h4g4",
   "f8e7",
   "c1g5",
   "f6g5",
   "g4g5"
  ],
  "sanLine": [
   "Rg4",
   "Ke7",
   "Bg5",
   "Qxg5",
   "Rxg5"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "h4g4",
  "bestMoveSan": "Rg4",
  "solutionMoves": [
   "h4g4",
   "c1g5",
   "g4g5"
  ],
  "replyMoves": [
   "f8e7",
   "f6g5"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r3rk2/p4p1Q/3b1qp1/3Pp3/P2p3R/6PP/5P2/R1B3K1 w - - 6 25",
   "line": [
    "h4g4",
    "f8e7",
    "c1g5",
    "f6g5",
    "g4g5"
   ],
   "finalFen": "r3r3/p3kp1Q/3b2p1/3Pp1R1/P2p4/6PP/5P2/R5K1 b - - 0 27",
   "kind": "material",
   "finalSan": "Rxg5",
   "gain": 6,
   "checkedReplies": 22,
   "checkedAlternatives": 27,
   "explanation": "Rxg5 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rb1",
   "alternativeLine": [
    "Rb1",
    "Qf6",
    "Rb7+",
    "Kf8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -327
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "b",
     "offerUci": "c1g5",
     "replyUci": "f6g5",
     "square": "g5",
     "loss": 3,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 601
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 6 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r3rk2/p4p1Q/3b1qp1/3Pp3/P2p3R/6PP/5P2/R1B3K1 w - - 6 25",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "h4g4",
   "f8e7",
   "c1g5",
   "f6g5",
   "g4g5"
  ],
  "evalBefore": 538
 },
 {
  "id": "hgr_81pk1pp22p4Q7p2P1R2PPq1r1P1N1P3P21K6b",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/1pk1pp2/2p4Q/7p/2P1R2P/Pq1r1P1N/1P3P2/1K6 b - - 4 31",
  "sideToMove": "b",
  "line": [
   "d3d1",
   "h6c1",
   "b3d3",
   "b1a2",
   "d1c1"
  ],
  "sanLine": [
   "Rd1+",
   "Qc1",
   "Qd3+",
   "Ka2",
   "Rxc1"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d3d1",
  "bestMoveSan": "Rd1+",
  "solutionMoves": [
   "d3d1",
   "b3d3",
   "d1c1"
  ],
  "replyMoves": [
   "h6c1",
   "b1a2"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/1pk1pp2/2p4Q/7p/2P1R2P/Pq1r1P1N/1P3P2/1K6 b - - 4 31",
   "line": [
    "d3d1",
    "h6c1",
    "b3d3",
    "b1a2",
    "d1c1"
   ],
   "finalFen": "8/1pk1pp2/2p5/7p/2P1R2P/P2q1P1N/KP3P2/2r5 w - - 0 34",
   "kind": "material",
   "finalSan": "Rxc1",
   "gain": 8,
   "checkedReplies": 17,
   "checkedAlternatives": 35,
   "explanation": "Rxc1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 8 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Qxe4",
   "alternativeLine": [
    "Qxe4",
    "Qxd1",
    "Qxc4+",
    "Qb3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -203
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 9 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/1pk1pp2/2p4Q/7p/2P1R2P/Pq1r1P1N/1P3P2/1K6 b - - 4 31",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "d3d1",
   "h6c1",
   "b3d3",
   "b1a2",
   "d1c1"
  ],
  "evalBefore": 1440
 },
 {
  "id": "hgr_85K1k6R1p1bB41p688r7w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "8/5K1k/6R1/p1bB4/1p6/8/8/r7 w - - 15 51",
  "sideToMove": "w",
  "line": [
   "d5e4",
   "a1e1",
   "g6g1",
   "h7h6",
   "g1e1"
  ],
  "sanLine": [
   "Be4",
   "Re1",
   "Rg1+",
   "Kh6",
   "Rxe1"
  ],
  "finalType": "discovery",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d5e4",
  "bestMoveSan": "Be4",
  "solutionMoves": [
   "d5e4",
   "g6g1",
   "g1e1"
  ],
  "replyMoves": [
   "a1e1",
   "h7h6"
  ],
  "theme": "discovery",
  "tacticKind": "descoberta",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "8/5K1k/6R1/p1bB4/1p6/8/8/r7 w - - 15 51",
   "line": [
    "d5e4",
    "a1e1",
    "g6g1",
    "h7h6",
    "g1e1"
   ],
   "finalFen": "8/5K2/7k/p1b5/1p2B3/8/8/4R3 b - - 0 53",
   "kind": "material",
   "finalSan": "Rxe1",
   "gain": 5,
   "checkedReplies": 13,
   "checkedAlternatives": 26,
   "explanation": "Rxe1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rg6+",
   "alternativeLine": [
    "Rg6+",
    "Kh5",
    "Bc2",
    "Kh4"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -89
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "discovery",
  "finalMotifs": [
   "discovery",
   "major_win"
  ],
  "finalMotifLabel": "descoberta",
  "finalMotifReason": "Segona jugada (Rg1+): En moure a g1 es destapa un escac descobert de l'alfil. La jugada final (Rxe1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "8/5K1k/6R1/p1bB4/1p6/8/8/r7 w - - 15 51",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "d5e4",
   "a1e1",
   "g6g1",
   "h7h6",
   "g1e1"
  ],
  "evalBefore": 438
 },
 {
  "id": "hgr_4r1k15p25PpQq2pn36pPP3RB25rK17Rw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4r1k1/5p2/5PpQ/q2pn3/6pP/P3RB2/5rK1/7R w - - 0 32",
  "sideToMove": "w",
  "line": [
   "g2g3",
   "f2f3",
   "e3f3",
   "a5e1",
   "h1e1"
  ],
  "sanLine": [
   "Kg3",
   "Rxf3+",
   "Rxf3",
   "Qe1+",
   "Rxe1"
  ],
  "finalType": "pin",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "g2g3",
  "bestMoveSan": "Kg3",
  "solutionMoves": [
   "g2g3",
   "e3f3",
   "h1e1"
  ],
  "replyMoves": [
   "f2f3",
   "a5e1"
  ],
  "theme": "pin",
  "tacticKind": "clavada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4r1k1/5p2/5PpQ/q2pn3/6pP/P3RB2/5rK1/7R w - - 0 32",
   "line": [
    "g2g3",
    "f2f3",
    "e3f3",
    "a5e1",
    "h1e1"
   ],
   "finalFen": "4r1k1/5p2/5PpQ/3pn3/6pP/P4RK1/8/4R3 b - - 0 34",
   "kind": "material",
   "finalSan": "Rxe1",
   "gain": 6,
   "checkedReplies": 15,
   "checkedAlternatives": 4,
   "explanation": "Rxe1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rf2",
   "alternativeLine": [
    "Rf2",
    "Qe3+",
    "Qxe3",
    "Kh7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 1055
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 2,
     "offered": "r",
     "offerUci": "e3f3",
     "replyUci": "a5e1",
     "captureUci": "e5f3",
     "acceptedFen": "4r1k1/5p2/5PpQ/q2p4/6pP/P4nK1/8/7R w - - 0 34",
     "square": "f3",
     "loss": 3,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "mate",
     "captureEval": 1
    },
    {
     "kind": "refused",
     "step": 2,
     "offered": "r",
     "offerUci": "e3f3",
     "replyUci": "a5e1",
     "captureUci": "g4f3",
     "acceptedFen": "4r1k1/5p2/5PpQ/q2pn3/7P/P4pK1/8/7R w - - 0 34",
     "square": "f3",
     "loss": 3,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "mate",
     "captureEval": 1
    }
   ]
  },
  "finalMotif": "pin",
  "finalMotifs": [
   "pin",
   "major_win"
  ],
  "finalMotifLabel": "clavada",
  "finalMotifReason": "La torre a e1 clava el cavall contra la torre.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4r1k1/5p2/5PpQ/q2pn3/6pP/P3RB2/5rK1/7R w - - 0 32",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "g2g3",
   "f2f3",
   "e3f3",
   "a5e1",
   "h1e1"
  ],
  "evalBefore": 9950
 },
 {
  "id": "hgr_4r1k15p25PpQq2pn36pPP3RrK187Rw",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4r1k1/5p2/5PpQ/q2pn3/6pP/P3RrK1/8/7R w - - 0 33",
  "sideToMove": "w",
  "line": [
   "e3f3",
   "a5e1",
   "h1e1",
   "d5d4",
   "h6g7"
  ],
  "sanLine": [
   "Rxf3",
   "Qe1+",
   "Rxe1",
   "d4",
   "Qg7#"
  ],
  "finalType": "mate",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e3f3",
  "bestMoveSan": "Rxf3",
  "solutionMoves": [
   "e3f3",
   "h1e1",
   "h6g7"
  ],
  "replyMoves": [
   "a5e1",
   "d5d4"
  ],
  "theme": "mate",
  "tacticKind": "escac i mat",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4r1k1/5p2/5PpQ/q2pn3/6pP/P3RrK1/8/7R w - - 0 33",
   "line": [
    "e3f3",
    "a5e1",
    "h1e1",
    "d5d4",
    "h6g7"
   ],
   "finalFen": "4r1k1/5pQ1/5Pp1/4n3/3p2pP/P4RK1/8/4R3 b - - 1 35",
   "kind": "mate",
   "finalSan": "Qg7#",
   "gain": null,
   "checkedReplies": 0,
   "checkedAlternatives": 35,
   "explanation": "Qg7# és escac i mat: el rei està amenaçat i el rival no té cap resposta legal.",
   "uniqueness": "S’han comprovat les altres 35 jugades legals: cap no fa mat en aquesta posició.",
   "alternativeSan": "Ra1",
   "alternativeLine": [
    "Ra1",
    "Nxf3",
    "Qg7#"
   ],
   "alternativeEval": {
    "type": "mate",
    "value": 2
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "mate",
  "finalMotifs": [
   "mate",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "escac i mat",
  "finalMotifReason": "La seqüència acaba en escac i mat.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4r1k1/5p2/5PpQ/q2pn3/6pP/P3RrK1/8/7R w - - 0 33",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "e3f3",
   "a5e1",
   "h1e1",
   "d5d4",
   "h6g7"
  ],
  "evalBefore": 9970
 },
 {
  "id": "hgr_1r4k15p1pr2q2p13R42p1p3P3P2P5PP11Q1R2K1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1r4k1/5p1p/r2q2p1/3R4/2p1p3/P3P2P/5PP1/1Q1R2K1 w - - 0 31",
  "sideToMove": "w",
  "line": [
   "d5d6",
   "b8b1",
   "d6d8",
   "g8g7",
   "d1b1"
  ],
  "sanLine": [
   "Rxd6",
   "Rxb1",
   "Rd8+",
   "Kg7",
   "Rxb1"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "d5d6",
  "bestMoveSan": "Rxd6",
  "solutionMoves": [
   "d5d6",
   "d6d8",
   "d1b1"
  ],
  "replyMoves": [
   "b8b1",
   "g8g7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1r4k1/5p1p/r2q2p1/3R4/2p1p3/P3P2P/5PP1/1Q1R2K1 w - - 0 31",
   "line": [
    "d5d6",
    "b8b1",
    "d6d8",
    "g8g7",
    "d1b1"
   ],
   "finalFen": "3R4/5pkp/r5p1/8/2p1p3/P3P2P/5PP1/1R4K1 b - - 0 33",
   "kind": "material",
   "finalSan": "Rxb1",
   "gain": 4,
   "checkedReplies": 18,
   "checkedAlternatives": 25,
   "explanation": "Rxb1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rg8+",
   "alternativeLine": [
    "Rg8+",
    "Kxg8",
    "Rxb1",
    "Rxa3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -21
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1r4k1/5p1p/r2q2p1/3R4/2p1p3/P3P2P/5PP1/1Q1R2K1 w - - 0 31",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "d5d6",
   "b8b1",
   "d6d8",
   "g8g7",
   "d1b1"
  ],
  "evalBefore": 522
 },
 {
  "id": "hgr_3rk2rpp3ppp2q1pn21Nbp4Q3P35N2PP1B1PPP5RK",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3rk2r/pp3ppp/2q1pn2/1Nbp4/Q3P3/5N2/PP1B1PPP/5RK1 w k - 0 20",
  "sideToMove": "w",
  "line": [
   "f3e5",
   "c6b6",
   "d2a5",
   "e8g8",
   "a5b6"
  ],
  "sanLine": [
   "Ne5",
   "Qb6",
   "Ba5",
   "O-O",
   "Bxb6"
  ],
  "finalType": "skewer",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f3e5",
  "bestMoveSan": "Ne5",
  "solutionMoves": [
   "f3e5",
   "d2a5",
   "a5b6"
  ],
  "replyMoves": [
   "c6b6",
   "e8g8"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3rk2r/pp3ppp/2q1pn2/1Nbp4/Q3P3/5N2/PP1B1PPP/5RK1 w k - 0 20",
   "line": [
    "f3e5",
    "c6b6",
    "d2a5",
    "e8g8",
    "a5b6"
   ],
   "finalFen": "3r1rk1/pp3ppp/1B2pn2/1NbpN3/Q3P3/8/PP3PPP/5RK1 b - - 0 22",
   "kind": "material",
   "finalSan": "Bxb6",
   "gain": 6,
   "checkedReplies": 30,
   "checkedAlternatives": 39,
   "explanation": "Bxb6 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "b4",
   "alternativeLine": [
    "b4",
    "Qa6",
    "bxc5",
    "Rc8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -33
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "kind": "refused",
     "step": 2,
     "offered": "b",
     "offerUci": "d2a5",
     "replyUci": "e8g8",
     "captureUci": "b6a5",
     "acceptedFen": "3rk2r/pp3ppp/4pn2/qNbpN3/Q3P3/8/PP3PPP/5RK1 w k - 0 22",
     "square": "a5",
     "loss": 3,
     "compensationKind": "material",
     "checkedDepth": 18,
     "captureEvalType": "cp",
     "captureEval": 541
    }
   ]
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Ba5): L'alfil a a5 fa una enfilada: la dama s'ha d'apartar i deixa al descobert la torre. La jugada final (Bxb6) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3rk2r/pp3ppp/2q1pn2/1Nbp4/Q3P3/5N2/PP1B1PPP/5RK1 w k - 0 20",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "f3e5",
   "c6b6",
   "d2a5",
   "e8g8",
   "a5b6"
  ],
  "evalBefore": 406
 },
 {
  "id": "hgr_2r3k15pp17pP5b18P4Q1P6P12rR3Kb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2r3k1/5pp1/7p/P5b1/8/P4Q1P/6P1/2rR3K b - - 2 48",
  "sideToMove": "b",
  "line": [
   "c1d1",
   "f3d1",
   "c8c1",
   "d1c1",
   "g5c1"
  ],
  "sanLine": [
   "Rxd1+",
   "Qxd1",
   "Rc1",
   "Qxc1",
   "Bxc1"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c1d1",
  "bestMoveSan": "Rxd1+",
  "solutionMoves": [
   "c1d1",
   "c8c1",
   "g5c1"
  ],
  "replyMoves": [
   "f3d1",
   "d1c1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2r3k1/5pp1/7p/P5b1/8/P4Q1P/6P1/2rR3K b - - 2 48",
   "line": [
    "c1d1",
    "f3d1",
    "c8c1",
    "d1c1",
    "g5c1"
   ],
   "finalFen": "6k1/5pp1/7p/P7/8/P6P/6P1/2b4K w - - 0 51",
   "kind": "material",
   "finalSan": "Bxc1",
   "gain": 4,
   "checkedReplies": 7,
   "checkedAlternatives": 14,
   "explanation": "Bxc1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "f5",
   "alternativeLine": [
    "f5",
    "Qc8+",
    "Kh7",
    "Qxf5+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -1057
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "c8c1",
     "replyUci": "d1c1",
     "square": "c1",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 385
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 4 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2r3k1/5pp1/7p/P5b1/8/P4Q1P/6P1/2rR3K b - - 2 48",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "c1d1",
   "f3d1",
   "c8c1",
   "d1c1",
   "g5c1"
  ],
  "evalBefore": 406
 },
 {
  "id": "hgr_r1b2rk11pqn1ppp2P1p31B61b2P35N2pP3PPPR1Q",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "r1b2rk1/1pqn1ppp/2P1p3/1B6/1b2P3/5N2/pP3PPP/R1Q2RK1 w - - 0 17",
  "sideToMove": "w",
  "line": [
   "c6d7",
   "c7c1",
   "f1c1",
   "c8d7",
   "b5d7"
  ],
  "sanLine": [
   "cxd7",
   "Qxc1",
   "Rfxc1",
   "Bxd7",
   "Bxd7"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c6d7",
  "bestMoveSan": "cxd7",
  "solutionMoves": [
   "c6d7",
   "f1c1",
   "b5d7"
  ],
  "replyMoves": [
   "c7c1",
   "c8d7"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "r1b2rk1/1pqn1ppp/2P1p3/1B6/1b2P3/5N2/pP3PPP/R1Q2RK1 w - - 0 17",
   "line": [
    "c6d7",
    "c7c1",
    "f1c1",
    "c8d7",
    "b5d7"
   ],
   "finalFen": "r4rk1/1p1B1ppp/4p3/8/1b2P3/5N2/pP3PPP/R1R3K1 b - - 0 19",
   "kind": "material",
   "finalSan": "Bxd7",
   "gain": 5,
   "checkedReplies": 31,
   "checkedAlternatives": 34,
   "explanation": "Bxd7 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 5 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Be2",
   "alternativeLine": [
    "Be2",
    "Rfd8",
    "Rd1",
    "Be7"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -299
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 5 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "r1b2rk1/1pqn1ppp/2P1p3/1B6/1b2P3/5N2/pP3PPP/R1Q2RK1 w - - 0 17",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "c6d7",
   "c7c1",
   "f1c1",
   "c8d7",
   "b5d7"
  ],
  "evalBefore": 336
 },
 {
  "id": "hgr_2r3k11p3p2p5n17pP3P3Q1q3P16BPR6Kb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2r3k1/1p3p2/p5n1/7p/P3P3/Q1q3P1/6BP/R6K b - - 3 36",
  "sideToMove": "b",
  "line": [
   "c3a3",
   "a1a3",
   "c8c1",
   "g2f1",
   "c1f1"
  ],
  "sanLine": [
   "Qxa3",
   "Rxa3",
   "Rc1+",
   "Bf1",
   "Rxf1+"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c3a3",
  "bestMoveSan": "Qxa3",
  "solutionMoves": [
   "c3a3",
   "c8c1",
   "c1f1"
  ],
  "replyMoves": [
   "a1a3",
   "g2f1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2r3k1/1p3p2/p5n1/7p/P3P3/Q1q3P1/6BP/R6K b - - 3 36",
   "line": [
    "c3a3",
    "a1a3",
    "c8c1",
    "g2f1",
    "c1f1"
   ],
   "finalFen": "6k1/1p3p2/p5n1/7p/P3P3/R5P1/7P/5r1K w - - 0 39",
   "kind": "material",
   "finalSan": "Rxf1+",
   "gain": 3,
   "checkedReplies": 1,
   "checkedAlternatives": 27,
   "explanation": "Rxf1+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Ne5",
   "alternativeLine": [
    "Ne5",
    "Kg2",
    "Rc2+",
    "Kg1"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 72
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2r3k1/1p3p2/p5n1/7p/P3P3/Q1q3P1/6BP/R6K b - - 3 36",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "c3a3",
   "a1a3",
   "c8c1",
   "g2f1",
   "c1f1"
  ],
  "evalBefore": 546
 },
 {
  "id": "hgr_2r3k11p3p2p5n17pP3P32q3P11Q4BP1R5Kb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "2r3k1/1p3p2/p5n1/7p/P3P3/2q3P1/1Q4BP/1R5K b - - 3 36",
  "sideToMove": "b",
  "line": [
   "c3b2",
   "b1b2",
   "c8c1",
   "g2f1",
   "c1f1"
  ],
  "sanLine": [
   "Qxb2",
   "Rxb2",
   "Rc1+",
   "Bf1",
   "Rxf1+"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c3b2",
  "bestMoveSan": "Qxb2",
  "solutionMoves": [
   "c3b2",
   "c8c1",
   "c1f1"
  ],
  "replyMoves": [
   "b1b2",
   "g2f1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "2r3k1/1p3p2/p5n1/7p/P3P3/2q3P1/1Q4BP/1R5K b - - 3 36",
   "line": [
    "c3b2",
    "b1b2",
    "c8c1",
    "g2f1",
    "c1f1"
   ],
   "finalFen": "6k1/1p3p2/p5n1/7p/P3P3/6P1/1R5P/5r1K w - - 0 39",
   "kind": "material",
   "finalSan": "Rxf1+",
   "gain": 3,
   "checkedReplies": 1,
   "checkedAlternatives": 27,
   "explanation": "Rxf1+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "h4",
   "alternativeLine": [
    "h4",
    "Kg2",
    "h3+",
    "Kf2"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 29
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win",
   "check"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 3 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "2r3k1/1p3p2/p5n1/7p/P3P3/2q3P1/1Q4BP/1R5K b - - 3 36",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "c3b2",
   "b1b2",
   "c8c1",
   "g2f1",
   "c1f1"
  ],
  "evalBefore": 571
 },
 {
  "id": "hgr_4rk23Q45b2ppp1r2p3q1N1P84R2K6R1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "4rk2/3Q4/5b2/ppp1r2p/3q1N1P/8/4R2K/6R1 w - - 4 48",
  "sideToMove": "w",
  "line": [
   "f4g6",
   "f8g8",
   "g6e5",
   "d4g1",
   "h2g1"
  ],
  "sanLine": [
   "Ng6+",
   "Kg8",
   "Nxe5+",
   "Qxg1+",
   "Kxg1"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "f4g6",
  "bestMoveSan": "Ng6+",
  "solutionMoves": [
   "f4g6",
   "g6e5",
   "h2g1"
  ],
  "replyMoves": [
   "f8g8",
   "d4g1"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "4rk2/3Q4/5b2/ppp1r2p/3q1N1P/8/4R2K/6R1 w - - 4 48",
   "line": [
    "f4g6",
    "f8g8",
    "g6e5",
    "d4g1",
    "h2g1"
   ],
   "finalFen": "4r1k1/3Q4/5b2/ppp1N2p/7P/8/4R3/6K1 b - - 0 50",
   "kind": "material",
   "finalSan": "Kxg1",
   "gain": 6,
   "checkedReplies": 20,
   "checkedAlternatives": 1,
   "explanation": "Kxg1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 6 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Kh3",
   "alternativeLine": [
    "Kh3",
    "Rxe5",
    "Rg2+",
    "Qxg2+"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -99
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 9 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "4rk2/3Q4/5b2/ppp1r2p/3q1N1P/8/4R2K/6R1 w - - 4 48",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "f4g6",
   "f8g8",
   "g6e5",
   "d4g1",
   "h2g1"
  ],
  "evalBefore": 835
 },
 {
  "id": "hgr_3rr32Qnb1ppkp6p1pb1pNq7PP4NB11P3PP14R1KR",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "3rr3/2Qnb1pp/kp6/p1pb1pNq/7P/P4NB1/1P3PP1/4R1KR w - - 4 24",
  "sideToMove": "w",
  "line": [
   "e1e7",
   "e8e7",
   "c7d8",
   "h5e8",
   "d8e8"
  ],
  "sanLine": [
   "Rxe7",
   "Rxe7",
   "Qxd8",
   "Qe8",
   "Qxe8"
  ],
  "finalType": "major_win",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e1e7",
  "bestMoveSan": "Rxe7",
  "solutionMoves": [
   "e1e7",
   "c7d8",
   "d8e8"
  ],
  "replyMoves": [
   "e8e7",
   "h5e8"
  ],
  "theme": "major_win",
  "tacticKind": "guany de dama o torre",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "3rr3/2Qnb1pp/kp6/p1pb1pNq/7P/P4NB1/1P3PP1/4R1KR w - - 4 24",
   "line": [
    "e1e7",
    "e8e7",
    "c7d8",
    "h5e8",
    "d8e8"
   ],
   "finalFen": "4Q3/3nr1pp/kp6/p1pb1pN1/7P/P4NB1/1P3PP1/6KR b - - 0 26",
   "kind": "material",
   "finalSan": "Qxe8",
   "gain": 3,
   "checkedReplies": 33,
   "checkedAlternatives": 31,
   "explanation": "Qxe8 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 3 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bc7",
   "alternativeLine": [
    "Bc7",
    "Qxd8",
    "Bxd8",
    "Re8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": 121
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 1,
     "offered": "r",
     "offerUci": "e1e7",
     "replyUci": "e8e7",
     "square": "e7",
     "loss": 2,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 308
    }
   ]
  },
  "finalMotif": "major_win",
  "finalMotifs": [
   "major_win"
  ],
  "finalMotifLabel": "guany de dama o torre",
  "finalMotifReason": "La línia captura una peça major i acaba amb 12 punts nets de material a favor.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "3rr3/2Qnb1pp/kp6/p1pb1pNq/7P/P4NB1/1P3PP1/4R1KR w - - 4 24",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "e1e7",
   "e8e7",
   "c7d8",
   "h5e8",
   "d8e8"
  ],
  "evalBefore": 309
 },
 {
  "id": "hgr_7k7p4R35P1K2B583b46r1w",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "7k/7p/4R3/5P1K/2B5/8/3b4/6r1 w - - 7 58",
  "sideToMove": "w",
  "line": [
   "e6e8",
   "h8g7",
   "e8g8",
   "g7f6",
   "g8g1"
  ],
  "sanLine": [
   "Re8+",
   "Kg7",
   "Rg8+",
   "Kf6",
   "Rxg1"
  ],
  "finalType": "skewer",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "e6e8",
  "bestMoveSan": "Re8+",
  "solutionMoves": [
   "e6e8",
   "e8g8",
   "g8g1"
  ],
  "replyMoves": [
   "h8g7",
   "g7f6"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "7k/7p/4R3/5P1K/2B5/8/3b4/6r1 w - - 7 58",
   "line": [
    "e6e8",
    "h8g7",
    "e8g8",
    "g7f6",
    "g8g1"
   ],
   "finalFen": "8/7p/5k2/5P1K/2B5/8/3b4/6R1 b - - 0 60",
   "kind": "material",
   "finalSan": "Rxg1",
   "gain": 4,
   "checkedReplies": 13,
   "checkedAlternatives": 24,
   "explanation": "Rxg1 culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Rf8+",
   "alternativeLine": [
    "Rf8+",
    "Ke5",
    "Be6",
    "Be3"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -11
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": []
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rg8+): La torre a g8 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la torre. La jugada final (Rxg1) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "7k/7p/4R3/5P1K/2B5/8/3b4/6r1 w - - 7 58",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "e6e8",
   "h8g7",
   "e8g8",
   "g7f6",
   "g8g1"
  ],
  "evalBefore": 494
 },
 {
  "id": "hgr_1k6p4NR15p2pPp1p3P1PpP32qP1Q26K12b4rb",
  "createdAt": 0,
  "updatedAt": 0,
  "source": "reserve",
  "fen": "1k6/p4NR1/5p2/pPp1p3/P1PpP3/2qP1Q2/6K1/2b4r b - - 23 52",
  "sideToMove": "b",
  "line": [
   "c3e1",
   "f3f2",
   "h1h2",
   "g2h2",
   "e1f2"
  ],
  "sanLine": [
   "Qe1",
   "Qf2",
   "Rh2+",
   "Kxh2",
   "Qxf2+"
  ],
  "finalType": "skewer",
  "difficulty": 1,
  "status": "new",
  "attempts": 0,
  "startedAt": null,
  "solvedAt": null,
  "deviceCreated": null,
  "bestMove": "c3e1",
  "bestMoveSan": "Qe1",
  "solutionMoves": [
   "c3e1",
   "h1h2",
   "e1f2"
  ],
  "replyMoves": [
   "f3f2",
   "g2h2"
  ],
  "theme": "skewer",
  "tacticKind": "enfilada",
  "playerMove": null,
  "conclusion": {
   "version": 1,
   "fen": "1k6/p4NR1/5p2/pPp1p3/P1PpP3/2qP1Q2/6K1/2b4r b - - 23 52",
   "line": [
    "c3e1",
    "f3f2",
    "h1h2",
    "g2h2",
    "e1f2"
   ],
   "finalFen": "1k6/p4NR1/5p2/pPp1p3/P1PpP3/3P4/5q1K/2b5 w - - 0 55",
   "kind": "material",
   "finalSan": "Qxf2+",
   "gain": 4,
   "checkedReplies": 3,
   "checkedAlternatives": 23,
   "explanation": "Qxf2+ culmina la combinació: el guany material ja s’ha produït i es conserven almenys 4 punts nets després de qualsevol resposta immediata legal. Stockfish confirma que la millor defensa no iguala la posició.",
   "uniqueness": "Cap altra jugada legal culmina aquest guany material ara. Stockfish també descarta una altra continuació amb avantatge decisiu.",
   "alternativeSan": "Bf4+",
   "alternativeLine": [
    "Bf4+",
    "Kg2",
    "Qd1",
    "Nd8"
   ],
   "alternativeEval": {
    "type": "cp",
    "value": -456
   },
   "minDepth": 14,
   "requestedDepth": 16,
   "sacrifices": [
    {
     "step": 2,
     "offered": "r",
     "offerUci": "h1h2",
     "replyUci": "g2h2",
     "square": "h2",
     "loss": 5,
     "kingInCheck": false,
     "checkedDefenses": 2,
     "compensationKind": "material",
     "continuationType": "cp",
     "continuationEval": 1375
    }
   ]
  },
  "finalMotif": "skewer",
  "finalMotifs": [
   "skewer",
   "major_win",
   "check"
  ],
  "finalMotifLabel": "enfilada",
  "finalMotifReason": "Segona jugada (Rh2+): La torre a h2 fa una enfilada: el rei s'ha d'apartar i deixa al descobert la dama. La jugada final (Qxf2+) en cobra el guany.",
  "origin": "engine_selfplay",
  "sourceGameId": null,
  "sourceFen": "1k6/p4NR1/5p2/pPp1p3/P1PpP3/2qP1Q2/6K1/2b4r b - - 23 52",
  "sourceMoveNumber": null,
  "adaptationNote": null,
  "difficultyPercent": null,
  "ratingEstimate": null,
  "pv": [
   "c3e1",
   "f3f2",
   "h1h2",
   "g2h2",
   "e1f2"
  ],
  "evalBefore": 674
 }
];
// <<< RESERVA <<<
    if (typeof module !== 'undefined' && module.exports) module.exports = RESERVE;
    else root.ElTaulerHieroReserve = RESERVE;
})(typeof self !== 'undefined' ? self : this);
