/* AN TÂM CHẠM - Nhận diện lời kể bằng SO KHỚP TỪ KHÓA (không phải AI).
   Tách riêng tệp này để trang kiem_thu_tu_khoa.html dùng đúng cùng một cách chấm. */
(function () {
  // Chấm điểm lời kể bằng so khớp từ khóa (không phải AI).
  // Bỏ dấu để nhận cả câu gõ không dấu. Từ khóa mạnh 2 điểm, từ khóa phụ 1 điểm.
  // Báo lừa đảo khi có ít nhất 1 từ khóa mạnh, hoặc có từ 3 từ khóa phụ trở lên.
  // Loại lừa đảo là nhóm được nhiều điểm nhất.
  function scoreText(rawText, rules, combo) {
    const norm = normalizeVi(rawText);
    let best = null, maxScore = 0, strongHits = 0, weakHits = 0;
    for (const rule of rules) {
      const s = rule.strong.filter((kw) => hasPhrase(norm, kw)).length;
      const w = rule.weak.filter((kw) => hasPhrase(norm, kw)).length;
      strongHits += s;
      weakHits += w;
      const score = 2 * s + w;
      if (score > maxScore) { maxScore = score; best = rule; }
    }
    let isDanger = strongHits >= 1 || weakHits >= 3;
    // Quy tắc kết hợp: có chuyện tiền bạc VÀ có dấu hiệu người lạ hoặc ép gấp
    const comboHit = !!combo &&
      combo.money.some((kw) => hasPhrase(norm, kw)) &&
      combo.pressure.some((kw) => hasPhrase(norm, kw));
    if (comboHit) isDanger = true;
    // Không nhóm nào có điểm thì xếp vào nhóm cuối: "giục gấp, đòi chuyển tiền"
    if (isDanger && !best) best = rules[rules.length - 1];
    return { rule: isDanger ? best : null, strongHits, weakHits, comboHit };
  }

  function normalizeVi(str) {
    return " " + String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/[^a-z0-9]+/g, " ")
      .trim() + " ";
  }

  function hasPhrase(normText, phrase) {
    return normText.includes(normalizeVi(phrase));
  }
  window.ANTAM_RISK = { normalizeVi: normalizeVi, hasPhrase: hasPhrase, scoreText: scoreText };
})();
