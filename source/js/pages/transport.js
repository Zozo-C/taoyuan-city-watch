function transport(){
const cityQuestions = [
  {
    no:'5-01', title:'塞車與通勤', q:'每天上下班有比較不塞嗎？',
    ans:'部分瓶頸與路口效率有改善，但目前沒有足夠一致的全市長期通勤時間序列，可以直接宣稱「桃園整體已明顯變順」。',
    facts:['部分路口與瓶頸有旅行時間改善資料','智慧號誌與路口優化持續擴大','全市長期通勤體感仍缺一致資料'],
    before:'2014–2022｜鄭文燦：交通系統與路網持續擴張，但目前沒有一條足以代表全市通勤時間的完整長序列。',
    now:'2022–2026｜張善政：張善政任內較明確的增量，是智慧號誌、路口與瓶頸的精準改善。'
  },
  {
    no:'5-02', title:'路況與道路使用', q:'路有比較好開嗎？',
    ans:'路口設計、偏心左轉、通學安全等精準改善增加，但「全市路好不好開」仍缺一套足以長期比較的完整結果資料。',
    facts:['危險路口與偏心左轉持續改善','通學安全與道路辨識度提高','全市路況體感仍不足以量化'],
    before:'2014–2022｜鄭文燦：道路、人行與路口改善本來就持續存在，並不是 2022｜鄭文燦 後才開始。',
    now:'2022–2026｜張善政：張任內偏心左轉、危險路口、通學環境等精準改善更有辨識度。'
  },
  {
    no:'5-03', title:'停車', q:'車有比較好停嗎？',
    ans:'停車供給與智慧管理都在增加，但熱門區域的供需問題沒有因此消失；全市有新增，不代表你家附近一定更好停。',
    facts:['智慧停車管理深化','停車供給持續增加','熱門區域供需仍可能緊張'],
    before:'2014–2022｜鄭文燦：停車場與停車供給持續增加，屬跨任期累積。',
    now:'2022–2026｜張善政：張任內較鮮明的是智慧停車管理深化，以及既有停車工程持續推進。'
  },
  {
    no:'5-04', title:'道路安全', q:'現在上路有比較安全嗎？',
    ans:'2025｜張善政 30 日道路死亡降至 241 人，較 2024｜張善政的 287 人少 46 人，這是明確改善；但高風險駕駛與整體死亡水準仍不足以說「問題已解決」。',
    facts:['2024｜張善政：287 人','2025｜張善政：241 人','酒駕、毒駕、無照仍是高風險來源'],
    before:'2014–2022｜鄭文燦：道路安全是長期治理問題，交通建設增加並沒有讓死亡風險同步漂亮下降。',
    now:'2022–2026｜張善政：張任內 2024｜張善政 曾反彈到 287 人，2025｜張善政 再降到 241 人，因此只能說「近期改善」，不能把整段任期包裝成一路變好。'
  },
  {
    no:'5-05', title:'公共運輸', q:'如果我不開車，真的比較方便嗎？',
    ans:'比 2014｜吳志揚 多很多選擇是真的：公共自行車、機場捷運、捷運綠線工程與通勤月票都擴張了移動選項；但公車可靠度與軌道建設真正完成並提供服務仍決定日常體感。',
    facts:['2017｜鄭文燦 機場捷運營運','公共自行車持續擴張','捷運綠線仍是跨任期工程'],
    before:'2014–2022｜鄭文燦：公共自行車、機場捷運投入營運、捷運綠線工程化，是公共運輸擴張最明顯的階段。',
    now:'2022–2026｜張善政：張任內主要是通勤月票共同執行、綠線續建，以及既有公車／小型路網持續優化。'
  },
  {
    no:'5-06', title:'步行與自行車', q:'桃園有變得比較適合走路嗎？',
    ans:'通學廊道、路口改善與公共自行車持續推進，方向明確；但不同區域的人行環境差距仍大，還不足以說桃園已完成全面人本交通轉型。',
    facts:['通學與路口安全改善','公共自行車選項增加','區域落差仍是主要問題'],
    before:'2014–2022｜鄭文燦：公共自行車與人行環境改善持續擴張，屬長期累積。',
    now:'2022–2026｜張善政：張任內通學廊道、危險路口與行人安全等精準治理更明顯，但區域落差仍未消失。'
  }
];

return `<div class="k-page">
<div class="k-subnav"><div class="inner">
<a href="#transport">快速結論</a>
<a href="#transport/e-life">市民六問</a>
<a href="#transport/e-long">長期趨勢</a>
<a href="#transport/e-control">政府影響</a>
<a href="#transport/e-period">四個時期</a>
<a href="#transport/e-feel">體感怎麼驗證</a>
<a href="#transport/e-score">政府表現</a>
<a href="#transport/e-final">最後判讀</a>
<a href="#transport/e-investigation">延伸調查</a>
<a href="#transport/e-sources">資料來源</a>
</div></div>

<section class="k-top"><div class="k-wrap">
<div class="k-hero"><div class="k-hero-grid">
<div>
<div class="k-kicker">🚌 第 5 類｜交通與移動</div>
<h1 class="k-title">桃園這幾年，移動有變得更好嗎？</h1>
<p class="k-subtitle">先不要看政府蓋了多少、宣布多少。回到一個普通市民真正會問的問題：我每天出門，有沒有比較不塞、比較好停、比較安全，也更容易不用開車？</p>
<div class="e-range">長期觀察：2014–2026　｜　2014–2022｜鄭文燦　｜　2022–2026｜張善政</div>
</div>
<div class="k-answer">
<small>這一頁目前看到的核心答案</small>
<strong>不能說交通停滯。桃園的交通選項持續增加，部分道路安全與治理效率也確實改善；但對塞車、停車、公車可靠度與步行環境，目前缺乏足夠一致、能代表全市的長期結果資料，因此不能宣稱多數市民已明顯有感改善。</strong>
<div class="k-answer-meta">長期觀察 2014–2026｜2014–2022｜鄭文燦｜2022–2026｜張善政</div>
</div>
</div></div>

<div class="k-stat-grid">
<div class="k-stat"><small>交通有沒有停滯</small><strong>沒有完全停滯</strong><span class="k-side-note">2014–2026 桃園實際發生的變化</span></div>
<div class="k-stat"><small>公共運輸選項</small><strong>明顯增加</strong><span class="k-side-note">2014–2026 長期結構</span></div>
<div class="k-stat"><small>2025｜張善政 道路死亡</small><strong>241 人</strong><span class="k-side-note">張任內近期結果</span></div>
<div class="k-stat"><small>日常移動體感</small><strong>資料不足</strong><span class="k-side-note">缺全市代表性長期序列</span></div>
</div>
</div></section>

<section class="k-section white" id="e-life"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">01｜先問我的生活</div>
<div class="k-side-title">你在意的交通問題，<br>有沒有真的改善？</div>
<div class="k-side-note">觀察 2014–2026；每題再拆成 2014–2022｜鄭文燦、2022–2026｜張善政。</div>
</div>
<div>
<h2 class="k-main-title">如果我是一般桃園市民，我最先想知道的不是「政府做了什麼」，而是我的日常移動到底有沒有變好。</h2>
<div class="k-main-note">因此每題都分兩層：先回答 2014–2026 的桃園實際發生的變化，再分別標出 2014–2022｜鄭文燦、2022–2026｜張善政做了什麼。</div>
</div>
</div>

<div class="k-period-card-grid" style="grid-template-columns:repeat(3,1fr)">
${cityQuestions.map(x=>`
<div class="k-period-card">
<div class="k-kicker">${x.no}｜${x.title}</div>
<div class="role">${x.q}</div>
<p style="font-weight:800;line-height:1.65">${x.ans}</p>
<ul>${x.facts.map(f=>`<li>${f}</li>`).join('')}</ul>
<div class="e-attribution">
<div class="e-attribution-row"><strong>2014–2022｜鄭文燦</strong><span>${x.before}</span></div>
<div class="e-attribution-row"><strong>2022–2026｜張善政</strong><span>${x.now}</span></div>
</div>
</div>`).join('')}
</div>
</div></section>

<section class="k-section beige" id="e-long"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">02｜十二年變化</div>
<div class="k-side-title">桃園交通<br>到底怎麼變？</div>
<div class="k-side-note">2014–2026 長期觀察。</div>
</div>
<div>
<h2 class="k-main-title">交通供給確實增加；但目前沒有足夠一致的全市資料，判斷市民最終體驗是否也以同樣幅度改善。</h2>
<div class="k-main-note">所以交通供給、局部效率與市民體感必須分開判讀，不能由前者直接推論後者。</div>
</div>
</div>

<div class="k-chart-card">
<div class="k-chart-head">
<div><div class="k-kicker">城市長期變化｜2014–2026</div><strong>桃園交通從「系統擴張」逐漸走向「既有系統改善」</strong></div>
<div><span class="k-big-num">12</span> 年觀察</div>
</div>
<div class="k-periods">
<div class="k-period">鄭文燦第一任<br><small>2014–2018｜鄭文燦</small></div>
<div class="k-period">鄭文燦第二任<br><small>2018–2022｜鄭文燦</small></div>
<div class="k-period">張善政第一任<br><small>2022–2026｜張善政＊</small></div>
</div>
<svg class="k-svg" viewBox="0 0 860 280" role="img" aria-label="桃園交通十二年重要節點">
<line x1="70" y1="155" x2="790" y2="155" stroke="#D6E0E7" stroke-width="2"/>
${[
  [120,'公共自行車','短程選項增加'],
  [315,'2017｜鄭文燦 機場捷運','軌道服務真正可用'],
  [505,'2018｜鄭文燦 起綠線施工','跨任期大型工程'],
  [700,'2023｜張善政 起智慧治理深化','安全／停車／效率優化']
].map(x=>`
<circle cx="${x[0]}" cy="155" r="10" fill="#FFFFFF" stroke="#2F4964" stroke-width="4"/>
<text x="${x[0]}" y="118" text-anchor="middle" font-size="16" font-weight="800" fill="#1F2A35">${x[1]}</text>
<text x="${x[0]}" y="192" text-anchor="middle" font-size="14" fill="#667583">${x[2]}</text>`).join('')}
</svg>
<div class="k-highlight">一個可以提出、但不能直接當結論的解釋假說｜2014–2022｜鄭文燦以新增運具、軌道與大型工程為主；2022–2026｜張善政則較多是號誌、路口、安全與停車優化。這種施政重點差異可能影響市民對「城市發展」的感受，但目前沒有代表性調查驗證，因此本頁不把這個假說當成市民體感結論。</div>
</div>

<div class="k-chart-card">
<div class="k-chart-head">
<div><div class="k-kicker">2022–2026｜張善政任內最值得追蹤的結果之一</div><strong>道路死亡仍是交通成果的重要反方</strong></div>
<div><span class="k-big-num">241</span> 人｜2025｜張善政</div>
</div>
<div class="k-six-grid">
<div class="k-dark-stat"><small>2024｜張善政</small><strong>287</strong><div>30 日道路死亡</div></div>
<div class="k-bars">
<div class="k-bar-row"><strong>2024｜張善政</strong><div class="k-bar-track"><div class="k-bar-fill" style="width:100%"></div></div><strong>287</strong></div>
<div class="k-bar-row"><strong>2025｜張善政</strong><div class="k-bar-track"><div class="k-bar-fill" style="width:84%"></div></div><strong>241</strong></div>
<div class="k-highlight" style="margin-top:24px">2025｜張善政 比 2024｜張善政 少 46 人，這是值得肯定的改善；但 2024｜張善政 曾明顯反彈，因此不能把張任內描述成「道路安全一路變好」。</div>
</div>
</div>
</div>
</div></section>

<section class="k-section white" id="e-control"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">03｜政府能控制多少</div>
<div class="k-side-title">交通體感不好，<br>能直接算市長責任嗎？</div>
</div>
<div>
<h2 class="k-main-title">地方政府對交通有相當直接的治理權限，所以這一題可以更嚴格地回到市民實際結果來檢驗。</h2>
</div>
</div>

<div class="k-control">
<div>
<small>地方政府影響程度</small>
<div class="level">高</div>
<p>路網、公車、號誌、停車與人行環境，地方政府都有相當直接的治理權限。</p>
</div>
<div>
<h3>地方政府可以直接影響</h3>
<ul>
<li>公車路網、站點與轉乘</li>
<li>智慧號誌與路口設計</li>
<li>停車供給與停車管理</li>
<li>人行道、通學廊道與自行車系統</li>
<li>地方道路工程與安全改善</li>
</ul>
</div>
<div>
<h3>地方政府不能單獨控制</h3>
<ul>
<li>跨縣市通勤潮與區域移動需求</li>
<li>人口與汽機車保有量增加</li>
<li>中央軌道審議與重大經費</li>
<li>駕駛人的所有違規行為</li>
<li>全國性燃料、車價與運輸結構</li>
</ul>
</div>
</div>
</div></section>

<section class="k-section beige" id="e-period"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">04｜四個時期角色</div>
<div class="k-side-title">到底誰做了什麼？</div>
<div class="k-side-note">把前期脈絡也放回來，不從 2014｜吳志揚 憑空開始。</div>
</div>
<div>
<h2 class="k-main-title">同一套交通系統跨越不同任期，每一任真正留下的角色不同。</h2>
</div>
</div>

<div class="k-period-card-grid">
<div class="k-period-card">
<h3>吳志揚</h3>
<div class="muted">桃園縣長｜2009–2014｜吳志揚</div>
<div class="role">重大交通建設與都市交通轉型的前期基底</div>
<ul>
<li>部分大型交通建設與都市發展脈絡早於 2014｜吳志揚</li>
<li>因此鄭文燦接手時並不是「交通從零開始」</li>
</ul>
</div>

<div class="k-period-card">
<h3>鄭文燦第一任</h3>
<div class="muted">桃園市長｜2014–2018｜鄭文燦</div>
<div class="role">交通系統快速擴張</div>
<ul>
<li>公共自行車普及化</li>
<li>2017｜鄭文燦 機場捷運投入營運</li>
<li>捷運綠線進入更明確的工程階段</li>
</ul>
</div>

<div class="k-period-card">
<h3>鄭文燦第二任</h3>
<div class="muted">桃園市長｜2018–2022｜鄭文燦</div>
<div class="role">大型工程與公共運輸持續擴張</div>
<ul>
<li>捷運綠線大規模施工延續</li>
<li>公共運輸選項進一步增加</li>
<li>大型軌道與公共運輸工程在城市建設中占比更高</li>
</ul>
</div>

<div class="k-period-card">
<h3>張善政第一任</h3>
<div class="muted">桃園市長｜2022–2026｜張善政＊</div>
<div class="role">交通既有系統改善</div>
<ul>
<li>智慧號誌、精準路口與通學安全深化</li>
<li>智慧停車與既有工程續建</li>
<li>比較像把既有系統做細、做順、做智慧</li>
</ul>
</div>
</div>
</div></section>

<section class="k-section white" id="e-feel"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">05｜體感怎麼驗證</div>
<div class="k-side-title">政策有進度，<br>能直接說市民有感嗎？</div>
</div>
<div>
<h2 class="k-main-title">不能。局部工程、號誌或供給改善可以成立，但是否轉化成全市日常體驗，仍需要通勤時間、等待時間、可達性或代表性調查等結果證據。</h2>
<div class="k-main-note">缺乏這些資料時，最準確的寫法不是「市民有感」或「市民無感」，而是「目前資料不足」。</div>
</div>
</div>

<div class="k-period-card-grid">
<div class="k-period-card">
<h3>01</h3>
<div class="role">有工程，不代表現在能用</div>
<p class="muted">例如捷運綠線。只要還在施工，就只能算「有推進」，不能先算成市民已享受到的公共運輸成果。</p>
</div>

<div class="k-period-card">
<h3>02</h3>
<div class="role">號誌快 30 秒，不代表通勤少 30 分鐘</div>
<p class="muted">局部路口效率改善是真的，但不能直接放大成整趟通勤時間全面下降。</p>
</div>

<div class="k-period-card">
<h3>03</h3>
<div class="role">首站準點，不代表我這站不用等</div>
<p class="muted">官方公車營運指標和乘客實際等待體感不是同一件事，所以兩者都要看。</p>
</div>

<div class="k-period-card">
<h3>04</h3>
<div class="role">新增停車位，不代表你家附近變好停</div>
<p class="muted">全市供給增加可能成立，但停車問題高度區域化；熱門地點仍可能非常難停。</p>
</div>
</div>
</div></section>

<section class="k-section beige" id="e-score"><div class="k-wrap">
<div class="k-section-head">
<div>
<div class="k-side-no">06｜政府表現</div>
<div class="k-side-title">做了事情之後，<br>到底做得怎麼樣？</div>
</div>
<div>
<h2 class="k-main-title">張善政第一任目前比較像：執行不弱，也有局部結果，但全市整體移動體驗仍缺足夠一致資料判定。</h2>
<div class="k-main-note">先讓人理解，再讓人看分數；不把「有工程、有政策」直接等同「交通已經變好」。</div>
</div>
</div>

<div class="k-score-top">
<div class="k-score"><small>執行力</small><p>大型工程續建、智慧號誌、路口安全與停車治理是否持續推進。</p><strong>良好</strong>4／5</div>
<div class="k-score"><small>觸及程度</small><p>改善是否廣泛進入多數市民日常生活。</p><strong>良好</strong>4／5</div>
<div class="k-score"><small>實際成果</small><p>通勤更順、更安全、公共運輸更可靠是否有清楚結果。</p><strong>普通</strong>3／5</div>
<div class="k-score"><small>長期影響</small><p>是否形成足以改變城市移動結構的長期轉折。</p><strong>普通</strong>3／5</div>
<div class="k-score"><small>公平性</small><p>核心與非核心地區是否都得到相近改善。</p><strong>普通</strong>3／5</div>
</div>

<div class="k-score-table">
<div class="k-cell head">任期</div><div class="k-cell head">執行</div><div class="k-cell head">觸及</div><div class="k-cell head">成果</div><div class="k-cell head">影響</div><div class="k-cell head">公平</div>

<div class="k-cell"><strong>鄭文燦第一任</strong><br><small>2014–2018｜鄭文燦</small></div>
<div class="k-cell"><strong>4</strong><br><small>公共自行車與機場捷運等使交通選項快速增加。</small></div>
<div class="k-cell"><strong>4</strong><br><small>公共運輸與短程移動明顯觸及更多市民。</small></div>
<div class="k-cell"><strong>4</strong><br><small>新運具與系統投入營運，城市移動選項增加明確。</small></div>
<div class="k-cell"><strong>3</strong><br><small>系統擴張明顯，但缺乏足夠一致的全市通勤結果資料證明日常移動同步全面改善。</small></div>
<div class="k-cell"><strong>3</strong><br><small>不同區域交通便利度仍有差距。</small></div>

<div class="k-cell"><strong>鄭文燦第二任</strong><br><small>2018–2022｜鄭文燦</small></div>
<div class="k-cell"><strong>4</strong><br><small>軌道與交通工程持續推進，公共運輸選擇更完整。</small></div>
<div class="k-cell"><strong>4</strong><br><small>政策涵蓋軌道、公共運輸與多項交通工程，服務與建設範圍廣。</small></div>
<div class="k-cell"><strong>3</strong><br><small>供給持續擴張，但道安與公車等結果資料不足以支持「整體移動體驗已全面改善」。</small></div>
<div class="k-cell"><strong>3</strong><br><small>留下大量跨任期交通工程與成熟系統基礎。</small></div>
<div class="k-cell"><strong>3</strong><br><small>核心與非核心區域交通條件仍不一致。</small></div>

<div class="k-cell"><strong>張善政第一任</strong><br><small>2022–2026｜張善政＊</small></div>
<div class="k-cell"><strong>4</strong><br><small>續建大型工程並深化智慧號誌、路口安全與停車管理。</small></div>
<div class="k-cell"><strong>4</strong><br><small>改善面向涵蓋道路、停車、公共運輸與步行安全。</small></div>
<div class="k-cell"><strong>3</strong><br><small>道路死亡近期下降是明確成果；通勤、停車與人行等全市結果資料不足，不能下「全面改善」結論。</small></div>
<div class="k-cell"><strong>3</strong><br><small>較像既有系統改善，尚未形成與前期系統擴張同樣強烈的新轉折。</small></div>
<div class="k-cell"><strong>3</strong><br><small>不同地區的人行與公共運輸便利度仍有落差。</small></div>
</div>
</div></section>

<section class="k-section dark" id="e-final"><div class="k-final">
<div class="num">07｜最後判讀</div>
<h2>所以，交通這一項算停滯嗎？</h2>
<p><strong>不能說停滯。</strong>2014–2026 的長期資料顯示，桃園交通系統持續擴張；2022–2026｜張善政任內也不是沒有推進，而是施政重點更偏向效率、安全與精準改善。</p>
<p>但如果你說的「發展」是：<strong>我每天真的比較不塞、比較好停、公車比較可靠、走路更舒服，</strong>那目前的答案仍然是：</p>
<p><strong>目前只能確認局部改善存在；至於多數市民的日常移動是否已同步明顯變好，現有資料不足以下這個結論。</strong></p>
<p>歷史角色可以更簡單地讀成：<strong>鄭文燦是交通系統擴張期；張善政目前是交通既有系統改善期。</strong></p>
</div></section>

<section class="k-section beige" id="e-investigation"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">延伸調查</div><div class="k-side-title">從交通頁再往下追一層</div></div><div><h2 class="k-main-title">最近常看到「選舉前開始大量鋪路」的說法，資料真的支持嗎？</h2><div class="k-main-note">這題牽涉道路養護、採購、捷運／排水復舊與施工時點，因此獨立做成延伸調查，不塞進交通主研究的評分。</div></div></div>
<a class="inv-e-entry" href="#road-paving"><div><small>調查 01｜持續查核中</small><strong>選舉前真的比較常鋪路嗎？</strong><p>目前可以確認近期多區施工與部分區域工程量增加；但「是否因選舉而異常集中」仍需要實際派工／刨鋪日期才能判定。</p></div><span class="btn secondary">查看調查 →</span></a>
</div></section>

<section class="k-section white" id="e-sources"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">資料來源</div><div class="k-side-title">交通頁的主要資料<br>從哪裡來？</div></div>
<div><h2 class="k-main-title">道路安全、捷運工程與公共自行車優先連回主管機關原始資料；工程進度與使用結果分開判讀。</h2></div>
</div>
<div class="site-source-list">
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=1612914" target="_blank" rel="noopener noreferrer">桃園市政府｜交通事故30日內死亡統計<small>確認2025｜張善政較2024｜張善政減少46人；本頁使用的241人與287人屬道路安全結果資料。</small></a>
<a href="https://dorts.tycg.gov.tw/cp.aspx?Create=1&n=23132" target="_blank" rel="noopener noreferrer">桃園市政府捷運工程局｜捷運綠線計畫辦理情形<small>確認可行性研究、環評、綜合規劃、各工程標決標與最新工程進度；用於跨任期從提出到完成的過程判讀。</small></a>
<a href="https://traffic.tycg.gov.tw/present/profession/View.aspx?p0=23" target="_blank" rel="noopener noreferrer">桃園市政府交通局｜公共自行車專區<small>確認公共自行車站點、系統與服務持續擴張；不把站點數直接替代整體交通體感。</small></a>
</div>
<details class="site-source-more"><summary>查看更多資料來源</summary><div class="site-source-list">
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=7&s=1345751" target="_blank" rel="noopener noreferrer">桃園市政府｜公共自行車2.0系統升級<small>確認既有公共自行車系統於張善政任內完成2.0全面升級；政策起點與後續升級分開計算各任貢獻。</small></a>
<a href="https://dorts.tycg.gov.tw/cl.aspx?n=23699" target="_blank" rel="noopener noreferrer">桃園市政府捷運工程局｜捷運綠線每月工程進度<small>提供各工程標最新月進度，作為「仍在施工」而非「已提供完整運輸服務」的查核依據。</small></a>
</div></details>
<div class="k-footnote"><strong>資料說明：</strong>道路死亡、工程進度、公共自行車供給與市民通勤體感是不同類型指標。本頁不以單一工程或單一服務量替代整體移動結果。</div>
</div></section>

</div>`}
