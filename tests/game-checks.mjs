// 遊戲專屬檢查：由 tests/smoke.mjs 在每個尺寸呼叫
// Issue #1：填入錯誤但未衝突的數字時必須立刻標示錯誤
export default async function gameChecks({ page, fail }) {
  // 固定題號，確保各次測試盤面一致
  await page.evaluate(() => startNewGame('hard', 968358));
  const r = await page.evaluate(() => {
    const cellEl = (r, c) => document.querySelector(`.sudoku-cell[data-row="${r}"][data-col="${c}"]`);
    for (let r = 0; r < 9; r++) for (let c = 0; c < 9; c++) {
      if (state.board[r][c] !== 0) continue;
      for (let n = 1; n <= 9; n++) {
        if (n === state.solution[r][c] || !isValid(state.board, r, c, n)) continue;
        const before = state.mistakes;
        selectCell(r, c); inputNumber(n);
        const selectedRed = /bg-rose-600/.test(cellEl(r, c).className);
        selectCell((r + 4) % 9, (c + 4) % 9);
        const unselectedRed = /bg-rose-100/.test(cellEl(r, c).className);
        // 改成正確答案後紅色要消失
        selectCell(r, c); inputNumber(state.solution[r][c]);
        selectCell((r + 4) % 9, (c + 4) % 9);
        const clearedAfterFix = !/rose/.test(cellEl(r, c).className);
        return { found: true, selectedRed, unselectedRed, clearedAfterFix, counted: state.mistakes === before + 1 };
      }
    }
    return { found: false };
  });
  if (!r.found) { fail('找不到可測試「錯誤但未衝突」的格子'); return; }
  if (!r.counted) fail('填入錯誤數字時錯誤次數沒有 +1');
  if (!r.selectedRed) fail('選取中的錯誤格沒有顯示紅底（bg-rose-600）');
  if (!r.unselectedRed) fail('未選取的錯誤格沒有顯示淺紅底（bg-rose-100）');
  if (!r.clearedAfterFix) fail('改成正確答案後紅色沒有消失');
}
