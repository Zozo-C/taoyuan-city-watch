function issueGrid(){
const quickIssues=[
  ['通勤','transport'],
  ['房價／租屋','housing'],
  ['醫療','health'],
  ['孩子教育','education'],
  ['治安／詐騙','safety'],
  ['工作機會','labor'],
  ['公共空間','culture'],
  ['政府效率','government']
];
return `<section class="section"><div class="container">
<div class="issues-intro"><div class="eyebrow">13 類城市議題</div><h1 class="h1">你可以從任何一個你在意的問題開始。</h1><p class="lead">不是先看誰說了什麼，而是先看這個城市問題本身有沒有改善。</p></div>

<div class="issues-entry-grid">
<div class="issues-start-panel">
  <div class="issues-start-copy">
    <div class="issues-start-icon"><i data-lucide="compass" aria-hidden="true"></i></div>
    <div><h2>還不確定自己最在意哪個面向？</h2><p>可以先做「我的桃園」測驗，從生活選擇中找出你最關心的 3 類議題；如果已經知道想看什麼，也可以直接往下瀏覽。</p></div>
  </div>
  <div class="issues-start-actions">
    <a class="btn primary" href="#quiz">開始我的桃園測驗</a>
  </div>
</div>

<div class="dashboard-entry">
  <div><strong>想先看不同任期把新力氣放在哪裡？</strong><p>把「新啟動」、「承接推進」和「任內完成並開始使用」拆開看，不把跨任期成果混成一筆政績。</p></div>
  <a class="btn secondary" href="#dashboard">看任期行動總覽 →</a>
</div>
</div>

<div class="issues-quick">
  <div class="issues-quick-label">快速找議題</div>
  <div class="issues-quick-row">${quickIssues.map(([label,id])=>`<button class="issues-quick-chip" data-jump-issue="${id}">${label}</button>`).join('')}</div>
</div>

<div class="issues-explore-grid" id="issues-card-grid">${issues.map((x,i)=>`<a id="issue-card-${x.id}" href="${x.active?'#'+x.route:'#issues'}" class="issue-explore-card"><div><div class="issue-explore-top"><div class="issue-explore-icon"><i data-lucide="${x.icon}" aria-hidden="true"></i></div><div class="issue-explore-no">${String(i+1).padStart(2,'0')}</div></div><h2 class="issue-explore-title">${x.title}</h2><p class="issue-explore-question">${issueQuestions[x.id]||''}</p></div><div class="issue-explore-link"><span>查看研究</span><i data-lucide="arrow-right" aria-hidden="true"></i></div></a>`).join('')}</div>
</div></section>`}


