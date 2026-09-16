function labor(){
const qs=[
{no:'12-01',t:'工作機會',q:'桃園的工作真的有變多嗎？',
a:'有。桃園就業人口從2014｜吳志揚約97.6萬人增加到2025｜張善政約120萬人，增加超過22萬人；但這是城市勞動市場規模結果，同時受到人口移入、勞動參與、產業與景氣影響，不能直接換算成「地方政府創造了22萬個新工作」。',
facts:['2014｜吳志揚：約97.6萬就業人口','2018｜鄭文燦：約102.2萬','2025｜張善政：約120萬'],
rows:[['2010–2014｜吳志揚','2014｜吳志揚就業人口約97.6萬、失業率4.0%，已是大型工業就業城市。'],['2014–2022｜鄭文燦','就業人口與勞動市場規模持續擴張，失業率降至2022｜鄭文燦的3.7%。'],['2022–2026｜張善政','2025｜張善政就業人口約120萬，失業率3.3%；但景氣與全國就業環境影響很大。']]},
{no:'12-02',t:'薪資',q:'工作變多，但薪水真的比較好嗎？',
a:'目前可以確認桃園薪資水準在六都中不算低。2024｜張善政桃園本國籍全時受僱員工全年總薪資中位數約61.6萬元，六都僅次於台北；但這是「工作地」薪資，而且缺乏乾淨的2010–2026縣市可直接比較的長期序列，所以本頁不假裝能精確比較三任市長誰讓薪資漲最多。',
facts:['2024｜張善政：全年總薪資中位數約61.6萬元','工作地統計≠桃園居民個人薪資','長期縣市可直接比較的不足，不硬畫跨任期薪資線'],
rows:[['判讀','薪資受最低工資、產業景氣、企業獲利與勞動市場共同影響，地方市長控制力有限。']]},
{no:'12-03',t:'失業與就業穩定',q:'桃園人現在更容易找到工作嗎？',
a:'失業率長期下降。2014｜吳志揚為4.0%、2018｜鄭文燦為3.8%、2022｜鄭文燦為3.7%、2023｜張善政為3.5%、2024｜張善政為3.4%、2025｜張善政為3.3%。這支持桃園勞動市場結果整體偏穩，但失業率是抽樣調查且高度受全國景氣影響，不能用0.1、0.2個百分點的小差距直接排市長高下。',
facts:['2014｜吳志揚：4.0%','2018｜鄭文燦：3.8%','2025｜張善政：3.3%'],
rows:[['跨任期','疫情期間失業率曾回升，之後再下降，顯示景氣循環影響很大。'],['2022–2026｜張善政','2023｜張善政→2025｜張善政由3.5%降到3.3%，方向正面但幅度不大。']]},
{no:'12-04',t:'工作品質',q:'新增的是好工作，還是只是更多輪班與低薪工作？',
a:'這題目前沒有一個單一指標能回答。桃園製造業與物流業比重高，移工也多，代表工作機會充足但職種差異大；青年失業率2025｜張善政仍為7.8%，明顯高於整體3.3%，顯示「有工作」不等於每一群人都同樣容易找到適合工作。',
facts:['2025｜張善政：青年失業率7.8%','2025｜張善政：整體失業率3.3%','2025｜張善政：移工13.52萬人'],
rows:[['判讀','要看產業別、薪資、工時與工作安全，不能只用招商件數代表工作品質。']]},
{no:'12-05',t:'弱勢與多元就業',q:'身障、中高齡、育兒者，也能進入勞動市場嗎？',
a:'部分結果有改善。身障義務機構實際進用人數從2014｜吳志揚的6,929人增加到2025｜張善政的8,726人；2025｜張善政身障職業重建服務就業率66.49%，2026｜張善政最新值72.83%。但中高齡、育兒者與新住民仍各有不同障礙。',
facts:['2014｜吳志揚：身障實際進用6,929人','2025｜張善政：8,726人','2026｜張善政：身障職重服務就業率72.83%'],
rows:[['跨任期','定額進用是全國制度，地方能拿的是執行、輔導與補實成果。']]},
{no:'12-06',t:'勞動安全與權益',q:'工作找得到，但工作安全嗎？',
a:'桃園有獨立勞動檢查處，也持續做職安檢查與輔導；但職災在製造、營建、運輸等產業仍存在。2025｜張善政勞保職災給付千人率中，營建工程業約6.506‰、運輸倉儲約5.078‰，明顯高於多數產業。',
facts:['2025｜張善政：營建職災給付千人率6.506‰','2025｜張善政：運輸倉儲5.078‰','2025｜張善政：中小企業輔導缺失改善率94%'],
rows:[['判讀','檢查與裁罰是執法產出；真正結果還是職災有沒有下降、違規有沒有改善。']]}
];

return `<div class="k-page">
<div class="k-subnav"><div class="inner">
<a href="#labor">快速結論</a><a href="#labor/lab-q">市民六問</a><a href="#labor/lab-jobs">就業與失業</a><a href="#labor/lab-wage">薪資與品質</a><a href="#labor/lab-inclusion">多元就業</a><a href="#labor/lab-safety">職安與權益</a><a href="#labor/lab-control">政府影響</a><a href="#labor/lab-period">四個時期</a><a href="#labor/lab-reading">怎麼讀勞動數字</a><a href="#labor/lab-score">政府表現</a><a href="#labor/lab-final">最後判讀</a><a href="#labor/lab-sources">資料來源</a>
</div></div>

<section class="k-top"><div class="k-wrap"><div class="k-hero"><div class="k-hero-grid">
<div><div class="k-kicker">💼 第 12 類｜勞動與就業</div><h1 class="k-title">桃園工作很多，但桃園人真的得到更好的工作嗎？</h1>
<p class="k-subtitle">這一頁把「產業有沒有投資」和「市民工作有沒有變好」分開。真正要看的是就業、失業、薪資、工作品質、弱勢就業與職場安全。</p></div>
<div class="k-answer"><small>這一頁目前看到的核心答案</small><ul class="k-answer-core-list"><li>鄭文燦八年間，就業人口與勞動市場規模持續擴張，2022 年失業率為 3.7%。</li><li>但低失業受景氣、人口與產業循環影響很大；工作多，也不等於薪資、穩定與職安同步改善。</li><li>張善政任內低失業延續，也有身障就業與職安輔導進展；但青年失業與工作品質仍是缺口。</li></ul>
<div class="k-answer-meta">失業率看長期序列｜薪資不同統計方式不硬接｜勞檢產出 ≠ 職災結果</div></div>
</div></div>

<div class="k-stat-grid">
<div class="k-stat"><small>就業人口</small><strong>97.6 → 120萬</strong><span class="k-side-note">2014｜吳志揚 → 2025｜張善政｜桃園實際變化／受到多方共同影響</span></div>
<div class="k-stat"><small>失業率</small><strong>4.0 → 3.3%</strong><span class="k-side-note">2014｜吳志揚 → 2025｜張善政｜桃園實際變化／受到多方共同影響</span></div>
<div class="k-stat"><small>青年失業率</small><strong>7.8%</strong><span class="k-side-note">2025｜張善政</span></div>
<div class="k-stat"><small>移工</small><strong>13.52萬人</strong><span class="k-side-note">2025｜張善政</span></div>
</div></div></section>

<section class="k-section white lab-section" id="lab-q"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">01｜先問工作本身</div><div class="k-side-title">不是只有「有沒有工作」，<br>還要看是不是好工作。</div></div><div><h2 class="k-main-title">第12類不把招商當就業成果；只有真正進入勞動市場、薪資、穩定與安全的結果才算。</h2></div></div>
<div class="lab-grid">${qs.map(x=>`<div class="lab-card"><div class="k-kicker">${x.no}｜${x.t}</div><div class="q">${x.q}</div><div class="a">${x.a}</div><div class="lab-facts">${x.facts.map(f=>`<div class="lab-fact">${f}</div>`).join('')}</div><div class="lab-attrib">${x.rows.map(r=>`<div class="lab-attrib-row"><strong>${r[0]}</strong><span>${r[1]}</span></div>`).join('')}</div></div>`).join('')}</div>
</div></section>

<section class="k-section beige lab-section" id="lab-jobs"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">02｜就業與失業</div><div class="k-side-title">工作市場變大，<br>也真的比較穩定。</div></div><div><h2 class="k-main-title">失業率是這一類最乾淨的長期結果之一，但景氣因素很大，所以只判桃園實際發生的變化，不把整條線簽給任何市長。</h2></div></div>
<div class="lab-year-grid">
<div class="lab-year"><small>2014｜吳志揚</small><strong>4.0%</strong><small>失業率</small></div>
<div class="lab-year"><small>2018｜鄭文燦</small><strong>3.8%</strong><small>失業率</small></div>
<div class="lab-year"><small>2022｜鄭文燦</small><strong>3.7%</strong><small>失業率</small></div>
<div class="lab-year"><small>2023｜張善政</small><strong>3.5%</strong><small>失業率</small></div>
<div class="lab-year"><small>2024｜張善政</small><strong>3.4%</strong><small>失業率</small></div>
<div class="lab-year"><small>2025｜張善政</small><strong>3.3%</strong><small>失業率</small></div>
</div>
<div class="lab-two">
<div class="lab-case"><div class="k-kicker">2014｜吳志揚</div><div class="big">97.6萬</div><p>就業人口；失業人口約4.1萬。</p></div>
<div class="lab-case"><div class="k-kicker">2025｜張善政</div><div class="big">120萬</div><p>就業人口；失業人口約4.1萬。人口與勞動力規模變大，但失業率反而較低。</p></div>
</div>
</div></section>

<section class="k-section white lab-section" id="lab-wage"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">03｜薪資與工作品質</div><div class="k-side-title">有工作之外，<br>薪資與職種更重要。</div></div><div><h2 class="k-main-title">桃園「工作地」薪資位置不算低，但這不等於所有桃園居民薪資都高；長期工作品質也不能只看一個薪資統計。</h2></div></div>
<div class="lab-two">
<div class="lab-case"><div class="k-kicker">2024｜張善政</div><div class="big">61.6萬元</div><p>桃園本國籍全時受僱員工全年總薪資中位數。</p><p class="muted">這是工作地統計，而且包含年終、獎金、加班等，不等於固定月薪。</p></div>
<div class="lab-case"><div class="k-kicker">2025｜張善政</div><div class="big">7.8%</div><p>青年（15–29歲）失業率，仍顯著高於全市3.3%。</p><p class="muted">表示整體低失業不代表年輕人同樣容易進入穩定工作。</p></div>
</div>
<div class="lab-warning compact-note"><small>為什麼不畫十年薪資線？</small><strong>因為縣市薪資長期資料的統計方式、樣本與統計對象並不完全一致。</strong><ul class="compact-note-list"><li>平均月薪、投保薪資、總薪資中位數不是同一種資料。</li><li>硬接不同資料源會得到漂亮但錯的趨勢。</li><li>這一頁寧可少畫一張圖，也不做假精準。</li></ul></div>
</div></section>

<section class="k-section beige lab-section" id="lab-inclusion"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">04｜多元與弱勢就業</div><div class="k-side-title">工作市場有變大，<br>不同族群有沒有一起受益？</div></div><div><h2 class="k-main-title">身障定額進用人數長期增加，但這套制度本身來自中央法制；地方可算入本任的的是執行、輔導與職業重建服務。青年、中高齡與移工則需要各自的結果指標，不能混成一個「弱勢就業改善」。</h2></div></div>
<div class="lab-year-grid" style="grid-template-columns:repeat(4,1fr)">
<div class="lab-year"><small>2014｜吳志揚</small><strong>6,929人</strong><small>身障實際進用</small></div>
<div class="lab-year"><small>2018｜鄭文燦</small><strong>7,598人</strong><small>身障實際進用</small></div>
<div class="lab-year"><small>2022｜鄭文燦</small><strong>8,374人</strong><small>身障實際進用</small></div>
<div class="lab-year"><small>2025｜張善政</small><strong>8,726人</strong><small>身障實際進用</small></div>
</div>
<div class="k-highlight">2025｜張善政移工達13.52萬人，其中多數為產業移工。這說明桃園產業對外來勞動力高度依賴；它既是就業市場規模的證據，也提醒勞權、職安與生活支持不能只看本國勞工。</div>
</div></section>

<section class="k-section white lab-section" id="lab-safety"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">05｜職安與勞權</div><div class="k-side-title">工作很多，<br>但不能拿命換。</div></div><div><h2 class="k-main-title">桃園製造、營建與物流比重大，因此職業安全是就業品質不可跳過的一部分。</h2></div></div>
<div class="lab-year-grid" style="grid-template-columns:repeat(3,1fr)">
<div class="lab-year"><small>2025｜張善政</small><strong>6.506‰</strong><small>營建工程職災給付千人率</small></div>
<div class="lab-year"><small>2025｜張善政</small><strong>5.078‰</strong><small>運輸倉儲職災給付千人率</small></div>
<div class="lab-year"><small>2025｜張善政</small><strong>94%</strong><small>中小企業輔導缺失改善率</small></div>
</div>
<div class="k-highlight compact-note"><ul class="compact-note-list"><li>缺失改善率 94%：可肯定輔導後的執行改善。</li><li>2024→2025｜張善政：營建職災給付千人率 7.143‰→6.506‰；運輸倉儲 5.696‰→5.078‰。</li><li>方向改善，但兩年不足以證明職安結構已長期轉折。</li></ul></div>
</div></section>

<section class="k-section beige lab-section" id="lab-control"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">06｜政府能控制多少</div><div class="k-side-title">工作好不好，<br>能直接算市長責任嗎？</div></div><div><h2 class="k-main-title">地方政府可以影響就業服務、職訓、勞檢與招商後的勞動配套，但無法單獨控制景氣、薪資市場與全國勞動法制。</h2></div></div>
<div class="k-control">
<div><small>地方政府影響程度</small><div class="level">中</div><p>對勞權與就業服務較直接，對失業率與薪資則控制力有限。</p></div>
<div><h3>地方政府可以直接影響</h3><ul><li>就業媒合與職訓</li><li>青年、中高齡、身障就業服務</li><li>地方勞檢與勞資爭議處理</li><li>職災輔導與工地檢查</li><li>招商後的人力與就業配套</li></ul></div>
<div><h3>地方政府不能單獨控制</h3><ul><li>全國景氣循環</li><li>最低工資與中央勞動法規</li><li>企業薪資與獎金</li><li>全球供應鏈與產業景氣</li><li>人口遷移與全國缺工</li></ul></div>
</div></div></section>

<section class="k-section white lab-section" id="lab-period"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">07｜四個時期角色</div><div class="k-side-title">就業變穩，<br>哪些成果能算在哪一任？</div></div><div><h2 class="k-main-title">這一類的桃園實際發生的變化很明確，但這能算哪一任市長的成果必須比交通、住宅等地方政策更保守。</h2></div></div>
<div class="k-period-card-grid">
<div class="k-period-card"><h3>吳志揚</h3><div class="muted">2010–2014｜吳志揚</div><div class="role">工業就業城市基準</div><ul><li>2014｜吳志揚失業率4.0%</li><li>就業人口97.6萬</li><li>勞動參與率59.9%</li></ul></div>
<div class="k-period-card"><h3>鄭文燦第一任</h3><div class="muted">2014–2018｜鄭文燦</div><div class="role">就業服務與轉銜治理；任內勞動市場規模擴大</div><ul><li><strong>任內實際變化：</strong>2018｜鄭文燦失業率3.8%、就業人口約102.2萬，均屬景氣與人口共同影響</li><li><strong>較這一任可明確算入的工作：</strong>一般就業服務與大量解僱事件的就業轉銜</li></ul></div>
<div class="k-period-card"><h3>鄭文燦第二任</h3><div class="muted">2018–2022｜鄭文燦</div><div class="role">疫情期間勞動行政與就業轉銜；城市市場之後回穩</div><ul><li><strong>任內實際變化：</strong>疫情期間失業率回升，2022｜鄭文燦回到3.7%，不能把回穩整包歸地方</li><li><strong>較這一任可明確算入的工作：</strong>疫情期間就業服務、勞動行政與弱勢就業支持維持運作</li></ul></div>
<div class="k-period-card"><h3>張善政第一任</h3><div class="muted">2022–2026｜張善政＊</div><div class="role">就業服務、弱勢就業與職安治理；任內低失業延續</div><ul><li><strong>任內實際變化：</strong>2023｜張善政→2025｜張善政失業率3.5→3.3%、2025｜張善政就業人口約120萬，均受到多方共同影響</li><li><strong>較能直接算在本任的結果：</strong>2025｜張善政身障職業重建服務就業率66.49%，2026｜張善政最新72.83%</li><li><strong>職安：</strong>中小企業輔導缺失改善率94%，但兩年職災下降尚不足以證明長期結構轉折</li><li>2025｜張善政青年失業率7.8%，顯示總失業率不能代表所有族群</li></ul></div>
</div></div></section>

<section class="k-section beige lab-section" id="lab-reading"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">08｜怎麼讀勞動數字</div><div class="k-side-title">工作市場最容易被哪些數字騙到？</div></div><div><h2 class="k-main-title">就業很多，不代表每個人都找到好工作；執法很多，也不代表環境一定變差。</h2></div></div>
<div class="lab-reading">
<div class="lab-read"><div class="k-kicker">01</div><h3>就業人口增加</h3><div class="neq">≠</div><h3>全是新工作</h3><p class="muted">人口移入也會讓就業人口變大。</p></div>
<div class="lab-read"><div class="k-kicker">02</div><h3>失業率低</h3><div class="neq">≠</div><h3>工作品質高</h3><p class="muted">還要看薪資、工時、穩定與職災。</p></div>
<div class="lab-read"><div class="k-kicker">03</div><h3>招商很多</h3><div class="neq">≠</div><h3>桃園居民薪資提高</h3><p class="muted">企業投資與居民實際成果要分開。</p></div>
<div class="lab-read"><div class="k-kicker">04</div><h3>勞檢裁罰增加</h3><div class="neq">≠</div><h3>職場一定更危險</h3><p class="muted">也可能是查得更勤、更嚴。</p></div>
</div></div></section>

<section class="k-section white lab-section" id="lab-score"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">09｜政府表現</div><div class="k-side-title">把景氣因素扣掉後，<br>各任地方政府做得怎麼樣？</div></div><div><h2 class="k-main-title">勞動與就業受到全國景氣影響很大，所以三個任期都不把「失業率下降」直接當成市長個人成果，而是一起看地方就業服務、弱勢就業、職安與桃園實際發生的變化。</h2></div></div>

<div class="k-score-top">
<div class="k-score"><small>張善政第一任｜執行力</small><p>就業服務、職訓、勞檢與弱勢就業是否落地。</p><strong>良好</strong>4／5</div>
<div class="k-score"><small>張善政第一任｜觸及程度</small><p>政策是否涵蓋多數勞工與求職者。</p><strong>良好</strong>4／5</div>
<div class="k-score"><small>張善政第一任｜實際成果</small><p>失業、就業與弱勢就業結果是否改善。</p><strong>普通</strong>3／5</div>
<div class="k-score"><small>張善政第一任｜長期影響</small><p>是否提升工作品質與勞動市場韌性。</p><strong>普通</strong>3／5</div>
<div class="k-score"><small>張善政第一任｜公平性</small><p>青年、身障、移工與中高齡是否同樣受益。</p><strong>普通</strong>3／5</div>
</div>

<div class="k-score-table">
<div class="k-cell head">任期</div><div class="k-cell head">執行</div><div class="k-cell head">觸及</div><div class="k-cell head">成果</div><div class="k-cell head">影響</div><div class="k-cell head">公平</div>

<div class="k-cell"><strong>鄭文燦第一任</strong><br><small>2014–2018｜鄭文燦</small></div>
<div class="k-cell"><strong>3</strong><br><small>就業服務與大量解僱轉銜有持續運作，但公開成果資料有限。</small></div>
<div class="k-cell"><strong>4</strong><br><small>一般求職、失業與勞工服務屬全市型。</small></div>
<div class="k-cell"><strong>3</strong><br><small>任內失業率4.0%→3.8%屬正向桃園實際發生的變化，但受到外部與多方影響很大；地方就業轉銜有執行，仍缺更多可直接算在本任的結果資料。</small></div>
<div class="k-cell"><strong>3</strong><br><small>就業市場持續擴張，但缺少工作品質長期結果。</small></div>
<div class="k-cell"><strong>3</strong><br><small>身障進用增加，但青年、移工等群體結果資料不足。</small></div>

<div class="k-cell"><strong>鄭文燦第二任</strong><br><small>2018–2022｜鄭文燦</small></div>
<div class="k-cell"><strong>4</strong><br><small>疫情期間就業服務、紓困轉銜與勞動行政承受較大壓力，仍維持運作。</small></div>
<div class="k-cell"><strong>4</strong><br><small>服務涵蓋一般勞工、失業者與弱勢就業族群。</small></div>
<div class="k-cell"><strong>3</strong><br><small>疫情期間失業率短暫回升，2022｜鄭文燦回到3.7%；不能把回穩全歸地方。</small></div>
<div class="k-cell"><strong>3</strong><br><small>勞動市場恢復，但缺少可驗證的薪資與工作品質跨期改善證據。</small></div>
<div class="k-cell"><strong>3</strong><br><small>身障進用持續增加，其他弱勢族群成果仍不完整。</small></div>

<div class="k-cell"><strong>張善政第一任</strong><br><small>2022–2026｜張善政＊</small></div>
<div class="k-cell"><strong>4</strong><br><small>就業服務、職安輔導與弱勢就業都有可確認執行成果。</small></div>
<div class="k-cell"><strong>4</strong><br><small>就業與勞動服務涵蓋全市，也觸及身障、中高齡與移工等族群。</small></div>
<div class="k-cell"><strong>3</strong><br><small>低失業與就業人口增加是正向桃園實際發生的變化但受到外部與多方影響很大；身障職重服務另有可直接觀察的改善，青年失業仍高。</small></div>
<div class="k-cell"><strong>3</strong><br><small>目前尚不足以證明整體工作品質、薪資與職災結構已出現長期轉折。</small></div>
<div class="k-cell"><strong>3</strong><br><small>身障職重服務有改善、青年失業仍高；移工與中高齡等族群缺可直接比較的結果比較，因此不能證明各群體同樣受益。</small></div>
</div>

<div class="k-footnote"><strong>吳志揚任期：</strong>目前可確認2014｜吳志揚失業率4.0%、就業人口約97.6萬等基準，但缺少足夠完整的2010–2014｜吳志揚可直接比較的地方執行與結果資料，因此不硬打五項分數。</div>
</div></section>

<section class="k-section dark lab-section" id="lab-final"><div class="k-final">
<div class="num">10｜最後判讀</div><h2>所以，桃園人的工作真的變好了嗎？</h2>
<p><strong>如果先看城市勞動市場結果，方向偏正面。</strong>就業人口比十年前多，失業率也從2014｜吳志揚的4.0%降到2025｜張善政的3.3%；但這些結果高度受全國景氣、人口與產業結構影響，不等同地方市長創造了同幅度改善。</p>
<p>但真正的限制是：<strong>低失業不等於高品質就業。</strong>青年失業率仍高於整體，製造、營建與物流等產業帶來大量工作，也伴隨職災、輪班與勞權風險。</p>
<p><strong>鄭文燦八年</strong>較能直接評的是就業服務、轉銜與疫情期間勞動行政；<strong>張善政任內</strong>則可看到身障職重服務、職安輔導與就業服務等地方治理進度。至於低失業與就業人口增加，兩任都只能視為受到多方共同影響的桃園實際發生的變化。</p>
<p>因此第12類目前最準確的結論是：<strong>桃園「找工作」的環境長期偏穩，但「是不是更好的工作」仍沒有足夠資料證明已同步大幅改善。</strong></p>
</div></section>

<section class="k-section white lab-section" id="lab-sources"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">資料來源</div><div class="k-side-title">這一頁主要依據哪些資料？</div></div><div><h2 class="k-main-title">失業與就業以主計總處為主；職安、移工與弱勢就業用桃園勞動業務統計年報；薪資只使用可確認的最新可直接比較的資料。</h2></div></div>
<div class="lab-source-list">
<a href="https://www.stat.gov.tw/News_Content.aspx?n=4003&s=235759" target="_blank" rel="noopener noreferrer">行政院主計總處｜2025｜張善政人力資源調查<small>桃園歷年就業、失業與勞動參與率官方序列。</small></a>
<a href="https://statbas.tycg.gov.tw/TCSTATRWD/Page/DownloadHandler.aspx?FN=%E5%BE%9E%E6%95%B8%E5%AD%97%E7%9C%8B%E6%A1%83%E5%9C%92-%E7%AC%AC028%E8%99%9F.pdf" target="_blank" rel="noopener noreferrer">桃園市主計處｜2014｜吳志揚人力資源概況<small>2014｜吳志揚：就業97.6萬、失業4.1萬、失業率4.0%。</small></a>
<a href="https://lhrb.tycg.gov.tw/News_Content.aspx?n=4998&s=1765717" target="_blank" rel="noopener noreferrer">桃園市勞動局｜2025｜張善政勞動業務統計年報<small>確認2025｜張善政失業率3.3%、身障實際進用8,726人，以及營建6.506‰、運輸倉儲5.078‰等職災給付千人率。</small></a>
</div>
<details class="lab-source-more"><summary>查看更多資料來源</summary><div class="lab-source-list">
<a href="https://lhrb.tycg.gov.tw/News_Content.aspx?n=4860&s=921730" target="_blank" rel="noopener noreferrer">桃園市勞動局｜2018｜鄭文燦失業與大量解僱<small>2018｜鄭文燦：失業率3.8%，並說明華映等大量解僱就業轉銜。</small></a>
<a href="https://www.bas.ntpc.gov.tw/uploaddowndoc?file=bascomm%2F202308311515200.pdf" target="_blank" rel="noopener noreferrer">主計統計整理｜2022｜鄭文燦六都失業率<small>2022｜鄭文燦：桃園失業率3.7%。</small></a>
<a href="https://sdgs.tycg.gov.tw/cp.aspx?n=20864" target="_blank" rel="noopener noreferrer">桃園市永續指標｜青年與弱勢就業<small>2025｜張善政青年失業率7.8%、身障職重就業率與中高齡就業等。</small></a>
<a href="https://money.udn.com/money/amp/story/10869/9162951" target="_blank" rel="noopener noreferrer">經濟日報引述主計總處｜2024｜張善政縣市薪資中位數<small>桃園本國籍全時受僱員工全年總薪資中位數約61.6萬元；僅作最新薪資位置，不接長期線。</small></a>
<a href="https://oli.tycg.gov.tw/cp.aspx?n=8497" target="_blank" rel="noopener noreferrer">桃園市勞動檢查處｜施政目標與成果<small>勞動條件檢查、職安輔導與職災個案管理的地方責任。</small></a>
<a href="https://announcement.mol.gov.tw/" target="_blank" rel="noopener noreferrer">勞動部｜違反勞動法令事業單位查詢<small>用於確認地方裁罰與職安違規資料；裁罰不直接當工作品質實際成果。</small></a>
</div></details>
<div class="k-footnote compact-note"><strong>資料限制</strong><ul class="compact-note-list"><li>失業率適合看長期方向，不用 0.1、0.2 個百分點直接排市長高下。</li><li>就業人口受人口移入與勞參率影響；薪資長期統計方式不一致，不硬接跨任期序列。</li><li>定額進用是中央法制，地方以執行與輔導為主。</li><li>職災給付千人率與勞檢件數用途不同，不混成單一職安分數。</li></ul></div>
</div></section>
</div>`}
