function environment(){
const qs=[
{
no:'9-01',t:'空氣品質',q:'每天呼吸的空氣，這十多年真的有變好嗎？',
a:'有，而且是第9類裡最清楚的長期桃園實際發生的變化之一。桃園四座一般測站PM2.5年平均從2014｜吳志揚的24.0微克／立方公尺降到2022｜鄭文燦的10.8、2023｜張善政的12.9、2024｜張善政的12.2，2025｜張善政再降到11.7。趨勢明確改善，但這是典型受到多方共同影響：中央空污與車輛法規、燃料與產業技術、跨區污染、氣象條件，以及地方固定源／移動源／工地管制都會影響結果。',
facts:['2014｜吳志揚：24.0 μg/m³','2022｜鄭文燦：10.8 μg/m³','2025｜張善政：11.7 μg/m³'],
rows:[
['2010–2014｜吳志揚','可比監測資料已顯示2014｜吳志揚約24.0；空品改善不是升格後才突然開始。'],
['2014–2022｜鄭文燦','任內PM2.5由約24.0降至10.8是桃園實際發生的變化；地方固定源、移動源與工地管制可給執行上的貢獻，但下降幅度不能整包算成市府的成果。'],
['2022–2026｜張善政','2023｜張善政任內曾回升，之後2024｜張善政、2025｜張善政再下降；最新完整年度11.7是任內實際變化，但仍受到多方共同影響，不能由年份直接推成張任政策效果。']
]},
{
no:'9-02',t:'工業污染',q:'桃園工廠這麼多，政府真的管得住污染嗎？',
a:'稽查與裁罰有做，而且近年對大型污染源的執法相當積極；但「抓到很多違規」本身不能證明污染已解決。依2026｜張善政環保局說明，中油桃園煉油廠近3年因空氣、水及廢棄物污染等情事遭告發46次、累計裁罰近2,000萬元，反而說明高風險工業污染仍需要持續監督。',
facts:['桃園是高工業負荷城市','2024｜張善政桃煉廠總體檢：32項缺失、2項違規','桃煉廠近3年：46次告發、近2,000萬元裁罰'],
rows:[
['判讀','裁罰多可能代表執法強，也可能代表污染問題持續存在；所以這題分開看「稽查產出」與「環境結果」。'],
['2022–2026｜張善政','科技監控、專案總體檢與大型污染源稽查有明確增量，但中油等高污染風險並未因此消失。']
]},
{
no:'9-03',t:'淹水與防災',q:'下大雨時，我家附近還會不會淹？',
a:'桃園持續增加滯洪池、抽水、下水道與智慧水情系統，部分長期淹水熱點已有改善；但2025｜張善政多場豪雨仍出現15處、34處等局部積淹水通報。不同暴雨強度不能直接比較，因此這題不做「淹水件數逐年下降」的假趨勢。',
facts:['2017｜鄭文燦豪雨：曾有84件積淹水災情通報','2025/4｜張善政：15處積淹水','2025/10｜張善政：34處，多集中沿海4區'],
rows:[
['跨任期','治水工程通常跨多年規劃、中央補助與地方施工，不能以完工典禮直接整包歸給當任市長。'],
['2022–2026｜張善政','大湳、大樹林滯洪池在張任內完成／啟用，但兩案的治理脈絡與前期工程跨越鄭任；張可以算入後段後段施工、完工啟用與後續防汛操作的貢獻。2025｜張善政仍有局部淹水，因此只能說韌性能力增加，不能說問題已消失。']
]},
{
no:'9-04',t:'垃圾與資源循環',q:'人口一直增加，桃園的垃圾真的處理得完嗎？',
a:'這是近年最明顯的環境基礎設施改善之一，但高度跨任期。桃園生質能中心2018｜鄭文燦任內完成民間參與公共建設簽約，原定更早完工但歷經延宕，最後在2025｜張善政任內正式營運；同時欣榮焚化廠2024｜張善政完成整修改善，垃圾自主去化能力明顯提高。',
facts:['2018｜鄭文燦：生質能中心民間參與公共建設簽約','2024｜張善政：欣榮焚化廠整修改善完成','2025｜張善政：生質能中心正式營運'],
rows:[
['2014–2022｜鄭文燦','負責生質能中心政策、招商與簽約，也是在垃圾處理量能不足下建立新的大型處理方案。'],
['2022–2026｜張善政','接手延宕工程並使其進入正式營運，加上欣榮焚化廠整改後去化暫置垃圾；這是「前任建立、後任完成並開始營運」的典型跨任期成果。']
]},
{
no:'9-05',t:'海岸與生態',q:'工業開發這麼重，桃園海岸真的有被保護嗎？',
a:'桃園已有觀新藻礁、許厝港濕地、草漯沙丘等制度性保護，2018｜鄭文燦還成立全國首創海岸管理處；這是長期制度成果。但大潭三接、污染源與海岸工程仍讓「保育與開發如何平衡」持續具有爭議。',
facts:['觀新藻礁已有野生動物保護區','2018｜鄭文燦：成立海岸管理處','2026｜張善政仍持續辦理海岸生態保育管理'],
rows:[
['2014–2022｜鄭文燦','海岸管理處、藻礁巡護、污染源管制與四大海岸生態亮點保護，是這段最清楚的制度成果之一。'],
['2022–2026｜張善政','既有保護區與海岸管理持續運作，並持續稽查三接與中油相關污染；主要是延續與監管深化，不宜寫成新創。']
]},
{
no:'9-06',t:'淨零與氣候韌性',q:'面對更熱、更極端的天氣，桃園真的有準備嗎？',
a:'制度面正在變得更完整。2025/7｜張善政正式制定《桃園市推動淨零城市自治條例》，之後並陸續公告部分管制對象，代表制度已開始進入執行配套；但自治條例與管制公告仍是治理工具，不是減碳實際成果，是否帶來排放下降仍要看後續溫室氣體盤查與執行成效。',
facts:['2024｜張善政：淨零自治條例草案預告','2025/7｜張善政：自治條例正式制定','2025/9｜張善政起：部分管制對象與配套陸續公告'],
rows:[
['2014–2022｜鄭文燦','空污、綠能、循環經濟與海岸治理已形成多項環境政策基底。'],
['2022–2026｜張善政','把淨零正式正式訂成制度是本任期乾淨的新制度成果，但目前最適合給「執行與長期制度上的貢獻，不提前宣稱減碳目標已達成。']
]}
];

return `<div class="k-page">
<div class="k-subnav"><div class="inner">
<a href="#environment">快速結論</a>
<a href="#environment/env-q">市民六問</a>
<a href="#environment/env-air">空氣品質</a>
<a href="#environment/env-flood">淹水韌性</a>
<a href="#environment/env-waste">垃圾處理</a>
<a href="#environment/env-industry">工業污染</a>
<a href="#environment/env-coast">海岸生態</a>
<a href="#environment/env-control">政府影響</a>
<a href="#environment/env-period">四個時期</a>
<a href="#environment/env-reading">怎麼讀環境數字</a>
<a href="#environment/env-score">政府表現</a>
<a href="#environment/env-final">最後判讀</a>
<a href="#environment/env-sources">資料來源</a>
</div></div>

<section class="k-top"><div class="k-wrap">
<div class="k-hero"><div class="k-hero-grid">
<div>
<div class="k-kicker">🌱 第 9 類｜環境與永續</div>
<h1 class="k-title">桃園變成更大的工業城市後，生活環境有一起變好嗎？</h1>
<p class="k-subtitle">這一頁不先看市府辦了多少環保活動，而是問：空氣有沒有比較乾淨？大雨時還會不會淹？垃圾處理得完嗎？工業污染管得住嗎？珍貴海岸有沒有真正被保護？</p>
</div>
<div class="k-answer">
<small>這一頁目前看到的核心答案</small>
<ul class="k-answer-core-list"><li>鄭文燦八年間，桃園環境治理制度逐步完整。海岸管理、生質能中心與空污治理都往前推進。</li><li>但 PM2.5 改善受中央、地方、產業與氣象共同影響；大型垃圾與防災工程也多跨任期。</li><li>張善政任內完成部分跨任期設施並推進淨零制度，但工業污染與局部積淹水仍反覆出現。</li></ul>
<div class="k-answer-meta">空品看長期監測｜淹水不跨不同雨量硬比｜大型設施拆規劃、施工、營運</div>
</div>
</div></div>

<div class="k-stat-grid">
<div class="k-stat"><small>PM2.5年平均</small><strong>24.0 → 11.7</strong><span class="k-side-note">2014｜吳志揚 → 2025｜張善政｜桃園實際變化／受到多方共同影響</span></div>
<div class="k-stat"><small>垃圾處理量能</small><strong>2025｜張善政進入新階段</strong><span class="k-side-note">跨任期生質能中心正式營運</span></div>
<div class="k-stat"><small>2025｜張善政豪雨</small><strong>仍有局部積淹水</strong><span class="k-side-note">系統改善≠問題消失</span></div>
<div class="k-stat"><small>2025｜張善政淨零治理</small><strong>正式正式訂成制度</strong><span class="k-side-note">自治條例制定</span></div>
</div>
</div></section>

<section class="k-section white env-section" id="env-q"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">01｜先問我的生活環境</div><div class="k-side-title">環境政策很多，<br>我每天真的感受得到嗎？</div></div>
<div><h2 class="k-main-title">第9類把「政府做了什麼」往後放，先檢查真正的環境結果與城市韌性。</h2></div>
</div>
<div class="env-grid">
${qs.map(x=>`<div class="env-card"><div class="k-kicker">${x.no}｜${x.t}</div><div class="q">${x.q}</div><div class="a">${x.a}</div><div class="env-facts">${x.facts.map(f=>`<div class="env-fact">${f}</div>`).join('')}</div><div class="env-attrib">${x.rows.map(r=>`<div class="env-attrib-row"><strong>${r[0]}</strong><span>${r[1]}</span></div>`).join('')}</div></div>`).join('')}
</div>
</div></section>

<section class="k-section beige env-section" id="env-air"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">02｜空氣品質</div><div class="k-side-title">最清楚的長期進步，<br>其實是空氣。</div></div>
<div><h2 class="k-main-title">桃園PM2.5長期下降幅度非常明顯；這可以確認環境結果變好，但不能直接判定是哪一任市長造成。</h2><div class="k-main-note">使用環境部一般測站長期平均；2026｜張善政尚未結束，所以只比較到2025｜張善政完整年度。</div></div>
</div>

<div class="env-year-grid">
<div class="env-year"><small>2014｜吳志揚</small><strong>24.0</strong><small>μg/m³</small></div>
<div class="env-year"><small>2018｜鄭文燦</small><strong>17.5</strong><small>μg/m³</small></div>
<div class="env-year"><small>2019｜鄭文燦</small><strong>15.1</strong><small>μg/m³</small></div>
<div class="env-year"><small>2022｜鄭文燦</small><strong>10.8</strong><small>μg/m³</small></div>
<div class="env-year"><small>2025｜張善政</small><strong>11.7</strong><small>μg/m³</small></div>
</div>

<div class="k-chart-card">
<div class="k-chart-head"><div><div class="k-kicker">2014｜吳志揚 → 2025｜張善政｜桃園實際發生的變化</div><strong>PM2.5年平均約下降一半</strong></div><div><span class="k-big-num">-51%</span></div></div>
<svg class="k-svg" viewBox="0 0 860 300" role="img" aria-label="桃園PM2.5長期趨勢">
<line x1="100" y1="235" x2="760" y2="235" stroke="#D6E0E7"/>
<polyline points="130,75 290,130 450,155 610,205 735,192" fill="none" stroke="#2F4964" stroke-width="5"/>
${[['130','75','24.0','2014｜吳志揚'],['290','130','17.5','2018｜鄭文燦'],['450','155','15.1','2019｜鄭文燦'],['610','205','10.8','2022｜鄭文燦'],['735','192','11.7','2025｜張善政']].map(x=>`<circle cx="${x[0]}" cy="${x[1]}" r="8" fill="#FFFFFF" stroke="#2F4964" stroke-width="4"/><text x="${x[0]}" y="${+x[1]-18}" text-anchor="middle" font-size="18" font-weight="900">${x[2]}</text><text x="${x[0]}" y="270" text-anchor="middle" font-size="15" fill="#30485F">${x[3]}</text>`).join('')}
</svg>
<div class="k-highlight compact-note"><strong>PM2.5 下降怎麼算？</strong><ul class="compact-note-list"><li>下降是桃園實際變化，但不能由任何一任市長整包領走。</li><li>中央規範、全國政策、產業技術、跨區傳輸與氣象都會影響。</li><li>地方可算的貢獻是固定污染源、工地、柴油車、稽查與地方空品治理。</li></ul></div>
</div>
</div></section>

<section class="k-section white env-section" id="env-flood"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">03｜淹水與城市韌性</div><div class="k-side-title">治水工程一直蓋，<br>為什麼大雨還是可能淹？</div></div>
<div><h2 class="k-main-title">治水最不能直接比較「今年幾處、去年幾處」，因為每場雨的強度、位置和持續時間完全不同。</h2></div>
</div>

<div class="env-two">
<div class="env-case"><div class="k-kicker">跨任期防洪能力</div><div class="big">26.8萬 m³</div><p>大湳＋大樹林滯洪池合計蓄洪量，2024｜張善政完成啟用；其中大湳滯洪池2020｜鄭文燦已開工，整體東門溪治理與兩池前期工程跨越前任。</p><p class="muted">張任可以算入後段施工、完工啟用與防汛操作的貢獻；26.8萬立方公尺證明的是設施能力增加，不等於「以後不會淹」。</p></div>
<div class="env-case"><div class="k-kicker">2025｜張善政壓力測試</div><div class="big">15／34處</div><p>4月豪雨15處積淹水；10月颱風與東北季風共伴時34處，多集中沿海4區。</p><p class="muted">代表局部熱點與極端降雨風險仍存在。</p></div>
</div>

<div class="env-warning compact-note"><small>為什麼不畫2010–2026「淹水件數下降圖」？</small><strong>因為那會把不同強度的雨拿同一把尺比較。</strong><ul class="compact-note-list"><li>2017｜鄭文燦豪雨 84 件、2025｜張善政某場 15 件，不能直接算成治水改善 82%。</li><li>較可靠：追同一淹水熱點在類似降雨條件下是否改善。</li><li>或看滯洪、抽水、退水時間等工程結果。</li></ul></div>
</div></section>

<section class="k-section beige env-section" id="env-waste"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">04｜垃圾與資源循環</div><div class="k-side-title">這一題最適合看<br>跨任期到底怎麼算。</div></div>
<div><h2 class="k-main-title">桃園垃圾處理能力在2025｜張善政任內進入新的實際運轉階段，但生質能中心是典型跨任期工程，不能只算給最後營運的那一任。</h2></div>
</div>

<div class="k-chart-card">
<div class="k-chart-head"><div><div class="k-kicker">桃園生質能中心從提出到完成的過程</div><strong>前任建立大型處理方案，後任完成完成並開始營運</strong></div></div>
<div class="env-flow">
<span class="env-step done">2018｜鄭文燦：民間參與公共建設簽約</span>
<span class="env-step done">2019｜鄭文燦：開始施工</span>
<span class="env-step">原預計2021前後營運｜後續延宕</span>
<span class="env-step done">2024｜張善政：欣榮焚化廠整改完成</span>
<span class="env-step done">2025｜張善政：生質能中心正式營運</span>
<span class="env-step done">2025–2026｜加速去化暫置垃圾</span>
</div>
<div class="env-two">
<div class="env-case"><div class="k-kicker">熱處理設計能力</div><div class="big">21.9萬噸／年</div><p>生質能中心可燃性廢棄物熱處理設計量能。</p></div>
<div class="env-case"><div class="k-kicker">廚餘厭氧處理</div><div class="big">4.9萬噸／年</div><p>廚餘與生質廢棄物可進一步轉為能源。</p></div>
</div>
<div class="k-highlight compact-note"><strong>生質能中心跨任期怎麼算</strong><ul class="compact-note-list"><li>鄭文燦任內：政策方案、招商簽約、前期施工。</li><li>張善政任內：接手延宕案、後段工程、完成與營運。</li><li>2025 營運結果發生在張任內，不等於張任從零興建。</li></ul></div>
</div>
</div></section>

<section class="k-section white env-section" id="env-industry"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">05｜工業污染</div><div class="k-side-title">查得很多，<br>到底是好消息還是壞消息？</div></div>
<div><h2 class="k-main-title">桃園最大的環境矛盾就是：污染治理能力在進步，但工業高負荷本身沒有消失。</h2></div>
</div>

<div class="env-two">
<div class="env-case"><div class="k-kicker">2024｜張善政｜桃煉廠總體檢</div><div class="big">32項缺失</div><p>另查到2項違規、裁處67.5萬元；近兩年民眾陳情71件、稽查120次。</p></div>
<div class="env-case"><div class="k-kicker">近3年｜中油桃園煉油廠</div><div class="big">46次告發</div><p>涉及空氣、水及廢棄物污染等情事，累計裁罰近2,000萬元。這代表地方稽查有強度，也代表污染風險仍持續存在。</p></div>
</div>

<div class="k-highlight">所以這題的實際成果不能是「裁罰越多越好」。更完整的結果應該看污染濃度、異味／陳情是否下降、違規是否重複、重大污染源改善是否持續；目前公開資料不足以把這些全部串成跨任期單一指標。</div>
</div></section>

<section class="k-section beige env-section" id="env-coast"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">06｜海岸生態與淨零制度</div><div class="k-side-title">環境保護不是只有空污，<br>也包括桃園最特殊的海岸。</div></div>
<div><h2 class="k-main-title">海岸保育是鄭文燦時期制度化最明顯；張善政任內則以延續管理、污染稽查與淨零正式訂成制度為主要增量。</h2></div>
</div>

<div class="env-two">
<div class="env-case">
<div class="k-kicker">海岸生態</div>
<h3>觀新藻礁與海岸管理</h3>
<p>觀新藻礁已依法劃設野生動物保護區；2018｜鄭文燦桃園成立全國首創海岸管理處，整合藻礁、濕地、沙丘、石滬與海岸污染管理。</p>
<p class="muted">這套制度今天仍持續運作，所以張任內主要拿「延續管理與監管」，不是重新創建。</p>
</div>
<div class="env-case">
<div class="k-kicker">淨零治理</div>
<h3>2025｜張善政淨零城市自治條例</h3>
<p>張善政任內完成地方淨零正式訂成制度，將2050淨零、產業能源、用電大戶與部分污染／排放管理納入地方制度；2025/9起也陸續公告部分管制對象。</p>
<p class="muted">這可以算制度與執行進度，但目前仍不能由「有條例」推論全市溫室氣體已因此下降。</p>
</div>
</div>
</div></section>

<section class="k-section white env-section" id="env-control"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">07｜政府能控制多少</div><div class="k-side-title">環境變差，<br>能直接算市長責任嗎？</div></div>
<div><h2 class="k-main-title">地方政府對污染稽查、垃圾、排水與地方環境治理有高度權限；但空污、氣候與大型能源工程都同時受中央與跨縣市因素影響。</h2></div>
</div>
<div class="k-control">
<div><small>地方政府影響程度</small><div class="level">中高</div><p>不同子題控制力不同：垃圾與地方稽查較高，空污、氣候與重大能源工程則是共享治理。</p></div>
<div><h3>地方政府可以直接影響</h3><ul><li>工業污染稽查與地方裁處</li><li>垃圾收運與處理設施</li><li>雨水下水道、滯洪與抽水</li><li>地方海岸與保護區管理</li><li>地方淨零法規與用能管理</li></ul></div>
<div><h3>地方政府不能單獨控制</h3><ul><li>境外與跨縣市空污</li><li>中央燃料與車輛排放法規</li><li>極端降雨本身</li><li>中央能源政策與大型國營事業</li><li>全球氣候變遷</li></ul></div>
</div>
</div></section>

<section class="k-section beige env-section" id="env-period"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">08｜四個時期角色</div><div class="k-side-title">誰改善空氣、<br>誰留下制度，誰把設施真正開起來？</div></div>
<div><h2 class="k-main-title">第9類最需要避免「最後完工的人拿走全部功勞」，也不能把全國空污改善整包算給地方。</h2></div>
</div>
<div class="k-period-card-grid">
<div class="k-period-card"><h3>吳志揚</h3><div class="muted">2010–2014｜吳志揚觀察區間</div><div class="role">長期空品改善的前期基準</div><ul><li>2014｜吳志揚 PM2.5年平均約24.0</li><li>環境治理已有既有稽查與防污染制度</li><li>2010–2014｜吳志揚部分環境指標統計方式不完整，不硬評整體成果</li></ul></div>
<div class="k-period-card"><h3>鄭文燦第一任</h3><div class="muted">2014–2018｜鄭文燦</div><div class="role">地方空污治理＋海岸治理制度化</div><ul><li><strong>任內實際變化：</strong>PM2.5持續下降，但屬中央／地方／氣象等受到多方共同影響</li><li><strong>這一任可明確算入的制度：</strong>2018｜鄭文燦成立海岸管理處，整合海岸保育與管理</li><li>藻礁、濕地、沙丘等保育制度逐步整合</li></ul></div>
<div class="k-period-card"><h3>鄭文燦第二任</h3><div class="muted">2018–2022｜鄭文燦</div><div class="role">地方空污治理深化＋大型垃圾方案施工</div><ul><li><strong>任內實際變化：</strong>PM2.5至2022｜鄭文燦約10.8，仍受到多方共同影響</li><li><strong>這一任可明確算入的工作：</strong>2018｜鄭文燦生質能中心民間參與公共建設簽約、2019｜鄭文燦起施工</li><li>工程延宕，任內垃圾暫置壓力仍未完全解除</li></ul></div>
<div class="k-period-card"><h3>張善政第一任</h3><div class="muted">2022–2026｜張善政＊</div><div class="role">跨任期設施完成並開始使用＋淨零正式訂成制度＋污染／防災治理</div><ul><li><strong>跨任期完成：</strong>2024｜張善政欣榮焚化廠整改、2025｜張善政生質能中心正式營運；大湳／大樹林滯洪池也在張任內完成啟用</li><li><strong>任內實際變化：</strong>2024–2025｜張善政PM2.5再下降，但仍受到多方共同影響</li><li><strong>本任完成的制度工作：</strong>2025｜張善政淨零城市自治條例制定並開始發布配套</li><li>工業污染與局部積淹水仍持續需要治理</li></ul></div>
</div>
</div></section>

<section class="k-section white env-section" id="env-reading"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">09｜怎麼讀環境數字</div><div class="k-side-title">環境很容易被漂亮數字騙到，<br>哪些不能直接畫等號？</div></div>
<div><h2 class="k-main-title">這一類特別需要把「自然條件、中央制度、地方執行、工程從提出到完成的過程」拆開。</h2></div>
</div>
<div class="env-reading">
<div class="env-read"><div class="k-kicker">01</div><h3>PM2.5下降</h3><div class="neq">≠</div><h3>全部都是市長功勞</h3><p class="muted">中央法規、氣象與產業共同影響。</p></div>
<div class="env-read"><div class="k-kicker">02</div><h3>裁罰很多</h3><div class="neq">≠</div><h3>污染已經解決</h3><p class="muted">也可能代表重複違規仍很多。</p></div>
<div class="env-read"><div class="k-kicker">03</div><h3>某場淹水點較少</h3><div class="neq">≠</div><h3>治水一定比較成功</h3><p class="muted">先比較雨量、位置與強度。</p></div>
<div class="env-read"><div class="k-kicker">04</div><h3>設施本任期營運</h3><div class="neq">≠</div><h3>全部都是本任期新建</h3><p class="muted">生質能中心就是典型跨任期工程。</p></div>
</div>
</div></section>

<section class="k-section beige env-section" id="env-score"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">10｜政府表現</div><div class="k-side-title">把自然因素與跨任期拆掉後，<br>地方政府做得怎麼樣？</div></div>
<div><h2 class="k-main-title">張善政任內的環境治理有可辨識成果，尤其垃圾處理與淨零制度；但部分核心成果仍來自跨任期與跨層級共同作用。</h2></div>
</div>

<div class="k-score-top">
<div class="k-score"><small>執行力</small><p>污染稽查、垃圾、治水與制度是否真正推進。</p><strong>良好</strong>4／5</div>
<div class="k-score"><small>觸及程度</small><p>是否影響全市居民日常環境。</p><strong>良好</strong>4／5</div>
<div class="k-score"><small>實際成果</small><p>空氣、垃圾去化與韌性結果是否改善。</p><strong>良好</strong>4／5</div>
<div class="k-score"><small>長期影響</small><p>是否形成可持續的環境治理轉折。</p><strong>普通</strong>3／5</div>
<div class="k-score"><small>公平性</small><p>工業區、沿海與易淹水區是否同樣得到改善。</p><strong>普通</strong>3／5</div>
</div>

<div class="k-score-table">
<div class="k-cell head">任期</div><div class="k-cell head">執行</div><div class="k-cell head">觸及</div><div class="k-cell head">成果</div><div class="k-cell head">影響</div><div class="k-cell head">公平</div>
<div class="k-cell"><strong>鄭文燦第一任</strong></div><div class="k-cell"><strong>4</strong><br><small>空污與海岸治理都有制度性推進。</small></div><div class="k-cell"><strong>4</strong><br><small>空品與環境治理屬全市型。</small></div><div class="k-cell"><strong>4</strong><br><small>任內PM2.5下降非常明確，但受到多方共同影響；本分數同時考量地方空污治理等可直接執行部分。</small></div><div class="k-cell"><strong>4</strong><br><small>海岸管理制度與環境治理基礎具長期性。</small></div><div class="k-cell"><strong>3</strong><br><small>已知工業與沿海有較高環境風險，但缺完整行政區暴露與改善幅度比較，不能證明環境成果已均衡擴散。</small></div>
<div class="k-cell"><strong>鄭文燦第二任</strong></div><div class="k-cell"><strong>4</strong><br><small>空污深化、生質能中心等大型方案推進。</small></div><div class="k-cell"><strong>4</strong><br><small>空品、垃圾與海岸治理觸及廣。</small></div><div class="k-cell"><strong>4</strong><br><small>任內PM2.5進一步下降但受到多方共同影響；生質能中心仍未在鄭任內正式營運，因此垃圾實際處理成果不能提前領取。</small></div><div class="k-cell"><strong>4</strong><br><small>留下生質能中心等大型後續基礎。</small></div><div class="k-cell"><strong>3</strong><br><small>缺完整區域環境暴露與改善比較；任內垃圾暫置與工業污染問題仍顯示部分地區承受較高風險。</small></div>
<div class="k-cell"><strong>張善政第一任</strong></div><div class="k-cell"><strong>4</strong><br><small>垃圾設施完成並開始使用、污染稽查、防汛與淨零法制都有進度。</small></div><div class="k-cell"><strong>4</strong><br><small>空氣、垃圾與防汛直接影響全市。</small></div><div class="k-cell"><strong>4</strong><br><small>生質能中心正式營運與垃圾去化是較能直接算在本任的成果；PM2.5改善則受到多方共同影響，局部淹水與工業污染仍反覆。</small></div><div class="k-cell"><strong>3</strong><br><small>淨零自治條例很新，長期減碳效果尚未驗證。</small></div><div class="k-cell"><strong>3</strong><br><small>2025｜張善政積淹水仍集中部分沿海地區，工業污染熱點也持續存在；但缺全市可直接比較的區域改善資料，因此公平性保守評估。</small></div>
</div>
</div></section>

<section class="k-section dark env-section" id="env-final"><div class="k-final">
<div class="num">11｜最後判讀</div>
<h2>所以，桃園的環境這十多年到底有沒有進步？</h2>
<p><strong>有，而且最清楚的桃園實際發生的變化之一是PM2.5長期下降。</strong>但空品改善高度受到多方共同影響，不能直接變成某一任市長的個人政績；海岸制度、垃圾處理與防洪設施則較能依各自從提出到完成的過程判斷地方政府真正做了哪些事。</p>
<p><strong>鄭文燦八年</strong>較能直接成果怎麼算的是地方空污治理、海岸管理制度，以及生質能中心從民間參與公共建設簽約走到施工；<strong>張善政任內</strong>則承接跨任期工程，使生質能中心進入正式營運、完成焚化廠整改與滯洪池啟用，並把淨零治理正式訂成制度。這些都應依從提出到完成的過程拆開計算，不能只看最後啟用年份。</p>
<p>但桃園本身仍是高工業負荷城市，近年的中油違規、豪雨積淹水與暫置垃圾都提醒我們：<strong>治理能力變強，不等於環境風險已消失。</strong></p>
<p>因此目前最準確的結論是：<strong>第9類不是停滯，而是「長期環境品質有進步，基礎能力持續增強，但工業污染與極端氣候仍是沒有完成的考題」。</strong></p>
</div></section>

<section class="k-section white env-section" id="env-sources"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">資料來源</div><div class="k-side-title">這一頁主要依據哪些資料？</div></div>
<div><h2 class="k-main-title">空氣用環境監測長期序列；垃圾與治水依工程從提出到完成的過程；近期污染與淹水事件以官方及中央社交叉核對。</h2></div>
</div>
<div class="env-source-list">
<a href="https://ws.tycg.gov.tw/Download.ashx?n=MTEz5bm05qGD5ZyS5biC5oe45rWu5b6u57KS54mp6LOq54G95a6z5r2b5Yui5YWs6ZaL6LOH5paZLnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvMTkzL1JlbEZpbGUvMTkzNzUvMTM2ODQwMS8xMTPlubTmoYPlnJLluILmh7jmta7lvq7nspLnianos6rngb3lrrPmvZvli6Llhazplovos4fmlpkucGRm" target="_blank" rel="noopener noreferrer">桃園市政府｜懸浮微粒災害潛勢資料<small>2014–2023四座一般測站PM2.5長期序列；2014｜吳志揚約24.0、2022｜鄭文燦約10.8、2023｜張善政約12.9。</small></a>
<a href="https://tydep.tycg.gov.tw/cp.aspx?n=20005" target="_blank" rel="noopener noreferrer">桃園市環保局｜空氣污染防制專區<small>2025｜張善政完整年度PM2.5年平均11.7微克／立方公尺。</small></a>
<a href="https://www.cna.com.tw/news/aloc/202504130035.aspx" target="_blank" rel="noopener noreferrer">中央社｜2025/4｜張善政桃園豪雨積淹水<small>15處積淹水通報；用作現行防洪系統壓力測試，不與不同雨量年份硬算改善率。</small></a>
</div>
<details class="env-source-more"><summary>查看更多資料來源</summary><div class="env-source-list">
<a href="https://www.cna.com.tw/news/aloc/202510200168.aspx" target="_blank" rel="noopener noreferrer">中央社｜2025/10｜張善政豪雨積淹水<small>34處積淹水，多在沿海4區。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=636392" target="_blank" rel="noopener noreferrer">桃園市政府｜2017｜鄭文燦豪雨事件<small>當時84件積淹水災情；僅作歷史壓力事件，不和2025｜張善政直接比高低。</small></a>
<a href="https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=1315531" target="_blank" rel="noopener noreferrer">桃園市政府｜大湳、大樹林滯洪池<small>2024｜張善政啟用、合計蓄洪量與中央地方共同經費。</small></a>
<a href="https://wrb.tycg.gov.tw/News_Content.aspx?n=10829&s=1062429" target="_blank" rel="noopener noreferrer">桃園市水務局｜大湳滯洪池2020開工<small>確認大湳滯洪池於2020/3｜鄭文燦開工，為跨任期工程；2024｜張善政啟用不能視為本任從零興建。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=1372871" target="_blank" rel="noopener noreferrer">桃園市政府｜防汛與下水道工程<small>2024｜張善政滯洪池、下水道等近期防洪能力建設。</small></a>
<a href="https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=639436" target="_blank" rel="noopener noreferrer">桃園市政府｜2018｜鄭文燦生質能中心民間參與公共建設簽約<small>確認鄭任內完成民間參與公共建設簽約；後續官方資料顯示2019起施工，原曾預計2021前後營運，之後延宕至2025正式營運。</small></a>
<a href="https://crcc.tycg.gov.tw/News_Content.aspx?n=18945&s=1579036" target="_blank" rel="noopener noreferrer">桃園市海岸及資源循環工程處｜垃圾去化與生質能中心營運<small>確認欣榮焚化廠於2024年底完成整修改善、生質能中心於2025年初正式營運，並說明後續暫置垃圾去化。</small></a>
<a href="https://crcc.tycg.gov.tw/cp.aspx?Create=1&n=19012" target="_blank" rel="noopener noreferrer">桃園市海岸及資源循環工程處｜桃園生質能中心<small>處理流程與每年熱處理、厭氧處理設計能力。</small></a>
<a href="https://recycle.tyoem.gov.tw/A_news_Page.aspx?id=145" target="_blank" rel="noopener noreferrer">桃園環保局｜2024｜張善政桃煉廠總體檢<small>32項缺失、2項違規、近兩年陳情與稽查資料。</small></a>
<a href="https://recycle.tyoem.gov.tw/A_news_Page.aspx?id=375" target="_blank" rel="noopener noreferrer">桃園環保局｜2026｜張善政中油污染稽查<small>近3年相關設施46次告發、累計裁罰近2,000萬元。</small></a>
<a href="https://www.tycg.gov.tw/News_Content.aspx?n=10&s=637977" target="_blank" rel="noopener noreferrer">桃園市政府｜2018｜鄭文燦海岸管理處成立<small>海岸治理制度化、藻礁與四大生態亮點保育脈絡。</small></a>
<a href="https://tydep.tycg.gov.tw/cp.aspx?n=20010" target="_blank" rel="noopener noreferrer">桃園市環保局｜觀新藻礁保護區<small>現行核心區、緩衝區與進入管制規則。</small></a>
<a href="https://gazette.tycg.gov.tw/TYBulletin/Home/ViewMain/537" target="_blank" rel="noopener noreferrer">桃園市政府公報｜2025/7｜張善政淨零城市自治條例<small>確認自治條例正式制定；後續公報並陸續公告部分管制對象，屬制度／執行進度，不等於排放結果。</small></a>
</div></details>
<div class="k-footnote compact-note"><strong>資料限制</strong><ul class="compact-note-list"><li>2026｜張善政空品尚非完整年度，不放進年度趨勢。</li><li>PM2.5 受中央、地方、產業、跨區傳輸與氣象共同影響。</li><li>淹水件數不能忽略雨量；裁罰件數不等於污染盛行率。</li><li>大型設施按政策、簽約、施工、完工、營運分開算；淨零條例不提前算減碳結果。</li></ul></div>
</div></section>
</div>`}
