/* ============================================================
   GET — 5 CẤU TRÚC (v283), mở từ nút "🔑 GET" trong Học → Từ vựng
   Mỗi cấu trúc: công thức, nghĩa, lưu ý, các cụm hay dùng (nghe được, có câu ví dụ) và 6 câu luyện tập.
   Có thêm bài luyện tổng hợp 10 câu trộn cả 5 cấu trúc. Điểm cao nhất lưu ở hoc-tieng-anh-get.
============================================================ */
(() => {
  const KEY = 'hoc-tieng-anh-get';
  let best = {};
  try { best = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(best)); } catch (e) {} };
  const E = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const say = (t, r) => { try { speak(t, r || 0.85); } catch (e) {} };

  // [cụm từ, nghĩa, câu ví dụ, dịch câu ví dụ]
  const GS = [
    { id: 'adj', n: 1, f: 'get + tính từ', vi: 'trở nên, bắt đầu cảm thấy', lv: 'A1–A2',
      notes: ['Diễn tả sự thay đổi trạng thái: từ không mệt → mệt, từ sáng → tối.', 'Hay dùng ở dạng tiếp diễn để nói thay đổi đang diễn ra: It’s getting dark.', 'Đi với so sánh hơn để nói “ngày càng”: get better, get worse, get bigger.'],
      items: [
        ['get angry', 'nổi giận', 'Don’t get angry with me. It wasn’t my fault.', 'Đừng giận mình. Đó không phải lỗi của mình.'],
        ['get tired', 'thấy mệt', 'I get tired easily when I don’t sleep well.', 'Mình dễ thấy mệt khi ngủ không ngon.'],
        ['get hungry', 'thấy đói', 'We got hungry after the long walk.', 'Chúng tôi thấy đói sau chuyến đi bộ dài.'],
        ['get cold', 'trở lạnh', 'It gets cold here in December.', 'Ở đây tháng Mười Hai trời trở lạnh.'],
        ['get dark', 'trời tối', 'It’s getting dark. Let’s go home.', 'Trời đang tối dần. Mình về nhà thôi.'],
        ['get better', 'khá hơn, đỡ hơn', 'My English is getting better every day.', 'Tiếng Anh của tôi mỗi ngày một khá hơn.'],
        ['get worse', 'tệ hơn', 'The traffic gets worse after 5 p.m.', 'Giao thông tệ hơn sau 5 giờ chiều.'],
        ['get bored', 'thấy chán', 'The kids got bored during the long film.', 'Bọn trẻ thấy chán trong lúc xem bộ phim dài.'],
        ['get nervous', 'thấy hồi hộp, lo lắng', 'I always get nervous before an exam.', 'Tôi luôn hồi hộp trước kỳ thi.'],
        ['get ready', 'chuẩn bị sẵn sàng', 'Get ready! The bus is coming.', 'Chuẩn bị đi! Xe buýt đang tới.']],
      qz: [
        ['It’s getting ___. Turn on the light.', 'dark', ['dark', 'darkness', 'darkly'], 'Sau get dùng tính từ: dark (tối).'],
        ['My grandmother is ___ better after the operation.', 'getting', ['getting', 'get', 'got to'], 'Thay đổi đang diễn ra → is getting better (đang khá lên).'],
        ['I always get ___ before a job interview.', 'nervous', ['nervous', 'nervously', 'nerves'], 'get + tính từ: nervous. “nervously” là trạng từ, không đứng sau get.'],
        ['Don’t get ___! I’ll explain everything.', 'angry', ['angry', 'anger', 'angrily'], 'get + tính từ: angry (giận). “anger” là danh từ.'],
        ['The weather ___ worse in the afternoon.', 'got', ['got', 'got to', 'getting'], 'Câu kể quá khứ: got worse. “got to” dùng cho nơi chốn, “getting” thiếu “was”.'],
        ['Hurry up and get ___! We leave in five minutes.', 'ready', ['ready', 'readiness', 'readily'], 'get ready = chuẩn bị sẵn sàng (ready là tính từ).']] },
    { id: 'to', n: 2, f: 'get to + địa điểm', vi: 'đến nơi', lv: 'A1–A2',
      notes: ['Nghĩa là “đến, tới” một nơi nào đó: get to school = đến trường.', 'home, here, there KHÔNG dùng “to”: get home, get here, get there.', 'Hỏi đường: How can I get to the station? (Làm sao để đến ga?)'],
      items: [
        ['get to work', 'đến chỗ làm', 'How do you get to work?', 'Bạn đi làm bằng phương tiện gì?'],
        ['get to school', 'đến trường', 'I get to school at 7 a.m.', 'Tôi đến trường lúc 7 giờ sáng.'],
        ['get to the station', 'đến nhà ga', 'We got to the station just in time.', 'Chúng tôi đến ga vừa kịp lúc.'],
        ['get to the airport', 'đến sân bay', 'How long does it take to get to the airport?', 'Mất bao lâu để đến sân bay?'],
        ['get to the office', 'đến văn phòng', 'She usually gets to the office before 8.', 'Cô ấy thường đến văn phòng trước 8 giờ.'],
        ['get to the city centre', 'đến trung tâm thành phố', 'You can get to the city centre by bus.', 'Bạn có thể đến trung tâm thành phố bằng xe buýt.'],
        ['get home', 'về đến nhà (không có “to”)', 'What time did you get home last night?', 'Tối qua mấy giờ bạn về đến nhà?'],
        ['get there', 'đến đó (không có “to”)', 'Call me when you get there.', 'Đến nơi thì gọi cho mình nhé.']],
      qz: [
        ['What time do you usually get ___ school?', 'to', ['to', 'at', 'in'], 'Đến một nơi: get to + địa điểm → get to school.'],
        ['I got ___ at midnight last night.', 'home', ['home', 'to home', 'at home'], '“home” không dùng “to”: get home.'],
        ['How can I get ___ the train station?', 'to', ['to', 'in', 'on'], 'Hỏi đường: How can I get to …?'],
        ['Text me when you get ___.', 'there', ['there', 'to there', 'at there'], '“there” không dùng “to”: get there.'],
        ['We got ___ the airport two hours early.', 'to', ['to', 'at', 'for'], 'get to the airport = đến sân bay. (Nhưng: arrive at the airport.)'],
        ['It takes me 30 minutes to get ___ work.', 'to', ['to', 'at', 'on'], 'get to work = đến chỗ làm.']] },
    { id: 'v3', n: 3, f: 'get + V-ed / V3', vi: 'được, bị, hoặc chuyển sang một trạng thái', lv: 'A2–B1',
      notes: ['Giống câu bị động (be + V3) nhưng thân mật hơn và nhấn vào việc xảy ra: He got fired ≈ He was fired.', 'Một số cụm chỉ việc tự làm cho mình: get dressed (mặc đồ), get changed (thay đồ), get married (kết hôn).', 'Động từ bất quy tắc dùng cột V3: get lost, get hurt, get stuck.'],
      items: [
        ['get married', 'kết hôn', 'They got married last summer.', 'Họ đã kết hôn vào mùa hè năm ngoái.'],
        ['get dressed', 'mặc quần áo', 'I get dressed after breakfast.', 'Tôi mặc quần áo sau bữa sáng.'],
        ['get changed', 'thay quần áo', 'I need to get changed before dinner.', 'Tôi cần thay đồ trước bữa tối.'],
        ['get lost', 'bị lạc', 'We got lost in the old town.', 'Chúng tôi bị lạc ở khu phố cổ.'],
        ['get hurt', 'bị thương', 'Be careful or you’ll get hurt.', 'Cẩn thận kẻo bị thương.'],
        ['get stuck', 'bị kẹt', 'We got stuck in traffic for an hour.', 'Chúng tôi bị kẹt xe một tiếng.'],
        ['get paid', 'được trả lương', 'I get paid at the end of the month.', 'Tôi được trả lương vào cuối tháng.'],
        ['get invited', 'được mời', 'She got invited to the party.', 'Cô ấy được mời đến bữa tiệc.'],
        ['get promoted', 'được thăng chức', 'She got promoted last year.', 'Cô ấy được thăng chức năm ngoái.'],
        ['get fired', 'bị đuổi việc', 'He got fired for being late every day.', 'Anh ấy bị đuổi việc vì ngày nào cũng đi trễ.']],
      qz: [
        ['They got ___ in 2020 and have two kids now.', 'married', ['married', 'marry', 'marrying'], 'get + V3: get married (kết hôn).'],
        ['Be careful with that knife or you’ll get ___.', 'hurt', ['hurt', 'hurting', 'to hurt'], 'get + V3: hurt (V3 của hurt vẫn là hurt).'],
        ['We got ___ because we didn’t have a map.', 'lost', ['lost', 'lose', 'losing'], 'get lost = bị lạc (lost là V3 của lose).'],
        ['I get ___ on the last Friday of the month.', 'paid', ['paid', 'pay', 'paying'], 'get paid = được trả lương (paid là V3 của pay).'],
        ['He got ___ for stealing money from the company.', 'fired', ['fired', 'fire', 'to fire'], 'get fired = bị đuổi việc.'],
        ['Wait for me, I need to get ___ first.', 'dressed', ['dressed', 'dress', 'dressing'], 'get dressed = mặc quần áo.']] },
    { id: 'sb', n: 4, f: 'get + someone + to V', vi: 'nhờ được, thuyết phục hoặc khiến ai làm gì', lv: 'B1',
      notes: ['Sau người phải có “to”: get my brother TO help me.', 'Thường hàm ý phải nhờ vả, thuyết phục mới được.', 'So sánh: have + người + V (không “to”): I had the mechanic check the brakes. make + người + V (không “to”): bắt ai làm.'],
      items: [
        ['get someone to help', 'nhờ được ai giúp', 'I got my brother to help me with my homework.', 'Tôi nhờ được anh trai giúp làm bài tập.'],
        ['get someone to fix', 'nhờ ai sửa', 'We got a mechanic to fix the car.', 'Chúng tôi nhờ thợ sửa chiếc xe.'],
        ['get someone to agree', 'thuyết phục ai đồng ý', 'I finally got my parents to agree.', 'Cuối cùng tôi cũng thuyết phục được bố mẹ đồng ý.'],
        ['get someone to call', 'bảo ai gọi (lại)', 'Can you get him to call me back?', 'Bạn bảo anh ấy gọi lại cho tôi được không?'],
        ['get someone to go to bed', 'khiến ai đi ngủ', 'It’s hard to get the kids to go to bed early.', 'Thật khó để bọn trẻ chịu đi ngủ sớm.'],
        ['get someone to stop', 'khiến ai ngừng', 'I can’t get my dog to stop barking.', 'Tôi không sao làm con chó ngừng sủa được.'],
        ['get someone to try', 'khiến ai thử', 'She got me to try sushi for the first time.', 'Cô ấy rủ được tôi ăn thử sushi lần đầu.'],
        ['get someone to sign', 'nhờ ai ký', 'We need to get the manager to sign this form.', 'Chúng ta cần nhờ quản lý ký mẫu đơn này.']],
      qz: [
        ['I got my sister ___ me with the cooking.', 'to help', ['to help', 'help', 'helping'], 'get + người + to V: got my sister to help.'],
        ['Can you get him ___ me back later?', 'to call', ['to call', 'call', 'called'], 'get + người + to V: get him to call.'],
        ['It’s not easy to get the kids ___ their vegetables.', 'to eat', ['to eat', 'eat', 'eating'], 'get + người + to V: get the kids to eat.'],
        ['We finally got the landlord ___ the heater.', 'to fix', ['to fix', 'fix', 'fixing'], 'get + người + to V: got the landlord to fix.'],
        ['My mum ___ me to tidy my room every weekend.', 'gets', ['gets', 'makes', 'has'], 'Sau người có “to tidy” → chỉ “get” đúng. make / have + người + V không có “to”.'],
        ['I had the mechanic ___ the brakes.', 'check', ['check', 'to check', 'checking'], 'Câu này dùng HAVE: have + người + V (không “to”). Nếu dùng get thì: got the mechanic to check.']] },
    { id: 'ing', n: 5, f: 'get + V-ing', vi: 'bắt đầu làm, bắt tay vào làm', lv: 'B1',
      notes: ['Dùng trong văn nói, thân mật; hay đi với let’s, should, time to: Let’s get going.', 'get going = bắt đầu đi, lên đường; get moving = nhanh lên, đi thôi.', 'Ngoại lệ hay gặp: get started (bắt đầu) dùng V3, không nói “get starting”.'],
      items: [
        ['get going', 'bắt đầu đi, lên đường', 'It’s late. We should get going.', 'Muộn rồi. Chúng ta nên đi thôi.'],
        ['get moving', 'nhanh lên, bắt đầu đi', 'Get moving or we’ll miss the train!', 'Nhanh lên kẻo lỡ tàu!'],
        ['get working', 'bắt tay vào làm việc', 'Let’s stop talking and get working.', 'Thôi nói chuyện, bắt tay vào làm thôi.'],
        ['get talking', 'bắt chuyện với nhau', 'We got talking at the bus stop.', 'Chúng tôi bắt chuyện với nhau ở trạm xe buýt.'],
        ['get cleaning', 'bắt tay vào dọn dẹp', 'After the party, we got cleaning.', 'Sau bữa tiệc, chúng tôi bắt tay vào dọn dẹp.'],
        ['get cooking', 'bắt tay vào nấu', 'The guests arrive at 7, so let’s get cooking.', 'Khách đến lúc 7 giờ, bắt tay vào nấu thôi.'],
        ['get studying', 'bắt tay vào học', 'Exams are next week. Time to get studying!', 'Tuần sau thi rồi. Đến lúc bắt tay vào học!'],
        ['get started', 'bắt đầu (ngoại lệ: dùng V3)', 'Let’s get started. We have a lot to do.', 'Bắt đầu thôi. Chúng ta có nhiều việc phải làm.']],
      qz: [
        ['It’s 8 o’clock. We’d better get ___.', 'going', ['going', 'go', 'to go'], 'get + V-ing: get going (bắt đầu đi).'],
        ['Come on, get ___! The film starts in ten minutes.', 'moving', ['moving', 'move', 'moved'], 'get moving = nhanh lên, đi thôi.'],
        ['We got ___ on the train and became good friends.', 'talking', ['talking', 'talk', 'to talk'], 'get talking = bắt chuyện với nhau.'],
        ['The guests are coming at 7, so let’s get ___.', 'cooking', ['cooking', 'cook', 'cooked'], 'get + V-ing: get cooking (bắt tay vào nấu).'],
        ['Stop chatting and get ___ on your project.', 'working', ['working', 'work', 'worked'], 'get working on … = bắt tay vào làm …'],
        ['Let’s get ___. We have a lot to do.', 'started', ['started', 'starting', 'to start'], 'Ngoại lệ: get started (V3), không nói “get starting”.']] }
  ];

  let root = null, back = null;
  // cuộn tới đầu phần GET, chừa chỗ cho thanh chọn phần dính ở đầu trang
  const toTop = () => { try { const y = root.getBoundingClientRect().top + window.scrollY - 110; if (window.scrollY > y) window.scrollTo({ top: Math.max(0, y) }); } catch (e) {} };
  const shuffle = a => { try { return lsShuffle(a.slice()); } catch (e) { return a.slice().sort(() => Math.random() - 0.5); } };
  const pctTag = id => best[id] != null ? best[id] + '%' : '';

  // tô đậm phần "get …" trong câu ví dụ
  function exLine(en, phrase) {
    const span = E('span', 'gt-ex-en');
    const words = phrase.replace(/someone/g, '').trim().split(/\s+/);
    const first = words[0], last = words[words.length - 1];
    const re = new RegExp('\\b(get|gets|got|getting|gotten)\\b', 'i');
    const m = en.match(re);
    if (!m) { span.textContent = en; return span; }
    const i = m.index;
    let j = i + m[0].length;
    const lw = last && last !== first ? en.toLowerCase().indexOf(last.toLowerCase(), j) : -1;
    if (lw >= 0 && lw - j < 40) j = lw + last.length;
    span.appendChild(document.createTextNode(en.slice(0, i)));
    span.appendChild(E('b', null, en.slice(i, j)));
    span.appendChild(document.createTextNode(en.slice(j)));
    return span;
  }

  function top(title, onBack) {
    root.innerHTML = '';
    const bar = E('div', 'gt-top');
    const b = E('button', 'gr-back', '← ' + (onBack ? 'GET' : 'Từ vựng'));
    b.addEventListener('click', () => (onBack || back)());
    bar.appendChild(b);
    if (title) bar.appendChild(E('span', 'gt-top-t', title));
    root.appendChild(bar);
  }

  function home() {
    top(null);
    const hero = E('div', 'tense-card gt-hero');
    hero.appendChild(E('div', 'gt-hero-k', 'GET'));
    hero.appendChild(E('div', 'gt-hero-t', '5 cấu trúc hay dùng nhất của “get”'));
    hero.appendChild(E('div', 'gt-hero-s', 'get – got – got (Anh) / gotten (Mỹ) · Một động từ, nhiều nghĩa: nghĩa phụ thuộc từ đứng sau nó.'));
    root.appendChild(hero);
    const list = E('div', 'gt-list');
    GS.forEach(g => {
      const c = E('button', 'gt-card');
      c.type = 'button';
      c.appendChild(E('span', 'gt-n', String(g.n)));
      const tx = E('span', 'gt-card-tx');
      tx.appendChild(E('b', 'gt-f', g.f));
      tx.appendChild(E('span', 'gt-vi', g.vi));
      tx.appendChild(E('small', 'gt-meta', `${g.items.length} cụm · ${g.lv}` + (best[g.id] != null ? ` · luyện tập: ${best[g.id]}%` : '')));
      c.appendChild(tx);
      c.appendChild(E('span', 'gt-go', '›'));
      c.addEventListener('click', () => show(g));
      list.appendChild(c);
    });
    root.appendChild(list);
    const mx = E('button', 'btn-primary gt-mix', '🧩 Luyện tập tổng hợp (10 câu, trộn 5 cấu trúc)' + (best.mix != null ? ' · cao nhất ' + best.mix + '%' : ''));
    mx.addEventListener('click', () => quiz('mix', '🧩 Tổng hợp 5 cấu trúc', shuffle(GS.flatMap(g => shuffle(g.qz).slice(0, 2).map(q => Object.assign({ g }, { q })))), home));
    root.appendChild(mx);
  }

  function show(g) {
    top(g.n + '. ' + g.f, home);
    const card = E('div', 'tense-card gt-head');
    card.appendChild(E('div', 'gt-formula', g.f));
    card.appendChild(E('div', 'gt-mean', '→ ' + g.vi));
    const ul = E('ul', 'gt-notes');
    g.notes.forEach(n => ul.appendChild(E('li', null, n)));
    card.appendChild(ul);
    root.appendChild(card);
    root.appendChild(E('div', 'tense-group-title', 'Cụm hay dùng · chạm ▶ để nghe'));
    const list = E('div', 'gt-items');
    g.items.forEach(([p, vi, en, envi]) => {
      const r = E('div', 'gt-item');
      const h = E('div', 'gt-item-h');
      const pb = E('button', 'play-mini', '▶'); pb.setAttribute('aria-label', 'Nghe ' + p); pb.addEventListener('click', () => say(p.replace(/someone/g, 'someone')));
      h.appendChild(pb);
      h.appendChild(E('b', 'gt-p', p));
      h.appendChild(E('span', 'gt-pvi', vi));
      r.appendChild(h);
      const ex = E('div', 'gt-ex');
      const eb = E('button', 'play-mini', '▶'); eb.setAttribute('aria-label', 'Nghe câu ví dụ'); eb.addEventListener('click', () => say(en, 0.8));
      ex.appendChild(eb);
      const t = E('div', 'gt-ex-t');
      t.appendChild(exLine(en, p));
      t.appendChild(E('span', 'gt-ex-vi', envi));
      ex.appendChild(t);
      r.appendChild(ex);
      list.appendChild(r);
    });
    root.appendChild(list);
    const go = E('button', 'btn-primary gt-mix', `✍️ Luyện tập cấu trúc này (${g.qz.length} câu)` + (best[g.id] != null ? ' · cao nhất ' + best[g.id] + '%' : ''));
    go.addEventListener('click', () => quiz(g.id, g.n + '. ' + g.f, shuffle(g.qz).map(q => ({ g, q })), () => show(g)));
    root.appendChild(go);
    toTop();
  }

  function quiz(id, title, qs, onExit) {
    const S = { i: 0, ok: 0, wrong: [] };
    const step = () => {
      top(title, onExit); toTop();
      if (S.i >= qs.length) return done();
      const { g, q } = qs[S.i];
      const [sent, ans, opts, why] = q;
      const card = E('div', 'tense-card gt-q');
      card.appendChild(E('div', 'vc-q-label', `Câu ${S.i + 1} / ${qs.length}` + (id === 'mix' ? ` · cấu trúc ${g.n}` : '')));
      const p = E('div', 'gt-q-s');
      const parts = sent.split('___');
      p.appendChild(document.createTextNode(parts[0]));
      const gap = E('span', 'wr-gap', '_____'); p.appendChild(gap);
      p.appendChild(document.createTextNode(parts[1] || ''));
      card.appendChild(p);
      const box = E('div', 'gt-opts');
      const fb = E('div', 'gt-fb');
      shuffle(opts).forEach(o => {
        const b = E('button', 'vc-opt', o);
        b.addEventListener('click', () => {
          if (box.dataset.done) return;
          box.dataset.done = '1';
          const ok = o === ans;
          if (ok) S.ok++; else S.wrong.push({ sent, ans, why });
          box.querySelectorAll('.vc-opt').forEach(x => { if (x.textContent === ans) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
          gap.textContent = ans; gap.classList.add(ok ? 'ok' : 'bad');
          fb.appendChild(E('div', 'ls-verdict' + (ok ? '' : ' gt-bad'), ok ? 'Chính xác! 🎉' : 'Chưa đúng'));
          fb.appendChild(E('div', 'gt-why', why));
          const full = sent.replace('___', ans);
          say(full, 0.85);
          const nx = E('button', 'btn-primary ls-next', S.i + 1 < qs.length ? 'Câu tiếp →' : 'Xem kết quả');
          nx.addEventListener('click', () => { S.i++; step(); });
          fb.appendChild(nx);
          setTimeout(() => { try { nx.focus({ preventScroll: true }); } catch (e) {} }, 30);
        });
        box.appendChild(b);
      });
      card.appendChild(box);
      card.appendChild(fb);
      root.appendChild(card);
    };
    const done = () => {
      const pct = Math.round(S.ok / qs.length * 100);
      if (best[id] == null || pct > best[id]) { best[id] = pct; save(); }
      const c = E('div', 'tense-card vc-done');
      c.appendChild(E('div', 'vc-done-big', `${S.ok} / ${qs.length}`));
      c.appendChild(E('div', 'ls-verdict', pct === 100 ? 'Tuyệt vời, đúng hết! 🎉' : pct >= 70 ? 'Khá lắm! Xem lại các câu sai bên dưới.' : 'Đọc lại phần công thức và lưu ý, rồi thử lại nhé.'));
      if (S.wrong.length) {
        const ul = E('div', 'gt-wrong');
        S.wrong.forEach(w => { const r = E('div', 'gt-wrong-r'); r.appendChild(E('b', null, w.sent.replace('___', w.ans))); r.appendChild(E('span', null, w.why)); ul.appendChild(r); });
        c.appendChild(ul);
      }
      const btns = E('div', 'ls-sum-btns');
      const a = E('button', 'btn-ghost', '← Quay lại'); a.addEventListener('click', onExit); btns.appendChild(a);
      const r = E('button', 'btn-primary', 'Làm lại'); r.addEventListener('click', () => quiz(id, title, shuffle(qs), onExit)); btns.appendChild(r);
      c.appendChild(btns);
      root.appendChild(c);
    };
    step();
  }

  // mở phần GET trong vùng của trang Từ vựng; onBack: quay lại danh sách từ vựng
  window.vcGetOpen = (el, onBack) => { root = el; back = onBack; home(); toTop(); };
  window.VC_GET = GS;
})();
