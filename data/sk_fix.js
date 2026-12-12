// 自動生成（tools/make_sk_fix.js）。スキルの確定値（data/sk_check.js の fix から）。
// data/trekkers.js・data/trekkers_new.js のすぐあとに読む。Lv1〜10 は skills[].nums を上書き、Lv11〜13 は skills[].hi に入れる
window.SK_FIX = {};
(function apply() {
  const F = window.SK_FIX || {}, T = window.TREKKERS || [], I = { basic: 0, main: 1, support: 2, ult: 3 }, miss = [];
  let done = 0;
  Object.keys(F).forEach(en => {
    const t = T.find(x => x.en === en);
    if (!t) { miss.push(en); return; }
    Object.keys(F[en]).forEach(k => {
      const s = (t.skills || [])[I[k]];
      if (!s || !s.nums) { miss.push(en + ":" + k); return; }
      Object.keys(F[en][k]).forEach(j => Object.keys(F[en][k][j]).forEach(lv => {
        const v = F[en][k][j][lv], L = +lv;
        if (L <= s.nums.length) {
          const row = s.nums[L - 1];
          if (row && row[j]) { row[j][0] = v; done++; } else miss.push(en + ":" + k + ":" + j + ":" + lv);
        } else { ((s.hi = s.hi || {})[j] = s.hi[j] || {})[L] = v; done++; }
      }));
    });
  });
  window.SK_FIX_APPLIED = { done, miss };
})();
