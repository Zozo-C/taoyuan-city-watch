function clearQuizDerived(){state.candidates=[];state.confirmed=[];state.finalTop=[];state.feel=0;state.feelings={};}
function requiredConfirmCount(){return Math.min(3, Math.max(state.candidates.length, 0));}
function calcCandidates(){
  const raw={};
  state.sel.flat().forEach(o=>{const id=map[o];raw[id]=(raw[id]||0)+1});
  const order = id => issues.findIndex(x=>x.id===id);
  state.candidates = issues.map(issue=>{
    const picks=raw[issue.id]||0;
    const appearances=issueAppearances[issue.id]||0;
    const rate=appearances? picks/appearances : 0;
    return {id:issue.id,title:issue.title,route:issue.route,active:issue.active,picks,appearances,rate};
  }).filter(x=>x.picks>0).sort((a,b)=> b.rate-a.rate || b.picks-a.picks || order(a.id)-order(b.id)).slice(0,5);
}
function buildFinalTop(){
  state.finalTop = state.confirmed.map(id=>state.candidates.find(x=>x.id===id)).filter(Boolean);
}
function quiz(){
  const totalSteps = qs.length + 1 + Math.max((state.finalTop.length||requiredConfirmCount()||3),1);
  if(state.qi<qs.length){
    const q=qs[state.qi], selected=state.sel[state.qi];
    return `<div class="quiz-wrap"><div class="eyebrow">我的桃園｜第一階段 ${state.qi+1} / ${qs.length}</div><div class="progress"><span style="width:${((state.qi+1)/totalSteps)*100}%"></span></div><section class="quiz-card">
    <h1 class="h2">如果桃園只能優先改善其中兩件事，你會先選哪兩個？</h1><p class="muted">先用 8 題生活選擇，找出你可能最在意的城市問題。每題最多選兩項。</p>
    <div class="options">${q.map(o=>`<button class="option ${selected.includes(o)?'selected':''}" data-option="${o}"><span class="dot"></span><span>${o}</span></button>`).join('')}</div>
    <div class="quiz-actions"><button class="btn ghost" data-qback ${state.qi===0?'disabled':''}>上一題</button><span class="small">已選 ${selected.length} / 2</span><button class="btn primary" data-qnext ${selected.length===0?'disabled':''}>下一題</button></div></section></div>`
  }
  if(!state.candidates.length){calcCandidates();trackQuizEvent('quiz_candidate_generated',{candidate_count:state.candidates.length,candidate_issue_ids:state.candidates.map(x=>x.id).join(',')});}
  const needed = Math.min(3, state.candidates.length);
  if(state.confirmed.length!==needed || !state.finalTop.length){
    return `<div class="quiz-wrap"><div class="eyebrow">我的桃園｜第二階段</div><div class="progress"><span style="width:${((qs.length+1)/totalSteps)*100}%"></span></div><section class="quiz-card">
    <h1 class="h2">前面這些選擇裡，哪 ${needed} 類是你真的最希望桃園優先改善的？</h1>
    <p class="muted">系統先依前面的生活選擇找出 ${state.candidates.length} 個候選議題；最後由你自己決定真正留下哪些。</p>
    <div class="quiz-confirm-hint"><strong>這些數字只是在整理你前一階段的作答紀錄，不是最後排名。</strong> 最後仍由你自己決定：如果資源有限，哪 ${needed} 類是你最不想妥協的？</div>
    <div class="pick-grid">${state.candidates.map(x=>`<button class="pick-card ${state.confirmed.includes(x.id)?'selected':''}" data-candidate="${x.id}"><div class="pick-top"><div class="pick-title">${x.title}</div><span class="pick-meta">${x.picks} / ${x.appearances}</span></div><p class="muted" style="margin-top:12px">前面題目中，這個議題出現 ${x.appearances} 次，你選了 ${x.picks} 次。</p><span class="mini-badge">關注度 ${Math.round(x.rate*100)}%</span></button>`).join('')}</div>
    <div class="quiz-actions"><button class="btn ghost" data-confirm-back>回上一題</button><span class="small">已選 ${state.confirmed.length} / ${needed}</span><button class="btn primary" data-confirm-next ${state.confirmed.length!==needed?'disabled':''}>下一步</button></div></section></div>`
  }
  if(state.feel<state.finalTop.length){
    const item=state.finalTop[state.feel], issue=issues.find(x=>x.id===item.id), selectedFeel=state.feelings[item.id]||'';
    return `<div class="quiz-wrap"><div class="eyebrow">我的桃園｜最後一步 ${state.feel+1} / ${state.finalTop.length}</div><div class="progress"><span style="width:${((qs.length+2+state.feel)/totalSteps)*100}%"></span></div><section class="quiz-card">
    <h1 class="h2">你覺得「${issue.title}」這幾年有變好嗎？</h1><p class="muted">這一題不會改變你在意什麼，只用來比較你的體感和公開資料是否一致。</p>
    <div class="options">${['明顯變好','有一點變好','差不多','變差'].map(o=>`<button class="option ${selectedFeel===o?'selected':''}" data-feel="${o}"><span class="dot"></span><span>${o}</span></button>`).join('')}</div>
    <div class="quiz-actions"><button class="btn ghost" data-feel-back>上一題</button><span class="small">${state.feel+1} / ${state.finalTop.length}</span></div></section></div>`
  }
  if(!state.researchBackground.submitted&&!state.researchBackground.skipped) return researchBackgroundStep();
  return result();
}
function researchBackgroundStep(){
  return `<div class="quiz-wrap"><div class="eyebrow">我的桃園｜選填研究背景</div><div class="progress"><span style="width:100%"></span></div>${researchBackgroundCard()}</div>`;
}
function researchBackgroundCard(){
  const bg=state.researchBackground||{residency:'',district:'',submitted:false,skipped:false,viewed:false};
  const needsDistrict=bg.residency==='resident'||bg.residency==='active_connection';
  const locked=bg.submitted;
  return `<section class="research-bg-card" data-research-background-card aria-labelledby="research-bg-title">
    <div class="research-bg-kicker">選填｜研究背景</div>
    <h2 id="research-bg-title">願意多告訴我一點你的桃園生活背景嗎？</h2>
    <p class="research-bg-intro">以下為選填，不影響測驗結果。本站不要求姓名、電話、Email 或精確地址；你選擇的分類只用於彙整不同生活背景下的作答差異。</p>
    <fieldset class="research-bg-fieldset">
      <legend>你目前是否居住在桃園？</legend>
      <div class="research-bg-options">${residencyOptions.map(([code,label])=>`<label class="research-bg-option"><input type="radio" name="research-residency" value="${code}" ${bg.residency===code?'checked':''} ${locked?'disabled':''}><span>${label}</span></label>`).join('')}</div>
    </fieldset>
    <div class="research-bg-district ${needsDistrict?'':'hidden'}" data-research-district-wrap>
      <label for="researchDistrict">你主要生活的行政區是？</label>
      <select id="researchDistrict" data-research-district ${locked?'disabled':''}>
        <option value="">請選擇</option>
        ${districtOptions.map(([code,label])=>`<option value="${code}" ${bg.district===code?'selected':''}>${label}</option>`).join('')}
      </select>
      <small>如果你不是居民，請選最常工作、就學或活動的區域；也可以選「跨區／不固定」或「不想回答」。</small>
    </div>
    <div class="research-bg-actions">
      <button class="btn primary" type="button" data-research-background-submit ${locked||!bg.residency||(needsDistrict&&!bg.district)?'disabled':''}>${locked?'已送出':'送出並看結果'}</button>
      <button class="btn ghost" type="button" data-research-background-skip ${locked?'disabled':''}>略過，直接看結果</button>
      <span class="research-bg-status" data-research-background-status aria-live="polite"></span>
    </div>
  </section>`;
}

function result(){
  const items = state.finalTop.length ? state.finalTop : [];
  return `<section class="section"><div class="container"><div class="eyebrow">我的桃園｜結果</div><h1 class="h1">這 ${items.length} 類，是你自己最後留下來的城市優先事項。</h1><p class="lead">它們不分先後，也不是系統替你排出的名次。前面的題目只是幫你縮小範圍，最後的選擇是你自己做的。</p><div class="result-intro-note">接下來，可以直接看看：你的體感，和公開資料看到的城市變化是不是一致。</div>
  <div class="result-picks">${items.map(x=>{const z=issues.find(v=>v.id===x.id),f=state.feelings[x.id]||'未作答';return `<div class="result-pick"><div class="priority-mark">✓</div><div class="kicker">你的優先議題</div><h3 class="h3">${z.title}</h3><div class="feel">你的體感：${f}</div><div class="result-note">先保留你的感受，再看資料怎麼說。</div>${z.active?`<div style="margin-top:18px"><a class="btn primary" href="#${z.route}">看資料怎麼說</a></div>`:''}</div>`}).join('')}</div>
  <div class="callout"><strong>這不是候選人配對測驗。</strong><br>它只幫你確認自己真正優先在意的城市問題，再把政治判斷留給你自己。</div>
  <div class="quiz-result-actions"><button class="btn secondary" data-restart>重新測一次</button><a class="btn ghost" href="#issues">直接看 13 類城市議題</a></div></div></section>`
}

