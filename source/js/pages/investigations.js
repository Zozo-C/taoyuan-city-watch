function investigations(){
return `<div>
<section class="inv-hero"><div class="inv-wrap">
  <div class="inv-kicker">延伸調查</div>
  <h1 class="inv-title">從一個具體疑問出發，<br>把體感拆回資料驗證。</h1>
  <p class="inv-lead">13 類議題是桃園的長期體檢；延伸調查則專門處理那些更具體、跨議題、甚至正在發生中的問題。看到異常，不等於已經知道原因。</p>
</div></section>
<section><div class="inv-wrap"><div class="inv-grid">
  <a class="inv-card" href="#road-paving">
    <div class="inv-card-top"><span class="inv-card-status">持續查核中</span><span class="inv-card-date">更新｜2026.09.13</span></div>
    <div><h2>選舉前真的比較常鋪路嗎？</h2><p>最近桃園多區出現密集道路施工體感。我們把年度路平、區公所歲修、開口契約、後續擴充，以及捷運／排水工程復舊拆開，看「真的在施工」是否在選前異常集中。</p></div>
    <div class="inv-tags"><span class="inv-tag">交通與移動</span><span class="inv-tag">財政與預算</span><span class="inv-tag">政府效能</span></div>
    <div class="inv-card-link"><span>看完整調查</span><span>→</span></div>
  </a>
  <div class="inv-card inv-empty">
    <div class="inv-card-top"><span class="inv-card-status" style="background:#EEF4F8;color:#637583;border:0">下一篇</span></div>
    <div><h2>延伸調查會持續增加</h2><p>之後遇到跨越單一分類、需要獨立拆解的城市問題，就會放在這裡，而不是把 13 類主研究越塞越長。</p></div>
  </div>
</div></div></section>
</div>`}

function roadPavingInvestigation(){
return `<div>
<section class="inv-hero"><div class="inv-wrap">
  <div class="inv-breadcrumb"><a href="#investigations">延伸調查</a> ／ 道路施工與選前鋪路</div>
  <div class="inv-article-head">
    <div><div class="inv-kicker">延伸調查 01｜交通 × 預算 × 政府效能</div><h1 class="inv-title">最近桃園真的特別常修路嗎？</h1><p class="inv-lead">從「最近怎麼到處都在施工」這個體感出發，再一路查到另一個常見都市傳說：選舉前，政府是不是特別愛鋪路？</p><span class="inv-status">● 第一輪驗證完成｜有新資料將持續更新</span></div>
    <aside class="inv-answer"><small>THIS INVESTIGATION｜這篇拆成兩題</small><strong>① 現在到底哪裡正在施工？<br>② 選前真的會異常增加鋪路嗎？</strong><p>第一題看現況；第二題才看歷史比較。兩者不能混在一起，也不能看到新柏油就直接推論是選舉操作。</p></aside>
  </div>
</div></section>
<div class="inv-investigation-subnav" aria-label="延伸調查段落導覽"><div class="inner">
  <a href="#road-paving/inv-summary" data-inv-nav="inv-summary">快速結論</a>
  <a href="#road-paving/road-heatmap" data-inv-nav="road-heatmap">現在施工</a>
  <a href="#road-paving/inv-read-map" data-inv-nav="inv-read-map">先分清楚</a>
  <a href="#road-paving/annual-paving-compare" data-inv-nav="annual-paving-compare">歷任比較</a>
  <a href="#road-paving/inv-2026-signals" data-inv-nav="inv-2026-signals">張善政這任</a>
  <a href="#road-paving/same-month-paving-compare" data-inv-nav="same-month-paving-compare">非選舉年秋季</a>
  <a href="#road-paving/inv-final" data-inv-nav="inv-final">最後判讀</a>
</div></div>
<article class="inv-article"><div class="inv-wrap">

<section class="inv-section inv-summary-section" id="inv-summary" style="border-top:0;padding-top:0">
  <div class="inv-kicker">先看答案｜這一輪查核得到什麼</div>
  <h2>最近施工真的多；但歷任資料不支持「只有選舉年才修」，張善政任內路平規模則確實逐步增加。</h2>
  <div class="inv-verdict-grid" style="margin-top:18px">
    <div class="inv-verdict summary-detail-card"><div class="mark">現在的施工體感</div><div class="summary-title-row"><strong>有根據。</strong><button class="summary-detail-toggle" type="button" aria-expanded="false" aria-label="展開說明"><span class="mobile-chevron" aria-hidden="true"></span></button></div><p class="summary-detail">以 2026/09/13 為快照，目前載入 <span data-road-total>—</span> 筆施工中道路事件，分布在 <span data-road-covered>—</span>／13 個行政區。這可以支持「最近施工很多」，但不能把全部事件都算成道路鋪面工程。</p></div>
    <div class="inv-verdict summary-detail-card"><div class="mark">吳志揚</div><div class="summary-title-row"><strong>不支持「到了 2014 選舉年才開始修」。</strong><button class="summary-detail-toggle" type="button" aria-expanded="false" aria-label="展開說明"><span class="mobile-chevron" aria-hidden="true"></span></button></div><p class="summary-detail">2012 已把路平列為專案；2013 非選舉年就有約 105 萬 m²、27 條路段，而且 9 月後大規模進場。2014 選舉年約 140 萬 m²，確實更高，但不是到了選舉年才突然出現路平施工。</p></div>
    <div class="inv-verdict summary-detail-card"><div class="mark">鄭文燦</div><div class="summary-title-row"><strong>最不符合「只有選舉年才修」。</strong><button class="summary-detail-toggle" type="button" aria-expanded="false" aria-label="展開說明"><span class="mobile-chevron" aria-hidden="true"></span></button></div><p class="summary-detail">2015–2017 的年度面積都高於 2018 選舉年；2022 也不是第二任最高點。</p></div>
    <div class="inv-verdict summary-detail-card"><div class="mark">張善政</div><div class="summary-title-row"><strong>2024→2026 的確逐步增加。</strong><button class="summary-detail-toggle" type="button" aria-expanded="false" aria-label="展開說明"><span class="mobile-chevron" aria-hidden="true"></span></button></div><p class="summary-detail">較能反映本任自身年度循環的規模約 42.9→49.9→59.1 萬 m²。這是值得注意的訊號；但非選舉年的秋季同樣會集中施工，所以目前不能直接把增加解讀成選舉操作。</p></div>
  </div>
  <div class="current-caveat" style="margin-top:18px"><strong>整頁只回答一個問題：</strong>「最近真的很多施工」這個體感成立；但把它進一步解讀成「因為快選舉才開始修路」，目前證據還不夠。</div>
</section>

<section class="inv-section inv-reading-guide">
  <div class="inv-kicker">這頁怎麼讀｜不要把不同問題混在一起</div>
  <h2>先確認「最近真的很多」，再問「是不是因為選舉」。</h2>
  <div class="inv-verdict-grid" style="margin-top:18px">
    <div class="inv-verdict"><div class="mark">STEP 1｜看現在</div><strong>9/13 哪些地方正在施工？</strong><p>用 227 筆施工快照與熱力圖確認「最近施工很多」是不是有資料基礎。</p></div>
    <div class="inv-verdict"><div class="mark">STEP 2｜拉長時間</div><strong>選舉年真的特別高嗎？</strong><p>把吳志揚、鄭文燦、張善政任內的年度路平規模放在一起看，不只盯著 2026。</p></div>
    <div class="inv-verdict"><div class="mark">STEP 3｜檢查替代解釋</div><strong>秋季本來也會集中施工嗎？</strong><p>再看非選舉年的秋季案例，避免把「秋天施工多」直接當成「選舉效應」。</p></div>
  </div>
</section>

<section class="inv-section" id="road-heatmap" data-inv-mobile-accordion data-mobile-kicker="問題一｜先看現在" data-mobile-title="2026/09/13 施工中快照">
<div class="heat-shell">
  <div class="heat-head">
    <div>
      <div class="inv-kicker">問題一｜先看現在</div>
      <h2>2026/09/13 施工中快照</h2>
      <p>這裡不是把「近 6 個月所有做過的工程」加總，而是抓一個明確時間點：<strong>2026/09/13 當天仍在施工，而且開工日在 2026/03/13～09/13 之間</strong>的公開道路事件。依目前資料，共有 <strong><span data-road-total>—</span> 筆</strong>。</p>
    </div>
    <span class="heat-preview-badge">● 9/13 施工中｜<span data-road-total>—</span> 筆</span>
  </div>

  <div class="heat-type-guide">
    <strong>先看懂這兩個「官方分類」</strong>
    <p>「道路工程通報」和「一般案件」是官方道路事件系統的登錄分類，<strong>不是實際工程性質</strong>。</p>
    <div class="heat-type-grid">
      <div class="heat-type-item"><b>道路工程通報</b><span>以道路工程類別登錄，可能是路平／刨鋪，也可能是人行道、橋梁、道路設施等工程。</span></div>
      <div class="heat-type-item"><b>一般案件</b><span>其他以一般案件登錄的道路施工，可能包含管線、排水或其他工程；只看分類名稱，還不知道實際在做什麼。</span></div>
    </div>
    <small>要判斷「實際在做什麼」，仍要看工程名稱與施工內容。兩種分類都不能直接當成「選前鋪路」或可疑訊號。</small>
  </div>

  <div class="heat-controls" aria-label="依官方分類篩選施工案件">
    <div class="heat-control-group" data-heat-type>
      <button class="heat-chip is-active" data-heat-type-value="all">全部</button>
      <button class="heat-chip" data-heat-type-value="road">道路工程通報</button>
      <button class="heat-chip" data-heat-type-value="general">一般案件</button>
      <button class="heat-chip" data-heat-type-value="emergency">搶修案件</button>
    </div>
    <span class="heat-filter-note">篩選只改變右側完整清單；地圖數字永遠顯示該行政區的全部案件。</span>
  </div>

  <div class="heat-grid">
    <div class="heat-map-card" aria-label="桃園市 2026 年 9 月 13 日施工中道路事件分布">
      <div class="heat-map-stage">
        <img class="heat-map-base" alt="桃園市行政區空白地圖" src="https://upload.wikimedia.org/wikipedia/commons/1/14/Map_of_TaoyuanCity_blank.svg">
        <div id="heat-spots"></div>
      </div>
      <div class="heat-map-note">底圖：Wikimedia Commons「Map of TaoyuanCity blank.svg」（CC BY-SA 4.0）。數字是依這次篩選條件，在 9/13 當天仍施工中的公開道路事件；不是全年施工量，也不能只靠顏色推論與選舉有關。</div>
    </div>

    <aside class="heat-side" id="heat-side">
      <div class="heat-side-kicker">點一個行政區看完整清單</div>
      <h3 id="heat-side-title">桃園全市</h3>
      <span class="heat-read" id="heat-side-read">正在載入道路施工資料…</span>
      <div class="heat-data-state" id="heat-data-state"><strong>資料讀取中。</strong><br>行政區總數與案件清單會由同一份道路施工資料自動計算。</div>
      <div class="heat-mini-grid">
        <div class="heat-mini"><span id="heat-label-all">總筆數</span><strong id="heat-metric-all">—</strong></div>
        <div class="heat-mini"><span id="heat-label-paving">有紀錄行政區</span><strong id="heat-metric-paving">—</strong></div>
        <div class="heat-mini"><span id="heat-label-utility">資料快照</span><strong id="heat-metric-utility">—</strong></div>
        <div class="heat-mini"><span id="heat-label-restoration">目前顯示</span><strong id="heat-metric-restoration">—</strong></div>
      </div>
      <div class="current-event-list" id="heat-case-list"></div>
      <div class="heat-side-foot">「一般案件」與「道路工程通報」只是官方公告的案件分類，不等於實際工程內容。被列為「道路工程通報」，不代表就是道路刨鋪，也不代表與選舉有關；仍要看工程內容才能判斷。</div>
    </aside>
  </div>

  <div class="heat-legend" id="heat-legend">
    <span>各區在本次快照中的相對多寡</span><span>較少</span><span class="heat-legend-scale" aria-hidden="true"></span><span>較多</span>
  </div>

  <div class="heat-warning"><strong>這張圖先回答「9/13 當天哪裡正在施工」。</strong>目前共載入 <span data-road-total>—</span> 筆。地圖中的「道路工程通報」只是官方案件分類：它可能是路平，也可能是人行道、橋梁、道路設施等工程，不能直接當成「選前鋪路」或可疑案件。</div>
</div>
</section>

<section class="inv-section" id="inv-read-map" data-inv-mobile-accordion data-mobile-kicker="先分清楚" data-mobile-title="施工很多，不等於都在鋪路"><div class="inv-kicker">先分清楚｜這是整題最容易誤會的地方</div><h2>施工很多，不等於全部都是「選前鋪路」。</h2>
<p class="inv-section-intro">9/13 的 227 筆資料是在回答「哪裡有施工」。但道路事件裡可能包含管線、排水、人行道、橋梁、道路設施，也可能是路平或刨鋪。因此要談「選前鋪路」，必須再把真正的道路鋪面工程分出來。</p>
<div class="inv-verdict-grid" style="margin-top:18px">
  <div class="inv-verdict"><div class="mark">可以直接回答</div><strong>最近施工多不多、集中在哪裡？</strong><p>可以。熱力圖就是拿來回答這件事。</p></div>
  <div class="inv-verdict"><div class="mark">不能直接回答</div><strong>這 227 筆是不是都算政府在鋪路？</strong><p>不行。「一般案件／道路工程通報」只是官方登記分類；「道路工程通報」不等於道路刨鋪，也不代表與選舉有關。</p></div>
  <div class="inv-verdict"><div class="mark">要判斷選舉效應</div><strong>還要看真正路平工程的歷年規模。</strong><p>所以接下來才把時間拉長，比較吳、鄭、張任內的年度資料。</p></div>
</div>
<details class="inv-deep-dive"><summary>想看更深｜研究上怎麼區分「施工」與「選前鋪路」？</summary><div class="inv-deep-content">
  <p><strong>政府案件類型不是工程性質。</strong>「一般案件」可能是管線或排水；「道路工程通報」可能是路平、人行道、橋梁或其他道路工程。它只是分類，不是「選舉前可疑施工」的標記。</p>
  <p><strong>市民真正有體感的是進場施工。</strong>規劃、提報、招標時通常看不到工程；派工、開挖、刨除舊柏油、重鋪時才會形成「最近一直在修路」的感覺。</p>
  <p><strong>因此本研究只把道路歲修、路平、路面改善與實際刨鋪視為核心。</strong>捷運、排水、地下管線後的道路復舊則另外看，不因為最後鋪了新柏油就全部算成選前路平。</p>
</div></details>
</section>





<section class="inv-section" id="annual-paving-compare" data-inv-mobile-accordion data-mobile-kicker="先看長期" data-mobile-title="2012–2026：每年到底鋪了多少？"><div class="inv-kicker">先看長期｜面積是主指標，條數只是輔助</div><h2>2012–2026：歷任市長每年的路平規模，選舉年真的比較高嗎？</h2><p class="inv-section-intro">吳志揚的資料再往前挖後，可以至少從2012確認路平專案已被正式列管；2013則已找到年度規模。先不猜動機，把能確認的年度資料攤開，再問：<strong>選舉年全年真的比較常鋪路嗎？</strong> 主指標仍以面積為主，因為「1條短路」和「1條長路」都算1條，用件數很容易失真。</p>
<div class="compare-shell">
  <div class="compare-head"><div><h3>先看整年：每年到底鋪了多少？</h3><p>地方選舉年為 2014、2018、2022、2026。各年度官方文件有「完成／預計／錄案」等不同狀態，因此這張表主要用來看長期變化；不能把每一年的數字都當成同一種算法算出的「已完工面積」。</p></div><span class="compare-status">2012–2026｜以面積為主</span></div>
  <div class="paving-data-wrap"><table class="paving-data-table"><thead><tr><th>年份</th><th>市長</th><th>性質</th><th>面積｜主指標</th><th>條數／長度｜輔助</th><th>資料狀態／怎麼解讀</th></tr></thead><tbody>
    <tr><td><strong>2012</strong></td><td>吳志揚</td><td>非地方選舉年</td><td class="pending">尚未找到可直接和其他年份比較的年度面積</td><td>—</td><td>桃園縣政府已正式召開「道路路平專案報告」，並設定1年內讓路平抱怨量減半的目標。可確認政策已在運作，但目前不硬補年度面積。</td></tr>
    <tr><td><strong>2013</strong></td><td>吳志揚</td><td>非地方選舉年</td><td>約 1,050,000 m²</td><td>27 條｜65 km</td><td><strong>重要反例：</strong>公開資料寫明9月起全面啟動，除1條跨到2014年1月外，其餘預計年底前完成。表示「9月後密集施工」在非選舉年就已發生。</td></tr>
    <tr><td><strong>2014</strong></td><td>吳志揚</td><td>地方選舉年</td><td class="verified">約 1,400,000 m²</td><td>118 km</td><td>官方後續工作報告列103年度專案性路面改善約140萬 m²。選舉年確實高於目前找到的2013規模，但2013本身已是大規模且秋季集中施工，不能說2014才開始修。</td></tr>
    <tr><td><strong>2015</strong></td><td>鄭文燦</td><td>非地方選舉年</td><td class="verified">1,354,000 m²</td><td>33 條</td><td><strong>跨任期承接年。</strong> 路平制度原則上於前一年提報，因此部分路段可能在 2014｜吳志揚任內已被盤點／提報；施工與完工則在鄭任。</td></tr>
    <tr><td><strong>2016</strong></td><td>鄭文燦</td><td>非地方選舉年</td><td class="verified">1,305,665 m²</td><td>38 條</td><td>官方年度專案性路面改善規模。</td></tr>
    <tr><td><strong>2017</strong></td><td>鄭文燦</td><td>非地方選舉年</td><td class="verified">1,210,966 m²</td><td>53 條</td><td>官方列 106 年度已完成。</td></tr>
    <tr><td><strong>2018</strong></td><td>鄭文燦</td><td>地方選舉年</td><td class="verified">835,289 m²</td><td>51 條</td><td>官方列「已完成」。面積反而低於 2015–2017。</td></tr>
    <tr><td><strong>2019</strong></td><td>鄭文燦</td><td>非地方選舉年</td><td>724,884 m²</td><td>35 條</td><td class="pending">官方工作報告列年度預計規模；當時仍有完工、施工中與設計中案件。</td></tr>
    <tr><td><strong>2020</strong></td><td>鄭文燦</td><td>非地方選舉年</td><td>約 500,000 m²</td><td>40 條</td><td>年度辦理 40 條；報告時 39 條已完工、1 條施工中。</td></tr>
    <tr><td><strong>2021</strong></td><td>鄭文燦</td><td>非地方選舉年</td><td>832,820 m²*</td><td>27 條</td><td class="pending">25 條已完工、2 條施工中；面積欄含官方「路平及道路坑洞改善面積」，和其他年份只算「純路平」的方式不完全一樣。</td></tr>
    <tr><td><strong>2022</strong></td><td>鄭文燦</td><td>地方選舉年</td><td>679,170 m²</td><td>24 條</td><td class="pending">官方列年度持續辦理／預計改善規模；不是第二任內最高的一年。</td></tr>
    <tr><td><strong>2023</strong></td><td>張善政</td><td>非地方選舉年</td><td>727,336 m²</td><td>28 條</td><td class="pending"><strong>跨任期承接年。</strong> 年初官方列預計 28 條／727,336 m²；依前一年提報制度，其中部分路段可能源自 2022｜鄭文燦任內。後續報告另列已辦理 16 條／284,753 m²，故這列採「年度規模」而非完工量。</td></tr>
    <tr><td><strong>2024</strong></td><td>張善政</td><td>非地方選舉年</td><td>428,884 m²</td><td>14 條</td><td class="pending">官方年中列「持續辦理／預計改善」規模；用來看年度規劃，不當成年底完成量。</td></tr>
    <tr><td><strong>2025</strong></td><td>張善政</td><td>非地方選舉年</td><td>499,153 m²</td><td>13 條</td><td>官方列「錄案施作」；部分路段跨到 2026 完成。</td></tr>
    <tr><td><strong>2026</strong></td><td>張善政</td><td>地方選舉年</td><td>約 591,409 m²</td><td>35 條</td><td class="pending">目前仍在進行中；為最新錄案規模，尚不是年底完成量。就目前數字看，確實高於 2024、2025，但低於 2023 年初年度規模。</td></tr>
  </tbody></table></div>
  <div class="inv-method-note" style="margin-top:16px"><strong>跨任期為什麼要標？</strong> 桃園養工處說明，路平路段原則上會在<strong>前一年度先提報、評估</strong>，當年度才陸續派工。因此 2015 與 2023 不能簡化成「新市長一上任就自己決定了這些路」。這不影響「哪一年真的施工」，但會影響「誰決定要修」的歸因。</div>
  <div class="compare-note"><strong>把歷任資料放在一起，會看到三種不同型態：</strong><br><strong>吳志揚：</strong>2012 已確認路平專案正式運作；2013 非選舉年約 105 萬 m²，9 月後就有大規模施工。2014 選舉年約 140 萬 m²確實更高，但<strong>不能說是到了選舉年才開始修路</strong>。<br><strong>鄭文燦：</strong>2015–2017 都在 121–135 萬 m²左右，2018 選舉年反而降到約 83.5 萬；第二任的 2022 也不是任內高點。<strong>這是最明顯不符合「只有選舉年才修」的資料。</strong><br><strong>張善政：</strong>2023 是跨任期承接年；若看較能反映本任自身年度循環的 2024→2025→2026，年度規模約 42.9→49.9→59.1 萬 m²，確實呈上升。<strong>所以張這任值得多看一眼，但「增加」本身仍不是選舉動機的證明。</strong></div>
</div></section>

<section class="inv-section" id="inv-2026-signals" data-inv-mobile-accordion data-mobile-kicker="再看張善政這任" data-mobile-title="2024→2026 的上升，該怎麼解讀？">
<div class="inv-kicker">再看張善政這任｜這是目前最值得注意的地方</div>
<h2>2024→2026 的路平規模確實逐步增加。</h2>
<p class="inv-section-intro">如果只看較能反映張善政本任自身年度循環的 2024、2025、2026，路平規模約為 <strong>42.9 → 49.9 → 59.1 萬 m²</strong>。所以「越接近 2026，年度規模變大」這件事是真的；問題只是，這能不能直接解讀成選舉效應？</p>
<div class="paving-data-summary">
  <div class="paving-data-card"><small>2024｜非選舉年</small><strong>約 42.9 萬 m²</strong><span>較能視為張任自身年度循環的起點。</span></div>
  <div class="paving-data-card"><small>2025｜非選舉年</small><strong>約 49.9 萬 m²</strong><span>年度路平規模增加。</span></div>
  <div class="paving-data-card"><small>2026｜地方選舉年</small><strong>約 59.1 萬 m²</strong><span>目前錄案規模再增加，但年度尚未結束，也不是年底完成量。</span></div>
</div>
<div class="compare-note"><strong>這裡可以下的結論只有一層：</strong>張善政任內的年度路平規模確實逐步增加，值得注意；但要把它進一步解讀成「為了選舉」，還必須排除另一種可能——<strong>秋季本來就常有工程集中進場或完工。</strong>所以下一段直接看非選舉年的秋季。</div>
<details class="inv-deep-dive"><summary>想看更深｜2026 路平規模變大，實際施工看得到嗎？</summary><div class="inv-deep-content">
<div class="inv-method-note" style="margin-top:18px"><strong>這一段是在接著驗證上面的 42.9 → 49.9 → 59.1 萬 m²。</strong><br>年度錄案規模變大，只能證明「今年規劃／可執行的路平量變多」，不代表這些工程都集中在選舉前施工。所以這裡再看兩件事：<strong>契約是不是早就形成</strong>，以及 <strong>9/13 當天實際有哪些道路施工</strong>。這是在確認年度數字增加，有沒有真的反映到今年秋季的施工現況。</div>
<div class="inv-kicker" style="margin-top:26px">A｜先看契約：這些工程是早就準備，還是選前才新增？</div>
<div class="inv-case-grid">
  <div class="inv-case">
    <div class="place">蘆竹區</div>
    <span class="case-signal-badge watch">契約面值得追</span>
    <h3>年度歲修之外，年中又出現第二期</h3>
    <div class="big">約 7,209 萬</div>
    <p>2026 年道路歲修／坑洞養護可執行規模，約為年初契約 4,505 萬，再加上年中第二期約 2,704 萬。</p>
    <div class="watch">怎麼讀｜契約量能增加，但不能直接當成已施工量</div>
  </div>
  <div class="inv-case">
    <div class="place">楊梅區</div>
    <span class="case-signal-badge watch">契約面值得追</span>
    <h3>年度契約擴充，再加一筆專案改善</h3>
    <div class="big">約 8,976 萬</div>
    <p>原年度坑洞／路面改善契約擴充至約 4,736 萬；另 6 月新增約 4,240 萬專案道路改善。這代表可執行量能增加，不代表已全部施工。</p>
    <div class="watch">怎麼讀｜契約量能增加，仍要和實際施工分開看</div>
  </div>
  <div class="inv-case">
    <div class="place">中壢區</div>
    <h3>契約形成得早，目前較像年度常態</h3>
    <div class="big">約 6,424 萬</div>
    <p>2026 年度道路鋪面養護契約很早就進入採購，不是 9 月才突然形成；單看契約形成時間，比較不像選前才臨時新增。</p>
    <div class="watch" style="color:#526B7D">怎麼讀｜形成時間較早，較不像選前才臨時新增</div>
  </div>
</div>

<div class="inv-kicker" style="margin-top:34px">B｜再看實際施工：9/13 當天有哪些道路事件正在進行？</div>
<p class="inv-section-intro" style="margin-top:8px">這一步是在確認：前面看到的年度規模與契約量能，有沒有真的反映在 9/13 的施工狀況。227 筆資料只看當天仍在施工的公開道路事件，因此能回答「當天哪些地方正在施工」，但不能直接把所有事件都算成路平。</p>
<div class="inv-method-note" style="margin:0 0 16px"><strong>下面的數字怎麼讀？</strong> 先看該區 9/13 當天的施工中事件總數，再拆成官方的「道路工程通報」與「一般案件」。<strong>這兩種都只是官方登錄分類，不代表實際工程性質，也不能直接判斷是否與選舉有關。</strong></div>
<div class="paving-data-summary">
  <div class="paving-data-card">
    <small>龍潭區｜施工快照較明顯的道路訊號</small>
    <strong>施工中事件 13 筆</strong>
    <span><b>官方分類：道路工程通報 12｜一般案件 1</b></span>
    <span>其中「大順路（桃66，中正路－民生路）路平專案改善工程」名稱已明確寫出路平；另有高原路、桃69中原路等多筆道路工程在 9 月上旬進場。這是 9/13 快照中較明顯的道路施工訊號，但仍不能直接推論選舉動機。</span>
  </div>
  <div class="paving-data-card">
    <small>蘆竹區｜契約與現場都有訊號</small>
    <strong>施工中事件 8 筆</strong>
    <span><b>官方分類：道路工程通報 3｜一般案件 5</b></span>
    <span>包含山林路二段全路幅、台4線示範道路工程與人行安全計畫。契約與現場同時有訊號，但不能只因都發生在蘆竹，就直接認定彼此是同一批工程。</span>
  </div>
  <div class="paving-data-card">
    <small>楊梅區｜契約量能大，但快照未見明顯鋪面集中</small>
    <strong>施工中事件 5 筆</strong>
    <span><b>官方分類：道路工程通報 1｜一般案件 4</b></span>
    <span>唯一一筆道路工程通報是「寬頻管道路基改善」，其餘為一般案件。至少在 9/13 這個時間點，還看不到和 8,976 萬契約量能相對應的明確道路刨鋪集中。</span>
  </div>
  <div class="paving-data-card">
    <small>中壢區｜施工紀錄最多，但不等於鋪路最多</small>
    <strong>施工中事件 54 筆</strong>
    <span><b>官方分類：道路工程通報 5｜一般案件 49</b></span>
    <span>道路工程通報裡包含中原陸橋橋梁修繕、寬頻主管道等，不能把 54 筆全部當成路平。現況更支持「施工事件很多」，而不是「54 筆都在鋪柏油」。</span>
  </div>
</div>

<div class="inv-method-note" style="margin-top:16px"><strong>所以這段和上面的關係是：</strong>42.9 → 49.9 → 59.1 萬 m²告訴我們「年度規模確實增加」；契約與 9/13 快照則是在確認「這些增加有沒有真的反映在今年秋季的施工現況」。目前可以看到部分地區有道路施工訊號，但還不足以把年度增加直接等同於選舉操作。</div>
</div></details>
</section>

<section class="inv-section" id="same-month-paving-compare" data-inv-mobile-accordion data-mobile-kicker="再看季節" data-mobile-title="不是選舉年，秋季也會集中施工嗎？"><div class="inv-kicker">最後再驗證一件事｜秋季集中是不是只有選舉年才有？</div><h2>不是選舉年，秋季也會集中施工嗎？</h2><p class="inv-section-intro">會。這裡不是要證明「秋季一定是固定施工旺季」，而是排除一個太快的推論：<strong>只要 9 月施工很多，就一定是因為快選舉。</strong>目前在吳志揚、鄭文燦、張善政任內，都能找到非選舉年秋季大量施工或完工的例子。</p>
<div class="compare-shell">
  <div class="compare-head"><div><h3>三個非選舉年的秋季訊號</h3><p>這裡不追求把每一年都補到同一種逐案資料，而是確認一件比較單純的事：<strong>非選舉年，秋季是否也會出現大量道路施工／完工？答案是會。</strong></p></div><span class="compare-status">用來判斷季節性，不判斷動機</span></div>
  <div class="paving-data-summary">
    <div class="paving-data-card"><small>2013｜吳志揚｜非選舉年</small><strong>9 月全面啟動路平</strong><span>年度 27 條、約 105 萬 m²；公開資料指出多數路段預計年底前完成。非選舉年也能看到秋季大規模進場。</span></div>
    <div class="paving-data-card"><small>2020｜鄭文燦｜非選舉年</small><strong>13 件｜251,127 m²</strong><span>9–11 月實際刨鋪／完工約占當年路平總面積的一半，秋季集中很明顯。</span></div>
    <div class="paving-data-card"><small>2025｜張善政｜非選舉年</small><strong>7 件｜130,447 m²</strong><span>13 條年度路平中有 7 條在 9–11 月完工；秋季集中同樣不是 2026 選舉年才出現。</span></div>
  </div>
  <div class="compare-note"><strong>這段資料要回答的不是「誰比較會修路」。</strong><br>它只用來排除一個太快的推論：看到 2026 年 9 月施工很多，不能立刻判定是因為選舉。因為在吳志揚、鄭文燦、張善政任內的非選舉年，都已經能看到秋季集中施工的例子。</div>
  <div class="inv-method-note" style="margin-top:16px"><strong>和 9/13 的 227 筆快照分開讀：</strong>熱力圖回答「現在施工在哪裡」；這裡回答「秋季施工多是不是選舉年才會發生」。兩種資料不直接相加，也不拿事件筆數和刨鋪面積互相比大小。</div>
</div></section>

<section class="inv-section" id="inv-final" data-inv-mobile-accordion data-mobile-kicker="目前結論" data-mobile-title="所以，選前真的比較常修路嗎？"><div class="inv-kicker">目前結論</div><h2>所以，選前真的比較常修路嗎？</h2>
<table class="inv-check-table"><tbody>
<tr><td>2026 選前桃園現在真的很多施工嗎？</td><td>🟢 是。9/13 快照共有 227 筆施工中道路事件，11／13 個行政區有紀錄；這可以支持「最近施工很多」的體感。</td></tr>
<tr><td>227 筆都可以算成「選前鋪路」嗎？</td><td>⚪ 不行。道路事件裡還包含管線、人行道、排水、橋梁、道路設施等工程；官方案件類型也不等於最終工程性質。</td></tr>
<tr><td>吳志揚任內支持「到了選舉才修」嗎？</td><td>⚪ 目前不支持。2012 已正式推動路平專案；2013 非選舉年約 105 萬 m²，而且 9 月後就有大規模施工。2014 選舉年雖然更高，但不能說是到選舉才開始修。</td></tr>
<tr><td>鄭文燦任內支持「只有選舉年才修」嗎？</td><td>⚪ 不支持。2015–2017 的年度鋪面面積都高於 2018 選舉年；2022 也不是第二任最高點。</td></tr>
<tr><td>張善政任內有沒有越接近 2026 規模越大？</td><td>🟡 有。較能反映本任自身年度循環的 2024→2025→2026，路平規模約 42.9→49.9→59.1 萬 m²，呈逐步增加；這是值得注意的訊號，但不能單獨證明選舉動機。</td></tr>
<tr><td>所以「快選舉了才施工」成立嗎？</td><td>🟡 目前證據不足。非選舉年的秋季也會出現大量施工／完工，因此「秋季施工旺季」至少是同樣需要考慮的解釋。</td></tr>
</tbody></table>
<div class="current-caveat" style="margin-top:18px"><strong>看完整頁後，可以停在這個答案：</strong>市民感受到的「最近真的很多施工」有資料支持；但把它再往前推成「因為要選舉了，所以政府才突然開始修路」，目前證據還不夠。<strong>吳志揚、鄭文燦任內都沒有出現「只有選舉年才大量修路」的一致型態；張善政任內則確實可見 2024→2026 年度路平規模逐步增加。</strong>所以張這任可以標記為值得注意的訊號，但不能直接當成選舉因果。</div>
</section>

<section class="inv-section" data-inv-mobile-accordion data-mobile-kicker="資料來源" data-mobile-title="主要查核來源"><h2>主要查核來源</h2><div class="inv-source-list">
<a href="https://oram.tycg.gov.tw/cp.aspx?n=9226" target="_blank" rel="noopener noreferrer">桃園市政府養護工程處｜路平專案流程<small>確認道路需求提報、年度派工及施工流程；用來區分「規劃」與「真正施工」。</small></a>
<a href="https://gazette.tycg.gov.tw/TYBulletin/Home/ViewMain/216" target="_blank" rel="noopener noreferrer">桃園縣政府公報｜2012 路平專案報告<small>確認吳志揚任內在2012已把路平列為跨機關專案，並設定1年內讓路平抱怨量減半的目標。</small></a>
<a href="https://www.mygonews.com/news/detail/news_id/106837" target="_blank" rel="noopener noreferrer">2013 路平專案公開資訊｜27條、65公里、約105萬 m²<small>報導引用桃園縣政府工務局資料；9月全面啟動，多數路段預計年底前完成。作為非選舉年秋季施工的重要基準。</small></a>
<a href="https://ws.tycg.gov.tw/Download.ashx?icon=..pdf&n=5bel5YuZ5bGALeahg%2BWckuW4guitsOacg%2BesrDHlsYbnrKwx5qyh6K2w5pyD5bel5L2c5aCx5ZGKLnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvMS9SZWxGaWxlLzc5MjEvMjg3OTI2L%2BW3peWLmeWxgC3moYPlnJLluILorbDmnIPnrKwx5bGG56ysMeasoeitsOacg%2BW3peS9nOWgseWRii5wZGY%3D" target="_blank" rel="noopener noreferrer">桃園縣／市議會工務工作報告｜2014 路面更新<small>103 年度專案性路面更新 118 公里、約 140 萬 m²；作為吳志揚選舉年基準。</small></a>
<a href="https://www.tycg.gov.tw/News_Content.aspx?n=95&s=288051" target="_blank" rel="noopener noreferrer">桃園市政府｜市長施政報告（2015–2016 路平）<small>確認 2015 年 33 條全數完成，並說明 2016 年度路平持續推進。</small></a>
<a href="https://ws.tycg.gov.tw/Download.ashx?n=6K2w5pyDMS005bel5L2c5aCx5ZGKKDEwNS45LjUp5bGA6ZW35a6a56i%2F54mILnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvMS9SZWxGaWxlLzc5MjEvMjg4MDM4L%2BitsOacgzEtNOW3peS9nOWgseWRiigxMDUuOS41KeWxgOmVt%2BWumueov%2BeJiC5wZGY%3D" target="_blank" rel="noopener noreferrer">桃園市議會第1屆第4次定期會｜工務局工作報告<small>2016 年 38 條、1,305,665 m²；並說明路平前一年度先列路段、規劃設計的作法。</small></a>
<a href="https://ws.tycg.gov.tw/Download.ashx?n=5qGD5ZyS5biC6K2w5pyD56ys5LiA5bGG56ysN%2BasoeWumuacn%2Bacgy3lt6Xli5nlsYAucGRm&u=LzAwMS9VcGxvYWQvMS9SZWxGaWxlLzc5MjEvMjg4MTI3L%2Bahg%2BWckuW4guitsOacg%2BesrOS4gOWxhuesrDfmrKHlrprmnJ%2FmnIMt5bel5YuZ5bGALnBkZg%3D%3D" target="_blank" rel="noopener noreferrer">桃園市議會工務局工作報告｜2017–2018 路平<small>2017 已完成 53 條、1,210,966 m²；並列 2018 年度規模。</small></a>
<a href="https://ws.tycg.gov.tw/Download.ashx?icon=..pdf&n=56ysMeasoeWumuacn%2Bacg%2BW3peWLmeWxgOW3peS9nOWgseWRii5wZGY%3D&u=LzAwMS9VcGxvYWQvMS9SZWxGaWxlLzc5MjEvNjQyNDgzL%2BesrDHmrKHlrprmnJ%2FmnIPlt6Xli5nlsYDlt6XkvZzloLHlkYoucGRm" target="_blank" rel="noopener noreferrer">桃園市議會工務局工作報告｜2023 年度路平規模<small>112 年持續辦理 28 條、預計 727,336 m²；2023 為跨任期承接年，需搭配前一年提報制度解讀。</small></a>
<a href="https://ws.tycg.gov.tw/Download.ashx?icon=..pdf&n=5bel5YuZ5bGA5bel5L2c5aCx5ZGKLnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvMS9SZWxGaWxlLzc5MjEvMjg4MjE4L%2BW3peWLmeWxgOW3peS9nOWgseWRii5wZGY%3D" target="_blank" rel="noopener noreferrer">桃園市議會第2屆第1次定期會｜工務局工作報告<small>2018 已完成 51 條、835,289 m²；並列 2019 年度規模。</small></a>
<a href="https://ws.tycg.gov.tw/Download.ashx?icon=..pdf&n=5qGD5ZyS5biC6K2w5pyD56ysMuWxhuesrDXmrKHlrprmnJ%2FmnIPluILplbfmlr3mlL%2FloLHlkYoucGRm&u=LzAwMS9VcGxvYWQvMS9SZWxGaWxlLzc5MjEvMjg4Mzk1L%2Bahg%2BWckuW4guitsOacg%2BesrDLlsYbnrKw15qyh5a6a5pyf5pyD5biC6ZW35pa95pS%2F5aCx5ZGKLnBkZg%3D%3D" target="_blank" rel="noopener noreferrer">桃園市議會第2屆第5次定期會｜工務局工作報告<small>2020 年辦理 40 條、約 50 萬 m²，並附逐案刨鋪完成日期。</small></a>
<a href="https://ws.tycg.gov.tw/Download.ashx?icon=..pdf&n=5qGD5ZyS5biC6K2w5pyD56ysMuWxhuesrDfmrKHlrprmnJ%2FmnIPluILplbfmlr3mlL%2FloLHlkYoucGRm&u=LzAwMS9VcGxvYWQvMS9SZWxGaWxlLzc5MjEvMjg4NDU5L%2Bahg%2BWckuW4guitsOacg%2BesrDLlsYbnrKw35qyh5a6a5pyf5pyD5biC6ZW35pa95pS%2F5aCx5ZGKLnBkZg%3D%3D" target="_blank" rel="noopener noreferrer">桃園市議會第2屆第7次定期會｜工務局工作報告<small>2021 年 27 條（25 完工、2 施工中）；2022 年持續辦理 24 條、679,170 m²。</small></a>
<a href="https://ws.tycg.gov.tw/Download.ashx?icon=.pdf&n=56ysM%2BWxhuesrDTmrKHlrprmnJ%2FmnIPluILplbfmlr3mlL%2FloLHlkYrlhaflrrnlrprnqL8ucGRm&u=LzAwMS9VcGxvYWQvMS9yZWxmaWxlLzc5MjEvMTM1OTU4Ny9lYjUyZDU0NC1kNmE2LTQzM2QtYWRkNC1mMjEzZTMwOGNjNTkucGRm" target="_blank" rel="noopener noreferrer">桃園市議會第3屆第4次定期會｜工務局工作報告<small>2024 年度路平路段與面積；後續報告補列實際完成 27 條、408,623 m²。</small></a>
<a href="https://ws.tycg.gov.tw/Download.ashx?icon=.pdf&n=56ysM%2BWxhuesrDfmrKHlrprmnJ%2FmnIPlt6Xli5nlsYDlt6XkvZzloLHlkYoucGRm&u=LzAwMS9VcGxvYWQvMS9yZWxmaWxlLzc5MjEvMTYxMDQxNy9mYzQxMjFjYy0zOGZlLTQ1MGQtOTFlMS02OWQzYmNkOGE2YTQucGRm" target="_blank" rel="noopener noreferrer">桃園市議會第3屆第7次定期會｜工務局工作報告<small>2025 年錄案 13 條、499,153 m²，並附各路段辦理情形。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=1009962" target="_blank" rel="noopener noreferrer">桃園市政府｜蘆竹南工路雨水下水道工程<small>確認南工路屬既有排水工程生命週期，不應直接當成選前新增路平。</small></a>
<a href="https://ezbid.tw/detail/3.80.56/115-12" target="_blank" rel="noopener noreferrer">蘆竹區道路歲修及路面坑洞機動養護工程（第二期）<small>查核 2026 年中新增第二期道路養護採購。</small></a>
<a href="https://ezbid.tw/detail/3.80.55/YM-115011" target="_blank" rel="noopener noreferrer">楊梅區預約式專案道路改善工程<small>查核 2026 年 6 月新增的專案道路改善契約。</small></a>
</div></section>
</div></article>
</div>`}

