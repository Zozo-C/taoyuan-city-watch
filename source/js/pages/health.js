function health(){
const life = [
  {
    no:'10-01', title:'醫療人力', q:'人口一直增加，醫療人力真的有跟上嗎？',
    a:'整體來看有增加，而且人力密度也提高。開（執）業醫事人員從 2010｜吳志揚 20,361 人增加到 2024｜張善政 32,037 人；但人力增加不代表病床、急診與各區可近性同步改善。',
    facts:['2010｜吳志揚：20,361 人｜約 101.7／萬人','2018｜鄭文燦：26,774 人｜約 120.6／萬人','2024｜張善政：32,037 人｜約 137.0／萬人'],
    rows:[
      ['2010–2014｜吳志揚','醫事人員總數與人口比均增加，代表升格前醫療人力基底本來就在成長。'],
      ['2014–2022｜鄭文燦','醫事人員由 23,007 增至 30,569，人力密度持續改善。'],
      ['2022–2026｜張善政','目前完整年度資料到 2024：32,037 人，密度續升；2025–2026 不用零碎月份硬接完整年度序列。']
    ]
  },
  {
    no:'10-02', title:'病床與急重症', q:'真的需要住院或急救時，有床、有能力接得住嗎？',
    a:'這一題比人力弱。審計資料顯示，截至 2025/2，桃園急性一般病床許可 8,336 床，實際開放 6,566 床，仍有 1,770 床尚未開放；問題不只在核准多少床，也在醫護人力與病房條件能不能讓床位真正投入使用。',
    facts:['2025/2｜急性一般病床：許可 8,336 床','實際開放 6,566 床｜約 78.77%','尚未開放 1,770 床｜主要受病房整建與醫護人力不足影響'],
    rows:[
      ['2014–2022｜鄭文燦','衛福部桃園醫院 2017 成為重度級急救責任醫院，是急重症能力的重要增加，但屬中央評定＋醫院能力共同成果。'],
      ['2022–2026｜張善政','2025 市府因急診壅塞召集 11 家急救責任醫院研商與監測；目前仍不足以證明壅塞已被結構性解決。']
    ]
  },
  {
    no:'10-03', title:'區域差距', q:'住在不同區域，看病方便程度真的差很多嗎？',
    a:'差距很明顯。審計以 2024 年底人口除以 2023 年底執業西醫師人數估算，觀音平均 1 名西醫師服務 4,742 人，龜山約 101 人；大溪、八德、復興等區也明顯高於全市平均。',
    facts:['全市平均：約 515 人／1名西醫師','龜山：約 101 人','觀音：約 4,742 人'],
    rows:[
      ['長期結構問題','醫療資源集中並非單一任期才出現，不能只看全市平均。'],
      ['2022–2026｜張善政','復興區洗腎中心 2025 正式提供血液透析，是已落地的偏鄉改善；但全市區域落差仍大。']
    ]
  },
  {
    no:'10-04', title:'癌症預防', q:'癌症能不能更早被發現？桃園的預防醫學是怎麼累積的？',
    a:'這條線不是 2023 才開始。鄭文燦任內已把四癌篩檢做成大規模社區服務；張善政任內再針對中央既有肺癌公費制度做地方擴大。兩者應放在同一條跨任期累積線上看。',
    facts:['2017｜鄭文燦：四癌篩檢 435,301 人次','2017｜發現 3,213 人癌前病變、793 人確診癌症','2023–2026｜張善政：擴大肺癌篩檢累計完成 68,100 人'],
    rows:[
      ['鄭1｜2014–2018','2017 四癌篩檢達 43.5 萬人次；大腸癌首次篩檢目標達成率當年為全國第一。'],
      ['鄭2｜2018–2022','2020 四癌篩檢仍有 372,931 人次，並追蹤 15,425 名陽性個案；疫情前後持續維持大規模癌篩服務。'],
      ['張1｜2022–2026','中央 2022 已開始公費 LDCT；桃園自 2023/3 再擴大到更多地方高風險族群。到 2026/5 完成 68,100 人，確診 381 人，其中 349 人為早期肺癌。']
    ]
  },
  {
    no:'10-05', title:'孕前到產後', q:'從準備懷孕、懷孕到生產後，桃園有沒有一路把人接住？',
    a:'有一條很清楚的跨任期累積：鄭1先建立地方孕前／孕期補助，鄭2延伸到高風險孕產婦追蹤；張任內再把服務擴到一般孕產婦，延續到產後 6 個月。',
    facts:['2015｜鄭文燦：健康幸福家庭補助啟動','2020｜累計約 3.8 萬個家庭受惠','2025 起｜張善政：全體孕產婦照護延伸至產後 6 個月'],
    rows:[
      ['鄭1｜2014–2018','2015 起提供孕前健康檢查、羊膜穿刺與人工生殖補助，之後再加入絨毛膜穿刺、中醫助孕養胎等。'],
      ['鄭2｜2018–2022','既有健康幸福家庭計畫持續擴充；2021 起執行周產期高風險孕產婦（兒）追蹤關懷。'],
      ['張1｜2022–2026','2025 起「孕產婦全方位守護」把服務從高風險擴到一般孕產婦，提供孕期至產後 6 個月追蹤與支持。']
    ]
  },
  {
    no:'10-06', title:'大型醫院', q:'一直聽到新醫院消息，哪些現在真的已經能看病？',
    a:'一定要拆生命週期。清大桃園醫院曾走到設立審查與合作簽約，但後續未落地；中央大學附設醫院早在 2021｜鄭文燦就曾提出大型方案並通過桃園市醫事審議，之後中央未同意原方案，張任內改以 99 床重新規劃；市立醫院則已取得設立許可，但仍未開工，也沒有新增可使用床位。',
    facts:['清大桃園醫院：原 BOT 醫院方案未落地','中央大學：2021 大型方案 → 張任內改以 99 床重新規劃','市立醫院：2026/8 取得設立許可｜尚未開業'],
    rows:[
      ['鄭2｜2018–2022','清大案完成合作、土地、中央審查與籌備；中央大學附設醫院大型方案也在 2021 通過桃園市醫事審議並送中央審查。這些都應記為實質推進，但不能提前算成已開放床位。'],
      ['張1｜2022–2026','清大案在本任期內完成 BOT 簽約後未落地；中央大學改以 99 床重新規劃；市立醫院完成選址、都計與設立許可，但目前都還不是市民已可使用的新病床。']
    ]
  }
];

const staffPoints = [
  ['2010｜吳志揚','20,361','101.7'],
  ['2014｜吳志揚','23,007','111.8'],
  ['2018｜鄭文燦','26,774','120.6'],
  ['2022｜鄭文燦','30,569','134.0'],
  ['2024｜張善政','32,037','137.0']
];

const districts = [
  ['龜山','101',2],
  ['桃園','434',9],
  ['中壢','791',17],
  ['八德','1,819',38],
  ['大溪','2,484',52],
  ['觀音','4,742',100]
];

return `<div class="k-page">
<div class="k-subnav"><div class="inner">
<a href="#health">快速結論</a>
<a href="#health/j-term-quick">三任快速看</a>
<a href="#health/j-life">市民六問</a>
<a href="#health/j-prevention">預防 × 醫療</a>
<a href="#health/j-long">長期資源</a>
<a href="#health/j-gap">區域差距</a>
<a href="#health/j-hospitals">醫院進度</a>
<a href="#health/j-control">政府影響</a>
<a href="#health/j-period">四個時期</a>
<a href="#health/j-reading">怎麼讀數字</a>
<a href="#health/j-score">政府表現</a>
<a href="#health/j-final">最後判讀</a>
<a href="#health/j-sources">資料來源</a>
</div></div>

<section class="k-top"><div class="k-wrap">
<div class="k-hero"><div class="k-hero-grid">
<div>
<div class="k-kicker">🏥 第 10 類｜醫療與健康</div>
<h1 class="k-title">桃園能不能讓市民更早發現疾病；真的生病時，又接得住？</h1>
<p class="k-subtitle">這一頁不只看醫院與病床，也把癌症篩檢、疫苗、孕前／孕產婦照護等「生病以前」的公共衛生重新放回同一條 12 年時間線。</p>
<div class="j-range">
<span>2010–2014｜吳志揚</span>
<span>2014–2018｜鄭文燦 1.0</span>
<span>2018–2022｜鄭文燦 2.0</span>
<span>2022–2026｜張善政 1.0</span>
</div>
</div>
<div class="k-answer">
<small>這一頁目前看到的核心答案</small>
<strong>2014 年後，桃園的預防健康服務明顯擴張：鄭文燦八年間，四癌社區篩檢、HPV 疫苗、孕前／孕期補助、慢性病與高風險孕產婦照護逐步形成服務網；張善政任內再增加擴大肺癌篩檢與一般孕產婦追蹤。另一端，醫事人力雖持續增加，但病床、急診與區域醫療落差仍是明顯缺口，大型新增醫療量能至今仍未完全落地。</strong>
<div class="k-answer-meta">最後更新｜2026.09.15　｜　醫療人力完整年度比較至 2024　｜　預防醫學與重大醫院進度補至 2026/9</div>
</div>
</div></div>

<div class="k-highlight" style="margin:18px 0 28px"><strong>本次更新：</strong>補入預防醫學與跨任期沿革，重新回查各項政策前身、服務規模與重大醫院最新進度。</div>

<div class="k-stat-grid">
<div class="k-stat"><small>四癌社區篩檢</small><strong>43.5 萬人次</strong><span class="k-side-note">2017｜鄭文燦第一任</span></div>
<div class="k-stat"><small>HPV 接種對象擴大</small><strong>近 6 萬名女學生完成三劑</strong><span class="k-side-note">截至 2018/6｜鄭文燦第一任</span></div>
<div class="k-stat"><small>擴大肺癌篩檢</small><strong>6.81 萬人完成</strong><span class="k-side-note">2023–2026/5｜張善政第一任</span></div>
<div class="k-stat"><small>市立醫院八德總院</small><strong>設立許可已取得</strong><span class="k-side-note">規劃約 749 床｜目前尚未開業</span></div>
</div>
</div></section>

<section class="k-section beige j-section" id="j-term-quick"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">先看｜三任快速看</div>
<div class="k-side-title">先用 30 秒看懂：<br>三任各自做了什麼？</div>
<div class="k-side-note">只想快速知道誰做了什麼，先看這裡；想知道判斷依據，再往下看數據與時間線。</div>
</div>
<div>
<h2 class="k-main-title">先看每一任真正新增了什麼、把哪些既有服務擴大，以及重大醫院最後走到哪一步。</h2>
<div class="k-highlight j-quick-read-note"><strong>怎麼讀：</strong>「推動」不等於「完成」；醫院取得審查或設立許可，也不等於已新增可使用病床。下列項目數量也不直接代表任期好壞。</div>
</div>
</div>


<div class="k-period-card-grid j-term-grid">
<div class="k-period-card">
<h3>鄭文燦第一任</h3>
<div class="muted">2014–2018｜鄭文燦</div>
<div class="role">本任新推動</div>
<ul>
<li><strong>健康幸福家庭補助</strong></li>
<li><strong>桃園市民醫療小管家</strong></li>
</ul>
<div class="role">延續／大幅擴大</div>
<ul>
<li><strong>長者健保費補助大幅擴大</strong><br><span class="muted">前朝已有百歲及中低收入特定長者補助；2015 擴至符合條件的 65 歲以上長者。</span></li>
<li>四癌社區篩檢大規模化</li>
<li>HPV 公費接種對象擴大</li>
<li>長者肺炎鏈球菌疫苗擴大／升級</li>
<li>老人活動假牙補助強化</li>
</ul>
</div>

<div class="k-period-card">
<h3>鄭文燦第二任</h3>
<div class="muted">2018–2022｜鄭文燦</div>
<div class="role">本任新推動／前期布局</div>
<ul>
<li><strong>清大桃園醫院計畫</strong></li>
<li><strong>中央大學附設醫院大型方案</strong></li>
<li><strong>A19 交大教育研發暨醫療園區前期布局</strong></li>
</ul>
<div class="role">延續／擴大／落地執行</div>
<ul>
<li>醫療小管家升級 2.0</li>
<li>健康幸福家庭補助持續擴充</li>
<li>高風險孕產婦（兒）追蹤照護<br><span class="muted">中央制度＋地方執行</span></li>
<li>糖尿病與慢性病共同照護深化</li>
</ul>
<div class="role">重大計畫狀態</div>
<div class="j-flow">
<span class="j-step done">清大｜設立計畫通過</span>
<span class="j-step">中大｜大型方案送中央</span>
<span class="j-step">A19｜醫療園區前期布局</span>
<span class="j-step stop">任內皆未形成新增可使用病床</span>
</div>
</div>

<div class="k-period-card">
<h3>張善政第一任</h3>
<div class="muted">2022–2026＊｜張善政</div>
<div class="role">本任新推動</div>
<ul>
<li><strong>桃園市立醫院體系</strong><br><span class="muted">八德總院＋大溪、觀音、復興分院／醫療據點布局。</span></li>
</ul>
<div class="role">延續／擴大／重新定向</div>
<ul>
<li>肺癌篩檢對象擴大</li>
<li>孕產婦照護由高風險擴至一般孕產婦</li>
<li>A19 前期醫療布局 → 400 床陽明交大附設醫院方案</li>
</ul>
<div class="role">重大計畫狀態</div>
<div class="j-flow">
<span class="j-step done">八德總院｜取得設立許可・尚未開業</span>
<span class="j-step">中大｜改 99 床重新規劃・尚未開業</span>
<span class="j-step stop">清大｜BOT 接續後合作終止・原方案未落地</span>
<span class="j-step">A19｜400 床方案通過市府衛生局審查・尚未開業</span>
</div>
</div>
</div>
<div class="j-quick-takeaway"><strong>30 秒看懂：</strong>鄭1主要把預防健康、社區照護與長者醫療負擔支持往外擴；鄭2一邊升級既有服務，一邊展開清大、中大與 A19 等大型醫療前期布局；張1延續擴大肺癌與孕產婦服務，同時推進市立醫院與大學醫院方案，但目前多數大型新增醫療量能仍未實際開業，清大原 BOT 醫院方案則已未落地。</div>
<div class="k-footnote">＊張善政第一任尚未結束。A19 的歸因採生命週期拆分：2019｜鄭文燦第二任已有「教育研發暨醫療園區」合作方向，但第一階段未形成具體臨床醫院設置；張任內再重整為 400 床附設醫院方案。</div>
<div class="j-deep-bridge">
<h3>想知道為什麼？下面開始看證據。</h3>
<p>上面先回答「誰做了什麼」；接下來改從市民角度檢查：人夠不夠、病床接不接得住、住在哪裡有沒有差，以及這些政策究竟有沒有真正形成可使用的服務。</p>
<a href="#health/j-life">從市民六問開始 ↓</a>
</div>
</div></section>

<section class="k-section white j-section" id="j-life"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">01｜市民真正會問什麼</div>
<div class="k-side-title">不是只問「有沒有醫院」，<br>而是從預防到治療都接得住嗎？</div>
<div class="k-side-note">六題同時看前端預防與後端醫療量能。</div>
</div>
<div>
<h2 class="k-main-title">把醫療只縮成「蓋幾間醫院」會漏掉一大半：篩檢、疫苗、孕產婦照護可以讓疾病更早被發現；人力、病床、急重症與距離則決定真的生病後用不用得到。</h2>
</div>
</div>

<div class="j-life-grid">
${life.map(x=>`
<div class="j-life-card">
<div class="k-kicker">${x.no}｜${x.title}</div>
<div class="q">${x.q}</div>
<div class="a">${x.a}</div>
<div class="j-facts">${x.facts.map(f=>`<div class="j-fact">${f}</div>`).join('')}</div>
<div class="j-attrib">
${x.rows.map(r=>`<div class="j-attrib-row"><strong>${r[0]}</strong><span>${r[1]}</span></div>`).join('')}
</div>
</div>`).join('')}
</div>
</div></section>

<section class="k-section beige j-section" id="j-prevention"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">02｜兩條主線</div>
<div class="k-side-title">一邊少一點人走到重病，<br>一邊確保生病後真的接得住。</div>
</div>
<div>
<h2 class="k-main-title">桃園醫療的進步要分成兩件事看。前端預防服務已經累積多年；後端醫療量能則仍受病床、急診與區域分布限制。</h2>
</div>
</div>

<div class="k-period-card-grid" style="grid-template-columns:repeat(2,minmax(0,1fr))">
<div class="k-period-card">
<h3>前端｜預防醫學</h3>
<div class="role">鄭八年先把服務網做大，之後再增加地方擴大篩檢與照護</div>
<ul>
<li><strong>鄭1：</strong>四癌社區篩檢規模化、HPV 接種對象大幅擴張、健康幸福家庭補助啟動。</li>
<li><strong>鄭2：</strong>大規模癌篩服務持續運作，糖尿病共同照護與高風險孕產婦追蹤深化。</li>
<li><strong>張1：</strong>在中央既有 LDCT 與前期孕產婦追蹤基礎上，再擴大肺癌篩檢對象與一般孕產婦照護。</li>
</ul>
<div class="k-highlight"><strong>判讀：</strong>這是一條跨任期累積線。不能因為 2026 現在叫「六癌」就把中央制度或前任已建立的服務網全部算成現任政績。</div>
</div>
<div class="k-period-card">
<h3>後端｜醫療量能</h3>
<div class="role">人力有成長，但床位與區域均衡仍追不上需求</div>
<ul>
<li>2010–2024 每萬人口醫事人員持續上升。</li>
<li>截至 2025/2，急性一般病床 8,336 床獲許可、6,566 床實際開放，另有 1,770 床尚未開放。</li>
<li>觀音、大溪、八德、復興等區的醫師可近性明顯弱於核心區。</li>
<li>市立醫院取得設立許可，但大型新增病床尚未實際開放。</li>
</ul>
<div class="k-highlight"><strong>判讀：</strong>「規劃很多床」和「今天真的住得到床」是兩件事；大型建設一律拆規劃、核准、施工、開業與實際開床。</div>
</div>
</div>
</div></section>

<section class="k-section white j-section" id="j-long"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">03｜長期資源</div>
<div class="k-side-title">人口增加，<br>醫療人力追得上嗎？</div>
</div>
<div>
<h2 class="k-main-title">醫療人力長期增加是真的，但這只能回答「有沒有人」，不能代替病床、急診與地理可近性的檢查。</h2>
</div>
</div>

<div class="j-data-strip">
${staffPoints.map(p=>`<div class="j-data-point"><small>${p[0]}</small><strong>${p[1]}</strong><span>醫事人員｜${p[2]}／萬人</span></div>`).join('')}
</div>
<div class="k-highlight" style="margin-top:24px">判讀重點｜2010–2014｜吳志揚、2014–2022｜鄭文燦、2022–2024｜張善政三段都看到醫療人力密度提高；這是城市資源結果，不能因為數字上升就全部算成當任市長個人政績。</div>

<div class="k-control" style="margin-top:20px">
<div><small>2025/2｜急性一般病床</small><div class="level">8,336 床許可</div><p>其中 6,566 床已實際開放，約占 78.77%。</p></div>
<div><h3>尚未開放</h3><ul><li>共 1,770 床尚未開放使用</li><li>審計指出主要原因包含病房整建與醫護人力不足</li><li>所以「許可床位」不能直接當成市民已可使用的醫療量能</li></ul></div>
<div><h3>真正要追的問題</h3><ul><li>已許可的床位能不能順利開出來</li><li>護理與醫事人力是否足以支撐</li><li>急診壅塞與病床調度有沒有改善</li></ul></div>
</div>
</div></section>

<section class="k-section beige j-section" id="j-gap"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">04｜區域醫療差距</div>
<div class="k-side-title">住在哪裡，<br>會影響看病方便程度嗎？</div>
</div>
<div>
<h2 class="k-main-title">會，而且差距不是一點點。桃園最需要補的，不只是總量，而是「醫療資源到底分布在哪裡」。</h2>
</div>
</div>

<div class="j-gap-grid">
<div class="j-gap-dark"><small>資料說明｜2024年底人口 ÷ 2023年底執業西醫師</small><strong>515</strong><p>約每 1 名西醫師服務人口。平均值會把行政區差距藏起來。</p></div>
<div class="j-district-grid">
${districts.map(d=>`<div class="j-district-row"><strong>${d[0]}</strong><div class="j-district-track"><div class="j-district-fill" style="width:${d[2]}%"></div></div><strong>${d[1]} 人</strong></div>`).join('')}
</div>
</div>

<div class="k-control" style="margin-top:20px">
<div><small>區域均衡程度</small><div class="level">不均</div><p>大型醫療資源長期集中在桃園、龜山等區域。</p></div>
<div><h3>審計看到的區域缺口</h3><ul><li>以上數字以 2024 年底人口除以 2023 年底執業西醫師估算</li><li>觀音平均 1 名西醫師服務 4,742 人</li><li>八德、大溪、復興都超過 1,800 人</li><li>沿海地區缺少醫學中心或區域醫院</li></ul></div>
<div><h3>目前可確認的局部改善</h3><ul><li>復興區洗腎中心 2025 開始提供血液透析</li><li>偏鄉巡迴醫療、遠距照護持續增加</li><li>但區域不均仍不足以判定已被扭轉</li></ul></div>
</div>
</div></section>

<section class="k-section white j-section" id="j-hospitals"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">05｜大型醫院生命週期</div>
<div class="k-side-title">最近一直有醫院新聞，<br>現在到底走到哪一步？</div>
<div class="k-side-note">規劃、核准、動工、開業、實際開床全部分開。</div>
</div>
<div>
<h2 class="k-main-title">有重大進度，不等於已經多一間可以看病的醫院。這裡只把走到的階段算給當任政府。</h2>
</div>
</div>

<div class="j-lifecycle">
<div class="j-project">
<div class="j-project-head"><div><div class="j-project-title">清華大學桃園醫院｜機場捷運 A16 站區</div><p class="muted">最典型的跨任期案例：鄭2 推到中央審查與籌備，張任內簽 BOT 後最終破局</p></div><span class="j-status stop">醫院路線已破局｜不列未來供給</span></div>
<div class="j-flow">
<span class="j-step done">2019｜鄭文燦 市府＋清大合作</span>
<span class="j-step done">2022｜鄭文燦 設立計畫通過審查</span>
<span class="j-step done">2022｜鄭文燦 籌備處</span>
<span class="j-step done">2023｜張善政 BOT 簽約</span>
<span class="j-step stop">2024｜張善政 高醫提出終止合作，雙方協商</span>
<span class="j-step stop">2025–2026｜再招商未成</span>
<span class="j-step stop">2026/8｜原醫院 BOT 路線仍未落地</span>
</div>
<p><strong>鄭2可計：</strong>合作、土地、衛福部設立審查與籌備等實質推進，屬可留下的執行與後續基礎；但任內沒有病床開放。</p>
<p><strong>張1可計：</strong>2023 完成 BOT 簽約，但後續合作未落地、重新招商也未形成可使用醫療供給。因此原規劃 910 床不能算成任何一任的實際成果。</p>
</div>

<div class="j-project">
<div class="j-project-head"><div><div class="j-project-title">桃園市立醫院｜八德總院</div><p class="muted">2022–2026｜張善政：次醫療區重劃、選址、都計與設立許可等制度／行政推進</p></div><span class="j-status good">設立許可已取得｜尚未開業</span></div>
<div class="j-flow">
<span class="j-step done">次醫療區重劃</span>
<span class="j-step done">2025｜八德選址</span>
<span class="j-step done">2026/8/4｜都計審議通過</span>
<span class="j-step done">2026/8/12｜設立許可</span>
<span class="j-step">土地取得</span>
<span class="j-step">設計／工程招標</span>
<span class="j-step">目標 2029 動工</span>
<span class="j-step">目標 2033 營運</span>
</div>
<p><strong>目前核定規模：</strong>急性一般病床 499 床＋特殊／專科病床約 250 床，約 749 床。</p>
<div class="k-highlight"><strong>這件事能算到哪裡：</strong>取得設立許可是本任可計入的執行成果；但土地、招標、興建、開業與實際開床都尚未完成，因此不能寫成「已替桃園新增約 749 床」。</div>
</div>

<div class="j-project">
<div class="j-project-head"><div><div class="j-project-title">市立醫院三處分院｜大溪、觀音、復興</div><p class="muted">目的不是再造大型總院，而是補各區醫療可近性</p></div><span class="j-status wait">工程／規劃推進中｜尚未全面營運</span></div>
<div class="j-flow">
<span class="j-step done">3 處分院計畫啟動</span>
<span class="j-step done">大溪已完成工程發包</span>
<span class="j-step">大溪：最新目標 2026 底動工</span>
<span class="j-step">觀音：規劃門診、檢查、復健、透析、住院</span>
<span class="j-step">復興：仍有環評／工程程序</span>
</div>
<p class="muted">市府的 2–3 年完工／啟用說法屬目標期程，網站不寫成已確定完成。</p>
</div>

<div class="j-project">
<div class="j-project-head"><div><div class="j-project-title">中央大學附設醫院｜八德</div><p class="muted">不是 2026 才開始：鄭2 曾推大型方案，張任內改成 99 床重新規劃</p></div><span class="j-status wait">重新規劃中｜尚未開業</span></div>
<div class="j-flow">
<span class="j-step done">2021｜鄭文燦 大型方案通過桃園市醫事審議</span>
<span class="j-step done">2021｜鄭文燦 送衛福部審查</span>
<span class="j-step stop">後續｜中央未同意原大型方案</span>
<span class="j-step done">2024 起｜張善政 改以 99 床方向重新規劃</span>
<span class="j-step done">2025/12｜張善政 市府與中大重新簽 MOU</span>
<span class="j-step">2026｜99 床設置計畫持續審查／後續招商</span>
</div>
<p><strong>怎麼歸因：</strong>鄭2可以計入大型方案的地方審議與送中央審查；張1則是原方案受阻後改走 99 床小型特色醫院路線。兩段都屬實質推進，但目前仍沒有新增可使用病床。</p>
</div>

<div class="j-project">
<div class="j-project-head"><div><div class="j-project-title">陽明交通大學 A19 醫院｜青埔</div><p class="muted">2019｜鄭2 已簽署「教育研發暨醫療園區」合作意向；張任內再把前期布局重整為具體 400 床附設醫院方案</p></div><span class="j-status wait">程序推進中｜尚未開業</span></div>
<div class="j-news-grid">
<div class="j-news"><time>2019｜鄭文燦</time><strong>A19 教育研發暨醫療園區前期布局</strong><span class="muted">市府與交大簽署合作意向書，方向已包含教育、研究與醫療園區；但第一階段沒有提出具體臨床醫院設置計畫。</span></div>
<div class="j-news"><time>2026/9｜張善政</time><strong>重整為 400 床附設醫院方案</strong><span class="muted">2026/8通過桃園市衛生局審查，後續送衛福部。這一段可算張任內的重新定向與程序推進；中央核准、招商、施工與開業前，都不能先算新增床位。</span></div>
</div>
</div>
</div>
</div></section>

<section class="k-section beige j-section" id="j-control"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">06｜政府能控制多少</div>
<div class="k-side-title">哪些真的能算地方市長，<br>哪些不能整包拿走？</div>
</div>
<div>
<h2 class="k-main-title">地方政府在公共衛生的自主空間其實比「醫院供給」更大；但全國癌篩資格、健保、醫師培育與病床核准仍高度受中央制度影響。</h2>
</div>
</div>

<div class="k-control">
<div><small>地方政府影響程度</small><div class="level">中～高</div><p>預防健康可地方加碼；醫療供給則需中央、醫院與市場共同完成。</p></div>
<div><h3>地方政府可以直接影響</h3><ul><li>地方額外癌症篩檢與篩檢服務網</li><li>孕前、孕產婦、疫苗等地方加碼</li><li>衛生所、偏鄉與遠距醫療服務</li><li>市立醫院規劃、土地與都市計畫</li><li>急救責任醫院協調與地方監測</li></ul></div>
<div><h3>不能整包算地方政府</h3><ul><li>中央公費六癌篩檢資格</li><li>全國醫師與護理人力培育總量</li><li>全民健保支付制度</li><li>私人醫院投資與經營意願</li><li>中央病床核准、醫院評鑑與急救能力認定</li></ul></div>
</div>
<div class="k-highlight" style="margin-top:18px"><strong>例子：</strong>中央 2022 已開辦公費肺癌 LDCT，因此「肺癌篩檢」不能算桃園首創；桃園 2023 再把服務擴大到更多地方高風險族群，這一段才是地方增量。</div>
</div></section>

<section class="k-section white j-section" id="j-period"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">07｜四個時期角色</div>
<div class="k-side-title">預防、照護、醫院布局，<br>每一任到底做了哪一段？</div>
</div>
<div>
<h2 class="k-main-title">把預防醫學放回十二年時間線後，可以看到鄭文燦八年間的角色更完整：第一任把服務往家庭與社區擴張，第二任讓既有服務持續運作，並推進多項已啟動但尚未落地的重大醫療建設。</h2>
</div>
</div>

<div class="k-period-card-grid">
<div class="k-period-card"><h3>吳志揚</h3><div class="muted">桃園縣長｜2010–2014｜觀察區間</div><div class="role">升格前醫療與部分預防政策已有基底</div><ul><li>醫事人員 20,361 → 23,007</li><li>每萬人口醫事人員約 101.7 → 111.8</li><li>2014 已開始公費 HPV 疫苗政策</li><li>因此後續不能把所有起點都寫成 2014 之後才出現</li></ul></div>
<div class="k-period-card"><h3>鄭文燦第一任</h3><div class="muted">桃園市長｜2014–2018｜鄭文燦</div><div class="role">把預防健康、基層照護與長者醫療負擔支持往家庭與社區擴張</div><ul><li>2015 啟動健康幸福家庭補助</li><li>2015 啟動市民醫療小管家，串聯責任醫院、診所與藥局</li><li>長者健保費補助由前朝特定對象大幅擴至符合條件的 65 歲以上長者</li><li>四癌社區篩檢達數十萬人次規模，HPV、肺炎鏈球菌疫苗與老人活動假牙持續擴大／強化</li><li>醫事人員密度持續提高</li></ul></div>
<div class="k-period-card"><h3>鄭文燦第二任</h3><div class="muted">桃園市長｜2018–2022｜鄭文燦</div><div class="role">既有服務升級＋高風險照護＋多條大型醫院前期布局</div><ul><li>醫療小管家升級 2.0；健康幸福家庭補助持續擴充</li><li>2020 四癌篩檢仍有 37.3 萬人次，糖尿病共同照護網收案 12.8 萬人</li><li>2021 起執行高風險孕產婦（兒）追蹤（中央制度＋地方執行）</li><li>清大、中大醫院案實質推進；2019 A19 亦已有教育研發暨醫療園區合作布局</li><li>但大型新增病床任內仍未真正開放</li></ul></div>
<div class="k-period-card"><h3>張善政第一任</h3><div class="muted">桃園市長｜2022–2026｜張善政＊</div><div class="role">地方擴大篩檢與照護＋市立醫院新布局＋既有大學醫院方案重整</div><ul><li>2023 起擴大肺癌 LDCT 地方高風險族群</li><li>2025 起一般孕產婦追蹤延伸至產後 6 個月</li><li>復興洗腎中心提供實際偏鄉服務</li><li>市立醫院體系推進，八德總院已取得設立許可但尚未開業</li><li>A19 重整為 400 床附設醫院方案；中大改 99 床重新規劃；清大原 BOT 案最終未落地</li></ul></div>
</div>
</div></section>

<section class="k-section beige j-section" id="j-reading"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">08｜怎麼讀醫療數字</div>
<div class="k-side-title">政策很多、醫院很多新聞，<br>哪些才算真的成果？</div>
</div>
<div>
<h2 class="k-main-title">預防醫學與醫院建設都有自己的「灌水風險」：篩檢人數不是死亡率，核准床位也不是已開床。</h2>
</div>
</div>

<div class="j-reading-grid">
<div class="j-reading"><div class="k-kicker">01</div><h3>篩檢很多人</h3><div class="neq">≠</div><h3>整體死亡率一定下降</h3><p class="muted">可以證明服務觸及；若能看到早期發現、後續治療與死亡率改善，才逐步算進實際成果與長期影響。</p></div>
<div class="j-reading"><div class="k-kicker">02</div><h3>中央擴大資格</h3><div class="neq">≠</div><h3>地方市長首創</h3><p class="muted">六癌公費篩檢屬中央制度；地方自己加碼的範圍才算地方增量。</p></div>
<div class="j-reading"><div class="k-kicker">03</div><h3>取得設立許可</h3><div class="neq">≠</div><h3>已經有病床可住</h3><p class="muted">市立醫院約 749 床是規劃規模，不是 2026 已開放床位。</p></div>
<div class="j-reading"><div class="k-kicker">04</div><h3>全市平均變好</h3><div class="neq">≠</div><h3>每個區都一樣方便</h3><p class="muted">觀音、大溪、八德、復興與龜山的醫師可近性差距非常大。</p></div>
</div>
</div></section>

<section class="k-section white j-section" id="j-score"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">09｜政府表現</div>
<div class="k-side-title">把預防端補回來後，<br>三任分數有什麼變化？</div>
</div>
<div>
<h2 class="k-main-title">把癌篩、HPV、孕前／孕產婦與慢性病一起納入後，鄭1、鄭2都能看到大規模實際使用；張任內也有明確的地方擴大服務，但大型醫療供給仍未真正落地。</h2>
<div class="k-main-note">分數仍只評可歸因於各任政府的增量；中央制度、私人醫院與城市自然成長不整包算給市長。</div>
</div>
</div>

<div class="k-score-table">
<div class="k-cell head">任期</div><div class="k-cell head">執行</div><div class="k-cell head">觸及</div><div class="k-cell head">成果</div><div class="k-cell head">影響</div><div class="k-cell head">公平</div>

<div class="k-cell"><strong>鄭文燦第一任</strong><br><small>2014–2018｜鄭文燦</small></div>
<div class="k-cell"><strong>4</strong><br><small>孕前／孕期補助、HPV 擴大、四癌社區篩檢等都形成明確執行體系。</small></div>
<div class="k-cell"><strong>4</strong><br><small>2017 四癌篩檢 43.5 萬人次，HPV 完整接種近 6 萬名女學生，已是城市級覆蓋。</small></div>
<div class="k-cell"><strong>3</strong><br><small>癌前病變與癌症個案被找出、接種率提高；但缺少一致的長期資料證明整體健康結果大幅翻轉。</small></div>
<div class="k-cell"><strong>3</strong><br><small>建立可延續的預防服務網，但大型醫療與區域均衡仍未形成結構性改變。</small></div>
<div class="k-cell"><strong>—</strong><br><small>早期可直接比較的區域資料不足，不硬打分。</small></div>

<div class="k-cell"><strong>鄭文燦第二任</strong><br><small>2018–2022｜鄭文燦</small></div>
<div class="k-cell"><strong>4</strong><br><small>大規模癌篩服務、糖尿病照護與高風險孕產婦追蹤持續運作；清大醫院也推到中央審查與籌備。</small></div>
<div class="k-cell"><strong>4</strong><br><small>2020 四癌篩檢 37.3 萬人次、糖尿病共同照護網收案 12.8 萬人，實際使用規模明確。</small></div>
<div class="k-cell"><strong>3</strong><br><small>服務網已具規模，但疫情影響加上大型醫院未落地，整體成果仍不宜評得太高。</small></div>
<div class="k-cell"><strong>3</strong><br><small>留下成熟預防服務體系與多項大型醫院建設布局；後者最終未落地，因此不提前算成完整長期影響。</small></div>
<div class="k-cell"><strong>2</strong><br><small>沿海與偏鄉大型醫療缺口仍明顯。</small></div>

<div class="k-cell"><strong>張善政第一任</strong><br><small>2022–2026｜張善政＊</small></div>
<div class="k-cell"><strong>4</strong><br><small>擴大肺癌篩檢與孕產婦照護有明確地方擴大量，市立醫院也完成設立許可等前期程序。</small></div>
<div class="k-cell"><strong>4</strong><br><small>擴大肺癌篩檢完成 6.81 萬人，孕產婦全方位守護約有 8 成目標族群納入服務；不再只看醫院床位。</small></div>
<div class="k-cell"><strong>3</strong><br><small>肺癌早期發現已有可量化成果，但急診、床位實際開放與區域差距仍限制整體醫療成果。</small></div>
<div class="k-cell"><strong>2</strong><br><small>市立醫院尚未動工、尚未開業，清大原 BOT 案也未落地；目前不足以判定桃園醫療結構已被翻轉。</small></div>
<div class="k-cell"><strong>2</strong><br><small>偏鄉有局部改善，但行政區取得醫療是否方便落差仍很大。</small></div>
</div>
</div></section>

<section class="k-section dark j-section" id="j-final"><div class="k-final">
<div class="num">10｜最後判讀</div>
<h2>所以，桃園醫療這 12 年到底發生了什麼？</h2>
<p><strong>如果只看醫院，會低估桃園其實已經累積很久的預防健康體系。</strong>鄭文燦八年間，四癌社區篩檢、HPV、孕前／孕期補助、慢性病與高風險孕產婦照護逐步擴張，形成今天仍在運作的服務基礎；張善政任內則再增加地方擴大肺癌篩檢與一般孕產婦追蹤等措施。</p>
<p>但如果你真正問的是：<strong>我能不能在需要時就近找到醫師、急診不必久等、真的住得到病床，快速成長區也有足夠大型醫療，</strong>那桃園仍有很清楚的缺口。</p>
<p>所以比較精確的說法不是「桃園醫療沒進步」，而是：<strong>前端預防已經累積出相當完整的服務網；後端大型醫療供給與區域均衡，仍在追趕人口成長。</strong></p>
<p>這也是為什麼本頁不把任何一任單純用「蓋了幾間醫院」論輸贏：鄭文燦的歷史份量要把預防與照護網一起算回來；張善政的新增措施照實保留，但規劃床位、設立許可與未來期程都不會提前當成市民今天已可使用的醫療量能。</p>
</div></section>

<section class="k-section white j-section" id="j-sources"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">資料來源</div><div class="k-side-title">預防端與醫療端，<br>這次分開重新查核。</div></div>
<div><h2 class="k-main-title">優先使用桃園市府／衛生局、公報、審計部與中央官方資料；歷史政策會回查前身，避免把現任資料較新誤認成現任才開始。</h2></div>
</div>
<div class="j-source-list">
<a href="https://gazette.tycg.gov.tw/TYBulletin/Home/ViewMain/391" target="_blank" rel="noopener noreferrer">桃園市政府公報｜2017 四癌篩檢成果<small>43萬5,301人次接受四癌篩檢，3,213人發現癌前病變、793人確診癌症；大腸癌首次篩檢目標達成率為全國第一。</small></a>
<a href="https://www.tycg.gov.tw/News_Content.aspx?n=10&s=300475" target="_blank" rel="noopener noreferrer">桃園市政府｜2015 健康幸福家庭補助啟動<small>婚後孕前健康檢查、孕期羊膜穿刺與人工生殖補助；後續再持續擴充項目。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=7&s=1148791" target="_blank" rel="noopener noreferrer">桃園市政府｜2018 HPV 公費疫苗成果<small>政策 2014 已有前身；2016 起擴大至國一至高三女學生，至 2018/6 近 6 萬名女學生完成三劑。</small></a>
<a href="https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=311327" target="_blank" rel="noopener noreferrer">桃園市政府｜2020 健康促進與慢性病照護成果<small>四癌篩檢 372,931 人次、追蹤 15,425 名陽性個案；糖尿病共同照護網收案 127,761 人。</small></a>
<a href="https://dph.tycg.gov.tw/News_Content.aspx?n=4293&s=555896&sms=10162" target="_blank" rel="noopener noreferrer">桃園市政府｜高風險孕產婦（兒）追蹤關懷<small>自 2021 起執行，服務高風險孕產婦與新生兒，屬中央制度＋地方執行。</small></a>
<a href="https://auditreport.audit.gov.tw/ServerFile/Get/638569770060741870c9cd19a649de4b9eb62903fee2ac54dc" target="_blank" rel="noopener noreferrer">審計部｜2023 桃園擴大肺癌篩檢<small>中央 2022 已開辦公費 LDCT；桃園 2023 再擴大地方高風險族群。首年 18,514 人完成，92 人確診、80 人為早期。</small></a>
<a href="https://sdgs.tycg.gov.tw/News_Content.aspx?n=17893&s=1261492" target="_blank" rel="noopener noreferrer">桃園市政府 SDGs｜擴大早期肺癌篩檢<small>截至 2026/5/20 完成 68,100 人，確診肺癌 381 人，其中 349 人為早期。</small></a>
</div>
<details class="j-source-more">
<summary>查看更多資料來源</summary>
<div class="j-source-list">
<a href="https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=309797" target="_blank" rel="noopener noreferrer">桃園市政府｜健康幸福家庭計畫累積成果<small>2015 起推動；截至 2020 年底累計約 3萬8,262 個家庭受惠。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage.aspx?PageSize=200&n=10&page=93&sms=7885" target="_blank" rel="noopener noreferrer">桃園市政府｜2015 市民醫療小管家啟動<small>2015/9/18 啟動，結合 4 家合作責任醫院、128 家診所與 119 家藥局。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=641193" target="_blank" rel="noopener noreferrer">桃園市政府｜2019 醫療小管家 2.0<small>1.0 累計服務約 36,655 人次；2019 升級為 2.0，增設 7 處社區服務據點與個案管理。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=631960" target="_blank" rel="noopener noreferrer">桃園市政府｜2015 65歲以上長者健保費補助<small>2015/4 開辦，符合設籍與所得條件的 65 歲以上長者每月最高補助 749 元，當時估約 13.8 萬人受惠。</small></a>
<a href="https://gazette.tycg.gov.tw/TYBulletin/Doc/10213.pdf" target="_blank" rel="noopener noreferrer">桃園縣政府公報｜2013 長者健保費補助前身<small>吳志揚任內已有百歲老人及符合資格的 65–69 歲中低收入老人補助；因此 2015 應判讀為大幅擴大，而非完全無前身。</small></a>
<a href="https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=631828" target="_blank" rel="noopener noreferrer">桃園市政府｜2015 老人活動假牙補助強化<small>官方明載為前後兩位首長一致政策；鄭1補足預算並建立加碼自費標準，因此列「延續／強化」而非首創。</small></a>
<a href="https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=639111" target="_blank" rel="noopener noreferrer">桃園市政府｜長者肺炎鏈球菌疫苗成果<small>2018 公布 65 歲以上接種涵蓋率約 40%；肺炎發生率同期下降屬相關觀察，不直接當地方政策單一因果。</small></a>
<a href="https://dowcd.tycg.gov.tw/News_Content.aspx?n=16342&s=1409738&sms=18166" target="_blank" rel="noopener noreferrer">桃園市政府｜孕產婦全方位守護計畫<small>2025 起服務一般孕產婦，照護期間從孕期延伸至產後 6 個月。</small></a>
<a href="https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=1723034&sms=7885" target="_blank" rel="noopener noreferrer">桃園市政府｜2026 孕產婦全方位守護執行資料<small>市府公布收案率約 8 成、滿意度 95%；屬地方自行公布之觸及／體驗資料，不直接等同健康 長期影響。</small></a>
<a href="https://ws.tycg.gov.tw/Download.ashx?n=MDA5LTEwNeW5tC3ooZvnlJ8ucGRm&u=LzAwMS9VcGxvYWQvMTUyL1JlbEZpbGUvMTg1NTIvMTI0MDA5OS8wMDktMTA15bm0Leihm%2BeUny5wZGY%3D" target="_blank" rel="noopener noreferrer">桃園市政府｜105 年衛生統計<small>2007–2016 開（執）業醫事人員長期序列；用於 2010、2014 基準。</small></a>
<a href="https://ws.tycg.gov.tw/Download.ashx?n=MTEz5bm05Lmd44CB6KGb55SfLnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvMTUyL3JlbGZpbGUvMjAxNDcvMTU1ODA4NS8zYTdjMjhmYy1hMmZkLTQxY2MtOGNkYi1lMzM3MmYxMDIzNzAucGRm" target="_blank" rel="noopener noreferrer">桃園市政府｜113 年衛生統計<small>2015–2024 醫事人員與各區醫療資源。</small></a>
<a href="https://auditreport.audit.gov.tw/ServerFile/Get/63888778066088526771b7a274148b4d678f04ec39c689422b" target="_blank" rel="noopener noreferrer">審計部｜114年度桃園市衛生局主管審核意見<small>截至 2025/2 急性一般病床許可 8,336 床、開放 6,566 床；並列出各行政區西醫師服務人口與沿海醫療缺口。</small></a>
<a href="https://ncusec.ncu.edu.tw/news/press_content.php?P_ID=33873" target="_blank" rel="noopener noreferrer">國立中央大學｜2021 中大附設醫院大型方案<small>確認鄭2任內通過桃園市醫事審議並送衛福部審查，當時規劃一般病床 499 床、急性精神病床 30 床、特殊病床 242 床。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=1267774" target="_blank" rel="noopener noreferrer">桃園市政府｜中央大學醫院改以 99 床重新規劃<small>原大型方案受中央醫療區域等限制後，張任內改朝 99 床急性一般病床方向重新規劃。</small></a>
<a href="https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=1619313&sms=7885" target="_blank" rel="noopener noreferrer">桃園市政府｜2026/4 中大附設醫院最新進度<small>設置計畫補件中，市府預計召開醫事審議；全案規劃 99 床，仍未開業。</small></a>


<a href="https://www.nthu.edu.tw/hotNews/content/1072" target="_blank" rel="noopener noreferrer">國立清華大學｜2022 清華桃園醫院設立計畫通過<small>確認鄭2任內中央審查與籌備進度。</small></a>
<a href="https://www.nthu.edu.tw/hotNews/content/1137" target="_blank" rel="noopener noreferrer">國立清華大學｜2023 清華附醫與高醫 BOT 簽約<small>確認張任內簽約，以及後續生命週期。</small></a>
<a href="https://udn.com/news/story/7324/9696281" target="_blank" rel="noopener noreferrer">聯合報｜2026/8 清大醫院案最新狀態<small>確認原醫院方向已走不下去，不能再列持續興建中。</small></a>
<a href="https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=1782059" target="_blank" rel="noopener noreferrer">桃園市政府｜2026/8 市立醫院八德總院都計進度<small>4.8 公頃醫院用地、三分院與大溪分院最新工程狀態。</small></a>
<a href="https://health.ltn.com.tw/article/breakingnews/5553205" target="_blank" rel="noopener noreferrer">自由健康網｜2026/8 市立醫院設立許可<small>確認 8/12 收到設立許可與約 749 床規模；仍屬規劃床位。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=1431266" target="_blank" rel="noopener noreferrer">桃園市政府｜復興區洗腎中心<small>2025 實際啟用的偏鄉醫療成果。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=640139" target="_blank" rel="noopener noreferrer">桃園市政府｜2019 A19 教育研發暨醫療園區合作意向<small>確認鄭2任內市府與交大已簽署合作意向，方向包含教育、研究與醫療園區；但當時尚未形成今日 400 床臨床醫院方案。</small></a>
<a href="https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=1872129" target="_blank" rel="noopener noreferrer">桃園市政府｜2026/9 A19 與清大跨任期說明<small>市府最新說明承認 A19 前任已有 MOU 與醫院方向；同時指出清大舊醫療合作未落實，需重新釐清後續方案。</small></a>
<a href="https://udn.com/news/amp/story/7324/9729101" target="_blank" rel="noopener noreferrer">聯合報｜2026/9 陽明交大 A19 醫院最新進度<small>400 床規劃，2026/8通過桃園市衛生局審查，後續送衛福部；尚未開床。</small></a>
</div>
</details>
<div class="k-footnote"><strong>資料時間差：</strong>醫療人力採完整年度統計，因此長期線目前停在 2024；預防醫學與重大醫院生命週期補到 2026/9。不同年代的癌症篩檢資格與癌種有變化，網站不把統計方式不同的人次硬畫成同一條成長率。</div>
</div></section>

</div>`}

