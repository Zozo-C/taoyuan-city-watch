function care(){
const life = [
  {
    no:'4-01', title:'托育好不好找', q:'有小孩之後，真的比較容易找到托育嗎？',
    a:'整體供給確實增加，而且真正送托的比例也提高；但公共托育仍有大量候補，住不同區的家庭得到的資源也差很多。',
    facts:['2022｜鄭文燦→2026｜張善政：公共托育 40→61 處','2022｜鄭文燦→2024｜張善政：托育覆蓋率 27.98%→38.29%','2024｜張善政：公共托育仍有 3,286 人候補'],
    rows:[
      ['2010–2014｜吳志揚','2014｜吳志揚龜山成立桃園第一家公設民營托嬰中心，公共托育開始出現實體據點。'],
      ['2014–2022｜鄭文燦','把少量公托擴張成全市型網絡，2022｜鄭文燦底達 40 處；但卸任時候補仍遠高於名額。'],
      ['2022–2026｜張善政','公共托育增至 61 處，2022–2024 可直接比較的覆蓋率與家外送托率都有提高；但供需與區域落差仍在。']
    ]
  },
  {
    no:'4-02', title:'早期療育', q:'孩子疑似發展遲緩，能不能及早被發現、評估、開始療育？',
    a:'過去確實有明顯瓶頸。審計指出，3歲以下疑似遲緩兒童的早期通報率未及5成，部分聯合評估曾需等待數月甚至一年。張任內成立婦幼衛生所後，已看到分流與轉診速度改善的早期結果，但全市仍有待排需求。',
    facts:['112年度審計：3歲以下通報率未及5成','2025/4｜張善政：婦幼衛生所營運','至2026/2｜張善政：綠色通道141人，平均等待18天'],
    rows:[
      ['2014–2022｜鄭文燦','既有早療通報、發展中心與醫療聯評體系持續運作，但等待與及早發現仍是結構問題。'],
      ['2022–2026｜張善政','婦幼發展局＋婦幼衛生所是清楚的新制度；綠色通道已出現平均18天的初步結果，但這只代表該分流管道，不等於全市所有早療等待都降到18天。']
    ]
  },
  {
    no:'4-03', title:'脆弱家庭', q:'家庭還沒真的出事前，有人能先接住嗎？',
    a:'有。桃園的家庭服務中心、守護家庭小衛星等制度就是為了在危機惡化前提供關懷、課後照顧、資源連結與家庭支持；但據點存在不代表每個生活圈都被完整覆蓋。',
    facts:['2017｜鄭文燦：守護家庭小衛星開始推動','2022｜鄭文燦：55 處｜2024｜張善政：72 處','新屋課後臨托涵蓋 9.09%→63.64%'],
    rows:[
      ['2014–2022｜鄭文燦','建立守護家庭小衛星，從新創逐步擴張成全市型家庭支持網。'],
      ['2022–2026｜張善政','不是制度創建者，但審計指出地區漏洞後有實際補強，新屋服務涵蓋率明顯提升。']
    ]
  },
  {
    no:'4-04', title:'兒少保護', q:'孩子已經被通報可能受虐，政府真的接得住嗎？',
    a:'桃園有完整的兒保、托育監管與安置機制，也有實際裁罰與安置案例；但歷史上曾被監察院正式認定兒保機制失靈，近年也仍出現處理時效與風險評估爭議，因此不能只看「有通報、有訪視」就判定安全網有效。',
    facts:['2012–2015：9歲女童遭通報8次仍持續受虐','2016｜鄭文燦：監察院正式糾正桃園家防中心','2025｜張善政：保母案通報至裁處近2個月，引發時效爭議'],
    rows:[
      ['跨任期歷史教訓','9歲女童案橫跨吳志揚末期與鄭文燦初期；監察院認定篩案、訪視、風險評估、處遇、追蹤與跨單位聯繫都有重大缺失。'],
      ['2022–2026｜張善政','2023｜張善政 托嬰中心案有調閱420小時影像、裁罰與限制任職等實際處置；但2025｜張善政保母案與2026｜張善政脆弱家庭案都顯示「處理速度與風險評估品質」仍需檢驗。']
    ]
  },
  {
    no:'4-05', title:'高齡與長照', q:'家裡有人失能或變老，長照服務真的找得到嗎？',
    a:'長照網絡長期明顯變大。2017–2019｜鄭文燦 服務涵蓋率從20.25%升到49.77%，2025｜張善政社區照顧關懷據點／巷弄長照站已超過427處；但長者保護與督導品質仍有審計指出的執行缺口。',
    facts:['2017｜鄭文燦：長照涵蓋率 20.25%','2019｜鄭文燦：49.77%','2021｜鄭文燦：367 處據點｜2025｜張善政：超過427處'],
    rows:[
      ['2014–2022｜鄭文燦','長照2.0是中央制度，桃園負責地方快速落地與擴點；地方執行與服務觸及可以算入地方政府的貢獻。'],
      ['2022–2026｜張善政','接手成熟網絡後持續擴點與增加服務；112年度審計仍指出獨居長者緊急救援連線及部分督導訪視紀錄等問題，不能只用據點數判定長者保護已完整。']
    ]
  },
  {
    no:'4-06', title:'區域公平', q:'住不同區，得到的照顧資源差很多嗎？',
    a:'會。托育是目前最有完整行政區資料的例子：2024｜張善政全市覆蓋率38.29%，蘆竹62.15%，新屋11.03%，復興只有3.51%。其他服務也有在地落差，但沒有同樣完整的跨區結果序列就不硬排名。',
    facts:['蘆竹：62.15%','新屋：11.03%','復興：3.51%'],
    rows:[
      ['桃園實際發生的變化','總量變多，不代表服務平均落到每個生活圈。'],
      ['目前限制','托育有完整區域資料；兒保、早療與長照缺少一致的行政區實際成果，因此公平性只評到證據支持的程度。']
    ]
  }

];

const district = [
  ['蘆竹','62.15',100],
  ['中壢','46.38',75],
  ['桃園','43.35',70],
  ['全市','38.29',62],
  ['觀音','26.38',42],
  ['大溪','18.68',30],
  ['新屋','11.03',18],
  ['復興','3.51',6]
];

return `<div class="k-page">
<div class="k-subnav"><div class="inner">
<a href="#care">快速結論</a>
<a href="#care/d-term-quick">三任快速看</a>
<a href="#care/d-life">市民六問</a>
<a href="#care/d-childcare">家庭婦幼</a>
<a href="#care/d-early">安全網</a>
<a href="#care/d-longcare">高齡長照</a>
<a href="#care/d-control">政府影響</a>
<a href="#care/d-period">四個時期</a>
<a href="#care/d-reading">怎麼讀照顧數字</a>
<a href="#care/d-score">政府表現</a>
<a href="#care/d-final">最後判讀</a>
<a href="#care/d-sources">資料來源</a>
</div></div>

<section class="k-top"><div class="k-wrap">
<div class="k-hero"><div class="k-hero-grid">
<div>
<div class="k-kicker">👨‍👩‍👧 第 4 類｜社會安全網與全齡照顧</div>
<h1 class="k-title">當生活需要有人接手，桃園接得住嗎？</h1>
<p class="k-subtitle">這一頁不把所有「照顧」混在一起，而分成三條線看：<strong>家庭與婦幼支持</strong>、<strong>危機與社會安全網</strong>、<strong>高齡與長照</strong>；最後再用區域公平檢查，資源是不是只有部分生活圈拿得到。</p>
</div>
<div class="k-answer">
<small>這一頁目前看到的核心答案</small>
<ul class="k-answer-core-list"><li>桃園照顧網絡的主要基底，是在鄭文燦八年間建立與擴張。鄭1建立補助、公托、親子館與家庭支持，鄭2再擴大托育、早療與長照。</li><li>今天看到的托育、家庭支持與長照，是多年累積的結果；但服務變多，不等於每個家庭都用得到。</li><li>張善政任內新增好孕專車、定點臨托等生活型服務，但兒保、托育安全、處理時效與早療等待仍有缺口。</li></ul>
<div class="k-answer-meta">最後更新｜2026.09.15　｜　不只看據點與名額，也看服務是否真的到得了需要的人。</div>
</div>
</div></div>

<div class="k-stat-grid">
<div class="k-stat"><small>公共托育設施</small><strong>40 → 61處</strong><span class="k-side-note">2022｜鄭文燦 → 2026｜張善政</span></div>
<div class="k-stat"><small>托育資源覆蓋率</small><strong>27.98 → 38.29%</strong><span class="k-side-note">2022｜鄭文燦 → 2024｜可直接比較的</span></div>
<div class="k-stat"><small>早療分流初步結果</small><strong>平均18天</strong><span class="k-side-note">至2026/2｜綠色通道個案</span></div>
<div class="k-stat"><small>安全網最大限制</small><strong>執行品質</strong><span class="k-side-note">有制度，不等於每次都及時接住</span></div>
</div>
</div></section>

<section class="k-section beige d-section" id="d-term-quick"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">先看｜三任快速看</div>
<div class="k-side-title">先用 30 秒看懂：<br>三任各自把照顧政策推到哪裡？</div>
<div class="k-side-note">只想先知道誰建立、誰擴大、誰新增生活型服務，可以先看這裡；後面再用六問檢查實際效果。</div>
</div>
<div>
<h2 class="k-main-title">先分清「建立制度」、「擴大服務」與「危機時是否真的接得住」；政策項目多，不等於安全網就一定有效。</h2>
<div class="k-highlight d-quick-read-note"><strong>怎麼讀：</strong>這裡只整理本頁已查核的代表性政策演進；中央制度在地方落地會標成「地方執行／擴大」，不直接算成市長從零創設。</div>
</div>
</div>

<div class="k-period-card-grid d-term-grid">
<div class="k-period-card">
<h3>鄭文燦第一任</h3>
<div class="muted">2014–2018｜建立家庭支持與提早介入基底</div>
<div class="role">本任新推動</div>
<ul>
<li><strong>三讚福利</strong><br><span class="muted">2015：生育津貼、3歲以下育兒津貼等家庭經濟支持。</span></li>
<li><strong>守護家庭小衛星</strong><br><span class="muted">2017 起建立脆弱家庭的社區支持據點。</span></li>
</ul>
<div class="role">延續／擴大／地方落地</div>
<ul>
<li>公共托育與家庭支持據點持續布建</li>
<li>2018 準公共托育上路後，桃園增加地方加碼</li>
<li>長照 2.0 中央制度在桃園擴大地方服務觸及</li>
</ul>
</div>

<div class="k-period-card">
<h3>鄭文燦第二任</h3>
<div class="muted">2018–2022｜把既有托育、家庭支持與長照網絡做大</div>
<div class="role">主要擴大</div>
<ul>
<li><strong>公共托育增至 40 處</strong><br><span class="muted">2022 卸任前：20處公托＋20處公共托育家園。</span></li>
<li><strong>守護家庭小衛星增至 55 處</strong></li>
<li><strong>長照據點持續擴張</strong><br><span class="muted">2021：367處據點暨巷弄長照站。</span></li>
<li>友善托育地方加碼持續辦理</li>
</ul>
</div>

<div class="k-period-card">
<h3>張善政第一任</h3>
<div class="muted">2022–2026＊｜在既有網絡上增加更多生活型婦幼服務</div>
<div class="role">本任新推動</div>
<ul>
<li><strong>婦幼發展局</strong>、<strong>好孕專車</strong>、<strong>定點臨托</strong></li>
<li><strong>婦幼衛生所／早療綠色通道</strong></li>
<li>2026 新增特定家庭<strong>到宅坐月子</strong>與<strong>兒童安全座椅計程車</strong></li>
</ul>
<div class="role">延續／擴大</div>
<ul>
<li><strong>公共托育增至 61 處</strong></li>
<li>友善托育補助 2.0</li>
<li>守護家庭小衛星持續擴點，並補部分地區服務缺口</li>
<li>社區照顧關懷據點／巷弄長照站增至 427+ 處</li>
</ul>
</div>
</div>

<div class="d-quick-takeaway"><strong>30 秒看懂：</strong>鄭1先建立家庭補助、托育與脆弱家庭支持的基底；鄭2主要把托育、家庭支持與長照網絡規模化；張1則在既有網絡上增加好孕專車、臨托、婦幼衛生所等更貼近日常情境的服務。<strong>但兒少保護是否有效，不能用服務項目或據點數直接推論，仍要另外看風險評估、介入速度與實際保護結果。</strong></div>
<div class="k-footnote">＊張善政第一任尚未結束。三任快速看只整理代表性政策，不以項目數量直接評判任期好壞。</div>
<div class="d-deep-bridge">
<h3>想知道這些服務真的有沒有接住人？下面開始看六個問題。</h3>
<p>快速總覽先回答「誰做了什麼」；接下來再看托育、早療、脆弱家庭、兒少保護、長照與區域公平的實際結果。</p>
<a href="#care/d-life">從市民六問開始 ↓</a>
</div>
</div></section>

<section class="k-section white d-section" id="d-life"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">01｜先問我的生活</div><div class="k-side-title">平常需要照顧，<br>或真的出事時，政府接得住嗎？</div><div class="k-side-note">六個問題涵蓋不同生命階段與不同類型的照顧風險。</div></div>
<div><h2 class="k-main-title">「全齡照顧」要同時檢驗日常服務是否方便取得，以及危機發生時保護是否有效；只看據點數，會漏掉安全網最重要的那一半。</h2></div>
</div>
<div class="d-life-grid">
${life.map(x=>`<div class="d-life-card"><div class="k-kicker">${x.no}｜${x.title}</div><div class="q">${x.q}</div><div class="a">${x.a}</div><div class="d-facts">${x.facts.map(f=>`<div class="d-fact">${f}</div>`).join('')}</div><div class="d-attrib">${x.rows.map(r=>`<div class="d-attrib-row"><strong>${r[0]}</strong><span>${r[1]}</span></div>`).join('')}</div></div>`).join('')}
</div>
<div class="d-track-map" aria-label="本頁三條閱讀主線">
<a href="#care/d-childcare"><span>主線 A</span><strong>家庭與婦幼支持</strong><small>托育、生育育兒、早療</small></a>
<a href="#care/d-early"><span>主線 B</span><strong>危機與社會安全網</strong><small>脆弱家庭、提早介入、兒少保護</small></a>
<a href="#care/d-longcare"><span>主線 C</span><strong>高齡與長照</strong><small>長照服務、獨居與長者保護</small></a>
</div>
</div></section>

<section class="k-section beige d-section" id="d-childcare"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">02｜主線 A・家庭與婦幼支持｜托育</div><div class="k-side-title">供給確實變多，<br>但排得到和住哪裡仍然很重要。</div></div>
<div><h2 class="k-main-title">托育是 這一類裡目前證據最完整、也最能看到實際進步的一塊；但它不能代表整張社會安全網都同樣成功。</h2></div>
</div>

<div class="d-timeline-grid">
<div class="d-time-card"><small>2014｜吳志揚</small><strong>1</strong><p>桃園第一家公設民營龜山托嬰中心。</p></div>
<div class="d-time-card"><small>2019｜鄭文燦</small><strong>17</strong><p>11處公托＋6處公共托育家園。</p></div>
<div class="d-time-card"><small>2022｜鄭文燦卸任前</small><strong>40</strong><p>20處公托＋20處公共托育家園。</p></div>
<div class="d-time-card"><small>2026｜張善政</small><strong>61</strong><p>可收托約1,980名幼兒。</p></div>
</div>

<div class="k-chart-card">
<div class="k-chart-head"><div><div class="k-kicker">2022–2024｜同一套審計計算方式</div><strong>不只是據點增加，真正使用家外托育的比例也提高</strong></div><div><span class="k-big-num">19.00 → 27.08%</span><br><small class="muted">0–2歲家外送托率</small></div></div>
<svg class="k-svg" viewBox="0 0 860 320" role="img" aria-label="桃園托育覆蓋率與家外送托率">
<line x1="100" y1="245" x2="760" y2="245" stroke="#D6E0E7"/>
<rect x="190" y="100" width="90" height="145" rx="12" fill="#E6B9C9"/>
<rect x="310" y="48" width="90" height="197" rx="12" fill="#65798B"/>
<rect x="500" y="146" width="90" height="99" rx="12" fill="#E6B9C9"/>
<rect x="620" y="104" width="90" height="141" rx="12" fill="#65798B"/>
<text x="235" y="88" text-anchor="middle" font-size="19" font-weight="900">27.98%</text>
<text x="355" y="36" text-anchor="middle" font-size="19" font-weight="900">38.29%</text>
<text x="545" y="134" text-anchor="middle" font-size="19" font-weight="900">19.00%</text>
<text x="665" y="92" text-anchor="middle" font-size="19" font-weight="900">27.08%</text>
<text x="295" y="280" text-anchor="middle" font-size="15" fill="#30485F">托育資源覆蓋率</text>
<text x="605" y="280" text-anchor="middle" font-size="15" fill="#30485F">0–2歲家外送托率</text>
<text x="235" y="305" text-anchor="middle" font-size="14" fill="#30485F">2022｜鄭文燦</text>
<text x="355" y="305" text-anchor="middle" font-size="14" fill="#30485F">2024｜張善政</text>
<text x="545" y="305" text-anchor="middle" font-size="14" fill="#30485F">2022｜鄭文燦</text>
<text x="665" y="305" text-anchor="middle" font-size="14" fill="#30485F">2024｜張善政</text>
</svg>
</div>

<div class="d-case-grid">
<div class="d-case"><div class="k-kicker">供需仍沒有平衡</div><div class="big">3,286人</div><p>2024｜張善政公共托育候補。服務名額增加，不代表公托已經容易抽。</p></div>
<div class="d-case"><div class="k-kicker">區域落差仍很大</div><div class="big">62.15% ↔ 3.51%</div><p>2024｜張善政托育覆蓋率：蘆竹最高62.15%，復興最低3.51%。</p></div>
</div>

<div class="d-gap-grid">
<div class="d-gap-dark"><small>全市2024｜張善政</small><strong>38.29%</strong><p>但只有桃園、中壢、蘆竹3區高於全市平均。</p><p>平均值不等於每個家庭的實際生活。</p></div>
<div class="d-bars">${district.map(d=>`<div class="d-bar-row"><strong>${d[0]}</strong><div class="d-bar-track"><div class="d-bar-fill" style="width:${d[2]}%"></div></div><strong>${d[1]}%</strong></div>`).join('')}</div>
</div>
</div></section>

<section class="k-section white d-section" id="d-family-support"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">03｜主線 A・家庭與婦幼支持｜生活支持＋早療</div><div class="k-side-title">除了托育名額，<br>家庭日常與孩子發展有沒有被接住？</div></div>
<div><h2 class="k-main-title">家庭與婦幼支持不只看補助和托育：一邊是家長在懷孕、產後與育兒日常有沒有實際支援，另一邊是孩子出現發展疑慮時，能不能及早被發現、評估並進入療育。</h2></div>
</div>

<div class="k-highlight"><strong>這不是第七個市民問題。</strong>它是在補完整前面的「托育好不好找」：有小孩後的負擔不只有固定托育，還包括臨時沒人顧、產檢交通、產後支援，以及不同家庭付不付得起服務。</div>

<div class="k-period-card-grid">
<div class="k-period-card"><h3>鄭文燦第一任</h3><div class="muted">2014–2018｜建立經濟支持與托育基底</div><div class="role">先用現金補助與托育政策降低家庭固定支出</div><ul><li>2015｜推出「三讚福利」：生育津貼3萬元、3歲以下育兒津貼每月3,000元。</li><li>2018｜中央準公共托育上路後，桃園再加碼：準公共保母每月1,000元、準公共私托每月2,000元。</li><li>這些制度和公托／親子館布建一起，形成後續家庭支持的基底。</li></ul></div>

<div class="k-period-card"><h3>鄭文燦第二任</h3><div class="muted">2018–2022｜接軌中央制度、延續地方加碼</div><div class="role">從地方自有津貼，逐步轉成中央制度＋桃園地方加碼</div><ul><li>準公共保母1,000元、私托2,000元的地方友善托育補助持續辦理。</li><li>2021｜中央擴大育兒津貼後，桃園原3歲以下每月3,000元地方育兒津貼依銜接規劃落日。</li><li>本任重點更偏向托育網絡規模化，而不是再新增一套同類型現金津貼。</li></ul></div>

<div class="k-period-card"><h3>張善政第一任</h3><div class="muted">2022–2026＊｜增加更多「臨時、移動、產後」生活服務</div><div class="role">除了繼續補助與托育布建，政策工具開始處理更細碎的育兒情境</div><ul><li>2024｜婦幼發展局正式運作；定點臨托由4處擴至39處。</li><li>2024｜好孕專車上路；每次懷孕補助9,000元、每趟最高250元，2025年官方記錄20萬1,857搭乘人次。</li><li>2025｜友善托育補助2.0，針對公托第一序位等家庭補足準公共托育差額。</li><li>2026｜新增特定家庭到宅坐月子，以及0–6歲兒童安全座椅計程車服務。</li></ul></div>
</div>

<div class="d-case-grid">
<div class="d-case"><div class="k-kicker">好孕專車｜2024起</div><div class="big">9,000元</div><p>每次懷孕總補助；每趟最高250元。2025年搭乘20萬1,857人次，證明它不是只有制度存在，而是有大量實際使用。</p></div>
<div class="d-case"><div class="k-kicker">定點臨托｜2024擴張</div><div class="big">4 → 39處</div><p>把「臨時需要有人顧」從少數據點擴到親子館、婦幼館舍與家庭服務中心等場域。</p></div>
<div class="d-case"><div class="k-kicker">友善托育補助2.0｜2025</div><div class="big">補差額</div><p>特定弱勢與公托優先序位家庭送準公共托育時，讓實際負擔更接近公托；它是既有友善托育補助的再擴大，不是從零新創。</p></div>
<div class="d-case"><div class="k-kicker">到宅坐月子｜2026</div><div class="big">120–200小時</div><p>針對不利處境與多胞胎家庭，提供產婦照顧、新生兒育兒指導、簡易家事與月子餐製作。</p></div>
</div>


<div class="k-chart-card">
<div class="k-chart-head"><div><div class="k-kicker">早療｜家庭與婦幼支持的另一塊</div><strong>孩子疑似發展遲緩時，重點不是只有「有沒有早療中心」，而是能不能及早進入評估與療育</strong></div><div><span class="k-big-num">平均18天</span><br><small class="muted">至2026/2｜綠色通道個案</small></div></div>
<div class="d-case-grid">
<div class="d-case"><div class="k-kicker">過去的真正瓶頸</div><h3 class="h3">黃金期通報不足＋聯合評估等待過久</h3><p>112年度審計指出，疑似發展遲緩兒童在3歲以下黃金期的通報率未及5成，部分聯合評估等待時間過長；當時甚至有醫院待排可達數月到1年。</p><p class="muted">因此早療要看「及早發現、等多久、能不能開始療育」，不能只數服務據點。</p></div>
<div class="d-case"><div class="k-kicker">2025–2026｜張善政任內的新分流結果</div><h3 class="h3">婦幼衛生所開始把一部分需求從醫院長隊伍中分流出來</h3><p>至2026/2，綠色通道已轉介141名幼童，官方公布該批個案平均等待18天。</p><p class="muted">同一時間全市聯合評估仍有314人待排，因此18天只代表這個分流管道，不等於全市所有孩子都只等18天。</p></div>
</div>
<div class="k-highlight">這比單看「成立婦幼衛生所」更有意義：新制度已出現可測量的服務結果，但目前仍是局部管道的成果，不提前宣稱全市早療等待已解決。</div>
</div>
<div class="d-audit">
<small>任期交界要保守歸因</small>
<strong>生育津貼「第一胎3萬、第二胎4萬、第三胎以上5萬」自2022/12/25起適用，日期正好落在市長交接時點。</strong>
<p>因此這一頁只把它記成「交接時點生效的新制」，不直接寫成張善政從零創設，也不倒回去全算給鄭文燦。能確定的是：桃園的生育津貼制度早在鄭文燦第一任已存在，2022年底再改為依胎次加碼。</p>
</div>

<div class="k-footnote"><strong>這些數字能告訴我們什麼：</strong>補助金額、據點數與搭乘人次可以證明「政府提供了什麼」以及「有沒有人使用」；但不能直接證明生育率因此提高，也不能單靠使用量判定所有家庭的育兒壓力都已下降。</div>
</div></section>

<section class="k-section beige d-section" id="d-early"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">04｜主線 B・危機與社會安全網｜提早介入</div><div class="k-side-title">不要等到真的出事，<br>能不能更早把家庭接住？</div></div>
<div><h2 class="k-main-title">危機安全網的第一關不是安置，而是能不能在家庭風險惡化前看見問題、提供課後照顧、關懷與資源連結，避免事情一路走到更嚴重的保護案件。</h2></div>
</div>

<div class="d-case-grid">
<div class="d-case">
<div class="k-kicker">脆弱家庭｜守護家庭小衛星</div>
<h3 class="h3">鄭文燦建立，張善政任內補地區漏洞</h3>
<p>2017｜鄭文燦開始推動，2022｜鄭文燦已有55處；2024｜張善政審計時已有72處，但當時188所國小中只有94所納入課後臨托服務範圍。</p>
<div class="arrow">新屋 9.09% → 63.64%</div>
<p class="muted">審計要求改善後，到2025｜張善政 6月新屋課後臨托涵蓋率明顯提高。這是「既有制度被發現有洞 → 本任期補洞」的乾淨案例。</p>
</div>
<div class="d-case">
<div class="k-kicker">怎麼判斷「提早介入」有沒有作用？</div>
<h3 class="h3">不能只數據點，要看原本接不到的地方有沒有真的補上</h3>
<p>守護家庭小衛星的價值，是讓家庭在危機變嚴重以前，就有課後照顧、關懷與資源連結。新屋涵蓋率改善可以證明特定地區的服務缺口有被補強。</p>
<p class="muted">但目前沒有一致的全市結果資料可以直接證明所有脆弱家庭的風險都因此下降，所以不把「據點變多」直接寫成「危機已減少」。</p>
</div>
</div>
</div></section>

<section class="k-section white d-section" id="d-protection"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">05｜主線 B・危機與社會安全網｜兒少保護</div><div class="k-side-title">「有通報」之後，<br>孩子真的安全了嗎？</div></div>
<div><h2 class="k-main-title">兒保不能用據點數來評。真正要看的是：通報有沒有被正確辨識、風險有沒有評估對、該安置時有沒有及時介入，之後有沒有追蹤到底。</h2></div>
</div>

<div class="d-protect-flow">
<div class="d-protect-step"><small>01｜通報</small><strong>有沒有被接住</strong><p>學校、醫療、托育或民眾通報後，不能只停在「收到案件」。</p></div>
<div class="d-protect-step"><small>02｜風險評估</small><strong>判斷準不準</strong><p>沒有達緊急安置門檻，不代表後續就可以停止追蹤。</p></div>
<div class="d-protect-step"><small>03｜保護處置</small><strong>該出手時有沒有出手</strong><p>安置、停止托育、移送調查或其他安全計畫要跟風險相稱。</p></div>
<div class="d-protect-step"><small>04｜追蹤與裁處</small><strong>問題有沒有真的停止</strong><p>訪視很多次、最後有裁罰，都不能取代對孩子最終安全的確認。</p></div>
</div>

<div class="d-evidence-grid">
<div class="d-evidence"><span class="tag">歷史上確定失靈</span><h3>9歲女童遭通報8次，仍持續受虐</h3><p>事件發生於2012–2015，橫跨吳志揚末期與鄭文燦初期。監察院2016｜鄭文燦正式糾正桃園家防中心，認定篩案、家訪、危險評估、安全計畫、委外處遇、追蹤與跨單位聯繫都有缺失。</p><p class="muted">這是一個足以證明「有通報不等於有保護」的正式監督案例，但不拿單一舊案直接代表今天整個桃園兒保體系。</p></div>

<div class="d-evidence"><span class="tag">2023｜張善政｜實際有處置</span><h3>私立托嬰中心不當照顧案</h3><p>社會局接獲通報後調閱約420小時監視影像，認定2名托育人員不當對待，裁罰、限制不得擔任托育人員，並裁罰機構、終止準公共合作。</p><p class="muted">這個案例證明現行制度並非一律「通報後不處理」。</p></div>

<div class="d-evidence"><span class="tag">2025｜張善政｜處理時效爭議</span><h3>居家保母疑似虐童案</h3><p>案件5月23日已通報，7月13日仍因接近兩個月的處理期遭質疑；婦幼局表示調查後認定違法，最終廢止保母居家托育服務登記證。</p><p class="muted">比較準確的判讀是「最終有裁處，但時效受到質疑」，不是「市府完全沒有處理」。</p></div>

<div class="d-evidence"><span class="tag">2026｜風險判斷仍待檢驗</span><h3>脆弱家庭幼童不當照護爭議</h3><p>社會局表示2024｜張善政 7月起已列案，期間訪視與聯繫78次，依當時事證未達緊急安置要件；後續出現新的不當照護資訊後才進一步安置。</p><p class="muted">現有資料不足以認定社工怠惰；真正值得問的是：長期追蹤下的風險評估是否足夠敏感、何時應提高保護層級。</p></div>
</div>

<div class="d-audit">
<small>112年度桃園市總決算審核報告</small>
<strong>審計部直接指出：托育量能增加，但「無法有效降低托嬰中心照顧者對兒童行為不當及虐待情事」。</strong>
<p>這是比單一新聞更重要的制度訊號。它表示托育政策不能只評名額與送托率，托育品質與兒童安全必須一起進 實際成果。</p>
</div>
</div></section>

<section class="k-section beige d-section" id="d-longcare"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">06｜主線 C・高齡與長照</div><div class="k-side-title">服務網有長大，<br>保護網也一樣可靠嗎？</div></div>
<div><h2 class="k-main-title">長照據點與服務涵蓋率長期有明顯進步，但「有很多據點」和「失能、獨居或受虐長者都能被妥善保護」仍要分開。</h2></div>
</div>

<div class="k-chart-card">
<div class="k-chart-head"><div><div class="k-kicker">長照2.0地方落地｜同一官方涵蓋率序列</div><strong>2017–2019｜鄭文燦桃園長照服務涵蓋率快速提高</strong></div><div><span class="k-big-num">20.25 → 49.77%</span></div></div>
<svg class="k-svg" viewBox="0 0 860 300" role="img" aria-label="桃園長照服務涵蓋率">
<line x1="120" y1="235" x2="740" y2="235" stroke="#D6E0E7"/>
<polyline points="190,190 430,140 670,70" fill="none" stroke="#2F4964" stroke-width="5"/>
${[['190','190','20.25%','2017｜鄭文燦'],['430','140','32.26%','2018｜鄭文燦'],['670','70','49.77%','2019｜鄭文燦']].map(x=>`<circle cx="${x[0]}" cy="${x[1]}" r="8" fill="#FFFFFF" stroke="#2F4964" stroke-width="4"/><text x="${x[0]}" y="${+x[1]-18}" text-anchor="middle" font-size="18" font-weight="900">${x[2]}</text><text x="${x[0]}" y="270" text-anchor="middle" font-size="15" fill="#30485F">${x[3]}</text>`).join('')}
</svg>
<div class="k-highlight">長照2.0是中央政策；桃園市府拿的是地方落地、擴點與營運的貢獻，不寫成任一市長「創造長照2.0」。</div>
</div>

<div class="d-timeline-grid">
<div class="d-time-card"><small>2019｜鄭文燦</small><strong>313處</strong><p>社區照顧關懷據點；271處已升級巷弄長照站。</p></div>
<div class="d-time-card"><small>2021｜鄭文燦</small><strong>367處</strong><p>據點暨巷弄長照站。</p></div>
<div class="d-time-card"><small>2023/8｜張善政</small><strong>388處</strong><p>張任第一年持續擴點。</p></div>
<div class="d-time-card"><small>2025｜張善政</small><strong>427+處</strong><p>社區照顧關懷據點與巷弄長照站。</p></div>
</div>

<div class="d-audit">
<small>同樣來自112年度審計</small>
<strong>長者保護仍有執行缺口。</strong>
<p>審計指出獨居長者緊急救援連線比率偏低，部分受委託機構督導訪視紀錄也有未覈實情形。這使 這一類的長照評估不能只停在「據點越來越多」。</p>
</div>
</div></section>

<section class="k-section white d-section" id="d-control"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">07｜政府能控制多少</div><div class="k-side-title">照顧或保護沒有接住，<br>能直接算市長責任嗎？</div></div>
<div><h2 class="k-main-title">地方政府對公托布建、托育監管、兒保風險評估、家庭服務、地方早療整合與長照據點都有直接責任；但中央制度、醫療量能與全國人力市場仍會影響結果。</h2></div>
</div>
<div class="k-control">
<div><small>地方政府影響程度</small><div class="level">中高</div><p>尤其「通報後怎麼處理、托育違規怎麼裁處、家庭風險怎麼追蹤」是地方政府可以被很直接檢驗的部分。</p></div>
<div><h3>地方政府可以直接影響</h3><ul><li>公共托育設施與名額</li><li>托嬰中心與保母監管、裁處</li><li>兒保篩案、訪視、風險評估與安置</li><li>家庭服務中心、小衛星配置</li><li>早療地方分流與社政介接</li><li>長照據點與地方服務品質</li></ul></div>
<div><h3>地方政府不能單獨控制</h3><ul><li>中央準公共托育制度</li><li>長照2.0整體制度與中央補助</li><li>醫院聯合評估整體醫療量能</li><li>全國托育、社工與長照人力市場</li><li>家庭本身隱匿風險或拒絕服務</li></ul></div>
</div>
</div></section>

<section class="k-section beige d-section" id="d-period"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">08｜四個時期角色</div><div class="k-side-title">誰建立、誰規模化，<br>又有哪些安全網問題沒有被解決？</div></div>
<div><h2 class="k-main-title">這裡不只列「做了什麼」，也把同一任期留下的限制放進來。</h2></div>
</div>

<div class="k-period-card-grid">
<div class="k-period-card"><h3>吳志揚</h3><div class="muted">2010–2014｜吳志揚觀察區間</div><div class="role">公共托育起點＋兒保歷史失靈的一部分</div><ul><li>2014｜吳志揚桃園第一家公設民營托嬰中心揭牌</li><li>9歲女童受虐案部分通報與延誤發生於本任期</li><li>提醒：既有安全網不是「有制度就等於有效」</li></ul></div>

<div class="k-period-card"><h3>鄭文燦第一任</h3><div class="muted">2014–2018｜鄭文燦</div><div class="role">托育、家庭支持、安全網與長照擴張起步</div><ul><li>2015｜鄭文燦「三讚福利」建立生育、育兒與長者醫療負擔支持</li><li>公共托育開始跨區規模化，2018再銜接準公共托育並做地方加碼</li><li>2017｜鄭文燦守護家庭小衛星啟動；中央長照2.0在桃園地方落地</li><li>2016｜鄭文燦監察院糾正的9歲女童案也跨入本任期，暴露兒保機制缺失</li></ul></div>

<div class="k-period-card"><h3>鄭文燦第二任</h3><div class="muted">2018–2022｜鄭文燦</div><div class="role">照顧服務規模化，並延續準公共托育地方加碼</div><ul><li>公共托育到2022｜鄭文燦底達40處，友善托育地方加碼持續辦理</li><li>小衛星擴至55處，長照據點持續快速擴張</li><li>地方育兒津貼逐步接軌中央擴大制度</li><li>卸任時公托候補仍為可收托量2.35倍</li></ul></div>

<div class="k-period-card"><h3>張善政第一任</h3><div class="muted">2022–2026｜張善政＊</div><div class="role">托育再擴張＋生活型婦幼服務＋早療分流，但保護品質仍要看結果</div><ul><li>公共托育40→61處，實際送托率提高</li><li>婦幼發展局成立後，定點臨托、好孕專車、友善托育2.0與產後到宅等生活型服務增加</li><li>婦幼衛生所、早療綠色通道與小衛星區域補洞有明確增量</li><li>112年度審計與2025–2026｜張善政個案仍顯示托育安全、處理時效與風險評估需要持續檢驗</li></ul></div>
</div>
</div></section>

<section class="k-section white d-section" id="d-reading"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">09｜怎麼讀照顧數字</div><div class="k-side-title">服務變多，<br>為什麼還不能直接說安全網變好？</div></div>
<div><h2 class="k-main-title">照顧政策最容易把「有制度、有據點、有訪視」當成最終結果，這一頁刻意把它們拆開。</h2></div>
</div>

<div class="d-reading-grid">
<div class="d-reading"><div class="k-kicker">01</div><h3>公托據點增加</h3><div class="neq">≠</div><h3>公托一定抽得到</h3><p class="muted">2024｜張善政仍有3,286人候補。</p></div>
<div class="d-reading"><div class="k-kicker">02</div><h3>有社工訪視很多次</h3><div class="neq">≠</div><h3>風險評估一定正確</h3><p class="muted">真正結果是孩子有沒有持續處於危險。</p></div>
<div class="d-reading"><div class="k-kicker">03</div><h3>有通報、有調查</h3><div class="neq">≠</div><h3>處理速度沒有問題</h3><p class="muted">兒保與托育安全還要看時效、保護與後續。</p></div>
<div class="d-reading"><div class="k-kicker">04</div><h3>成立新機關</h3><div class="neq">≠</div><h3>結果立刻變好</h3><p class="muted">婦幼衛生所要看等待與實際轉介；長照也不能只數據點。</p></div>
</div>
</div></section>

<section class="k-section beige d-section" id="d-score"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">10｜政府表現</div><div class="k-side-title">把「有做事」和<br>「真的接住人」分開之後呢？</div></div>
<div><h2 class="k-main-title">托育與早療有清楚進展，但把兒少保護、托育安全與早療及時性一起納入後，張善政第一任的「實際成果」不宜再給到4分。</h2></div>
</div>

<div class="k-score-top">
<div class="k-score"><small>執行力</small><p>托育擴點、婦幼生活支持、早療分流與安全網改善是否落地。</p><strong>良好</strong>4／5</div>
<div class="k-score"><small>觸及程度</small><p>是否有更多家庭真正使用到托育、交通、家庭支持與長照。</p><strong>良好</strong>4／5</div>
<div class="k-score"><small>實際成果</small><p>不只看使用增加，也看安全、等待、保護與處理品質。</p><strong>普通</strong>3／5</div>
<div class="k-score"><small>長期影響</small><p>是否形成可持續、可靠的全齡照顧與保護體系。</p><strong>普通</strong>3／5</div>
<div class="k-score"><small>公平性</small><p>不同地區、偏區與脆弱家庭是否同樣取得服務。</p><strong>普通</strong>3／5</div>
</div>

<div class="k-score-table">
<div class="k-cell head">任期</div><div class="k-cell head">執行</div><div class="k-cell head">觸及</div><div class="k-cell head">成果</div><div class="k-cell head">影響</div><div class="k-cell head">公平</div>

<div class="k-cell"><strong>鄭文燦第一任</strong><br><small>2014–2018｜鄭文燦</small></div>
<div class="k-cell"><strong>4</strong><br><small>托育網絡、小衛星與長照地方落地都有實質推進。</small></div>
<div class="k-cell"><strong>3</strong><br><small>從低基底快速擴張，但仍處早期布建。</small></div>
<div class="k-cell"><strong>3</strong><br><small>服務增加，但跨任期兒保失靈案例提醒保護品質仍有缺口。</small></div>
<div class="k-cell"><strong>3</strong><br><small>建立後續規模化的重要基礎。</small></div>
<div class="k-cell"><strong>—</strong><br><small>早期可直接比較的區域資料不足。</small></div>

<div class="k-cell"><strong>鄭文燦第二任</strong><br><small>2018–2022｜鄭文燦</small></div>
<div class="k-cell"><strong>4</strong><br><small>公共托育、長照與家庭支持都成為全市型網絡。</small></div>
<div class="k-cell"><strong>4</strong><br><small>服務觸及顯著擴大。</small></div>
<div class="k-cell"><strong>3</strong><br><small>長照與托育量能提高，但公托供需仍明顯失衡，安全與及時性資料不足以給4。</small></div>
<div class="k-cell"><strong>3</strong><br><small>成熟體系形成，但品質結果仍需追。</small></div>
<div class="k-cell"><strong>3</strong><br><small>各區資源不均仍存在。</small></div>

<div class="k-cell"><strong>張善政第一任</strong><br><small>2022–2026｜張善政＊</small></div>
<div class="k-cell"><strong>4</strong><br><small>托育再擴張、婦幼治理、早療分流與小衛星補洞都有落地。</small></div>
<div class="k-cell"><strong>4</strong><br><small>家外送托率增加；好孕專車2025年達20萬1,857搭乘人次，早療新管道也真正有人使用。</small></div>
<div class="k-cell"><strong>3</strong><br><small>托育與婦幼服務使用增加可確認；但使用量不能直接證明家庭負擔下降，且托育安全、兒保時效、風險評估與全市早療等待仍有混合結果。</small></div>
<div class="k-cell"><strong>3</strong><br><small>新制度有潛力，但可靠保護與長期效果仍待追。</small></div>
<div class="k-cell"><strong>3</strong><br><small>托育與家庭支持仍有明顯區域落差。</small></div>
</div>
</div></section>

<section class="k-section dark d-section" id="d-final"><div class="k-final">
<div class="num">11｜最後判讀</div>
<h2>所以，桃園的社會安全網與全齡照顧有進步嗎？</h2>
<p><strong>有，但三條線的進展不一樣。</strong>家庭與婦幼支持最容易看到服務擴張：公共托育從單點變成全市網絡，家庭支持也從早期的生育／育兒津貼與托育加碼，逐步延伸到臨時托育、孕產婦交通與產後到宅；高齡與長照的服務網也持續變密。相較之下，危機與社會安全網真正需要檢驗的，仍是風險判斷、處理時效與保護品質。</p>
<p>如果把照顧服務與兒少保護一起看，結論會更完整：<strong>「服務網變密」不等於「安全網在最危急時一定接得住」。</strong>桃園歷史上曾有被監察院正式認定的兒保失靈，近年也仍有托育安全、處理時效與風險評估爭議；審計部亦指出托嬰不當對待與長者保護執行仍有缺口。</p>
<p><strong>鄭文燦八年</strong>的重要角色，是先建立生育／育兒現金支持與托育地方加碼，再把托育、長照與家庭支持做成較完整的全市型體系；<strong>張善政任內</strong>則在成熟基礎上繼續增加托育供給，並新增臨托、好孕專車、產後到宅等生活型婦幼服務，以及新的早療分流工具。</p>
<p>所以目前最準確的結論是：<strong>桃園的照顧資源確實進步，但「保護品質」仍是這一面向不能被據點數與補助數掩蓋的弱點。</strong></p>
</div></section>

<section class="k-section white d-section" id="d-sources"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">資料來源</div><div class="k-side-title">這一頁主要依據哪些資料？</div></div>
<div><h2 class="k-main-title">優先使用監察院、審計部、市府原始統計、主管機關與正式制度文件；家庭支持看「制度何時開始、誰擴大、是否真的被使用」，個案新聞只用來檢查安全網實際運作。</h2></div>
</div>

<div class="d-source-list">
<a href="https://www.cy.gov.tw/News_Content.aspx?n=124&s=7656&sms=8912" target="_blank" rel="noopener noreferrer">監察院｜9歲女童遭持續虐待、糾正桃園家防中心<small>2012–2015共8次通報；正式認定篩案、訪視、風險評估、處遇、追蹤與橫向聯繫等兒保機制有重大缺失。</small></a>
<a href="https://auditreport.audit.gov.tw/Book/ChapterOpinion/638569759635600262381f0661c2e249a58f8bae5f3721ec71" target="_blank" rel="noopener noreferrer">審計部｜112年度桃園市社福審核意見<small>同時指出托嬰不當對待／虐待、早療通報與等待、獨居長者保護等執行缺口。</small></a>
<a href="https://sab.tycg.gov.tw/News_Content.aspx?n=7303&s=704492&sms=11860" target="_blank" rel="noopener noreferrer">桃園市社會局｜2023｜張善政托嬰中心不當照顧案<small>調閱約420小時影像，對托育人員及機構裁罰、限制任職並終止準公共合作。</small></a>
</div>

<details class="d-source-more">
<summary>查看更多資料來源</summary>
<div class="d-source-list">
<a href="https://www.cna.com.tw/news/aloc/202507130068.aspx" target="_blank" rel="noopener noreferrer">中央社｜2025｜張善政居家保母疑似虐童案<small>5月23日通報、7月中遭質疑處理近2個月；最終廢止居家托育服務登記證。</small></a>
<a href="https://sab.tycg.gov.tw/News_Content.aspx?n=7303&s=1671796" target="_blank" rel="noopener noreferrer">桃園市社會局｜2026｜張善政脆弱家庭幼童不當照護爭議<small>市府稱2024｜張善政 7月起列案、期間訪視與聯繫78次，後續新事證出現後安置；現有資料不足以直接認定怠惰。</small></a>
<a href="https://gazette.tycg.gov.tw/TYBulletin/Home/ViewMain/171" target="_blank" rel="noopener noreferrer">桃園縣政府公報｜2014｜吳志揚第一家公設民營龜山托嬰中心<small>確認公共托育在鄭文燦上任前已開始。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=641404" target="_blank" rel="noopener noreferrer">桃園市政府｜2019｜鄭文燦公共托育布建<small>11處公托＋6處公共托育家園。</small></a>
<a href="https://auditreport.audit.gov.tw/ServerFile/Download/638252952070338074be53a7bed1bd4bb8b863af2f0c1b2261?isPaging=False" target="_blank" rel="noopener noreferrer">審計部｜2022｜鄭文燦公共托育供需<small>可收托1,175人、候補2,757人。</small></a>
<a href="https://ws.tycg.gov.tw/001/Upload/152/relfile/15006/1239571/6ae5b439-0945-4a29-8c32-2e618c0ae416.pdf" target="_blank" rel="noopener noreferrer">審計資料｜2022–2024托育覆蓋與區域差距<small>覆蓋率27.98%→38.29%、家外送托率19.00%→27.08%，並提供行政區差距。</small></a>
<a href="https://dowcd.tycg.gov.tw/News_Content.aspx?n=16345&s=1626239" target="_blank" rel="noopener noreferrer">婦幼發展局｜2026｜張善政公共托育現況<small>61處公共托育設施、可收托1,980名幼兒。</small></a>
<a href="https://www.audit.gov.tw/p/405-1000-11141%2Cc502.php?Lang=zh-tw" target="_blank" rel="noopener noreferrer">審計部｜守護家庭小衛星區域改善<small>新屋課後臨托涵蓋率由9.09%改善至63.64%。</small></a>
<a href="https://auditreport.audit.gov.tw/ServerFile/Get/6385697700841498605ee553f9b0ef4388aff53fad7caca7c1" target="_blank" rel="noopener noreferrer">審計部｜早期療育審核意見<small>3歲以下通報率未及5成、聯合評估等待過久與失聯個案追蹤問題。</small></a>
<a href="https://wc-phc.tycg.gov.tw/cp.aspx?n=22091" target="_blank" rel="noopener noreferrer">桃園市婦幼衛生所｜設立目的<small>以前篩、分流、轉診與社政介接降低聯合評估待排。</small></a>
<a href="https://food-safety.tycg.gov.tw/News_Content.aspx?n=4&s=6170&sms=10146" target="_blank" rel="noopener noreferrer">桃園市政府｜婦幼衛生所成立一周年成果<small>至2026｜張善政 2月綠色通道轉介141名幼童，該批平均等待18天；全市當時仍有314人待排。</small></a>
<a href="https://sab.tycg.gov.tw/News_Content.aspx?n=7303&s=704181" target="_blank" rel="noopener noreferrer">桃園市政府社會局｜長照2.0地方試辦<small>確認2016｜鄭文燦底楊梅、復興地方試辦與中央制度關係。</small></a>
<a href="https://ws.tycg.gov.tw/001/Upload/152/relfile/15006/1239571/8.pdf" target="_blank" rel="noopener noreferrer">審計資料｜2017–2019｜鄭文燦長照服務涵蓋率<small>20.25%→32.26%→49.77%。</small></a>
<a href="https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=1589115" target="_blank" rel="noopener noreferrer">桃園市政府｜2025｜張善政社區照顧關懷據點<small>超過427處據點暨巷弄長照站。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=300243" target="_blank" rel="noopener noreferrer">桃園市政府｜2015｜鄭文燦「三讚福利」<small>生育津貼3萬元、3歲以下幼兒每月3,000元育兒津貼，以及65歲以上長者健保費補助。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=638862" target="_blank" rel="noopener noreferrer">桃園市政府｜2018｜鄭文燦準公共托育地方加碼<small>準公共保母每月加碼1,000元、準公共私立托嬰中心每月加碼2,000元；並說明地方育兒津貼後續與中央新制銜接。</small></a>
<a href="https://www.tycg.gov.tw/News_Content.aspx?n=10&s=312081" target="_blank" rel="noopener noreferrer">桃園市政府｜2021｜鄭文燦友善托育補助持續辦理<small>官方仍記載準公共私托每月2,000元、準公共居家托育每月1,000元地方補助，確認第二任持續執行。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=1200149" target="_blank" rel="noopener noreferrer">桃園市政府｜2024｜張善政婦幼發展局正式運作<small>2024/1/1正式運作，作為婦女、兒童、新住民與家庭支持的專責治理架構。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=1357853&sms=7885" target="_blank" rel="noopener noreferrer">桃園市政府｜2024｜張善政定點臨托擴張<small>原有4處，2024擴至39處，新增親子館、婦幼館舍與家庭服務中心等場域。</small></a>
<a href="https://dowcd.tycg.gov.tw/News_Content.aspx?n=18052&s=1511276&sms=18808" target="_blank" rel="noopener noreferrer">桃園市婦幼發展局｜好孕專車<small>每次懷孕總補助9,000元、每趟最高250元，支援產檢、生產、產後與嬰兒醫療等交通需求。</small></a>
<a href="https://sdgs.tycg.gov.tw/cp.aspx?n=20864" target="_blank" rel="noopener noreferrer">桃園市永續指標｜好孕專車搭乘人次<small>官方指標記載2025年實績20萬1,857人次；此數字代表服務使用量，不直接代表生育率或育兒壓力改善。</small></a>
<a href="https://dowcd.tycg.gov.tw/News_Content.aspx?n=16345&s=1445682" target="_blank" rel="noopener noreferrer">桃園市婦幼發展局｜2025｜張善政友善托育補助2.0<small>針對公托第一序位等家庭，補足準公共托育與公托自付額差距；屬既有友善托育補助的擴大。</small></a>
<a href="https://dowcd.tycg.gov.tw/News_Content.aspx?n=24913&s=1599109&sms=20536" target="_blank" rel="noopener noreferrer">桃園市婦幼發展局｜2026｜張善政到宅坐月子<small>不利處境最高120小時、雙胞胎160小時、三胞胎200小時，提供產婦照顧、育兒指導、家務與月子餐。</small></a>
<a href="https://dowcd.tycg.gov.tw/News_Content.aspx?n=18052&s=1605250&sms=18808" target="_blank" rel="noopener noreferrer">桃園市婦幼發展局｜2026｜張善政兒童安全座椅計程車<small>0–6歲幼童家庭可使用附安全座椅的合作計程車服務。</small></a>
<a href="https://gazette.tycg.gov.tw/TYBulletin/Home/ViewMain/477" target="_blank" rel="noopener noreferrer">桃園市政府公報｜2022/12/25起生育津貼新制<small>第一胎3萬元、第二胎4萬元、第三胎以上5萬元，多胞胎每名另加1萬元；生效日在市長交接時點，因此本頁不做單一任期首創歸因。</small></a>
</div>
</details>

<div class="k-footnote compact-note"><strong>資料怎麼看</strong><ul class="compact-note-list"><li>家庭補助、托育、婦幼服務、兒保、早療、長照是不同結果，不混成一個分數。</li><li>補助金額／搭乘人次可證明服務存在與使用，不直接等於生育率、家庭負擔、安全或品質改善。</li><li>個案只用來驗證制度運作，不從少數事件推論整體兒虐率或社工失職率。</li></ul></div>
</div></section>
</div>`}
