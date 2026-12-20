export default async function checks({page, fail}) {
  const issue=await page.evaluate(()=>{
    if (dailySeed(new Date(2026,0,2))!==260102) return '每日題日期錯誤';
    dailyGame();
    if (currentCode()!==makeCode('medium',dailySeed())) return '每日挑戰題號錯誤';
    const before=JSON.stringify(state.notes), board=JSON.stringify(state.board);
    smartNotes();
    const {r,c}=state.selected;
    if(!state.notes[r][c].includes(state.solution[r][c])) return '智慧筆記缺少答案';
    undo();
    if(JSON.stringify(state.notes)!==before) return '筆記復原錯誤';
    teach();
    if(!document.querySelector('.lesson-cell') || !document.getElementById('lesson').textContent ||
       JSON.stringify(state.board)!==board) return '教學未說明或更改了盤面';
    const rect=document.getElementById('study').getBoundingClientRect();
    if(rect.right>innerWidth || rect.bottom>innerHeight) return '工具被截斷';
  });
  if(issue) fail(issue);
}
