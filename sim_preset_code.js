// 自動生成（stellasora-shared/tools/sync.mjs）。元は stellasora-shared/src/preset-code.js。ここは直さない（window.PRESET_CODE に載せる）
(function () {
// ステラソラ 素質プリセットコードの読み書き（素質ノートのブラウザ・Pages Functions と、計算ノートで使う）
//
// 仕様（https://qiita.com/nabemax/items/3c71a53d43628f48e8d0）:
//   Base64 → 27 バイト (216 bit)、ビッグエンディアン
//   bit   0- 95 : 主力・支援1・支援2 の巡遊者ID（各 32bit）
//   bit  96-215 : 巡遊者ごとに 40bit = メイン素質 1bit×4 + サブ素質 3bit×12（Lv 0〜6）
// サブ素質のビット位置はゲーム内の表示順と一致しない（巡遊者ごとの対応表は未解明）。
//
// 2026-12-22 の更新から、ロスレコを入れたプリセットはうしろに 26 バイト足される（全部で 53 バイト）。
// 先頭 27 バイトは前と同じ（ロスレコを入れる前と後のコードで確認）。足された部分（stellasora-calc/docs/preset-code-migration/FORMAT.md）:
//   1 バイト（意味は不明。どのサンプルも 0xb7） + ロスレコのゲーム内ID 32bit×6（メイン1〜3・サブ1〜3） + 1 バイト（意味は不明。どのサンプルも 0x00）
//   並びはゲームの画面のメイン1〜3・サブ1〜3 の順、空の枠は 0（実機のコードで確認済み）。ロスレコの突破段階は入っていないと見ている。
// 記録コード（2026-12-22 から「記録詳細」でコピーできる）は、さらに音符が付く: 53 バイト目が 0 でない音符の数で、そのあとに 5 バイト（音符のID 32bit＋数 1 バイト）がその数だけ続く。
//   長さ 53 + 5×その数 を受け、音符は extra（{ id, value }）に返す（2つの記録コードで確認。stellasora-calc/docs/preset-code-migration/FORMAT.md）。

const CODE_BYTES = 27;
const CODE_BYTES_WITH_RECORDS = 53;
const RECORD_SLOTS = 6;
const EXTRA_BYTES = 5; // 53 バイト目のあとに続く組 1 つの長さ
const HEART_BYTES = 6; // 音符のあとに付くことがある「ハートの印」の長さ（素質にハートを付けたときだけ付く）
const CORE_COUNT = 4;
const SUB_COUNT = 12;
const MAX_SUB_LEVEL = 6;
const MAX_CORE_PER_MEMBER = 2; // コア素質は4つのうち2つまで（ゲーム内で確認済み）

class PresetCodeError extends Error {}

function normalizeCode(input) {
  return String(input ?? '').replace(/\s+/g, '');
}

function base64ToBytes(code) {
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(code)) throw new PresetCodeError('invalid_chars');
  let bin;
  try {
    bin = atob(code);
  } catch {
    throw new PresetCodeError('invalid_base64');
  }
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

function bytesToBase64(bytes) {
  return btoa(String.fromCharCode(...bytes));
}

class BitReader {
  constructor(bytes) {
    this.bytes = bytes;
    this.pos = 0;
  }
  read(n) {
    let v = 0;
    for (let i = 0; i < n; i++, this.pos++) {
      const bit = (this.bytes[this.pos >> 3] >> (7 - (this.pos & 7))) & 1;
      v = v * 2 + bit;
    }
    return v;
  }
}

class BitWriter {
  constructor(size) {
    this.bytes = new Uint8Array(size);
    this.pos = 0;
  }
  write(n, value) {
    for (let i = n - 1; i >= 0; i--, this.pos++) {
      if (Math.floor(value / 2 ** i) % 2) this.bytes[this.pos >> 3] |= 1 << (7 - (this.pos & 7));
    }
  }
}

/**
 * @returns {{ code: string, base: string, records: null | { main: number[], sub: number[], head: number, tail: number, extra: { id: number, value: number }[] },
 *             members: { id: number, core: number[], sub: number[] }[], totalLevel: number, coreCount: number }}
 */
function decodePreset(input) {
  const code = normalizeCode(input);
  if (!code) throw new PresetCodeError('empty');
  const bytes = base64ToBytes(code);
  const noteEnd = bytes.length >= CODE_BYTES_WITH_RECORDS ? CODE_BYTES_WITH_RECORDS + EXTRA_BYTES * bytes[CODE_BYTES_WITH_RECORDS - 1] : 0;
  const okLength = bytes.length === CODE_BYTES ||
    (bytes.length >= CODE_BYTES_WITH_RECORDS && (bytes.length === noteEnd || bytes.length === noteEnd + HEART_BYTES));
  if (!okLength) throw new PresetCodeError('invalid_length');

  const r = new BitReader(bytes);
  const ids = [r.read(32), r.read(32), r.read(32)];
  const members = ids.map((id) => {
    const core = Array.from({ length: CORE_COUNT }, () => r.read(1));
    const sub = Array.from({ length: SUB_COUNT }, () => r.read(3));
    return { id, core, sub };
  });

  for (const m of members) {
    if (m.id <= 0) throw new PresetCodeError('invalid_trekker');
    if (m.sub.some((lv) => lv > MAX_SUB_LEVEL)) throw new PresetCodeError('invalid_level');
    // ゲームはコアが3つ以上のコードを読み込まない（「このプリセットコードは使用できません」）
    if (m.core.reduce((a, b) => a + b, 0) > MAX_CORE_PER_MEMBER) throw new PresetCodeError('too_many_cores');
  }
  if (new Set(ids).size !== ids.length) throw new PresetCodeError('duplicate_trekker');

  // ロスレコ（53 バイト以上のとき）。前の 1 バイトは意味が分からないので、そのまま返す。tail は続く組の数（83 バイトのコードで 6）
  let records = null;
  if (bytes.length >= CODE_BYTES_WITH_RECORDS) {
    const rr = new BitReader(bytes.subarray(CODE_BYTES));
    const head = rr.read(8);
    const lr = Array.from({ length: RECORD_SLOTS }, () => rr.read(32));
    const tail = rr.read(8);
    const extra = Array.from({ length: tail }, () => ({ id: rr.read(32), value: rr.read(8) }));
    records = { main: lr.slice(0, 3), sub: lr.slice(3), head, tail, extra };
  }
  // ハートの印（2026-12-23 に確認）。素質にハートを付けると音符のあとに 6 バイト付く（付けなければ無い）。
  // 1 バイト目は目印（どのコードも 0xc5）、2 バイト目の左から 1 ビットずつが 1人目のサブ素質 0,1,2,… のハート（サブの並びはコードの並びと同じ）。
  // 2 人目以降の位置・コアのハートは未確認なので、中身は読まずそのまま返す
  const hearts = records && bytes.length === noteEnd + HEART_BYTES ? Array.from(bytes.subarray(noteEnd)) : null;

  return {
    code,
    base: bytes.length === CODE_BYTES ? code : bytesToBase64(bytes.subarray(0, CODE_BYTES)), // ロスレコを除いた 27 バイトのコード
    records,
    hearts,
    members,
    totalLevel: members.reduce((a, m) => a + m.sub.reduce((x, y) => x + y, 0), 0),
    coreCount: members.reduce((a, m) => a + m.core.reduce((x, y) => x + y, 0), 0),
  };
}

// ゲーム側の決まり（ユーザー確認済み）
//   ・コア素質は4つのうち2つまで。育成を最後まで終えると全員ちょうど2つ（3人で計6個）になる
//   ・サブ素質の Lv は 0〜6
//   ・同じ巡遊者は2枠に入らない

/**
 * プリセット作成画面で作ったメンバー3人を検証して、ゲームで読み込めるコードにする。
 * コアは1人ちょうど2つを求める（星ノ塔を途中でやめた場合の「2つ未満」は作成機能では扱わない）
 * @param {{ id: number, core: number[], sub: number[] }[]} members
 * @returns {string} コード
 */
function createPresetCode(members) {
  if (!Array.isArray(members) || members.length !== 3) throw new PresetCodeError('invalid_members');
  const ids = members.map((m) => m?.id);
  if (ids.some((id) => !Number.isInteger(id) || id <= 0 || id > 0xffffffff)) throw new PresetCodeError('invalid_trekker');
  if (new Set(ids).size !== 3) throw new PresetCodeError('duplicate_trekker');
  for (const m of members) {
    if (!Array.isArray(m.core) || m.core.length !== CORE_COUNT || m.core.some((b) => b !== 0 && b !== 1)) throw new PresetCodeError('invalid_core');
    if (m.core.reduce((a, b) => a + b, 0) !== MAX_CORE_PER_MEMBER) throw new PresetCodeError('core_count');
    if (!Array.isArray(m.sub) || m.sub.length !== SUB_COUNT || m.sub.some((lv) => !Number.isInteger(lv) || lv < 0 || lv > MAX_SUB_LEVEL)) {
      throw new PresetCodeError('invalid_level');
    }
  }
  const code = encodePreset(members);
  // 念のため読み戻して、選んだ内容と同じになることを確かめる
  const back = decodePreset(code);
  members.forEach((m, i) => {
    const b = back.members[i];
    if (b.id !== m.id || b.core.join() !== m.core.join() || b.sub.join() !== m.sub.join()) throw new PresetCodeError('roundtrip');
  });
  return code;
}

/** テスト・プレビュー用のエンコーダ（decodePreset の逆変換。検証はしない） */
function encodePreset(members) {
  const w = new BitWriter(CODE_BYTES);
  for (const m of members) w.write(32, m.id);
  for (const m of members) {
    m.core.forEach((b) => w.write(1, b));
    m.sub.forEach((lv) => w.write(3, lv));
  }
  return bytesToBase64(w.bytes);
}

// ロスレコの部分の前後の 1 バイト。意味は分からないが、ゲームが作ったコードはどれもこの値だった（FORMAT.md）
const RECORD_HEAD = 0xb7;
const RECORD_TAIL = 0x00;

/**
 * ハートの印（decodePreset の hearts）を、巡遊者ごと・サブ素質ごとの真偽にする。hearts が無ければ null。
 * 並び（2026-12-23、実機のコード7種で確認。ハートの付いた素質は全部 Lv6 に当たった）:
 *   1 バイト目は目印（ハートではない）。その後ろに 1人目・2人目・3人目の順で、サブ素質 12 個ずつ（コードのサブの並びと同じ）。コア素質にはハートは付かない
 * @param {number[]|null} hearts
 * @returns {boolean[][]|null} [3][12]
 */
function heartFlags(hearts) {
  if (!Array.isArray(hearts) || hearts.length !== HEART_BYTES) return null;
  const bit = (n) => (hearts[n >> 3] >> (7 - (n & 7))) & 1;
  return [0, 1, 2].map((m) => Array.from({ length: SUB_COUNT }, (_, j) => bit(8 + m * SUB_COUNT + j) === 1));
}

// ハートの印の 1 バイト目（目印）。ゲームが出したコードはどれもこの値だった
const HEART_MARK = 0xc5;

/**
 * heartFlags の逆。巡遊者ごと・サブ素質ごとの真偽 [3][12] を、ハートの印の 6 バイトにする。1つも付いていなければ null（ゲームのコードもハートが無ければ付かない）。
 * 目印 1 バイトのあとに 36 ビット（1人目のサブ 0〜11・2人目・3人目）、残りの 4 ビットは 0
 * @param {boolean[][]} flags
 * @returns {number[]|null}
 */
function heartBytes(flags) {
  if (!Array.isArray(flags) || !flags.some((m) => Array.isArray(m) && m.some(Boolean))) return null;
  const out = [HEART_MARK, 0, 0, 0, 0, 0];
  [0, 1, 2].forEach((m) => {
    for (let j = 0; j < SUB_COUNT; j++) {
      if (!flags[m]?.[j]) continue;
      const n = 8 + m * SUB_COUNT + j;
      out[n >> 3] |= 1 << (7 - (n & 7));
    }
  });
  return out;
}

/**
 * ロスレコを除いたコード（27 バイト）に、ロスレコのゲーム内ID 6つ（メイン1〜3・サブ1〜3、空きは 0）を足して 53 バイトのコードにする。
 * 6つとも 0 なら、27 バイトのまま返す。前後の 1 バイトはゲームが作ったコードと同じ値にする。
 * @param {string} code 27・53・83 バイトのどれでもよい（ロスレコと、そのあとの組は捨てて入れ替える）
 * @param {number[]} ids 6 つ
 */
function withRecords(code, ids, opts = {}) {
  const base = decodePreset(code).base;
  if (!Array.isArray(ids) || ids.length !== RECORD_SLOTS || ids.some((x) => !Number.isInteger(x) || x < 0 || x > 0xffffffff)) {
    throw new PresetCodeError('invalid_records');
  }
  // 記録コード（記録詳細のコピー）の形にするときの足し分。notes は { id, value } の並び（0 の音符は入れない）、hearts はハートの印の 6 バイト
  const notes = (opts.notes ?? []).filter((n) => n && Number.isInteger(n.id) && n.id >= 0 && n.id <= 0xffffffff && Number.isInteger(n.value) && n.value > 0)
    .map((n) => ({ id: n.id, value: Math.min(255, n.value) })).sort((a, b) => a.id - b.id);
  const hearts = Array.isArray(opts.hearts) && opts.hearts.length === HEART_BYTES && opts.hearts.every((x) => Number.isInteger(x) && x >= 0 && x <= 255) ? opts.hearts : null;
  if (notes.length > 255) throw new PresetCodeError('invalid_records');
  if (ids.every((x) => x === 0) && !notes.length && !hearts) return base;
  const size = CODE_BYTES_WITH_RECORDS + EXTRA_BYTES * notes.length + (hearts ? HEART_BYTES : 0);
  const w = new BitWriter(size);
  w.bytes.set(base64ToBytes(base));
  w.pos = CODE_BYTES * 8;
  w.write(8, RECORD_HEAD);
  ids.forEach((x) => w.write(32, x));
  w.write(8, notes.length); // 53 バイト目は 0 でない音符の数（ロスレコだけのコードでは 0 = RECORD_TAIL）
  notes.forEach((n) => { w.write(32, n.id); w.write(8, n.value); });
  if (hearts) hearts.forEach((b) => w.write(8, b));
  return bytesToBase64(w.bytes);
}
window.PRESET_CODE = { CODE_BYTES, CODE_BYTES_WITH_RECORDS, RECORD_SLOTS, EXTRA_BYTES, HEART_BYTES, CORE_COUNT, SUB_COUNT, MAX_SUB_LEVEL, MAX_CORE_PER_MEMBER, PresetCodeError, normalizeCode, decodePreset, createPresetCode, encodePreset, RECORD_HEAD, RECORD_TAIL, heartFlags, HEART_MARK, heartBytes, withRecords };
})();
