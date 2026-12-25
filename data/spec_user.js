// 素質の効果の入力（edit.html で作成して書き出した内容）。キー: 巡遊者の英語名 → 素質の英語名 → { txt, off, done, draft, e }。
// e は sim_pots.js の効果の形式。draft=true は下書き（原文から作った。未確認）。sim.html は、ここにある内容を、組み込みの効果の表より優先して使う。
window.SPEC_USER = {
 "Teresa": {
  "Stream: Cascade Strike": {
   "done": true,
   "draft": false,
   "e": [
    {
     "k": "mult",
     "raw": 0.16,
     "tags": [
      "main"
     ]
    },
    {
     "k": "extra",
     "group": "main",
     "name": "波の追加（飛水・爆撃）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 125
    }
   ],
   "txt": "主力スキル +16%／追加の波 125%（スキル）",
   "note": "ゲーム内の説明は 波=攻撃力の125%（Wikiは57%）。ゲーム内の値を使った。主力スキルの +16% は、技の構造の登録後に、タグ main で効く想定",
   "verified": "ゲーム内の説明文（画面）"
  },
  "Stream: True Charged Strike": {
   "done": true,
   "draft": false,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "溜め斬り1",
     "t": "skill",
     "c": 2,
     "edit": true,
     "m": 71
    },
    {
     "k": "extra",
     "group": "main",
     "name": "溜め斬り2",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 119
    },
    {
     "k": "extra",
     "group": "main",
     "name": "溜め斬り3",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 79
    }
   ],
   "txt": "主力スキルの2段目：71%×2・119%・79%（スキル）",
   "note": "遅らせて撃つと、敵の水被ダメージ +10%（6秒）の効果は、条件が重いので未反映",
   "verified": "日本語Wikiの文章（ゲーム内の画面では未確認）"
  },
  "Cordiality": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all",
     "stk": 5
    }
   ],
   "txt": "スキルダメージを与えると、全員の攻撃力 +（6秒・最大5重）",
   "verified": "確認済み"
  },
  "Magic Sword Smack": {
   "done": true,
   "e": [],
   "txt": "靭性削りの効率（火力に影響なし）"
  },
  "Muddy Engulf": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 1,
     "to": "enemy",
     "over": {
      "7": 50,
      "8": 56,
      "9": 63
     }
    }
   ],
   "txt": "スキルダメージを与えると、敵の水被ダメージ +（6秒）。靭性が壊れていない敵の値を使う",
   "verified": "確認済み",
   "note": "靭性が壊れている敵は、番号0の値"
  },
  "Stream: Cloud Ring": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "波（飛水・環雲）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 112
    }
   ],
   "txt": "魔盾を得たとき、波 112%（スキル）。回数は仮に1回"
  },
  "Stream: Drip's Overturn": {
   "done": true,
   "e": [],
   "txt": "エネルギーの付与（火力に影響なし）",
   "verified": "確認済み"
  },
  "Restarting": {
   "done": true,
   "e": [],
   "txt": "魔盾の付与（火力に影響なし）"
  },
  "Guardsman Blessing": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "arr": [
      7,
      11,
      15,
      19,
      23,
      27
     ],
     "to": "all",
     "stk": 3
    }
   ],
   "txt": "魔盾を得たとき、全員の攻撃力 +（5秒・最大3重）",
   "verified": "確認済み",
   "note": "データの数値表が空だったので、文章の値を入れた"
  },
  "Magic Sword Siphoning": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "スキルダメージ +",
   "verified": "確認済み"
  },
  "Unbreakable Bond": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all",
     "perLux": true,
     "over": {
      "7": 17,
      "8": 19,
      "9": 21
     }
    }
   ],
   "txt": "水属性の巡遊者の人数 × 全員の攻撃力 +",
   "verified": "確認済み"
  },
  "Power Strike": {
   "done": true,
   "e": [],
   "txt": "スタン（火力に影響なし）",
   "verified": "確認済み"
  },
  "Magic Shield Enhancement": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "over": {
      "8": 211,
      "9": 235
     }
    }
   ],
   "txt": "魔盾を得たとき、通常攻撃ダメージ +（8秒）",
   "verified": "確認済み"
  },
  "Wave Breaker": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "over": {
      "7": 75,
      "8": 85,
      "9": 95
     }
    }
   ],
   "note": "水属性のみ",
   "txt": "敵の水属性被ダメージ +（必殺技が当たったとき）"
  },
  "Power Unbound": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "必殺技の発動時、全員の攻撃力 +（20秒）",
   "verified": "確認済み"
  },
  "Demonic Devour": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "over": {
      "7": 172,
      "8": 194,
      "9": 217
     }
    }
   ],
   "txt": "必殺技ダメージ +（印が付いた敵）",
   "verified": "確認済み"
  },
  "Surge: Infinite": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "raw": 0.219,
     "to": "main",
     "cond": "mainSame"
    }
   ],
   "txt": "魔盾の間、水属性の主力の攻撃力 +21.9%",
   "verified": "確認済み"
  },
  "Surge: Ripple": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "波（絶流・波紋）",
     "t": "skill",
     "c": 10,
     "edit": true,
     "m": 77
    }
   ],
   "note": "60%",
   "txt": "魔盾の間、主力がダメージを与えると波 77%（スキル・支援スキルのLvで伸びる・0.5秒に1回）。回数は仮に10回"
  },
  "Isn't It Awesome!": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main",
     "cond": "mainSame"
    }
   ],
   "txt": "魔盾の間、水属性の主力の攻撃力 +",
   "verified": "確認済み"
  },
  "Hold On!": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main"
    }
   ],
   "txt": "魔盾の間、主力の攻撃力 +",
   "verified": "確認済み"
  },
  "I'll Protect You!": {
   "done": true,
   "e": [],
   "txt": "吸収量（火力に影響なし）",
   "verified": "確認済み"
  },
  "Surge: Immortality": {
   "done": true,
   "e": [],
   "txt": "水の領域の継続時間 +67%（ヒット回数の増加は、技の構造の登録後に反映）",
   "verified": "確認済み",
   "note": "領域のヒット回数が増える効果。技の構造の登録後に入力"
  },
  "Surge: Thunderbolt": {
   "done": true,
   "e": [],
   "txt": "水の領域の倍率 +44%（技の構造の登録後に反映）",
   "verified": "確認済み",
   "note": "領域のヒットの倍率が増える効果。技の構造の登録後に入力"
  },
  "Let Me Help!": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "to": "lux",
     "stk": 5,
     "over": {
      "7": 58,
      "8": 66,
      "9": 73
     }
    }
   ],
   "txt": "領域内の水属性の通常攻撃ダメージ +（毎秒・最大5重）",
   "verified": "確認済み"
  },
  "Stay Away!": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main",
     "stk": 10
    }
   ],
   "txt": "領域がダメージを与えると、主力の攻撃力 +（6秒・最大10重）／領域の間隔 −50%",
   "verified": "確認済み",
   "note": "領域の間隔の短縮（ヒット回数の増加）は、技の構造の登録後に入力"
  },
  "How About This!": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "間欠泉（決めるにゃ！）",
     "t": "skill",
     "c": 5,
     "edit": true,
     "n": 0,
     "over": {
      "8": 46.6,
      "9": 51.3
     }
    }
   ],
   "off": true,
   "note": "確率発動かつ主力の行動による",
   "txt": "領域内の水属性の主力がダメージを与えると、50%で間欠泉（スキル）。回数は仮に5回"
  },
  "Shortcut Seeker": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "水属性の巡遊者の攻撃力 +",
   "verified": "確認済み"
  },
  "Band-aid Collector": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all",
     "over": {
      "8": 57,
      "9": 64
     }
    }
   ],
   "txt": "テレサが場にいるとき、全員の攻撃力 +",
   "verified": "確認済み"
  },
  "Magic Sword Wielder": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "8": 47,
      "9": 52
     }
    }
   ],
   "txt": "テレサの攻撃力 +",
   "verified": "確認済み"
  }
 },
 "Suntide Willow": {
  "Bubble Flurry": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 1,
     "stk": 10,
     "tags": [
      "frog"
     ]
    }
   ],
   "txt": "バブル吸収ごとにフロッグのスキルダメージ +5%（最大10重＝+50%）",
   "verified": "確認済み",
   "draft": false
  },
  "Rippling Radiance": {
   "done": true,
   "txt": "バブルガンモードの間、バブルフロッグが1秒ごとに周りへ 52.3%（スキル）。ジャンプは3秒ごとなので、ジャンプ1回につき3回として計算。敵の水属性被ダメージ＋（4重）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "微震する流光",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 52.3,
     "perTag": "frogJump",
     "tagMul": 3,
     "tags": [
      "frog"
     ]
    },
    {
     "k": "taken",
     "n": 1,
     "to": "enemy",
     "stk": 4
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ）"
  },
  "Rhythmic Bubbles": {
   "done": true,
   "txt": "メガホンモードの間、バブルフロッグのジャンプの頻度 +100%（着地のダメージ2倍の回数）・バブルフロッグのスキルダメージ +50%",
   "e": [
    {
     "k": "countMul",
     "hit": "frog",
     "mul": 2
    },
    {
     "k": "Bs",
     "n": 1,
     "tags": [
      "frog"
     ]
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ）"
  },
  "Rainbow Rebound": {
   "done": true,
   "txt": "メガホンモードの間、ジャンプごとにエコーウェーブ（3回まで反響・各14.5%・スキル）。ジャンプ1回につき3回として計算。敵の全属性被ダメージ＋（8重）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "エコーウェーブ",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 14.5,
     "perTag": "frogJump",
     "tagMul": 3,
     "tags": [
      "echoWave"
     ]
    },
    {
     "k": "taken",
     "n": 2,
     "to": "all",
     "stk": 8
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ）"
  },
  "Clustered Foam": {
   "done": true,
   "txt": "バブルガンモードの間、バブルガンの射撃ごとに追加ダメージ（スキル）。水属性の味方の、バブルマークの敵への水属性ダメージ＋（付いている前提）",
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "凝りて散らず",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0,
     "perTag": "bubbleShot",
     "tags": [
      "bubbleShot"
     ]
    },
    {
     "k": "W",
     "n": 1,
     "to": "lux"
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ）"
  },
  "Enduring Bubble": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "stk": 5
    }
   ],
   "txt": "敵の水属性被ダメージ（最大5重）。ほかの被ダメージの効果とは足し算で計算（足し算か掛け算かはゲームで未確認）",
   "verified": "確認済み",
   "draft": false
  },
  "Dreamlike Illusion": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "to": "lux",
     "stk": 6
    }
   ],
   "txt": "水属性の全員のスキルダメージ（最大6重）",
   "verified": "確認済み",
   "draft": false
  },
  "Wavering Glow": {
   "done": true,
   "txt": "バブルフロッグが2回ジャンプするごとに広範囲へ追加ダメージ（スキル）。ジャンプの回数÷2 で計算。敵の全属性被ダメージ＋（4重）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "揺らめく浮光",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0,
     "perTag": "frogJump",
     "tagDiv": 2
    },
    {
     "k": "taken",
     "n": 1,
     "to": "all",
     "stk": 4
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ）"
  },
  "Foam Echo": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "selfNonEl",
     "stk": 8
    }
   ],
   "txt": "ウィローと水属性以外の味方の攻撃力（最大8重）",
   "verified": "確認済み",
   "draft": false
  },
  "Touch 'n' Bounce": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "to": "all",
     "stk": 8
    },
    {
     "k": "Bs",
     "n": 1,
     "to": "nonEl",
     "stk": 8,
     "sk": "b"
    }
   ],
   "txt": "全員のスキルダメージ（最大8重）。水属性以外の味方はさらに加算（最大8重）",
   "verified": "確認済み",
   "draft": false
  },
  "Cumulus Drift": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "フロッグがいる間、全員の攻撃力",
   "verified": "確認済み",
   "draft": false
  },
  "Singing Shores": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "回避後、ウィロー自身の攻撃力",
   "verified": "確認済み",
   "draft": false
  },
  "Ocean Wanderer": {
   "done": true,
   "e": [],
   "txt": "シールド（火力に影響しない）",
   "verified": "確認済み",
   "draft": false
  },
  "Tidal Warning": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技ダメージ",
   "verified": "確認済み",
   "draft": false
  },
  "Shore Regulation": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "必殺技の後25秒、全員の攻撃力",
   "verified": "確認済み",
   "draft": false
  },
  "Marine Justice": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "stk": 5
    }
   ],
   "txt": "敵の水属性被ダメージ（最大5重）。ほかの被ダメージの効果とは足し算で計算（足し算か掛け算かはゲームで未確認）",
   "verified": "確認済み",
   "draft": false
  },
  "Balmy Surf": {
   "done": true,
   "txt": "水属性の味方1人ごとに、チーム全体の防御貫通 +9〜34（ゲームの画面: Lv6で34。%ではない）",
   "e": [
    {
     "k": "defPen",
     "n": 0,
     "to": "all",
     "perLux": true,
     "over": {
      "7": 35,
      "8": 36,
      "9": 37
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値に合わせた（Lv7〜9も）"
  },
  "Flying Droplets": {
   "done": true,
   "txt": "メロウ状態でもラウド状態の効果を得る。メロウ状態で10回射撃するごとに水柱（スキル×3・支援スキルのLvで伸びる）。射撃の回数が分からないので1回分（回数は入力）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "水柱（飛び散るしぶき）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "m": 1190,
     "lv": "support",
     "tags": [
      "waterPillar"
     ]
    }
   ],
   "note": "2026-11-14 ゲームの文は 427%〜1088%×3（Lv1〜Lv9の範囲と見られる）。Lv10 1190% は岸を覆う激流の伸び（570÷204）と合う"
  },
  "Flooding Shore": {
   "done": true,
   "txt": "デシベル値が40以上のとき、40消費して回転しながら水柱（スキル×3・支援スキルのLvで伸びる）。1回分（回数は入力）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "水柱（岸を覆う激流）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "m": 570,
     "lv": "support",
     "tags": [
      "waterPillar"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値に合わせた（Lv7〜9も）"
  },
  "Hovering Gale": {
   "done": true,
   "txt": "スマイルパニッシュの敵に水属性の印を発動させたとき、印ダメージ（1.5秒に1回まで・1回分）。スマイルパニッシュ1つごとに、この印ダメージ＋（数は入力・既定1。ゲームでは発動させた巡遊者の攻撃力で計算されるが、ここではウィローの攻撃力で計算）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "低徊する海風",
     "t": "mark",
     "c": 1,
     "edit": true,
     "n": 0,
     "tags": [
      "hovering"
     ]
    },
    {
     "k": "mult",
     "n": 1,
     "tags": [
      "hovering"
     ],
     "stk": 12,
     "stk0": 1,
     "over": {
      "8": 10.9,
      "9": 12.2
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値に合わせた（Lv7〜9も）"
  },
  "Words Unchanged": {
   "done": true,
   "txt": "支援スキルの飛び込みもスマイルパニッシュを付与。上限が7〜12に。スマイルパニッシュ1つごとに敵の水属性被ダメージ＋（数は入力・既定1）",
   "e": [
    {
     "k": "taken",
     "n": 1,
     "to": "enemy",
     "stk": 12,
     "stk0": 1
    }
   ],
   "note": "素質の確認（2026-11-13）の値に合わせた（Lv7〜9も）"
  },
  "Eternal Tide": {
   "done": true,
   "txt": "メロウ状態の間、チーム全体の水属性ダメージ＋（メロウ状態の前提）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "to": "all"
    }
   ],
   "note": "素質の確認（2026-11-13）の値に合わせた（Lv7〜9も）"
  },
  "Rhythm Surge": {
   "done": true,
   "txt": "デシベル値が100に達すると14秒間、チーム全体の会心率 +10%",
   "e": [
    {
     "k": "critRate",
     "raw": 0.1,
     "to": "all"
    }
   ],
   "note": "素質の確認（2026-11-13）の値に合わせた（Lv7〜9も）"
  },
  "Thunderous Surf": {
   "done": true,
   "txt": "ラウド状態の間、追従バブルがソニックウェーブになりダメージ倍率 +50%。当たった敵の水属性被ダメージ +1.1%（16重）",
   "e": [
    {
     "k": "mult",
     "raw": 0.5,
     "tags": [
      "followBubble"
     ]
    },
    {
     "k": "taken",
     "raw": 0.011,
     "to": "enemy",
     "stk": 16
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ）"
  },
  "Prismatic Bubbles": {
   "done": true,
   "txt": "8回射撃するごとにブルーバブル（スキル・1回分）。9秒間チーム全体の会心率＋。50%でレッドバブルになり、主力の攻撃力＋（期待値）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "ブルーバブル",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0,
     "over": {
      "7": 187,
      "8": 211,
      "9": 236
     }
    },
    {
     "k": "critRate",
     "n": 1,
     "to": "all",
     "over": {
      "7": 21,
      "8": 22,
      "9": 23
     }
    },
    {
     "k": "atkPct",
     "n": 2,
     "to": "main",
     "prob": 0.5
    }
   ],
   "note": "素質の確認（2026-11-13）の値に合わせた（Lv7〜9も）"
  },
  "Engulfing Tide": {
   "done": true,
   "txt": "主力がバブルエリアの中にいるとき、主力の水属性ダメージ＋（中にいる前提）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "to": "main",
     "over": {
      "7": 81,
      "8": 92,
      "9": 102
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値に合わせた（Lv7〜9も）"
  },
  "Receding Echoes": {
   "done": true,
   "txt": "デシベル値を消費するたびに9秒間、チーム全体の会心ダメージ＋（16重）",
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "to": "all",
     "stk": 16,
     "over": {
      "8": 3.1,
      "9": 3.5
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値に合わせた（Lv7〜9も）"
  },
  "Prismatic Barrier": {
   "done": true,
   "txt": "主力にシールド（火力に入れない）",
   "e": [],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ）"
  },
  "Tender Seas": {
   "done": true,
   "txt": "ウィローがフィールドにいるとき、チーム全体の攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all",
     "over": {
      "7": 48,
      "8": 54,
      "9": 60
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値に合わせた（Lv7〜9も）"
  }
 },
 "Shia": {
  "Kindred Bound": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "雪兎の火力支援",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 6.4
    }
   ],
   "txt": "",
   "verified": "確認済み"
  },
  "Twin Moons": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "夜兎の支援攻撃",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 10
    }
   ],
   "txt": ""
  },
  "Bunny Torrent": {
   "done": true,
   "e": [],
   "txt": "",
   "verified": "確認済み"
  },
  "Rabbit Flip": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "アブナイウェイヴ",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 4.1
    }
   ],
   "txt": ""
  },
  "Dance of the Riptide": {
   "done": true,
   "e": [],
   "txt": "",
   "verified": "確認済み"
  },
  "Snowfall's Heartbeat": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 24
    }
   ],
   "txt": "",
   "verified": "確認済み"
  },
  "Eclipse Blast": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "",
   "verified": "確認済み"
  },
  "Flow Reversal": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "",
   "verified": "確認済み"
  },
  "Kick the Wave": {
   "done": true,
   "e": [],
   "txt": "",
   "verified": "確認済み"
  },
  "Catch the Wave": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 12
    }
   ],
   "txt": "",
   "verified": "確認済み"
  },
  "Moonfall": {
   "done": true,
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "",
   "verified": "確認済み"
  },
  "Tidal Charge": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 6
    }
   ],
   "txt": "",
   "verified": "確認済み"
  },
  "Counter Current": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 6
    }
   ],
   "txt": "",
   "verified": "確認済み"
  },
  "Howl to the Moon": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 20
    }
   ],
   "txt": "",
   "verified": "確認済み",
   "note": "中間のLvは直線補間（未確認）"
  },
  "Silent Tide": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "note": "中間のLvは直線補間（未確認）",
   "txt": "中間のLvは直線補間（未確認）"
  },
  "Wave to Oblivion": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "note": "中間のLvは直線補間（未確認）",
   "txt": "中間のLvは直線補間（未確認）"
  },
  "Phantom Step Radiance": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "光の雪兎",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 396
    }
   ],
   "txt": ""
  },
  "Rimecrystal Edge": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "スノーフォール",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 635
    },
    {
     "k": "extra",
     "group": "main",
     "name": "スノーフォール",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 396
    }
   ],
   "txt": ""
  },
  "Moonlight Overflow": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "月の夜兎",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 127
    },
    {
     "k": "W",
     "raw": 0.05,
     "stk": 10
    }
   ],
   "txt": ""
  },
  "Astral Pirouette": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "ナイトフォロー",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 129
    },
    {
     "k": "W",
     "raw": 0.05,
     "stk": 10
    }
   ],
   "txt": ""
  },
  "Subzero Dominion": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "to": "main"
    }
   ],
   "txt": "",
   "verified": "確認済み",
   "note": "中間のLvは直線補間（未確認）"
  },
  "Glacial Dash": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "note": "中間のLvは直線補間（未確認）",
   "txt": "中間のLvは直線補間（未確認）"
  },
  "Rimeheart Pulse": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 6
    }
   ],
   "note": "中間のLvは直線補間（未確認）",
   "txt": "中間のLvは直線補間（未確認）"
  },
  "Lunar Detonation": {
   "done": true,
   "e": [],
   "txt": ""
  },
  "Final Crescent": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "stk": 5
    }
   ],
   "txt": "",
   "verified": "確認済み",
   "note": "中間のLvは直線補間（未確認）"
  },
  "Lunar Combo": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "to": "main"
    }
   ],
   "txt": "",
   "verified": "確認済み",
   "note": "中間のLvは直線補間（未確認）"
  },
  "Leporine Gale": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0
    }
   ],
   "txt": "",
   "verified": "確認済み",
   "note": "中間のLvは直線補間（未確認）"
  },
  "Rabbit's Beam": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "arr": [
      5,
      7.8,
      10.6,
      13.4,
      16.2,
      19
     ],
     "stk": 2
    }
   ],
   "note": "中間のLvは直線補間（未確認）",
   "txt": "中間のLvは直線補間（未確認）"
  },
  "Hare's Pursuit": {
   "done": true,
   "e": [
    {
     "k": "W",
     "arr": [
      24,
      38.4,
      52.8,
      67.2,
      81.6,
      96
     ]
    }
   ],
   "note": "中間のLvは直線補間（未確認）",
   "txt": "中間のLvは直線補間（未確認）"
  }
 },
 "Gerie": {
  "Beyond All Control": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "raw": 0.47
    }
   ],
   "txt": "殺伐状態のとき、通常攻撃ダメージ +47%",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Avalanche of Stone": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "地を砕く円匙",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 67
    }
   ],
   "txt": "通常攻撃でダメージを与えたとき、追加で 67%（通常攻撃）",
   "note": "ゲームの画面は 67%（Wikiは33.7%）を確認（2026-10-30）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Agony Cascade": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.5
    }
   ],
   "txt": "スキルダメージ +50%",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Deeper into Sin": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 0.11,
     "tags": [
      "shovel"
     ]
    },
    {
     "k": "extra",
     "group": "support",
     "name": "重ね続けた罪",
     "t": "skill",
     "c": 2,
     "edit": true,
     "m": 120,
     "tags": [
      "shovel"
     ]
    }
   ],
   "txt": "チェーンシャベルのダメージ +11%（その攻撃だけの別枠の掛け算で計算・未実測）、支援スキル発動時に追加のチェーンシャベル 120%×2本（スキル）",
   "note": "ゲームの画面は 120%（Wikiは131%）を確認（2026-10-30）。「追加で2本」なので2回にした。+11%はヒットの倍率として計算（未実測）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Curtain Call": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 0.11,
     "tags": [
      "shovel"
     ]
    },
    {
     "k": "extra",
     "group": "support",
     "name": "終わらぬ余興",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 40,
     "tags": [
      "shovel"
     ]
    }
   ],
   "txt": "チェーンシャベルのダメージ +11%（その攻撃だけの別枠の掛け算で計算・未実測）、回収時にチェーンシャベル 40%（スキル）",
   "note": "ゲームの画面は 40%（Wikiは43.8%）を確認（2026-10-30）。+11%はヒットの倍率として計算（未実測）。回収時の本数は仮に1",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Sin-Bound Echo": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "魂の解放",
     "t": "skill",
     "c": 6,
     "edit": true,
     "m": 28,
     "tags": [
      "wave"
     ]
    },
    {
     "k": "count",
     "hit": "gMark",
     "add": 6
    }
   ],
   "txt": "支援スキル発動後6秒、1秒ごとに震動波 28%（スキル）。震動波のたびに地の印を発動（岩錐 +6回）",
   "note": "ゲームの画面は 28%（Wikiは30.7%）を確認（2026-10-30）。2026-11-18 ユーザーの観察（ナズナ主力・スグハ・グレイ。グレイは重ね続けた罪・魂の解放・痛みの伝道者6・六罪：苦痛渇望1・黄昏の威震9・緩まぬ追撃の手6・恩恵：焔の終焉1）: 印が間に合っているとき、支援スキル1回で岩錐が7回、震動波は6回（震動波の回数を 1→6 に直した）。もとの1回＋震動波6回とみて +6（チェーンシャベルでは発動しないとみた・未確認）。7回は印が間に合っているときの上限。同じ日に見た岩錐の大きな数字（ダメージ数値表示は「合算表示」）は、動画の編成 fb8SDMt（主力ナズナ・グレイ・クルニス(春探し)。みんな寝転んで Lv6・旅は道連れあり）で計算すると、206,592,097 と 125,636,501 がナズナのぬいぐるみペンギンの効果が切れていた岩錐1発（会心 201,642,500・非会心 128,516,571、差 2〜3%）と合う。何発かが重なった合計ではないとみる。163,360,351 と 78,836,716・88,050,296・95,231,287 は1発の計算と合わず、未解決（ほかの効果が切れていた・印以外の数字が混ざった、など）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Earthshaker": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 0.32,
     "tags": [
      "wave"
     ]
    }
   ],
   "txt": "震動波（支援スキルの攻撃・魂の解放）のダメージ +32%（その攻撃だけの別枠の掛け算で計算・未実測）",
   "note": "ゲームの画面で 32% を確認（2026-10-30）。範囲+40%は火力に影響しない",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Hexacalamity: Hallowed Chains": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "六罪：強制殉教",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "チェーンシャベルが命中したとき、追加ダメージ（スキル）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Hexacalamity: Grief's Toll": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "支援スキル発動から3秒、スキルダメージ +",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Hexacalamity: Tyrant's March": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "n": 0,
     "tags": [
      "shovel"
     ]
    }
   ],
   "txt": "HP70%未満の敵へのチェーンシャベルのダメージ +（その攻撃だけの別枠の掛け算で計算・未実測）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Hexacalamity: Famine": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "六罪：苦痛渇望",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "震動波が終わるとき、追加ダメージ（スキル）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Hexacalamity: Erosion": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "支援スキル中、1秒ごとにスキルダメージ +（1つ分で計算）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Hexacalamity: Death": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "n": 0,
     "tags": [
      "wave"
     ]
    }
   ],
   "txt": "震動波のダメージ +（その攻撃だけの別枠の掛け算で計算・未実測）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Anima Resonance": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "perLux": true
    }
   ],
   "txt": "地属性の味方1体につき、グレイの攻撃力 +",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Twilight's Verdict": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "stk": 4
    }
   ],
   "txt": "地の印を発動してから8秒、地属性ダメージ +（最大4重）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Twilight's Hunt": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 2
    }
   ],
   "txt": "ほかの巡遊者がスキルか必殺技を使ってから8秒、攻撃力 +（最大2重）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Emberwing's Proclamation": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    },
    {
     "k": "extra",
     "group": "ult",
     "name": "恩恵：焔の終焉",
     "t": "ult",
     "c": 2,
     "edit": true,
     "n": 1
    }
   ],
   "txt": "必殺技ダメージ +、巨大チェーンシャベル ×2本（必殺技）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Quadrifrons' Lore": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    },
    {
     "k": "Bu",
     "n": 1
    }
   ],
   "txt": "必殺技ダメージ +、地の印の発動から15秒はその敵へさらに +",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Samsara's Judgment": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0
    }
   ],
   "off": true,
   "txt": "必殺技の発動から15秒、敵がグレイから受けるダメージ +（被ダメージの足し算）。必殺技のあとの効果なので既定はオフ",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Piercing Sorrow": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "n": 0,
     "tags": [
      "cage"
     ]
    }
   ],
   "txt": "鉄の牢獄のダメージ +（その攻撃だけの別枠の掛け算で計算・未実測）",
   "note": "持続時間+50%（ヒット回数）は未反映",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Slanderous Strike": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "n": 0
    }
   ],
   "off": true,
   "txt": "移動速度が下がった敵（鉄の牢獄で繋がれた敵）へのダメージ +（その攻撃だけの別枠の掛け算で計算・未実測）。条件付きなので既定はオフ",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Everyone's Invited": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "n": 0,
     "tags": [
      "cage"
     ]
    }
   ],
   "txt": "鉄の牢獄のダメージ +（その攻撃だけの別枠の掛け算で計算・未実測）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Shared Sensation": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "perLux": true
    }
   ],
   "txt": "地属性の味方1体につき、グレイの攻撃力 +",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Shadow Law": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 2
    }
   ],
   "txt": "ほかの巡遊者の支援スキル発動から10秒、スキルダメージ +（最大2重）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Hunt is On": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "回避のあと8秒、攻撃力 +",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "No Safeword": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "note": "ブレイク中の敵への効果は、別に入れられるようにするとよい（ユーザー）",
   "txt": "通常攻撃ダメージ +（ブレイク中の敵へのさらに + は未反映）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Delight in Ruin": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 6
    }
   ],
   "txt": "通常攻撃のダメージを与えてから8秒、攻撃力 +（最大6重）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Lingering Hunger": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "通常攻撃ダメージ +",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  },
  "Endless Throes": {
   "done": true,
   "e": [],
   "off": true,
   "txt": "鉄の牢獄で繋がれたほかの敵に 155%（スキル）。敵が1体では発動しないので計算しない",
   "note": "ゲームの画面は 155%（Wikiは127%）を確認（2026-10-30）",
   "verified": "確認済み",
   "checked": "2026-10-30 ゲームの画面と数字を確認"
  }
 },
 "Otoha": {
  "Cycle of Four Seasons": {
   "done": true,
   "txt": "通常攻撃のあと5秒、通常攻撃ダメージ＋・必殺技ダメージ＋（10重）",
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "stk": 10
    },
    {
     "k": "Bu",
     "n": 1,
     "stk": 10
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Ripple of Shadow": {
   "done": true,
   "txt": "催涙雨の前進で轟撃10回（スキル・支援スキルのLvで伸びる）。2回当たる確率は1%から1回ごとに+5%（10回の平均23.5%を期待値で入れる）。催涙雨・轟撃の防御貫通 +100。スキルダメージ +13%",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "轟撃（瞑き浮き波）",
     "t": "skill",
     "c": 10,
     "edit": true,
     "m": 82,
     "lv": "support",
     "tags": [
      "bombard"
     ]
    },
    {
     "k": "extra",
     "group": "support",
     "name": "轟撃の2回目（確率）",
     "t": "skill",
     "c": 10,
     "edit": true,
     "m": 82,
     "lv": "support",
     "prob": 0.235,
     "tags": [
      "bombard"
     ]
    },
    {
     "k": "defPen",
     "raw": 100,
     "flat": true,
     "tags": [
      "tearRain",
      "bombard"
     ]
    },
    {
     "k": "Bs",
     "raw": 0.13
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Evening Rain": {
   "done": true,
   "txt": "全員が闇属性のとき、催涙雨がもう1つ（スキル・支援スキルのLvで伸びる。1回分）。闇属性の印か暗鎖の付いた敵に、催涙雨・轟撃の防御貫通 +100（付いている前提）。スキルダメージ +13%",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "催涙雨（衣濡らす暮雨）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 328,
     "lv": "support",
     "cond": "allLux",
     "tags": [
      "tearRain"
     ]
    },
    {
     "k": "defPen",
     "raw": 100,
     "flat": true,
     "tags": [
      "tearRain",
      "bombard"
     ]
    },
    {
     "k": "Bs",
     "raw": 0.13
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Devouring Shadow": {
   "done": true,
   "txt": "闇属性が3人のとき、闇属性の全員に 闇属性ダメージ＋・防御貫通＋",
   "e": [
    {
     "k": "W",
     "n": 0,
     "to": "lux",
     "cond": "allLux"
    },
    {
     "k": "defPen",
     "n": 1,
     "to": "lux",
     "cond": "allLux"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Subtle Tremor": {
   "done": true,
   "txt": "主力スキルの射撃で天誅を3回（必殺技ダメージ・主力スキルのLvで伸びる）。必殺技のクールタイム短縮・SPは火力に入れない",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "天誅（徒花）",
     "t": "ult",
     "c": 3,
     "edit": true,
     "m": 61.5,
     "lv": "main",
     "tags": [
      "doomfall"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Hymn of Gloom": {
   "done": true,
   "txt": "主力スキルの移動後にシールド（5秒）。シールドの間、1秒ごとに天誅（必殺技ダメージ・主力スキルのLvで伸びる）。5秒で5回として計算（回数は入力）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "天誅（陰翳礼賛）",
     "t": "ult",
     "c": 5,
     "edit": true,
     "m": 61.5,
     "lv": "main",
     "tags": [
      "doomfall"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Umbral Depth": {
   "done": true,
   "txt": "通常攻撃が5回当たるごとに天誅（必殺技ダメージ。2秒に1回まで）。通常攻撃の当たる回数÷5 で計算",
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "天誅（仄かな闇）",
     "t": "ult",
     "c": 1,
     "edit": true,
     "n": 0,
     "perTag": "basic",
     "tagDiv": 5,
     "tags": [
      "doomfall"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Shadow Soulknell": {
   "done": true,
   "txt": "主力スキルのあと8秒、闇属性ダメージ＋（攻撃速度は火力に入れない）",
   "e": [
    {
     "k": "W",
     "n": 1,
     "over": {
      "7": 41,
      "8": 46,
      "9": 51
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Solemn Echo": {
   "done": true,
   "txt": "主力スキルの弾丸が2回多く反射する（射撃が2回多く当たる）",
   "e": [
    {
     "k": "count",
     "hit": "mShot",
     "add": 2
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Petal-Shower Grace": {
   "done": true,
   "txt": "主力スキルの弾丸の爆発で小さい弾丸8発（スキル・主力スキルのLvで伸びる）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "散華の小さい弾丸",
     "t": "skill",
     "c": 8,
     "edit": true,
     "m": 34.7,
     "lv": "main",
     "tags": [
      "sange"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Twilight Gleam": {
   "done": true,
   "txt": "主力スキルの使用回数+1（回数は入力）。主力スキルのあと5秒、闇属性ダメージ＋（2重）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "stk": 2,
     "over": {
      "7": 35,
      "8": 39,
      "9": 44
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Duskfall": {
   "done": true,
   "txt": "暗鎖の付いた敵への主力スキルのダメージ＋（暗鎖が付いている前提）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "grp": "main"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Fading Candle Flame": {
   "done": true,
   "txt": "主力スキルの移動中は無敵（火力に入れない）。攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "9": 70
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Shadow Blossom": {
   "done": true,
   "txt": "闇属性の印を発動させたあと4秒、闇属性ダメージ＋（2重）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "stk": 2,
     "over": {
      "7": 35,
      "8": 39,
      "9": 44
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Bewitching Phantom": {
   "done": true,
   "txt": "回避+1。回避のあと4秒、攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Night Tide Rush": {
   "done": true,
   "txt": "必殺技で闇属性の印を発動できる（印のダメージは入れない）。攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "9": 70
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Blossom-Eroded Abyss": {
   "done": true,
   "txt": "花の傘が敵を引き寄せる（火力に入れない）。闇属性ダメージ＋",
   "e": [
    {
     "k": "W",
     "n": 0,
     "over": {
      "9": 70
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Ultimate Darkness": {
   "done": true,
   "txt": "暗鎖の付いた敵への必殺技（花の傘）のダメージ＋（暗鎖が付いている前提。天誅には入れない）",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "tags": [
      "parasol"
     ],
     "over": {
      "7": 147,
      "8": 166,
      "9": 185
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Moonlit Edge": {
   "done": true,
   "txt": "必殺技のあと30秒、攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "9": 70
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Lonely Twin Shadows": {
   "done": true,
   "txt": "狐火が11秒に（0.5秒ごとなので22回）。必殺技ダメージ +32.2%・必殺技の会心率 +5%（クールタイム短縮・SPは火力に入れない）",
   "e": [
    {
     "k": "count",
     "hit": "sFox",
     "add": 10
    },
    {
     "k": "Bu",
     "raw": 0.322
    },
    {
     "k": "critRate",
     "raw": 0.05,
     "ht": "ult"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Night-Walker": {
   "done": true,
   "txt": "闇属性の主力が狐火の敵に当てると天誅（必殺技ダメージ・支援スキルのLvで伸びる。1秒に1回まで）。狐火の6秒間に1秒1回として6回（回数は入力）。必殺技ダメージ +14%・必殺技の会心率 +10%",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "天誅（暗夜行路）",
     "t": "ult",
     "c": 6,
     "edit": true,
     "m": 306,
     "lv": "support",
     "tags": [
      "doomfall"
     ]
    },
    {
     "k": "Bu",
     "raw": 0.14
    },
    {
     "k": "critRate",
     "raw": 0.1,
     "ht": "ult"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Solitary Lantern": {
   "done": true,
   "txt": "必殺技ダメージを与えたとき80%の確率で射撃3回（必殺技ダメージ。2秒に1回まで。必殺技1回につき1回として期待値）。必殺技の会心率＋",
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "射撃（揺るる狐灯）",
     "t": "ult",
     "c": 3,
     "edit": true,
     "n": 0,
     "prob": 0.8,
     "over": {
      "8": 317,
      "9": 354
     }
    },
    {
     "k": "critRate",
     "n": 1,
     "ht": "ult",
     "over": {
      "7": 30,
      "8": 30,
      "9": 30
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Without A Trace": {
   "done": true,
   "txt": "支援スキルのクールタイム中、必殺技ダメージ＋（クールタイム中の前提）",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "over": {
      "8": 198,
      "9": 221
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Hollow Steps": {
   "done": true,
   "txt": "闇属性の味方が主力スキル・支援スキルを使ったあと6.5秒、必殺技の会心率＋・会心ダメージ＋（5重）",
   "e": [
    {
     "k": "critRate",
     "n": 0,
     "ht": "ult",
     "stk": 5,
     "over": {
      "7": 3.2,
      "8": 3.4,
      "9": 3.6
     }
    },
    {
     "k": "critDmg",
     "n": 1,
     "ht": "ult",
     "stk": 5
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Rain-Woven Sorrow": {
   "done": true,
   "txt": "催涙雨が遅くなる（当たる回数の増え方は不明なので入れない）。催涙雨・轟撃のスキルダメージ＋",
   "e": [
    {
     "k": "Bs",
     "n": 1,
     "tags": [
      "tearRain",
      "bombard"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Inevitable End": {
   "done": true,
   "txt": "催涙雨・轟撃のエリート以上の敵への闇属性ダメージ＋（ボスはエリート以上）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "tags": [
      "tearRain",
      "bombard"
     ],
     "over": {
      "7": 64,
      "8": 72,
      "9": 80
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Bone-Chilling Rain": {
   "done": true,
   "txt": "催涙雨・轟撃が当たったあと4秒、敵の闇属性被ダメージ＋（20重）",
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "stk": 20
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Murmur of Annihilation": {
   "done": true,
   "txt": "闇属性の人数×（闇属性の全員の闇属性ダメージ＋）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "perLux": true,
     "to": "lux"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Silent Knell": {
   "done": true,
   "txt": "必殺技で闇属性の印：暗影を付与できる（印のダメージは入れない）。攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  }
 },
 "Karin": {
  "Dark Shackle Detonation": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "チェインバースト",
     "t": "basic",
     "c": 1,
     "edit": true,
     "n": 0
    },
    {
     "k": "Bb",
     "n": 1
    }
   ],
   "txt": "デスデスが消えるとき範囲に追加ダメージ（通常攻撃）、そのあと8秒間 通常攻撃ダメージ＋",
   "note": "2026-11-03 文と入力の種類の点検で直した（数値はWiki・画面では未確認）／2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Predator's Vortex": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "魚群の渦（フィッシュネート）",
     "t": "ult",
     "c": 7,
     "edit": true,
     "m": 108,
     "lv": "main"
    },
    {
     "k": "critRate",
     "raw": 0.12,
     "ht": "ult"
    }
   ],
   "txt": "サメ大将の攻撃で魚群の渦 108%×7（必殺技ダメージ・主力スキルのLvで伸びる。1.5秒に1回）。主力スキル1回につき仮に1回（回数は入力）／暗灼の敵への必殺技の会心率＋12%（付いている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。下書きは渦のダメージを入れていなかった"
  },
  "Shark Ambush": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "飛びかかり（シャークアタック）",
     "t": "ult",
     "c": 2,
     "edit": true,
     "m": 535,
     "lv": "main"
    },
    {
     "k": "critRate",
     "raw": 0.18,
     "ht": "ult"
    }
   ],
   "txt": "主力スキルから8秒間サメ大将が付いてきて、ときどき飛びかかる 535%（必殺技ダメージ・主力スキルのLvで伸びる）。仮に2回（回数は入力）／必殺技の会心率＋18%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Scatter Shot": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "曲射（スキャッター）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 72,
     "lv": "main"
    },
    {
     "k": "Bb",
     "raw": 0.15
    },
    {
     "k": "atkPct",
     "raw": 0.12
    }
   ],
   "txt": "デスデスの敵への通常攻撃で曲射 72%（通常攻撃・主力スキルのLvで伸びる。通常攻撃1回につき1回）／デスデスの敵がいる間、攻撃力＋12%・通常攻撃ダメージ＋15%（イカ墨弾が増える分は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Hunting Dark Shackle": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "鎖（チェインハント）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 485,
     "lv": "main"
    },
    {
     "k": "Bb",
     "raw": 0.12
    },
    {
     "k": "atkPct",
     "raw": 0.15
    }
   ],
   "txt": "鎖に触れた敵へ1秒ごとに 485%（通常攻撃・主力スキルのLvで伸びる）。回数が分からないので仮に1回（回数は入力）／デスデスを付けてから7秒間、攻撃力＋15%・通常攻撃ダメージ＋12%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は日本語Wikiの数値をスキルLv10の値とみなし（英語のデータの値との比がスキルの伸び方とほぼ同じ）、スキルLvで伸ばす（推定）"
  },
  "Crashing Wave": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "尻尾の追撃（タイダルバースト）",
     "t": "ult",
     "c": 2,
     "edit": true,
     "n": 0
    },
    {
     "k": "critRate",
     "n": 1,
     "ht": "ult"
    }
   ],
   "txt": "必殺技ダメージ5回ごとにサメ大将の尻尾の追撃（必殺技ダメージ・2秒に1回）。必殺技1回につき仮に2回（回数は入力）／必殺技の会心率＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Twin Predator": {
   "done": true,
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "ht": "ult"
    }
   ],
   "txt": "サメ大将のダメージから5秒間、カリンの必殺技の会心ダメージ＋（闇属性のバランサーの味方の分は、バランサーだけを選べないので計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Hunter's Command": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "n": 0,
     "cond": "allLux",
     "tags": [
      "ult"
     ]
    }
   ],
   "txt": "チームの3人とも闇属性のとき、サメ大将の暗灼の敵へのダメージ倍率＋（付いている扱い）。必殺技ダメージの攻撃に別枠でかけた",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "High-Threat Target": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "n": 0,
     "cond": "allLux",
     "tags": [
      "basic"
     ]
    }
   ],
   "txt": "チームの3人とも闇属性で主力スキルのクールタイム中、通常攻撃の暗灼の敵へのダメージ倍率＋（どちらも満たしている扱い）。通常攻撃に別枠でかけた",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Hunting Suppression": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "stk": 3
    }
   ],
   "txt": "デスデスの敵に闇属性の印を発動してから5秒間、通常攻撃ダメージ＋（最大3重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Aura of Unity": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "perLux": true
    },
    {
     "k": "W",
     "n": 1,
     "to": "lux",
     "perLux": true
    }
   ],
   "txt": "チームの闇属性の巡遊者1人ごとに、カリンの闇属性ダメージ＋、さらに闇属性の味方全員の闇属性ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは闇属性の味方に1人分だけかけていた"
  },
  "Confidence Booster": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 2
    }
   ],
   "txt": "闇属性の印を発動してから5秒間、攻撃力%（最大2重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Pursuit of the Shadow": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "回避から3秒間、攻撃力%（回避の回数は火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Unyielding Spirit": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "tags": [
      "ult"
     ]
    },
    {
     "k": "atkPct",
     "n": 1
    }
   ],
   "txt": "必殺技の、エリート以上の敵への闇属性ダメージ＋／攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは全部の攻撃に闇属性ダメージをかけていた"
  },
  "Deep-Sea Conflict": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "泡（ディープシー）",
     "t": "ult",
     "c": 3,
     "edit": true,
     "n": 1
    },
    {
     "k": "Bu",
     "n": 2
    }
   ],
   "txt": "必殺技の間、泡（1〜3つ）を出し続けて必殺技ダメージ。回数が分からないので仮に3回（回数は入力）／必殺技ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Self-Transcend": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    },
    {
     "k": "Bb",
     "n": 1
    }
   ],
   "txt": "必殺技から30秒間、攻撃力%／通常攻撃ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Shark's Phantom": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "支援スキルのサメ大将が丸呑みを続けて行う。回数が分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Dark Bite Mark": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "噛み跡の爆発（ダークバイト）",
     "t": "ult",
     "c": 1,
     "edit": true,
     "m": 422,
     "lv": "support"
    }
   ],
   "txt": "支援スキルのサメ大将が噛み跡を付け、もう一度当てると爆発 422%（必殺技ダメージ・支援スキルのLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Tidal Lash": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "追加の鎖（ハニーウィップ）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 137,
     "lv": "support"
    }
   ],
   "txt": "支援スキルで振り回す鎖が増え、追加の鎖 137%（スキル・支援スキルのLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Undercurrent Blast": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "爆発（アンダーサージ）",
     "t": "skill",
     "c": 4,
     "edit": true,
     "m": 295,
     "lv": "support"
    }
   ],
   "txt": "支援スキルの鎖が当たると爆発 295%（スキル・支援スキルのLvで伸びる。1振りで4回まで）。4回で計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Ocean Aftershock": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "泡の爆発（アフターショック）",
     "t": "ult",
     "c": 3,
     "edit": true,
     "n": 0
    },
    {
     "k": "Bu",
     "n": 1,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルのサメ大将の通り道で泡の爆発（必殺技ダメージ）。仮に3回（回数は入力）／サメ大将の必殺技ダメージ＋（支援スキルのサメ大将にかけた）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは必殺技ダメージ＋をカリンの必殺技にもかけていた"
  },
  "Pack Pursuit": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 7,
     "stk0": 5
    }
   ],
   "txt": "支援スキルのサメ大将が当たるたび5秒間 攻撃力%（最大7重。支援スキルの5ヒットから既定は5重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Apex Dominance": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルのサメ大将の、エリート以下の敵への必殺技ダメージ＋（エリート以下の扱い。首領には効かない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きはカリンの必殺技にもかけていた"
  },
  "Surging Rhythm": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 9,
     "stk0": 4,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの鎖が当たるたび2秒間、そのあとの鎖のスキルダメージ＋（最大9重。鎖の4ヒットから既定は4重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Undercurrent Surge": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 5,
     "stk0": 2
    }
   ],
   "txt": "闇属性の味方が主力スキルか支援スキルを使うたび12秒間、カリンの攻撃力%（最大5重。既定は仮に2重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは闇属性の味方にかけていた"
  },
  "Against the Tide": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの鎖の、エリート以上の敵へのスキルダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Awkward Inspiration": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "闇属性の味方の攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Competitive Spirit": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0
    }
   ],
   "txt": "支援スキルから15秒間、闇属性ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Moonlit Bond": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "perLux": true
    }
   ],
   "txt": "チームの闇属性の巡遊者1人ごとに、カリンの闇属性ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは闇属性の味方全員に1人分かけていたので、カリン本人に人数分かけるように直した"
  }
 },
 "Firenze": {
  "Nimble Step": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "しなやかステップ",
     "t": "skill",
     "c": 14,
     "edit": true,
     "m": 188,
     "lv": "main"
    },
    {
     "k": "Bs",
     "raw": 0.05
    }
   ],
   "txt": "主力スキルで6回当てると7秒間の領域。0.5秒ごとに 188%（スキル・主力スキルのLvで伸びる。14回で計算）、領域の中でスキルダメージ＋5%",
   "note": "2026-11-03 文と入力の種類の点検で直した（数値はWiki・画面では未確認）／2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。今までは1回で計算していた"
  },
  "Step Kicking": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "タップステップ",
     "t": "skill",
     "c": 3,
     "edit": true,
     "m": 152,
     "lv": "main"
    }
   ],
   "txt": "主力スキルで範囲に追加 152%×3（スキル・主力スキルのLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。自動の下書きは「火力に影響しない」としていた"
  },
  "Phantom Waltz": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "5秒ごとにシャドウサーヴァントを1体、主力スキルで1体多く召喚。サーヴァントの数でダメージがどう変わるか分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Shadow Step": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "サーヴァントの自爆（重ね影のステップ）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 327,
     "lv": "main",
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "シャドウサーヴァントが消えるとき自爆 327%（従者ダメージ・主力スキルのLvで伸びる）。仮に1体ぶん（回数は入力）。上限が増える分は計算に入れていない",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "High Risk": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "追加（冴えわたる采配）",
     "t": "skill",
     "c": 2,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "スキルダメージのたび40%（暗灼の敵には80%）で追加のスキルダメージ（1秒に2回まで）。主力スキル1回につき仮に2回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Dark Pirouette": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "闇属性の印を発動してから3秒間、攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Flash Break": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 3
    }
   ],
   "txt": "通常攻撃のたび5秒間 スキルダメージ＋（最大3重・主力スキルでリセット）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Extended Shift": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 1,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "シャドウサーヴァントが長くいて、従者ダメージ＋（長くいる分は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。シャドウサーヴァントの従者ダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）。自動の下書きは「火力に影響しない」としていた"
  },
  "Accurate Coincidence": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "主力スキルのあとの通常攻撃がすぐ4撃目になる（計算に入れていない）。シャドウサーヴァントの従者ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。シャドウサーヴァントの従者ダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）"
  },
  "Gloomy Veil": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0
    }
   ],
   "txt": "シャドウサーヴァントの上限＋1（計算に入れていない）、闇属性ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Hunting Command": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "perLux": true
    }
   ],
   "txt": "チームの闇属性の巡遊者1人ごとに、フィレンの闇属性ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは闇属性の味方全員に1人分かけていたので、フィレン本人に人数分かけるように直した"
  },
  "Announcement Time": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "回避から6秒間、攻撃力%（回避の回数は火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Clone Trick": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "シャドウサーヴァントの従者ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。シャドウサーヴァントの従者ダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）"
  },
  "Instant Liquidation": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 5,
     "stk0": 2
    }
   ],
   "txt": "必殺技でシャドウサーヴァントを吸収し、1体ごとに必殺技ダメージ＋（最大5重。既定は仮に2体・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Instant Peak": {
   "done": true,
   "e": [
    {
     "k": "critRate",
     "n": 0,
     "ht": "ult"
    }
   ],
   "txt": "ダメージを与えてから5秒間、必殺技の会心率＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Place Your Bets": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 10,
     "stk0": 3
    }
   ],
   "txt": "闇属性の印を発動してから20秒間、必殺技ダメージ＋（最大10重・必殺技でリセット。既定は仮に3重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Shadow Nail": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "暗黒の鋲",
     "t": "skill",
     "c": 6,
     "edit": true,
     "m": 96,
     "lv": "support"
    }
   ],
   "txt": "杖を突き立て、6秒間1秒ごとに 96%（スキル・支援スキルのLvで伸びる）。6回で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。下書きは1回だった"
  },
  "Shadow Flicker": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "杖の爆発（影燃ゆる灯）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 302,
     "lv": "support"
    }
   ],
   "txt": "杖が消えるとき爆発 302%（スキル・支援スキルのLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。自動の下書きは「火力に影響しない」としていた"
  },
  "Twin Shadow": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "支援スキルのシャドウサーヴァントが2体増える。元の数が分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Shadownight Descendant": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "支援スキルのシャドウサーヴァントが5秒長くいる。攻撃の回数がどう変わるか分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Drinking Party": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "杖のダメージ＋（クールタイム短縮は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。杖は支援スキルのヒットとして扱った。自動の下書きは計算に入れていなかった"
  },
  "Typical Case": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "杖の、暗灼の敵への闇属性ダメージ＋（付いている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きはフィレンの全部の攻撃にかけていた"
  },
  "Joyous Whip": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 3
    }
   ],
   "txt": "杖が当たるたび10秒間 攻撃力%（最大3重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Step Sync": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "シャドウサーヴァントの従者ダメージ＋（突進の間隔の短縮は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。シャドウサーヴァントの従者ダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）。自動の下書きは「火力に影響しない」としていた"
  },
  "Flexible Operation": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 6,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "シャドウサーヴァントが当たるたび、サーヴァントの従者ダメージ＋（最大6重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。シャドウサーヴァントの従者ダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）。自動の下書きは「火力に影響しない」としていた"
  },
  "Dark Resurgence": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "サーヴァントの自爆（暗滅のうねり）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "シャドウサーヴァントが消えるとき自爆（従者ダメージ）。仮に1体ぶん（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Special Care": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "闇属性の味方の闇属性ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは属性に関係なく全員にかけていた"
  },
  "Shadow Waltz": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "シャドウサーヴァントの従者ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。シャドウサーヴァントの従者ダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）"
  },
  "Prime Stance": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Nazuna": {
  "Small Force": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "raw": 0.1,
     "to": "enemy",
     "el": "地",
     "stk": 5
    }
   ],
   "txt": "ぬいぐるみペンギンが当たった敵の地属性被ダメージ +10%（最大5重）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "（画面の確認 2026-10-29）"
  },
  "Wobble Dance": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "ダンス（みんなで踊ろう）",
     "t": "skill",
     "c": 11,
     "edit": true,
     "m": 4.6,
     "lv": "main",
     "tags": [
      "penguin"
     ]
    }
   ],
   "txt": "ぬいぐるみペンギンのダンス 4.6%×11（スキル・主力スキルのLvで伸びる）。回復は火力に影響しない",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きは「火力に影響しない」になっていたのを直した。ダメージの種類は文に無いので、主力スキルと同じスキルダメージにした（画面の確認 2026-10-29）"
  },
  "Cuddle of Terror": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "penguin"
     ]
    }
   ],
   "txt": "ぬいぐるみペンギンのダメージ＋（スキルダメージの加算として計算。移動の終わりに飛び込む動きは火力に影響しない）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "「ダメージが増加」をスキルダメージの加算にした（未実測）。下書きは分類できていなかった（画面の確認 2026-11-06）"
  },
  "Cutie's Rally": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "ぬいぐるみペンギンがいる間、全員の攻撃力%",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Beat Maestro": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 3
    }
   ],
   "txt": "矢の装填から5秒、ナズナのスキルダメージ＋（最大3重）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Roll the Dice": {
   "done": true,
   "e": [],
   "txt": "通常攻撃で30%の確率（主力スキルのCT中は50%）で、矢2本を使って3本撃つ（計算に未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "矢の本数が増える効果は、通常攻撃の回数の決め方がないので入れていない（画面の確認 2026-11-06）"
  },
  "Graceful Turn": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "回転射撃（くるっと回って）",
     "t": "basic",
     "c": 6,
     "edit": true,
     "m": 19.8,
     "lv": "basic"
    },
    {
     "k": "atkPct",
     "raw": 0.1,
     "to": "all"
    }
   ],
   "txt": "矢の装填のとき、回転射撃 19.8%×6本（通常・通常攻撃のLvで伸びる）／装填から4秒、全員の攻撃力 +10%",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の値 14.4%（通常攻撃Lv6のときの値。Lv10は19.8%）・10%。回数は装填1回分（画面の確認 2026-11-06）"
  },
  "Clean Sweep": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "幸運のたまご",
     "t": "basic",
     "c": 0.2,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "通常攻撃のとき20%の確率で、幸運のたまご 21.5〜86%（通常）。回数は通常攻撃1回につき0.2回",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きは主力スキルに付けていたのを、通常攻撃に直した（画面の確認 2026-11-06）"
  },
  "Fill the Gap": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 5,
     "to": "sup"
    }
   ],
   "txt": "矢の装填から6秒、支援の2人のスキルダメージ＋（最大5重）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きはナズナ自身に付けていたのを、支援の巡遊者に直した（画面の確認 2026-11-06）"
  },
  "Focus Fire": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "主力スキルのCT中、全員の攻撃力%",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Swiftstep": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "回避から2秒、全員の攻撃力%（回避の回数+1は火力に影響しない）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Wily Wonder": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "主力スキルから5秒、地属性の全員の地属性ダメージ＋",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "「チーム全体の地属性ダメージ」なので、地属性の巡遊者に付けた（画面の確認 2026-11-06）"
  },
  "Operation: Pandemonium": {
   "done": true,
   "e": [
    {
     "k": "critRate",
     "n": 0,
     "to": "all",
     "ht": "skill"
    }
   ],
   "txt": "必殺技から15秒、全員のスキル会心率＋",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Balloonado": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技ダメージ＋（敵を引き寄せる効果は火力に影響しない）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Rocket Cart": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "地",
     "stk": 5
    }
   ],
   "txt": "必殺技が当たると30%の確率で、敵の地属性被ダメージ＋（最大5重）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Bold Assertion": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "raw": 1.133,
     "to": "all"
    },
    {
     "k": "count",
     "hit": "sStatue",
     "add": 3
    }
   ],
   "txt": "ペンギンのキスが強化され、3.5秒 全員の攻撃力 +113.3%／ペンギン像の攻撃が10回（+3回）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Feel the Beat": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "raw": 0.05,
     "to": "enemy",
     "el": "地",
     "stk": 5
    }
   ],
   "txt": "ペンギン像が当たった敵の地属性被ダメージ +5%（最大5重）。ペンギンの出る確率の上昇は未反映",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Jubilant Spin": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "to": "main"
    }
   ],
   "txt": "ペンギン像のとき、7秒 主力のスキルダメージ＋（ナズナの掃射1回の追加は未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Feather Frenzy": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "ペンギンショー（掃射の追加）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "掃射のとき、ペンギンがハートより多ければ 2.98〜11.9%（スキル）を追加",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きは「火力に影響しない」になっていたのを直した。ダメージの種類は文に無いのでスキルにした（画面の確認 2026-11-06）"
  },
  "Twinkle Toss": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "自爆（あの星に敬礼！）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "ペンギン像が消えるとき自爆 30〜122%（スキル）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きは「火力に影響しない」になっていたのを直した。ダメージの種類は文に無いのでスキルにした（画面の確認 2026-11-06）"
  },
  "Arrow of Affection": {
   "done": true,
   "e": [
    {
     "k": "count",
     "hit": "sHeart",
     "add": 1
    }
   ],
   "txt": "ハートアローが1回跳ね渡る（+1回）。ハートの出る確率の上昇は未反映",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Sweetheart Bloom": {
   "done": true,
   "e": [
    {
     "k": "W",
     "raw": 0.32,
     "to": "lux"
    }
   ],
   "txt": "愛のキスが強化され、3.5秒 地属性の全員の地属性ダメージ +32%（2次爆発は倍率が分からないので未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の値 32%（Wikiは57%）。スキルLvの伸び方とは合わないので、画面の値をそのまま入れた（画面の確認 2026-11-06）"
  },
  "Rain of Passion": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "to": "main"
    }
   ],
   "txt": "ハートアローのあと7秒、主力の地属性ダメージ＋（ナズナの掃射1回の追加は未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Love's True Strike": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "地"
    }
   ],
   "txt": "ハートがペンギンより多いときの掃射で、敵の地属性被ダメージ＋（7秒）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Honeyed Arrow": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "sweep",
      "heart"
     ]
    }
   ],
   "txt": "掃射とハートアローのダメージ＋（スキルダメージの加算として計算）。回復の上昇は火力に影響しない",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きは分類できていなかった（画面の確認 2026-11-06）"
  },
  "Lucky Drop": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "ナズナがいる間、地属性の全員の地属性ダメージ＋",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Progressive Jackpot": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 3
    }
   ],
   "txt": "スロットから7秒、ナズナの攻撃力%（最大3重）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Double Delight": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "スロットが続けて全部ペンギンか全部ハートのとき、10秒 地属性の全員の地属性ダメージ＋",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "「チーム全体の地属性ダメージ」なので、地属性の巡遊者に付けた（画面の確認 2026-11-06）"
  }
 },
 "Chitose": {
  "Serpent's Glide": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "騰蛇（蛟龍の型）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 52.9,
     "tags": [
      "serpent"
     ]
    }
   ],
   "txt": "主力スキルの後、通常攻撃で騰蛇 52.9%（通常）。騰蛇は水の印を発動できる（印は未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の文は、Wikiの文の末尾に「生成した騰蛇は水属性の印を発動させることができる。」が付く。回数は仮に通常攻撃1回につき1回（画面の確認 2026-11-05）"
  },
  "Mirror Blade": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 0.6,
     "tags": [
      "basic"
     ]
    }
   ],
   "txt": "主力スキルの後12秒、通常攻撃のときに60%のダメージ倍率の鏡影が通常攻撃をする（通常攻撃の倍率 ×1.6 として計算）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の文: 主力スキル発動後、12秒間、通常攻撃時にチトセの60%のダメージ倍率を持つ鏡影を生成し、鏡影が通常攻撃を行う。この間、中断耐性が上昇（Wikiは「攻撃力の60%」）。鏡影が同じ通常攻撃をする扱いは未実測（画面の確認 2026-11-05）"
  },
  "Aqueous Phantasm": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "追加の騰蛇（蛟龍の尾）",
     "t": "basic",
     "c": 2,
     "edit": true,
     "n": 0,
     "tags": [
      "serpent"
     ],
     "over": {
      "9": 215
     }
    }
   ],
   "txt": "騰蛇が当たると、追加の騰蛇 37〜148%×2（通常）。3秒ごと・3回まで。騰蛇は水の印を発動できる（印は未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の値 Lv1=37%・Lv6=148%、それぞれ×2（画面の確認 2026-11-05）"
  },
  "Tremble and Fall": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "over": {
      "7": 57,
      "8": 64,
      "9": 72
     }
    },
    {
     "k": "W",
     "n": 1,
     "tags": [
      "s15"
     ],
     "over": {
      "7": 153,
      "8": 156,
      "9": 160
     }
    }
   ],
   "txt": "通常攻撃ダメージ＋／瞬刃があるとき、通常攻撃の1〜5撃目の水属性ダメージ＋（瞬刃は最終撃で5つ・1〜5撃目で1つ使う）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "Wikiの文の「最襲撃」は「最終撃」の誤り。回避の回数+1は火力に影響しない（画面の確認 2026-11-05）"
  },
  "Dance of Elegance": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "stk": 10
    },
    {
     "k": "W",
     "n": 1,
     "stk": 8,
     "tags": [
      "final"
     ],
     "over": {
      "7": 33.5,
      "8": 34.4,
      "9": 35.3
     }
    }
   ],
   "txt": "騰蛇のダメージから3秒、通常攻撃ダメージ＋（最大10重）／通常攻撃の最終撃（6撃目）の水属性ダメージ＋（最大8重）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きは通常攻撃ダメージを8重にしていたのを、文に合わせて直した（画面の確認 2026-11-05）"
  },
  "Cascade of Ruin": {
   "done": true,
   "e": [
    {
     "k": "drop",
     "hit": "mScale"
    },
    {
     "k": "extra",
     "group": "main",
     "name": "流閃・鱗（滝斬の型）",
     "t": "skill",
     "c": 4,
     "edit": true,
     "m": 529,
     "lv": "main",
     "tags": [
      "main",
      "scale"
     ]
    }
   ],
   "txt": "流閃・鱗が主力スキル1回ごとに出て、強化されて 529%×4（スキル・主力スキルのLvで伸びる）。元の流閃・鱗（356%×3）と置き換え",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "529%×4 は主力スキルLv10の値として入れた（画面の確認 2026-11-05）"
  },
  "Against the Flow": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 0.5,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "主力スキルのCT -50%（未反映）／主力スキルのとき50%のダメージ倍率の鏡影がスキルを使う（主力スキルの倍率 ×1.5 として計算）。鏡影は水の印を発動できる（未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の文は「50%ダメージ倍率を持つ鏡影」（Wikiは「攻撃力の50%」）。鏡影が同じ主力スキルを使う扱いは未実測（画面の確認 2026-11-05）"
  },
  "Flowing Circle": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "over": {
      "8": 159,
      "9": 177
     }
    }
   ],
   "txt": "スキルダメージ＋（主力スキルの回数+1は未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "（画面の確認 2026-11-05）"
  },
  "Serpent in Tide": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 3
    }
   ],
   "txt": "主力スキルから6秒、スキルダメージ＋（最大3重）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きは主力の巡遊者に付けていたのを、チトセ自身に直した（画面の確認 2026-11-05）"
  },
  "Returning Tide": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "over": {
      "9": 70
     }
    }
   ],
   "txt": "スキルダメージ＋（流閃・鱗に変わる効果は未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "（画面の確認 2026-11-05）"
  },
  "Azure Embrace": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "自分以外の水属性の巡遊者がいるとき、チトセの攻撃力%（条件は計算で見ていない）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きは同じ属性の全員に付けていたのを、チトセ自身に直した（画面の確認 2026-11-05）"
  },
  "Waltz of Ripples": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "7": 49,
      "8": 56,
      "9": 62
     }
    }
   ],
   "txt": "回避の後6秒、攻撃力%",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "（画面の確認 2026-11-05）"
  },
  "Adamant Scales": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "8": 31,
      "9": 35
     }
    },
    {
     "k": "atkPct",
     "n": 1
    }
   ],
   "txt": "攻撃力%＋（攻撃を受けたとき・主力スキルから8秒）さらに攻撃力%",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きに無かった2つ目の攻撃力%を足した（画面の確認 2026-11-05）"
  },
  "Serpent's Saliva": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技ダメージ＋（寒冷の追加は未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "（画面の確認 2026-11-05）"
  },
  "Serpent Dance": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "8": 127,
      "9": 142
     }
    }
   ],
   "txt": "必殺技から20秒、攻撃力%",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "（画面の確認 2026-11-05）"
  },
  "Tide of Serpent Bones": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "over": {
      "7": 335,
      "8": 379,
      "9": 422
     }
    }
   ],
   "txt": "寒冷か凍結の敵に、必殺技ダメージ＋（チトセの水の印で寒冷が付く前提）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "「ダメージが増加」を必殺技ダメージの加算として計算（未実測）（画面の確認 2026-11-05）"
  },
  "Submerged Fang": {
   "done": true,
   "e": [
    {
     "k": "count",
     "hit": "sRush",
     "add": 8
    },
    {
     "k": "critRate",
     "raw": 0.15,
     "ht": "skill",
     "tags": [
      "rush"
     ]
    }
   ],
   "txt": "支援スキルの連撃 +2回（+8ヒット）、連撃の会心率 +15%",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の文: 連撃の会心率が15%上昇し、連撃の回数が2回増加（Wikiは「増加分の連撃の会心率」）（画面の確認 2026-11-05）"
  },
  "Whirl Blade": {
   "done": true,
   "e": [
    {
     "k": "critRate",
     "raw": 0.35,
     "ht": "skill",
     "tags": [
      "rush"
     ]
    },
    {
     "k": "extra",
     "group": "support",
     "name": "追加の連撃（呑流の渦刃）",
     "t": "skill",
     "c": 4,
     "edit": true,
     "m": 5.9,
     "lv": "support",
     "tags": [
      "rush"
     ]
    }
   ],
   "txt": "連撃の会心率 +35%／連撃で会心が出ると追加の連撃 5.9%×4（スキル・支援スキルのLvで伸びる）。追加の回数は仮に1回",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の値 4.3%（支援スキルLv6のときの値。Lv10は5.9%）（画面の確認 2026-11-05）"
  },
  "Luminous Blade Song": {
   "done": true,
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "ht": "skill",
     "over": {
      "8": 218,
      "9": 243
     }
    },
    {
     "k": "count",
     "hit": "sRush",
     "add": 4
    }
   ],
   "txt": "スキル会心ダメージ＋／支援スキルの連撃 +1回（+4ヒット）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "（画面の確認 2026-11-05）"
  },
  "Blink Combo Slash": {
   "done": true,
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "ht": "skill",
     "tags": [
      "rush"
     ]
    }
   ],
   "txt": "連撃で会心が出たとき、残りの連撃の会心ダメージ＋（全部の連撃に乗る扱い）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "（画面の確認 2026-11-05）"
  },
  "Sing with Steel": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 2,
     "tags": [
      "rush"
     ]
    }
   ],
   "txt": "連撃を出すたびに、連撃のダメージ＋（3回の連撃の平均で2重として計算）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "重ね方は未実測（画面の確認 2026-11-05）"
  },
  "Blade of the Deep": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "鏡影（滝壺の水影）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 66,
     "lv": "support",
     "tags": [
      "mirror"
     ]
    }
   ],
   "txt": "支援スキルのとき鏡影 66%（スキル・支援スキルのLvで伸びる）。鏡影は6体まで",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の値 48%（支援スキルLv6のときの値。Lv10は66%）（画面の確認 2026-11-05）"
  },
  "Where Shadows Drown": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "爆発（砕滝の飛沫）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 48,
     "lv": "support",
     "perTag": "mirror"
    }
   ],
   "txt": "鏡影が当たると爆発 48%（スキル・支援スキルのLvで伸びる）。水の印の発動は未反映",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の値 34.9%（支援スキルLv6のときの値。Lv10は48%）（画面の確認 2026-11-05）"
  },
  "Shattered Breath": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "mirror"
     ],
     "over": {
      "8": 179,
      "9": 200
     }
    }
   ],
   "txt": "鏡影の、HPが70%未満の敵へのスキルダメージ＋（HPの条件があるので既定は反映しない）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の文: 鏡影はHPが70%未満の敵に与えるスキルダメージが138%増加する（Lv6）（画面の確認 2026-11-05）",
   "off": true
  },
  "Unseen Aquatic Blade": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "perLux": true
    }
   ],
   "txt": "チーム内の水属性の巡遊者1人につき、チトセの水属性ダメージ＋",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きは同じ属性の全員に付けていたのを、チトセ自身（水属性の人数ぶん）に直した（画面の確認 2026-11-06）"
  },
  "Water Edge": {
   "done": true,
   "e": [
    {
     "k": "mark",
     "n": 0,
     "over": {
      "7": 217,
      "8": 245,
      "9": 274
     }
    }
   ],
   "txt": "チトセと鏡影の印ダメージ＋",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Waterflow Blade": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "チトセの攻撃力%",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Mirror Tide": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "n": 0,
     "tags": [
      "mirror"
     ],
     "over": {
      "7": 29,
      "8": 33,
      "9": 37
     }
    }
   ],
   "txt": "鏡影が当たると、鏡影の攻撃力＋（支援スキルの終わりでリセット）。鏡影の倍率 ×(1+x) として計算",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "鏡影だけの攻撃力%は計算の枠がないので、鏡影のヒットの倍率にした（近い値）。重複するかは文に書いていないので1回分（画面の確認 2026-11-06）"
  },
  "Shadow Cutter": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "mirror"
     ],
     "over": {
      "8": 55,
      "9": 61
     }
    }
   ],
   "txt": "鏡影のスキルダメージ＋（鏡影が敵を倒したときの、ほかの鏡影の＋は未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きは2つともチトセ全体のスキルダメージにしていたのを、鏡影だけに直した。撃破の条件の分は、ボス1体では起きないので入れない（画面の確認 2026-11-06）"
  }
 },
 "Eleanor": {
  "Tactical Protocol: Threshold": {
   "done": true,
   "e": [],
   "txt": "レディ・クロスの攻撃+1回・風属性ダメージ +20%（レディ・クロスは計算のヒットに無いので未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Tactical Protocol: Detonation": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "爆弾（令嬢戦術：爆花）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 201
    }
   ],
   "txt": "令嬢のひらめきを得る・使うたびに爆弾 201%（通常）。回数は仮に1回",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の値 201%。どのスキルのLvで伸びるかは未確認なので、固定の値にした（画面の確認 2026-11-06）"
  },
  "Double Rifts": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "レディ・クロスの爆発（レディ・ブレイク）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "レディ・クロスの追加の爆発 60〜240%（通常）。回数は仮に1回。エリート以上へのレディ・クロスの風属性ダメージ＋は未反映",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Battle Fury": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "7": 56.7,
      "8": 59.4,
      "9": 62.1
     }
    }
   ],
   "txt": "レディ・クロスから6秒、攻撃力%",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Vortex Boost": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "over": {
      "7": 63,
      "8": 66,
      "9": 69
     }
    }
   ],
   "txt": "警戒の間、通常攻撃ダメージ＋（通常攻撃の最終段の風の印は未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Tactical Protocol: Overload": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "raw": 0.4
    }
   ],
   "txt": "レディ・クロスから15秒、攻撃力 +40%（警戒の間隔の短縮は未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Tactical Protocol: Synergy": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "追加ダメージ（令嬢戦術：嵐花）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 540,
     "lv": "main",
     "tags": [
      "vigil"
     ]
    },
    {
     "k": "W",
     "raw": 0.2
    }
   ],
   "txt": "警戒が2回当たるたびに 540%（スキル・主力スキルのLvで伸びる）。回数は仮に1回／主力スキルから10秒、風属性ダメージ +20%",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の値 193%（主力スキルLv1のときの値。Lv10は540%）（画面の確認 2026-11-06）"
  },
  "Area Volley": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "vigil"
     ]
    }
   ],
   "txt": "警戒のスキルダメージ＋（範囲の拡大は火力に影響しない）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Zone Detection": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 3,
     "over": {
      "7": 19.6,
      "8": 20.6,
      "9": 21.5
     }
    }
   ],
   "txt": "主力スキルのとき、周りの敵1体につき攻撃力%（最大3重）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Chain Echo": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 5,
     "over": {
      "7": 12.6,
      "8": 13.2,
      "9": 13.8
     }
    }
   ],
   "txt": "通常攻撃ダメージを与えると、スキルダメージ＋（最大5重）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Wind Bond": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 3,
     "to": "lux"
    }
   ],
   "txt": "風の印のとき、風属性の全員の攻撃力%（最大3重）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きは全員に付けていたのを、風属性の巡遊者に直した（画面の確認 2026-11-06）"
  },
  "Annihilation Pulse": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "over": {
      "7": 50.4,
      "8": 52.8,
      "9": 55.2
     }
    }
   ],
   "txt": "風属性ダメージ＋（必殺技の風の印は未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Flicker Sequence": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "7": 32.8,
      "8": 34.3,
      "9": 35.9
     }
    }
   ],
   "txt": "攻撃力%（回避のCT短縮は火力に影響しない）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Reinforcement Command": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "over": {
      "7": 67.2,
      "8": 70.4,
      "9": 73.6
     }
    }
   ],
   "txt": "必殺技から25秒、風属性ダメージ＋（必殺技の後なので既定は反映しない）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06",
   "off": true
  },
  "Purge Command": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "over": {
      "7": 42,
      "8": 44,
      "9": 46
     }
    },
    {
     "k": "Bu",
     "n": 1,
     "stk": 5,
     "over": {
      "7": 10,
      "8": 10.5,
      "9": 10.9
     }
    }
   ],
   "txt": "風属性ダメージ＋／必殺技が当たると、必殺技ダメージ＋（最大5重）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Focus Command": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "7": 50.4,
      "8": 52.8,
      "9": 55.2
     }
    },
    {
     "k": "Bu",
     "n": 1,
     "stk": 5,
     "over": {
      "7": 6.7,
      "8": 7,
      "9": 7.4
     }
    }
   ],
   "txt": "攻撃力%／風属性の味方が主力・支援スキルを使うと、エレノアの必殺技ダメージ＋（最大5重）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きは必殺技ダメージを同じ属性の全員に付けていたのを、エレノア自身に直した（画面の確認 2026-11-06）"
  },
  "Chain Detonation": {
   "done": true,
   "e": [
    {
     "k": "critRate",
     "raw": 0.2,
     "ht": "skill",
     "tags": [
      "jump"
     ]
    }
   ],
   "txt": "叩きつけの爆発の会心率 +20%（爆発の回数の増加は未反映）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Seismic Spread": {
   "done": true,
   "e": [
    {
     "k": "critDmg",
     "raw": 0.24,
     "ht": "skill",
     "tags": [
      "jump"
     ]
    },
    {
     "k": "mult",
     "raw": 0.12,
     "stk": 9,
     "tags": [
      "jump"
     ]
    }
   ],
   "txt": "叩きつけの爆発の会心ダメージ +24%／爆発のたびに、後の爆発の倍率 +12%（最大9重・冒険の彩りと同じ枠で足し算）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "以前の計算（data_sup.js）の実測の確認: 会心ダメージ+24%・倍率+12%×9 を実測で確認（画面の確認 2026-11-06）"
  },
  "Field Pull": {
   "done": true,
   "e": [
    {
     "k": "critRate",
     "raw": 0.2,
     "ht": "skill",
     "tags": [
      "jump"
     ]
    },
    {
     "k": "mult",
     "n": 0,
     "tags": [
      "jump"
     ],
     "over": {
      "8": 48,
      "9": 54
     }
    }
   ],
   "txt": "叩きつけの爆発の会心率 +20%・倍率＋",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Power Boost": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 10,
     "tags": [
      "jump"
     ],
     "over": {
      "7": 4.2,
      "8": 4.4,
      "9": 4.6
     }
    },
    {
     "k": "critDmg",
     "n": 1,
     "stk": 15,
     "ht": "skill",
     "to": "main",
     "cond": "mainSame",
     "over": {
      "7": 5.3,
      "8": 5.5,
      "9": 5.8
     }
    }
   ],
   "txt": "爆発が当たるたびに、エレノアの爆発のスキルダメージ＋（最大10重）／主力が風属性のとき、主力のスキル会心ダメージ＋（最大15重）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "主力の会心ダメージの分は、以前の計算には入っていなかった。「アタッカー」の条件は見ていない（画面の確認 2026-11-06）"
  },
  "Shattering Blow": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "n": 0,
     "tags": [
      "jump"
     ],
     "over": {
      "7": 19.8,
      "8": 20.7,
      "9": 21.6
     }
    },
    {
     "k": "W",
     "n": 1,
     "tags": [
      "jump"
     ],
     "over": {
      "7": 84,
      "8": 88,
      "9": 92
     }
    }
   ],
   "txt": "叩きつけの爆発の倍率＋・風属性ダメージ＋",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Function Sustain": {
   "done": true,
   "e": [
    {
     "k": "atkPctHit",
     "raw": 0.48,
     "tags": [
      "drone"
     ]
    },
    {
     "k": "mult",
     "n": 1,
     "stk": 9,
     "tags": [
      "drone"
     ]
    }
   ],
   "txt": "ドローンの攻撃力 +48%／叩きつけのたびに、ドローンの倍率 +13.8%（最大9重）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の値 13.8%（Wikiの日本語は18%）（画面の確認 2026-11-06）"
  },
  "Cluster Barrage": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "追撃（追撃ガード）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 324,
     "lv": "support",
     "tags": [
      "drone"
     ]
    }
   ],
   "txt": "ドローンの弾が3回当たるたびに追撃 324%（通常・支援スキルのLvで伸びる）。回数は仮に1回。既定は反映しない",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の値 296%（支援スキルLv9のときの値。Lv10は324%）（画面の確認 2026-11-06）",
   "off": true
  },
  "Piercing Trajectory": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "tags": [
      "drone"
     ]
    }
   ],
   "txt": "エリート以上の敵に、ドローンの通常攻撃ダメージ＋（弾の貫通は火力に影響しない）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Precision Calibration": {
   "done": true,
   "e": [
    {
     "k": "atkPctHit",
     "n": 0,
     "tags": [
      "drone"
     ],
     "over": {
      "7": 44.1,
      "8": 46.2,
      "9": 48.3
     }
    },
    {
     "k": "Bb",
     "n": 1,
     "to": "main",
     "cond": "mainSame",
     "over": {
      "7": 63,
      "8": 66,
      "9": 69
     }
    }
   ],
   "txt": "ドローンの攻撃力＋／ドローンが3体いるとき、主力が風属性なら主力の通常攻撃ダメージ＋",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "主力の通常攻撃ダメージの分は、以前の計算には入っていなかった。「アタッカー」の条件は見ていない（画面の確認 2026-11-06）"
  },
  "Suppression Analysis": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "tags": [
      "drone"
     ],
     "over": {
      "7": 37.8,
      "8": 39.6,
      "9": 41.4
     }
    },
    {
     "k": "atkPct",
     "n": 1,
     "over": {
      "7": 75.6,
      "8": 79.2,
      "9": 82.8
     }
    }
   ],
   "txt": "ドローンの通常攻撃ダメージ＋／エレノアの攻撃力%",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06"
  },
  "Annihilation Echo": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "stk": 3,
     "to": "enemy",
     "el": "風",
     "over": {
      "9": 29.1
     }
    }
   ],
   "txt": "エレノアがダメージを与えるたびに、敵の風属性被ダメージ＋（最大3重）。エレノアが戦闘に出ているときだけなので既定は反映しない",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "画面の確認 2026-11-06",
   "off": true
  },
  "Wind Resonance": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "7": 84,
      "8": 88,
      "9": 92
     }
    }
   ],
   "txt": "風の印から3秒、エレノアの攻撃力%（既定は反映しない）",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "下書きは全員に付けていたのを、エレノア自身に直した（画面の確認 2026-11-06）",
   "off": true
  },
  "Power Amp": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "stk": 10,
     "to": "lux",
     "over": {
      "7": 5.5,
      "8": 5.7,
      "9": 6
     }
    }
   ],
   "txt": "エレノアがダメージを与えるたびに、風属性の全員の風属性ダメージ＋（最大10重）。エレノアが戦闘に出ているときだけなので既定は反映しない",
   "verified": "ゲームの素質の画面（Lv1・Lv6）で確認",
   "note": "以前の計算（data_sup.js）の実測の確認: Lv7=5.75%/重（最大の重複数の実測から逆算・仮置き）（画面の確認 2026-11-06）",
   "off": true
  }
 },
 "Nazuka": {
  "Youth: Dazzling": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "花びら（花びらの詩・18枚）",
     "t": "skill",
     "c": 18,
     "m": 11,
     "tags": [
      "petal"
     ]
    }
   ],
   "txt": "支援スキルのとき、主力の足元に花びら18枚（各11%）。花びらの素質が乗る。どのスキルのLvで伸びるかは未確認なので、前の計算と同じ固定の値（既定は反映しない）",
   "draft": false,
   "off": true
  },
  "Youth: Hunting": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "tags": [
      "petal"
     ]
    }
   ],
   "txt": "花びらの風属性ダメージ＋",
   "draft": false
  },
  "Youth: Blooming": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "petal"
     ],
     "over": {
      "7": 28,
      "8": 32,
      "9": 36
     }
    },
    {
     "k": "W",
     "n": 1,
     "stk": 12
    }
   ],
   "txt": "花びらのダメージ＋／花びら1枚ごとに風属性ダメージ＋（最大12重）",
   "draft": false
  },
  "Youth: Weakness": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "stk": 10,
     "tags": [
      "sea",
      "seaEnd"
     ]
    }
   ],
   "txt": "花びらが当たるごとに、敵の風属性被ダメージ＋（3秒・最大10重）。前の計算と同じく、後から当たる花の海だけに乗せる",
   "draft": false
  },
  "Youth: Annihilation": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "petal"
     ],
     "over": {
      "8": 101,
      "9": 113
     }
    }
   ],
   "txt": "花びらのダメージ＋（ノーマルの敵の即撃破は火力に関係しない）",
   "draft": false
  },
  "Flower Formation: Waves": {
   "done": true,
   "e": [
    {
     "k": "count",
     "hit": "sea",
     "add": 3
    }
   ],
   "txt": "花の海の持続+50%（毎秒のヒットが6回→9回）",
   "draft": false
  },
  "Flower Formation: Turbulent": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "逆波の追撃（味方の風属性が花の海に当てた時・毎秒）",
     "t": "skill",
     "c": 6,
     "m": 182,
     "tags": [
      "sea"
     ]
    }
   ],
   "txt": "自分以外の風属性の味方が花の海の中の敵に当てた時、毎秒 182% の追撃（6回）。どのスキルのLvで伸びるかは未確認なので、前の計算と同じ固定の値（既定は反映しない）",
   "draft": false,
   "off": true
  },
  "Flower Formation: Blast": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "tags": [
      "sea"
     ],
     "over": {
      "7": 133,
      "8": 150,
      "9": 167
     }
    },
    {
     "k": "extra",
     "group": "support",
     "name": "花の海の消滅時の追撃",
     "t": "skill",
     "c": 1,
     "n": 1,
     "tags": [
      "seaEnd"
     ],
     "over": {
      "7": 484,
      "8": 547,
      "9": 610
     }
    }
   ],
   "txt": "花の海の風属性ダメージ＋／花の海の消滅時に追撃（スキル・1回）",
   "draft": false
  },
  "Flower Formation: Convergence": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "sea",
      "seaEnd"
     ],
     "over": {
      "7": 68,
      "8": 77,
      "9": 86
     }
    }
   ],
   "txt": "花の海のダメージ＋（敵2体以上のときの追加分は未反映。ボス戦は1体）",
   "draft": false
  },
  "Flower Formation: Erosion": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "stk": 10,
     "tags": [
      "sea",
      "seaEnd",
      "petal"
     ]
    }
   ],
   "txt": "花の海が当たるごとに、敵の風属性被ダメージ＋（2秒・最大10重）。前の計算と同じく、ナツカの花の海・花びらだけに乗せる",
   "draft": false,
   "verified": "以前の計算（data_sup.js）の実測の確認: 1重の差=6%（171,663→181,962）"
  },
  "Almighty Leader": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "to": "luxAB"
    }
   ],
   "txt": "風属性のアタッカー・バランサーの全員の風属性ダメージ＋",
   "draft": false,
   "verified": "以前の計算（data_sup.js）の実測の確認: 実測一致（常時・加算）"
  },
  "Wind Demon Seed": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "ナツカの攻撃力%（必殺技の風の印は未反映）",
   "draft": false,
   "verified": "以前の計算（data_sup.js）の実測の確認: 実測一致（攻撃力%に加算）"
  },
  "Self-Improvement": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "over": {
      "8": 125,
      "9": 139
     },
     "tags": [
      "petal",
      "sea",
      "seaEnd"
     ]
    }
   ],
   "txt": "花の海がある間、ナツカのスキルダメージ＋（花のオーブには乗らない）",
   "draft": false,
   "verified": "以前の計算（data_sup.js）の実測の確認: 実測一致（Lv6+2=125%・花の海がある間・オーブには入らない）"
  },
  "Multi-Hurricane": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "over": {
      "7": 28,
      "8": 32,
      "9": 36
     }
    }
   ],
   "txt": "ナツカの必殺技ダメージ＋（竜巻の数の増加は未反映）",
   "draft": false
  },
  "Aeolus's Blessing": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "over": {
      "7": 102,
      "8": 115,
      "9": 129
     }
    }
   ],
   "txt": "必殺技の後18秒、風属性ダメージ＋（既定は反映しない）",
   "draft": false,
   "off": true
  },
  "Maelstrom": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "over": {
      "9": 46
     }
    },
    {
     "k": "taken",
     "n": 1,
     "stk": 8,
     "to": "enemy"
    }
   ],
   "txt": "ナツカの必殺技ダメージ＋／必殺技の竜巻が当たるごとに、敵の風属性被ダメージ＋（18秒・最大8重。風属性の全員の攻撃に乗る）（既定は反映しない）",
   "draft": false,
   "off": true
  },
  "Blooming Gale": {
   "done": true,
   "txt": "主力スキル中、移動速度・攻撃範囲 +40%／主力スキルのダメージ間隔 -50%（同じ時間でヒットが2倍）",
   "e": [
    {
     "k": "countMul",
     "hit": "mWind",
     "mul": 2
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Everlasting Elegance": {
   "done": true,
   "txt": "主力スキルの持続時間 +100%（ヒットが2倍）。中断されたときのクールタイム短縮は火力に入れない",
   "e": [
    {
     "k": "countMul",
     "hit": "mWind",
     "mul": 2
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Unyielding Leaves": {
   "done": true,
   "txt": "主力スキル中、1秒ごとにナツカのスキルダメージ＋（スキル終了でリセット）。上限が書かれていないので、重ねる数は入力（既定1、入力は20まで）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 20,
     "over": {
      "7": 41,
      "8": 46,
      "9": 51
     },
     "stk0": 1
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Wind Erosion Impact": {
   "done": true,
   "txt": "主力スキルの風属性ダメージ＋／8秒間、当たった敵の風属性被ダメージ＋（10重）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "grp": "main"
    },
    {
     "k": "taken",
     "n": 1,
     "to": "enemy",
     "stk": 10
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Gale Shield": {
   "done": true,
   "txt": "主力スキル中、防御力＋／攻撃を受けたとき反撃（1秒に1回）。攻撃を受ける前提なので既定は反映しない",
   "off": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "反撃（風刃の加護）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 1,
     "tags": [
      "counter"
     ],
     "over": {
      "7": 140,
      "8": 158,
      "9": 176
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Fierce Arrow": {
   "done": true,
   "txt": "主力スキルの終わりに突風（スキル・主力スキルのLvで伸びる）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "突風",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 383,
     "tags": [
      "gust"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Spiral Vortex": {
   "done": true,
   "txt": "主力スキルのあと2秒間、追加で16回（スキル・主力スキルのLvで伸びる）／6秒間、敵の風属性被ダメージ +1.5%（10重）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "旋風",
     "t": "skill",
     "c": 16,
     "edit": true,
     "m": 13.9,
     "tags": [
      "vortex"
     ]
    },
    {
     "k": "taken",
     "raw": 0.015,
     "to": "enemy",
     "stk": 10
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Whisper of Wind": {
   "done": true,
   "txt": "主力スキルの風が止んだあと2秒間、攻撃力＋。2秒だけなので既定は反映しない（入れると全部の攻撃に乗る）",
   "off": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Gale's Might": {
   "done": true,
   "txt": "主力スキルのあと10秒間、攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Storm Overturned": {
   "done": true,
   "txt": "ナツカの攻撃力＋／主力スキルの範囲に敵が2体以上のとき、スキルダメージ＋（ボス1体を想定して、こちらは入れない）",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Precision Control": {
   "done": true,
   "txt": "ナツカの風属性ダメージ＋／必殺技で風属性の印を発動できる",
   "e": [
    {
     "k": "W",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Willowy Grace": {
   "done": true,
   "txt": "回避の回数+1／回避のあと6秒間、ナツカの攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "7": 36,
      "8": 41,
      "9": 45
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Gale Fading": {
   "done": true,
   "txt": "通常攻撃が当たると30%の確率で、6秒間、敵の風属性被ダメージ＋（付いている前提）",
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  }
 },
 "Caramel": {
  "Earcatch Riff": {
   "done": true,
   "e": [
    {
     "k": "atkPctHit",
     "n": 0,
     "stk": 9,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "悪魔のスピーカー（従者の攻撃）だけの攻撃力%（最大9重）",
   "note": "2026-11-10 キャラメル本人の攻撃にもかかっていたのを直した"
  },
  "Echo Stack": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "悪魔のスピーカー（従者の攻撃）のダメージ＋（スキルダメージの足し算に入れる。近くにいる条件は満たしている扱い）",
   "note": "2026-11-10 どのダメージの枠に入るかは未確認"
  },
  "Fallen Duet": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "漆黒のデュオ（従者）",
     "t": "skill",
     "c": 13,
     "n": 0,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "必殺技のとき、悪魔のスピーカーが 28〜75%×13 の従者ダメージ",
   "note": "2026-11-10 従者ダメージなので種類はスキル扱い（主力スキルのスピーカーと同じ）。未確認"
  },
  "Baseline Finale": {
   "done": true,
   "txt": "悪魔のスピーカーの近くで、通常攻撃の最終撃が範囲攻撃に（通常攻撃ダメージ・通常攻撃のLvで伸びる）。最終撃は通常攻撃1周に1回として計算（人気が要るので、回数は入力）",
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "最終撃（ソロパート終了）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 44.4,
     "lv": "basic"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成。Lv10の値 44.4% は、確認のLv6の値 32.8% と英語WikiのLv1の値 19.3% に、通常攻撃の伸びを合わせたもの"
  },
  "Cheer Sparkle": {
   "done": true,
   "txt": "通常攻撃ダメージ +10%。通常攻撃が人気を1消費して最終撃を出せるようになる（最終撃のダメージはソロパート終了で入れる）",
   "e": [
    {
     "k": "Bb",
     "raw": 0.1
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Rhythm Pulse": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "音波（リズム隊の矜持）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 18.2,
     "tags": [
      "minion"
     ]
    },
    {
     "k": "Bs",
     "raw": 0.18,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "悪魔のスピーカーの跳躍で円形の音波 18.2%（従者ダメージ）。主力スキル1回につき仮に1回（回数は入力）／従者ダメージ＋18%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。日本語Wikiと英語のデータの比がスキルの伸び方と合わないので、日本語Wikiの値のまま固定で計算（スキルLvで伸ばさない）。従者（悪魔のスピーカー）のダメージは、従者のスキルダメージとして足し算（今までのキャラメルの入力と同じ）"
  },
  "Sonic Boom": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.21,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "着地の範囲が広がる。従者ダメージ＋21%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。従者（悪魔のスピーカー）のダメージは、従者のスキルダメージとして足し算（今までのキャラメルの入力と同じ）"
  },
  "Tempo Shift": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "最終撃から5秒間、攻撃速度＋・移動速度＋。攻撃速度は計算に入れていない（未反映）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Hype Trigger": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "主力スキルから10秒間、キャラメルの攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは主力にかけていた"
  },
  "Rising Tone": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "悪魔のスピーカーの近くで、通常攻撃ダメージ＋（近くにいる扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Maximum Boost": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "ケーブル（ハウリング）",
     "t": "skill",
     "c": 10,
     "edit": true,
     "n": 0,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "悪魔のスピーカーのケーブルが0.5秒ごとに従者ダメージ。主力スキル1回につき仮に10回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Flicker Moves": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "回避で障害物をすり抜けてから8秒間、攻撃力%。障害物の条件なので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Shadow Soundstrike": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "暗影を発動してから3秒間、攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Fallen Veil": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技の、暗灼の敵へのダメージ＋（付いている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Demon's Runway": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "必殺技から20秒間、攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Ascension Soundflare": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 10,
     "stk0": 5
    }
   ],
   "txt": "必殺技のダメージから3秒間、その必殺技のダメージ＋（最大10重。必殺技6ヒットの平均として既定は仮に5重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Melody Return": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.4,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの薙ぎ払いが1回増え（計算に入れていない）、薙ぎ払いのダメージ＋40%。支援スキルのヒットのどれが薙ぎ払い・音符か分からないので、支援スキル全体にかけた（高めに出る可能性）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Heavenly Dropbeat": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "スピーカー（空に響く音）",
     "t": "skill",
     "c": 4,
     "edit": true,
     "m": 5.3
    }
   ],
   "txt": "薙ぎ払いが当たるとスピーカーを落として 5.3%（スキル。2秒に4回まで）。4回で計算（クールタイム短縮は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。英語のデータも5.3%。固定の値として計算"
  },
  "Heart Sync": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "跳ね渡り（躍動するノーツ）",
     "t": "skill",
     "c": 2,
     "edit": true,
     "m": 7.6
    }
   ],
   "txt": "音符が敵を2回跳ね渡り、それぞれ 7.6%（スキル）。音符の数が分からないので音符1つ分（2回）で計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。英語のデータも7.6%。固定の値として計算"
  },
  "Overflowing Passion": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "音符が3つ増える。元の音符の数が分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Bass Gravity": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "薙ぎ払いが敵を引き寄せ、薙ぎ払いのダメージ＋。支援スキルのヒットのどれが薙ぎ払い・音符か分からないので、支援スキル全体にかけた（高めに出る可能性）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Rhythm Waves": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "薙ぎ払いの範囲が広がり、薙ぎ払いのダメージ＋。支援スキルのヒットのどれが薙ぎ払い・音符か分からないので、支援スキル全体にかけた（高めに出る可能性）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Heart Piercer": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "薙ぎ払いの、周りの敵へのダメージ＋（周りにいる扱い）。支援スキルのヒットのどれが薙ぎ払い・音符か分からないので、支援スキル全体にかけた（高めに出る可能性）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Sync Chime": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 8,
     "stk0": 4
    }
   ],
   "txt": "音符を撃つたび5秒間 攻撃力%（最大8重。既定は仮に4重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "House Resonance": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "音符の、エリート以上の敵へのダメージ＋。支援スキルのヒットのどれが薙ぎ払い・音符か分からないので、支援スキル全体にかけた（高めに出る可能性）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Soulstrike Sound": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 8,
     "stk0": 4,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "音符が同じ敵に当たってから5秒間、音符のダメージ＋（最大8重。既定は仮に4重）。支援スキルのヒットのどれが薙ぎ払い・音符か分からないので、支援スキル全体にかけた（高めに出る可能性）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Ball of Darkness": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "闇属性の味方の攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Surging Undercurrent": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 3
    }
   ],
   "txt": "支援スキルで暗影を発動してから5秒間、攻撃力%（最大3重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Blazing Remnant": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの、暗灼の敵へのダメージ＋（付いている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  }
 },
 "Ann": {
  "Forest Princess' Blessing": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "to": "lux",
     "prob": 0.35
    }
   ],
   "txt": "チーム内の風属性の巡遊者の風属性ダメージ＋（35%の確率。期待値で計算）",
   "note": "2026-12-25 自動の下書きが「火力に影響しない」としていた（確率の文で分類できなかった）。ユーザーの指摘で入れた"
  },
  "Wind Surge": {
   "done": true,
   "e": [
    {
     "k": "atkPctHit",
     "n": 0,
     "stk": 2,
     "tags": [
      "minion"
     ]
    },
    {
     "k": "atkPct",
     "n": 0,
     "stk": 2,
     "to": "others"
    }
   ],
   "txt": "ポポ（従者の攻撃）と、自分以外の味方の攻撃力%（最大2重）",
   "note": "2026-11-10 従者の点検で直した（下書きは本人にかけていた）。スキルを使った1人にかかる効果だが、支援の2人とも交互に使う前提で両方に入れた"
  },
  "Grand Debut": {
   "done": true,
   "e": [
    {
     "k": "mark",
     "raw": 0.316,
     "to": "others"
    },
    {
     "k": "extra",
     "group": "main",
     "name": "ポポの追加レーザー（友達の力）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 60,
     "lv": "main",
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "自分以外の味方の印ダメージ＋31.6%／味方が風属性の印を発動したとき、ポポの追加レーザー（従者ダメージ・主力スキルのLvで伸びる）。回数は仮に1回（回数は入力）",
   "note": "2026-11-10 従者の点検で直した（下書きは本人にかけていた）／2026-12-25 ポポの追加レーザーを入れた。倍率は data/core_lv.js のスキルLv10の値（60%。日本語Wikiの数値と同じ。英語のデータの26.1%はLv1の値）で、主力スキルのLvで伸ばす"
  },
  "Wind's Breath": {
   "done": true,
   "e": [
    {
     "k": "mark",
     "raw": 0.516,
     "to": "all"
    }
   ],
   "txt": "爆風から6秒間、チーム全体の印ダメージ＋51.6%（爆風はアンズの攻撃の25%で起きる。効果は出ている前提）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Stone Dust Tempest": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "taken",
     "raw": 0.135,
     "to": "enemy",
     "el": "風"
    }
   ],
   "txt": "爆風で弱い敵をノックバックさせたとき、2秒間 敵の風属性被ダメージ＋13.5%。弱い敵だけなので既定はオフ",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Dazzling Vortex": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "ポポのレーザー（風塵渦流）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 60,
     "lv": "main",
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "ポポが召喚から5秒間レーザー（従者ダメージ・主力スキルのLvで伸びる）。当たる回数が分からないので仮に1回（回数は入力）。風息の付与は未反映",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値（60%。日本語Wikiの数値と同じ。英語のデータの26.1%はLv1の値）で、主力スキルのLvで伸ばす"
  },
  "Permeating Courage": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "ポポがいるとき、防御力と攻撃速度＋。攻撃速度は上がるが、この計算には入れていない（未反映）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Victorious Pursuit": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all",
     "stk": 4
    }
   ],
   "txt": "爆風から4秒間、チーム全体の攻撃力%（最大4重。重ね数は入力）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Wind Chime": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "爆風の確率が上がる。爆風の効果（風の吐息・仲間の鼓舞など）は出ている前提で計算しているので、確率の差は入れていない（未反映）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Breeze Caress": {
   "done": true,
   "e": [],
   "txt": "HP回復（火力には影響しない）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Smooth Rotation": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "味方が風属性の印を発動すると、確率で主力スキルのクールタイム−1秒。手数は増えるが、この計算には入れていない（未反映）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Tall Tree Attracts Wind": {
   "done": true,
   "e": [],
   "txt": "回避の回数・防御力（火力には影響しない）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Zephyr Caress": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "others"
    }
   ],
   "txt": "回避のとき爆風2回と、4秒間 自分以外の味方の攻撃力%",
   "note": "2026-12-25 下書きはアンズ本人にかけていたので、自分以外の味方に直した"
  },
  "Wind's Track": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "to": "others"
    }
   ],
   "txt": "回避で障害物をすり抜けてから4秒間、自分以外の味方のスキルダメージ＋（すり抜けた条件は満たしている扱い）",
   "note": "2026-12-25 下書きはアンズ本人にかけていたので、自分以外の味方に直した"
  },
  "Overlord's Warcry": {
   "done": true,
   "e": [],
   "txt": "主力にシールド（火力には影響しない）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Mountain's Entice": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "アンズの必殺技ダメージ＋（敵の引き寄せは火力に影響しない）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Impulsive Devourer": {
   "done": true,
   "e": [],
   "txt": "必殺技で投擲物を打ち消すと主力のSP（火力には影響しない）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Gale Bastion": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "風壁の数＋2。逆風抵抗の風壁のダメージの回数が増えるかは確認していないので、計算に入れていない（未反映。回数は逆風抵抗で入力）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Warm Wind Guard": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "raw": 0.2,
     "to": "main"
    }
   ],
   "txt": "主力が風壁を通ると、4秒間 シールドと攻撃力＋20%（通った条件は満たしている扱い）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Wind Banish": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "風壁のダメージ（逆風抵抗）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 39.3,
     "lv": "support",
     "tags": [
      "support"
     ]
    },
    {
     "k": "taken",
     "raw": 0.16,
     "to": "enemy",
     "el": "風"
    }
   ],
   "txt": "風壁が範囲に風属性のスキルダメージ（支援スキルのLvで伸びる。回数は仮に1回・回数は入力）／6秒間 敵の風属性被ダメージ＋16%",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値（39.3%。英語のデータの17.1%はLv1の値）で、支援スキルのLvで伸ばす。支援スキルのダメージとして扱った（未確認）"
  },
  "Downwind Journey": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "W",
     "raw": 0.225,
     "to": "main",
     "cond": "mainSame"
    }
   ],
   "txt": "主力の投擲攻撃（飛び道具）が風壁を通ると、その攻撃の風属性ダメージ＋22.5%。飛び道具の主力だけなので既定はオフ（風属性の主力のときだけ入る）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Windgate Barrier": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main"
    }
   ],
   "txt": "支援スキルから15秒間、主力の攻撃力%",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Burdening Pressure": {
   "done": true,
   "e": [],
   "txt": "敵の攻撃力低下（火力には影響しない）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Leveraged Boost": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main"
    }
   ],
   "txt": "風壁が敵の投擲物を打ち消してから6秒間、主力の攻撃力%。敵の飛び道具があるときだけなので既定はオフ",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Wind Erosion Havoc": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "風"
    }
   ],
   "txt": "風壁の近くの敵の風属性被ダメージ＋（近くにいる条件は満たしている扱い）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Turbulent Flow": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "風",
     "stk": 2,
     "stk0": 1
    }
   ],
   "txt": "支援スキルのダメージから8秒間、敵の風属性被ダメージ＋（最大2重。支援スキル1回で何回当たるか分からないので、既定は仮に1重・重ね数は入力）",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Speed Surge": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 1,
     "to": "main",
     "cond": "mainSame"
    }
   ],
   "txt": "主力が風壁を通ってから5秒間、攻撃速度と風属性ダメージ＋（風属性の主力のときだけ。攻撃速度は計算に入れていない）",
   "note": "2026-12-25 風属性ダメージなので、風属性の主力のときだけに直した"
  },
  "Storm Repel": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "アンズの支援スキルのダメージ＋",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Violent Current": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main"
    }
   ],
   "txt": "風壁があるとき、主力の攻撃力%",
   "note": "2026-12-25 アンズの素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Donna": {
  "Bubble Finale": {
   "done": true,
   "txt": "呼び込みトーナちゃんが消えるとき爆発、さらにプールが4秒間0.5秒ごと（8回）（どちらも従者ダメージ・主力スキルのLvで伸びる）。トーナちゃんが攻撃するたびに従者ダメージ +3.5%（7重）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "消えるときの爆発（呼び込み効果）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 35.1,
     "lv": "main",
     "tags": [
      "minion"
     ]
    },
    {
     "k": "extra",
     "group": "main",
     "name": "プール（呼び込み効果）",
     "t": "skill",
     "c": 8,
     "edit": true,
     "m": 39.3,
     "lv": "main",
     "tags": [
      "minion"
     ]
    },
    {
     "k": "Bs",
     "raw": 0.035,
     "stk": 7,
     "tags": [
      "minion"
     ]
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Unleashed Arrow": {
   "done": true,
   "txt": "支援スキルを使うたびに、トーナ以外の水属性の味方1人につき1本、スプラッシュアローを追加で撃つ（スキル・支援スキルのLvで伸びる）。射撃1回ごとではなく支援スキル1回につき1本として計算（ゲームのダメージ統計の割合で確かめた・2026-11-13）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "追加のスプラッシュアロー",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 230,
     "perLuxOther": true,
     "tags": [
      "arrow"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Arrowfall Reckoning": {
   "done": true,
   "txt": "スプラッシュアローが当たると矢尾が残る（最大30本）。矢尾が残っている敵に矢が当たると追加ダメージ（2本目から）。支援スキルの終わりに矢尾を引き抜いてダメージ、矢尾1本につき+10%（どちらもスキル・支援スキルのLvで伸びる）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "矢尾への追加ダメージ",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 87,
     "perTag": "arrow",
     "tagAdd": -1,
     "tags": [
      "tail"
     ]
    },
    {
     "k": "extra",
     "group": "support",
     "name": "矢尾の引き抜き",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 609,
     "tagBonus": {
      "tag": "arrow",
      "r": 0.1,
      "cap": 30
     },
     "tags": [
      "pullOut"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Arrow Pursuit": {
   "done": true,
   "txt": "スプラッシュアローのスキルダメージ＋／矢が3回当たるたびに追加ダメージ1回（0.2秒に1回まで）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "arrow"
     ],
     "over": {
      "7": 91,
      "8": 102,
      "9": 114
     }
    },
    {
     "k": "extra",
     "group": "support",
     "name": "追い打ち",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 1,
     "perTag": "arrow",
     "tagDiv": 3,
     "tags": [
      "pursuit"
     ],
     "over": {
      "7": 382,
      "8": 432,
      "9": 482
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Frostbitten Arrow": {
   "done": true,
   "txt": "スプラッシュアローが3回当たるたびに、6秒間、敵の水属性被ダメージ＋（9重）",
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "stk": 9
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Dead Shot": {
   "done": true,
   "txt": "HP30%未満のノーマル敵を即撃破／HP30%未満のエリート以上の敵に、スプラッシュアローのスキルダメージ＋（HPの条件があるので既定は反映しない）",
   "off": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "arrow"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Wave-Chasing String": {
   "done": true,
   "txt": "カスケードルートの範囲+50%・スキルダメージ +16%／全員が水のとき、3回射撃するごとにカスケードルートを1つ（9回の射撃で3つ増える）",
   "e": [
    {
     "k": "Bs",
     "raw": 0.16,
     "tags": [
      "cascade"
     ]
    },
    {
     "k": "count",
     "hit": "sCascade",
     "add": 3,
     "cond": "allLux"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Stray Arrow": {
   "done": true,
   "txt": "カスケードルート1つにつき、トラッキングウェーブ3つ（スキル・支援スキルのLvで伸びる）。違う敵に当たるたびの+40%は、ボス1体を想定して入れない",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "トラッキングウェーブ",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 235,
     "perTag": "cascade",
     "tagMul": 3,
     "tags": [
      "track"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Chilling Onslaught": {
   "done": true,
   "txt": "支援スキルの最初の射撃でもカスケードルートを出す（1つ増える）／カスケードルートのダメージ＋",
   "e": [
    {
     "k": "count",
     "hit": "sCascade",
     "add": 1
    },
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "cascade"
     ],
     "over": {
      "7": 167,
      "8": 189,
      "9": 211
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Coast Crusher": {
   "done": true,
   "txt": "カスケードルートの会心率 +10%・スキルダメージ＋／カスケードルートの会心で、7秒間、水属性の味方の攻撃力＋（4重）",
   "e": [
    {
     "k": "critRate",
     "raw": 0.1,
     "tags": [
      "cascade"
     ]
    },
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "cascade"
     ]
    },
    {
     "k": "atkPct",
     "n": 1,
     "to": "lux",
     "stk": 4
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Aquatic Assault": {
   "done": true,
   "txt": "カスケードルートが違う敵に当たるたびに、10秒間、自身の水属性ダメージ＋（最大3重。ボス1体なら1重なので、既定は1重）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "stk": 3,
     "stk0": 1
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Water Ripple": {
   "done": true,
   "txt": "水属性の味方の攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "lux"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Messenger Arrow": {
   "done": true,
   "txt": "支援スキルで水属性の主力の近くに手紙。拾うと12秒間、主力の水属性ダメージ＋（主力が水のとき）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "to": "main",
     "cond": "mainSame"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Wave Resonance": {
   "done": true,
   "txt": "必殺技で水属性の印：水流を付与／必殺技中に味方が水流を発動するたびに、40秒間、トーナの水属性ダメージ＋（3重）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "stk": 3,
     "over": {
      "7": 42,
      "8": 48,
      "9": 53
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Rushing Tide": {
   "done": true,
   "txt": "必殺技の範囲+50%／トーナの必殺技ダメージ＋",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "over": {
      "7": 113,
      "8": 128,
      "9": 143
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Corrosive Torrent": {
   "done": true,
   "txt": "必殺技の範囲内にいる水属性の味方の攻撃力＋（全員が範囲内にいる前提）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "lux"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Freezing Stasis": {
   "done": true,
   "txt": "必殺技が凍結・寒冷の敵に当たるたびに、持続+1秒・必殺技ダメージ＋（5重）。寒冷は水属性の印で付くので既定で入れる。1発ずつ重なるので、既定は平均に近い4重（5重まで入力できる）。延びた5秒ぶん（+10回）も入る。空壺ノ王の実測（寒冷あり）: 1発ごとに+44%（Lv3）、全部で23発（2026-11-14）",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 5,
     "over": {
      "7": 91,
      "8": 103,
      "9": 115
     },
     "stk0": 4
    },
    {
     "k": "count",
     "hit": "uRain",
     "add": 10
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Condensation Orbs": {
   "done": true,
   "txt": "速達状態で通常攻撃が10回当たるごとに水滴（上限7つ）。速達状態のあと、次の通常攻撃で全部発射（各スキルダメージ・主力スキルのLvで伸びる）。上限の7つとして計算（回数は入力）。呼び込みトーナちゃんが消えると速達状態+3秒",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "水滴（石穿つ雨垂れ）",
     "t": "skill",
     "c": 7,
     "edit": true,
     "m": 142,
     "lv": "main"
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Azure Night": {
   "done": true,
   "txt": "速達状態の通常攻撃ごとにアイススパイク4本（各スキルダメージ・主力スキルのLvで伸びる）",
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "アイススパイク（速達サービス）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 12.8,
     "lv": "main",
     "perTag": "agile",
     "tagMul": 4
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Rime Shatterer": {
   "done": true,
   "txt": "速達状態で、HP35%未満のエリート・狩猟の敵へのスキルダメージ＋（HPの条件があるので既定でオフ）",
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）",
   "off": true
  },
  "Tidal Echo": {
   "done": true,
   "txt": "速達状態の通常攻撃が当たったあと4秒、敵の水属性被ダメージ＋（25重）",
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "stk": 25
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Piercing Arrow Rain": {
   "done": true,
   "txt": "速達状態で、水流か寒冷の敵に通常攻撃が当たったあと2秒、攻撃力＋（36重。付いている前提）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 36
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Precision Marketing": {
   "done": true,
   "txt": "呼び込みトーナちゃんの近くの敵に通常攻撃が当たるたび、トーナちゃんが波（従者ダメージ・主力スキルのLvで伸びる）。速達状態の通常攻撃1回につき1回として計算",
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "波（狙い撃ちセールス）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 320.2,
     "lv": "main",
     "perTag": "agile",
     "tags": [
      "minion"
     ]
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Hazy Curtain": {
   "done": true,
   "txt": "呼び込みトーナちゃんにシールド（8秒）。シールドが消えるとき周りに従者ダメージ（1回）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "シールドの爆発（トーナちゃんガード）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 1,
     "tags": [
      "minion"
     ]
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Surging Tide": {
   "done": true,
   "txt": "呼び込みトーナちゃんの範囲+50%・従者ダメージ＋",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "minion"
     ]
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Cloud Piercer": {
   "done": true,
   "txt": "トーナかトーナちゃんの攻撃が当たると、12秒間 トーナちゃんの従者ダメージ＋（4重・2秒に1回）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 4,
     "tags": [
      "minion"
     ]
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Serene Sea Trance": {
   "done": true,
   "txt": "1秒立ち止まると攻撃力＋（通常攻撃は立ち止まって撃つので、立ち止まっている前提）",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Tidal Mark Resonance": {
   "done": true,
   "txt": "必殺技で水属性の印を発動できる（印のダメージは入れない）。発動後30秒、自分とトーナちゃんの水属性ダメージ＋",
   "e": [
    {
     "k": "W",
     "n": 0
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Lingering Noise": {
   "done": true,
   "txt": "主力スキルのあと15秒、水属性ダメージ＋",
   "e": [
    {
     "k": "W",
     "n": 0
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  }
 },
 "Mistique": {
  "Spotlight Craving": {
   "done": true,
   "e": [
    {
     "k": "atkPctHit",
     "n": 0,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "かぼちゃおばけ（従者の攻撃）だけの攻撃力%（周囲にいる条件は満たしている扱い）",
   "note": "2026-11-10 従者の点検で直した（下書きは本人にかけていた）"
  },
  "Defiance Before Deletion": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "かぼちゃおばけの自爆",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 74,
     "lv": "main",
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "主力スキルのクールタイム−2秒（計算に入れていない）。かぼちゃおばけが消えるとき自爆 74%（従者ダメージ・主力スキルのLvで伸びる）。仮に1体ぶん（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。自動の下書きは「火力に影響しない」としていた"
  },
  "Burst Shooting": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "範囲の追加",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 185,
     "lv": "main"
    }
   ],
   "txt": "主力スキルで範囲に追加 185%（スキル・主力スキルのLvで伸びる）。かぼちゃおばけを呼び直す",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Extended Exposure": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.13,
     "stk": 4,
     "stk0": 2,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "現像状態でかぼちゃおばけが上限のとき、3秒ごとに従者ダメージ＋13%（最大4重。既定は仮に2重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。従者（かぼちゃおばけ・ランタンおばけ）のダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）。自動の下書きは「火力に影響しない」としていた"
  },
  "Thread the Needle": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "旋風斬り",
     "t": "skill",
     "c": 2,
     "edit": true,
     "m": 21.5,
     "lv": "main",
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "ミスティのダメージのたび、かぼちゃおばけが旋風斬り 21.5%×2（従者ダメージ・主力スキルのLvで伸びる）。回数の制限が書かれていないので、主力スキル1回につき仮に1回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。自動の下書きは「火力に影響しない」としていた"
  },
  "Cursed Screech": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "闇",
     "stk": 4
    }
   ],
   "txt": "かぼちゃおばけが消えてから4秒間、周りの敵の闇属性被ダメージ＋（最大4重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lingering Grudge: Demon Barrier": {
   "done": true,
   "e": [],
   "txt": "かぼちゃおばけが消えるとシールド（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lingering Grudge: Onslaught": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 4,
     "stk0": 2
    }
   ],
   "txt": "かぼちゃおばけが消えてから8秒間、攻撃力%（最大4重。既定は仮に2重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Abominable Fester": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "n": 0,
     "prob": 0.2,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "かぼちゃおばけのダメージが20%の確率で＋（スタン）。期待値として従者の攻撃に別枠でかけた",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Shadow Brightening": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 1,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "ミスティの通常攻撃で周りのかぼちゃおばけのHP回復、従者ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。従者（かぼちゃおばけ・ランタンおばけ）のダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）。日本語Wikiの露出補正と夜間疾走の説明文は、英語のデータの数字と入れ違いになっている（夜間疾走の文の数字が Night Dash の数字と、露出補正の文の数字が Shadow Brightening の数字と合う）。英語のデータの数字に合う文で作った（どちらが正しいかはゲームで確認していない）"
  },
  "Night Dash": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 1,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "かぼちゃおばけの攻撃速度＋（計算に入れていない）、従者ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。従者（かぼちゃおばけ・ランタンおばけ）のダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）。日本語Wikiの露出補正と夜間疾走の説明文は、英語のデータの数字と入れ違いになっている（夜間疾走の文の数字が Night Dash の数字と、露出補正の文の数字が Shadow Brightening の数字と合う）。英語のデータの数字に合う文で作った（どちらが正しいかはゲームで確認していない）"
  },
  "Full Frame Focus": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "必殺技で闇属性の印を発動してから15秒間、攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Decisive Moment": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "回避から5秒間、ミスティとかぼちゃおばけの攻撃力%（回避の回数は火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Darkness Devourer": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 6,
     "stk0": 3
    }
   ],
   "txt": "必殺技で従者を生け贄にし、10秒間 1体ごとに必殺技ダメージ＋（最大6重。既定は仮に3体・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Quick Nightfall": {
   "done": true,
   "e": [],
   "txt": "スキルから10秒間、SPの効率＋（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Chaos Frenzy": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 9,
     "stk0": 5
    }
   ],
   "txt": "必殺技のダメージから2秒間、必殺技ダメージ＋（最大9重。必殺技の間の平均として既定は仮に5重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Happy Face": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.24,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "法陣が3秒長くなる（計算に入れていない）。ランタンおばけの従者ダメージ＋24%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。従者（かぼちゃおばけ・ランタンおばけ）のダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）"
  },
  "Reality Erosion": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.171,
     "stk": 10,
     "stk0": 5,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "同じ法陣のランタンおばけの従者ダメージが17.1%ずつ増える（10回まで。平均として既定は5重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。従者（かぼちゃおばけ・ランタンおばけ）のダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）"
  },
  "Slumber Invitation": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.43,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "法陣の範囲が広がる。法陣の中のランタンおばけの自爆のダメージ＋43%（支援スキルの従者のヒットを自爆として扱った）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。従者（かぼちゃおばけ・ランタンおばけ）のダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）"
  },
  "Lucky Constitution": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.43,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "法陣が敵を追う。法陣の中のランタンおばけの自爆のダメージ＋43%（支援スキルの従者のヒットを自爆として扱った）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。従者（かぼちゃおばけ・ランタンおばけ）のダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）"
  },
  "The Conjuring": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "arr": [
      6.4,
      12.4,
      19,
      26.6,
      33.3,
      42.9
     ],
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "ランタンおばけの召喚の間隔−6〜30%。召喚の回数が1÷(1−短縮)倍として、従者の攻撃の倍率に別枠でかけた",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Wraith Haunting": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "ランタンおばけの従者ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。従者（かぼちゃおばけ・ランタンおばけ）のダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）"
  },
  "Twin Born": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "n": 0,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "支援スキルで確率でランタンおばけがもう1体。期待値として従者の攻撃の倍率に別枠でかけた（1回の支援スキルで1体として計算）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Malice": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "法陣のダメージ（質問攻め）",
     "t": "skill",
     "c": 5,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "法陣が1秒ごとにスキルダメージ。法陣の時間が分からないので仮に5回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Solar Absorption": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "闇"
    }
   ],
   "txt": "法陣の中の敵の闇属性被ダメージ＋（中にいる扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Shadow Shackle": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 10,
     "stk0": 3,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "ランタンおばけの召喚から5秒間、従者ダメージ＋（最大10重。既定は仮に3重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。従者（かぼちゃおばけ・ランタンおばけ）のダメージは、従者のスキルダメージとして足し算（キャラメル・トーナと同じ）"
  },
  "Trending Lock": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技ダメージ＋（暗影の付与は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Extra Perk": {
   "done": true,
   "e": [],
   "txt": "支援スキルで主力にシールド（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Behind the Scenes": {
   "done": true,
   "e": [],
   "txt": "闇属性の味方の防御力＋（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Chixia": {
  "Crimson Dragon: Convergence": {
   "done": true,
   "e": [
    {
     "k": "atkPctHit",
     "raw": 0.43,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "赤龍（従者の攻撃）だけの攻撃力＋43%（追加の召喚は未反映）",
   "note": "2026-11-10 従者の点検で直した（下書きは本人にかけていた）"
  },
  "Crimson Dragon: Chant": {
   "done": true,
   "e": [
    {
     "k": "atkPctHit",
     "raw": 0.35,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "従者が2体以上のとき、従者の攻撃だけの攻撃力＋35%",
   "note": "2026-11-10 従者の点検で直した（下書きは本人にかけていた）"
  },
  "Sigil Unleashed: Tiger of the East": {
   "done": true,
   "e": [
    {
     "k": "atkPctHit",
     "raw": 0.5,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "猛虎（従者の攻撃）だけの攻撃力＋50%（猛虎の攻撃そのものは未反映）",
   "note": "2026-11-10 従者の点検で直した（下書きは本人にかけていた）"
  },
  "Ink Sigil: Horn Call": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 3,
     "to": "all"
    }
   ],
   "txt": "従者1体ごとに味方全員の攻撃力%（重ね数＝従者の数。既定は支援スキルの上限の3体）",
   "note": "2026-11-10 従者の点検で直した（下書きは本人にかけていた）"
  },
  "Ink Sigil: Ambush": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "従者がダメージを与えた敵の近くにいる味方全員の攻撃力%",
   "note": "2026-11-10 従者の点検で直した（下書きは本人にかけていた）"
  },
  "Prayer of Raging Flame": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 5,
     "stk0": 1,
     "to": "all"
    }
   ],
   "txt": "必殺技のダメージを与えた敵1体ごとに、味方全員の攻撃力%（最大5重・既定は仮に1重＝敵1体。重ね数は入力）",
   "note": "2026-12-08 下書きは本人だけにかけていたので、味方全員に直した。既定の重ね数は仮"
  },
  "Ink Sigil: Barrier Construct": {
   "done": true,
   "e": [
    {
     "k": "critRate",
     "n": 0,
     "stk": 6,
     "stk0": 1,
     "to": "all"
    }
   ],
   "txt": "従者の近くにいる味方全員の会心率（最大6重・既定は仮に1重。重ね数は入力）",
   "note": "2026-12-08 下書きは本人だけにかけていたので、味方全員に直した。何で重なるかが分からないので、既定の重ね数は仮"
  },
  "Majestic Stride": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "従者（赤龍・猛虎）の攻撃だけのダメージ＋（従者のスキルダメージとして足し算）",
   "note": "2026-12-08 従者の方針（キャラメル・トーナ・ラール（聖夜）と同じ）で作成"
  },
  "Ink Sigil: Raid": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "従者の攻撃だけのダメージ＋（近距離の敵への分。近くにいる条件は満たしている扱い。従者のスキルダメージとして足し算）",
   "note": "2026-12-08 従者の方針（キャラメル・トーナ・ラール（聖夜）と同じ）で作成"
  },
  "Ink Sigil: Blood Fed": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 15,
     "stk0": 8,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "従者の攻撃だけのダメージ＋（1秒ごとに重なる・最大15重。既定は仮に8重＝15秒間の平均。重ね数は入力）",
   "note": "2026-12-08 従者の方針（キャラメル・トーナ・ラール（聖夜）と同じ）で作成。既定の重ね数は仮"
  },
  "Ink Sigil: Trail Seeker": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "赤龍の追撃（墨符・残火）",
     "t": "skill",
     "c": 2,
     "edit": true,
     "n": 0,
     "tags": [
      "minion"
     ]
    },
    {
     "k": "extra",
     "group": "support",
     "name": "猛虎の追撃（墨符・残火）",
     "t": "skill",
     "c": 0,
     "edit": true,
     "n": 1,
     "tags": [
      "minion",
      "tiger"
     ]
    }
   ],
   "txt": "自分以外の巡遊者が主力スキルを発動するたび、赤龍が追加で 119〜477%×2 の従者ダメージ（ゲームの画面でも×2。発動の回数は入力・既定は1回）。猛虎がいるときは、猛虎も追加で 71〜284%×5（既定は0回。猛虎のいる編成のときだけ、ヒット数を入力。1回の発動で5ヒット）",
   "note": "2026-12-08 従者の方針（キャラメル・トーナ・ラール（聖夜）と同じ）で作成。×2・猛虎の×5はゲームの画面（Lv6: 赤龍 477%x2・猛虎 284%x5）で確認（日本語Wikiの文には×2が無い）。猛虎の分は、猛虎のいる編成のときだけ効くよう既定を0回にした（猛虎は特化構築2の護符・虎の巻で出る）"
  },
  "Tiger of the East: Blazing Scales": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "烈焔の結界（豪虎・灼燐）",
     "t": "skill",
     "c": 30,
     "edit": true,
     "m": 105.1,
     "tags": [
      "minion"
     ]
    }
   ],
   "txt": "最初の従者（猛虎）が0.5秒ごとに周囲へ 105.1%（火属性・従者ダメージ。ゲームの画面の値）。猛虎は15秒いるので既定は30回（仮・回数は入力）",
   "note": "2026-12-08 従者の方針（キャラメル・トーナ・ラール（聖夜）と同じ）で作成。英語Wikiの 37.7% ではなくゲームの画面の値を使用。猛虎15秒÷0.5秒＝30回はゲームの画面（猛虎の説明）から。結界がどれだけ続くかは未確認"
  },
  "Sleepless Flame": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.45,
     "to": "main"
    }
   ],
   "txt": "主力スキルのスキルダメージ＋45%（持続時間+3秒は計算に入れない）",
   "note": "2026-12-08 主力側の下書きを確認して確定"
  },
  "Ashes of the Firepit": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "怨火の遺灰",
     "t": "skill",
     "c": 0,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "引火している敵を撃破した時の炎の残滓（8秒間、1秒ごとに1回）。回数を入力（既定は0回＝撃破しない）",
   "note": "2026-12-08 撃破が前提なので既定は0回"
  },
  "Flame Resonance": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "主力スキル持続中、味方全員の攻撃力％",
   "note": "2026-12-08 主力側の下書きを確認して確定"
  },
  "Flame-Ink Matrix": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "墨焔の憑刻",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    },
    {
     "k": "taken",
     "n": 1,
     "to": "enemy",
     "el": "火"
    }
   ],
   "txt": "主力スキル発動時の追加ダメージ（回数は入力）と、墨汁に引火した敵の火属性被ダメージ＋",
   "note": "2026-12-08 主力側の下書きを確認して確定"
  },
  "Infernal Ember": {
   "done": true,
   "e": [],
   "txt": "シールドを得る効果。ダメージ計算には関係しない",
   "note": "2026-12-08 主力側の下書きを確認して確定",
   "none": true
  },
  "Finishing Touch": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "火",
     "stk": 3
    }
   ],
   "txt": "火属性の印を発動させた敵の火属性被ダメージ＋（最大3重）",
   "note": "2026-12-08 主力側の下書きを確認して確定"
  },
  "Dragon Blaze": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 5
    }
   ],
   "txt": "必殺技の会心のたびに、チーシアの攻撃力％（最大5重・重ね数は入力）",
   "note": "2026-12-08 既定の重ね数は最大の5重のまま（会心の回数は未確認）"
  },
  "Dragon Breath": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "炎龍の契",
     "t": "ult",
     "c": 4,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "必殺技終了後8秒間、2秒ごとに1回＝4回（回数は入力）",
   "note": "2026-12-08 8秒÷2秒で既定は4回"
  },
  "Sigil Unleashed: Flame Glow": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "チーム内の火属性の全員の火属性ダメージ＋",
   "note": "2026-12-08 下書きの確認（火属性の味方全員にかかる形で合っている）"
  },
  "Blazing Vortex": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "猛り狂う焔龍",
     "t": "ult",
     "c": 16,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "必殺技の竜巻（8秒間、0.5秒ごと＝16回。回数は入力）",
   "note": "2026-12-08 8秒÷0.5秒で既定は16回（これまでは1回分）"
  },
  "Scorching Ink": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "火",
     "stk": 4,
     "stk0": 1
    }
   ],
   "txt": "敵に付いた墨汁1つごとに、その敵の火属性被ダメージ＋（既定は1つ。墨染めの焔を取ると最大4つまで重なるので、その場合は重ね数を入力）",
   "note": "2026-12-08 墨汁は墨染めの焔を取らないと重ならない（ゲーム画面）ので、既定は1つ・最大4つ"
  },
  "Flame-Stained Ink": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "墨染めの焔",
     "t": "skill",
     "c": 0,
     "edit": true,
     "n": 1
    }
   ],
   "txt": "墨汁が4重になったあとに引火させたときの追加ダメージ（スキル）。回数を入力（既定は0回＝この素質を取らない前提。取るときは入力）",
   "note": "2026-12-08 墨汁4重は素質を取らないと起きないので既定は0回。倍率はLvで変わる（Lv1は144%）ので素質の数値から取る"
  },
  "Ink Brilliance": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main"
    }
   ],
   "txt": "主力スキル発動から3秒間の、チーシアの攻撃力％（常にかかる前提。会心による持続の延長と、回避回数+1は計算に入れない）",
   "note": "2026-12-08 下書きの確認"
  },
  "Blistering Flame Corrosion": {
   "done": true,
   "none": true,
   "e": [],
   "txt": "引火している敵の攻撃力を下げる効果。こちらが受けるダメージの計算がないので、ダメージ計算には関係しない",
   "note": "2026-12-08 効果なしで確定"
  },
  "Inkburn Stroke": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 5,
     "stk0": 1
    },
    {
     "k": "extra",
     "group": "ult",
     "name": "気焔万丈（必殺技の印）",
     "t": "mark",
     "c": 1,
     "edit": true,
     "m": 95
    }
   ],
   "txt": "必殺技が火属性の印を発動する：印ダメージ95%（印ダメージとして計算。必殺技1回につき1回）と、そのあと10秒間のチーシアの攻撃力％（最大5重。既定は仮に1重＝必殺技1回分。重ね数は入力）",
   "note": "2026-12-08 追加ヒットは必殺技のグループに移した（これまでは主力のグループ）。攻撃力の既定の重ね数は仮に1重"
  },
  "Blazing Rainbow Array": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "prob": 0.6667,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "主力スキルのヒットのスキルダメージ＋272%（3秒間で、満額→2/3→1/3 の3段階に減る。各段階が同じ長さとして平均の2/3で計算。引火のダメージには乗らない）",
   "note": "2026-12-08 ゲームの実測（ダメージ 3559→2794→2030、段差は同じ。引火は434で乗らない）から"
  }
 },
 "Snowish Laru": {
  "Fiery Rainbow": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "stk": 3,
     "tags": [
      "minion"
     ],
     "over": {
      "7": 59,
      "8": 67,
      "9": 74
     }
    }
   ],
   "txt": "おもちゃ1体ごとに、従者の攻撃だけの火属性ダメージ%（最大3重）",
   "note": "2026-11-10 従者の点検で直した（下書きは本人にかけていた）"
  },
  "Investiture Ceremony": {
   "done": true,
   "txt": "おもちゃが4秒ごとに特殊攻撃。クルミ大佐 56.7%、巻き毛将軍 123%×6（支援スキルLv11の画面。支援スキルのLvで伸びるとして計算）、巻き毛将軍は6秒間 従者会心率 +50%。いる時間が書かれていないので1回ずつ（回数は入力）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "切り札ドール（クルミ大佐）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 54.71,
     "lv": "support",
     "tags": [
      "minion",
      "kurumi"
     ]
    },
    {
     "k": "extra",
     "group": "support",
     "name": "切り札ドール（巻き毛将軍）",
     "t": "skill",
     "c": 6,
     "edit": true,
     "m": 118.69,
     "lv": "support",
     "tags": [
      "minion",
      "general"
     ]
    },
    {
     "k": "critRate",
     "raw": 0.5,
     "tags": [
      "general"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Heart's Edict": {
   "done": true,
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "tags": [
      "minion"
     ],
     "over": {
      "7": 148,
      "8": 167,
      "9": 187
     }
    }
   ],
   "txt": "クルミ大佐・巻き毛将軍（従者の攻撃）だけの会心ダメージ%",
   "note": "2026-11-10 従者の点検で直した（下書きは本人にかけていた）"
  },
  "Solemn Look": {
   "done": true,
   "txt": "おもちゃを強化。連携作戦がクルミ大佐 686%・巻き毛将軍 278%×6 に（スキル・主力スキルのLvで伸びる）。ゼンマイ女王の射撃は女王のお出まし（未確認）が要るので入れていない",
   "e": [
    {
     "k": "drop",
     "hit": "mKurumi"
    },
    {
     "k": "drop",
     "hit": "mGeneral"
    },
    {
     "k": "extra",
     "group": "main",
     "name": "クルミ大佐の連携作戦（強化）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 686,
     "tags": [
      "minion",
      "kurumi",
      "coop"
     ]
    },
    {
     "k": "extra",
     "group": "main",
     "name": "巻き毛将軍の連携作戦（強化）",
     "t": "skill",
     "c": 6,
     "edit": true,
     "m": 278,
     "tags": [
      "minion",
      "general",
      "coop"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Starchain Blade": {
   "done": true,
   "txt": "巻き毛将軍が1秒ごとに周りの敵へ従者ダメージ（いる時間が書かれていないので、主力スキル1回につき1回ぶん。回数は入力）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "将軍の秘策",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0,
     "tags": [
      "minion",
      "general"
     ],
     "over": {
      "7": 416,
      "8": 470,
      "9": 524
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Burning Whip": {
   "done": true,
   "txt": "おもちゃが火属性の印の付いた敵に当てると、30%で士気+1・8秒間 従者ダメージ＋（当たる回数が多いので付いている前提。従者のスキルダメージとして計算）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "minion"
     ],
     "over": {
      "7": 65,
      "8": 74,
      "9": 82
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Whipping Gale": {
   "done": true,
   "txt": "ウィップコマンドが多段攻撃に（257%×5。スキル・主力スキルのLvで伸びる）",
   "e": [
    {
     "k": "drop",
     "hit": "mWhip"
    },
    {
     "k": "extra",
     "group": "main",
     "name": "ウィップコマンド（多段）",
     "t": "skill",
     "c": 5,
     "edit": true,
     "m": 257,
     "tags": [
      "main",
      "whip"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Crossing Welts": {
   "done": true,
   "txt": "おもちゃが当てると10秒間ギフトマーク。ウィップコマンド・キャンディ乱射がマークの敵に当たると追加ダメージ（スキル・主力スキルのLvで伸びる。それぞれ1回の発動につき1回として計算）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "ギフトマーク（ウィップコマンド）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 551,
     "tags": [
      "giftMark"
     ]
    },
    {
     "k": "extra",
     "group": "ult",
     "name": "ギフトマーク（キャンディ乱射）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 551,
     "tags": [
      "giftMark"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Wild Whip Waltz": {
   "done": true,
   "txt": "ウィップコマンドの範囲+20%／ウィップコマンドとキャンディ乱射の火属性ダメージ＋",
   "e": [
    {
     "k": "W",
     "n": 0,
     "tags": [
      "whip",
      "candy"
     ],
     "over": {
      "7": 150,
      "8": 169,
      "9": 189
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "All-Out Whiplash": {
   "done": true,
   "txt": "ウィップコマンド・キャンディ乱射の会心で、3秒間 攻撃力＋（9重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 9
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Non-Stop Victory": {
   "done": true,
   "txt": "通常攻撃の会心で、8秒間 攻撃力＋（4重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 4,
     "over": {
      "7": 18,
      "8": 20,
      "9": 22
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Cannon Ensemble": {
   "done": true,
   "txt": "8秒ごとにソリ砲台（射撃と爆発・従者）／ソリ砲台の会心で8秒間、自身とおもちゃの火属性ダメージ＋",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "ソリ砲台の射撃",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0,
     "tags": [
      "minion",
      "sled"
     ],
     "over": {
      "8": 670,
      "9": 747
     }
    },
    {
     "k": "extra",
     "group": "main",
     "name": "ソリ砲台の爆発",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 1,
     "tags": [
      "minion",
      "sled"
     ],
     "over": {
      "8": 474,
      "9": 529
     }
    },
    {
     "k": "W",
     "n": 2,
     "over": {
      "7": 58,
      "8": 65,
      "9": 73
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Elegant Moves": {
   "done": true,
   "txt": "回避+1・防御力＋／直接のダメージを30秒に1回無効（火力に影響なし）",
   "e": [],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Jazz of Rage": {
   "done": true,
   "txt": "ラール人形の間、射撃とキャンディ乱射で火属性の印を発動／攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Silver Bullet": {
   "done": true,
   "txt": "ラール人形の間、キャンディ乱射のあと10秒間 必殺技ダメージ＋",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "over": {
      "7": 256,
      "8": 268,
      "9": 281
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Untouched King": {
   "done": true,
   "txt": "ラール人形の間、キャンディ乱射が当たってから10秒間 必殺技ダメージ＋（重ねられる数が書かれていないので1重）",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "over": {
      "7": 29,
      "8": 31,
      "9": 33
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Toy Army": {
   "done": true,
   "txt": "ラール人形の間、1秒ごとに火属性の味方の攻撃力＋（10重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "lux",
     "stk": 10,
     "over": {
      "7": 36,
      "8": 38,
      "9": 40
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Fire Downpour": {
   "done": true,
   "txt": "プレゼント砲弾の爆発のあと2秒間、0.3秒ごとにダメージ（6回）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "追い打ちプレゼント",
     "t": "skill",
     "c": 6,
     "edit": true,
     "m": 69,
     "tags": [
      "downpour"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Two-Gun Salute": {
   "done": true,
   "txt": "プレゼントキャノンのダメージ＋（スキルダメージとして計算）／プレゼント砲弾を2回追加",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "grp": "support",
     "over": {
      "7": 135,
      "8": 153,
      "9": 170
     }
    },
    {
     "k": "count",
     "hit": "sShell",
     "add": 2
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Uplifting Shot": {
   "done": true,
   "txt": "プレゼント砲弾が当たってから5秒間、攻撃力＋（6重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 6,
     "over": {
      "7": 40,
      "8": 43,
      "9": 46
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "First Taste of Sweetness": {
   "done": true,
   "txt": "火属性の印の付いた敵へのプレゼント砲弾の火属性ダメージ＋（付いている前提）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "tags": [
      "shell"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Heart's Benediction": {
   "done": true,
   "txt": "クルミ大佐は1秒ごと、巻き毛将軍は0.5秒ごとに周りの敵へ従者ダメージ（いる時間が書かれていないので1秒ぶん。回数は入力）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "追撃ドール（クルミ大佐）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0,
     "tags": [
      "minion",
      "kurumi"
     ],
     "over": {
      "7": 9.5,
      "8": 10.7,
      "9": 12
     }
    },
    {
     "k": "extra",
     "group": "support",
     "name": "追撃ドール（巻き毛将軍）",
     "t": "skill",
     "c": 2,
     "edit": true,
     "n": 1,
     "tags": [
      "minion",
      "general"
     ],
     "over": {
      "7": 48.8,
      "8": 55.2,
      "9": 61.6
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Heart's Trumpet": {
   "done": true,
   "txt": "おもちゃの攻撃速度+35%／おもちゃが当てるたびに10秒間 従者ダメージ＋（10重。従者のスキルダメージとして計算）／会心で10秒間 火属性の味方の攻撃力＋（10重）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 10,
     "tags": [
      "minion"
     ]
    },
    {
     "k": "atkPct",
     "n": 1,
     "to": "lux",
     "stk": 10,
     "over": {
      "7": 4.3,
      "8": 4.6,
      "9": 4.9
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Fairy Tale Rule": {
   "done": true,
   "txt": "全員が火属性のとき、プレゼント砲弾が当たってから12秒間、敵の火属性被ダメージ＋",
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "cond": "allLux",
     "over": {
      "7": 63,
      "8": 66,
      "9": 69
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Celebration Resumed": {
   "done": true,
   "txt": "ラール（聖夜）が出場するたびに、10秒間 火属性の主力の攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main",
     "cond": "mainSame",
     "over": {
      "7": 193,
      "8": 206,
      "9": 220
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Here Comes the Queen": {
   "done": true,
   "txt": "ウィップコマンド・キャンディ乱射で12秒間ゼンマイ女王（18秒に1回）。女王の射撃 85%（主力スキルLv1の画面。主力スキルのLvで伸びるとして計算）。射撃のたびの連携作戦と、ドールマスターの強化（251%）は、射撃の回数が分からないので入れていない（回数は入力）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "ゼンマイ女王の射撃",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 239,
     "lv": "main",
     "tags": [
      "minion",
      "queen"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Special Ammo": {
   "done": true,
   "txt": "プレゼント砲弾の範囲+50%・スキルダメージ +13%／全員が火属性のとき、砲弾が当たってから7秒間 敵のスキル被ダメージ +1.3%（20重）（ゲームの画面で確認）",
   "e": [
    {
     "k": "Bs",
     "raw": 0.13,
     "tags": [
      "shell"
     ]
    },
    {
     "k": "takenSkill",
     "raw": 0.013,
     "stk": 20,
     "to": "enemy",
     "cond": "allLux"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Ammo Rain": {
   "done": true,
   "txt": "ラール人形の間、攻撃力＋・射撃とキャンディ乱射で聖炎を付与",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "7": 277,
      "8": 287,
      "9": 297
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  }
 },
 "Ridge": {
  "Corrosive Vines": {
   "done": true,
   "txt": "種子の雨が当たってから6秒、敵の防御力 -11〜30（最大5重）。防御の式は空壺ノ王で実測と一致（2026-11-11）",
   "e": [
    {
     "k": "defDown",
     "n": 0,
     "stk": 5,
     "to": "enemy"
    }
   ]
  },
  "Root Grasp": {
   "done": true,
   "txt": "種球が付いている敵の防御力 -57〜151（種球は3秒、肥料注入で4.5秒）",
   "e": [
    {
     "k": "defDown",
     "n": 0,
     "to": "enemy"
    }
   ]
  },
  "Let Nature Thrive": {
   "done": true,
   "txt": "主力スキルで種子をもう1個発射",
   "e": [
    {
     "k": "count",
     "hit": "mSeed",
     "add": 1
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Nature's Guard": {
   "done": true,
   "txt": "主力スキルの種子がビーンシューターに育ち、8秒間 種を発射（スキル・主力スキルのLvで伸びる）。発射の間隔が書かれていないので、1秒に1発として8回（回数は入力）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "ビーンシューター",
     "t": "skill",
     "c": 8,
     "edit": true,
     "m": 25.5,
     "tags": [
      "bean"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Twin Sprouts": {
   "done": true,
   "txt": "主力スキルのダメージ＋／主力スキルとビーンシューターが50%の確率で種子をもう1つ（主力スキルの種子だけ期待値 +0.5個）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "grp": "main",
     "over": {
      "7": 50,
      "8": 56,
      "9": 63
     }
    },
    {
     "k": "count",
     "hit": "mSeed",
     "add": 0.5
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Overgrowth": {
   "done": true,
   "txt": "主力スキルのダメージ＋・種子の範囲+35%",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "grp": "main",
     "over": {
      "7": 67,
      "8": 76,
      "9": 85
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Vine Snare": {
   "done": true,
   "txt": "種子の減速が3重に。3重のとき、その敵への地属性ダメージ＋（3重になっている前提）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "over": {
      "9": 70
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "A Fortunate Yield": {
   "done": true,
   "txt": "エネルギー弾12発ごとに大型エネルギー弾（通常攻撃・主力スキルのLvで伸びる。回数は入力）",
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "大型エネルギー弾",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 87,
     "tags": [
      "bigBullet"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Tangled Mess": {
   "done": true,
   "txt": "通常攻撃ダメージ +29%／通常攻撃でエネルギー弾を2発追加（3発に）",
   "e": [
    {
     "k": "Bb",
     "raw": 0.29
    },
    {
     "k": "count",
     "hit": "bBullet",
     "add": 2
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Wild Growth": {
   "done": true,
   "txt": "通常攻撃ダメージ＋／主力スキルの通常攻撃強化 +50%（長さは火力に入れない）",
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "over": {
      "8": 133,
      "9": 148
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Bursting Pod": {
   "done": true,
   "txt": "通常攻撃ダメージ＋・エネルギー弾の範囲+30%",
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "over": {
      "7": 98,
      "8": 111,
      "9": 124
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Hardened Cone": {
   "done": true,
   "txt": "通常攻撃ダメージ＋／通常攻撃のブレイク効率＋（火力に入れない）",
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "over": {
      "7": 49,
      "8": 56,
      "9": 62
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Verdant Vigor": {
   "done": true,
   "txt": "必殺技で地脈を発動できる／地脈を発動してから15秒間、攻撃力＋（6重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 6,
     "over": {
      "7": 44,
      "8": 50,
      "9": 56
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Power Slide": {
   "done": true,
   "txt": "回避+1／回避してから8秒間、通常攻撃ダメージ＋",
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "over": {
      "7": 98,
      "8": 111,
      "9": 124
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Full Bloom": {
   "done": true,
   "txt": "中・遠距離の敵への与ダメージ＋（射撃なので当てはまる前提。ダメージの別枠として計算）",
   "e": [
    {
     "k": "mult",
     "n": 0,
     "over": {
      "7": 35,
      "8": 40,
      "9": 45
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Seed to Harvest": {
   "done": true,
   "txt": "必殺技ダメージ＋／最終撃のブレイク効率＋（火力に入れない）",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "over": {
      "7": 157,
      "8": 178,
      "9": 198
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Spring's Embrace": {
   "done": true,
   "txt": "必殺技のダメージを与えるたびに必殺技ダメージ＋（5重。必殺技が終わるとリセット）",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 5,
     "over": {
      "7": 26,
      "8": 30,
      "9": 33
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Sow and Reap": {
   "done": true,
   "txt": "必殺技から15秒間、攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Sense the Stir": {
   "done": true,
   "txt": "種子の雨のダメージ +9%・間隔 -30%（ヒットが 1/0.7 倍）",
   "e": [
    {
     "k": "Bs",
     "raw": 0.09,
     "tags": [
      "rain"
     ]
    },
    {
     "k": "countMul",
     "hit": "sRain",
     "mul": 1.4285714285714286
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Bouquet Blast": {
   "done": true,
   "txt": "種子の雨のダメージ＋・範囲+30%",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "rain"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Needle Seed": {
   "done": true,
   "txt": "支援スキル中、0.5秒ごとにスキルダメージ＋（スキルが終わるとリセット。長さが書かれていないので既定6重、20重まで入力できる）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 20,
     "stk0": 6,
     "over": {
      "7": 9,
      "8": 10,
      "9": 11
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Hasty Growth": {
   "done": true,
   "txt": "種球の持続 +50%・ダメージ +50%・地脈を付与",
   "e": [
    {
     "k": "Bs",
     "raw": 0.5,
     "tags": [
      "bulb"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Misplaced Bloom": {
   "done": true,
   "txt": "種球のダメージ +5%・範囲+50%／種球のダメージでもう一度種球が発動（同じ敵に1秒に1回。1回ぶん増やす）",
   "e": [
    {
     "k": "Bs",
     "raw": 0.05,
     "tags": [
      "bulb"
     ]
    },
    {
     "k": "count",
     "hit": "sBulb",
     "add": 1
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Cone Bomb": {
   "done": true,
   "txt": "種球のダメージ＋／種球がダメージを与えるたびに、近くの敵に種子（種球1回につき1回）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "bulb"
     ],
     "over": {
      "7": 65,
      "8": 74,
      "9": 82
     }
    },
    {
     "k": "extra",
     "group": "support",
     "name": "こぼれ種",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 1,
     "perTag": "bulb",
     "tags": [
      "coneSeed"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Sturdy Foundation": {
   "done": true,
   "txt": "種球の付いた敵への与ダメージ＋（付いている前提。ダメージの別枠として計算）",
   "e": [
    {
     "k": "mult",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Small Changes": {
   "done": true,
   "txt": "地属性の味方1人ごとに、チーム全員の攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all",
     "perLux": true
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Ensnaring Ground": {
   "done": true,
   "txt": "必殺技ダメージ＋／必殺技で地脈を付与",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "over": {
      "7": 287,
      "8": 324,
      "9": 362
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Turn the Tide": {
   "done": true,
   "txt": "レイセンの攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "7": 50,
      "8": 56,
      "9": 63
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Reblossom": {
   "done": true,
   "txt": "支援スキルがもう一度発動する（種子の雨・種球の回数を2倍。素質で足した支援スキルの追加ダメージは2倍にしていない）",
   "e": [
    {
     "k": "countMul",
     "hit": "sRain",
     "mul": 2
    },
    {
     "k": "countMul",
     "hit": "sBulb",
     "mul": 2
    }
   ],
   "note": "2026-11-14 説明文から（数字なし）"
  }
 },
 "Allie": {
  "Quick Sweep": {
   "done": true,
   "txt": "全員が水のとき、愛のしるしの上限が5に（4・5つ目の水属性ダメージ +3.3%×2）、1つにつき自身の会心率 +3%（5つ）。上限のとき主力スキルで粛清を出せる（回し方なので計算には入れない）",
   "e": [
    {
     "k": "W",
     "raw": 0.033,
     "stk": 2,
     "cond": "allLux"
    },
    {
     "k": "critRate",
     "raw": 0.03,
     "stk": 5,
     "cond": "allLux"
    }
   ]
  },
  "Multi Sweep": {
   "done": true,
   "txt": "通常攻撃・主力スキルのとき氷刃（スキル・主力スキルのLvで伸びる。4秒に1回。主力スキル1回に1発として数える）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "氷刃",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 318,
     "tags": [
      "iceBlade"
     ]
    }
   ]
  },
  "Dusting Vortex": {
   "done": true,
   "txt": "愛のしるしが上限のとき主力スキルで一掃を出せる。一掃でしるしを吸収して最大数の効果（回し方なので計算には入れない。しるしの効果はスキルのバフ・母の愛に入っている）",
   "e": []
  },
  "Sweep Extension": {
   "done": true,
   "txt": "おしおきモード中、印ダメージ +10%／霜が3・6のとき追加の華（霜華）468%（印。回数は入力）",
   "e": [
    {
     "k": "mark",
     "raw": 0.1
    },
    {
     "k": "extra",
     "group": "main",
     "name": "追加の華（霜華）",
     "t": "mark",
     "c": 1,
     "edit": true,
     "m": 468,
     "tags": [
      "frostBloom"
     ]
    }
   ]
  },
  "Cleaver Ready": {
   "done": true,
   "txt": "全員が水のとき、スキル会心率＋（Lv6で20%、(Max!)でそれ以上は上がらない）・スキル会心ダメージ＋。粛清のあとの氷刃の間隔短縮は未反映",
   "e": [
    {
     "k": "critRate",
     "n": 2,
     "ht": "skill",
     "cond": "allLux",
     "over": {
      "7": 20,
      "8": 20,
      "9": 20
     }
    },
    {
     "k": "critDmg",
     "n": 3,
     "ht": "skill",
     "cond": "allLux"
    }
   ]
  },
  "Clothesline Stance": {
   "done": true,
   "txt": "粛清の必殺技ダメージをスキルダメージに変換（粛清の大鉈の残像は必殺技のまま・未確認）／粛清・主力スキルのあと8秒、自身のスキルダメージ＋（6重）",
   "e": [
    {
     "k": "retype",
     "tags": [
      "purge"
     ],
     "t": "skill"
    },
    {
     "k": "Bs",
     "n": 0,
     "stk": 6,
     "over": {
      "7": 8.4,
      "8": 8.8,
      "9": 9.2
     }
    }
   ]
  },
  "Sweeper's Blow": {
   "done": true,
   "txt": "愛のしるしを得たあと8秒、ママのしつけ・氷刃（おしおき追加）のスキルダメージ＋（6重）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 6,
     "tags": [
      "shitsuke",
      "iceBlade"
     ],
     "over": {
      "7": 10.5,
      "8": 11,
      "9": 11.5
     }
    }
   ]
  },
  "Overtime Chore": {
   "done": true,
   "txt": "通常攻撃ダメージ＋／全員が水でおしおきモード中、通常攻撃の倍率＋（印の発動・霜華は未反映）",
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "over": {
      "7": 63,
      "8": 66,
      "9": 69
     }
    },
    {
     "k": "mult",
     "n": 1,
     "tags": [
      "basic"
     ],
     "cond": "allLux",
     "over": {
      "7": 79.3,
      "8": 92.2,
      "9": 108.5
     }
    }
   ]
  },
  "Wide Blade Arc": {
   "done": true,
   "txt": "全員が水のとき、一掃と通常攻撃を印ダメージに変換。通常攻撃ダメージ1.3%ごとに印ダメージ +1%（最大値あり）。エリーの印会心率 -100%",
   "e": [
    {
     "k": "retype",
     "tags": [
      "dust",
      "basic"
     ],
     "t": "mark",
     "cond": "allLux"
    },
    {
     "k": "markFromBb",
     "ratio": 0.7692307692307692,
     "n": 0,
     "cond": "allLux",
     "over": {
      "7": 210,
      "8": 220,
      "9": 230
     }
    },
    {
     "k": "critRate",
     "raw": -1,
     "ht": "mark",
     "cond": "allLux"
    }
   ]
  },
  "Pending Chore": {
   "done": true,
   "txt": "おしおきモード中、華を出すたびママポイント、9秒間 通常攻撃ダメージ＋（3重）。ママポイントの愛のしるしは回し方なので入れない",
   "e": [
    {
     "k": "Bb",
     "n": 1,
     "stk": 3,
     "over": {
      "7": 41,
      "8": 42,
      "9": 44
     }
    }
   ]
  },
  "Sweep Dash": {
   "done": true,
   "txt": "水属性の人数1人につき、エリーの水属性ダメージ＋（ダッシュで愛のしるしは回し方なので入れない）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "perLux": true
    }
   ]
  },
  "Silent Paws": {
   "done": true,
   "txt": "回避・シールドを得たあと8秒、エリーの攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "7": 30,
      "8": 33,
      "9": 37
     }
    }
   ]
  },
  "Repeated Sweep": {
   "done": true,
   "txt": "印ダメージを与えたあと5秒、自身の攻撃力＋（6重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 6
    }
   ]
  },
  "Purge Stance": {
   "done": true,
   "txt": "必殺技のあと15秒、エリーの攻撃力＋（2重。必殺技を使う主力のときだけ）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 2,
     "cond": "isMain",
     "over": {
      "7": 28,
      "8": 31.2,
      "9": 34.8
     }
    }
   ]
  },
  "Swift Wipe": {
   "done": true,
   "txt": "一掃の倍率＋（範囲の拡大は火力に入れない）",
   "e": [
    {
     "k": "mult",
     "n": 1,
     "tags": [
      "dust"
     ]
    }
   ]
  },
  "Mirror Blade": {
   "done": true,
   "txt": "粛清で残像を出し、追加の必殺技ダメージ／粛清の倍率＋（残像に倍率が乗るかは未確認なので、粛清だけに乗せる）",
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "粛清の残像",
     "t": "ult",
     "c": 1,
     "edit": true,
     "n": 0,
     "tags": [
      "purgeX"
     ],
     "over": {
      "7": 1551,
      "8": 1754,
      "9": 1956
     }
    },
    {
     "k": "mult",
     "n": 1,
     "tags": [
      "purge"
     ],
     "over": {
      "7": 35,
      "8": 39,
      "9": 44
     }
    }
   ]
  },
  "Frost Blade": {
   "done": true,
   "txt": "スイープスラッシュがアイスエッジを連続で放つ（スキル・支援スキルのLvで伸びる。何発出るか分からないので回数は入力。既定1発。スイープスラッシュへの効果は乗せない）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "アイスエッジ",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 77.8,
     "tags": [
      "iceEdge"
     ]
    }
   ]
  },
  "Repeat Sweep": {
   "done": true,
   "txt": "スイープスラッシュの回数 +8、スイープスラッシュの水属性ダメージ +20%",
   "e": [
    {
     "k": "count",
     "hit": "sSweep",
     "add": 8
    },
    {
     "k": "W",
     "raw": 0.2,
     "tags": [
      "sweepSlash"
     ]
    }
   ]
  },
  "Sweeper's Finale": {
   "done": true,
   "txt": "アイシクルスラッシュのあと追加 356%×3（スキル・支援スキルのLvで伸びる）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "追加の斬撃",
     "t": "skill",
     "c": 3,
     "edit": true,
     "m": 356,
     "tags": [
      "icicle"
     ]
    }
   ]
  },
  "Accidental Ruin": {
   "done": true,
   "txt": "氷晶が爆発して 356%（スキル・支援スキルのLvで伸びる。氷晶トラップの氷晶も爆発するかは未確認なので1回）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "氷晶の爆発",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 356,
     "tags": [
      "crystal"
     ]
    }
   ]
  },
  "Housework Hazard": {
   "done": true,
   "txt": "場にいる0.5秒ごとにスキルダメージ＋（4重）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 4,
     "over": {
      "7": 12,
      "8": 13,
      "9": 15
     }
    }
   ]
  },
  "Timber Splitter": {
   "done": true,
   "txt": "スイープスラッシュのスキルダメージ＋（ブレイク状態の敵へのさらに＋は未反映）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "sweepSlash"
     ],
     "over": {
      "9": 70.8
     }
    }
   ]
  },
  "Frosty Gale": {
   "done": true,
   "txt": "スイープスラッシュが4体以上に当たったとき水属性ダメージ＋（ボス1体を想定して既定は反映しない）",
   "off": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "tags": [
      "sweepSlash"
     ]
    }
   ]
  },
  "Crescent Icicle": {
   "done": true,
   "txt": "アイシクルスラッシュで氷晶が2つ増え、それぞれ追加ダメージ（スキル）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "氷晶トラップ",
     "t": "skill",
     "c": 2,
     "edit": true,
     "n": 0,
     "tags": [
      "crystal"
     ]
    }
   ]
  },
  "Deep Freeze": {
   "done": true,
   "txt": "アイシクルスラッシュと氷晶のスキルダメージ＋、エリート以上の敵にさらに＋",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "icicle",
      "crystal"
     ],
     "over": {
      "7": 52,
      "8": 59,
      "9": 66
     }
    },
    {
     "k": "Bs",
     "n": 1,
     "tags": [
      "icicle",
      "crystal"
     ],
     "over": {
      "7": 26,
      "8": 30,
      "9": 33
     }
    }
   ]
  },
  "Solitary Chill": {
   "done": true,
   "txt": "アイシクルスラッシュと氷晶が3体以下に当たったとき、水属性ダメージ＋",
   "e": [
    {
     "k": "W",
     "n": 0,
     "tags": [
      "icicle",
      "crystal"
     ]
    }
   ]
  },
  "Moonglow Haven": {
   "done": true,
   "txt": "水属性が3人のとき、チーム全員の水属性ダメージ＋",
   "e": [
    {
     "k": "W",
     "n": 0,
     "to": "all",
     "cond": "allLux"
    }
   ]
  },
  "Winter's Vigil": {
   "done": true,
   "txt": "サポーターが場にいるとき、エリーの水属性ダメージ＋（いる前提）",
   "e": [
    {
     "k": "W",
     "n": 0
    }
   ]
  },
  "Icy Aegis": {
   "done": true,
   "txt": "エリーの水属性ダメージ＋",
   "e": [
    {
     "k": "W",
     "n": 0,
     "over": {
      "9": 70
     }
    }
   ]
  }
 },
 "Chaton": {
  "Area Explosion": {
   "done": true,
   "txt": "ネコ神爆弾が着地するたびに追加ダメージ（スキル・主力スキルのLvで伸びる。爆弾1つにつき1回）／ネコ神爆弾のスキルダメージ +25%",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "着地の追加ダメージ",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 20.7,
     "perTag": "bomb",
     "tags": [
      "bombLand"
     ]
    },
    {
     "k": "Bs",
     "raw": 0.25,
     "tags": [
      "bomb"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Overwhelming Throw": {
   "done": true,
   "txt": "長押しでネコ神爆弾を2つ追加（4つに）／ネコ神爆弾のスキルダメージ +25%",
   "e": [
    {
     "k": "count",
     "hit": "mBomb",
     "add": 2
    },
    {
     "k": "Bs",
     "raw": 0.25,
     "tags": [
      "bomb"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Efficient Use": {
   "done": true,
   "txt": "跳ね返りが終わると火種。長押しで火種を使い、5秒間 自身のスキル会心ダメージ＋、ネコ神爆弾改（跳ね返らない）を1つ投げる",
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "ht": "skill"
    },
    {
     "k": "extra",
     "group": "main",
     "name": "ネコ神爆弾改",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 1,
     "tags": [
      "bombKai"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Chain Bounce": {
   "done": true,
   "txt": "ネコ神爆弾の跳ね返り+1（ボス1体なので回数は増やさない）／ネコ神爆弾のダメージのときだけ攻撃力＋",
   "e": [
    {
     "k": "atkPctHit",
     "n": 0,
     "tags": [
      "bomb"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Deadly Verdict": {
   "done": true,
   "txt": "ネコ神爆弾の会心ダメージ＋／ネコ神爆弾の会心で、10秒間 ネコ神爆弾のスキルダメージ＋（5重）",
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "tags": [
      "bomb"
     ],
     "over": {
      "7": 35,
      "8": 39,
      "9": 44
     }
    },
    {
     "k": "Bs",
     "n": 1,
     "stk": 5,
     "tags": [
      "bomb"
     ],
     "over": {
      "8": 33.3,
      "9": 37.1
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Meowth's Curse": {
   "done": true,
   "txt": "魔痕のダメージ間隔 -50%（魔痕のヒットが2倍）／魔痕が付いた敵へのスキルダメージ +10%（付いている前提）",
   "e": [
    {
     "k": "countMul",
     "hit": "mScar",
     "mul": 2
    },
    {
     "k": "Bs",
     "raw": 0.1
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Reincarnation of Darkness": {
   "done": true,
   "txt": "空に堕ちる焔のスキルダメージ +10%／魔痕の付いた敵にポジトロンシュートが当たると、魔痕のダメージ倍率 +85%（3重。倍率の掛け算として計算）",
   "e": [
    {
     "k": "Bs",
     "raw": 0.1,
     "tags": [
      "fall"
     ]
    },
    {
     "k": "mult",
     "raw": 0.85,
     "stk": 3,
     "tags": [
      "scar"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Mark of Darkness": {
   "done": true,
   "txt": "空に堕ちる焔のスキルダメージ＋／通常攻撃が魔痕の付いた敵に当たると追加ダメージ（スキル・1秒に1回。回数は入力）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "fall"
     ]
    },
    {
     "k": "extra",
     "group": "basic",
     "name": "漆黒の刻印の追加ダメージ",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 1,
     "tags": [
      "markDark"
     ],
     "over": {
      "7": 419,
      "8": 474,
      "9": 529
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Lucky Bullet": {
   "done": true,
   "txt": "空に堕ちる焔のスキルダメージ＋／ポジトロンシュートの会心で主力スキルのクールタイムをリセット、12秒間 空に堕ちる焔のスキルダメージ＋（会心が出る前提）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "fall"
     ],
     "over": {
      "7": 66,
      "8": 75,
      "9": 84
     }
    },
    {
     "k": "Bs",
     "n": 1,
     "tags": [
      "fall"
     ],
     "over": {
      "8": 21,
      "9": 23
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Hunting Mark": {
   "done": true,
   "txt": "魔痕の会心のあと4秒間、魔痕のダメージのときだけ攻撃力＋（10重）",
   "e": [
    {
     "k": "atkPctHit",
     "n": 0,
     "stk": 10,
     "tags": [
      "scar"
     ],
     "over": {
      "8": 7.3,
      "9": 8.1
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Dominant Firepower": {
   "done": true,
   "txt": "オートトリガーが連射に（魔眼解放中は攻撃速度+60%。火力には入れない）／印を発動すると5秒間 攻撃力＋（5重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 5,
     "over": {
      "8": 10.9,
      "9": 12.2
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Mobile Combat": {
   "done": true,
   "txt": "回避+1／主力スキルのあと6秒間、火属性ダメージ＋",
   "e": [
    {
     "k": "W",
     "n": 0,
     "over": {
      "7": 31,
      "8": 35,
      "9": 38
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Foe Annihilation": {
   "done": true,
   "txt": "HP20%より上の敵への火属性ダメージ＋",
   "e": [
    {
     "k": "W",
     "n": 0,
     "over": {
      "7": 65,
      "8": 74,
      "9": 82
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Curse Fall": {
   "done": true,
   "txt": "必殺技と魔眼解放中のインフィニティフレアが、アビスグレアの付いた敵に当たるたびに追加の必殺技ダメージ（当たった回数ぶん）",
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "覗き込む闇（必殺技）",
     "t": "ult",
     "c": 1,
     "edit": true,
     "n": 0,
     "perTag": "ult",
     "tags": [
      "curse"
     ],
     "over": {
      "8": 72.6,
      "9": 81
     }
    },
    {
     "k": "extra",
     "group": "basic",
     "name": "覗き込む闇（インフィニティフレア）",
     "t": "ult",
     "c": 1,
     "edit": true,
     "n": 0,
     "perTag": "flare",
     "tags": [
      "curse"
     ],
     "over": {
      "8": 72.6,
      "9": 81
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Penetrating Bullet": {
   "done": true,
   "txt": "魔眼解放が20秒に（長さは火力に入れない）／必殺技ダメージ＋／インフィニティフレアが貫通",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "over": {
      "7": 196,
      "8": 222,
      "9": 247
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Doom's Echo": {
   "done": true,
   "txt": "アビスグレアが爆発後も残る／アビスグレアの付いた敵への火属性ダメージ＋（付いている前提）",
   "e": [
    {
     "k": "W",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Ambush Operation": {
   "done": true,
   "txt": "支援スキルの射撃が当たるたびに黒き祝福（Lv1→2→3）と追加ダメージ（スキル・支援スキルのLvで伸びる）。3回の射撃で Lv1・Lv2・Lv3 を1回ずつ",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "黒き祝福 Lv1",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 350.7,
     "tags": [
      "bless"
     ]
    },
    {
     "k": "extra",
     "group": "support",
     "name": "黒き祝福 Lv2",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 467.6,
     "tags": [
      "bless"
     ]
    },
    {
     "k": "extra",
     "group": "support",
     "name": "黒き祝福 Lv3",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 526.2,
     "tags": [
      "bless"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Strike While the Iron is Hot": {
   "done": true,
   "txt": "支援スキルのスキルダメージ +15.6%／貫通弾の会心で追加の射撃（1回の支援スキルで2回まで。会心が出る前提で+2回）",
   "e": [
    {
     "k": "Bs",
     "raw": 0.156,
     "grp": "support"
    },
    {
     "k": "count",
     "hit": "sRoll",
     "add": 2
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Evil Eye Gaze": {
   "done": true,
   "txt": "支援スキルのスキルダメージ＋／魔眼が8秒間 0.4秒ごとにダメージ（20回）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "grp": "support"
    },
    {
     "k": "extra",
     "group": "support",
     "name": "魔眼の射手",
     "t": "skill",
     "c": 20,
     "edit": true,
     "n": 1,
     "tags": [
      "eye"
     ],
     "over": {
      "7": 80.7,
      "8": 91.2,
      "9": 101.7
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Excess Amplification": {
   "done": true,
   "txt": "黒き祝福の付いた敵へのスキルダメージ＋（祝福のLv1つごと。Lv3として3重）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 3
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Relentless Suppression": {
   "done": true,
   "txt": "支援スキル中、1秒ごとに火属性のスキルダメージ＋（最大10重。支援スキルは数秒なので既定3重）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 10,
     "stk0": 3,
     "grp": "support",
     "over": {
      "7": 12.5,
      "8": 14.1,
      "9": 15.8
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Combat Frenzy": {
   "done": true,
   "txt": "支援スキルのスキルダメージ +25.6%／射撃のたびに貫通弾を2発追加（ローリングと同じ倍率として計算）",
   "e": [
    {
     "k": "Bs",
     "raw": 0.256,
     "grp": "support"
    },
    {
     "k": "extra",
     "group": "support",
     "name": "追加の貫通弾",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 572.5,
     "lv": "support",
     "perTag": "roll",
     "tagMul": 2,
     "tags": [
      "pierce",
      "pierceX"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Core Blast": {
   "done": true,
   "txt": "支援スキルのスキルダメージ +12%／貫通弾が当たると小型貫通弾12発に分裂（スキル・支援スキルのLvで伸びる。ローリング1回に3回まで＝貫通弾1発につき12発として計算）",
   "e": [
    {
     "k": "Bs",
     "raw": 0.12,
     "grp": "support"
    },
    {
     "k": "extra",
     "group": "support",
     "name": "小型貫通弾",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 25.1,
     "perTag": "pierce",
     "tagMul": 12,
     "tags": [
      "split"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "One Stone Two Birds": {
   "done": true,
   "txt": "自身のスキルダメージ＋／射撃のたびに、ぷにぷにボム2発が3回跳ねてダメージ（射撃1回につき6回）",
   "e": [
    {
     "k": "Bs",
     "n": 0
    },
    {
     "k": "extra",
     "group": "support",
     "name": "ぷにぷにボム",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 1,
     "perTag": "roll",
     "tagMul": 6,
     "tags": [
      "puni"
     ],
     "over": {
      "7": 86.4,
      "8": 97.7,
      "9": 109
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Minor Fling": {
   "done": true,
   "txt": "HP30%未満のノーマル敵を即撃破／HP80%未満のエリート以上に、支援スキルの火属性ダメージ＋（ほとんどの時間あてはまるので既定で入れる）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "grp": "support"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Burnt Rifling": {
   "done": true,
   "txt": "支援スキルの会心のたびに、その支援スキルのスキルダメージ＋（5重）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 5,
     "grp": "support"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Burning Passion": {
   "done": true,
   "txt": "火属性の味方の攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "lux"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Energy Overflow": {
   "done": true,
   "txt": "SPが上限になると20秒間、スキルダメージ＋",
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Swift Assault": {
   "done": true,
   "txt": "支援スキル中、スキルダメージ＋",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "grp": "support"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  }
 },
 "Freesia": {
  "Realm of Frost": {
   "done": true,
   "txt": "支援スキルのスキルダメージ +10%・氷華の範囲+60%",
   "e": [
    {
     "k": "Bs",
     "raw": 0.1,
     "grp": "support"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Chill Forecast": {
   "done": true,
   "txt": "支援スキルのスキルダメージ +10%・氷華の数が増える（いくつ増えるか書かれていないので、数は増やさない）",
   "e": [
    {
     "k": "Bs",
     "raw": 0.1,
     "grp": "support"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Penetrating Chill": {
   "done": true,
   "txt": "同じ敵に支援スキルのダメージを与えるたびに、スキルダメージ＋（12重）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 12,
     "over": {
      "7": 17,
      "8": 19,
      "9": 21
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Winter's Grip": {
   "done": true,
   "txt": "支援スキルが当たってから7秒間、敵の水属性被ダメージ＋（重ねられる数はLvで4〜8。最大の8で計算、入力で変えられる）",
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "stk": 8
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Crackling Zero": {
   "done": true,
   "txt": "氷華が消えると氷の種、2秒後にダメージ（氷華1つにつき1回）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "氷の種",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0,
     "perTag": "flower",
     "tagDiv": 2,
     "tags": [
      "seed"
     ],
     "over": {
      "7": 167,
      "8": 189,
      "9": 211
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Ocean of Law": {
   "done": true,
   "txt": "狂化中、寒冷・凍結の敵に通常攻撃が当たってから3秒間、攻撃力＋（10重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 10
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Blessing of Faith": {
   "done": true,
   "txt": "狂化中に支援スキルを使うと狂化+3秒、15秒間 スキルダメージ＋（3重）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 3,
     "over": {
      "7": 42,
      "8": 48,
      "9": 53
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Power of Redemption": {
   "done": true,
   "txt": "場にいるあいだ、1秒ごとに攻撃力＋（25重。場を離れるとリセット）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 25
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Temporal Revival": {
   "done": true,
   "txt": "支援スキルのあと、確率で15秒間 チーム全員の通常攻撃ダメージ＋（2重）。確率の期待値で計算",
   "e": [
    {
     "k": "Bb",
     "n": 1,
     "to": "all",
     "stk": 2,
     "probN": 0,
     "probOver": {
      "7": 60,
      "8": 60,
      "9": 70
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Guardian's Heart": {
   "done": true,
   "txt": "自分以外が水属性のとき、チーム全員の会心率＋",
   "e": [
    {
     "k": "critRate",
     "n": 0,
     "to": "all",
     "cond": "allLux",
     "over": {
      "7": 15,
      "8": 17,
      "9": 19
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Silent Prayer": {
   "done": true,
   "txt": "必殺技ダメージ＋・必殺技で水流を付与",
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Wuthering Cold Snap": {
   "done": true,
   "txt": "狂化中にスキルを使ってから15秒間、通常攻撃ダメージ＋（3重）",
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "stk": 3,
     "over": {
      "7": 119,
      "8": 134,
      "9": 150
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Frost Slash": {
   "done": true,
   "txt": "狂化のとき周りの敵を3秒凍結／必殺技のあと10秒間、寒冷・凍結のエリート以上への通常攻撃が50%の確率でダメージ＋（期待値で計算）",
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "prob": 0.5,
     "over": {
      "7": 287,
      "8": 324,
      "9": 362
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Ice Mist Barrier": {
   "done": true,
   "txt": "主力スキルの終わりに氷霧（10秒）。中の敵に、味方の通常攻撃ダメージ +13%",
   "e": [
    {
     "k": "Bb",
     "raw": 0.13,
     "to": "all"
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Rapid Verdict": {
   "done": true,
   "txt": "主力スキルがチャージできなくなる（旋風斬りの回数は入力で減らす）。終わりに範囲ダメージ（スキル・主力スキルのLvで伸びる）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "スキル終了時の攻撃（即断即決）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 179,
     "lv": "main"
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Elemental Sublimation": {
   "done": true,
   "txt": "主力スキルのたびに、次の必殺技のダメージ＋・狂化中の通常攻撃ダメージ＋（3重）",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 3
    },
    {
     "k": "Bb",
     "n": 1,
     "stk": 3,
     "tags": [
      "berserk"
     ]
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Doomsday Blessing": {
   "done": true,
   "txt": "主力スキルのあと9秒、攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Soul Extraction": {
   "done": true,
   "txt": "狂化中に主力スキルを使ってから7秒、攻撃力＋（狂化中の前提）",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Whirlwind Frenzy": {
   "done": true,
   "txt": "主力スキルのスキルダメージ +120%。攻撃回数+2、さらに0.5秒チャージごとに+2（最大3.6秒で+14）なので +16回",
   "e": [
    {
     "k": "Bs",
     "raw": 1.2,
     "grp": "main"
    },
    {
     "k": "count",
     "hit": "mSwirl",
     "add": 16
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Unstoppable March": {
   "done": true,
   "txt": "主力スキルの間、ダメージを与えるたびにスキルダメージ +4.6%（24重）",
   "e": [
    {
     "k": "Bs",
     "raw": 0.046,
     "stk": 24
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Limits of Oblivion": {
   "done": true,
   "txt": "主力スキルの間、1.5秒ごとに氷の斧（スキル）。最大チャージ3.6秒で2回",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "氷の斧（雪の忘れ物）",
     "t": "skill",
     "c": 2,
     "edit": true,
     "n": 0
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Frost Gift": {
   "done": true,
   "txt": "寒冷か凍結のエリート以上の敵へのダメージが、50%の確率で＋（期待値。主力スキルのダメージとして計算）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "grp": "main",
     "prob": 0.5
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Frost Ward": {
   "done": true,
   "txt": "狂化中、主力スキルで攻撃するあいだ1秒ごとにスキルダメージ＋（3.6秒で3重まで。既定は平均の2重）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "grp": "main",
     "stk": 3,
     "stk0": 2
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Victorious Pursuit": {
   "done": true,
   "txt": "狂化時間が延びる（火力に入れない）",
   "e": [],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Desperate Counterattack": {
   "done": true,
   "txt": "回避+1・SP（火力に入れない）",
   "e": [],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Tit-for-Tat": {
   "done": true,
   "txt": "必殺技で水属性の印を発動できる。発動で印ダメージ 175%・寒冷。8秒間 攻撃力＋（5重）",
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "印ダメージ（寒波襲来）",
     "t": "mark",
     "c": 1,
     "edit": true,
     "m": 175
    },
    {
     "k": "atkPct",
     "n": 0,
     "stk": 5
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Ice Vortex": {
   "done": true,
   "txt": "必殺技ダメージ＋。必殺技が当たるたびに、その狂化中の会心ダメージ＋（20重。既定は必殺技の3ヒットぶんの3重）。数字は控えと英語Wikiの値（日本語Wikiの文の数字は違う）",
   "e": [
    {
     "k": "Bu",
     "n": 0
    },
    {
     "k": "critDmg",
     "n": 1,
     "stk": 20,
     "stk0": 3,
     "tags": [
      "berserk",
      "ult"
     ]
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  },
  "Localized Snowfall": {
   "done": true,
   "txt": "狂化中、支援スキルのあと6秒、通常攻撃が30%の確率で氷華を生成（氷華と爆発・支援スキルのLvで伸びる）。狂化中の通常攻撃1周（10回）×30%で3回として計算（回数は入力）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "氷華（極地降雪）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "m": 556.6,
     "lv": "support",
     "tags": [
      "flower"
     ]
    },
    {
     "k": "extra",
     "group": "support",
     "name": "氷華の爆発（極地降雪）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "m": 836.3,
     "lv": "support",
     "tags": [
      "flower"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Frost Warning": {
   "done": true,
   "txt": "寒冷か凍結の敵に攻撃が当たると、追加で範囲ダメージ（スキル・支援スキルのLvで伸びる）。間隔が書かれていないので1回分（回数は入力）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "追加の範囲ダメージ（霜害警告）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 224,
     "lv": "support"
    }
   ],
   "note": "2026-11-14 英語Wikiの数字で作成（素質の確認はまだ。控えの文を参考）"
  }
 },
 "Minova": {
  "Ultimatum": {
   "done": true,
   "txt": "三塁打が使えるようになる（スキル・主力スキルのLvで伸びる）。三塁打中はダメージを受けない",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "三塁打",
     "t": "skill",
     "c": 2,
     "edit": true,
     "m": 320,
     "tags": [
      "triple"
     ]
    },
    {
     "k": "extra",
     "group": "main",
     "name": "三塁打（最後）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 479,
     "tags": [
      "triple"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Clan Clash Artistry": {
   "done": true,
   "txt": "三塁打の倍率 +64.4%／主力スキルで光の印を発動すると、二塁打の倍率 +64.4%・間隔 -30%（印が出る前提）。三塁打の追加ダメージは値が分からないので入れていない",
   "e": [
    {
     "k": "mult",
     "raw": 0.644,
     "tags": [
      "triple",
      "double"
     ]
    },
    {
     "k": "countMul",
     "hit": "mDouble",
     "mul": 1.4285714285714286
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Ashwind Rhythm": {
   "done": true,
   "txt": "主力スキルのあと6秒間、攻撃速度+20%・通常攻撃ダメージ＋",
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Unyielding Strength": {
   "done": true,
   "txt": "通常攻撃が当たるたびに、次の主力スキルのスキルダメージ＋（6重）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 6,
     "grp": "main",
     "over": {
      "9": 46
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "On a Roll": {
   "done": true,
   "txt": "主力スキル中、当たるたびにスキルダメージ＋（6重）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 6,
     "grp": "main"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Board Tricks": {
   "done": true,
   "txt": "主力スキル（三塁打を含む）のダメージ倍率 +430%（倍率の掛け算として計算。ほかの素質の追加ダメージには乗せない）／光の印を発動してから8秒間、敵のスキル被ダメージ +27%",
   "e": [
    {
     "k": "mult",
     "raw": 4.3,
     "tags": [
      "main",
      "triple"
     ]
    },
    {
     "k": "takenSkill",
     "raw": 0.27,
     "to": "enemy"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "No Respite": {
   "done": true,
   "txt": "二塁打が3連撃に・スキルダメージ +47%／主力スキルから2秒以内の二塁打は、当たるたびに追加ダメージ（3連撃ぶん3回）",
   "e": [
    {
     "k": "Bs",
     "raw": 0.47,
     "tags": [
      "double"
     ]
    },
    {
     "k": "extra",
     "group": "main",
     "name": "連続打撃の追加ダメージ",
     "t": "skill",
     "c": 3,
     "edit": true,
     "tags": [
      "noRespite"
     ],
     "m": 184
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Light Burn": {
   "done": true,
   "txt": "主力スキルのクールタイム-4秒／主力スキルから5秒間、スキルダメージ＋",
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Radiant Glow": {
   "done": true,
   "txt": "主力スキルが当たると追加ダメージ（主力スキル1回に1回）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "光輝炸裂",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0,
     "tags": [
      "glowBurst"
     ],
     "over": {
      "7": 900,
      "8": 1017,
      "9": 1135
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Nebulous Reverb": {
   "done": true,
   "txt": "必殺技で光の印（落雷 195%の印ダメージ）／必殺技のあと5秒間、スキルダメージ＋",
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "落雷（星雲の誓い）",
     "t": "mark",
     "c": 1,
     "edit": true,
     "m": 195,
     "tags": [
      "thunder"
     ]
    },
    {
     "k": "Bs",
     "n": 0,
     "over": {
      "8": 473,
      "9": 528
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Starlit Sky": {
   "done": true,
   "txt": "味方が支援スキルを使ってから10秒間、ミネルバの攻撃力＋（2重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 2,
     "over": {
      "9": 70
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "More Than Just Pretty": {
   "done": true,
   "txt": "通常攻撃の5撃目が当たってから6秒間、敵の光属性被ダメージ＋",
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Home Court Advantage": {
   "done": true,
   "txt": "主力スキルのあと6秒間、攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Urgent Reinforcement": {
   "done": true,
   "txt": "必殺技ダメージ＋・必殺技のSP消費+25%",
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Flash of Starlight": {
   "done": true,
   "txt": "必殺技のダメージ間隔 -30%（ヒットが 1/0.7 倍）／必殺技ダメージ＋",
   "e": [
    {
     "k": "countMul",
     "hit": "uAsh",
     "mul": 1.4285714285714286
    },
    {
     "k": "Bu",
     "n": 0,
     "over": {
      "7": 96,
      "8": 108,
      "9": 121
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Weakness Strike": {
   "done": true,
   "txt": "必殺技中、フォルモントとネールモントが参戦して追加の必殺技ダメージ（×2と×1）",
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "フォルモント・ネールモント",
     "t": "ult",
     "c": 2,
     "edit": true,
     "n": 0,
     "tags": [
      "moon"
     ],
     "over": {
      "7": 702,
      "8": 793,
      "9": 885
     }
    },
    {
     "k": "extra",
     "group": "ult",
     "name": "フォルモント・ネールモント（大）",
     "t": "ult",
     "c": 1,
     "edit": true,
     "n": 1,
     "tags": [
      "moon"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Four-Star Wanted Level": {
   "done": true,
   "txt": "支援スキルのスキルダメージ +15%／星芒が4つに",
   "e": [
    {
     "k": "Bs",
     "raw": 0.15,
     "grp": "support"
    },
    {
     "k": "count",
     "hit": "sStar",
     "add": 2
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Radiant Burst": {
   "done": true,
   "txt": "星芒のスキルダメージ +44%・範囲+50%",
   "e": [
    {
     "k": "Bs",
     "raw": 0.44,
     "tags": [
      "star"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Shutout Desire": {
   "done": true,
   "txt": "主力が星芒の付いた敵に当てると、ミネルバの追加ダメージ（1秒に1回。回数は入力、既定は支援スキル1回につき1回）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "完封欲求",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0,
     "tags": [
      "shutout"
     ],
     "over": {
      "7": 166,
      "8": 184,
      "9": 203
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Optimal Hit Zone": {
   "done": true,
   "txt": "星芒の付いた敵へのスキルダメージ＋（星芒1つごと。最大4重・既定2重、総長の名声があれば4にする）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 4,
     "stk0": 2,
     "over": {
      "7": 28,
      "8": 32,
      "9": 36
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Final Score": {
   "done": true,
   "txt": "星芒の付いた敵1体ごとに星芒の爆発のスキルダメージ＋（最大4重。ボス1体なら1重なので既定1重）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 4,
     "stk0": 1,
     "tags": [
      "star"
     ]
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Star Core Crumbled": {
   "done": true,
   "txt": "星芒のダメージで流星。主力が触れると星芒+1、8秒間 主力の攻撃力 +18%（値は控えのとおり）",
   "e": [
    {
     "k": "atkPct",
     "raw": 0.18,
     "to": "main"
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Perfect Arc": {
   "done": true,
   "txt": "支援スキルのとき、追加ダメージ4回と星芒",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "ジャストミート",
     "t": "skill",
     "c": 4,
     "edit": true,
     "n": 0,
     "tags": [
      "arc"
     ],
     "over": {
      "9": 727
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Fervent Applause": {
   "done": true,
   "txt": "星芒のダメージから8秒間、範囲内の主力の攻撃力＋（8重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main",
     "stk": 8,
     "over": {
      "7": 28,
      "8": 32,
      "9": 36
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Three Base Hit": {
   "done": true,
   "txt": "支援スキルが3体以上に当たると、クールタイム-3秒・8秒間 チーム全員の攻撃力＋（ボス1体を想定して既定は反映しない）",
   "off": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all",
     "over": {
      "7": 97,
      "8": 110,
      "9": 123
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Radiant Synergy": {
   "done": true,
   "txt": "光属性の味方1人ごとに、チーム全員の攻撃力＋（3重まで）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all",
     "perLux": true
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Ashwind's Wrath": {
   "done": true,
   "txt": "必殺技で光明を付与／支援スキルのあと、次の必殺技のダメージ＋（3重）",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 3,
     "over": {
      "7": 42,
      "8": 48,
      "9": 53
     }
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Home Run State": {
   "done": true,
   "txt": "ミネルバの攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-13）の値で作成"
  },
  "Oath Satellite": {
   "done": true,
   "txt": "主力にシールド（火力に入れない）",
   "e": [],
   "note": "2026-11-14 火力に関係しない"
  }
 },
 "Kaede": {
  "Dancing Fire Blade": {
   "done": true,
   "txt": "主力の盾が当たるたび、分裂弾 88%（スキル）と、一葉の刃 43%×2（スキル）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "分裂弾",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 245,
     "lv": "main"
    },
    {
     "k": "extra",
     "group": "main",
     "name": "一葉の刃",
     "t": "skill",
     "c": 2,
     "edit": true,
     "m": 120,
     "lv": "main"
    }
   ],
   "note": "2026-12-04 ゲームの素質プレビュー（スキルLv1: 88%・43%）。主力スキルLv4の画面（153%・75%）を、主力スキルの盾の一撃のLv4→Lv10の伸び（183→293%）で換算した値（245・120）。盾の攻撃は1回として計算"
  },
  "Layered Fallen Leaves": {
   "done": true,
   "txt": "主力スキルの盾の追加ダメージ 104%（スキル）。強化主力スキル（落火散華・錦火）では 209%",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "盾の追加ダメージ",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 293,
     "lv": "main"
    }
   ],
   "note": "2026-12-04 ゲームの素質プレビュー（スキルLv1: 104%＝主力スキルの盾の一撃のLv1と同じ）。Lv10は盾の一撃の293%と同じとして計算。強化主力スキルの209%（Lv10では585%）は、強化版を計算に入れていないので未反映"
  },
  "Falling Fire Frenzy": {
   "done": false,
   "txt": "錦焔斬の範囲拡大・225%（通常攻撃ダメージ）、烈炎の痕（8秒・4重）1つにつき錦焔斬の倍率 +9%",
   "e": [],
   "note": "2026-12-04 ゲームの素質プレビューの文。錦焔斬がどのスキルの技か未確認なので、まだ計算に入れていない。錦焔斬は、熾炎の効果中に通常攻撃の3撃目が変わる技（錦火の変奏の文より）"
  },
  "Brocade Flame Echo": {
   "done": false,
   "txt": "錦焔斬を追加で1回。熾炎を獲得すると10秒間 通常攻撃ダメージ +20%",
   "e": [],
   "note": "2026-12-04 ゲームの素質プレビューの文（後半は切れている）。錦焔斬・熾炎の仕組みが未確認なので、まだ計算に入れていない。錦焔斬は、熾炎の効果中に通常攻撃の3撃目が変わる技（錦火の変奏の文より）"
  },
  "Unceasing Petals": {
   "done": false,
   "txt": "華一輪が強化され 105%×4（スキル。支援スキルLv5 では 199%×4・Lv7 では 243%×4。Lv10 換算で約295%×4）。気くばり中、華一輪・一葉の刃で会心すると旋刃+1（0.75秒ごとに1まで）",
   "e": [],
   "note": "2026-12-04 ゲームの素質プレビュー（スキルLv1）。105%×4が華一輪を置き換えるのか追加なのか未確認で、華一輪の回数も仮なので、まだ計算に入れていない"
  },
  "Fierce Whirl": {
   "done": false,
   "txt": "支援スキルの後、1秒ごとに旋刃+1（6まで）。気くばり中、旋刃を得るたびに一葉の刃 162%（スキル。支援スキルLv5 では 307%・Lv7 では 375%。Lv10 換算で約454%）＋火属性の印：聖炎",
   "e": [],
   "note": "2026-12-04 ゲームの素質プレビューの文。気くばりの長さ・旋刃の仕組みが未確認なので、まだ計算に入れていない"
  },
  "Brocade Pierce: Cross": {
   "done": false,
   "txt": "支援スキルの後、通常攻撃の1撃目と錦穿火を交互に援護。錦穿火のたびに6秒間 通常攻撃ダメージ +10%（3重まで）",
   "e": [],
   "note": "2026-12-04 ゲームの素質プレビュー。援護の時間・回数が未確認なので、まだ計算に入れていない"
  },
  "Brocade Pierce: Accumulate": {
   "done": true,
   "txt": "錦穿火のたびに追加で 429%（通常攻撃）。錦穿火の会心率 +20%",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "錦穿火の追加ダメージ",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 1200,
     "lv": "support",
     "tags": [
      "pierce"
     ]
    },
    {
     "k": "critRate",
     "raw": 0.2,
     "tags": [
      "pierce"
     ],
     "ht": "basic"
    }
   ],
   "note": "2026-12-04 ゲームの素質プレビュー（スキルLv1: 429%、支援スキルLv5: 810%、Lv7: 990%＝どれも錦穿火と同じ）。Lv10は錦穿火の1200%と同じとして計算。錦穿火は1回として計算。錦穿火の通常攻撃会心率+20%は錦穿火のヒットだけに入れている"
  },
  "Refined Leaf Blade": {
   "done": true,
   "txt": "一葉の刃が当たるたび、追加で攻撃力の{n}%（スキル）。一葉の刃は舞い踊る火刃の2発として計算",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "一葉の刃の追加ダメージ",
     "t": "skill",
     "c": 2,
     "edit": true,
     "n": 0
    }
   ],
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1 45%・Lv6 180%、Lv2〜5は等差で推定）。一葉の刃の回数は、舞い踊る火刃の分裂弾が2発として仮に2回（灼熱の追撃・激しき旋廻の分は入れていない）"
  },
  "Resonant Leaf Blade": {
   "done": true,
   "txt": "一葉の刃が当たると8秒間、チームの火属性のスキルダメージ +",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "to": "lux"
    }
   ],
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1 12%・Lv6 48%、Lv2〜5は等差で推定）。8秒間の効果は常時として計算"
  },
  "Scorching Pursuit": {
   "done": false,
   "txt": "熾炎の効果中、支援のスキルダメージのたびにカエデが 攻撃力の45%（スキル。Lv6 180%）を1秒ごとに1回まで（一葉の刃のダメージ扱い）",
   "e": [],
   "note": "2026-12-04 ゲームの素質プレビュー。熾炎の長さと、支援のスキルダメージの回数が未確認なので、まだ計算に入れていない"
  },
  "Brocade Flame Variation": {
   "done": true,
   "txt": "カエデの通常攻撃ダメージ＋。熾炎中は3撃目が錦焔斬に変わり火属性の印・焔華（28%）が出る（錦焔斬・焔華は未反映）",
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1 15%・Lv6 60%、Lv2〜5は等差で推定。焔華の28%は主力スキルの印ダメージと同じ値で、スキルLvで伸びるとみた）。通常攻撃ダメージ＋だけ計算に入れた"
  },
  "Raging Brocade Flame": {
   "done": true,
   "txt": "錦焔斬が印付きの敵に当たると8秒間、カエデの通常攻撃ダメージ＋",
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "off": true,
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1 15%・Lv6 60%、Lv2〜5は等差で推定）。錦焔斬を出せる条件（熾炎・印）は確認できないので、既定ではオフ"
  },
  "Flame Veil": {
   "done": true,
   "txt": "エリート以上の敵への通常攻撃ダメージ＋（錦焔斬の倍率＋は未反映）",
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "off": true,
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1 5%・7.5%、Lv6 20%・30%、Lv2〜5は等差で推定）。エリート以上の敵のときだけなので、既定ではオフ。錦焔斬の倍率+7.5%は未反映"
  },
  "Big Sister's Wish": {
   "done": true,
   "txt": "チーム全体の攻撃力＋、バランサーはさらに＋（全員が火属性か花咲旅団のとき）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    },
    {
     "k": "atkPct",
     "n": 0,
     "to": "luxVers"
    }
   ],
   "off": true,
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1 10%・Lv6 40%、Lv2〜5は等差で推定。バランサーの分も同じ値）。全員が火属性か「花咲旅団」のときだけなので、既定ではオフ。バランサーは同じ属性の分だけ入れている（花咲旅団の他属性は未反映）"
  },
  "Big Sister's Composure": {
   "done": true,
   "txt": "回避時、8秒間 カエデの攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "off": true,
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1 12%・Lv6 48%、Lv2〜5は等差で推定）。回避が条件なので、既定ではオフ"
  },
  "Big Sister's Inspiration": {
   "done": true,
   "txt": "チーム全体の会心ダメージ＋、バランサー・サポーターはさらに会心率＋（全員が火属性か花咲旅団のとき）",
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "to": "all",
     "over": {
      "7": 66,
      "8": 70.5,
      "9": 75
     },
     "ext": "cap"
    },
    {
     "k": "critRate",
     "n": 1,
     "to": "sup",
     "ext": "cap"
    }
   ],
   "off": true,
   "note": "2026-12-04 ゲームの素質プレビュー（会心ダメージ Lv1 15%・Lv6 60%、会心率 Lv1 7.5%・Lv6 30%、Lv2〜5は等差で推定。会心ダメージは Lv7 が66%・Lv8 が70.5%・Lv9 が75%（Max）、会心率は Lv9 で30%（Max）と画面で確認。Lv6 の30%から伸びないので Lv7 以上も30%）。全員が火属性か「花咲旅団」のときだけなので、既定ではオフ。会心率は支援の2人に入れている（主力がバランサーのときの分は未反映）"
  },
  "Burning Big Sister": {
   "done": true,
   "txt": "火属性の味方が火属性の印を発動させると10秒間、カエデの攻撃力＋（6重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 6,
     "stk0": 3
    }
   ],
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1 2.5%・Lv6 10%、Lv2〜5は等差で推定）。重ねる数の既定は仮に3"
  },
  "Big Sister's Guard": {
   "done": true,
   "txt": "カエデが火属性の印を発動させると、基礎最大HPのシールド（火力に入れない）",
   "e": [],
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1 3.7%・Lv6 15%、6秒・12秒に1回）。火力に関係しない。2026-12-08 主力の汎用の「お姉ちゃんの守り」。支援の「お姉ちゃんの加護」と英語の仮名が同じだったので分けた"
  },
  "Big Sister's Protection": {
   "done": true,
   "txt": "主力がダメージを受けると、カエデの基礎最大HPのシールド（火力に入れない）",
   "e": [],
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1 3.7%・Lv6 15%、6秒・12秒に1回）。支援の汎用の「お姉ちゃんの加護」。火力に関係しない"
  },
  "Bloom Burst: Ascent": {
   "done": true,
   "txt": "必殺技を発動すると10秒間、カエデの必殺技ダメージ＋",
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1 15%・Lv6 60%、Lv2〜5は等差で推定）"
  },
  "Bloom Burst: Devour": {
   "done": true,
   "txt": "必殺技が当たった敵の攻撃力 -（火力に入れない）",
   "e": [],
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1 6%・Lv6 24%、5秒）。火力に関係しない"
  },
  "Bloom Burst: Successive Blades": {
   "done": true,
   "txt": "必殺技の持続中、2秒ごとに華弁4発 攻撃力の{n}%（必殺技）",
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "華弁（継刃・2秒ごと4発）",
     "t": "ult",
     "c": 16,
     "edit": true,
     "n": 0
    }
   ],
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1 30%・Lv6 120%、Lv2〜5は等差で推定）。必殺技の盾の持続8秒で、2秒ごと4回×4発＝16発と仮に計算"
  },
  "Leaf Blade: Beyond": {
   "done": true,
   "txt": "一葉の刃が当たると3秒間、その敵の火属性被ダメージ＋（12重）。旋刃の上限・追加の一葉の刃は未反映",
   "e": [
    {
     "k": "taken",
     "n": 1,
     "stk": 12,
     "stk0": 6,
     "to": "enemy"
    }
   ],
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1・Lv6は画面の値、Lv2〜5は等差で推定）。12重は3秒以内に当て続けた場合の最大で、既定は半分の6重と仮定。旋刃の上限10→16と、旋刃10以降の一葉の刃の追加1発は入れていない"
  },
  "Accelerating Whirl": {
   "done": true,
   "txt": "華一輪のスキル会心率＋。旋刃10以降、一葉の刃が当たると3秒間 敵の火属性被ダメージ＋（12重）",
   "e": [
    {
     "k": "critRate",
     "n": 0,
     "tags": [
      "bloom"
     ]
    },
    {
     "k": "taken",
     "n": 1,
     "stk": 12,
     "stk0": 6,
     "to": "enemy"
    }
   ],
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1・Lv6は画面の値、Lv2〜5は等差で推定）。Lv1の0.7%は0.75%の切り捨てとみて等差を引いた。一葉の刃のスキル会心率は未反映（華一輪だけ）。12重の既定は6重と仮定。一葉の刃・越と同じ「火属性被ダメージ増加」は足し算で重なる"
  },
  "Whirl Resonance": {
   "done": true,
   "txt": "旋刃10以降 8秒間 カエデの攻撃力＋（チームのスキル会心率＋は未反映）",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1・Lv6は画面の値、Lv2〜5は等差で推定）。攻撃力＋は旋刃10に達している前提で常時として計算。カエデが場にいないとき主力が火属性の印で灼炎を出すと4秒間 チーム全体のスキル会心率+7.5%（Lv6 30%）は、条件が重いので未反映"
  },
  "Brocade Pierce: Peak": {
   "done": true,
   "txt": "錦穿火の会心ダメージ＋。錦穿火が当たると4秒間 敵の火属性被ダメージ＋（4重）。印の後15秒は錦穿火が2連続（未反映）",
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "tags": [
      "pierce"
     ]
    },
    {
     "k": "taken",
     "n": 1,
     "stk": 4,
     "stk0": 1,
     "to": "enemy"
    }
   ],
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1・Lv6は画面の値、Lv2〜5は等差で推定）。錦穿火は支援スキルの1回として計算するので、被ダメージ増加の既定は1重。2連続は、主力が印を発動したあとの1回だけなので未反映"
  },
  "Dazzling Glow": {
   "done": true,
   "txt": "火属性のアタッカー、または他の花咲旅団がいるとき、錦穿火のたびに3秒間 チーム全体の攻撃力＋（4重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all",
     "stk": 4,
     "stk0": 1,
     "over": {
      "7": 22,
      "8": 23.5,
      "9": 25
     },
     "ext": "cap"
    }
   ],
   "off": true,
   "note": "2026-12-04 ゲームの素質プレビュー（Lv1・Lv6は画面の値、Lv2〜5は等差で推定）。条件（火属性アタッカーか、カエデ以外の花咲旅団）があるので既定オフ。錦穿火は1回なので既定は1重。Lv9 は 25%（Max）と画面で確認。Lv7・8 は、お姉ちゃんの鼓舞と同じ伸び方（Lv6 からの刻みが 2/3・1/2・1/2）とみた推定（22%・23.5%）"
  },
  "Big Sister at My Side": {
   "done": true,
   "txt": "主力の通常攻撃で会心すると8秒間 カエデの通常攻撃ダメージ＋（4重）。その後8秒間、カエデの通常攻撃が当たると2秒間 敵の火属性被ダメージ＋（4重）",
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "stk": 4,
     "stk0": 2
    },
    {
     "k": "taken",
     "n": 1,
     "stk": 4,
     "stk0": 2,
     "to": "enemy"
    }
   ],
   "off": true,
   "note": "2026-12-04 ゲームの素質プレビュー（Lv6 12.5%・3%だけ画面にあり、Lv1は1/4で推定。ほかの素質と同じ4倍の伸び）。会心が条件で重なり方も分からないので、既定オフ・重なりは半分の2重と仮定"
  }
 },
 "Suguha": {
  "Total Station": {
   "done": true,
   "txt": "主力スキルの観測点が出なくなる（弾丸を外す）。通常攻撃が当たるたびにセオドライト1個、3個でグランドアンカー（攻撃力の332%の通常攻撃ダメージ。通常攻撃が当たる回数÷3）。その攻撃の倍率 +50%",
   "e": [
    {
     "k": "drop",
     "hit": "mObs"
    },
    {
     "k": "extra",
     "group": "basic",
     "name": "グランドアンカー",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 332,
     "lv": "basic",
     "tags": [
      "basic",
      "anchor",
      "gAnchor"
     ],
     "perTag": "basic",
     "tagDiv": 3
    },
    {
     "k": "mult",
     "raw": 0.5,
     "tags": [
      "anchor"
     ]
    }
   ],
   "note": "ゲームの素質プレビュー（スキルLv10時点、2026-11-13）で作成。観測点が出なくなることは、2026-11-18 ユーザーの戦闘で確認（スグハ主力・多角測量・貫通測量あり、クルニス・レイセン。観測点は出ず、印の発動は約90フレーム（60fps）ごと＝約1.5秒ごと。印ダメージはたぶんグランドアンカーのあと。60フレームごとに3回続くこともあったので、1.5秒の待ち時間ではなく、アンカーのたびに発動するとみる。計算の印ダメージ（sim_lr.js の S.SKILL_FX.suguha）はアンカー1回につき1回。ただし約90フレームの間隔は、敵に印を付けるのが間に合っていないだけの可能性もあるので、アンカーの回数は上限とみる）。「その通常攻撃」はグランドアンカーとみた。主力スキルのセオドライト5個ぶんのアンカーは入れていない。伸びるスキルLvは未確認（通常攻撃とみた）"
  },
  "Piercing Survey": {
   "done": true,
   "txt": "スグハの通常攻撃の倍率 +70%（セオドライトの追加・貫通は火力に入れない）",
   "e": [
    {
     "k": "mult",
     "raw": 0.7,
     "tags": [
      "basic"
     ]
    }
   ],
   "note": "ゲームの素質プレビュー（スキルLv10時点、2026-11-13）で作成。グランドアンカーにも乗るとみた"
  },
  "Surveyor's Intuition": {
   "done": true,
   "txt": "スグハの通常攻撃ダメージ＋。グランドアンカーのとき80%でクリスタルアンカー（通常攻撃ダメージ。アンカー1回につき）。アンカーの消費 -1 は計算に入れない",
   "e": [
    {
     "k": "Bb",
     "n": 0
    },
    {
     "k": "extra",
     "group": "basic",
     "name": "クリスタルアンカー",
     "t": "basic",
     "c": 1,
     "edit": true,
     "tags": [
      "basic",
      "anchor"
     ],
     "perTag": "basic",
     "tagDiv": 3,
     "prob": 0.8,
     "n": 1
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定"
  },
  "Earth Location": {
   "done": true,
   "txt": "グランドアンカーが当たったあと5秒、敵の地属性被ダメージ＋（10重）",
   "e": [
    {
     "k": "taken",
     "n": 0,
     "stk": 10,
     "to": "enemy"
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定"
  },
  "Earth Resonance": {
   "done": true,
   "txt": "グランドアンカーが地属性の印を発動したあと10秒、スグハの攻撃力＋（10重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 10
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定"
  },
  "Echo Sounding": {
   "done": true,
   "txt": "通常攻撃でセオドライトが出なくなる。主力スキルのクールタイム -10秒（回数は計算に入れない）。観測点の持続 +20秒（弾丸 3→10発）。観測点の攻撃3回ごとに反響波（攻撃力の287%の通常攻撃ダメージ）",
   "e": [
    {
     "k": "count",
     "hit": "mObs",
     "add": 7
    },
    {
     "k": "extra",
     "group": "main",
     "name": "反響波",
     "t": "basic",
     "c": 3,
     "edit": true,
     "m": 287,
     "lv": "main",
     "tags": [
      "main",
      "obs"
     ]
    }
   ],
   "note": "ゲームの素質プレビュー（スキルLv10時点、2026-11-13）で作成。観測点は主力スキル1回で1つとして計算。伸びるスキルLvは未確認（主力スキルとみた）"
  },
  "Meteor Anchor": {
   "done": true,
   "txt": "観測点の弾丸が1秒ごと・攻撃力の91%に（10秒で10発）。セオドライトを拾うたびに5秒、観測点のダメージ倍率 +5%（10重）",
   "e": [
    {
     "k": "drop",
     "hit": "mObs"
    },
    {
     "k": "extra",
     "group": "main",
     "name": "観測点の弾丸（メテオアンカー）",
     "t": "basic",
     "c": 10,
     "edit": true,
     "m": 91,
     "lv": "main",
     "tags": [
      "main",
      "obs"
     ]
    },
    {
     "k": "mult",
     "raw": 0.05,
     "stk": 10,
     "tags": [
      "obs"
     ]
    }
   ],
   "note": "ゲームの素質プレビュー（スキルLv10時点、2026-11-13）で作成。エコー測深と重ねたときの持続の延長は入れていない。伸びるスキルLvは未確認（主力スキルとみた）"
  },
  "Polygon Survey": {
   "done": true,
   "txt": "観測点の上限数＋。場の観測点1つにつき、観測点の通常攻撃ダメージ＋（1つとして計算）",
   "e": [
    {
     "k": "Bb",
     "n": 1,
     "tags": [
      "obs"
     ]
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定"
  },
  "Terrain Update": {
   "done": true,
   "txt": "観測点の範囲内の敵の地属性被ダメージ＋（3重）",
   "e": [
    {
     "k": "taken",
     "n": 0,
     "stk": 3,
     "to": "enemy"
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定"
  },
  "Observation Boost": {
   "done": true,
   "txt": "観測点がダメージを与えたあと10秒、観測点の攻撃力＋（3重）",
   "e": [
    {
     "k": "atkPctHit",
     "n": 0,
     "stk": 3,
     "tags": [
      "obs"
     ]
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定"
  },
  "Survey Team Link": {
   "done": true,
   "txt": "地属性の味方1人につき、スグハの通常攻撃ダメージ＋",
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "perLux": true
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定"
  },
  "Traverse Step": {
   "done": true,
   "txt": "回避回数+1。回避のあと8秒、スグハの攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 1
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定",
   "off": true
  },
  "Atlas's Grace": {
   "done": true,
   "txt": "必殺技が地属性の印を発動できる。必殺技のあと25秒、スグハの攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定",
   "off": true
  },
  "Feedback": {
   "done": true,
   "txt": "必殺技が当たったあと20秒、スグハの攻撃力＋（3重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 3
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定",
   "off": true
  },
  "Terrain Mastery": {
   "done": true,
   "txt": "スグハの必殺技ダメージ＋（ダメージの間隔の短縮は回数が分からないので入れない）",
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定"
  },
  "Guidepost for Friends": {
   "done": true,
   "txt": "必殺技がクールタイム中かSPが満タンでないとき、地属性のアタッカー・バランサーの通常攻撃ダメージ＋。主力がスグハの必殺技の範囲内にいるとき、さらに＋（必殺技のあとなので既定は反映しない部分は入れていない）",
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "to": "luxAB"
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定。説明文の数字は改行で「1」「3%」に分かれていたので13%と読んだ"
  },
  "Alidade Sight": {
   "done": true,
   "txt": "観測点の持続 +10秒・同時に2つ。ただし観測点は1つしか置けないので（ゲームで確認）、支援スキルのCD14秒ごとに置き直す14秒分＝レーダーマップ 5→7回。全員が地属性のとき、レーダーマップが当たったあと3秒、敵の地属性被ダメージ +6.7%（3重）",
   "e": [
    {
     "k": "count",
     "hit": "sRadar",
     "add": 2
    },
    {
     "k": "taken",
     "raw": 0.067,
     "stk": 3,
     "to": "enemy",
     "cond": "allLux"
    }
   ],
   "note": "レーダーマップが当たるたびに効果時間が延びて上限まで重なる（2026-11-13 ユーザーの実測: 1発ごとに増えて6〜7発目から一定）。ゲームの素質プレビュー（スキルLv10時点、2026-11-13）で作成。レーダーマップの間隔の短縮は、どれだけ短くなるか書かれていないので入れていない。2026-11-13 ユーザーのビルド（スパクル・スグハ・レイセン）で、観測点は1つしか置けないと確認"
  },
  "Calibration": {
   "done": true,
   "txt": "支援スキルのたびに観測点を1段階強化し、レーダーマップの倍率 +14%（時間で消えない・4重、最大 +56%）。俯瞰考察があると支援スキル1回で2重ずつ重なり、2回目で上限（録画で確認）",
   "e": [
    {
     "k": "mult",
     "raw": 0.14,
     "stk": 4,
     "tags": [
      "radar"
     ]
    }
   ],
   "note": "ゲームの素質プレビュー（スキルLv10時点、2026-11-13）で作成。観測点の段階強化の中身は書かれていない。2026-11-13 ユーザーの実測（QgeoK8h のビルド）: レーダーマップの止まる値が 支援スキル1回目 467,710 → 2回目 570,021（×1.219）。+14% の足し算だけだと ×1.123 なので、1重あたり +28%（説明文の倍）で仮に合わせた。3回目・4回目の値で確かめる。→ 2026-11-21 の録画（Q9zxmMS・dmg-reader）で確かめた: 止まる値は 1回目 543,869 → 2回目 662,840（×1.219）で、3・4・5・6・10回目あたりも 662,840 のまま伸びない（録画 15-59-46・16-40-51）。説明文の +14%×4重＝+56% が上限で、1回目 +28%・2回目から +56% → 支援スキル1回で2重ずつ重なるとみて、1重 +14%・4重に直した（前は 1重 +28%・4重で、全部重なると +112% と大きすぎた）。2重ずつになるのは俯瞰考察（観測点を2段階強化）があるからとみた（QgeoK8h・Q9zxmMS とも俯瞰考察6）。俯瞰考察なしのビルドで1重ずつになるかは未確認。レイセンも使った録画 16-28-27 では 2回目以降 1,004,951（計算 1,023,329 と 2% 差）"
  },
  "Boost Scan": {
   "done": true,
   "txt": "観測点が1秒ごとにスキャニング（10秒で10回ふえる）。スキャニングが当たったあと4秒、スキャニングと測量マーカーの倍率 +13.9%（3重）。測量マーカーのダメージは入れていない",
   "e": [
    {
     "k": "count",
     "hit": "sScan",
     "add": 10
    },
    {
     "k": "mult",
     "raw": 0.139,
     "stk": 3,
     "tags": [
      "scan"
     ]
    }
   ],
   "note": "ゲームの素質プレビュー（スキルLv10時点、2026-11-13）で作成"
  },
  "Blast Survey": {
   "done": true,
   "txt": "レーダーマップが出なくなる。スキャニングが攻撃力の786%に。スキャニングと測量マーカーの会心率 +20%。測量マーカーのダメージは入れていない",
   "e": [
    {
     "k": "drop",
     "hit": "sRadar"
    },
    {
     "k": "drop",
     "hit": "sScan"
    },
    {
     "k": "extra",
     "group": "support",
     "name": "スキャニング（発破調査）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 786,
     "lv": "support",
     "tags": [
      "support",
      "scan"
     ]
    },
    {
     "k": "critRate",
     "raw": 0.2,
     "tags": [
      "scan"
     ]
    }
   ],
   "note": "ゲームの素質プレビュー（スキルLv10時点、2026-11-13）で作成。ブーストスキャンと重ねたときの回数は入れていない。伸びるスキルLvは未確認（支援スキルとみた）"
  },
  "Bird's-Eye Study": {
   "done": true,
   "txt": "支援スキルのたびに観測点を2段階強化。レーダーマップが当たったあと3秒、レーダーマップの地属性ダメージ＋（5重）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "stk": 5,
     "tags": [
      "radar"
     ]
    }
   ],
   "note": "レーダーマップが当たるたびに効果時間が延びて上限まで重なる（2026-11-13 ユーザーの実測: 1発ごとに増えて6〜7発目から一定）。ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定"
  },
  "Terrain Analysis": {
   "done": true,
   "txt": "全員が地属性のとき、観測点を出したあと15秒、レーダーマップの範囲内の敵の印被ダメージ＋",
   "e": [
    {
     "k": "takenMark",
     "n": 0,
     "to": "enemy",
     "cond": "allLux",
     "over": {
      "9": 384
     }
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定。Lv9 = 384%（Max）は X でもらった画面（2026-11-14）。Lv7・8 は直前の差で延長（推定）"
  },
  "Stepwise Mapping": {
   "done": true,
   "txt": "観測点が2段階強化されると、レーダーマップの通常攻撃ダメージ＋（強化されている前提）",
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "tags": [
      "radar"
     ]
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定"
  },
  "Extra Marker": {
   "done": true,
   "txt": "スキャニングと測量マーカーの地属性ダメージ＋・通常攻撃の会心ダメージ＋（測量マーカーのダメージ・付与数は入れていない）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "tags": [
      "scan"
     ]
    },
    {
     "k": "critDmg",
     "n": 1,
     "tags": [
      "scan"
     ]
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定"
  },
  "New Route": {
   "done": true,
   "txt": "スキャニングと測量マーカーの会心率＋・通常攻撃ダメージ＋（測量マーカーの追加は入れていない）",
   "e": [
    {
     "k": "critRate",
     "n": 0,
     "tags": [
      "scan"
     ]
    },
    {
     "k": "Bb",
     "n": 1,
     "tags": [
      "scan"
     ]
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定"
  },
  "Erosion Watch": {
   "done": true,
   "txt": "全員が地属性のとき、測量マーカーが当たったあと3秒、敵の地属性被ダメージ＋（3重）。地属性が1人だけのときの効果（チームの通常攻撃ダメージ＋・被ダメージ6重）は入れていない",
   "e": [
    {
     "k": "taken",
     "n": 0,
     "stk": 3,
     "to": "enemy",
     "cond": "allLux"
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定。測量マーカーは3つたまるまで起爆しないので、マーカー追加がないと3秒の効果が切れがち（C6WqBae の実測でスキャニングに乗っていなかった。2026-11-14）。マーカー追加があるときだけ既定で入れる（offUnless）",
   "offUnless": "Extra Marker"
  },
  "Romance of Adventure": {
   "done": true,
   "txt": "全員が地属性のとき、チーム全体の攻撃力＋。地属性が1人だけのときの効果（攻撃力＋・スグハの通常攻撃ダメージ＋）は入れていない",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all",
     "cond": "allLux",
     "over": {
      "9": 87
     }
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定。Lv9（X でもらった画面・2026-11-14）は 全員が地属性 87%・地属性が1人だけ 58% と スグハの通常攻撃 63%（いずれも Max）。87・58 は Lv6 からの延長と一致。63 は Lv6 の 55% から延長した 79.6% より低い。Lv1（15・10・14）と Lv6（60・40・55）はゲームの画面で再確認（2026-11-14）。Lv7 以降の伸びがこの値だけ小さい（閃光の奥義 Lv9 と同じ例）。計算には使っていない効果"
  },
  "Leyline Use": {
   "done": true,
   "txt": "スグハが地属性の印：地脈を付与したあと3秒、スグハの攻撃力＋（3重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 3
    }
   ],
   "note": "レーダーマップが当たるたびに効果時間が延びて上限まで重なる（2026-11-13 ユーザーの実測: 1発ごとに増えて6〜7発目から一定）。ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定"
  },
  "Child of Surveying": {
   "done": true,
   "txt": "必殺技が地脈を付与できる。必殺技が当たったあと25秒、スグハの地属性ダメージ＋",
   "e": [
    {
     "k": "W",
     "n": 0
    }
   ],
   "note": "ゲームの素質プレビュー（2026-11-13）で作成。Lv1・Lv6 は画面の値、Lv2〜5 は推定",
   "off": true
  }
 },
 "Springseek Coronis": {
  "Radiance of Auspice": {
   "done": true,
   "txt": "パワーストーンのレーザーの間隔 -25%（回数が 1/0.75 倍）。石が2つ以上あるときのさらなる短縮は入れていない",
   "e": [
    {
     "k": "countMul",
     "hit": "mBeam",
     "mul": 1.3333333333333333
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Reflection of Auspice": {
   "done": true,
   "txt": "スキルダメージ +6%／パワーストーンがもう1つ（レーザーの回数を2倍）＋石の間のレーザー 14.8%（0.6秒ごと・8秒間で13回・スキル）",
   "e": [
    {
     "k": "Bs",
     "n": 0
    },
    {
     "k": "count",
     "hit": "mBeam",
     "add": 13
    },
    {
     "k": "extra",
     "group": "main",
     "name": "石の間のレーザー",
     "t": "skill",
     "c": 13,
     "edit": true,
     "m": 14.8,
     "tags": [
      "stone",
      "beam"
     ]
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Needle Shower": {
   "done": true,
   "txt": "開運状態中、通常攻撃の1発ごとに結晶薬 7.8%（通常攻撃）。開運状態中の前提。装填上限・射撃速度は火力に入れない",
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "結晶薬",
     "t": "basic",
     "c": 1,
     "m": 7.8,
     "perTag": "shot",
     "tags": [
      "crystalShot"
     ]
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Echo of Earth": {
   "done": true,
   "txt": "開運状態中、1.5秒ごとに診療陣 → 秘薬の結晶 32%（通常攻撃）。通常攻撃で即爆発してダメージ +35%（爆発させる前提）。8秒で5回（回数は入力）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "秘薬の結晶",
     "t": "basic",
     "c": 5,
     "edit": true,
     "m": 32,
     "tags": [
      "elixir"
     ]
    },
    {
     "k": "mult",
     "raw": 0.35,
     "tags": [
      "elixir"
     ]
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Jade Chime": {
   "done": true,
   "txt": "スキルダメージ＋（パワーストーンの持続の延長は火力に入れない）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "over": {
      "7": 43,
      "8": 49,
      "9": 54
     }
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Catalyst": {
   "done": true,
   "txt": "パワーストーンのスキルダメージ＋。石2つ（吉兆の印あり）の上限の値で計算",
   "e": [
    {
     "k": "Bs",
     "n": 1,
     "tags": [
      "stone"
     ],
     "over": {
      "9": 70
     }
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Exquisite Cut": {
   "done": true,
   "txt": "通常攻撃でダメージを与えてから5秒間、パワーストーンの地属性ダメージ＋（6重）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "stk": 6,
     "tags": [
      "stone"
     ]
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Fortune's Flow": {
   "done": true,
   "txt": "通常攻撃ダメージ＋（開運状態の延長は火力に入れない）",
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Expanse: Everlasting Peace": {
   "done": true,
   "txt": "通常攻撃ダメージ＋、遠距離の敵にはさらに＋（射撃なので遠距離の前提）",
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "over": {
      "8": 23,
      "9": 26
     }
    },
    {
     "k": "Bb",
     "n": 1,
     "over": {
      "8": 55,
      "9": 61
     }
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Inner Stagnation": {
   "done": true,
   "txt": "通常攻撃でダメージを与えてから5秒間、敵の地属性被ダメージ＋（6重）",
   "e": [
    {
     "k": "taken",
     "n": 0,
     "stk": 6,
     "to": "enemy"
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Shifting Brilliance": {
   "done": true,
   "txt": "地属性ダメージ＋／石の近く・レーザーを通った通常攻撃の弾は、地属性ダメージがさらに＋（通る前提）",
   "e": [
    {
     "k": "W",
     "n": 0
    },
    {
     "k": "W",
     "n": 1,
     "tags": [
      "shot"
     ]
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Iridescent Robe": {
   "done": true,
   "txt": "必殺技で印を発動できる／印を発動してから5秒間、攻撃力＋（6重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 6
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Omen Breaker": {
   "done": true,
   "txt": "回避+1／回避してから6秒間、地属性ダメージ＋",
   "e": [
    {
     "k": "W",
     "n": 0,
     "over": {
      "7": 36,
      "8": 41,
      "9": 45
     }
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Dream Shock": {
   "done": true,
   "txt": "エリート以上の敵への必殺技ダメージ＋（ノーマル敵の魅惑のダメージは入れていない）",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "over": {
      "7": 133,
      "8": 150,
      "9": 167
     }
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Lingering Grace": {
   "done": true,
   "txt": "必殺技ダメージ＋／必殺技のクールタイム中かSPが上限でないとき、地属性のアタッカー・バランサーの攻撃力＋",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "over": {
      "7": 66,
      "8": 75,
      "9": 83
     }
    },
    {
     "k": "atkPct",
     "n": 1,
     "to": "luxAB",
     "over": {
      "7": 49,
      "8": 56,
      "9": 62
     }
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "United Flame": {
   "done": true,
   "txt": "必殺技ダメージを与えてから20秒間、攻撃力＋（6重）",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 6
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Essence Extraction": {
   "done": true,
   "txt": "支援スキルから3.5秒間、ローゼンアンプルのスキルダメージ +230%（全部のヒットに乗せている）／ローゼンアンプルが消えるとき 715%（スキル・支援スキルのLvで伸びる。アンプル1つ分）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "rose"
     ]
    },
    {
     "k": "extra",
     "group": "support",
     "name": "ローゼンアンプルの消滅",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 715,
     "tags": [
      "rose"
     ]
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Vernal Breath": {
   "done": true,
   "txt": "地属性の味方1人ごとに、ローゼンアンプルのスキルダメージ＋（まとめて与えるようになるのは回数を変えない）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "rose"
     ],
     "perLux": true
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Return to Earth": {
   "done": true,
   "txt": "地属性の味方1人ごとに、ポイズンアンプルのスキルダメージ＋（アンプルの数の変化は入れていない。アンプル1つ分で計算）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "poison"
     ],
     "perLux": true
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Lasting Aftertaste": {
   "done": true,
   "txt": "すべてのアンプルの持続 +50%（ローゼンアンプル・ポイズンアンプルの回数を1.5倍）",
   "e": [
    {
     "k": "countMul",
     "hit": "sRose",
     "mul": 1.5
    },
    {
     "k": "countMul",
     "hit": "sPoison",
     "mul": 1.5
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Reciprocity": {
   "done": true,
   "txt": "地脈を付けた敵の印を10秒以内に発動したとき、スキル 109〜434%（印の発動1回分。回数は入力）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "潜伏効能",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0,
     "over": {
      "8": 565,
      "9": 630
     },
     "tags": [
      "latent"
     ]
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Perfect Touch": {
   "done": true,
   "txt": "場のローゼンアンプル1つごとに、ローゼンアンプルのスキルダメージ＋（既定6つ）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "rose"
     ],
     "stk": 6
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Symptom Sight": {
   "done": true,
   "txt": "ローゼンアンプルが地脈を付けてから10秒間、敵の地属性被ダメージ＋",
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy"
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Waning Year": {
   "done": true,
   "txt": "ポイズンアンプルが遅効毒を付けるたびに 18.5〜74.1%（スキル）。遅効毒の重ね数による増加は入れていない",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "招禍の薬液",
     "t": "skill",
     "c": 1,
     "n": 0,
     "over": {
      "7": 85.3,
      "8": 96.4,
      "9": 107.5
     },
     "perTag": "poison",
     "tags": [
      "poisonHit"
     ]
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Faded Splendor": {
   "done": true,
   "txt": "場のポイズンアンプル1つごとに、ポイズンアンプルのスキルダメージ＋（既定1つ、蝕毒作用で3つ）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "poison"
     ],
     "stk": 3,
     "stk0": 1
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Aromatic Room": {
   "done": true,
   "txt": "場にアンプルがあるとき、地属性の味方の攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "lux",
     "over": {
      "7": 80,
      "8": 90,
      "9": 101
     }
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Terra Chorus": {
   "done": true,
   "txt": "全員が地属性のとき、クルニス（華服）のスキルダメージから3秒間、場のローゼンアンプル1つごとに敵の地属性の印被ダメージ＋（既定6つ）",
   "e": [
    {
     "k": "takenMark",
     "n": 0,
     "to": "enemy",
     "cond": "allLux",
     "stk": 6
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Herbal Tempering": {
   "done": true,
   "txt": "攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  },
  "Flying Fire": {
   "done": true,
   "txt": "必殺技で地脈を付けられる／攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "over": {
      "9": 104
     }
    }
   ],
   "note": "素質の確認（2026-11-18）の値で作成"
  }
 },
 "Snowish Nazuna": {
  "Jingle Cane": {
   "txt": "主力スキルの杖を振る時間 +4.5秒・雪願の鈴の間隔 -35%（鈴の回数を ×3.85）、スキル会心率 +15%",
   "e": [
    {
     "k": "countMul",
     "hit": "mBell",
     "mul": 3.846
    },
    {
     "k": "critRate",
     "raw": 0.15,
     "ht": "skill"
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。鈴の回数: 3秒→7.5秒、間隔0.5秒→0.325秒で 7.5/3÷0.65 ≒ 3.85倍（もとの12発も文からの推定）",
   "done": true
  },
  "Bell Messenger": {
   "txt": "主力スキル中、鈴が1回に1発増える（×1.5）・スキル会心率 +20%。鈴が当たると15%でシャロプレス 581%（スキル。1秒に1回まで。回数は期待値）",
   "e": [
    {
     "k": "countMul",
     "hit": "mBell",
     "mul": 1.5
    },
    {
     "k": "critRate",
     "raw": 0.2,
     "ht": "skill",
     "tags": [
      "main"
     ]
    },
    {
     "k": "extra",
     "c": 4.3,
     "edit": true,
     "group": "main",
     "name": "シャロプレス（鈴音の使者）",
     "t": "skill",
     "m": 581,
     "lv": "main",
     "tags": [
      "sharo",
      "press"
     ],
     "cond": "pot:Jingle Cane"
    },
    {
     "k": "extra",
     "c": 1.75,
     "edit": true,
     "group": "main",
     "name": "シャロプレス（鈴音の使者）",
     "t": "skill",
     "m": 581,
     "lv": "main",
     "tags": [
      "sharo",
      "press"
     ],
     "cond": "!pot:Jingle Cane"
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。581% は主力スキルLv10の値。回数は期待値: 鈴1発ごとに15%、出たあと1秒は出ない、として計算（ジングルケーンあり: 0.325秒ごとに3発×23回で 4.3回、なし: 0.5秒ごとに3発×6回で 1.75回）。鈴の回数・「1秒に1回」の数え方は推定。入力で変えられる",
   "done": true
  },
  "Party Crasher": {
   "txt": "シャロプレスのとき77%（心相1で99%）でフライングシャロ（スキル。回数はシャロプレスの回数×確率）、シャロのスキル会心ダメージ＋、風属性バランサーのスキル会心ダメージ＋",
   "e": [
    {
     "k": "extra",
     "edit": true,
     "group": "*",
     "name": "フライングシャロ（飛び入りパーティー）",
     "t": "skill",
     "n": 0,
     "perTag": "press",
     "prob": 0.77,
     "tags": [
      "sharo"
     ],
     "cond": "!heart:1"
    },
    {
     "k": "extra",
     "edit": true,
     "group": "*",
     "name": "フライングシャロ（飛び入りパーティー）",
     "t": "skill",
     "n": 0,
     "perTag": "press",
     "prob": 0.99,
     "tags": [
      "sharo"
     ],
     "cond": "heart:1"
    },
    {
     "k": "critDmg",
     "n": 1,
     "ht": "skill",
     "tags": [
      "sharo"
     ]
    },
    {
     "k": "critDmg",
     "n": 2,
     "ht": "skill",
     "to": "luxVers"
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。シャロプレス（通常攻撃4撃目・主力スキル・鈴音の使者）の回数に合わせて出す。確率は期待値で、心相1があれば 99%",
   "done": true
  },
  "Assistant's Support": {
   "txt": "風属性ダメージ＋。サポーターが1人だけのとき主力スキルのダメージ倍率＋（サポーター1人の編成を前提に反映）",
   "e": [
    {
     "k": "W",
     "n": 0
    },
    {
     "k": "mult",
     "n": 1,
     "tags": [
      "main"
     ]
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Sharo's Present": {
   "txt": "シャロが当たると3秒間 スキルダメージ＋・スキル会心率＋（10重。会心率は Max! で Lv6 から上がらない）。回復は計算なし",
   "e": [
    {
     "k": "Bs",
     "n": 1,
     "stk": 10
    },
    {
     "k": "critRate",
     "n": 2,
     "ht": "skill",
     "stk": 10,
     "ext": "cap"
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Sweet Lock-On": {
   "txt": "スイートタイム20秒（ミサイル ×2）。ミサイル6回ごとに挟撃プレゼント 378%（必殺技。既定13回）",
   "e": [
    {
     "k": "countMul",
     "hit": "uMissile",
     "mul": 2
    },
    {
     "k": "extra",
     "group": "ult",
     "name": "挟撃プレゼント（スイートロックオン）",
     "t": "ult",
     "c": 13,
     "edit": true,
     "m": 378,
     "lv": "main",
     "tags": [
      "gift"
     ]
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。378% は主力スキルLv10の値（主力スキルのLvで伸びる: Lv1 135%・Lv5 256%・Lv6 275%）。回数はミサイル80発÷6 ≒ 13（スイートフィーバーでミサイルが増えれば増える。入力で変えられる）",
   "done": true
  },
  "Sweet Fever": {
   "txt": "スイートタイム中ミサイルが1回に1発増える（×1.5）、必殺技会心率 +24%。必殺技CDの短縮・SP効率は計算なし",
   "e": [
    {
     "k": "countMul",
     "hit": "uMissile",
     "mul": 1.5
    },
    {
     "k": "critRate",
     "raw": 0.24,
     "ht": "ult"
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Special Whip": {
   "txt": "挟撃プレゼントのあと、通常攻撃・主力スキルでクリームスプラッシュ（必殺技。既定1回）。必殺技の会心率＋（Max! で Lv6 から上がらない）",
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "クリームスプラッシュ（スペシャルホイップ）",
     "t": "ult",
     "c": 1,
     "edit": true,
     "n": 0,
     "tags": [
      "splash"
     ]
    },
    {
     "k": "critRate",
     "n": 1,
     "ht": "ult",
     "ext": "cap"
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。回数は1秒ごとに1回まで。入力で変える",
   "done": true
  },
  "Jingle Harmony": {
   "txt": "主力スキルのCD中、必殺技会心ダメージ＋・必殺技会心率＋（会心率は Max! で Lv6 から上がらない）",
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "ht": "ult"
    },
    {
     "k": "critRate",
     "n": 1,
     "ht": "ult",
     "ext": "cap"
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Jingle Cheer": {
   "txt": "主力スキルが当たると10秒間 必殺技会心ダメージ＋（5重）",
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "ht": "ult",
     "stk": 5
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Snowwind Gift": {
   "txt": "風属性の人数ぶん、自分の風属性耐性貫通＋・ほかの味方の会心ダメージ＋",
   "e": [
    {
     "k": "pen",
     "n": 0,
     "perLux": true,
     "flat": true
    },
    {
     "k": "critDmg",
     "n": 1,
     "perLux": true,
     "to": "others"
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。会心ダメージは「自分以外の風属性」だが、自分以外の全員に入れている",
   "done": true
  },
  "Snowwind Step": {
   "txt": "回避回数＋・防御力＋（計算なし）",
   "e": [],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Snowwind Carol": {
   "txt": "風属性の支援スキルで12秒間 防御貫通＋（2重）",
   "e": [
    {
     "k": "defPen",
     "n": 0,
     "stk": 2
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Fondant Cream": {
   "txt": "必殺技ダメージ＋",
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Endless Christmas": {
   "txt": "スキル会心率 +8%。必殺技のCD中 攻撃力＋",
   "e": [
    {
     "k": "critRate",
     "n": 0,
     "ht": "skill"
    },
    {
     "k": "atkPct",
     "n": 1
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Sweet Holy Night Dream": {
   "txt": "必殺技のあと30秒間 攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Service Tackle": {
   "txt": "支援スキルの体当たり +3回",
   "e": [
    {
     "k": "count",
     "hit": "sDash",
     "add": 3
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Party Crasher Summon": {
   "txt": "体当たりが当たるたびフライングシャロ 231%（スキル。既定1回）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "フライングシャロ（飛び入り召喚）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 231,
     "lv": "support",
     "tags": [
      "sharo"
     ]
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。231% は支援スキルLv10の値（支援スキルのLvで伸びる: Lv1 82.8%・Lv3 108%）。回数は体当たりの回数（サービスタックルで4回）に合わせて入力する",
   "done": true
  },
  "Christmas Spirit": {
   "txt": "体当たりとシャロのダメージ倍率＋",
   "e": [
    {
     "k": "mult",
     "n": 0,
     "tags": [
      "dash",
      "sharo"
     ]
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Holy Night Blessing": {
   "txt": "体当たりのあと5秒間 スキルダメージ＋（2重）",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 2
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Exclusive Present": {
   "txt": "体当たりが1体だけに当たると、その攻撃のスキルダメージ＋",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "dash"
     ]
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Extra Decoration": {
   "txt": "デコレーションエリア +5秒（エリアの回数 ×2）",
   "e": [
    {
     "k": "countMul",
     "hit": "sArea",
     "mul": 2
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Bursting Whip": {
   "txt": "主力がエリア内の敵に当てるとクリームスプラッシュ 205%（必殺技。1秒ごとに1回まで、既定5回）",
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "クリームスプラッシュ（炸裂ホイップ）",
     "t": "ult",
     "c": 5,
     "edit": true,
     "m": 205,
     "lv": "support",
     "tags": [
      "splash"
     ]
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。205% は支援スキルLv10の値（Lv1 73.4%・Lv3 95.5%）。回数はエリア5秒・1秒ごとで5回（追加デコレーションで10回）",
   "done": true
  },
  "Deluxe Decoration": {
   "txt": "デコレーションエリアのダメージ倍率＋",
   "e": [
    {
     "k": "mult",
     "n": 0,
     "tags": [
      "area"
     ]
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Trump Card Cake": {
   "txt": "エリアがエリート以上の敵に与える必殺技ダメージ＋",
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "tags": [
      "area"
     ]
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Snowwind Blessing": {
   "txt": "風属性の印のあと4秒間 風属性ダメージ＋（2重）",
   "e": [
    {
     "k": "W",
     "n": 0,
     "stk": 2
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Snowwind Ensemble": {
   "txt": "全員が風属性のとき、全員の攻撃力＋・自分の風属性ダメージ＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all",
     "cond": "allLux"
    },
    {
     "k": "W",
     "n": 1,
     "cond": "allLux"
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Holy Night's First Star": {
   "txt": "攻撃力＋",
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  },
  "Great Detective's Assistant": {
   "txt": "サポーターが1人だけのとき 風属性ダメージ＋（その編成を前提に反映）",
   "e": [
    {
     "k": "W",
     "n": 0
    }
   ],
   "note": "2026-12-23 ゲームの素質の画面（2026-12-22 のスクリーンショット）から作成。",
   "done": true
  }
 },
 "Amber": {
  "Dominant Firepower": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "raw": 0.5
    }
   ],
   "txt": "主力スキルのあと弾丸36発。弾倉が空になるまで通常攻撃ダメージ＋50%（空になるまでの間は満たしている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Bullet Storm": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "範囲攻撃（降雨弾）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 29.7,
     "lv": "main",
     "perTag": "basic"
    }
   ],
   "txt": "主力スキルのあと弾倉が空になるまで、通常攻撃が範囲攻撃になり 29.7%（通常攻撃1回につき1回として計算・主力スキルのLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は日本語Wikiの数値をスキルLv10の値とみなし（英語のデータの値との比がスキルの伸び方とほぼ同じ）、スキルLvで伸ばす（推定）。通常攻撃に足されるダメージか置き換わるダメージかは確認していない（足されるとして計算）"
  },
  "Precise Temperature Control": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 1.65,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "聖炎の発動のあと、ダメージ＋65%で主力スキルをもう1回。主力スキルの倍率を ×2.65（1回＋1.65回）として計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。65%はダメージ＋の足し算でなく、別枠の掛け算で近似した"
  },
  "Echo of Hospitality": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "範囲の追加（感情残響）",
     "t": "skill",
     "c": 5,
     "edit": true,
     "m": 62,
     "lv": "main"
    }
   ],
   "txt": "主力スキルが当たると範囲に 62%（主力スキルのLvで伸びる。1秒に5回まで。主力スキル1回で5回として計算・回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。回数は推定"
  },
  "Confident Mode": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "主力スキルのあと8秒間、通常攻撃ダメージ＋（スーパーアーマー・攻撃速度は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Greed Gunfire": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "会心7回で弾丸を最大まで装填し、10秒間 通常攻撃ダメージ＋（14秒に1回。出ている前提）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Ardent Trigger": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "stk": 36,
     "stk0": 18
    }
   ],
   "txt": "通常攻撃が当たるたび通常攻撃ダメージ＋（最大36重・装填でリセット。既定は平均として仮に18重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Grand Finale": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "主力スキルのダメージ＋（追加の2回の射撃は、どのヒットか分からないので未反映）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Weakness Mark": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 2
    }
   ],
   "txt": "主力スキルのあと4秒間、攻撃力%（最大2重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Spectacular Finale": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 3,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "聖炎の敵を主力スキルで倒すたび、次の主力スキルのダメージ＋（最大3重）。倒す条件があるので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Keen Accent": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 3
    }
   ],
   "txt": "聖炎の敵に会心が出てから5秒間、攻撃力%（最大3重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Fiery Rhythm": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "エリート以上の敵にダメージを与えてから8秒間、攻撃力%（回避の回数は火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Blazing Waltz": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "移動しているとき、攻撃力%（移動の条件は満たしている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Bursting Spark": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "必殺技のあと14秒間、攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Overloaded Spark": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "必殺技のあと8秒間、スキルダメージ＋（クールタイムのリセット・短縮は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Soul-Hunting Spark": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0
    }
   ],
   "txt": "必殺技で倒せなかった敵への火属性ダメージ＋（5秒間。ボスは倒れない前提で出ている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Hunting Waltz": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "追撃（追尾の舞）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 51.7,
     "lv": "support"
    }
   ],
   "txt": "支援スキルが敵を追って6秒間 51.7%（スキル・支援スキルのLvで伸びる）。当たる回数が分からないので仮に1回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は日本語Wikiの数値をスキルLv10の値とみなし（英語のデータの値との比がスキルの伸び方とほぼ同じ）、スキルLvで伸ばす（推定）"
  },
  "Scattering Waltz": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "残影（散火の舞）",
     "t": "skill",
     "c": 20,
     "edit": true,
     "m": 4.7,
     "lv": "support"
    }
   ],
   "txt": "支援スキルの間、2秒ごとに残影2体。残影は0.25秒ごとに 4.7%（スキル・支援スキルのLvで伸びる）。1回の発生ぶん（2体×10回）で計算・回数は入力",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。支援スキルの続く時間が分からないので回数は1回の発生ぶん"
  },
  "Echoing Waltz": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 0.2,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルのあと20%で支援スキルがもう1回。期待値として支援スキルの倍率 ×1.2 で計算（会心率で確率が上がる分は未反映）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Flame Waltz": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "射撃（幻炎の舞）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 113,
     "lv": "support"
    }
   ],
   "txt": "支援スキルの終わりに射撃 113%（スキル・支援スキルのLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は日本語Wikiの数値をスキルLv10の値とみなし（英語のデータの値との比がスキルの伸び方とほぼ同じ）、スキルLvで伸ばす（推定）"
  },
  "Nimble Catwalk": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの範囲が広がり、支援スキルのダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Crescendo Beat": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 4,
     "stk0": 2,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルのダメージが4秒ごとに＋（最大4重・終わるとリセット。既定は仮に2重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Bullet Echoes": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "支援スキルから8秒間、攻撃力%（14秒に1回）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lingering Gunfire": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 20,
     "stk0": 5
    }
   ],
   "txt": "支援スキルでバフ10。バフ1ごとに攻撃力%（最大20・1秒ごとに1減る。既定は平均として仮に5・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Sky Splitter": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 10
    }
   ],
   "txt": "聖炎の敵に当てるたび必殺技ダメージ＋（2秒に1回・最大10重・必殺技でリセット）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Blazing Dance": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 2
    }
   ],
   "txt": "支援スキルから8秒間、必殺技ダメージ＋（最大2重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Thermal Sync": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "火属性の味方のスキルダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Trajectory Enhancement": {
   "done": true,
   "e": [
    {
     "k": "critDmg",
     "n": 0
    }
   ],
   "txt": "会心ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Pressure Amp": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Kasimira": {
  "Scatter Trigger": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "追加の散弾（散弾準備）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 136,
     "lv": "main"
    }
   ],
   "txt": "装填が1発になり、次の射撃で散弾が増えて範囲に 136%（主力スキルのLvで伸びる）。装填が減る分は計算に入れていない",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は日本語Wikiの数値をスキルLv10の値とみなし（英語のデータの値との比がスキルの伸び方とほぼ同じ）、スキルLvで伸ばす（推定）"
  },
  "Incendiary Warhead": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "燃焼（火焔弾頭）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 24.2,
     "lv": "main"
    }
   ],
   "txt": "火炎散弾で燃焼。10秒で合計 24.2%（スキル・主力スキルのLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Charged Bolt Action": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 0.15,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "主力スキルが5回まで使える。15%で装填が2発になるので、期待値として主力スキルの倍率 ×1.15 で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lucky Magazine": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "25%で弾を使わない。撃てる回数は増えるが、この計算には入れていない（未反映）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Incendiary Ember": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "主力スキルのあと、次の火炎散弾のダメージ＋（4秒に1回。主力スキルのクールタイムは5秒なので毎回出ている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Mercenary Instinct": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "火炎散弾のダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Ammo Overload": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 5
    }
   ],
   "txt": "会心10回ごとに5秒間 攻撃力%（最大5重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Battle Trumpet": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 10,
     "stk0": 1
    }
   ],
   "txt": "火炎散弾を撃ってから3秒間 スキルダメージ＋（最大10重。3秒で何回重なるか分からないので既定は仮に1重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Instant Combustion": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "火",
     "stk": 10,
     "stk0": 5
    }
   ],
   "txt": "火炎散弾が当たってから2.5秒間 敵の火属性被ダメージ＋（最大10重。既定は仮に5重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Opportunistic Ambush": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "火炎散弾のダメージ＋（6回ごとのクールタイム短縮は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Play with Fire": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 4,
     "stk0": 1
    }
   ],
   "txt": "必殺技で聖炎を発動してから15秒間 攻撃力%（最大4重。必殺技1回で1重として既定は仮に1重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Prime Condition": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "HPが80%を超えているとき、スキルダメージ＋（満たしている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Gunfighting": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "近くの敵を攻撃するとき、スキルダメージ＋（近くにいる扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Army Breaker": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "火",
     "stk": 6
    }
   ],
   "txt": "必殺技が当たってから15秒間 敵の火属性被ダメージ＋（最大6重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Finale Sweep": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技の全弾発射のダメージ＋。全弾発射がどのヒットか分からないので必殺技全体にかけた（高めに出る可能性）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Blazing Sweep": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 6
    }
   ],
   "txt": "必殺技で敵を倒してから20秒間 攻撃力%（最大6重）。倒す条件があるので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Heated Battle": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "火の跡（戦場の焦燥）",
     "t": "skill",
     "c": 16,
     "edit": true,
     "m": 18.9,
     "lv": "support"
    }
   ],
   "txt": "支援スキルの爆発のあと8秒間、0.5秒ごとに 18.9%（スキル・支援スキルのLvで伸びる）。16回で計算・回数は入力",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は日本語Wikiの数値をスキルLv10の値とみなし（英語のデータの値との比がスキルの伸び方とほぼ同じ）、スキルLvで伸ばす（推定）"
  },
  "Area Bombardment": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.11,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの特殊弾薬が5個になり、ダメージ＋11%（弾が増える分は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Preemptive Strike": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.38
    }
   ],
   "txt": "支援スキルで敵を3秒スタン。スキルダメージ＋38%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Precision Guidance": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.31
    }
   ],
   "txt": "スキルダメージ＋31%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Chain Reaction": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "連鎖爆撃",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "聖炎の敵を倒すと範囲にスキルダメージ。倒す条件があるので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Shocking Bombardment": {
   "done": true,
   "e": [
    {
     "k": "takenSkill",
     "n": 0,
     "to": "enemy"
    }
   ],
   "txt": "支援スキルが当たってから10秒間 敵のスキル被ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Weakness Mark": {
   "done": true,
   "offUnless": "Preemptive Strike",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "支援スキルから10秒間、チーム全体のスタンした敵へのスキルダメージ＋。機転（スタン）を取っていないときは既定でオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lucky Blast": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    },
    {
     "k": "mult",
     "raw": 0.3,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "スキルダメージ＋／30%で支援スキルがもう1回（期待値として支援スキルの倍率 ×1.3）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Surprise Gift": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "スキルダメージ＋（30%のクールタイムのリセットは計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Insult to Injury": {
   "done": true,
   "offUnless": "Preemptive Strike",
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの、スタンした敵へのダメージ＋。機転（スタン）を取っていないときは既定でオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Meltdown Threshold": {
   "done": true,
   "e": [
    {
     "k": "critRate",
     "n": 0,
     "to": "lux",
     "ht": "skill"
    }
   ],
   "txt": "火属性の味方のスキル会心率＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Gradual Heat-Up": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技で聖炎を付与できる。必殺技ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Perfect Ambience": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Iris": {
  "Vector: Solidifying": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.01,
     "stk": 20,
     "stk0": 6,
     "tags": [
      "main"
     ]
    },
    {
     "k": "extra",
     "group": "main",
     "name": "霜幕の壁（ベクトル・硬化）",
     "t": "skill",
     "c": 0.3,
     "edit": true,
     "m": 323,
     "lv": "main"
    }
   ],
   "txt": "通常攻撃が当たるたび次の主力スキルのダメージ＋1%（最大20重・既定は通常攻撃1ローテの6重）。20重で主力スキルが霜幕の壁 323%（主力スキルのLvで伸びる）になる。通常攻撃6回ずつとして主力スキル約3回に1回、0.3回で計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。回数は推定"
  },
  "Vector: Shatter": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "範囲の追加（ベクトル・粉砕）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 269,
     "lv": "main"
    },
    {
     "k": "extra",
     "group": "main",
     "name": "霜幕の壁の追加（ベクトル・粉砕）",
     "t": "skill",
     "c": 0.3,
     "edit": true,
     "m": 381,
     "lv": "main",
     "cond": "pot:Vector: Solidifying"
    }
   ],
   "txt": "主力スキルが当たると範囲に 269%。霜幕の壁が当たると 381%と凍結（12秒に1回。ベクトル・硬化を取っているときだけ・0.3回で計算）。どちらも主力スキルのLvで伸びる",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。下書きは霜幕の壁の381%だけを毎回入れていた"
  },
  "Vector: Entice": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "霜華（ベクトル・誘導）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 20.8,
     "lv": "main",
     "prob": 0.5
    }
   ],
   "txt": "主力スキルのあと50%で霜華。5秒間 20.8%（スキル・主力スキルのLvで伸びる）。当たる回数が分からないので仮に1回、50%の期待値で計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Vector: Chainfall": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "貫通（ベクトル・貫通）",
     "t": "skill",
     "c": 4,
     "edit": true,
     "m": 26,
     "lv": "main"
    }
   ],
   "txt": "主力スキルで水流を発動すると、2秒間 0.5秒ごとに 26%（スキル・主力スキルのLvで伸びる）。4回で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Situational Judgment": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "main"
     ],
     "prob": 0.5
    }
   ],
   "txt": "12秒たつと次の主力スキルのダメージ＋。主力スキルのクールタイムは6秒なので、2回に1回として期待値で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Oops I Did It Again": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "霜の矢（通常攻撃の3撃目）が貫通し、ダメージ＋。3撃目だけを分けて計算できないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Windfall": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "通常攻撃の3撃目の霜の矢が2倍になり、ダメージ＋。3撃目だけを分けて計算できないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Precise Settlement": {
   "done": true,
   "e": [
    {
     "k": "atkPctHit",
     "n": 0,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "主力スキルの間、スーパーアーマーと攻撃力%（主力スキルのダメージだけにかける）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Cold Snap": {
   "done": true,
   "e": [
    {
     "k": "critRate",
     "n": 0,
     "ht": "skill"
    }
   ],
   "txt": "寒冷を凍結にすると6秒間 スキル会心率＋（12秒に1回。出ている扱い。クールタイム短縮は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Secondary Frostbite": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "会心の追加（念には念を）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "主力スキルの会心のとき追加ダメージ。会心1回分（会心率はかけていない・回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Keep Strangers at Bay": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "反撃（詐欺師警戒）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "近接攻撃を受けたとき周りにダメージと凍結（12秒に1回）。攻撃を受ける条件なので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Turbulent Layers": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "水流の発動（セール品ゲット）",
     "t": "mark",
     "c": 1,
     "edit": true,
     "m": 57
    },
    {
     "k": "atkPct",
     "n": 0,
     "stk": 6,
     "stk0": 1
    }
   ],
   "txt": "必殺技で水流を発動し 57%の印ダメージ。発動から20秒間 攻撃力%（最大6重。必殺技のクールタイムは30秒なので既定は1重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lady Essence": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "カバン攻撃のダメージ＋とスタン。カバン攻撃がどのヒットか分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Icicle Rain": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "氷華の槍",
     "t": "ult",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "必殺技の間、1秒ごとにランダムな敵へ追加の必殺技ダメージ。必殺技の続く時間が分からないので仮に1回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Gleaming Snow": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技の間、敵を倒すたび必殺技ダメージ＋。倒す条件があるので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Frozen Shield": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "必殺技の範囲にいる味方の攻撃力%（範囲にいる扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きはアヤメ本人だけにかけていたので、味方全員に直した"
  },
  "Blizzard: Spread": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.15,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "氷柱陣列の範囲＋50%、ダメージ＋15%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Blizzard: Vortex": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.2,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "氷柱陣列が敵を引き寄せ、ダメージ＋20%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Blizzard: Stack": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "堆積（定量・堆積）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 405
    }
   ],
   "txt": "氷柱陣列の生成から2秒間、範囲に 405%とスタン（スキルLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値（伸びるのは通常攻撃のLvとされている）。自動の下書きは「火力に影響しない」としていた"
  },
  "Blizzard: Impact": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "転移（定量・転移）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 416
    }
   ],
   "txt": "氷柱陣列の終わりに範囲へ 416%とノックバック（スキルLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値（伸びるのは通常攻撃のLvとされている）。自動の下書きは「火力に影響しない」としていた"
  },
  "Forced Liquidation": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main",
     "stk": 18
    }
   ],
   "txt": "寒冷の敵に支援スキルが当たってから15秒間、主力の攻撃力%（最大18重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Raging Blizzard": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 1,
     "tags": [
      "support"
     ]
    },
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "氷柱陣列の間隔−50%（当たる回数が2倍として支援スキルの倍率 ×2）、ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた。回数2倍は推定"
  },
  "Prolonged Winter": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 0.5,
     "tags": [
      "support"
     ]
    },
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "氷柱陣列の時間＋50%（当たる回数が1.5倍として支援スキルの倍率 ×1.5）、ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた。回数1.5倍は推定"
  },
  "Distressed Asset": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "初志貫徹",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "支援スキルの範囲で敵が倒れるたび追加ダメージと凍結。倒す条件があるので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Bundle Sale": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "水"
    }
   ],
   "txt": "支援スキルの範囲の敵が3体未満なら、6秒間 敵の水属性被ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Sneaky Fisher": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "others"
    }
   ],
   "txt": "支援スキルの間、範囲にいる自分以外の味方の攻撃力%（範囲にいる扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きはアヤメ本人にかけていたので、自分以外の味方に直した"
  },
  "Positive Signal": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "支援スキルの最初の1回から10秒間だけ、チーム全体の攻撃力%。戦闘の最初だけなので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Functional Amp": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "スキルダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Torrential Irrigation": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技ダメージ＋（水流の付与は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Noya": {
  "Slash: Dual Strike!": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "昇竜斬1（旋・二重奏！）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "m": 86,
     "lv": "main"
    },
    {
     "k": "extra",
     "group": "main",
     "name": "昇竜斬2（旋・二重奏！）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 336,
     "lv": "main"
    }
   ],
   "txt": "主力スキルの2段目、昇竜斬 86%×3・336%（スキル・主力スキルのLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Slash: Chain Slash!": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.113
    },
    {
     "k": "extra",
     "group": "main",
     "name": "回転斬り（旋・風舞！）",
     "t": "skill",
     "c": 4,
     "edit": true,
     "m": 46.2,
     "lv": "main"
    }
   ],
   "txt": "スキルダメージ＋11.3%／主力スキルか昇竜斬のあと回転斬り 46.2%×4（スキル・主力スキルのLvで伸びる）。主力スキル1回につき1回として計算（昇竜斬の分は回数で足す）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Slash: Windfury!": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "多重剣気（旋・疾風！）",
     "t": "basic",
     "c": 5,
     "edit": true,
     "m": 16,
     "lv": "main"
    }
   ],
   "txt": "通常攻撃で30%の確率で多重剣気 16%×5（通常攻撃・主力スキルのLvで伸びる。1秒に1回まで）。通常攻撃1ローテで1回として計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。自動の下書きは「火力に影響しない」としていた"
  },
  "Slash: Blade Storm!": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "剣気攻撃（旋・風切！）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 27.3,
     "lv": "main"
    }
   ],
   "txt": "主力スキルから6秒間、通常攻撃が剣気攻撃 27.3%（通常攻撃・主力スキルのLvで伸びる）。回数が分からないので仮に1回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Triple Blinks": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "剣気（疾風三連）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "主力スキルと昇竜斬で剣気を複数（それぞれスキルダメージ）。数が書かれていないので、名前から仮に3本で計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Wind Slash": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "剣気（断風斬）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "通常攻撃の最終撃と回転斬りで剣気を複数（それぞれスキルダメージ）。数が書かれていないので通常攻撃1ローテで仮に3本（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Cloud Swirl": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "主力スキルが当たってから5秒間、攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Pebble Storm": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "stk": 10
    }
   ],
   "txt": "同じ敵にダメージを与えてから3秒間、その敵への通常攻撃ダメージ＋（最大10重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Flurry Stance": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "主力スキルのあと、通常攻撃の攻撃速度＋（最大10重）。攻撃速度は計算に入れていない（未反映）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Sandstorm Crush": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 10
    }
   ],
   "txt": "通常攻撃のたび必殺技ダメージ＋（最大10重・必殺技でリセット）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Hero's Instinct": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "近くの敵へのスキルダメージ＋（近くにいる扱い。回避の回数は火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Sunset Clouds": {
   "done": true,
   "e": [],
   "txt": "敵のブレイク値を減らす（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Blade Dominance": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "中・遠距離の敵への通常攻撃ダメージ＋。距離の条件があるので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Mist Banisher": {
   "done": true,
   "e": [],
   "txt": "必殺技で敵を倒すとSP（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Space Splitter": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "必殺技から10秒間、チーム全体の攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Choreographed Assault": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 3
    }
   ],
   "txt": "必殺技のダメージから10秒間、攻撃力%（最大3重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Gallop: Flurry!": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "大剣気が1回増える。大剣気がどのヒットか分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Gallop: Squall!": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "十字大剣気（馳・集風！）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 81,
     "lv": "support"
    }
   ],
   "txt": "大剣気が十字大剣気になり、追加で 81%（スキル・支援スキルのLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Gallop: Cyclone!": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "分裂（馳・極風！）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "m": 4.7,
     "lv": "support"
    }
   ],
   "txt": "小剣気が最初に当たると3つに分裂し、それぞれ 4.7%（支援スキルのLvで伸びる）。小剣気1本ぶん（3回）で計算・回数は入力",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Gallop: Gale!": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "小剣気が4回増える。小剣気がどのヒットか分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Corrosive Breeze": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "大剣気の、風息の敵へのスキルダメージ＋（付いている扱い）。支援スキルの2つのヒットのどちらが大剣気・小剣気か分からないので、支援スキル全体にかけた（高めに出る可能性）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Wind Glaive": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "大剣気の範囲が広がり、ダメージ＋。支援スキルの2つのヒットのどちらが大剣気・小剣気か分からないので、支援スキル全体にかけた（高めに出る可能性）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Leaf Barrier": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "大剣気が敵を遅くし、ダメージ＋。支援スキルの2つのヒットのどちらが大剣気・小剣気か分からないので、支援スキル全体にかけた（高めに出る可能性）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Dancing Airflow": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルのダメージ＋（小剣気が速くなる分は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Gathering Storm": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "小剣気が風息を発動でき、ダメージ＋。支援スキルの2つのヒットのどちらが大剣気・小剣気か分からないので、支援スキル全体にかけた（高めに出る可能性）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Fierce Essence": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "スキルダメージ＋（倒したときのクールタイム短縮は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Charged Circulation": {
   "done": true,
   "e": [],
   "txt": "風息の発動で支援の味方1人にSP（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Cyclone Blades": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "風息を発動してから4秒間、攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Rupture Circulation": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの、エリート以上の敵へのスキルダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きはスキル全体にかけていたので、支援スキルだけに直した"
  }
 },
 "Shimiao": {
  "Stream Embrace": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "raw": 0.017,
     "stk": 20,
     "stk0": 10
    }
   ],
   "txt": "一式の攻撃回数＋6（どのヒットか分からないので未反映）／エリート以上の敵にダメージで13秒間 攻撃力＋1.7%（最大20重・二式でリセット。既定は仮に10重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Wave Swirl": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "水刃1（青波旋回）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 147,
     "lv": "main"
    },
    {
     "k": "extra",
     "group": "main",
     "name": "水刃2（青波旋回）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 41.7,
     "lv": "main"
    },
    {
     "k": "Bs",
     "raw": 0.18,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "主力スキルで水刃 147%・41.7%（スキル・主力スキルのLvで伸びる）／主力スキルのエリート以上へのダメージ＋18%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Torrent Plunge": {
   "done": true,
   "e": [
    {
     "k": "critDmg",
     "raw": 0.14,
     "tags": [
      "main"
     ]
    },
    {
     "k": "critRate",
     "raw": 0.016,
     "stk": 5
    }
   ],
   "txt": "二式の会心ダメージ＋14%（主力スキルの2つのヒットのどちらが一式・二式か分からないので、主力スキル全体にかけた）／一式で別の敵に当てるたび10秒間 会心率＋1.6%（最大5重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Gurgling Streams": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "水波紋（せせらぎの唄）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 114,
     "lv": "main"
    }
   ],
   "txt": "主力スキルの間、2回転ごとに水波紋 114%（スキル・主力スキルのLvで伸びる）。回転の数が分からないので仮に1回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Towering Waves": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "Bs",
     "n": 1,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "二式を使わなかったとき、クールタイム短縮と次の一式のダメージ＋。二式を使わない条件なので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Stream Mirror": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 3
    }
   ],
   "txt": "一式の間、攻撃を受けてから10秒間 攻撃力%（最大3重）。攻撃を受ける条件なので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Cascade Glow": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "二式の、寒冷か凍結の敵へのダメージ＋（付いている扱い。主力スキルの2つのヒットのどちらが一式・二式か分からないので、主力スキル全体にかけた）。敵のHPが低いほど大きくなる分（最大666%）は計算に入れていない",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Relenting Rain": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "Bs",
     "raw": 1.16,
     "stk": 6
    }
   ],
   "txt": "凍結の敵を二式で倒すと、二式をもう1回と6秒間 スキルダメージ＋116%。倒す条件があるので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Raining Ripples": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "水波紋（雨の波紋）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "ダメージを与えると15%で水波紋（スキル・5秒に1回まで）。当たる回数が多いので主力スキル1回につき1回として計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Silent Rain": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "水たまり（音なき雨）",
     "t": "skill",
     "c": 10,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "スキルか回避で水たまり（10秒間・1秒ごとにスキルダメージ。10秒に1回）。水たまり1つの10回で計算（数が書かれていないので回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Cliffside Spring": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "二式のあと10秒間、通常攻撃ダメージ＋（範囲・最終撃の2連撃は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Roaring Ocean Wave": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "stk": 6
    }
   ],
   "txt": "寒冷か凍結の敵に通常攻撃を当ててから5秒間、通常攻撃ダメージ＋（最大6重。付いている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Sky-Washing Shower": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "mult",
     "n": 1,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "寒冷の敵へのブレイク値の効率＋。ブレイク中の敵には主力スキルのダメージ＋。ブレイク中だけなので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Intonation": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "水流・寒冷・凍結の敵への必殺技ダメージ＋（付いている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Wave Rider": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "寒冷か凍結の敵への必殺技ダメージ＋（付いている扱い）。敵のHPが低いほど大きくなる分（最大315%）は計算に入れていない",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Humming Wellspring": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "水たまり小（泉響）",
     "t": "ult",
     "c": 3,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "必殺技の最後に水たまり小を3つ（必殺技ダメージ）。倒した数で増える分は回数で入力",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Rain Whisper: Gentle": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.12,
     "tags": [
      "support"
     ]
    },
    {
     "k": "extra",
     "group": "support",
     "name": "中型の水剣（宿雨・澄）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 24.9,
     "lv": "support"
    }
   ],
   "txt": "水剣が増え、支援スキルのダメージ＋12%／水剣3本ごとに中型の水剣 24.9%（支援スキルのLvで伸びる）。仮に1本で計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Rain Whisper: Steady": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "水弾（宿雨・雫）",
     "t": "skill",
     "c": 2.5,
     "edit": true,
     "m": 11.9,
     "lv": "support"
    },
    {
     "k": "atkPct",
     "raw": 0.03,
     "stk": 20,
     "stk0": 3
    }
   ],
   "txt": "水剣のたび50%で水弾 11.9%（支援スキルのLvで伸びる。水剣5本×50%で2.5回）／5秒間 攻撃力＋3%（最大20重・既定は仮に3重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。水剣の本数は推定"
  },
  "Rain Whisper: Pouring": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "大型の水剣（宿雨・溜）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 103,
     "lv": "support"
    },
    {
     "k": "Bs",
     "raw": 0.17,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "大型の水剣 103%（支援スキルのLvで伸びる）／水剣のスキルダメージ＋17%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Rain Whisper: Light": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "支援スキルの間、主力についていき、1.5秒ごとに次の水剣のダメージ＋61%。どの水剣にかかるか分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Hazard Elimination": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 50,
     "stk0": 5
    }
   ],
   "txt": "エリート以上に支援スキルのダメージで1秒間 攻撃力%（最大50重。既定は仮に5重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Full Preparation": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "減速した敵が周りに2体を超えるとき、ダメージ＋。敵の数の条件なので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Fire Patrol": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 15,
     "stk0": 5
    }
   ],
   "txt": "支援スキルのダメージで2秒間 攻撃力%（最大15重。既定は仮に5重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Field Review": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "水波紋（現場管理）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "敵を倒すと水波紋（スキル）。倒す条件があるので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Secretary Duty": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "水波紋（秘書の役目）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "フィールドにいるとき5秒ごとに水波紋（スキル）。支援スキル1回につき仮に1回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Missive Support": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "arr": [
      4,
      6,
      8,
      10,
      12,
      14
     ],
     "stk": 10
    }
   ],
   "txt": "移動していないとき、1秒ごとに2秒間 攻撃力%（最大10重。移動しない条件は満たしている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Irrigation Mastery": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "出場から20秒間、チーム全体の攻撃力%（支援スキルのクールタイムが20秒なので、出ている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Efficiency Boost": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "mult",
     "n": 1,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "ブレイク値の効率＋。ブレイク中の敵には支援スキルのダメージ＋。ブレイク中だけなので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Effortless Fulfillment": {
   "done": true,
   "e": [],
   "txt": "敵を倒すとSP（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Jinglin": {
  "Energy Storage: Bind": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "主力スキルのクールタイム−2秒。主力スキルのあと自動でダメージを与え続ける（回数を使う）。どう当たるか分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Energy Storage: Knot": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.48,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "主力スキルのたび次の主力スキルのダメージ＋32%（最大3重・3重のあとリセット）。0〜3重の平均1.5重として＋48%で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Energy Storage: Channel": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "ライトニングチェーン（蓄雷・引）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 26.1,
     "lv": "main"
    }
   ],
   "txt": "光明の敵に主力スキルを当てるとライトニングチェーン 26.1%（スキル・主力スキルのLvで伸びる。5回まで連鎖）。敵1体として1回で計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Energy Storage: Ascend": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "周りへの雷（蓄雷・浮）",
     "t": "skill",
     "c": 6,
     "edit": true,
     "m": 44.8,
     "lv": "main"
    }
   ],
   "txt": "主力スキルのあと6秒間、1秒ごとに周りへ 44.8%（スキル・主力スキルのLvで伸びる）。6回で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。下書きは1回だった"
  },
  "Integrated Energy Storage": {
   "done": true,
   "e": [
    {
     "k": "takenSkill",
     "n": 0,
     "to": "enemy",
     "stk": 5,
     "stk0": 1
    }
   ],
   "txt": "主力スキルが当たってから2秒間、敵のスキル被ダメージ＋（最大5重。2秒で切れるので既定は1重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Charge Cycle": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "天雷降臨",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "光明の敵に主力スキルを当てると追加ダメージ（スキル・3秒に1回）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Discharge Test": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 12,
     "stk0": 6,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "通常攻撃が当たるたび次の主力スキルのダメージ＋（最大12重。既定は仮に6重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Recycle and Reuse": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "光明の敵に主力スキルを当ててから8秒間、通常攻撃ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Heat Management": {
   "done": true,
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "tags": [
      "main"
     ],
     "prob": 0.75
    }
   ],
   "txt": "光明の敵への主力スキルが一定間隔で必ず会心になり、そのときの会心ダメージ＋（8秒に1回）。主力スキルのクールタイム6秒から、4回に3回として期待値（必ず会心になる分は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Power Distribution": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "主力スキルで敵を倒してから4秒間、通常攻撃ダメージ＋。倒す条件があるので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Conductor Conversion": {
   "done": true,
   "e": [
    {
     "k": "mark",
     "n": 0,
     "stk": 3,
     "stk0": 1
    }
   ],
   "txt": "光明を発動してから8秒間、印ダメージ＋（最大3重。既定は仮に1重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Leakage Protection": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "光明の発動（千客万来）",
     "t": "mark",
     "c": 1,
     "edit": true,
     "m": 191
    },
    {
     "k": "atkPct",
     "n": 0,
     "stk": 5,
     "stk0": 1
    }
   ],
   "txt": "必殺技で光明を発動し 191%の印ダメージ。発動から10秒間 攻撃力%（最大5重。必殺技1回で1重として既定は1重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Neutral Left, Live Right, Ground Below": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "クレーマー対応",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "近接ダメージを受けたとき反撃（スキル・6秒に1回）。攻撃を受ける条件なので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Heavenly Kirin": {
   "done": true,
   "e": [
    {
     "k": "atkPctHit",
     "n": 0,
     "tags": [
      "ult"
     ]
    }
   ],
   "txt": "雷電麒麟がいるとき攻撃力%。いる時間が分からないので、必殺技のダメージだけにかけた（低めに出る可能性）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。雷電麒麟は必殺技のヒットとして扱った（未確認）"
  },
  "Lord of Beasts": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 1,
     "tags": [
      "ult"
     ]
    },
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "雷電麒麟の間隔−50%（当たる回数2倍として必殺技の倍率 ×2）、ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。雷電麒麟は必殺技のヒットとして扱った（未確認）。自動の下書きは「火力に影響しない」としていた"
  },
  "Auspicious Spirit": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 20
    }
   ],
   "txt": "光明の敵に雷電麒麟のダメージで10秒間 攻撃力%（最大20重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Thunderbolt: Dragon": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.06,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "雷電領域の範囲＋50%、ダメージ＋6%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Thunderbolt: Bamboo": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 0.4286,
     "tags": [
      "support"
     ]
    },
    {
     "k": "Bs",
     "raw": 0.05,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "雷電領域の間隔−30%（当たる回数が1÷0.7倍として支援スキルの倍率 ×1.43）、ダメージ＋5%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Thunderbolt: Character": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "raw": 0.08,
     "to": "enemy",
     "el": "光"
    }
   ],
   "txt": "雷電領域を出入りした敵をスタンし、8秒間 光属性被ダメージ＋8%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Thunderbolt: Circle": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "展開の雷（雷導・筒）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 165,
     "lv": "support"
    },
    {
     "k": "extra",
     "group": "support",
     "name": "3秒ごとの雷（雷導・筒）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 165,
     "lv": "support"
    }
   ],
   "txt": "雷電領域の展開で 165%、そのあと3秒ごとに 165%（支援スキルのLvで伸びる）。領域の時間が分からないので3秒ごとの分は仮に1回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Self-drawn Concealed Hand": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "雷電領域が2秒長くなり、ダメージ＋（長くなる分は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Sequential Triplets": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "エリート以上に雷電領域のダメージを与えると、スキルダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Win upon a Kong": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 10,
     "stk0": 3,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "雷電領域が1秒続くごとにダメージ＋。上限が書かれていないので最大10重、既定は平均として仮に3重（重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Complete Sequence": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルのクールタイム−2秒（計算に入れていない）、ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "No Ones No Nines": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main"
    }
   ],
   "txt": "雷電領域にいる主力の攻撃力%（いる扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Triple Chows": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main"
    }
   ],
   "txt": "雷電領域のダメージのたび30%で8秒間 主力の攻撃力%。当たる回数が多いので出ている扱い",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きはジンリン本人にかけていたので、主力に直した"
  },
  "Social Butterfly": {
   "done": true,
   "e": [
    {
     "k": "critRate",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "光属性の味方の会心率＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Effortless Mastery": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技で光明を付与、必殺技ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Little Manager": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "スキルダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Coronis": {
  "Shadow Reaper's Dance": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.272
    }
   ],
   "txt": "スキルダメージ＋27.2%（主力スキルの攻撃回数＋4は、どのヒットか分からないので未反映）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Soul Splitter": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.1,
     "stk": 3,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "主力スキルが強化されるたび、主力スキルのダメージ＋10%（最大3重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Shadow Invasion": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "暗夜の鎌（闇夜の斬撃）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 177,
     "lv": "main"
    }
   ],
   "txt": "主力スキルで冥気2。通常攻撃で冥気2を使い暗夜の鎌3本 177%（通常攻撃・主力スキルのLvで伸びる）。主力スキル1回につき1回（3本で177%として計算・回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。177%が3本の合計か1本ごとかは確認していない"
  },
  "Phantom Blade": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "暗夜の鎌（夜刃の幻影）",
     "t": "basic",
     "c": 0.5,
     "edit": true,
     "m": 177,
     "lv": "main"
    }
   ],
   "txt": "通常攻撃の最終撃で冥気1。冥気2で暗夜の鎌3本 177%（通常攻撃・主力スキルのLvで伸びる）。通常攻撃2ローテで1回として0.5回で計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。177%が3本の合計か1本ごとかは確認していない"
  },
  "Night Cruise": {
   "done": true,
   "e": [
    {
     "k": "atkPctHit",
     "n": 0,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "主力スキルの間、攻撃力%（主力スキルのダメージだけにかける）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Soul Buckle": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "主力スキルの、暗鎖の敵へのダメージ＋（付いている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Chained Shadow": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 3,
     "stk0": 1
    }
   ],
   "txt": "暗鎖の敵1体ごとに攻撃力%（最大3重。敵1体として既定は1重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Roaming Spectre": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "毒液（夜霧の誘い）",
     "t": "basic",
     "c": 12,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "暗夜の鎌が当たると毒液。6秒間0.5秒ごとに通常攻撃ダメージ（12回で計算）。暗夜の鎌は闇夜の斬撃か夜刃の幻影で出るので、どちらもないときは回数を0に",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Obscure Eruption": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "闇"
    }
   ],
   "txt": "暗影を発動してから10秒間、敵の闇属性被ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Dark Veil": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "回避から4秒間、攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Arcane Blade": {
   "done": true,
   "e": [
    {
     "k": "mark",
     "n": 0
    }
   ],
   "txt": "必殺技で暗影を発動できる。印ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Shadow Dash": {
   "done": true,
   "e": [],
   "txt": "回避の回数・防御力（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Shadow Escape": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Night Reaper": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技の横斬りが当たった敵1体につきダメージ＋（最大3重）。敵1体として1重、横斬りがどのヒットか分からないので必殺技全体にかけた",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Formidable Glyph": {
   "done": true,
   "e": [
    {
     "k": "mark",
     "n": 0,
     "to": "main"
    }
   ],
   "txt": "必殺技から10秒間、主力の印ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Terrifying Rampage": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "ブレイク値が残っている敵への必殺技ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Skeleton Sculpture": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "暗夜の鎌（骸骨彫刻）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 57.5,
     "lv": "support"
    }
   ],
   "txt": "支援スキルの横斬りで暗夜の鎌3本 57.5%（スキル・支援スキルのLvで伸びる）と暗影",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Skeleton Frenzy": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "暗夜の鎌（破骨乱舞）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 57.5,
     "lv": "support"
    }
   ],
   "txt": "チェーン切断で暗夜の鎌3本 57.5%（スキル・支援スキルのLvで伸びる）と暗影",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Hormone Elixir": {
   "done": true,
   "e": [
    {
     "k": "mark",
     "raw": 0.67,
     "stk": 3,
     "stk0": 1
    }
   ],
   "txt": "横斬りで50%の確率で改造薬。10秒間 印ダメージ＋67%（最大3重。クールタイム12秒から既定は1重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Toxin Infusion": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "毒液（毒にも薬にも）",
     "t": "skill",
     "c": 12,
     "edit": true,
     "m": 47.4,
     "lv": "support"
    }
   ],
   "txt": "チェーン切断で毒液。6秒間0.5秒ごとに 47.4%（スキル・支援スキルのLvで伸びる）。12回で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。下書きは1回だった"
  },
  "Spiritual Tome": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "2回目の横斬り（標本集め）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "横斬りが当たった敵が1体だったとき、もう一度横斬り（スキル）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Bloodletting Therapy": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 3
    }
   ],
   "txt": "暗影を付与してから10秒間、攻撃力%（最大3重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Magic Transplant": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 2
    }
   ],
   "txt": "横斬りがエリート以上に当たってから5秒間、攻撃力%（最大2重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Arcane Collection": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "チェーンで3体以上つないだとき、チェーン切断のダメージ＋。敵の数の条件なので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Soul Restraint": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "チェーン切断のダメージ＋。支援スキルの2つのヒットのどちらが横斬り・チェーン切断か分からないので、支援スキル全体にかけた（高めに出る可能性）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Tag of Fate": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "闇"
    }
   ],
   "txt": "チェーン切断のダメージから10秒間、敵の闇属性被ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Underground Healer": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "闇属性の味方の攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Precision Surgery": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "必殺技で暗影を付与。スキルダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Medical Research": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "攻撃力%（ブレイク値を減らす分は火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Nanoha": {
  "Growth Tempest": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "範囲の追加（成長の喜び）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 26.2,
     "perTag": "basic",
     "tagDiv": 3
    }
   ],
   "txt": "通常攻撃が3回当たるごとに範囲へ 26.2%（通常攻撃として計算）。当たる回数÷3で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。日本語Wikiと英語のデータの比（約2.0）がスキルの伸び方（約2.8）と合わないので、日本語Wikiの値のまま固定で計算（スキルLvで伸ばさない）。自動の下書きは「火力に影響しない」としていた"
  },
  "Blossom Flurry": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "向日葵手裏剣（扇の散歌）",
     "t": "basic",
     "c": 9,
     "edit": true,
     "m": 9.8
    }
   ],
   "txt": "主力スキルから10秒間、通常攻撃で向日葵手裏剣を3枚追加（それぞれ 9.8%・通常攻撃）。通常攻撃1ローテの3回×3枚で9回として計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。日本語Wikiと英語のデータの比（約2.0）がスキルの伸び方（約2.8）と合わないので、日本語Wikiの値のまま固定で計算（スキルLvで伸ばさない）"
  },
  "Whirling Blade": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "向日葵手裏剣が0.15秒ごとに何度も当たる。何回当たるか分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Bloom Dance": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.667,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "向日葵手裏剣の範囲＋50%、スキルダメージ＋66.7%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。向日葵手裏剣は主力スキルのヒットとして扱った（未確認）。下書きはスキル全体にかけていた"
  },
  "Gale Rage": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 1,
     "stk": 3
    }
   ],
   "txt": "向日葵手裏剣を投げるたび5秒間、通常攻撃ダメージ＋（最大3重。攻撃速度は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Phantom Follower": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "stk": 3,
     "stk0": 1
    }
   ],
   "txt": "分身1体ごとに通常攻撃ダメージ＋（分身は必殺技で出る。既定は仮に1体・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Sun Chaser": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 1
    }
   ],
   "txt": "ダメージのたび30%で5秒間、攻撃力%（当たる回数が多いので出ている扱い。攻撃速度は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Blossom Shower": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "分身の手裏剣（百花繚乱）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0,
     "tags": [
      "clone"
     ]
    }
   ],
   "txt": "主力スキルのとき、分身が戻ってこない向日葵手裏剣を投げる（スキル）。分身1体ぶんで計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Distant Prayer": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "arr": [
      16,
      26,
      36,
      46,
      56,
      65
     ],
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "向日葵手裏剣は離れるほどダメージ＋。いちばん低い値（16〜65%）で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。向日葵手裏剣は主力スキルのヒットとして扱った（未確認）。英語のデータの数字（40〜163%）を0.4倍して日本語Wikiの最小値（16〜65%）に合わせた。Lv2〜5は推定"
  },
  "Splendid Vortex": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 3,
     "stk0": 1,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "主力スキルで風属性の印を発動してから3秒間、スキルダメージ＋（最大3重。既定は1重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Sky Piercer": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "主力スキルから10秒間、攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Starlit Dash": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "回避から4秒間、攻撃力%（回避の回数は火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Blooming Flowers": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 6,
     "stk0": 2
    }
   ],
   "txt": "風属性の印を発動してから2秒間、攻撃力%（最大6重。既定は仮に2重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Blossom Rhyme": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "clone"
     ]
    }
   ],
   "txt": "分身が主力についていく。分身のダメージ＋（分身の手裏剣の追加ダメージにかける）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Infinite Shade": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技ダメージ＋（分身が1体増える分は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Wind Whispers": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "攻撃力%（分身が長くいる分は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Revitalizing Nourishment": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "mult",
     "raw": 1,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "3体以上の敵に手裏剣を当てると、支援スキルをもう1回。敵の数の条件なので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Gentle Thaw": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "爆発（風の如く）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 39.7,
     "lv": "support"
    }
   ],
   "txt": "支援スキルで風属性の印を発動すると爆発 39.7%（スキル・支援スキルのLvで伸びる）。クールタイム短縮は計算に入れていない",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Floral Nexus": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.273,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの手裏剣が追尾し、ダメージ＋27.3%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Unfulfilled Enthusiasm": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "マークの爆発（対象観察）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 156.7,
     "lv": "support"
    }
   ],
   "txt": "手裏剣でマーク（最大12）。爆散向日葵が消えるときマークが爆発 156.7%（スキル・支援スキルのLvで伸びる）。マーク1個ごとの＋15%は、何個付くか分からないので計算に入れていない",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Shift Duty": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "分身の手裏剣（監視交代）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "n": 0,
     "tags": [
      "clone"
     ]
    }
   ],
   "txt": "爆散向日葵の生成で、分身が手裏剣を多数（それぞれスキル）。数が書かれていないので仮に3枚（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Tender Nurture": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "Bs",
     "n": 1,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "HPが多い（90〜50%を超える）敵への支援スキルのダメージ＋。敵のHPの条件なので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Troubleshooting": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 5,
     "stk0": 1
    }
   ],
   "txt": "支援スキルが最初に当たってから5秒間、スキルダメージ＋（最大5重。クールタイム12秒から既定は1重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Tender Care": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "分身の手裏剣（支援忍術）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "n": 0,
     "tags": [
      "clone"
     ]
    }
   ],
   "txt": "爆散向日葵が消えるとき、分身が前に手裏剣（それぞれスキル）。数が書かれていないので仮に3枚（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "VIP Focus": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの、エリート以上の敵へのダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Regular Trim": {
   "done": true,
   "e": [],
   "txt": "ブレイク値の効率＋（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "United in Times": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "支援スキルで風属性の印を発動してから5秒間、チーム全体の攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Dance of Scattering Petals": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "主力が主力スキルを使ってから6秒間、ナノハの攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは主力にかけていたので、ナノハ本人に直した"
  },
  "Tender Trap": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "チームのSPが最大のとき、支援スキルのダメージ＋。SPの条件なので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Canace": {
  "Most Admired": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "飛葉が3つ増える。飛葉の数でダメージの回数がどう変わるか分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Ring Blitz": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "飛葉の旋回速度＋100%。ダメージの回数がどう変わるか分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Erratic Weather": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "攻撃速度＋30%と、通常攻撃で25%の確率で風弾。風弾の倍率が書かれていないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Positive Score": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "raw": 3
    }
   ],
   "txt": "主力スキルで渦度5（味方の支援スキルで3）。通常攻撃で渦度1を使いダメージ＋300%。渦度が足りている扱いで通常攻撃全体にかけた（高めに出る可能性）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Comprehensive Praise": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "飛葉が大きくなり、スキルダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Subject Boost": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all",
     "stk": 6,
     "stk0": 3
    }
   ],
   "txt": "飛葉1つごとにチーム全体の攻撃力%。飛葉の数が分からないので既定は仮に3つ（重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは飛葉1つ分だけだった"
  },
  "Strength Leverage": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "攻撃力%（敵の攻撃力低下は火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Friendly Mentor": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "stk": 3
    }
   ],
   "txt": "主力スキルか味方の支援スキルから8秒間、通常攻撃ダメージ＋（最大3重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Unique Teaching": {
   "done": true,
   "e": [
    {
     "k": "mark",
     "n": 0
    }
   ],
   "txt": "カナーチェが風息を発動したときのダメージ＋（印ダメージとして計算）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Counterstrike Tutorial": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "回避のあと最終撃を出せて、そのダメージ＋（5秒に1回）。最終撃だけを分けられず、回避の条件もあるので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lone Star Twinkle": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 8,
     "stk0": 1
    }
   ],
   "txt": "必殺技で風息を発動してから8秒間、攻撃力%（最大8重。既定は仮に1重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Shadow Stride": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "回避のあと8秒間、攻撃力%（回避の回数は火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Weakness Analysis": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "風"
    }
   ],
   "txt": "風弾が当たると30%で8秒間 敵の風属性被ダメージ＋（当たる回数が多いので出ている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Storm Suppression": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    },
    {
     "k": "mult",
     "raw": 0.889,
     "tags": [
      "ult"
     ]
    }
   ],
   "txt": "必殺技ダメージ＋／必殺技のヒットが9×2回から17×2回に（必殺技の倍率 ×17/9）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きはヒットが増える分を入れていなかった"
  },
  "Structure Shatter": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 15,
     "stk0": 8
    }
   ],
   "txt": "必殺技が当たるたび必殺技ダメージ＋（最大15重・終わるとリセット。必殺技の間の平均として既定は仮に8重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Downwind Area": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "必殺技から20秒間、攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Grants Efficient Delving": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 1,
     "tags": [
      "support"
     ]
    },
    {
     "k": "Bs",
     "raw": 0.135,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "花かんむりの間隔−50%（当たる回数2倍として支援スキルの倍率 ×2）、ダメージ＋13.5%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Grants Transformative Insight": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.135,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "花かんむりの範囲＋30%、ダメージ＋13.5%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Grants Speedup Notion": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.5
    }
   ],
   "txt": "スキルダメージ＋50%（花かんむりの旋回速度は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Grants Blooming Esthetics": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "主力の周りの風（審美眼の講義）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 98,
     "lv": "support"
    }
   ],
   "txt": "花かんむりが1周するごとに主力の周りへ 98%（スキル・支援スキルのLvで伸びる）と風息。周る回数が分からないので仮に1回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Conclusion Analysis": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "花かんむりのダメージ＋。ブレイクさせたあとの敵の風属性被ダメージ＋20%は、ブレイクの条件なので計算に入れていない",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きはブレイク後の被ダメージだけを入れていた"
  },
  "Structure Analysis": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "風",
     "stk": 6
    }
   ],
   "txt": "花かんむりのダメージから8秒間、敵の風属性被ダメージ＋（最大6重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Conundrum Solving": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "花かんむりの、エリート以上の敵へのダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Cyclone Acceleration": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "花かんむりが1周するごとに、そのあとのスキルダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "High Pressure Reflux": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "花かんむりのダメージのあと、スキルダメージ＋（1秒に1回）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Storm Eye Expansion": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main",
     "stk": 6,
     "stk0": 2
    }
   ],
   "txt": "花かんむりが1周するごとに3秒間、主力の攻撃力%（最大6重。既定は仮に2重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Finale Deduction": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "perLux": true
    }
   ],
   "txt": "チームの風属性の巡遊者1人ごとに、カナーチェの攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは風属性の味方全員に1人分かけていたので、カナーチェ本人に人数分かけるように直した"
  },
  "My Thoughts": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技で風息を付与、必殺技ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "My Presence": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Flora": {
  "Spiral Dance": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "追加のマジックハット（螺旋の舞）",
     "t": "skill",
     "c": 2,
     "edit": true,
     "m": 31.5,
     "lv": "main"
    }
   ],
   "txt": "主力スキルでマジックハットを2つ追加。0.5秒ごとに 31.5%（スキル・主力スキルのLvで伸びる）。続く時間が分からないので2つ×1回で計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Ending Song": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.1
    }
   ],
   "txt": "スキルダメージ＋10%（主力スキルの2段階は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Harmony Verse": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "主力スキルから8秒間、通常攻撃で火の鳥を3体。火の鳥の倍率が書かれていないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Other Self": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "主力スキルで8秒間の分身（攻撃力33%で通常攻撃）。分身の攻撃の回数が分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Perception of Psyche": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "火",
     "stk": 8
    }
   ],
   "txt": "マジックハットのダメージから8秒間、敵の火属性被ダメージ＋（最大8重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Movement Artistry": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "マジックハットのダメージ＋（弱い敵を引き寄せる分は火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。マジックハットは主力スキルのヒットとして扱った。自動の下書きは計算に入れていなかった"
  },
  "Absurd Follies": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "マジックハットのダメージ＋（跳ね返る分は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。マジックハットは主力スキルのヒットとして扱った。自動の下書きは計算に入れていなかった"
  },
  "Chekhov's Arm": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "攻撃力%（火の鳥の貫通・聖炎は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Emotional Catharsis": {
   "done": true,
   "offUnless": "Harmony Verse",
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "火",
     "stk": 5
    }
   ],
   "txt": "火の鳥のダメージから3秒間、敵の火属性被ダメージ＋（最大5重）。火の鳥は協演の炎で出るので、協演の炎がないときは既定でオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Hero's Halo": {
   "done": true,
   "offUnless": "Harmony Verse",
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all",
     "stk": 10
    }
   ],
   "txt": "火の鳥のダメージから3秒間、チーム全体の攻撃力%（最大10重）。協演の炎がないときは既定でオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Rhythm Surge": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "攻撃力%（攻撃速度は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Home Court Dominance": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "火"
    }
   ],
   "txt": "聖炎を付与してから6秒間、敵の火属性被ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Impromptu Performance": {
   "done": true,
   "e": [],
   "txt": "回避のあと移動速度＋（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lethal Inferno": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "火",
     "stk": 7
    }
   ],
   "txt": "必殺技のダメージから10秒間、敵の火属性被ダメージ＋（最大7重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Weave of Annihilation": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "焔ノ雫の爆発（煌焔バニッシュ）",
     "t": "ult",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "焔ノ雫が終わるとき爆発（必殺技ダメージ）・聖炎・スタン",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Reincarnation of Fire": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "焔ノ雫の追加（煌焔フォース）",
     "t": "ult",
     "c": 7,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "焔ノ雫の間隔が短くなり、追加で ×7 の必殺技ダメージ（間隔の短縮は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Ember of Tomorrow": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "炎蝶が2体増える。蝶の印1ごとに敵の火属性被ダメージ＋8%。印がいくつ付くか分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Ember Rekindled": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "炎蝶（篝火・再燃）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 41.2,
     "cond": "mainSame"
    }
   ],
   "txt": "火属性の主力が蝶の印の敵に当てると、印1ごとに35%で炎蝶 41.2%（スキル・1秒に1回）。主力が火属性のときだけ。回数は仮に1回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値（伸びるのは通常攻撃のLvとされている）"
  },
  "Ashes of the Past": {
   "done": true,
   "e": [
    {
     "k": "critDmg",
     "raw": 0.12,
     "to": "main",
     "cond": "mainSame"
    }
   ],
   "txt": "沐蝶がいるとき、火属性の主力の会心ダメージ＋12%（沐蝶が増える分は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きはフローラ本人にかけていたので、火属性の主力に直した"
  },
  "Spark of Ashes": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "炎残蝶（灰燼・残炎）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 26.4,
     "cond": "mainSame"
    }
   ],
   "txt": "火属性の主力のダメージのたび、沐蝶ごとに20%でそのダメージ＋14%と炎残蝶 26.4%（スキル・1秒に1回）。炎残蝶だけを仮に1回で計算（＋14%は沐蝶の数が分からないので未反映）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値（伸びるのは通常攻撃のLvとされている）"
  },
  "Perfect Acting": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main"
    },
    {
     "k": "extra",
     "group": "support",
     "name": "炎残蝶（完璧なショー）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 1
    }
   ],
   "txt": "支援スキルから10秒間、主力の攻撃力%／主力の会心で炎残蝶（スキル・1秒に1回）。炎残蝶は仮に1回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Foreshadowing Verification": {
   "done": true,
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "to": "main",
     "cond": "mainSame"
    }
   ],
   "txt": "火属性の主力の、蝶の印の敵への会心ダメージ＋（付いている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きはフローラ本人にかけていたので、火属性の主力に直した"
  },
  "Crowd Effect": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main",
     "stk": 6,
     "stk0": 1
    }
   ],
   "txt": "蝶の印の敵1体ごとに主力の攻撃力%（最大6重。敵1体として既定は1重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Reinforced Impression": {
   "done": true,
   "e": [
    {
     "k": "critRate",
     "n": 0,
     "to": "main",
     "cond": "mainSame",
     "stk": 4,
     "stk0": 2
    }
   ],
   "txt": "沐蝶1体ごとに火属性の主力の会心率＋。沐蝶の数が分からないので既定は仮に2体（重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Visual Impact": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main"
    }
   ],
   "txt": "主力の会心から3秒間、主力の攻撃力%（会心が多いので出ている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Post-credits Scene": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "炎残蝶（熱狂フィナーレ）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "蝶が消えるとき炎残蝶になり、スキルダメージ。蝶1体ぶんで計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Backstage Support": {
   "done": true,
   "e": [],
   "txt": "会心のとき主力のHP回復（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Guest Performer": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "支援スキルから10秒間、火属性の味方の攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Everlasting Show": {
   "done": true,
   "e": [],
   "txt": "炎蝶のダメージで敵の攻撃力低下（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Fuyuka": {
  "Reload": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "追加の連撃（連撃よーい！）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "m": 275,
     "lv": "main"
    }
   ],
   "txt": "装填上限が9発（計算に入れていない）。主力スキルで追加 275%×3（スキル・主力スキルのLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Double Strike": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "延焼パンチ1",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 200,
     "lv": "main"
    },
    {
     "k": "extra",
     "group": "basic",
     "name": "延焼パンチ2",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 200,
     "lv": "main"
    },
    {
     "k": "extra",
     "group": "basic",
     "name": "延焼パンチ3",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 400,
     "lv": "main"
    }
   ],
   "txt": "爆炎拳に追加ダメージ 200%・200%・400%（通常攻撃・主力スキルのLvで伸びる）。通常攻撃1ローテに1回ずつ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。爆炎拳は通常攻撃として扱った"
  },
  "Kitty Punch": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "ネコパンチ",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 128,
     "lv": "main"
    }
   ],
   "txt": "主力スキルで爪研ぎマーク（15秒）。マークの敵に通常攻撃を当てると追加 128%（スキル・主力スキルのLvで伸びる）。回数の制限が書かれていないので仮に1回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Multi-Shot": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "溶炎破1（焔の構え）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 1207,
     "lv": "main"
    },
    {
     "k": "extra",
     "group": "main",
     "name": "溶炎破2（焔の構え）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 1568,
     "lv": "main"
    }
   ],
   "txt": "主力スキルのあと、次の爆炎拳が溶炎破 1207%・1568%（通常攻撃・主力スキルのLvで伸びる）。置き換わる爆炎拳の分は引いていない。弾倉が空のときの攻撃速度は計算に入れていない",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Thunder Punch": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "範囲の追加（ブレイズナックル）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "n": 0,
     "over": {
      "8": 562
     }
    }
   ],
   "txt": "爆炎拳の3撃目で範囲へ追加の通常攻撃ダメージ（通常攻撃1ローテに1回）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。爆炎拳は通常攻撃として扱った。自動の下書きは「火力に影響しない」としていた"
  },
  "Pyro Mark": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "arr": [
      12,
      19.2,
      26.4,
      33.6,
      40.8,
      48
     ]
    }
   ],
   "txt": "爆炎拳と溶炎破の通常攻撃ダメージ＋（火属性の印の発動は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。英語のデータに数字がないので、日本語Wikiの12〜48%を等間隔にした（Lv2〜5は推定）"
  },
  "All-Out Effort": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "爆炎拳のあと3秒間、爆炎拳のダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。爆炎拳は通常攻撃として扱った"
  },
  "Blast Chase": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "basic",
     "name": "追撃ファイヤー",
     "t": "skill",
     "c": 2,
     "edit": true,
     "n": 0,
     "over": {
      "8": 983
     }
    }
   ],
   "txt": "敵に4回ダメージを与えるたび追加（スキル・1.5秒あく）。通常攻撃1ローテで仮に2回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Combo Punch": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "主力スキルのあと8秒間、スキルダメージ＋（攻撃速度は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Inertial Punch": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "8秒ごとに、次の爆炎拳と溶炎破のダメージ＋。通常攻撃全体にかけた（8秒の間に何回も爆炎拳を出すときは高めに出る）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Finishing Blow": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "prob": 0.7
    }
   ],
   "txt": "HPが70%未満の敵への火属性ダメージ＋。戦闘のうち7割として期待値で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Swirling Counterattack": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "cond": "allLux"
    }
   ],
   "txt": "チームに火属性が3人のとき、フユカの攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは火属性の味方全員に条件なしでかけていたので、3人そろったときのフユカ本人だけに直した"
  },
  "Bold Challenge": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 5
    }
   ],
   "txt": "エリート以上に会心が出てから8秒間、攻撃力%（最大5重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Blazing Heart": {
   "done": true,
   "e": [
    {
     "k": "atkPctHit",
     "n": 0,
     "stk": 5,
     "tags": [
      "ult"
     ]
    }
   ],
   "txt": "必殺技で火属性の印を発動すると、必殺技の間 攻撃力%（最大5重。必殺技のダメージだけにかける）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Ironfist Blow": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    },
    {
     "k": "mult",
     "raw": 0.571,
     "tags": [
      "ult"
     ]
    }
   ],
   "txt": "必殺技の打撃が4回増え、必殺技ダメージ＋。必殺技の7ヒットに4回足すとして必殺技の倍率 ×11/7（推定）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Peak Performance": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技のとき、6秒間（1秒ごとに1減るバフ6）必殺技ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Sky Crusher": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "重撃・近く（ヘビーアタック）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 878
    },
    {
     "k": "extra",
     "group": "support",
     "name": "重撃・広範囲（ヘビーアタック）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 679
    }
   ],
   "txt": "支援スキルが重撃になり、近くに 878%とスタン、広範囲に 679%（スキル）。元の支援スキルのヒットは引いていない（高めに出る）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。日本語Wikiと英語のデータの比（約1.75）がスキルの伸び方と合わないので、日本語Wikiの値のまま固定で計算"
  },
  "Meteor Strike": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.05,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルのダメージ＋5%（範囲・拳風の時間＋50%は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは「火力に影響しない」としていた"
  },
  "Fearless": {
   "done": true,
   "e": [
    {
     "k": "W",
     "raw": 0.04,
     "stk": 10,
     "stk0": 4
    }
   ],
   "txt": "支援スキルの間、0.5秒ごとに火属性ダメージ＋4%。続く時間が分からないので最大10重、既定は仮に4重（重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Shock Raid": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "踏み込み（アサルトフレイム）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "支援スキルの踏み込みで追加ダメージ（スキル）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Frenzied Support": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0
    }
   ],
   "txt": "支援スキルから3秒間、火属性ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Momentum Primed": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 9,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "フィールドを離れてから1秒ごとに、次の支援スキルのダメージ＋（最大9重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Multi-Blow Impact": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "サポートコンボ",
     "t": "skill",
     "c": 11,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "支援スキルのダメージのたびに追加（スキル）。支援スキルの11ヒットぶん",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lightning Raid": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 0.667,
     "tags": [
      "support"
     ]
    },
    {
     "k": "Bs",
     "arr": [
      50,
      80,
      110,
      140,
      170,
      200
     ],
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの間隔−40%（当たる回数が1÷0.6倍として支援スキルの倍率 ×1.67）、スキルダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。日本語Wikiは50〜200%、英語のデータは9〜37%で合わない。日本語Wikiの値で計算（どちらが正しいかは確認していない）"
  },
  "Lethal Boost": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "stk": 4
    }
   ],
   "txt": "支援スキルの間、1秒ごとに火属性ダメージ＋（最大4重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Companions' Power": {
   "done": true,
   "e": [
    {
     "k": "critDmg",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "火属性の味方の会心ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Hero's Will": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0
    }
   ],
   "txt": "エリート以上の敵への火属性ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Prove of Strength": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 4
    }
   ],
   "txt": "支援スキルで敵を倒してから10秒間、攻撃力%（最大4重）。倒す条件があるので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lightning Split": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "追撃（爆裂火花）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 974,
     "lv": "support"
    }
   ],
   "txt": "支援スキルの終わりに、近くの敵へもう1回（スキル・支援スキルのLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。日本語Wikiに説明文がない。英語のデータの353%（支援スキルLv1の値）に、支援スキルのLv10/Lv1の比2.76をかけて Lv10 の 974% として計算（推定）"
  }
 },
 "Sparkla": {
  "Bunny-Ear Volley": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "連射ラビット（ラビットバースト）",
     "t": "skill",
     "c": 7,
     "edit": true,
     "m": 133,
     "lv": "main",
     "tags": [
      "volley"
     ]
    },
    {
     "k": "Bs",
     "raw": 0.8,
     "tags": [
      "volley"
     ],
     "cond": "allLux"
    }
   ],
   "txt": "バーストモードの間、主力スキルが連射ラビット 133%×7（スキル・主力スキルのLvで伸びる・クールタイム3秒）。主力スキル1回につき1回として計算／地属性が3人のとき連射ラビットのダメージ＋80%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。下書きは地属性の味方全員にスキルダメージ＋80%をかけていた"
  },
  "Click-Clack Echoes": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.22
    },
    {
     "k": "extra",
     "group": "main",
     "name": "おやすみの追加（眠れるバラの姫）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 177
    }
   ],
   "txt": "バーストモードのスキルダメージ＋22%／呪いのトゲ20でおやすみ（5秒スタン）。おやすみの敵に当てると追加 177%（スキル）。回数は仮に1回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Fluffy Rechamber": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "固定ラビキャノン（ラビットボマー）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 678,
     "lv": "main",
     "tags": [
      "cannon"
     ]
    },
    {
     "k": "Bs",
     "raw": 0.91,
     "tags": [
      "cannon"
     ],
     "cond": "allLux"
    }
   ],
   "txt": "タンクモードの間、主力スキルが固定ラビキャノン 678%（スキル・主力スキルのLvで伸びる。タンクモードに移るたび1回）／地属性が3人のとき、そのダメージ＋91%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。下書きは地属性の味方全員にスキルダメージ＋91%をかけていた"
  },
  "Neo Radiance Burst": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.35
    }
   ],
   "txt": "タンクモードのスキルダメージ＋35%（インスタントムーナ液で砲弾が増える分は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Hover-Rail Volley": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "バーストモードの間、飛行してスキルダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Leap Barrage": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 5
    }
   ],
   "txt": "バーストモードで地属性の印を発動してから10秒間、攻撃力%（最大5重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Clockwork Resonance": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 10,
     "stk0": 3
    }
   ],
   "txt": "スキルを使うたび7秒間、スキルダメージ＋（最大10重。既定は仮に3重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Ticking Aftershock": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    },
    {
     "k": "extra",
     "group": "main",
     "name": "メルヘンボム（かわいさ爆発）",
     "t": "skill",
     "c": 5,
     "edit": true,
     "n": 1
    }
   ],
   "txt": "タンクモードの間、スキルダメージ＋／砲弾の着弾でメルヘンボム5個（それぞれスキル）。砲弾1発ぶんで計算（固定ラビキャノンは10個・回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Cyclone Dial": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "前方の射撃（天才の切り札）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    },
    {
     "k": "extra",
     "group": "main",
     "name": "固定ラビキャノンの射撃（天才の切り札）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 1,
     "cond": "pot:Fluffy Rechamber"
    }
   ],
   "txt": "タンクモードの射撃のたび前方へスキルダメージ（1回で計算）。固定ラビキャノンでは大きいダメージ（ラビットボマーを取っているときだけ）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Static Strike": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 1,
     "stk": 5
    }
   ],
   "txt": "タンクモードで止まっている間、1秒ごとに5秒間 攻撃力%（最大5重。止まっている扱い）。シールドは火力に影響しない",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Harmonic Barrage": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    },
    {
     "k": "extra",
     "group": "main",
     "name": "変形の終わり（ラボラビの本気）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 1
    }
   ],
   "txt": "主力スキルで変形してから12秒間 攻撃力%／変形が終わるとき周りへスキルダメージ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Prism Convergence": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "W",
     "n": 0
    }
   ],
   "txt": "離れている敵への地属性ダメージ＋。距離の条件なので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Velvet Prowl": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "回避のあと6秒間、攻撃力%（10秒に1回。回避の回数は火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Solution Support": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main",
     "stk": 3
    },
    {
     "k": "extra",
     "group": "ult",
     "name": "追撃（ムーナパーティー）",
     "t": "ult",
     "c": 1,
     "edit": true,
     "n": 1,
     "cond": "mainSame"
    }
   ],
   "txt": "必殺技の終わりにハイムーナ液3つ。主力が取ると1つごとに10秒間 攻撃力%（最大3）／地属性の主力が3つ持って通常攻撃を当てると追撃（必殺技ダメージ・0.5秒に1回。仮に1回）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Wonderland Bound": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "スリップ（メルヘンワールド）",
     "t": "ult",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "必殺技の大口径ラビットミサイルで、エリート・首領にスリップ（10秒で合計の必殺技ダメージ）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Leap of Finale": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 7
    }
   ],
   "txt": "必殺技で地属性の印を発動するたび、その必殺技のダメージ＋（最大7重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Bunny Backfire": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.2,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルのダメージ＋20%（地属性3人のときのラボラビの発射は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Rolling Support": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.012,
     "stk": 50,
     "stk0": 10
    },
    {
     "k": "extra",
     "group": "support",
     "name": "スーパーオートラビ（ラボラビチャージ）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 170.7,
     "lv": "support"
    },
    {
     "k": "extra",
     "group": "support",
     "name": "スリップ（ラボラビチャージ）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 204.9,
     "lv": "support"
    }
   ],
   "txt": "支援スキルの間のエネルギー1ごとに5秒間 スキルダメージ＋1.2%（エネルギーの数が分からないので既定は仮に10）／突撃 170.7%・スリップ合計 204.9%（支援スキルのLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Covering Fire": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "raw": 0.2
    },
    {
     "k": "extra",
     "group": "support",
     "name": "追従の射撃（アフターサービス）",
     "t": "basic",
     "c": 1,
     "edit": true,
     "m": 263.2,
     "lv": "support",
     "cond": "mainSame"
    }
   ],
   "txt": "通常攻撃ダメージ＋20%／支援スキルのあと8秒間、地属性の主力についていき射撃 263.2%（通常攻撃・支援スキルのLvで伸びる）。回数は仮に1回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Incendiary Volley": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "創造の力",
     "t": "basic",
     "c": 2,
     "edit": true,
     "m": 58.1,
     "lv": "support",
     "tags": [
      "spVolley"
     ]
    },
    {
     "k": "mult",
     "raw": 0.1,
     "perLux": true,
     "tags": [
      "spVolley"
     ]
    }
   ],
   "txt": "フィールドにいるとき3.5秒ごとに 58.1%（通常攻撃・支援スキルのLvで伸びる）。仮に2回／地属性の巡遊者1人ごとに、この攻撃のダメージ＋10%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。下書きは地属性の味方全員の通常攻撃ダメージ＋にしていた"
  },
  "Furball Fusillade": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "サポラビ効果",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "支援スキルのとき周りへスキルダメージ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Bunny Blitz": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "支援スキルから10秒間、攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Gauge Overdrive": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "stk": 10,
     "stk0": 3
    }
   ],
   "txt": "ラビットボムで地属性の印を発動してから7秒間、地属性ダメージ＋（最大10重。既定は仮に3重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Bunny Munitions Boost": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "弾丸が貫通し、通常攻撃ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Pressure Surge": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "支援スキルのあと8秒間、通常攻撃ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Rabbit's Watch": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0,
     "stk": 15,
     "stk0": 5
    }
   ],
   "txt": "フィールドにいる間、時間とともに通常攻撃ダメージ＋（最大15重・離れるとリセット。既定は仮に5重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Max Overclock": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "地属性の味方のスキルダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Artisan's Pride": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Prodigy's Oath": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.2
    },
    {
     "k": "W",
     "n": 0
    }
   ],
   "txt": "スキルダメージ＋20%／必殺技の終わりから15秒間、地属性ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Cosette": {
  "Nocturn Rip": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.3,
     "tags": [
      "main"
     ]
    },
    {
     "k": "critRate",
     "raw": 0.1,
     "to": "all"
    }
   ],
   "txt": "主力スキルの2連フックのダメージ＋30%（どのヒットか分からないので主力スキル全体にかけた）／主力スキルから8秒間、味方の会心率＋10%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。「味方」はチーム全員として扱った。下書きは主力だけにかけていた"
  },
  "Nightscar Trace": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "爪痕（闇影の爪痕）",
     "t": "skill",
     "c": 5,
     "edit": true,
     "m": 21.4,
     "lv": "main"
    }
   ],
   "txt": "味方の攻撃で会心が出ると爪痕 21.4%（スキル・主力スキルのLvで伸びる）と暗影。スキル1回で5回まで、5回で計算（クールタイム短縮は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Netherworld Touch": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "raw": 0.6
    }
   ],
   "txt": "主力スキルから8秒間、通常攻撃ダメージ＋60%（範囲・攻撃速度は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Nocturn Mark": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "爪痕（幽闇の烙印）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 39.3,
     "lv": "main"
    },
    {
     "k": "taken",
     "raw": 0.32,
     "to": "enemy",
     "el": "闇"
    }
   ],
   "txt": "暗影を3回付与すると爪痕 39.3%（スキル・主力スキルのLvで伸びる。1秒に1回）と3秒間 敵の闇属性被ダメージ＋32%。爪痕は仮に1回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。下書きは爪痕のダメージを入れていなかった"
  },
  "Darkclaw Haunt": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "闇",
     "stk": 3
    }
   ],
   "txt": "主力スキルのダメージから5秒間、敵の闇属性被ダメージ＋（最大3重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Darkclaw Mark": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "主力スキルで敵を倒してから8秒間、味方の攻撃力%。倒す条件があるので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。「味方」はチーム全員として扱った"
  },
  "Darkclaw Etch": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "主力スキルから8秒間、味方の攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。「味方」はチーム全員として扱った。下書きは主力だけにかけていた"
  },
  "Twilight Wish": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all",
     "stk": 5
    }
   ],
   "txt": "通常攻撃から2秒間、味方の攻撃力%（最大5重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。「味方」はチーム全員として扱った。下書きはコゼット本人だけにかけていた"
  },
  "Nightshadow Invasion": {
   "done": true,
   "e": [],
   "txt": "暗影の敵の数だけ防御力＋（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Nightshadow Veil": {
   "done": true,
   "e": [],
   "txt": "通常攻撃5回でシールド（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Starmark Nether": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "lux",
     "stk": 5,
     "stk0": 2
    }
   ],
   "txt": "闇属性の印を発動した巡遊者の攻撃力%（3秒・最大5重。既定は仮に2重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Shadowflash Enigma": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "sup",
     "prob": 0.5
    }
   ],
   "txt": "回避から6秒間、ランダムな支援の巡遊者1人の攻撃力%（2人のどちらかなので、それぞれ50%の期待値。回避の回数は火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きはコゼット本人にかけていた"
  },
  "Shadowflash Companion": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "回避から3秒間、攻撃速度＋。攻撃速度は計算に入れていない（未反映）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Spectral Ignition": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技の中心にいる敵への必殺技ダメージ＋（中心にいる扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Nether Blaze": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "闇"
    }
   ],
   "txt": "必殺技のダメージから10秒間、敵の闇属性被ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Tainted Scar": {
   "done": true,
   "e": [],
   "txt": "必殺技で敵の攻撃力低下（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Abyssal Mark": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "raw": 0.12,
     "to": "enemy",
     "el": "闇"
    }
   ],
   "txt": "爪痕の範囲の敵の闇属性被ダメージ＋12%（範囲にいる扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Eclipse Imprint": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "raw": 0.267,
     "to": "enemy",
     "el": "闇"
    }
   ],
   "txt": "支援スキルが敵を引き寄せる。爪痕の範囲の敵の闇属性被ダメージ＋26.7%（範囲にいる扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Phantom Mark": {
   "done": true,
   "e": [
    {
     "k": "mult",
     "raw": 0.444,
     "tags": [
      "support"
     ]
    },
    {
     "k": "atkPct",
     "raw": 0.046,
     "to": "all",
     "stk": 3
    }
   ],
   "txt": "支援スキルの攻撃回数＋4（9ヒットに4回足すとして支援スキルの倍率 ×13/9）／クロー攻撃4回ごとに5秒間 味方の攻撃力＋4.6%（最大3重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。「味方」はチーム全員として扱った。下書きはコゼット本人だけに攻撃力をかけていた"
  },
  "Phantom Inscription": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "強撃（残影の傷痕）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 48.2,
     "lv": "support"
    },
    {
     "k": "atkPct",
     "raw": 0.038,
     "to": "all",
     "stk": 4
    }
   ],
   "txt": "支援スキルの最終撃のあと強撃 48.2%（スキル・支援スキルのLvで伸びる）／クロー攻撃4回ごとに5秒間 味方の攻撃力＋3.8%（最大4重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。「味方」はチーム全員として扱った"
  },
  "Dark: Mirage": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "印のない敵に初めて暗影を付与してから5秒間、味方の攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。「味方」はチーム全員として扱った。下書きはコゼット本人だけにかけていた"
  },
  "Dark: Demon Mark": {
   "done": true,
   "e": [
    {
     "k": "taken",
     "n": 0,
     "to": "enemy",
     "el": "闇"
    }
   ],
   "txt": "支援スキルのダメージから5秒間、敵の闇属性被ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Dark: Vitality": {
   "done": true,
   "e": [],
   "txt": "クロー攻撃のたび主力の防御力＋（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Dark: Hallucination": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "all"
    }
   ],
   "txt": "支援スキルのダメージのとき30%で3秒スタン。さらに5秒間、味方の攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。「味方」はチーム全員として扱った。下書きはコゼット本人だけにかけていた"
  },
  "Dark: Afterglow": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "暗影を重ねて付与してから5秒間、自分以外の闇属性の巡遊者の攻撃力%（コゼット本人にもかかる計算になっている）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Dark: Form Breaker": {
   "done": true,
   "e": [],
   "txt": "ブレイク値を減らす（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Gift of Darkness": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "闇属性の味方の攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Void Blessing": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "to": "main"
    }
   ],
   "txt": "コゼットがフィールドにいるとき、主力の攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Phantom Shelter": {
   "done": true,
   "e": [],
   "txt": "支援スキルの間、主力の防御力＋（火力には影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Wraith": {
  "Last Gasp of Gale": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "つむじ風（ダストストーム）",
     "t": "basic",
     "c": 8,
     "edit": true,
     "m": 75.3
    }
   ],
   "txt": "主力スキルのあと4秒以内の斬撃でつむじ風。4秒間0.5秒ごとに 75.3%（通常攻撃）。主力スキル1回につき8回で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。日本語Wikiと英語のデータの比がスキルの伸び方と合わないので、日本語Wikiの値のまま固定で計算（スキルLvで伸ばさない）"
  },
  "Twin Shadows": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "つむじ風（ダブルハント）",
     "t": "basic",
     "c": 16,
     "edit": true,
     "m": 75.3
    }
   ],
   "txt": "主力スキルでつむじ風を2つ。4秒間0.5秒ごとに 75.3%（通常攻撃）。2つ×8回で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。日本語Wikiと英語のデータの比がスキルの伸び方と合わないので、日本語Wikiの値のまま固定で計算（スキルLvで伸ばさない）"
  },
  "Storm-Piercing Surge": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "W",
     "raw": 0.2,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "主力スキルの弾がレーザーになり、遠距離の敵への風属性ダメージ＋20%。距離の条件なので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Wind-Splitting Bullet": {
   "done": true,
   "e": [
    {
     "k": "W",
     "raw": 0.3
    }
   ],
   "txt": "射撃の風属性ダメージ＋30%。射撃だけを分けられないので全体にかけた（高めに出る可能性）。長押しで弾が増える分は計算に入れていない",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Zero Hour": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "arr": [
      15,
      23.8,
      32.6,
      41.4,
      50.2,
      59
     ]
    }
   ],
   "txt": "近くの敵への通常攻撃ダメージ＋（近くにいる扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。日本語Wikiは15〜59%、英語のデータは18〜71%。日本語Wikiの値で計算（どちらが正しいかは確認していない）"
  },
  "Blade's Waltz": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "main"
     ]
    },
    {
     "k": "Bb",
     "n": 1
    }
   ],
   "txt": "主力スキルの斬撃のダメージ＋（主力スキル全体にかけた）／通常攻撃ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは斬撃の分を入れていなかった"
  },
  "Rapid Draw": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "主力スキルの斬撃が当たってから5秒間、通常攻撃ダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Tracewind Blink": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "レーザー（ウィンドラッシュ）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "arr": [
      77,
      123.2,
      169.4,
      215.6,
      261.8,
      308
     ]
    }
   ],
   "txt": "主力スキルのあと3秒間（ストックで延長）武器が強化され、射撃でレーザー（スキル・1秒に1回）。主力スキル1回につき3回で計算（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。日本語Wikiの77〜308%を等間隔にした（Lv2〜5は推定。英語のデータは84〜337%）"
  },
  "Overheat Shot": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 3,
     "stk0": 1,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "主力スキルから1秒間、主力スキルの射撃のダメージ＋（最大3重。既定は1重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Scorching Gale": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 8,
     "stk0": 2
    }
   ],
   "txt": "射撃が当たるたび5秒間 スキルダメージ＋（最大8重・1秒に1回・主力スキルでリセット。クールタイム3秒から既定は2重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Dauntless Poise": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "perLux": true
    }
   ],
   "txt": "チームの風属性の巡遊者1人ごとに、レイスの攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは風属性の味方全員に1人分かけていたので、レイス本人に人数分かけるように直した"
  },
  "Unseen Predator": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "回避のあと4秒間、攻撃力%（回避の回数は火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Tempest Stance": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "stk": 3,
     "stk0": 1
    }
   ],
   "txt": "風属性の印を発動してから3秒間、風属性ダメージ＋（最大3重。既定は1重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Daybreaker": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技ダメージ＋（突進速度は火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Raging Battle Will": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "必殺技のあと20秒間、攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Tempest Siphon": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "必殺技ダメージ＋（引き寄せは火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Underbarrel Launcher": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "竜巻（チェイスストーム）",
     "t": "skill",
     "c": 16,
     "edit": true,
     "m": 18.7
    }
   ],
   "txt": "支援スキルの射撃で竜巻。8秒間0.5秒ごとに 18.7%（スキル）。16回で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。英語のデータも18.7%。固定の値として計算"
  },
  "Suppressive Wind-Splitting Round": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "裂け目（ホワールウィンド）",
     "t": "skill",
     "c": 16,
     "edit": true,
     "m": 18.7
    }
   ],
   "txt": "支援スキルの斬撃で裂け目。8秒間0.5秒ごとに 18.7%（スキル）。16回で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。英語のデータも18.7%。固定の値として計算"
  },
  "Rotary Saw": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "なぎ払い（スピンカッター）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 300
    }
   ],
   "txt": "支援スキルの斬撃のあと、なぎ払い 300%（スキル）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。英語のデータも300%。固定の値として計算"
  },
  "Enhanced Rapid-Fire Round": {
   "done": true,
   "na": true,
   "e": [],
   "txt": "支援スキルの射撃でレーザーが2発増える。レーザーの倍率が分からないので未反映",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Ominous Vibe": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "レーザー（危険な気配）",
     "t": "skill",
     "c": 2,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "支援スキルのダメージのたび50%でレーザー（スキル）。支援スキルの4ヒット×50%で2回",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Hunter's Instinct": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 10,
     "stk0": 4
    }
   ],
   "txt": "支援スキルが当たるたび4秒間 攻撃力%（最大10重。支援スキルの4ヒットから既定は4重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Frost-Proof Constitution": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0
    }
   ],
   "txt": "支援スキルから10秒間、スキルダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Warrior's Quality": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 9,
     "stk0": 3,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの斬撃が当たるたび、支援スキルの射撃のダメージ＋（最大9重。既定は仮に3重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Dawn's Embrace": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 1,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの斬撃の風属性ダメージ＋。敵1体だけに当たるときの値（17〜69%）で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは全部の攻撃に低いほうの値をかけていた"
  },
  "Will of Vengeance": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの斬撃と射撃のダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Flame Hunter": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "perLux": true
    }
   ],
   "txt": "チームの風属性の巡遊者1人ごとに、レイスの攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは風属性の味方全員に1人分かけていたので、レイス本人に人数分かけるように直した"
  },
  "Expatriate": {
   "done": true,
   "e": [
    {
     "k": "W",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの、風属性の印の敵への風属性ダメージ＋（付いている扱い）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Avenger": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "つむじ風（復讐者）",
     "t": "skill",
     "c": 16,
     "edit": true,
     "n": 0,
     "prob": 0.5
    }
   ],
   "txt": "ほかの風属性の巡遊者が風属性の印を発動すると50%でつむじ風（8秒間0.5秒ごと・スキル・3秒に1回）。1回の発生（16回）を50%の期待値で計算。風属性の味方がいないときは回数を0に",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 },
 "Laru": {
  "Aerial Suspension": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "雷電エリア（あたしの庭）",
     "t": "skill",
     "c": 20,
     "edit": true,
     "m": 35.9,
     "lv": "main"
    }
   ],
   "txt": "主力スキルのあと雷電エリア。10秒間0.5秒ごとに 35.9%（スキル・主力スキルのLvで伸びる）。20回で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は日本語Wikiの数値をスキルLv10の値とみなし（英語のデータの値との比がスキルの伸び方とほぼ同じ）、スキルLvで伸ばす（推定）。下書きは1回だった"
  },
  "Arc Chain Laser": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "感電の追加（ライトエギング）",
     "t": "skill",
     "c": 10,
     "edit": true,
     "m": 21.6,
     "lv": "main"
    },
    {
     "k": "extra",
     "group": "main",
     "name": "感電の解除（ライトエギング）",
     "t": "skill",
     "c": 0.5,
     "edit": true,
     "m": 244,
     "lv": "main"
    }
   ],
   "txt": "レーザーで感電（10秒）。感電の敵に当てるたび 21.6%、20回で範囲に 244%（スキル・主力スキルのLvで伸びる）。主力スキル1回につき仮に10回・解除0.5回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。回数は推定"
  },
  "Lance Sweep": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "横薙ぎ1（槍刃掃討）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 287,
     "lv": "main"
    },
    {
     "k": "extra",
     "group": "main",
     "name": "横薙ぎ2（槍刃掃討）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 341,
     "lv": "main"
    },
    {
     "k": "extra",
     "group": "main",
     "name": "横薙ぎ3（槍刃掃討）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 442,
     "lv": "main"
    }
   ],
   "txt": "主力スキルの長押しで横薙ぎ3回 287%・341%・442%（スキル・主力スキルのLvで伸びる）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値。自動の下書きは「火力に影響しない」としていた"
  },
  "Lightning Lance Dance": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.2,
     "stk": 3,
     "tags": [
      "main"
     ]
    },
    {
     "k": "extra",
     "group": "main",
     "name": "強化レーザー（電槍チャージ）",
     "t": "skill",
     "c": 12,
     "edit": true,
     "m": 104,
     "lv": "main",
     "cond": "pot:Lance Sweep"
    }
   ],
   "txt": "横薙ぎのたび次のレーザーのダメージ＋20%（最大3重。主力スキルの2つのヒットのどちらが横薙ぎ・レーザーか分からないので、主力スキル全体にかけた）／3回強化で3秒間のレーザー 104%×12（スキル・主力スキルのLvで伸びる。横薙ぎ3回の槍刃掃討を取っているときだけ）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Sky Rend": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "空間の裂け目（サビキ釣り）",
     "t": "skill",
     "c": 10,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "横薙ぎのたび空間を裂き、5秒間0.5秒ごとにスキルダメージ。横薙ぎ1回ぶん（10回）で計算（槍刃掃討では3回ぶん・回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lance's Song": {
   "done": true,
   "e": [
    {
     "k": "Bb",
     "n": 0
    }
   ],
   "txt": "主力スキルから10秒間、通常攻撃ダメージ＋（攻撃速度は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Piercing Sting": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 20,
     "stk0": 5
    }
   ],
   "txt": "スキルダメージを与えてから2秒間、その敵へのスキルダメージ＋（最大20重。既定は仮に5重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Electric Chain": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "ライトニングチェーン（ボルトチェーン）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "主力スキルで光明を発動すると、周りの敵へライトニングチェーン（スキル）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lightbreaker": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 8,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "光明の敵に通常攻撃を当てるたび、次の主力スキルのダメージ＋（最大8重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Cracking Thunderbolt": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 5,
     "stk0": 3,
     "tags": [
      "main"
     ]
    }
   ],
   "txt": "横薙ぎが当たってから15秒間、その敵へのレーザーのダメージ＋（最大5重。既定は仮に3重。主力スキルの2つのヒットのどちらが横薙ぎ・レーザーか分からないので、主力スキル全体にかけた）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Swift Strike": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "extra",
     "group": "main",
     "name": "ボルトフラッシュ",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "2秒以上ダッシュして止まると範囲にスキルダメージ（10秒に1回）。ダッシュの条件なので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Checkmate": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "首領にダメージを与えてから30秒間、攻撃力%（同じ首領に1回だけ）。戦闘の最初の30秒だけなので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Holy Sigil": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0,
     "stk": 50,
     "stk0": 2
    }
   ],
   "txt": "主力スキルで光明を発動してから20秒間、必殺技ダメージ＋（最大50重。既定は仮に2重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lancefall: Light Realm": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "ult",
     "name": "突き刺さった長槍（落槍・光の領域）",
     "t": "ult",
     "c": 20,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "必殺技の長槍が地面に刺さり、10秒間0.5秒ごとに必殺技ダメージ。20回で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは1回だった"
  },
  "Lancefall: Electro Bind": {
   "done": true,
   "e": [
    {
     "k": "Bu",
     "n": 0
    }
   ],
   "txt": "エリート以上に必殺技が当たると、その必殺技のダメージ＋（SPは火力に影響しない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lancefall: Thunder Surge": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0,
     "stk": 5,
     "stk0": 1
    }
   ],
   "txt": "別の敵に必殺技が当たるたび15秒間 攻撃力%（最大5重。敵1体として既定は1重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Radiant Flame: Cycle Restart": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "雷域（光雷・継起）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "m": 44,
     "lv": "support"
    }
   ],
   "txt": "雷域が1秒間続き、0.3秒ごとに 44%（スキル・支援スキルのLvで伸びる）。3回で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Radiant Flame: Flash Point": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.5,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルの間、雷域が2個増え、雷域のダメージ＋50%（増える分は計算に入れていない）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Radiant Flame: Convergence": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "雷域の中心（光雷・集束）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "m": 97,
     "lv": "support"
    },
    {
     "k": "extra",
     "group": "support",
     "name": "雷域の追加（光雷・集束）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "m": 60,
     "lv": "support"
    }
   ],
   "txt": "雷域の中心の敵に 97%、雷域の間0.3秒ごとに 60%（スキル・支援スキルのLvで伸びる）。0.3秒ごとの分は仮に3回（回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。倍率は data/core_lv.js のスキルLv10の値"
  },
  "Radiant Flame: Pursuit": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "raw": 0.5,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "雷域が敵の位置に出て、ダメージ＋50%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Radiant Downpour": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "光雨（光雨の奔流）",
     "t": "skill",
     "c": 20,
     "edit": true,
     "n": 0
    }
   ],
   "txt": "支援スキルのあと6秒間、0.3秒ごとに主力の周りへスキルダメージ。20回で計算",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは1回だった"
  },
  "Light Unleashed": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 6,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "雷域のダメージのたび、その敵への雷域のダメージ＋（最大6重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Radiant Ascent": {
   "done": true,
   "off": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "雷域が敵を打ち上げる。制御不能の敵への雷域のダメージ＋。打ち上げられない敵もいるので既定はオフ",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Skybreak Raid": {
   "done": true,
   "e": [
    {
     "k": "extra",
     "group": "support",
     "name": "奇襲（空裂く奇襲）",
     "t": "skill",
     "c": 1,
     "edit": true,
     "n": 0
    },
    {
     "k": "extra",
     "group": "support",
     "name": "光エネルギーの注入（空裂く奇襲）",
     "t": "skill",
     "c": 3,
     "edit": true,
     "n": 1
    }
   ],
   "txt": "支援スキルで範囲に追加ダメージ／光エネルギーの注入中に続けてダメージ（回数が分からないので仮に3回・回数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。下書きは注入中の分を1回だけ入れていた"
  },
  "Light Tempest": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 5,
     "stk0": 1,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "主力が主力スキルを使うたび、次の支援スキルのダメージ＋（最大5重。既定は仮に1重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Dawn Break": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 6,
     "stk0": 1,
     "tags": [
      "support"
     ]
    }
   ],
   "txt": "支援スキルが別の敵に当たるたび、その支援スキルのダメージ＋（最大6重。敵1体として既定は1重）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）。自動の下書きは計算に入れていなかった"
  },
  "Holy Prayer": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "to": "lux"
    }
   ],
   "txt": "光属性の味方のスキルダメージ＋",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Divine Baptism": {
   "done": true,
   "e": [
    {
     "k": "Bs",
     "n": 0,
     "stk": 12,
     "stk0": 3
    }
   ],
   "txt": "支援スキルで光明を発動してから12秒間、スキルダメージ＋（最大12重。既定は仮に3重・重ね数は入力）",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  },
  "Lance Judgement": {
   "done": true,
   "e": [
    {
     "k": "atkPct",
     "n": 0
    }
   ],
   "txt": "攻撃力%",
   "note": "2026-12-25 素質の見直しで作成（日本語Wikiの説明文から）"
  }
 }
};
