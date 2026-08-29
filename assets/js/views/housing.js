function sixCityBars(){
  const data=window.TAOYUAN_DATA.housing.affordability.sixCities2026Q1; const max=15;
  return `<div class="bar-list">${data.map(([n,v])=>`<div class="bar-row ${n==='桃園'?'highlight':''}"><strong>${n}</strong><div class="bar-track"><div class="bar-fill" style="width:${v/max*100}%"></div></div><strong>${v}</strong></div>`).join('')}</div>`;
}
function housingIssueView(d){
 const K_DATA=window.TAOYUAN_DATA.housing;
 const pir=K_DATA.affordability.priceIncomeRatio;
 const burden=K_DATA.affordability.mortgageBurden;
 const defs=K_DATA.performance.current;
 const perf=[['執行力','良好','4'],['觸及程度','普通','3'],['實際成果','偏弱','2'],['長期影響','偏弱','2'],['公平性','普通','3']];
 const termRows=K_DATA.performance.terms;
 const sh=K_DATA.socialHousing;
 const fmt=n=>Number(n).toLocaleString('en-US');
 const pirLatest=pir[pir.length-1];
 const burdenLatest=burden[burden.length-1];
 return `<section class="issue-hero" id="overview"><div class="container"><div class="overview-grid"><div><div class="eyebrow">🏠 K｜居住與住宅負擔</div><h1 class="h1">桃園這幾年，住得起嗎？</h1><p class="lead">先把<strong>「一般人買不買得起」</strong>和<strong>「政府有沒有增加住宅支持」</strong>分開看。兩者可能同時往不同方向走。</p></div><div class="overview-answer"><div class="answer-label">這一頁目前看到的核心答案</div><p><strong>購屋負擔比 2022 更重</strong>，但桃園仍是六都相對最可負擔；另一方面，<strong>社宅與弱勢住宅支持持續推進</strong>，只是部分政策仍尚未兌現成市民成果。</p><div class="source-meta"><span>最新房價資料：${K_DATA.meta.affordabilityCutoff}</span><span>查核：${K_DATA.meta.checkedAt.replaceAll('-','/')}</span></div></div></div><div class="signal-grid"><div class="signal-card"><span>一般家庭購屋負擔</span><strong>比 2022 更重</strong><small>城市結果</small></div><div class="signal-card"><span>六都相對位置</span><strong>仍最可負擔</strong><small>背景校正</small></div><div class="signal-card"><span>社會住宅供給</span><strong>持續增加</strong><small>政府支持</small></div><div class="signal-card"><span>新住宅政策</span><strong>部分仍在兌現</strong><small>政策成熟度</small></div></div></div></section>
 <nav class="issue-subnav"><div class="issue-subnav-inner"><a href="#issue/housing/overview">快速結論</a><a href="#issue/housing/trend">長期趨勢</a><a href="#issue/housing/control">政府影響</a><a href="#issue/housing/support">住宅支持</a><a href="#issue/housing/attribution">三任角色</a><a href="#issue/housing/performance">政府表現</a><a href="#issue/housing/verdict">最後判讀</a></div></nav>

 <section class="section tint" id="trend"><div class="container"><div class="story-head"><div class="story-label"><div class="story-index">01｜長期變化</div><strong>一般家庭買房<br>有沒有變得更困難？</strong><p>先看城市結果，不急著歸因。</p></div><div class="story-copy"><h2 class="h2">房價所得比：<strong>2018 後負擔逐步上升，現任期間曾明顯惡化，近期回落但仍高於 2022。</strong></h2><p>數字越高，代表一般家庭要用更多年的所得才能負擔一戶住宅。</p></div></div><article class="card chart-card"><div class="chart-head"><div><h3 class="h3">桃園房價所得比</h3><p class="muted">圖上直接標示鄭文燦第一任、第二任與張善政現任，減少只看年份的辨識成本。</p></div><div class="metric">${pirLatest[1]} <small>倍｜${pirLatest[0]}</small></div></div>${officialLineChart(pir,'','pir')}<div class="chart-annotation-hint"><span class="hint-pulse"></span><strong>發現明顯轉折？</strong> 點擊圖上的 <b>9.22</b> 看可能原因與歸因。</div><div class="chart-annotation-panel" data-annotation-panel="pir2024Peak"></div><div class="insight"><strong>鄭文燦第一任（2014–2018）大致持平</strong>：7.11 → 7.20；<strong>第二任到 2022 升至 7.83</strong>；<strong>張善政任內 2024 一度升至 9.22，2026 Q1 回落至 8.43</strong>，但仍高於交接點。</div><div class="source-meta"><span>來源：內政部不動產資訊平台、住宅資訊統計彙報</span><span>年度點使用各年 Q4；最新使用 2026 Q1</span></div></article></div></section>

 <section class="section"><div class="container"><div class="story-head"><div class="story-label"><div class="story-index">01-2｜同一問題的另一個角度</div><strong>每月房貸壓力<br>有沒有變重？</strong></div><div class="story-copy"><h2 class="h2">房貸負擔率：<strong>2024 達高點後回落，但目前仍沒有回到 2022 的交接水準。</strong></h2><p>這個指標同時受到房價、所得與利率影響，所以它適合描述市民壓力，不適合直接全部算成市長責任。</p></div></div><article class="card chart-card"><div class="chart-head"><div><h3 class="h3">桃園房貸負擔率</h3><p class="muted">中位數房貸月攤還額，占家戶月可支配所得中位數的比例。</p></div><div class="metric">${burdenLatest[1]}% <small>${burdenLatest[0]}</small></div></div>${officialLineChart(burden,'%','burden')}<div class="chart-annotation-hint"><span class="hint-pulse"></span><strong>這個高點不只跟房價有關。</strong> 點擊圖上的 <b>39.97%</b> 看房價、利率與地方政策各自扮演什麼角色。</div><div class="chart-annotation-panel" data-annotation-panel="burden2024Peak"></div><div class="insight"><strong>鄭文燦第一任略降</strong>：30.09% → 29.51%；第二任至 2022 Q4 為 32.81%。<strong>張善政任內 2024 Q4 升至 39.97%，2026 Q1 回落至 36.89%</strong>，但仍較 2022 重。</div><div class="source-meta"><span>來源：內政部不動產資訊平台</span><span>房貸負擔同時受房價、所得與利率影響</span></div></article></div></section>

 <section class="section tint"><div class="container"><div class="story-head"><div class="story-label"><div class="story-index">02｜背景校正</div><strong>桃園自己變差，<br>還是六都都很難？</strong></div><div class="story-copy"><h2 class="h2">桃園變貴，<strong>不代表桃園是六都最難買。</strong></h2><p>同時看「跟自己的過去比」與「跟其他城市比」，才不會只挑一個角度下結論。</p></div></div><div class="comparison-panel"><div class="comparison-key"><div class="data-kicker">2026 Q1｜桃園</div><div class="metric-big">8.43 <small>倍</small></div><p><strong>六都最低。</strong>也就是說，桃園相較 2022 的確更難負擔，但在六都之間仍相對較可負擔。</p></div><div class="comparison-main"><h3 class="h3">六都房價所得比</h3><p class="muted">數字越低，購屋負擔相對較輕。</p>${sixCityBars()}<div class="source-meta"><span>來源：內政部不動產資訊平台，2026 Q1</span></div></div></div></div></section>

 <section class="section" id="control"><div class="container"><div class="control-panel"><div class="control-score"><div class="control-kicker">這件事情，地方政府能控制多少？</div><div class="control-level">中</div><div class="control-meter" aria-label="地方政府影響程度：中"><span class="on"></span><span class="on"></span><span></span></div><p><strong>地方政府能影響一部分，</strong>但無法單獨決定住宅市場的最終結果。</p></div><div class="mobile-control-summary">
  <div class="mobile-control-row"><strong>地方可影響</strong><span>土地、都市計畫、社宅、在地執行</span></div>
  <div class="mobile-control-row"><strong>無法單獨控制</strong><span>利率、信用管制、全國房市、成本波動</span></div>
  <details class="mobile-control-details"><summary>查看完整影響範圍 ＋</summary><div class="mobile-control-full"></div></details>
</div><div class="control-main"><p class="control-lead"><strong>地方政府對住宅市場有真實但有限的影響。</strong>把房價完全歸因於市長，或完全歸因於中央，都會過度簡化。</p><div class="control-columns"><div class="control-column"><h3>地方政府可以影響</h3><ul class="control-list"><li>市有土地的釋出與運用方式</li><li>都市計畫與土地使用分區</li><li>社會住宅的興建規模與進度</li><li>包租代管與租金補貼的在地執行量能</li><li>建照核發與開發時程的行政效率</li></ul></div><div class="control-column"><h3>但無法單獨控制</h3><ul class="control-list"><li>利率與貸款成數等貨幣政策</li><li>全國性的房市景氣循環</li><li>中央的信用管制與稅制</li><li>建築材料與工資的全國性波動</li></ul></div></div><div class="control-bottom"><strong>所以這個網站的做法：</strong>先呈現「城市結果發生了什麼」，再另外判斷「地方政府真正能被歸因多少」。</div></div></div></div></section>

 <section class="section tint" id="support"><div class="container">
  <div class="story-head"><div class="story-label"><div class="story-index">03｜政府住宅支持</div><strong>現在看到的社宅，<br>到底是誰開始、誰推進的？</strong></div><div class="story-copy"><h2 class="h2">先看一件最重要的事：<strong>社宅是跨任期累積，不是看完工年份就能判定政績。</strong></h2><p>預設只呈現最重要的三個數字；逐案歸因、生命週期與完整分類留給想深入的人展開。</p></div></div>

  <div class="k03-compact">
    <div class="k03-compact-total">
      <div class="data-kicker">截至 ${K_DATA.meta.socialHousingCutoff}｜市府實質社宅專案</div>
      <div class="big-number">${fmt(sh.substantivePipeline)} <small>戶</small></div>
      <div class="k03-status-split"><div class="k03-status-box"><span>已完工</span><strong>${fmt(sh.completed)} 戶</strong></div><div class="k03-status-box"><span>尚未完工</span><strong>${fmt(sh.notCompleted)} 戶</strong></div></div>
      <p class="k03-mini-note">「尚未完工」包含施工、設計與規劃中的未來供給，<strong>不能當成市民現在已經住得到的住宅。</strong></p><div class="source-meta"><span>統計口徑：${K_DATA.meta.socialHousingScope}</span></div>
    </div>
    <div class="k03-origin-main">
      <div class="data-kicker">最先看｜這 ${fmt(sh.substantivePipeline)} 戶的專案源頭</div>
      <h3>多數案源來自鄭任，<br>但張任也有自己的新增供給。</h3>
      <div class="origin-numbers"><div><span>鄭文燦兩任已有源頭</span><strong>${fmt(sh.projectOrigin.predecessor)} 戶</strong><small>${sh.projectOrigin.predecessorShare}%</small></div><div><span>張善政任內才正式納入／啟動</span><strong>${fmt(sh.projectOrigin.current)} 戶</strong><small>${sh.projectOrigin.currentShare}%｜目前尚未完工</small></div></div>
      <div class="contrib-bar k03-main-bar" aria-label="現行社宅專案源頭比例"><span class="contrib-seg zheng" style="width:${sh.projectOrigin.predecessorShare}%"></span><span class="contrib-seg chang" style="width:${sh.projectOrigin.currentShare}%"></span></div>
      <div class="contrib-legend"><span><i></i>鄭任已有源頭 ${sh.projectOrigin.predecessorShare}%</span><span class="chang"><i></i>張任新增源頭 ${sh.projectOrigin.currentShare}%</span></div>
    </div>
  </div>

  <div class="k03-reading compact"><strong>一句話看懂：</strong><strong>現在已完工的社宅主體來自鄭任建立的存量與管線</strong>；張任除了完成跨任期工程，也把前任儲備案正式化，並新增約 <strong>${fmt(sh.projectOrigin.current)} 戶</strong>社宅用途。這些「源頭」「推進」「完工」是不同貢獻，不能壓成一個單一政績百分比。</div>

  <div class="deep-dive-list">
    <details class="deep-dive"><summary><span>深入看</span><strong>六類跨任期歸因與目前進度</strong><em>＋</em></summary>
<div class="mobile-deep-summary">
  <div class="data-kicker">30 秒看懂</div>
  <strong>目前社宅存量主要來自前任建立的管線；現任同時有承接、完成、正式化與新增下一批供給。</strong>
  <div class="mobile-deep-stats"><span><b>${fmt(sh.attribution.predecessorCompleted)}</b>前任任內已完工</span><span><b>${fmt(sh.attribution.predecessorStartedCurrentCompleted)}</b>前任啟動、本屆完成</span><span><b>${fmt(sh.attribution.currentAddedOrActivated)}</b>本屆正式新增／啟動</span></div>
  <details class="mobile-full-research"><summary>查看完整六類歸因 ＋</summary><div class="mobile-full-research-body">
</div></details>
</div><div class="deep-dive-body"><div class="k03-board">
  <div class="k03-group"><div class="k03-group-head"><div><h3>已形成實體供給</h3><p>目前 4,374 戶已完工，再拆開看真正的跨任期來源。</p></div><div class="k03-group-total">${fmt(sh.completed)} 戶</div></div>
    <div class="k03-row"><div class="k03-row-title">鄭文燦任內已完工<small>前任任期結束前就已完成的 9 處社宅</small></div><div class="k03-bar-wrap"><div class="k03-bar"><span style="width:100%"></span></div><div class="k03-row-meta"><span class="k03-chip done">已完工</span><span>前任成果</span></div></div><div class="k03-number">${fmt(sh.attribution.predecessorCompleted)}<small>戶</small></div></div>
    <div class="k03-row"><div class="k03-row-title">鄭任啟動 → 張任完工<small>八德三號、平鎮一號、楊梅一號、東門段、中興巷</small></div><div class="k03-bar-wrap"><div class="k03-bar"><span style="width:28.4%"></span></div><div class="k03-row-meta"><span class="k03-chip done">已完工</span><span class="k03-chip">跨任期</span><span>本屆取得完工／營運信用，不算從零新增</span></div></div><div class="k03-number">${fmt(sh.attribution.predecessorStartedCurrentCompleted)}<small>戶</small></div></div>
  </div>
  <div class="k03-group"><div class="k03-group-head"><div><h3>尚在政策與工程管線中</h3><p><strong>以下都還沒完工。</strong>數字代表未來供給，不代表市民現在已經能入住。</p></div><div class="k03-group-total">${fmt(sh.notCompleted)} 戶</div></div>
    <div class="k03-row pipeline"><div class="k03-row-title">鄭任已正式列案 → 張任繼續推進<small>前任時期已有明確社宅專案，本屆推到設計、發包或施工</small></div><div class="k03-bar-wrap"><div class="k03-bar"><span style="width:60%"></span></div><div class="k03-row-meta"><span class="k03-chip pending">尚未完工</span><strong>1,943 戶施工中＋100 戶設計中</strong></div></div><div class="k03-number">${fmt(sh.attribution.predecessorFormalCurrentAdvanced)}<small>戶</small></div></div>
    <div class="k03-row pipeline"><div class="k03-row-title">鄭任儲備基地 → 張任正式啟動<small>前任留下可辨識儲備基地，本屆轉成正式社宅專案</small></div><div class="k03-bar-wrap"><div class="k03-bar"><span style="width:47.4%"></span></div><div class="k03-row-meta"><span class="k03-chip pending">尚未完工</span><strong>截至 2026/6/30 為設計中；115 年上半年已完成發包</strong></div></div><div class="k03-number">${fmt(sh.attribution.predecessorReserveCurrentActivated)}<small>戶</small></div></div>
    <div class="k03-row pipeline"><div class="k03-row-title">張任才正式納入／啟動社宅用途<small>仍要區分新納入土地、既有公共設施加入社宅、航空城既有開發背景</small></div><div class="k03-bar-wrap"><div class="k03-bar"><span style="width:91%"></span></div><div class="k03-row-meta"><span class="k03-chip pending">尚未完工</span><strong>2,959 戶設計中＋140 戶規劃中</strong></div></div><div class="k03-number">${fmt(sh.attribution.currentAddedOrActivated)}<small>戶</small></div></div>
    <div class="k03-row reframe"><div class="k03-row-title">前任舊案 → 本屆政策重構<small>桃合舊案改為「桃合＋大湳連鎖都更」</small></div><div class="k03-bar-wrap"><div class="k03-bar"><span style="width:2.1%"></span></div><div class="k03-row-meta"><span class="k03-chip pending">尚未完工</span><strong>目前規劃中</strong></div></div><div class="k03-number">${fmt(sh.attribution.predecessorRestructured)}<small>戶</small></div></div>
  </div>
</div><div class="k03-reading"><strong>判讀：</strong>目前 4,374 戶完工中，3,407 戶在鄭任內已完工，967 戶是前任啟動、本屆完成；其他 6,826 戶都仍未完工。</div></div></details>
    <details class="deep-dive"><summary><span>深入看</span><strong>用三個角度比較鄭、張的社宅貢獻</strong><em>＋</em></summary>
<div class="mobile-deep-summary">
  <div class="data-kicker">30 秒看懂</div>
  <strong>不要用單一百分比判斷誰的社宅貢獻比較大。</strong>
  <p>「專案源頭」「已完工成果」「本屆實質推進」回答的是三個不同問題；同一案也可能同時具有前任源頭與現任推進貢獻。</p>
  <div class="mobile-deep-tags"><span>源頭 72.3%｜前任已有</span><span>推進 69.6%｜本屆曾實質推進</span></div>
  <details class="mobile-full-research"><summary>查看三種完整比較 ＋</summary><div class="mobile-full-research-body"></div></details>
</div><div class="deep-dive-body"><div class="contrib-shell" id="housing-contribution">
  <div class="contrib-head">
    <div><div class="data-kicker">三個角度看社宅貢獻</div><h3>鄭文燦與張善政，<br>到底各自貢獻在哪裡？</h3><p>社宅跨越規劃、興辦、決標、施工、完工與入住。<strong>同一批住宅可以同時有前任的源頭貢獻，也有本屆的推進貢獻</strong>，因此不硬壓成唯一的「鄭 X%／張 Y%」。</p></div>
    <div class="contrib-warning"><strong>閱讀提醒：</strong>下面的百分比分別回答不同問題。<strong>72.3% 是專案源頭比例；69.6% 是本屆任內曾實質推進的案量比例</strong>，都不是「總政績百分比」。</div>
  </div>
  <div class="contrib-tabs" role="tablist" aria-label="社宅貢獻比較角度">
    <button class="active" data-contribution-lens="origin" role="tab" aria-selected="true">① 看專案源頭</button>
    <button data-contribution-lens="completed" role="tab" aria-selected="false">② 看已完工成果</button>
    <button data-contribution-lens="progress" role="tab" aria-selected="false">③ 看本屆實質推進</button>
  </div>
  <div class="contrib-panel active" data-contribution-panel="origin">
    <div class="contrib-summary">
      <div class="contrib-stat"><div class="label">鄭文燦兩任期間已有源頭的現行案量</div><strong>8,101 戶</strong><small><strong>72.3%</strong>｜包含任內已完工、已啟動、已正式列案、儲備基地，以及後來被本屆重構的舊案。</small></div>
      <div class="contrib-stat"><div class="label">張善政任內才正式納入／啟動社宅用途</div><strong>3,099 戶</strong><small><strong>27.7%</strong>｜屬本屆較乾淨的新增供給 Pipeline；目前仍為設計／規劃中，尚未完工。</small></div>
    </div>
    <div class="contrib-bar" aria-label="現行11,200戶社宅專案源頭比例"><span class="contrib-seg zheng" style="width:72.3%"></span><span class="contrib-seg chang" style="width:27.7%"></span></div>
    <div class="contrib-legend"><span><i></i>鄭任已有專案源頭 72.3%</span><span class="chang"><i></i>張任新增源頭 27.7%</span></div>
    <div class="contrib-explain"><strong>這張圖回答的是「現在這批社宅最早從哪一任進入政策管線？」</strong>它顯示現行 11,200 戶中，多數案源可追溯到鄭任；但這不代表後續推進全部也屬於鄭的功勞。</div>
  </div>
  <div class="contrib-panel" data-contribution-panel="completed">
    <div class="contrib-summary">
      <div class="contrib-stat"><div class="label">鄭文燦卸任前已完工</div><strong>3,407 戶</strong><small><strong>77.9%</strong>｜目前 4,374 戶已完工供給中的主體，屬前任任內已形成的實體住宅。</small></div>
      <div class="contrib-stat"><div class="label">鄭任啟動、張任完成</div><strong>967 戶</strong><small><strong>22.1%</strong>｜屬跨任期成果；張取得完工、收尾與營運信用，但不能描述成張任從零興建。</small></div>
    </div>
    <div class="contrib-bar" aria-label="目前4,374戶已完工社宅的跨任期來源"><span class="contrib-seg zheng" style="width:77.9%"></span><span class="contrib-seg shared" style="width:22.1%"></span></div>
    <div class="contrib-legend"><span><i></i>鄭任內已完工 77.9%</span><span class="shared"><i></i>跨任期完工 22.1%</span></div>
    <div class="contrib-explain"><strong>如果只問「現在真正已經蓋出來、可以形成實體供給的社宅主要是誰建立的？」</strong>答案目前偏向鄭文燦；張善政現階段的已完工信用主要集中在 967 戶跨任期工程。</div>
  </div>
  <div class="contrib-panel" data-contribution-panel="progress">
    <div class="contrib-summary">
      <div class="contrib-stat"><div class="label">張善政任內至少跨過一個實質階段的現行案量</div><strong>7,793 戶</strong><small><strong>69.6%</strong>｜包含完工、接續施工、儲備轉正式案、本屆新增用途與舊案重構。</small></div>
      <div class="contrib-stat"><div class="label">其中屬本屆新納入／啟動的供給</div><strong>3,099 戶</strong><small>這一塊歸因最乾淨，但<strong>目前全部尚未完工</strong>，所以主要增加 Execution／未來供給，不提前算成 Outcome。</small></div>
    </div>
    <div class="contrib-bar" aria-label="張任內實質推進案量占現行11,200戶比例"><span class="contrib-seg progress" style="width:69.6%"></span><span style="width:30.4%;background:#e9e1da"></span></div>
    <div class="contrib-legend"><span class="progress"><i></i>本屆任內有實質推進 69.6%</span><span><i style="background:#d7cdc4"></i>其餘 30.4%</span></div>
    <div class="contrib-breakdown">
      <div class="contrib-mini"><span>前任啟動 → 本屆完工</span><strong>967</strong></div>
      <div class="contrib-mini"><span>前任列案 → 本屆推進</span><strong>2,043</strong></div>
      <div class="contrib-mini"><span>前任儲備 → 本屆啟動</span><strong>1,614</strong></div>
      <div class="contrib-mini"><span>本屆新增社宅用途</span><strong>3,099</strong></div>
      <div class="contrib-mini"><span>前任舊案 → 本屆重構</span><strong>70</strong></div>
    </div>
    <div class="contrib-explain"><strong>這張圖回答的是「張任內有沒有真的推事情？」</strong>答案是有，而且案量不小；但 <strong>69.6% 絕對不能改寫成「張貢獻 69.6%」</strong>，因為其中大量案子的政策源頭仍屬前任。</div>
  </div>
</div></div></details>
    <details class="deep-dive"><summary><span>方法說明</span><strong>為什麼要看完整政策生命週期？</strong><em>＋</em></summary>
<div class="mobile-deep-summary">
  <div class="data-kicker">30 秒看懂</div>
  <strong>因為「誰提出、誰施工、誰完工」可能是不同任市長。</strong>
  <p>只看剪綵年份會高估完工者；只看最早提出，也會忽略後續政府真正完成的推進。因此我們沿著完整政策生命週期分配歸因。</p>
  <details class="mobile-full-research"><summary>查看完整生命週期案例 ＋</summary><div class="mobile-full-research-body"></div></details>
</div><div class="deep-dive-body"><div class="lifecycle-method-note"><strong>為什麼還需要看生命週期？</strong> 上面的戶數比較回答「案子從哪裡來、誰推進多少」；下面則用兩個精簡案例說明，為什麼<strong>完工年份不能直接等於完整政績</strong>，以及為什麼<strong>政策已啟動也不能提前當成市民成果</strong>。</div>
<div class="lifecycle-grid" aria-label="政策生命週期示範">
  <article class="lifecycle-card">
    <div class="lifecycle-card-head">
      <div class="life-badge">跨任期工程｜967 戶已完工</div>
      <h3>完工在張任內，<br>不等於從張任內才開始</h3>
      <p>這 967 戶屬前任已啟動、現任完成的跨任期工程。先看關鍵節點即可理解歸因。</p>
    </div>
    <div class="lifecycle-track">
      <div class="lifecycle-phase done"><span class="lifecycle-dot"></span><div class="lifecycle-phase-main"><strong>正式列案／前期程序</strong><span>案件在鄭文燦任內已進入明確社宅管線。</span></div><span class="lifecycle-owner prev">鄭文燦任內</span></div>
      <div class="lifecycle-phase done"><span class="lifecycle-dot"></span><div class="lifecycle-phase-main"><strong>決標與開工</strong><span>主要工程在政權交接前已啟動。</span></div><span class="lifecycle-owner prev">鄭文燦任內</span></div>
    </div>
    <div class="lifecycle-handoff">2022 年底政權交接</div>
    <div class="lifecycle-track" style="padding-top:0">
      <div class="lifecycle-phase shared"><span class="lifecycle-dot"></span><div class="lifecycle-phase-main"><strong>後段施工</strong><span>工程跨越兩任，現任承接施工管理與收尾。</span></div><span class="lifecycle-owner shared">跨任期</span></div>
      <div class="lifecycle-phase done"><span class="lifecycle-dot"></span><div class="lifecycle-phase-main"><strong>完工／營運</strong><span>本屆完成後段工程、招租與營運，使住宅真正形成供給。</span></div><span class="lifecycle-owner current">張善政任內</span></div>
      <div class="lifecycle-phase done"><span class="lifecycle-dot"></span><div class="lifecycle-phase-main"><strong>實際供給</strong><span>這一批已形成實體住宅，因此可以算已兌現成果。</span></div><span class="lifecycle-owner status">已形成</span></div>
    </div>
    <div class="lifecycle-judgement"><div class="label">歸屬判讀</div><strong>跨任期成果</strong><p><strong>鄭取得前期規劃、決標與開工信用；張取得後段施工、完工與營運信用。</strong>不能整批只算給其中一任。</p></div>
    <details class="lifecycle-detail"><summary>查看完整生命週期與包含案件</summary><div class="lifecycle-detail-body"><ul><li>這 967 戶包含八德三號、平鎮一號、楊梅一號、東門段與中興巷。</li><li>正式研究仍逐案追「規劃 → 決標 → 開工 → 施工 → 完工 → 招租／入住」，此處只保留一般讀者最需要的關鍵節點。</li><li>判讀原則：不給「剪綵者」完整功勞，也不讓「最早提出者」壟斷後續執行信用。</li></ul></div></details>
  </article>

  <article class="lifecycle-card">
    <div class="lifecycle-card-head">
      <div class="life-badge">新制度｜可負擔住宅</div>
      <h3>政策已推進，<br>但還不能算住房成果</h3>
      <p>制度型政策和工程型政策不同。這一題最重要的是看它現在走到哪一階段，而不是只看是否宣布。</p>
    </div>
    <div class="lifecycle-track">
      <div class="lifecycle-phase done"><span class="lifecycle-dot"></span><div class="lifecycle-phase-main"><strong>政策提出</strong><span>本屆提出新的可負擔住宅方向。</span></div><span class="lifecycle-owner current">張善政任內</span></div>
      <div class="lifecycle-phase done"><span class="lifecycle-dot"></span><div class="lifecycle-phase-main"><strong>地方制度／立法</strong><span>地方端制度已往下推進，形成可執行的政策框架。</span></div><span class="lifecycle-owner current">張善政任內</span></div>
      <div class="lifecycle-phase pending"><span class="lifecycle-dot"></span><div class="lifecycle-phase-main"><strong>中央核定／後續法制程序</strong><span>截至本研究查核日仍在後續程序中，尚未完全落地。</span></div><span class="lifecycle-owner status">進行中</span></div>
      <div class="lifecycle-phase future"><span class="lifecycle-dot"></span><div class="lifecycle-phase-main"><strong>興辦／施工</strong><span>尚未形成可計算的住宅工程成果。</span></div><span class="lifecycle-owner status">尚未開始</span></div>
      <div class="lifecycle-phase future"><span class="lifecycle-dot"></span><div class="lifecycle-phase-main"><strong>入住／實際成果</strong><span>目前尚無住戶，因此沒有可衡量的居住結果。</span></div><span class="lifecycle-owner status">尚未產生</span></div>
    </div>
    <div class="lifecycle-judgement"><div class="label">歸屬判讀</div><strong>政策推進中</strong><p><strong>這可以增加現任政府的執行力與制度創新評價</strong>，但在住宅真正興建、入住以前，不能提前算成「市民已得到的住宅成果」。</p></div>
    <details class="lifecycle-detail"><summary>查看為什麼不先算成果</summary><div class="lifecycle-detail-body"><ul><li>「政策提出／地方立法」屬 Execution（執行）與制度增量。</li><li>「住宅完工／住戶入住」才開始進入 Reach（觸及）與 Outcome（實際成果）。</li><li>因此網站會把「政策推進」與「市民已取得住房」分成兩種狀態，不使用模糊的「進行中成果」。</li></ul></div></details>
  </article>
</div>
<div class="source-meta" style="margin-top:16px"><span>主要統計截點：桃園市政府都市發展局 115 年 8 月工作報告，資料截至 2026/6/30</span><span>跨任期歸因：對照 112 年 3 月工作報告、逐案工程生命週期與後續進度；戶數採 2026 最新案量</span></div></div></details>
  </div>

  <div class="source-meta" style="margin-top:16px"><span>主要統計截點：桃園市政府都市發展局 115 年 8 月工作報告，資料截至 2026/6/30</span><span>跨任期歸因：對照交接期工作報告與逐案生命週期；戶數採 2026 最新案量</span></div>
</div></section>
 <section class="section" id="attribution"><div class="container"><div class="story-head"><div class="story-label"><div class="story-index">04｜三任角色總結</div><strong>看完整體資料，<br>三任政府各自留下了什麼？</strong><p>這裡不再重算戶數，而是把前面的證據收斂成歷史角色。</p></div><div class="story-copy"><h2 class="h2">桃園社宅不是任何一任<strong>單獨從零做到現在</strong>。</h2><p>前面 K-03 已經把專案源頭、完工與推進拆開；這裡只回答「每一任最主要做了哪一段」。</p></div></div>
<div class="role-summary-panel">
  <div class="role-timeline">
    <article class="role-stop"><div class="role-dot">01</div><div class="role-term"><strong>鄭文燦 第一任</strong><span>2014–2018</span></div><div class="role-title">建立社宅體系</div><p>把住宅政策從制度與基地準備，推進到<strong>第一批大型社宅工程管線</strong>。</p><div class="role-tags"><span>制度建立</span><span>基地與選址</span><span>第一批工程</span></div></article>
    <article class="role-stop"><div class="role-dot">02</div><div class="role-term"><strong>鄭文燦 第二任</strong><span>2018–2022</span></div><div class="role-title">把供給變成可入住住宅</div><p>把前期管線大量推到<strong>完工、招租與入住</strong>，社宅開始形成市民可以實際使用的規模。</p><div class="role-tags"><span>大量完工</span><span>招租入住</span><span>營運成形</span></div></article>
    <article class="role-stop current"><div class="role-dot">03</div><div class="role-term"><strong>張善政 現任</strong><span>2022–2026＊</span></div><div class="role-title">續推既有管線，也建立下一批供給</div><p>承接跨任期工程、把部分儲備基地正式化，並加入<strong>本屆新增社宅用途與新的住宅制度</strong>；大量成果仍待後續兌現。</p><div class="role-tags"><span>跨任期推進</span><span>儲備正式化</span><span>新增供給管線</span><span>制度創新</span></div></article>
  </div>
  <div class="role-conclusion"><span>一句話總結</span><strong>鄭文燦兩任建立了目前社宅存量與大部分早期管線；張善政則承接、推進並加入自己的下一批供給。</strong><p>因此「前任開始」不代表現任沒有貢獻；「現任完工」也不代表整案都由現任從零完成。詳細戶數與生命週期留在 K-03 查核。</p></div>
</div></div></section>

 <section class="section tint" id="performance"><div class="container"><div class="story-head performance-story-head"><div class="story-label"><div class="story-index">05｜政府表現</div><strong>做了事情之後，<br>到底做得怎麼樣？</strong></div><div class="story-copy performance-desktop-intro"><h2 class="h2">不是看「有沒有做」，而是分成<strong>執行、觸及、成果、影響、公平</strong>五個問題。</h2><p>五個指標刻意分開，避免工程推得很快，就被直接等同於市民生活結果已經改善。</p></div></div><div class="performance-mobile-summary"><div class="data-kicker">現任整體判讀</div><strong>執行不弱，但居住成果仍偏弱。</strong><div class="mobile-score-strip">${perf.map(([k,v,n])=>`<span><b>${n}</b>${k.replace('程度','').replace('實際','').replace('長期','').replace('性','')}</span>`).join('')}</div><details class="mobile-score-method"><summary>ⓘ 這五項怎麼評？</summary><div><p>把「有沒有推進政策」和「市民生活結果有沒有改善」分開看。</p><div class="performance-scale"><span>5 很強</span><span>4 良好</span><span>3 普通</span><span>2 偏弱</span><span>1 弱</span></div></div></details></div><div class="performance-guide performance-desktop-guide"><div><div class="data-kicker">閱讀方式</div><p class="muted" style="margin:0">每張卡先給你「定義＋目前評價」，點一下才展開本研究為什麼這樣評。</p></div><div class="performance-scale"><span>5 很強</span><span>4 良好</span><span>3 普通</span><span>2 偏弱</span><span>1 弱</span></div></div><div class="performance-head"><div></div><div class="compare-toggle"><button class="active" data-performance-view="current">只看現任</button><button data-performance-view="compare">三任比較</button></div></div><div id="performance-current"><div class="metric-score-grid">${perf.map(([k,v,n])=>`<article class="metric-score-card" data-score="${k}"><div class="metric-name">${k}</div><div class="metric-def">${defs[k][0]}</div><div class="rating-line"><div class="rating">${v}</div><div class="rating-number">${n}／5</div></div><div class="hint">查看評分理由 ＋</div><div class="mobile-inline-score-reason" aria-live="polite"></div></article>`).join('')}</div><div class="score-explainer" id="score-explainer"></div></div><div id="performance-compare" style="display:none"><div class="compare-intro"><div><div class="data-kicker">三任用同一把尺</div><p class="muted" style="margin:0">每格先顯示「分數＋一句原因」。想知道完整判斷依據，再點該格展開。</p></div><button class="method-note" type="button" data-open-score-method>ⓘ 這五項怎麼評？</button></div><div class="mobile-term-compare"><div class="mobile-compare-reading"><div class="data-kicker">一眼看差異</div><strong>三任執行力分數相同；差異主要出現在觸及、成果與長期影響。</strong><span>點任一分數看完整評分理由。</span></div><div class="mobile-compare-matrix"><div class="mobile-matrix-head"><span>指標</span>${termRows.map(r=>`<span>${r.term.replace('鄭文燦 ','').replace('張善政 ','')}</span>`).join('')}</div>${['執行力','觸及程度','實際成果','長期影響','公平性'].map(metric=>{const label=metric.replace('程度','').replace('實際','').replace('長期','').replace('性','');return `<div class="mobile-matrix-row"><strong>${label}</strong>${termRows.map(r=>{const item=r.scores.find(x=>x[0]===metric);return `<button type="button" class="mobile-matrix-score" data-term-score data-term="${r.term}" data-years="${r.years}" data-metric="${item[0]}" data-score-value="${item[1]}" data-summary="${item[2]}" data-detail="${item[3]}" aria-label="${r.term} ${metric} ${item[1]}分"><b>${item[1]}</b><small>/5</small></button>`}).join('')}</div>`}).join('')}</div></div><div class="term-score-table desktop-term-compare"><div class="term-score-row header"><div>任期</div><div>執行力</div><div>觸及</div><div>成果</div><div>影響</div><div>公平</div></div>${termRows.map(r=>`<div class="term-score-row"><div class="termcell"><strong>${r.term}</strong><span>${r.years}</span></div>${r.scores.map(([metric,score,summary,detail])=>`<button type="button" class="term-score-cell" data-term-score data-term="${r.term}" data-years="${r.years}" data-metric="${metric}" data-score-value="${score}" data-summary="${summary}" data-detail="${detail}"><strong>${score}／5</strong><span>${summary}</span><small>看評分理由 →</small></button>`).join('')}</div>`).join('')}</div><div class="term-score-explainer" id="term-score-explainer"><div class="term-score-placeholder"><strong>點任一格查看完整評分依據</strong><span>前任與現任使用相同規則，不因「是不是自己首創」直接加減分。</span></div></div><div class="insight"><strong>怎麼讀這張表？</strong> 同樣都是 4 分，不代表做的是同一件事。比如三任執行力都不弱，但鄭一的 4 是「建立體系」、鄭二的 4 是「把大量管線推到入住」、張的 4 則是「續推、正式化儲備基地並新增下一批供給」。<strong>分數比較的是各任真正負責的階段做得如何，不是誰最早提出。</strong></div></div><p class="source-meta"><span>評分來源：本研究依《桃園市長施政評估方法 v1.0》整理；詳細原始證據將逐項連回來源。</span><span>張善政任期截至 2026/8，屬暫定評估。</span></p></div></section>

 <section class="section dark" id="verdict"><div class="container verdict-panel"><div class="verdict-label">06｜最後判讀<strong>不是單一答案</strong></div><div class="verdict-copy"><h2 class="h2">所以，居住這一項算停滯嗎？</h2><p class="lead">如果問題是<strong>「一般家庭是否比 2022 更買得起房？」</strong>，目前答案偏向<strong>沒有</strong>；如果問題是<strong>「政府住宅支持是否完全沒動？」</strong>，答案也不是。</p><p class="verdict-note">更準確的說法是：<strong class="verdict-strong">購屋負擔比 2022 更重</strong>，但<strong class="verdict-strong">社宅供給、弱勢保障與新住宅制度仍有推進</strong>；其中一部分重要政策還停在施工或制度階段，不能提前算成已兌現成果。</p></div></div></section>`;
}

