function safety(){
const qs=[
{no:'6-01',t:'日常治安',q:'走在路上、住在社區裡，傳統治安真的變差了嗎？',
a:'長期看，不支持「一路變差」。竊盜從 2010｜吳志揚 11,211 件降到 2014｜吳志揚 7,121 件、2018｜鄭文燦 4,989 件、2023｜張善政 2,831 件；暴力犯罪也從 2014｜吳志揚 118 件降到 2018｜鄭文燦 58 件、2023｜張善政 29 件。',
facts:['竊盜：11,211（2010｜吳志揚）→2,831（2023｜張善政）','暴力犯罪：118（2014｜吳志揚）→29（2023｜張善政）','2024｜張善政 起部分統計方式改變，不能直接接線'],
rows:[['2010–2014｜吳志揚','傳統財產犯罪已在下降，不能把後續改善全部從 2014｜吳志揚 開始算。'],['2014–2022｜鄭文燦','竊盜與暴力犯罪多數年份維持下降或低檔，這是八年較清楚的桃園實際發生的變化。'],['2022–2026｜張善政','2023｜張善政 暴力犯罪仍低；2024｜張善政 後因統計方式改變，不用總刑案件數硬判本任期治安好壞。']]},
{no:'6-02',t:'詐騙',q:'桃園人現在真的更容易被騙嗎？',
a:'詐騙確實已成為新的主要安全問題。舊統計方式下，詐欺被害人從 2014｜吳志揚 1,535 人增加到 2022｜鄭文燦 3,480 人；但 2024｜張善政 起統計制度大幅調整，不能把新舊數字直接串成長期暴增線。',
facts:['2014｜吳志揚：1,535 名詐欺被害人','2022｜鄭文燦：3,480 人｜舊序列高點','2024｜張善政 後改看「165 打詐儀錶板」可直接比較的趨勢'],
rows:[['2014–2022｜鄭文燦','詐騙在第二任後期明顯升溫，因此不能只用傳統竊盜下降就說整體安全問題已解決。'],['2022–2026｜張善政','本任期面對的是更成熟、更高財損的數位詐騙型態；2025｜張善政 下半年可直接比較的數據有下降，但屬中央、金融、平台與地方共同治理成果。']]},
{no:'6-03',t:'打詐成果',q:'抓到很多人、攔到很多錢，代表詐騙已經改善嗎？',
a:'只能證明執法與攔阻有做出成果，不能單獨證明被害已下降。2025｜張善政 1–11 月桃園查獲詐欺集團 319 件、犯嫌 2,689 人，警銀攔阻約 10.25 億元；同年 7→11 月受理件數與財損也下降，兩種結果要一起看。',
facts:['2025｜張善政 1–11月：319 件詐欺集團','犯嫌：2,689 人','警銀攔阻：約 10.25 億元'],
rows:[['判讀','查緝增加可能是執法更強，也可能是犯罪更多；所以一定搭配受理件數與財損。'],['2022–2026｜張善政','地方警政執行可以算入地方政府的貢獻，但國家打詐法制、165 儀錶板與金融攔阻不能整包歸給市長。']]},
{no:'6-04',t:'毒品與組織犯罪',q:'查獲很多毒品、幫派案件，是治安變差還是警察抓得更多？',
a:'單看「查獲件數」回答不了。2024｜張善政 桃園查獲毒品案件 4,901 件、嫌疑人 5,108 人；2025｜張善政 雷霆除暴專案也查獲大量毒品、組織與槍械案件，但這些主要是執法產出，不等同犯罪盛行率。',
facts:['2024｜張善政：毒品案件 4,901 件','嫌疑人 5,108 人','專案查緝數字不直接當城市安全成果'],
rows:[['網站判讀','這一題以「執行力」記錄，不把查獲越多自動解讀為治安越差或越好。']]},
{no:'6-05',t:'科技警政',q:'人工智慧、戰情中心，真的是這一任才開始嗎？',
a:'不是。桃園人工智慧巡防系統在 2021｜鄭文燦任內已正式啟用；張善政任內的乾淨增量，是 2024｜張善政 數位科技戰情中心，以及既有巡防系統的擴充與新功能。',
facts:['2021｜鄭文燦：人工智慧巡防系統啟用','2024｜張善政：數位科技戰情中心啟用','2025｜張善政：既有巡防系統覆蓋與功能再擴張'],
rows:[['2014–2022｜鄭文燦','建立無人機隊、人工智慧巡防與警用科技基底。'],['2022–2026｜張善政','不是從零創建人工智慧巡防；可算入本任的的是戰情中心、系統深化、數位鑑識與打詐應用。']]},
{no:'6-06',t:'區域安全',q:'哪一區比較危險？可以直接排名嗎？',
a:'目前不建議。分局轄區人口差很多，而且 2024｜張善政 又遇到刑案統計改革；直接拿案件總數排「最危險行政區」很容易誤導。',
facts:['2024｜張善政 桃園、中壢分局暴力犯罪各 7 件','但分局人口規模不同','沒有可靠標準化長期序列，就不做危險區排名'],
rows:[['公平性','目前只能確認治理資源是全市型部署；是否每個生活圈都得到同等安全改善，資料不足。']]}
];

return `<div class="k-page">
<div class="k-subnav"><div class="inner">
<a href="#safety">快速結論</a><a href="#safety/f-q">市民六問</a><a href="#safety/f-trend">傳統治安</a><a href="#safety/f-scam">詐騙專區</a><a href="#safety/f-control">政府影響</a><a href="#safety/f-period">四個時期</a><a href="#safety/f-reading">怎麼讀數字</a><a href="#safety/f-score">政府表現</a><a href="#safety/f-final">最後判讀</a><a href="#safety/f-sources">資料來源</a>
</div></div>

<section class="k-top"><div class="k-wrap"><div class="k-hero"><div class="k-hero-grid">
<div><div class="k-kicker">🛡️ 第 6 類｜治安與詐騙</div><h1 class="k-title">桃園這幾年，真的變得比較不安全嗎？</h1>
<p class="k-subtitle">先把「巷口會不會被偷、街上有沒有暴力犯罪」和「手機裡會不會被騙走一生積蓄」拆開。因為今天的治安問題，已經跟十年前長得很不一樣。</p>
<div class="f-range"><span>2010–2014｜吳志揚</span><span>2014–2022｜鄭文燦</span><span>2022–2026｜張善政</span></div></div>
<div class="k-answer"><small>這一頁目前看到的核心答案</small><strong>傳統治安長期有改善：竊盜與暴力犯罪都比十多年前低很多；但詐騙已經成為新的主要財產安全風險。張善政任內打詐查緝、警銀攔阻與科技治理都有可辨識增量，2025｜張善政 下半年可直接比較的詐騙件數與財損也下降，但這不是地方政府單獨造成的結果。</strong><div class="k-answer-meta">最重要的資料限制｜2024｜張善政  9 月刑案統計制度改革，2024｜張善政 總刑案數不可直接與過去比較</div></div>
</div></div>

<div class="k-stat-grid">
<div class="k-stat"><small>竊盜</small><strong>11,211 → 2,831</strong><span class="k-side-note">2010｜吳志揚 → 2023｜張善政</span></div>
<div class="k-stat"><small>暴力犯罪</small><strong>118 → 29</strong><span class="k-side-note">2014｜吳志揚 → 2023｜張善政</span></div>
<div class="k-stat"><small>2025/11｜張善政 詐騙</small><strong>1,406 件</strong><span class="k-side-note">同年 7 月為 1,887 件</span></div>
<div class="k-stat"><small>2025｜張善政 1–11月攔阻</small><strong>約 10.25 億</strong><span class="k-side-note">警察＋金融機構共同成果</span></div>
</div></div></section>

<section class="k-section white f-section" id="f-q"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">01｜先問我的生活</div><div class="k-side-title">我真正需要擔心的，<br>是哪一種安全問題？</div></div><div><h2 class="k-main-title">不能把竊盜、槍擊、毒品和詐騙全部混成一個「治安好不好」。不同犯罪的趨勢、治理工具與政府責任都不同。</h2></div></div>
<div class="f-grid">${qs.map(x=>`<div class="f-card"><div class="k-kicker">${x.no}｜${x.t}</div><div class="q">${x.q}</div><div class="a">${x.a}</div><div class="f-facts">${x.facts.map(f=>`<div class="f-fact">${f}</div>`).join('')}</div><div class="f-attrib">${x.rows.map(r=>`<div class="f-attrib-row"><strong>${r[0]}</strong><span>${r[1]}</span></div>`).join('')}</div></div>`).join('')}</div>
</div></section>

<section class="k-section beige f-section" id="f-trend"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">02｜2010–2024 傳統治安</div><div class="k-side-title">街頭與財產犯罪，<br>長期到底怎麼變？</div></div><div><h2 class="k-main-title">最清楚的長期改善在竊盜。2010｜吳志揚 到 2023｜張善政，桃園竊盜案件大約減少四分之三。</h2><div class="k-main-note">2024｜張善政 因統計方式改變，不把它直接接在舊趨勢後面。</div></div></div>

<div class="f-year-grid">
<div class="f-year"><small>2010｜吳志揚</small><strong>11,211</strong><small>竊盜件數</small></div>
<div class="f-year"><small>2014｜吳志揚末期</small><strong>7,121</strong><small>竊盜件數</small></div>
<div class="f-year"><small>2018｜鄭文燦第一任</small><strong>4,989</strong><small>竊盜件數</small></div>
<div class="f-year"><small>2022｜鄭文燦末期</small><strong>3,442</strong><small>竊盜件數</small></div>
<div class="f-year"><small>2023｜張善政首年</small><strong>2,831</strong><small>竊盜件數</small></div>
</div>

<div class="f-break"><small>2024｜張善政｜統計斷點</small><strong>不能把 36,851 件直接解讀成治安暴增</strong><p>桃園警察局明確註記：自 2024｜張善政  9 月起，部分刑案從原本「1 案＝1 發生數」改成「1 被害人＝1 發生數」。因此全般刑案由 2023｜張善政 21,024 件變成 2024｜張善政 36,851 件，數字本身已不是完全同一把尺。</p></div>

<div class="k-highlight">判讀重點｜如果有人只截「2024｜張善政 刑案暴增」來證明張善政治安惡化，這個說法資料上站不住腳；反過來，也不能拿 2024｜張善政 的破獲率與過去直接比較。</div>
</div></section>

<section class="k-section white f-section" id="f-scam"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">03｜詐騙專區</div><div class="k-side-title">傳統治安變好，<br>為什麼大家還是覺得不安全？</div></div><div><h2 class="k-main-title">因為財產安全的風險，從「東西被偷」大量轉向「人在手機裡被騙」。</h2></div></div>

<div class="k-chart-card"><div class="k-chart-head"><div><div class="k-kicker">舊統計序列｜2014–2023 詐欺被害人</div><strong>2022｜鄭文燦 曾出現明顯上升</strong></div></div>
<div class="f-year-grid" style="grid-template-columns:repeat(4,1fr)">
<div class="f-year"><small>2014｜吳志揚</small><strong>1,535</strong><small>人</small></div>
<div class="f-year"><small>2018｜鄭文燦</small><strong>1,765</strong><small>人</small></div>
<div class="f-year"><small>2022｜鄭文燦</small><strong>3,480</strong><small>人</small></div>
<div class="f-year"><small>2023｜張善政</small><strong>2,604</strong><small>人</small></div>
</div><div class="k-highlight">2024｜張善政 之後不把新制數字硬接進這條線。改看 2024｜張善政  8 月上線的「165 打詐儀錶板」可直接比較的月資料。</div></div>

<div class="f-scam-grid">
<div class="f-scam"><small>2025｜張善政  7 月</small><strong>1,887 件</strong><p>財損約 12.16 億元</p></div>
<div class="f-scam"><small>2025｜張善政  9 月</small><strong>1,644 件</strong><p>財損約 7.70 億元</p></div>
<div class="f-scam"><small>2025｜張善政  11 月</small><strong>1,406 件</strong><p>財損約 5.90 億元</p></div>
</div>
<div class="k-highlight">用同一套新統計方式來看，2025｜張善政 7→11 月受理件數約下降 25%，財損約下降 52%。這可以算「桃園的實際變化有改善」，但必須拆開看各方貢獻：中央打詐法制、警政署、金融機構、數位平台與桃園警方都在其中。</div>
</div></section>

<section class="k-section beige f-section" id="f-control"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">04｜政府能控制多少</div><div class="k-side-title">治安不好，<br>能直接算市長責任嗎？</div></div><div><h2 class="k-main-title">地方政府對傳統治安與警力治理有直接權限；面對跨境數位詐騙，控制力則明顯比較分散。</h2></div></div>
<div class="k-control">
<div><small>地方政府影響程度</small><div class="level">中高</div><p>警察局屬地方治理核心，但詐騙不是地方政府能單獨解決。</p></div>
<div><h3>地方政府可以直接影響</h3><ul><li>警力與巡邏配置</li><li>治安熱點掃蕩</li><li>監視與科技偵查系統</li><li>地方警銀攔阻合作</li><li>數位鑑識與情資整合</li></ul></div>
<div><h3>地方政府不能單獨控制</h3><ul><li>跨境詐騙集團</li><li>金融與電信監理制度</li><li>網路平台責任</li><li>刑法、檢察與法院</li><li>中央打詐法制與全國情資系統</li></ul></div>
</div></div></section>

<section class="k-section white f-section" id="f-period"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">05｜四個時期角色</div><div class="k-side-title">誰改善傳統治安，<br>誰面對新的詐騙戰場？</div></div><div><h2 class="k-main-title">同樣叫「治安」，四個時期面對的犯罪樣貌其實不同。</h2></div></div>
<div class="k-period-card-grid">
<div class="k-period-card"><h3>吳志揚</h3><div class="muted">2010–2014｜吳志揚 觀察區間</div><div class="role">傳統犯罪下降期</div><ul><li>全般刑案 27,234 → 20,169</li><li>竊盜 11,211 → 7,121</li><li>表示傳統治安改善不是 2014｜吳志揚 才開始</li></ul></div>
<div class="k-period-card"><h3>鄭文燦第一任</h3><div class="muted">2014–2018｜鄭文燦</div><div class="role">傳統治安持續改善</div><ul><li>竊盜 7,121 → 4,989</li><li>暴力犯罪 118 → 58</li><li>治安直接關係案類整體下降</li></ul></div>
<div class="k-period-card"><h3>鄭文燦第二任</h3><div class="muted">2018–2022｜鄭文燦</div><div class="role">科技警政成形，但詐騙升溫</div><ul><li>2021｜鄭文燦 人工智慧巡防系統正式啟用</li><li>竊盜一度持續降至 2021｜鄭文燦 的 2,493 件</li><li>2022｜鄭文燦 詐欺被害人升至 3,480 人</li></ul></div>
<div class="k-period-card"><h3>張善政第一任</h3><div class="muted">2022–2026｜張善政＊</div><div class="role">科技警政深化＋打詐治理集中</div><ul><li>2024｜張善政 數位科技戰情中心啟用</li><li>既有人工智慧巡防系統持續擴充</li><li>2025｜張善政 警銀攔阻、查緝與下半年詐騙結果有改善</li><li>但中央打詐制度影響很大，不能整包算給單一政府</li></ul></div>
</div></div></section>

<section class="k-section beige f-section" id="f-reading"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">06｜怎麼讀治安數字</div><div class="k-side-title">警察做很多，<br>為什麼不能只看查獲件數？</div></div><div><h2 class="k-main-title">治安統計最容易把「執法產出」和「市民結果」混在一起。</h2></div></div>
<div class="f-reading">
<div class="f-read"><div class="k-kicker">01</div><h3>破獲案件增加</h3><div class="neq">≠</div><h3>犯罪一定增加</h3><p class="muted">可能只是查得更積極。</p></div>
<div class="f-read"><div class="k-kicker">02</div><h3>抓到更多詐團</h3><div class="neq">≠</div><h3>市民財損已下降</h3><p class="muted">還要看受理與財損結果。</p></div>
<div class="f-read"><div class="k-kicker">03</div><h3>攔阻金額很高</h3><div class="neq">≠</div><h3>總詐騙損失很低</h3><p class="muted">兩個數字可能同時很高。</p></div>
<div class="f-read"><div class="k-kicker">04</div><h3>案件總數跳升</h3><div class="neq">≠</div><h3>治安突然惡化</h3><p class="muted">先檢查統計方式有沒有改。</p></div>
</div></div></section>

<section class="k-section white f-section" id="f-score"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">07｜政府表現</div><div class="k-side-title">做了事情之後，<br>到底做得怎麼樣？</div></div><div><h2 class="k-main-title">鄭文燦第一任在傳統治安結果最漂亮；第二任與張善政任內，都開始被詐騙這種新型犯罪拉低最終成果。</h2></div></div>

<div class="k-score-top">
<div class="k-score"><small>執行力</small><p>查緝、科技警政與地方協作是否落地。</p><strong>良好</strong>4／5</div>
<div class="k-score"><small>觸及程度</small><p>治理是否覆蓋全市，而非單一專案。</p><strong>良好</strong>4／5</div>
<div class="k-score"><small>實際成果</small><p>犯罪、被害與財損是否真的改善。</p><strong>普通</strong>3／5</div>
<div class="k-score"><small>長期影響</small><p>是否建立可持續的科技與打詐治理能力。</p><strong>普通</strong>3／5</div>
<div class="k-score"><small>公平性</small><p>不同區域是否同樣得到安全改善。</p><strong>資料不足</strong>—</div>
</div>

<div class="k-score-table">
<div class="k-cell head">任期</div><div class="k-cell head">執行</div><div class="k-cell head">觸及</div><div class="k-cell head">成果</div><div class="k-cell head">影響</div><div class="k-cell head">公平</div>
<div class="k-cell"><strong>鄭文燦第一任</strong></div><div class="k-cell"><strong>4</strong><br><small>治安治理穩定推進。</small></div><div class="k-cell"><strong>4</strong><br><small>市級警政治理全市覆蓋。</small></div><div class="k-cell"><strong>4</strong><br><small>竊盜、暴力犯罪有清楚下降。</small></div><div class="k-cell"><strong>3</strong><br><small>改善延續既有下降趨勢，非單一任期創造。</small></div><div class="k-cell"><strong>—</strong><br><small>缺乏穩定區域結果序列。</small></div>
<div class="k-cell"><strong>鄭文燦第二任</strong></div><div class="k-cell"><strong>4</strong><br><small>人工智慧巡防等科技警政成形。</small></div><div class="k-cell"><strong>4</strong><br><small>科技系統與警力服務均為全市型。</small></div><div class="k-cell"><strong>3</strong><br><small>傳統犯罪仍低，但詐騙被害明顯升溫。</small></div><div class="k-cell"><strong>3</strong><br><small>留下科技警政基礎。</small></div><div class="k-cell"><strong>—</strong><br><small>資料不足。</small></div>
<div class="k-cell"><strong>張善政第一任</strong></div><div class="k-cell"><strong>4</strong><br><small>戰情中心、打詐與科技偵查有明確增量。</small></div><div class="k-cell"><strong>4</strong><br><small>警銀與科技治理直接覆蓋大量市民。</small></div><div class="k-cell"><strong>3</strong><br><small>2025｜張善政 下半年詐騙結果改善，但風險仍高且受到多方共同影響。</small></div><div class="k-cell"><strong>3</strong><br><small>數位治理能力加深，但長期效果仍待觀察。</small></div><div class="k-cell"><strong>—</strong><br><small>尚不足以證明區域差距改善。</small></div>
</div></div></section>

<section class="k-section dark f-section" id="f-final"><div class="k-final">
<div class="num">08｜最後判讀</div><h2>所以，桃園治安到底是變好還是變差？</h2>
<p><strong>如果你問的是傳統街頭與財產犯罪，長期答案偏向變好。</strong>竊盜大幅下降，暴力犯罪也比十年前低。</p>
<p>但如果你問的是「我的財產現在安全嗎」，答案就不能這麼樂觀：<strong>詐騙已經取代很多傳統犯罪，成為今天更主要的安全焦慮。</strong></p>
<p><strong>鄭文燦第一任</strong>最清楚的是傳統治安改善；第二任開始建立人工智慧巡防等科技警政，但也遇到詐騙升溫。<strong>張善政任內</strong>則把治理更集中到數位戰情、打詐與科技偵查，2025｜張善政 下半年可直接比較的詐騙件數與財損有下降，但這項成果屬中央、地方與民間共同作用。</p>
<p>因此最精確的結論不是「治安變差」或「治安很好」，而是：<strong>桃園的傳統治安改善了，但城市安全問題已經換了一種形式。</strong></p>
</div></section>

<section class="k-section white f-section" id="f-sources"><div class="k-wrap">
<div class="k-section-head"><div><div class="k-side-no">資料來源</div><div class="k-side-title">這一頁主要依據哪些資料？</div></div><div><h2 class="k-main-title">長期治安用警政統計年報；詐騙新制後只用可直接比較的儀錶板與桃園警方資料比較。</h2></div></div>
<div class="f-source-list">
<a href="https://www.typd.gov.tw/upload/cht/article/file_extract/C0062.pdf" target="_blank" rel="noopener noreferrer">桃園縣警政要覽｜2010–2011<small>2010｜吳志揚 全般刑案 27,234 件、竊盜 11,211 件等歷史基準。</small></a>
<a href="https://www.typd.gov.tw/uploads/files/tyhp100/%E6%A1%83%E5%9C%92%E5%B8%82%E6%B2%BB%E5%AE%89%E7%B5%B1%E8%A8%88%E6%A6%82%E6%B3%81%E5%88%86%E6%9E%902018.pdf" target="_blank" rel="noopener noreferrer">桃園市警察局｜2018｜鄭文燦 治安統計分析<small>2014–2018｜鄭文燦 竊盜、暴力犯罪與治安直接關係案類。</small></a>
<a href="https://www.typd.gov.tw/uploads/files/tyhp100/113%E5%B9%B4%E5%A0%B1v1.pdf" target="_blank" rel="noopener noreferrer">桃園市警察局｜2024｜張善政 警政統計年報<small>2015–2024 長期刑案序列，以及 2024/9｜張善政 統計方式改革說明。</small></a>
</div>
<details class="f-source-more"><summary>查看更多資料來源</summary><div class="f-source-list">
<a href="https://statbas.tycg.gov.tw/TCSTATRWD/Page/DownloadHandler.aspx?FN=%E6%A1%83%E5%9C%92%E5%B8%82%E8%A9%90%E6%AC%BA%E6%A1%88%E4%BB%B6%E8%A2%AB%E5%AE%B3%E4%BA%BA%E7%89%B9%E5%BE%B5.pdf&LN=SDB_StatProjReport&Uid=463" target="_blank" rel="noopener noreferrer">桃園市政府統計分析｜詐欺案件被害人特徵<small>2014–2023 舊統計方式詐欺被害人數與人口率。</small></a>
<a href="https://www.typd.gov.tw/index.php?action=view&catid=551&cid=10&id=822&pg=0" target="_blank" rel="noopener noreferrer">桃園市警察局｜2025｜張善政 打詐成果<small>7、9、11 月受理與財損；1–11 月查緝及攔阻數據。</small></a>
<a href="https://www.typd.gov.tw/index.php?action=view&catid=551&cid=10&id=666&pg=0" target="_blank" rel="noopener noreferrer">桃園市警察局｜2025｜張善政 上半年打詐成果<small>1–6 月查緝、車手與金融攔阻。</small></a>
<a href="https://www.tycg.gov.tw/News_Content.aspx?n=10&s=314918" target="_blank" rel="noopener noreferrer">桃園市政府｜2021｜鄭文燦 人工智慧巡防系統啟用<small>確認人工智慧巡防並非張善政任內從零開始。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=1371828" target="_blank" rel="noopener noreferrer">桃園市政府｜2024｜張善政 數位科技戰情中心<small>張善政任內可清楚成果怎麼算的科技警政增量。</small></a>
<a href="https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=1560937" target="_blank" rel="noopener noreferrer">桃園市政府｜智慧警政深化<small>戰情中心、人力、預算與既有巡防系統擴充。</small></a>
<a href="https://www.cib.npa.gov.tw/ch/app/news/view?id=1887&module=news&serno=ec05985f-e77c-4906-835a-50416dd85dae" target="_blank" rel="noopener noreferrer">內政部警政署刑事警察局｜國家打詐制度<small>2024｜張善政 打詐新法、打詐儀錶板與中央跨部會制度，供成果怎麼算。</small></a>
</div></details>
<div class="k-footnote"><strong>資料怎麼看：</strong>2024｜張善政  9 月起部分刑案由「1 案 1 發生數」改為「1 被害人 1 發生數」；因此網站不把 2024｜張善政 全般刑案件數與過去年份直接算增減率。詐騙則把 2014–2023 舊序列與 2024｜張善政  8 月後打詐儀錶板新序列分開呈現。</div>
</div></section>
</div>`}
