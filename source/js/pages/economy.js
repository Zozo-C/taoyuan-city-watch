function economy(){
const qs=[
{
no:'3-01',t:'經濟規模',q:'桃園的產業經濟，真的比十年前大嗎？',
a:'以工廠「名目營業收入」看，長期規模確實比十年前大，但不是一路直線成長。經濟部同一套工廠校正調查顯示，桃園工廠全年營業收入從2014｜吳志揚的約3.11兆元，2018｜鄭文燦一度降至約2.93兆元，2022｜鄭文燦升至約4.06兆元，2024｜張善政任內約4.48兆元。這條序列沒有扣除物價與產品價格變動，因此不能直接當作實質經濟成長率。',
facts:['2014｜吳志揚：約3.11兆元','2018｜鄭文燦：約2.93兆元','2022｜鄭文燦：約4.06兆元｜2024｜張善政：約4.48兆元'],
rows:[
['2010–2014｜吳志揚','桃園在升格前已是大型製造業城市；2014｜吳志揚營運中工廠約1.02萬家、工廠營收約3.11兆元。'],
['2014–2022｜鄭文燦','工廠家數與研發支出持續增加，第二任後期工廠營收明顯放大；但同時受到全球景氣與產業循環影響。'],
['2022–2026｜張善政','2024｜張善政任內工廠名目營收約4.48兆元，2025｜張善政任內全體營利事業名目銷售額達6.77兆元；這是任內實際變化，不能直接當成張任政策創造的實質成長。']
]},
{
no:'3-02',t:'企業投資',q:'企業真的願意把錢投進桃園嗎？',
a:'願意，而且近年投資金額仍高。但「投資服務中心協助的案件」不是全桃園所有投資，也不能把中央投資台灣方案整包算給市長。依目前投資服務中心最新彙整，2023｜張善政協助69件、約1,709.7億元；2024｜張善政為53件、約2,083.5億元；2025｜張善政為40件、約2,190.5億元。',
facts:['2023｜張善政：69件／約1,709.7億元','2024｜張善政：53件／約2,083.5億元','2025｜張善政：40件／約2,190.5億元'],
rows:[
['2014–2022｜鄭文燦','投資服務中心制度在升格後重新整理並持續運作；2019｜鄭文燦起又疊加中央投資台灣三大方案，桃園成為主要受益城市之一。'],
['2022–2026｜張善政','投資協處金額維持高檔，2026｜張善政截至7月底有39件、約1,887.08億元；但這是「市府協助的投資案」，不是地方政府單獨創造的全部投資。']
]},
{
no:'3-03',t:'產業升級',q:'桃園只是工廠更多，還是真的往高附加價值走？',
a:'研發投入確實增加。工廠研發經費從2014｜吳志揚約1,019.5億元，2018｜鄭文燦約1,125.3億元，2022｜鄭文燦約1,539.2億元，2024｜張善政約1,755.7億元；同時電子零組件、電腦電子與光學等高科技製造仍是桃園重要產業。',
facts:['2014｜吳志揚：研發約1,019.5億元','2022｜鄭文燦：約1,539.2億元','2024｜張善政：約1,755.7億元'],
rows:[
['2014–2022｜鄭文燦','產業研發投入長期增加，並配合亞洲矽谷、半導體供應鏈、投資回流等中央與地方共同政策。'],
['2022–2026｜張善政','2023｜張善政成立智慧製造服務中心、2025｜張善政升級為智慧產業學院；截至2026｜張善政 8月官方稱已協助221家企業健檢諮詢、137件計畫申請，爭取逾4億元轉型補助。'],
['結果限制','企業接受輔導與取得補助是執行成果；真正是否提高生產力、獲利或研發競爭力，仍需更長期企業結果驗證。']
]},
{
no:'3-04',t:'商業活力',q:'除了工廠，桃園的商業活動有一起變大嗎？',
a:'有。2025｜張善政底桃園營利事業約14.8萬家，比2022｜鄭文燦底淨增約1.3萬家；全年銷售額6兆7,655億元，比2022｜鄭文燦增加1兆4,431億元、增幅27.11%。不過2025｜張善政銷售額仍有50.66%來自製造業，桃園經濟核心依然高度工業化。',
facts:['2022｜鄭文燦：約13.5萬家營利事業','2025｜張善政：約14.8萬家','2025｜張善政：銷售額6兆7,655億元'],
rows:[
['桃園實際發生的變化','企業家數與名目銷售額同時增加，至少能確認企業數量也在擴張；但僅靠總額無法判斷銷售成長是否集中於少數大型企業。'],
['結構限制','製造業仍占2025｜張善政全市營利事業銷售額50.66%，城市經濟對製造景氣的敏感度仍高。']
]},
{
no:'3-05',t:'重大招商壓力測試',q:'像台積電這種指標企業，說要來就真的會落地嗎？',
a:'不一定。龍科三期是很好的反例：2022｜鄭文燦任內由中央科學園區體系啟動，桃園市府成立專案小組；2023｜張善政任內則是台積電基於當時用地與地方反對等條件，做出不考慮進駐的企業決策。之後由國科會／竹科管理局與桃園市府共同調整範圍、重新溝通並重啟程序。截至2026/9/7｜張善政任內，籌設計畫已於5月通過科學園區審議、6月提報行政院，仍在中央審議程序；環評、用地取得與實際設廠都尚未完成。',
facts:['2022｜鄭文燦任內：中央啟動龍科三期，桃市府成立專案小組','2023｜張善政任內：台積電做出當時不進駐的企業決策','截至2026/9/7｜張善政任內：中央審議中，仍未落地'],
rows:[
['成果怎麼算','龍科三期由國科會／竹科管理局主責，桃園市府主要協助地方溝通與用地取得，因此成功或失敗都不能全部算地方市長。'],
['目前狀態','竹科管理局2026｜張善政表示，台積電若程序通過有進駐意願；這只能算「重新出現可能性」，不能提前寫成台積電回歸桃園。']
]},
{
no:'3-06',t:'產業韌性',q:'桃園產業很強，但會不會太依賴製造業？',
a:'製造業是優勢也是風險。2025｜張善政製造業占全市營利事業銷售額50.66%，同時運輸倉儲、電力、污染整治等產業銷售額也居全國前段；產業並非單一，但景氣仍高度受全球製造、出口與科技循環影響。',
facts:['2025｜張善政：製造業占銷售額50.66%','2024｜張善政：營運中工廠11,827家','2024｜張善政：工廠研發經費約1,755.7億元'],
rows:[
['判讀','桃園的優勢不是「工廠多」而已，而是製造、物流、科技供應鏈密集；但這也意味城市經濟受全球產業波動影響很大。']
]}
];

return `<div class="k-page">
<div class="k-subnav"><div class="inner">
<a href="#economy">快速結論</a>
<a href="#economy/eco-q">市民六問</a>
<a href="#economy/eco-scale">長期規模</a>
<a href="#economy/eco-map">產業版圖</a>
<a href="#economy/eco-invest">企業投資</a>
<a href="#economy/eco-upgrade">產業升級</a>
<a href="#economy/eco-tsmc">重大投資案例</a>
<a href="#economy/eco-control">政府影響</a>
<a href="#economy/eco-period">四個時期</a>
<a href="#economy/eco-reading">怎麼讀經濟數字</a>
<a href="#economy/eco-score">政府表現</a>
<a href="#economy/eco-final">最後判讀</a>
<a href="#economy/eco-sources">資料來源</a>
</div></div>

<section class="k-top"><div class="k-wrap">
<div class="k-hero"><div class="k-hero-grid">
<div>
<div class="k-kicker">🏭 第 3 類｜城市發展與經濟</div>
<h1 class="k-title">桃園這些年，產業和經濟真的有往前走嗎？</h1>
<p class="k-subtitle">這一頁不把「宣布招商」當成經濟成果。先看城市經濟規模有沒有長大、企業有沒有真的投資、產業有沒有提高研發能力，再回頭看各任政府真正能算多少貢獻。</p>
</div>
<div class="k-answer">
<small>這一頁目前看到的核心答案</small>
<ul class="k-answer-core-list"><li>鄭文燦八年間，投資服務制度重新建立，工廠、研發與產業規模整體成長。</li><li>但桃園原本就有強工業基底，中央政策、景氣與企業決策影響都很大，不能整包算成市長政績。</li><li>張善政任內產業規模續增，也增加智慧製造與轉型輔導；但招商宣布仍要追到真正設廠與營運。</li></ul>
<div class="k-answer-meta">投資協處 ≠ 全市投資｜招商要追到設廠／營運</div>
</div>
</div></div>

<div class="k-stat-grid">
<div class="k-stat"><small>工廠名目全年營業收入</small><strong>3.11 → 4.48兆</strong><span class="k-side-note">2014｜吳志揚 → 2024｜張善政任內實際變化</span></div>
<div class="k-stat"><small>工廠研發經費</small><strong>1,019.5 → 1,755.7億</strong><span class="k-side-note">2014｜吳志揚 → 2024｜張善政</span></div>
<div class="k-stat"><small>營利事業名目銷售額</small><strong>6.77兆元</strong><span class="k-side-note">2025｜張善政任內實際變化｜低／受到多方共同影響</span></div>
<div class="k-stat"><small>最大判讀限制</small><strong>外部因素影響很大</strong><span class="k-side-note">景氣、中央政策、企業決策都會影響</span></div>
</div>
</div></section>

<section class="k-section white eco-section" id="eco-q"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">01｜先問城市經濟本身</div><div class="k-side-title">不是「政府說招商成功」，<br>而是企業真的有長大嗎？</div></div>
<div><h2 class="k-main-title">第3類先看產業規模、投資、研發與商業結果，再討論市長做了什麼。</h2></div>
</div>
<div class="eco-grid">
${qs.map(x=>`<div class="eco-card"><div class="k-kicker">${x.no}｜${x.t}</div><div class="q">${x.q}</div><div class="a">${x.a}</div><div class="eco-facts">${x.facts.map(f=>`<div class="eco-fact">${f}</div>`).join('')}</div><div class="eco-attrib">${x.rows.map(r=>`<div class="eco-attrib-row"><strong>${r[0]}</strong><span>${r[1]}</span></div>`).join('')}</div></div>`).join('')}
</div>
</div></section>

<section class="k-section beige eco-section" id="eco-scale"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">02｜2014–2024 產業規模</div><div class="k-side-title">十年之後，<br>名目產業規模有變大嗎？</div></div>
<div><h2 class="k-main-title">有。但這裡看到的是名目營收與研發支出，不是扣除物價後的實質成長；過程也不是一路往上。</h2><div class="k-main-note">工廠校正及營運調查逢工業及服務業普查年可能停辦，因此採可比較年份，不自行補值。</div></div>
</div>

<div class="eco-year-grid">
<div class="eco-year"><small>2014｜吳志揚</small><strong>3.11兆</strong><small>工廠全年營業收入</small></div>
<div class="eco-year"><small>2018｜鄭文燦</small><strong>2.93兆</strong><small>工廠全年營業收入</small></div>
<div class="eco-year"><small>2022｜鄭文燦</small><strong>4.06兆</strong><small>工廠全年營業收入</small></div>
<div class="eco-year"><small>2024｜張善政</small><strong>4.48兆</strong><small>工廠全年營業收入</small></div>
</div>

<div class="k-chart-card">
<div class="k-chart-head"><div><div class="k-kicker">同一經濟部調查序列｜名目值</div><strong>工廠名目營收約比2014｜吳志揚高44%</strong></div></div>
<svg class="k-svg" viewBox="0 0 860 310" role="img" aria-label="桃園工廠全年營業收入">
<line x1="110" y1="245" x2="750" y2="245" stroke="#D6E0E7"/>
<polyline points="150,160 340,178 535,95 710,65" fill="none" stroke="#2F4964" stroke-width="5"/>
${[['150','160','3.11兆','2014｜吳志揚'],['340','178','2.93兆','2018｜鄭文燦'],['535','95','4.06兆','2022｜鄭文燦'],['710','65','4.48兆','2024｜張善政']].map(x=>`<circle cx="${x[0]}" cy="${x[1]}" r="8" fill="#FFFFFF" stroke="#2F4964" stroke-width="4"/><text x="${x[0]}" y="${+x[1]-18}" text-anchor="middle" font-size="18" font-weight="900">${x[2]}</text><text x="${x[0]}" y="282" text-anchor="middle" font-size="14" fill="#30485F">${x[3]}</text>`).join('')}
</svg>
<div class="k-highlight compact-note"><ul class="compact-note-list"><li>2014｜吳志揚 → 2018｜鄭文燦名目營收先降，之後才明顯上升。</li><li>營收同時受景氣、價格、出口與企業影響，且未做物價平減。</li><li>因此只看名目規模，不直接當成市長創造的實質成長。</li></ul></div>
</div>

<div class="eco-year-grid">
<div class="eco-year"><small>2014｜吳志揚</small><strong>1,019.5億</strong><small>工廠研發經費</small></div>
<div class="eco-year"><small>2018｜鄭文燦</small><strong>1,125.3億</strong><small>工廠研發經費</small></div>
<div class="eco-year"><small>2022｜鄭文燦</small><strong>1,539.2億</strong><small>工廠研發經費</small></div>
<div class="eco-year"><small>2024｜張善政</small><strong>1,755.7億</strong><small>工廠研發經費</small></div>
</div>
<div class="k-highlight">研發經費十年間名目金額約增加72%，可以支持「企業研發投入金額增加」，但不能直接證明生產力、技術水準或獲利同步提高。這些支出主要由企業決定，地方政府只能拿政策環境與輔導的部分貢獻。</div>
</div></section>


<section class="k-section white eco-section" id="eco-map"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">03｜產業版圖</div><div class="k-side-title">桃園的經濟成長，<br>有改變城市發展的位置嗎？</div></div>
<div><h2 class="k-main-title">有新的節點被強化，但不是從零換了一張地圖。航空物流、南崁物流、龍潭科技研發等產業軸，在升格前的規劃中就已存在；後續比較像是在既有工業底盤上，強化青埔／航空城、科技研發與新產業園區。</h2></div>
</div>

<div class="eco-year-grid">
<div class="eco-year"><small>升格前既有脈絡｜吳志揚以前</small><strong>航空＋物流</strong><small>航空城、自由貿易港區、南崁物流軸已存在於產業藍圖</small></div>
<div class="eco-year"><small>2014–2022｜鄭文燦</small><strong>青埔＋航空城</strong><small>會展、商務、亞洲・矽谷與航空關聯產業布局更明確</small></div>
<div class="eco-year"><small>既有科技節點</small><strong>龜山／華亞＋龍潭</strong><small>電子、半導體與科技研發並非2022年政權交接後才出現</small></div>
<div class="eco-year"><small>2022–2026｜張善政</small><strong>園區再擴張</strong><small>近年新增核定園區、智慧產業轉型與龍科三期重啟</small></div>
</div>

<div class="eco-two">
<div class="eco-case">
<div class="k-kicker">現在的產業底盤</div>
<h3>不是單一「科技城」，而是多條產業帶疊在一起</h3>
<p>桃園現有經濟部轄管園區、市轄園區、都市計畫工業區與民間園區，產業從製造、電子、汽車一路延伸到航空、物流、倉儲與科技服務。</p>
<p class="muted">因此「產業升級」比較適合理解成既有製造底盤增加研發、智慧化與新節點，而不是舊工業突然被新科技取代。</p>
</div>
<div class="eco-case">
<div class="k-kicker">近年真正新增的是什麼？</div>
<h3>新的產業空間與轉型節點正在增加，但很多仍在從提出到完成的過程中</h3>
<p>市府2025｜張善政公布，近3年有沙崙智慧產業園區、桃園智慧倉儲物流園區、桃園智慧產創園區、中華汽車產業園區等新增核定；另仍有多處園區在報編或開發階段。</p>
<p class="muted">「核定／報編」不等於企業已進駐營運，因此這裡只算產業空間供給與治理推進，不提前算成經濟產出。</p>
</div>
</div>

<div class="k-highlight compact-note"><strong>產業版圖是長期累積</strong><ul class="compact-note-list"><li>升格前已有航空物流、南崁、龍潭等發展軸。</li><li>鄭文燦任內：青埔、航空城與高科技供應鏈布局更集中。</li><li>張善政任內：增加智慧產業轉型與新園區推進。</li><li>任何一任都不能合理宣稱「從零打造」桃園產業版圖。</li></ul></div>
</div></section>

<section class="k-section white eco-section" id="eco-invest"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">04｜投資與商業活力</div><div class="k-side-title">企業真的投錢，<br>還是只是政府宣布很多案？</div></div>
<div><h2 class="k-main-title">要看真正進入協處、建廠與營運流程的案件，也要看全市企業銷售是否同步成長。</h2></div>
</div>

<div class="eco-year-grid">
<div class="eco-year"><small>2018｜鄭文燦</small><strong>699.4億</strong><small>19件｜投資服務中心協處</small></div>
<div class="eco-year"><small>2022｜鄭文燦</small><strong>1,429.9億</strong><small>21件｜投資服務中心協處</small></div>
<div class="eco-year"><small>2024｜張善政</small><strong>2,083.5億</strong><small>53件｜投資服務中心協處</small></div>
<div class="eco-year"><small>2025｜張善政</small><strong>2,190.5億</strong><small>40件｜投資服務中心協處</small></div>
</div>

<div class="eco-warning compact-note"><small>這個數字不能誤讀</small><strong>投資服務中心的「協處金額」不是桃園全市民間投資總額，也不適合單純拿前後兩年算成「招商成長率」。</strong><ul class="compact-note-list"><li>每年案件數與個案規模差異很大。</li><li>統計包含部分建照與促參金額，且不含經濟部「投資台灣三大方案」。</li><li>適合看市府投資服務的案件規模／工作量，不適合宣稱某任市長單獨創造多少投資。</li></ul></div>

<div class="eco-two">
<div class="eco-case"><div class="k-kicker">2022｜鄭文燦 → 2025｜張善政任內實際變化</div><div class="big">+27.11%</div><p>桃園營利事業名目全年銷售額由約5.32兆元增加至6.77兆元；不是地方政府可直接算在本任的成長率。</p></div>
<div class="eco-case"><div class="k-kicker">2022｜鄭文燦 → 2025｜張善政任內實際變化</div><div class="big">+約1.3萬家</div><p>營利事業家數由約13.5萬家增至14.8萬家；屬桃園實際發生的變化，成果怎麼算仍受景氣與企業決策影響。</p></div>
</div>
</div></section>

<section class="k-section beige eco-section" id="eco-upgrade"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">05｜產業升級</div><div class="k-side-title">除了企業自己投資，<br>地方政府做了什麼？</div></div>
<div><h2 class="k-main-title">張善政任內最乾淨的新政策，不是「桃園開始有高科技」，而是把既有工業城市的轉型輔導更集中到智慧製造與人工智慧應用。</h2></div>
</div>

<div class="eco-flow">
<span class="eco-step done">2023｜張善政：智慧製造服務中心成立</span>
<span class="eco-step done">2025｜張善政：升級為智慧產業學院</span>
<span class="eco-step done">2026｜張善政：企業健檢、計畫申請與轉型補助持續擴大</span>
</div>

<div class="eco-two">
<div class="eco-case"><div class="k-kicker">截至2026/8｜張善政</div><div class="big">221家</div><p>官方公布已完成企業健檢諮詢。</p></div>
<div class="eco-case"><div class="k-kicker">截至2026/8｜張善政</div><div class="big">137件</div><p>協助計畫申請，爭取逾4億元轉型補助。</p></div>
</div>
<div class="k-highlight compact-note"><ul class="compact-note-list"><li>221 家企業參與可支持「執行力」與「觸及」。</li><li>不能直接推論生產力或獲利都提高；長期成果仍要看轉型後營運結果。</li></ul></div>
</div></section>

<section class="k-section white eco-section" id="eco-tsmc"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">06｜重大投資真的落地了嗎？</div><div class="k-side-title">以龍科三期／台積電為例，<br>「宣布」和「落地」差多遠？</div></div>
<div><h2 class="k-main-title">大型投資不能停在新聞標題。龍科三期是一個很典型的案例：曾經中止、目前重新推進，但截至現在仍未走到真正設廠營運。</h2></div>
</div>

<div class="eco-flow">
<span class="eco-step done">2022｜鄭文燦任內：中央啟動龍科三期；桃園市府成立專案小組</span>
<span class="eco-step wait">2023｜張善政任內：台積電基於當時條件做出不考慮進駐的企業決策</span>
<span class="eco-step done">2024–2026｜張善政任內：國科會／竹科管理局＋桃市府共同縮調範圍、重新溝通、重啟程序</span>
<span class="eco-step wait">截至2026/9/7｜張善政任內：5月通過科學園區審議、6月提報行政院，目前仍在中央審議</span>
</div>

<div class="eco-warning compact-note"><small>截至2026/9/7｜張善政任內</small><strong>「可望9月核定」≠「已核定」；台積電「有條件進駐意願」≠「已經回來」。</strong><ul class="compact-note-list"><li>5 月通過科學園區審議、6 月提報行政院，目前由國發會審查。</li><li>截至查核日仍未看到正式核定公告。</li><li>因此不列為張善政已完成招商，也不把 2023 不進駐寫成永久破局。</li></ul></div>
<div class="k-highlight compact-note"><strong>重大投資要拆三層</strong><ul class="compact-note-list"><li><strong>中央：</strong>科學園區籌設、核定與法定程序。</li><li><strong>桃園市府：</strong>地方溝通、都市／交通／學校配套與用地協作。</li><li><strong>企業：</strong>最後是否設廠仍是企業投資決策。</li><li>真正落地前，不把成功或失敗整包算給任何一任市長。</li></ul></div>
</div></section>

<section class="k-section beige eco-section" id="eco-control"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">07｜政府能控制多少</div><div class="k-side-title">經濟變好或變差，<br>能直接算市長責任嗎？</div></div>
<div><h2 class="k-main-title">地方政府可以讓企業更容易投資、提供產業空間與轉型服務，但無法單獨創造景氣，也不能決定大型企業最後把全球產能放在哪裡。</h2></div>
</div>
<div class="k-control">
<div><small>地方政府影響程度</small><div class="level">中</div><p>對行政效率、土地、在地產業服務較直接；對營收、出口、半導體景氣與企業設廠決策控制較低。</p></div>
<div><h3>地方政府可以直接影響</h3><ul><li>投資單一窗口與協助處理行政程序</li><li>地方產業園區與土地規劃</li><li>建照、地方基礎設施與跨局處協調</li><li>中小企業轉型與人才輔導</li><li>地方招商與產業鏈媒合</li></ul></div>
<div><h3>地方政府不能單獨控制</h3><ul><li>全球景氣與出口循環</li><li>企業全球投資布局</li><li>中央租稅與投資優惠</li><li>科學園區核定與中央產業政策</li><li>能源、水資源與重大基礎供應</li></ul></div>
</div>
</div></section>

<section class="k-section white eco-section" id="eco-period"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">08｜四個時期角色</div><div class="k-side-title">桃園本來就很工業，<br>每一任到底增加了什麼？</div></div>
<div><h2 class="k-main-title">不能從2014｜吳志揚開始假裝桃園才有產業，也不能把後來全球半導體與台商回流全部算成市長創造。</h2></div>
</div>
<div class="k-period-card-grid">
<div class="k-period-card"><h3>吳志揚</h3><div class="muted">2010–2014｜吳志揚觀察區間</div><div class="role">大型工業城市基底</div><ul><li>2014｜吳志揚工廠約1.02萬家</li><li>工廠營收約3.11兆元</li><li>工廠研發經費約1,019.5億元</li><li>改制前已存在投資服務中心制度基礎</li></ul></div>

<div class="k-period-card"><h3>鄭文燦第一任</h3><div class="muted">2014–2018｜鄭文燦</div><div class="role">升格後投資服務制度重整；任內產業結果混合</div><ul><li><strong>這一任可明確算入的工作：</strong>投資服務中心改制後重新建立桃園市作業制度與協助處理行政程序</li><li><strong>任內實際變化：</strong>工廠家數約1.02萬→1.10萬、研發支出約1,019.5→1,125.3億元，但名目營收未同步上升</li></ul></div>

<div class="k-period-card"><h3>鄭文燦第二任</h3><div class="muted">2018–2022｜鄭文燦</div><div class="role">地方投資協處＋配合中央投資回流；任內產業數字上升但受到多方共同影響</div><ul><li><strong>任內實際變化：</strong>工廠名目營收約2.93→4.06兆元、研發支出約1,125.3→1,539.2億元</li><li><strong>這一任可明確算入的工作：</strong>投資服務、地方協助處理行政程序與中央投資台灣方案在地落地協調</li><li><strong>跨任期案件：</strong>2022｜鄭文燦任內龍科三期由中央啟動，地方成立專案小組，但尚未完成用地與實際設廠</li></ul></div>

<div class="k-period-card"><h3>張善政第一任</h3><div class="muted">2022–2026｜張善政＊</div><div class="role">智慧轉型輔導＋投資服務延續＋龍科地方協作</div><ul><li><strong>任內實際變化：</strong>2025｜張善政任內營利事業名目銷售額較2022｜鄭文燦增加27.11%；2024｜張善政任內工廠名目營收約4.48兆、研發約1,755.7億元，均屬低／受到多方共同影響</li><li><strong>本任可直接算在本任：</strong>智慧製造服務中心／智慧產業學院、企業轉型輔導與投資協助處理行政程序</li><li><strong>跨政府層級案件：</strong>龍科三期由中央主責、桃市府參與地方配套與溝通，目前仍不是已已完成、可確認的招商成果</li></ul></div>
</div>
</div></section>

<section class="k-section beige eco-section" id="eco-reading"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">09｜怎麼讀經濟數字</div><div class="k-side-title">招商數字很漂亮，<br>哪些不能直接畫等號？</div></div>
<div><h2 class="k-main-title">經濟是地方政府最容易「把外部順風算成自己功勞」的題目之一。</h2></div>
</div>
<div class="eco-reading">
<div class="eco-read"><div class="k-kicker">01</div><h3>名目營收增加</h3><div class="neq">≠</div><h3>實質經濟同幅成長</h3><p class="muted">沒有扣除物價、產品價格與產業結構變化。</p></div>
<div class="eco-read"><div class="k-kicker">02</div><h3>企業營收增加</h3><div class="neq">≠</div><h3>都是市長創造</h3><p class="muted">景氣、價格、出口與企業本身才是主要力量。</p></div>
<div class="eco-read"><div class="k-kicker">03</div><h3>投資協處金額高</h3><div class="neq">≠</div><h3>等於全市新增投資</h3><p class="muted">官方協處統計有自己的案件計算方式。</p></div>
<div class="eco-read"><div class="k-kicker">04</div><h3>企業宣布設廠</h3><div class="neq">≠</div><h3>工廠已經營運</h3><p class="muted">台積電龍科三期就是最清楚的例子。</p></div>
<div class="eco-read"><div class="k-kicker">05</div><h3>研發經費增加</h3><div class="neq">≠</div><h3>都是政府補助成果</h3><p class="muted">大部分研發支出仍由企業自行決定。</p></div>
</div>
</div></section>

<section class="k-section white eco-section" id="eco-score"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">10｜政府表現</div><div class="k-side-title">把全球景氣與中央政策拆掉後，<br>各任地方政府做得怎麼樣？</div></div>
<div><h2 class="k-main-title">城市經濟結果長期偏正面，但地方政府只能把投資服務、產業空間、行政效率與轉型輔導算成自己的貢獻，因此評分刻意低於表面上的經濟成長幅度。</h2></div>
</div>

<div class="k-score-table">
<div class="k-cell head">任期</div><div class="k-cell head">執行</div><div class="k-cell head">觸及</div><div class="k-cell head">成果</div><div class="k-cell head">影響</div><div class="k-cell head">公平</div>

<div class="k-cell"><strong>鄭文燦第一任</strong><br><small>2014–2018｜鄭文燦</small></div>
<div class="k-cell"><strong>4</strong><br><small>投資服務、產業布局與協助處理行政程序有持續推進。</small></div>
<div class="k-cell"><strong>3</strong><br><small>政策直接接觸企業與產業，但不等於所有市民都直接受益。</small></div>
<div class="k-cell"><strong>3</strong><br><small>工廠家數與研發提高，但營收結果混合，不能給高分。</small></div>
<div class="k-cell"><strong>3</strong><br><small>建立升格後產業服務基礎，但部分大型布局仍在後續任期才落地。</small></div>
<div class="k-cell"><strong>3</strong><br><small>缺完整行政區與不同家庭／勞工受益資料，不能證明產業成長成果已均衡分布。</small></div>

<div class="k-cell"><strong>鄭文燦第二任</strong><br><small>2018–2022｜鄭文燦</small></div>
<div class="k-cell"><strong>4</strong><br><small>投資協處、中央投資方案落地與高科技產業鏈協調都有明顯工作量。</small></div>
<div class="k-cell"><strong>4</strong><br><small>投資服務與中央回流方案的在地協處觸及多類企業；這裡評的是政策觸及，不把全市營收成長當觸及證據。</small></div>
<div class="k-cell"><strong>4</strong><br><small>投資協處與產業鏈落地工作量高；任內工廠名目營收與研發亦上升，但這些桃園實際發生的變化受到多方共同影響，不單獨拿來決定分數。</small></div>
<div class="k-cell"><strong>3</strong><br><small>留下龍科三期等後續產業基礎，但尚有大量未完成從提出到完成的過程。</small></div>
<div class="k-cell"><strong>3</strong><br><small>製造業仍是主要經濟核心；缺完整行政區／家庭受益分布資料，因此不能證明成長成果已均衡擴散。</small></div>

<div class="k-cell"><strong>張善政第一任</strong><br><small>2022–2026｜張善政＊</small></div>
<div class="k-cell"><strong>4</strong><br><small>投資服務、智慧製造輔導與龍科重新協調皆有可辨識執行。</small></div>
<div class="k-cell"><strong>3</strong><br><small>直接政策主要觸及企業與產業，中小企業轉型仍在擴大中。</small></div>
<div class="k-cell"><strong>3</strong><br><small>城市經濟數字很強，但地方可直接算在本任的實際成果仍以協處與輔導為主。</small></div>
<div class="k-cell"><strong>3</strong><br><small>智慧產業學院與龍科三期仍需時間驗證長期產業轉折。</small></div>
<div class="k-cell"><strong>3</strong><br><small>2025｜張善政任內製造業仍占全市營利事業銷售額50.66%；缺完整區域與家庭受益資料，公平性目前只能保守評估。</small></div>
</div>

<div class="k-footnote"><strong>吳志揚任期：</strong>2014｜吳志揚有完整工廠規模、營收與研發基準，也確認改制前已有投資服務中心制度；但2010–2014｜吳志揚地方產業政策執行資料不足以和後兩任同強度評五項分數，因此保留為歷史基準，不硬打分。</div>
</div></section>

<section class="k-section dark eco-section" id="eco-final"><div class="k-final">
<div class="num">11｜最後判讀</div>
<h2>所以，桃園這十多年在經濟上有停滯嗎？</h2>
<p><strong>資料不支持「產業活動完全停滯」。</strong>工廠名目營收、研發投入、企業家數與營利事業名目銷售額長期都比十年前大，桃園的製造與科技產業活動仍維持很大規模。但這些資料不能單獨證明扣除物價後的實質經濟、每人所得或一般家庭生活都以相同比例改善。</p>
<p><strong>鄭文燦八年</strong>較能直接成果怎麼算的，是升格後投資服務制度、協助處理行政程序，以及配合中央投資回流與產業鏈落地；第二任的城市產業數字確實較強，但不能整包歸給地方市府。<strong>張善政任內</strong>較乾淨的新增是智慧製造／人工智慧轉型輔導與相關投資行政服務；任內企業銷售與工廠營收上升屬桃園實際發生的變化，龍科三期則仍是中央、地方與企業共同推進但尚未完成並提供服務的案件。</p>
<p>因此這一類最重要的區分是：<strong>「桃園的產業活動與名目經濟規模沒有停在原地」可以確認；「實質成長多少、又有多少是某一任市長創造的」則必須保守。</strong></p>
<p>如果你真正關心的是「這些經濟成長有沒有變成更好的薪水與工作」，答案要回到<strong>第12類｜勞動與就業</strong>，不能用招商與產值直接代替。</p>
</div></section>

<section class="k-section white eco-section" id="eco-sources"><div class="k-wrap">
<div class="k-section-head">
<div><div class="k-side-no">資料來源</div><div class="k-side-title">這一頁主要依據哪些資料？</div></div>
<div><h2 class="k-main-title">長期工業規模以經濟部工廠校正及營運調查為主；企業銷售以財政部／桃園主計統計；招商則把市府協處、中央投資方案與實際設廠從提出到完成的過程分開。</h2></div>
</div>

<div class="eco-source-list">
<a href="https://www.moea.gov.tw/Mns/dos/content/ContentLink.aspx?menu_id=9463" target="_blank" rel="noopener noreferrer">經濟部｜歷年工廠校正及營運調查<small>2014｜吳志揚、2018｜鄭文燦、2022｜鄭文燦、2024｜張善政桃園工廠家數、營業收入、從業員工、固定資產與研發經費的核心長期來源。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=7&s=1616907" target="_blank" rel="noopener noreferrer">桃園市主計處｜2025｜張善政營利事業家數與銷售額<small>2025｜張善政營利事業約14.8萬家、銷售額6兆7,655億元；相較2022｜鄭文燦家數增9.82%、銷售額增27.11%。</small></a>
<a href="https://invest.tycg.gov.tw/cp.aspx?n=860" target="_blank" rel="noopener noreferrer">桃園投資通｜投資服務成果<small>2015｜鄭文燦至2026｜張善政 7月底投資服務中心協處案件與最新修訂金額；截至2026/7為39件、約1,887.08億元。頁面明列統計包含與排除項目。</small></a>
</div>

<details class="eco-source-more"><summary>查看更多資料來源</summary><div class="eco-source-list"><a href="https://edb.tycg.gov.tw/News.aspx?n=19149&sms=19098" target="_blank" rel="noopener noreferrer">桃園市經發局｜現行產業園區分布<small>確認現有經濟部園區、市轄園區、航空優先產業專用區與其他園區位置；用於「產業版圖」而非產值成果怎麼算。</small></a>
<a href="https://urplanning.tycg.gov.tw/tycgfiles/Plans/Final/PF000002000695.pdf" target="_blank" rel="noopener noreferrer">桃園縣產業結構發展藍圖｜升格前規劃脈絡<small>航空物流、南崁物流、龍潭科技研發等產業發展軸在升格前即已存在，避免把後續版圖全部歸給單一任期。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=1590941" target="_blank" rel="noopener noreferrer">桃園市政府｜2025｜張善政產業園區開發進度<small>近3年新增核定園區與仍在報編／開發中的園區，用於區分「產業空間推進」與「已實際營運」。</small></a>

<a href="https://gazette.tycg.gov.tw/TYBulletin/Doc/10409.pdf" target="_blank" rel="noopener noreferrer">桃園市政府公報｜投資服務中心制度沿革<small>確認改制前桃園縣已有投資服務中心作業要點，2015｜鄭文燦由鄭文燦市府重新訂定桃園市制度，避免誤寫成從零創建。</small></a>
<a href="https://www.tycg.gov.tw/News_Content.aspx?n=10&s=315951" target="_blank" rel="noopener noreferrer">桃園市政府｜2022｜鄭文燦投資台灣三大方案成果<small>中央投資台灣方案在桃園的投資規模與地方協處關係；用於受到多方共同影響判讀。</small></a>
<a href="https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=343428" target="_blank" rel="noopener noreferrer">桃園市政府｜2022｜鄭文燦龍科三期啟動<small>確認鄭文燦末期龍科三期正式啟動及地方專案推進背景。</small></a>
<a href="https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=1011435" target="_blank" rel="noopener noreferrer">桃園市政府｜2023｜張善政台積電不考慮進駐龍科三期<small>確認當時用地取得與地方共識是主要困難，並說明中央與地方責任分工。</small></a>
<a href="https://www.cna.com.tw/news/afe/202608090034.aspx" target="_blank" rel="noopener noreferrer">中央社／國科會說明｜龍科三期中央審議進度<small>2026/5通過科學園區審議、6月提報行政院並由國發會審查；竹科管理局稱台積電有條件進駐意願，但尚未完成核定與設廠。</small></a>
<a href="https://edb.tycg.gov.tw/News_Content.aspx?n=3749&s=1808191&sms=9954" target="_blank" rel="noopener noreferrer">桃園市經發局｜2026/8/14龍科三期地方配套<small>市府表示籌設計畫「可望9月獲行政院核定」，並說明地方交通、學校、水電與跨局處配套；「可望」屬預期，不等於已核定。</small></a>
<a href="https://edb.tycg.gov.tw/News_Content.aspx?n=3749&s=1613213" target="_blank" rel="noopener noreferrer">桃園市經發局｜智慧產業學院轉型成果<small>2026｜張善政企業轉型服務、培訓與產業輔導進度。</small></a>
<a href="https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=1802214" target="_blank" rel="noopener noreferrer">桃園市政府｜2026｜張善政產業升級與國際鏈結<small>截至2026｜張善政 8月企業健檢、計畫申請與轉型補助的最新成果；只當執行與觸及，不提前當企業最終績效。</small></a>
<a href="https://www.moea.gov.tw/MNS/DOS/content/wHandMenuFile.ashx?file_id=38976" target="_blank" rel="noopener noreferrer">經濟部｜2024｜張善政桃園工廠最終統計表<small>2024｜張善政工廠全年營業收入約4.48兆元、研發經費約1,755.7億元等最終調查數字。</small></a>
</div></details>

<div class="k-footnote compact-note"><strong>資料怎麼看</strong><ul class="compact-note-list"><li>工廠營收與營利事業銷售額都是名目金額，未扣除物價，且屬不同統計系統。</li><li>投資服務中心協處金額 ≠ 全市民間投資總額。</li><li>研發經費增加只直接證明投入增加，不等於生產力或獲利同步提高。</li></ul></div>
</div></section>
</div>`}
