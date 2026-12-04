/* ============================================================
   VIẾT TỪ VỰNG (v281): luyện viết lại các từ đã học để nhớ lâu
   - v282: dùng chung lịch ôn với "Thẻ đến hạn": từ cần viết = thẻ từ vựng đang đến hạn ôn (cùng danh sách bên Thẻ đến hạn).
     Kết quả lần viết đầu của mỗi từ được chấm vào chính thẻ đó, nên viết xong thì thẻ đó cũng xong hôm nay và hẹn ngày ôn tiếp theo.
   - Mỗi từ có 4 bậc, khó dần: ① gợi ý vài chữ cái → ② chỉ nhìn nghĩa → ③ nghe rồi viết → ④ điền vào câu.
     Viết đúng ngay lần đầu: lên bậc. Viết sai: xem chỗ sai, chép lại đúng một lần, rồi cuối lượt viết lại từ trí nhớ; từ đó xuống bậc.
   Dữ liệu riêng: hoc-tieng-anh-vwrite (từng từ), hoc-tieng-anh-vwrite-log (theo ngày), hoc-tieng-anh-vwrite-n (số từ mỗi lượt).
============================================================ */
(() => {
  const root = document.getElementById('vw-root');
  if (!root) return;
  const E = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const KEY = 'hoc-tieng-anh-vwrite', LOGK = 'hoc-tieng-anh-vwrite-log', NK = 'hoc-tieng-anh-vwrite-n';
  const LADDER = [
    { icon: '🔡', t: 'Gợi ý chữ cái', d: 'Nhìn nghĩa, có sẵn vài chữ cái' },
    { icon: '🧠', t: 'Nhớ từ nghĩa', d: 'Chỉ nhìn nghĩa tiếng Việt' },
    { icon: '👂', t: 'Nghe rồi viết', d: 'Chỉ nghe, không thấy chữ' },
    { icon: '🧩', t: 'Điền vào câu', d: 'Viết đúng từ trong câu ví dụ' }
  ];
  let mem = {}, log = {}, size = 10;
  try { mem = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  try { log = JSON.parse(localStorage.getItem(LOGK) || '{}') || {}; } catch (e) {}
  try { const n = +localStorage.getItem(NK); if ([5, 10, 20].includes(n)) size = n; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(mem)); localStorage.setItem(LOGK, JSON.stringify(log)); } catch (e) {} };
  const today = () => vrToday();
  const K = it => vcK(it);
  const okWord = it => it && it.w && it.w.length <= 30 && !/[?]|\.\.\./.test(it.w);
  const pool = () => (typeof VC_ALL !== 'undefined' ? VC_ALL : []).filter(it => okWord(it) && srs[K(it)]);
  const isDue = it => vrDue(it);   // đúng danh sách thẻ từ vựng đến hạn ở "Thẻ đến hạn"
  const plain = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '');
  const same = (a, b) => { const x = plain(wrNorm(a)), y = plain(wrNorm(b)); if (x === y) return true; try { return !x.includes(' ') && !y.includes(' ') && lsSame(x, y); } catch (e) { return false; } };

  function streak() {
    const d = today(); let k = log[d] ? d : d - 1, n = 0;
    while (log[k]) { n++; k--; }
    return n;
  }
  // chọn từ cho một lượt: các thẻ từ vựng đến hạn (từ hay quên trước). Hết thẻ đến hạn thì mới lấy từ hay viết sai / từ sắp đến hạn.
  const dueList = () => pool().filter(isDue).sort((a, b) => vrWeakScore(b) - vrWeakScore(a));
  function pick(n, onlyWeak) {
    const P = pool();
    if (onlyWeak) return lsShuffle(P.filter(it => mem[K(it)] && mem[K(it)].w > 0).sort((a, b) => (mem[K(b)].w - mem[K(b)].n * 0.3) - (mem[K(a)].w - mem[K(a)].n * 0.3)).slice(0, n));
    const due = dueList();
    if (due.length) return lsShuffle(due.slice(0, n));
    return lsShuffle(P.filter(it => !isDue(it)).sort((a, b) => vrLeft(a) - vrLeft(b)).slice(0, n));
  }
  // câu ví dụ có đánh dấu từ cần điền (vcExMain tô đậm đúng dạng xuất hiện trong câu)
  function cloze(it) {
    if (!it.ex) return null;
    const html = vcExMain(it), m = html.match(/<b>(.*?)<\/b>/);
    if (!m) return null;
    return { html: html.replace(/<b>.*?<\/b>/, '<span class="wr-gap">_____</span>'), ans: m[1].replace(/&amp;/g, '&').replace(/&lt;/g, '<') };
  }
  // v282: nhãn loại từ rõ ràng (danh từ / động từ / tính từ…) kèm viết tắt trong từ điển
  const POS_AB = { n: 'n', v: 'v', adj: 'adj', adv: 'adv', phr: 'phr', prep: 'prep', conj: 'conj', pron: 'pron', det: 'det', num: 'num', interj: 'interj' };
  function posTag(it) {
    const vi = VC_POS[it.pos];
    if (!vi) return null;
    const t = E('span', 'vw-pos vw-pos-' + (['n', 'v', 'adj', 'adv'].includes(it.pos) ? it.pos : 'x'));
    t.appendChild(E('b', null, vi.charAt(0).toUpperCase() + vi.slice(1)));
    t.appendChild(E('small', null, ' (' + POS_AB[it.pos] + '.)'));
    return t;
  }
  const lvOf = it => { const r = mem[K(it)]; let lv = r ? r.lv : 0; if (lv === 3 && !cloze(it)) lv = 2; return lv; };

  const st = { view: 'home', S: null };

  /* ---------- trang đầu ---------- */
  function home() {
    root.innerHTML = '';
    if (typeof VC_ALL === 'undefined' || !VC_ALL.length) {
      root.appendChild(E('p', 'lazy-wait', 'Đang tải danh sách từ vựng…'));
      if (window.appVocab) window.appVocab();
      window.addEventListener('hta-vocab-ready', () => { if (st.view === 'home') home(); }, { once: true });
      return;
    }
    const P = pool(), due = dueList().length, fresh = P.filter(it => !mem[K(it)]).length;
    const solid = P.filter(it => { const r = mem[K(it)]; return r && r.lv >= 3 && r.st >= 2; }).length;
    const stats = E('div', 'ls-stats vw-stats');
    [['ok', due, 'thẻ từ vựng đến hạn'], ['hint', P.length, 'từ đã học'], ['ok', solid, 'viết thuộc'], ['hint', streak(), 'ngày liên tiếp']].forEach(([c, n, l]) => {
      const s = E('div', 'ls-stat ' + c); s.appendChild(E('span', 'n', String(n))); s.appendChild(E('span', 'l', l)); stats.appendChild(s);
    });
    root.appendChild(stats);

    if (P.length < 3) {
      const box = E('div', 'tense-card vw-empty');
      box.appendChild(E('div', 'vc-done-big', '📒'));
      box.appendChild(E('div', 'ls-verdict', 'Bạn chưa có đủ từ đã học để luyện viết.'));
      box.appendChild(E('div', 'vc-done-sub', 'Hãy học vài bài ở Học → Từ vựng (xem thẻ, làm kiểm tra). Từ đã học sẽ tự xuất hiện ở đây để luyện viết.'));
      const go = E('button', 'btn-primary', 'Sang Từ vựng →'); go.addEventListener('click', () => window.secOpen && window.secOpen('learn', 'vocab'));
      box.appendChild(go);
      root.appendChild(box);
      return;
    }

    // 4 bậc và số từ đang ở mỗi bậc
    const lad = E('div', 'tense-card vw-ladder');
    lad.appendChild(E('div', 'vc-q-label', '4 bậc viết · mỗi lần viết đúng ngay, từ lên một bậc khó hơn'));
    const row = E('div', 'vw-steps');
    LADDER.forEach((L, i) => {
      const n = P.filter(it => mem[K(it)] && mem[K(it)].lv === i).length + (i === 0 ? fresh : 0);
      const c = E('div', 'vw-step');
      c.appendChild(E('span', 'vw-step-i', L.icon));
      c.appendChild(E('b', null, (i + 1) + '. ' + L.t));
      c.appendChild(E('small', null, L.d));
      c.appendChild(E('span', 'vw-step-n', n + ' từ'));
      row.appendChild(c);
    });
    lad.appendChild(row);
    root.appendChild(lad);

    const go = E('div', 'tense-card vw-go');
    go.appendChild(E('div', 'vc-q-label', 'Số từ mỗi lượt'));
    const chips = E('div', 'colloc-chips');
    [5, 10, 20].forEach(n => {
      const c = E('button', 'colloc-chip' + (size === n ? ' active' : ''), n + ' từ');
      c.addEventListener('click', () => { size = n; try { localStorage.setItem(NK, String(n)); } catch (e) {} home(); });
      chips.appendChild(c);
    });
    go.appendChild(chips);
    const b = E('button', 'btn-primary vw-start', due ? `✍️ Viết ${Math.min(size, due)} từ đến hạn ôn` : `✍️ Viết trước ${Math.min(size, P.length)} từ sắp đến hạn`);
    b.addEventListener('click', () => start(pick(size)));
    go.appendChild(b);
    const weak = P.filter(it => mem[K(it)] && mem[K(it)].w > 0);
    if (weak.length) {
      const w = E('button', 'btn-ghost vw-start', `🔁 Luyện ${Math.min(size, weak.length)} từ hay viết sai`);
      w.addEventListener('click', () => start(pick(size, true)));
      go.appendChild(w);
    }
    go.appendChild(E('div', 'vc-done-sub', due ? `Đây là các thẻ từ vựng đang chờ ở “Thẻ đến hạn”. Viết xong, thẻ được tính là đã ôn hôm nay.` + (due > size ? ` Còn ${due - size} thẻ cho lượt sau.` : '') : '🎉 Hôm nay không còn thẻ từ vựng nào đến hạn. Bạn có thể viết trước các từ sắp đến hạn.'));
    const rv = E('button', 'btn-ghost vw-start', '🔁 Xem tất cả thẻ đến hạn'); rv.addEventListener('click', () => window.secOpen && window.secOpen('review', 'cards'));
    go.appendChild(rv);
    root.appendChild(go);

    const why = E('details', 'tense-card vw-why');
    why.appendChild(E('summary', null, '💡 Vì sao cách này giúp nhớ lâu?'));
    const ul = E('ul');
    ['Tự nhớ ra rồi viết (không nhìn) giúp nhớ chắc hơn đọc đi đọc lại nhiều lần.',
     'Viết theo nhiều kiểu (nhìn nghĩa, nghe, điền câu) để nhớ cả chính tả, cách đọc và cách dùng.',
     'Viết sai thì thấy ngay chữ sai, chép lại một lần và viết lại ở cuối lượt.',
     'Từ cần viết lấy từ lịch ôn chung: đúng lúc bạn sắp quên. Viết đúng thì hẹn ôn thưa dần, viết sai thì gặp lại sớm.'].forEach(t => ul.appendChild(E('li', null, t)));
    why.appendChild(ul);
    root.appendChild(why);
  }

  /* ---------- một lượt viết ---------- */
  function start(items) {
    if (!items.length) return home();
    st.view = 'run';
    st.S = { qs: items.map(it => ({ it, lv: lvOf(it), first: null, tries: 0, last: '', diff: null, retype: false, done: false, again: false, peek: false })), idx: 0, extra: 0, ups: 0 };
    render();
  }
  function answerOf(q) {
    if (q.lv === 3 && !q.again) { const c = cloze(q.it); if (c) return c.ans; }
    return q.it.w;
  }
  function maskHtml(w) {
    const box = E('div', 'wr-mask');
    w.split(' ').forEach(word => {
      const wd = E('span', 'wr-wd');
      [...word].forEach((ch, i) => {
        const letter = /[a-z0-9]/i.test(plain(ch));
        const show = !letter || i === 0 || (word.length > 4 && i % 3 === 2);
        wd.appendChild(E('span', 'wr-ch' + (letter ? '' : ' punct') + (show && letter ? ' rev' : ''), show ? ch : ''));
      });
      box.appendChild(wd);
    });
    return box;
  }
  function render() {
    const S = st.S;
    root.innerHTML = '';
    if (S.idx >= S.qs.length) return summary();
    const q = S.qs[S.idx], it = q.it, ans = answerOf(q), lv = q.again ? 1 : q.lv;
    const bar = E('div', 'vc-card-top');
    const back = E('button', 'gr-back', '← Thoát'); back.addEventListener('click', () => { st.view = 'home'; home(); });
    bar.appendChild(back);
    bar.appendChild(E('span', 'ls-count', `Từ ${Math.min(S.idx + 1, S.qs.length)} / ${S.qs.length}`));
    const dots = E('div', 'ls-dots');
    S.qs.forEach((x, i) => dots.appendChild(E('span', 'ls-dot' + (x.done ? (x.first ? ' ok' : ' skip') : '') + (i === S.idx ? ' now' : ''))));
    bar.appendChild(dots);
    root.appendChild(bar);

    const card = E('div', 'tense-card wr-card vw-card');
    const L = LADDER[lv];
    card.appendChild(E('div', 'vw-lv', q.retype ? '✍️ Chép lại đúng một lần' : q.again ? '🔁 Viết lại từ trí nhớ' : `${L.icon} Bậc ${lv + 1} · ${L.t}`));
    const pt = () => { const p = posTag(it); if (p) { const w = E('div', 'vw-pos-row'); w.appendChild(E('span', 'vw-pos-l', 'Loại từ:')); w.appendChild(p); card.appendChild(w); } };
    if (lv === 2 && !q.done && !q.retype) {
      card.appendChild(E('div', 'vc-q-label', 'Nghe rồi viết từ bạn nghe được'));
      const big = E('button', 'vw-play', '🔊'); big.setAttribute('aria-label', 'Nghe lại'); big.addEventListener('click', () => speak(it.w, 0.8));
      card.appendChild(big);
      pt();
      if (q.peek) card.appendChild(E('div', 'vc-f-big vc-f-vi wr-mean', it.vi));
      else { const pk = E('button', 'ls-slow', '💡 Xem nghĩa'); pk.addEventListener('click', () => { q.peek = true; render(); }); card.appendChild(pk); }
    } else if (lv === 3 && !q.again) {
      card.appendChild(E('div', 'vc-q-label', 'Điền từ còn thiếu vào câu (viết đúng dạng trong câu)'));
      const c = cloze(it), ex = E('div', 'vw-cloze');
      ex.innerHTML = q.done ? vcExMain(it) : c.html;
      card.appendChild(ex);
      card.appendChild(E('div', 'vw-hintvi', 'Nghĩa của từ: ' + it.vi));
      pt();
    } else {
      card.appendChild(E('div', 'vc-q-label', 'Viết bằng tiếng Anh'));
      card.appendChild(E('div', 'vc-f-big vc-f-vi wr-mean', it.vi));
      pt();
      if (lv === 0 || q.retype) card.appendChild(q.retype || q.done ? (() => { const d = E('div', 'wr-mask'); d.appendChild(E('span', 'vw-ans', ans)); return d; })() : maskHtml(ans));
      else card.appendChild(E('div', 'wr-count', `${[...ans].filter(ch => /[a-z0-9]/i.test(plain(ch))).length} chữ cái` + (ans.includes(' ') ? ` · ${ans.split(' ').length} từ` : '')));
    }
    if (lv !== 2 || q.done || q.retype) {
      const au = E('div', 'wr-audio');
      const a1 = E('button', 'ls-slow', '🔊 Nghe'); a1.addEventListener('click', () => speak(it.w, 0.8));
      au.appendChild(a1);
      if (q.done || q.retype || lv === 0) card.appendChild(au);
    }
    root.appendChild(card);

    if (!q.done) {
      const inp = E('input', 'wr-input');
      inp.type = 'text'; inp.value = q.last || '';
      inp.placeholder = q.retype ? 'Gõ lại: ' + ans : 'Gõ từ tiếng Anh…';
      ['autocomplete', 'autocorrect', 'autocapitalize'].forEach(a => inp.setAttribute(a, 'off'));
      inp.setAttribute('spellcheck', 'false');
      inp.addEventListener('input', () => { q.last = inp.value; });
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
      root.appendChild(inp);
      const btns = E('div', 'ls-btns');
      const ck = E('button', 'btn-primary', 'Kiểm tra'); ck.addEventListener('click', check);
      btns.appendChild(ck);
      if (!q.retype) { const no = E('button', 'btn-ghost', 'Không nhớ'); no.addEventListener('click', reveal); btns.appendChild(no); }
      root.appendChild(btns);
      if (q.diff) {
        const fb = E('div', 'ls-feedback');
        fb.appendChild(E('div', 'ls-msg', q.retype ? `Đáp án là “${ans}”. Gõ lại đúng một lần để tay và mắt cùng nhớ.` : `Chưa đúng. Chữ đỏ là chữ sai hoặc thừa${q.diff.missing ? `, còn thiếu ${q.diff.missing} chữ` : ''}. Thử thêm một lần nữa.`));
        if (q.diff.typed) {
          const t = E('div', 'wr-diff');
          t.appendChild(E('span', 'ls-typed-label', 'Bạn viết: '));
          [...q.diff.typed].forEach((ch, i) => t.appendChild(E('span', ch === ' ' ? 'sp' : q.diff.okA.has(i) ? 'ok' : 'bad', ch)));
          fb.appendChild(t);
        }
        root.appendChild(fb);
      }
      setTimeout(() => { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 30);
      if (lv === 2 && !q.retype && !q.tries && !q.last) setTimeout(() => speak(it.w, 0.8), 250);
    } else {
      const ok = q.first;
      const box = E('div', 'ls-answer ' + (q.again ? 'hint' : ok ? 'ok' : 'skip'));
      box.appendChild(E('div', 'ls-verdict', q.again ? 'Đã viết lại được từ trí nhớ 👍' : ok ? (q.up ? `Chính xác! Lên bậc ${Math.min(q.lv + 2, 4)} 🎉` : 'Chính xác! 🎉') : 'Đã chép lại. Cuối lượt viết lại từ này một lần nữa.'));
      const line = E('div', 'ls-sentence');
      line.appendChild(E('span', 'wr-ans', it.w));
      { const p = posTag(it); if (p) line.appendChild(p); }
      if (it.ipa) line.appendChild(E('span', 'vc-ipa wr-ipa', it.ipa));
      const pl = E('span', 'play-mini', '▶'); pl.setAttribute('role', 'button'); pl.addEventListener('click', () => speak(it.w, 0.8));
      line.appendChild(pl);
      box.appendChild(line);
      if (!q.again) { const r = srs[K(it)]; if (r) { const n = r.due - today(); box.appendChild(E('div', 'vc-done-sub', n > 0 ? `Thẻ từ này hẹn ôn lại sau ${n} ngày` : 'Thẻ từ này sẽ quay lại sớm để ôn tiếp')); } }
      const nx = E('button', 'btn-primary ls-next', S.idx + 1 < S.qs.length ? 'Từ tiếp →' : 'Xem kết quả');
      nx.addEventListener('click', next);
      box.appendChild(nx);
      root.appendChild(box);
      setTimeout(() => document.addEventListener('keydown', function h(e) { if (e.key === 'Enter' && st.S === S && S.qs[S.idx] === q) { e.preventDefault(); document.removeEventListener('keydown', h); next(); } else if (st.S !== S || S.qs[S.idx] !== q) document.removeEventListener('keydown', h); }), 0);
    }
  }
  // ghi kết quả LẦN ĐẦU của mỗi từ vào bộ nhớ viết + lịch ôn chung
  function record(q, ok) {
    if (q.first !== null || q.again) return;
    q.first = ok;
    const k = K(q.it), d = today();
    const r = mem[k] || (mem[k] = { lv: 0, st: 0, n: 0, w: 0, due: d, t: 0 });
    if (ok) { if (r.lv < 3) { r.lv++; q.up = true; st.S.ups++; } r.st++; r.n++; }
    else { r.lv = Math.max(0, r.lv - 1); r.st = 0; r.w++; }
    r.t = d;
    const g = log[d] || (log[d] = [0, 0]); g[0]++; if (ok) g[1]++;
    Object.keys(log).forEach(x => { if (+x < d - 400) delete log[x]; });
    save();
    try { srsGrade(q.it, ok ? 2 : 0); } catch (e) {}
  }
  function check() {
    const S = st.S, q = S.qs[S.idx], ans = answerOf(q), typed = (q.last || '').trim();
    if (!typed) return;
    const good = same(typed, ans) || (!q.retype && same(typed, q.it.w));
    if (good) {
      if (q.retype) { q.done = true; q.diff = null; requeue(q); }
      else { record(q, q.tries === 0); q.done = true; q.diff = null; if (q.tries) requeue(q); }
      speak(q.it.w, 0.8);
    } else if (q.retype) {
      q.diff = Object.assign(wrDiff(typed, ans), { typed });
    } else {
      q.tries++;
      record(q, false);
      q.diff = Object.assign(wrDiff(typed, ans), { typed });
      if (q.tries >= 2) { q.retype = true; q.last = ''; speak(q.it.w, 0.7); }
    }
    render();
  }
  function reveal() {
    const S = st.S, q = S.qs[S.idx];
    record(q, false);
    q.retype = true; q.last = ''; q.diff = { okA: new Set(), missing: 0, typed: '' };
    speak(q.it.w, 0.7);
    render();
  }
  // từ viết sai: cuối lượt viết lại một lần từ trí nhớ (chỉ nhìn nghĩa)
  function requeue(q) {
    if (q.again || q.queued) return;
    q.queued = true;
    st.S.qs.push({ it: q.it, lv: 1, first: null, tries: 0, last: '', diff: null, retype: false, done: false, again: true });
  }
  function next() { st.S.idx++; render(); try { window.scrollTo({ top: Math.max(0, root.getBoundingClientRect().top + window.scrollY - 90) }); } catch (e) {} }

  function summary() {
    const S = st.S, main = S.qs.filter(q => !q.again);
    const ok = main.filter(q => q.first), bad = main.filter(q => !q.first);
    const box = E('div', 'tense-card vc-done');
    box.appendChild(E('div', 'vc-done-big', `${ok.length} / ${main.length}`));
    box.appendChild(E('div', 'vc-done-sub', 'từ viết đúng ngay lần đầu'));
    box.appendChild(E('div', 'ls-verdict', ok.length === main.length ? 'Tuyệt vời! Không sai từ nào 🎉' : ok.length / main.length >= 0.7 ? 'Khá lắm! Các từ sai sẽ quay lại sớm trong Thẻ đến hạn.' : 'Không sao, viết sai rồi sửa là cách nhớ tốt. Các từ sai sẽ quay lại sớm trong Thẻ đến hạn.'));
    { const left = dueList().length; box.appendChild(E('div', 'vc-done-sub', left ? `Còn ${left} thẻ từ vựng đến hạn hôm nay.` : '✓ Đã xong các thẻ từ vựng đến hạn hôm nay.')); }
    const stats = E('div', 'ls-stats');
    [['ok', ok.length, 'đúng ngay'], ['hint', S.ups, 'lên bậc'], ['skip', bad.length, 'cần viết lại']].forEach(([c, n, l]) => {
      const s = E('div', 'ls-stat ' + c); s.appendChild(E('span', 'n', String(n))); s.appendChild(E('span', 'l', l)); stats.appendChild(s);
    });
    box.appendChild(stats);
    if (bad.length) {
      box.appendChild(E('div', 'vc-done-sub', 'Những từ cần nhớ thêm:'));
      const list = E('div', 'vc-card vc-wrong');
      bad.forEach(q => { try { list.appendChild(vcRow(q.it, false)); } catch (e) { list.appendChild(E('div', null, q.it.w + ' · ' + q.it.vi)); } });
      box.appendChild(list);
    }
    const btns = E('div', 'ls-sum-btns');
    const h = E('button', 'btn-ghost', '← Trang đầu'); h.addEventListener('click', () => { st.view = 'home'; home(); });
    btns.appendChild(h);
    if (bad.length) { const r = E('button', 'btn-ghost', `Viết lại ${bad.length} từ sai`); r.addEventListener('click', () => start(lsShuffle(bad.map(q => q.it)))); btns.appendChild(r); }
    if (dueList().length) { const n = E('button', 'btn-primary', 'Viết tiếp thẻ đến hạn →'); n.addEventListener('click', () => start(pick(size))); btns.appendChild(n); }
    box.appendChild(btns);
    root.appendChild(box);
  }

  window.vwHome = () => { if (st.view !== 'run') home(); };
  window.vwStartDue = () => { if (typeof VC_ALL === 'undefined' || !VC_ALL.length) return home(); const it = pick(size); if (it.length) start(it); else home(); };
  window.vwCurrent = () => { const S = st.S; return S && S.qs[S.idx] ? answerOf(S.qs[S.idx]) : null; };   // dùng cho kiểm thử tự động
  home();
  // mở lại tab: làm mới số liệu ở trang đầu
  const pg = document.getElementById('page-vwrite');
  if (pg) new MutationObserver(() => { if (pg.classList.contains('active') && st.view === 'home') home(); }).observe(pg, { attributes: true, attributeFilter: ['class'] });
})();
