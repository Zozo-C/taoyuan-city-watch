function dashboard(){
const termData=[{"key":"2014–2018｜鄭文燦第一任","period":"2014–2018","name":"鄭文燦｜第一任","className":"","core":11,"s1":7,"s2":4,"a":8,"b":3,"supplement":8,"joint":1,"status":"已完成同一套標準壓力測試"},{"key":"2018–2022｜鄭文燦第二任","period":"2018–2022","name":"鄭文燦｜第二任","className":"","core":4,"s1":2,"s2":2,"a":3,"b":1,"supplement":9,"joint":1,"status":"已完成同一套標準壓力測試"},{"key":"2022–2026｜張善政第一任","period":"2022–2026｜截至 2026 年 9 月 15 日","name":"張善政｜第一任","className":"current","core":9,"s1":2,"s2":7,"a":6,"b":3,"supplement":7,"joint":1,"status":"任期尚未結束｜截至2026-09-15"}];
const categoryMatrix=[{"no":"01","title":"都市更新與城市空間","route":"urban","counts":[1,0,1]},{"no":"02","title":"公共空間與文化生活","route":"culture","counts":[3,0,0]},{"no":"03","title":"城市發展與經濟","route":"economy","counts":[0,1,0]},{"no":"04","title":"社會安全網與全齡照顧","route":"care","counts":[1,0,2]},{"no":"05","title":"交通與移動","route":"transport","counts":[1,0,0]},{"no":"06","title":"治安與詐騙","route":"safety","counts":[0,0,0]},{"no":"07","title":"財政與預算","route":"finance","counts":[0,0,0]},{"no":"08","title":"教育與學習","route":"education","counts":[0,0,3]},{"no":"09","title":"環境與永續","route":"environment","counts":[2,1,0]},{"no":"10","title":"醫療與健康","route":"health","counts":[2,1,3]},{"no":"11","title":"居住與住宅負擔","route":"housing","counts":[1,0,0]},{"no":"12","title":"勞動與就業","route":"labor","counts":[0,0,0]},{"no":"13","title":"政府效能與數位服務","route":"government","counts":[0,1,0]}];
const coreByTerm={"2014–2018｜鄭文燦第一任":[{"id":"Z1-02","term":"2014–2018｜鄭文燦第一任","category":"11｜居住與住宅負擔","name":"市級社會住宅政策體系","date":"2016（官方可確認政策公開期）","decision":"本任實質新啟動｜前任已有政策規劃","reason":"2014前任已有福利宅政策與示範基地規劃，但現有證據仍停留在政策宣布與前期規劃。鄭第一任成立住宅發展處、編列15億元住宅基金、選定首階段基地並進入設計／工程鏈，才跨入實質執行。","scale":"S1｜重大／結構型","autonomy":"B｜中央框架下地方自主加碼","compare":"核心比較","cross":"前任：政策提出與規劃；鄭第一任：制度化、執行預算與工程推進。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=631778","source2":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=635741","confidence":"高"},{"id":"Z1-03","term":"2014–2018｜鄭文燦第一任","category":"05｜交通與移動","name":"桃園公共自行車 YouBike 系統","date":"2016-02-04","decision":"本任實質新啟動｜前任只有可行性評估","reason":"103年前任可確認有公共自行車建置可行性評估；104年11月桃園才正式開始建置，105年2月4日正式營運。","scale":"S2｜全市服務型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"前任：可行性評估；鄭第一任：正式建置與營運。","source1":"https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=301034","source2":"https://www.taiwanbuying.com.tw/ShowOrgYearClose.ASP?OrgID=11542&Y=2014","confidence":"高"},{"id":"Z1-05","term":"2014–2018｜鄭文燦第一任","category":"09｜環境與永續","name":"桃園市發展低碳綠色城市自治條例","date":"2016-07-01","decision":"新啟動","reason":"為任內形成的獨立地方自治法規。","scale":"S1｜重大／結構型","autonomy":"B｜中央框架下地方自主加碼","compare":"核心比較","cross":"後續淨零自治條例屬不同法規，但需標示制度演進關係。","source1":"https://gazette.tycg.gov.tw/TYBulletin/Home/ViewMain/129","source2":null,"confidence":"高"},{"id":"Z1-06","term":"2014–2018｜鄭文燦第一任","category":"02｜公共空間與文化生活","name":"桃園市立圖書館新總館計畫","date":"2016","decision":"本任實質新啟動｜前任只有公開倡議","reason":"前任曾公開倡議直轄市級圖書總館，但未找到前任已完成執行預算、正式核定或設計／工程採購。104年度已明定先期規劃及專案管理並進入PCM發包。","scale":"S1｜重大／結構型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"前任：倡議；鄭第一任：正式行政化與專案執行。","source1":"https://www.natnews.com.tw/news/news-35494.html","source2":"https://pwb.tycg.gov.tw/News_Content.aspx?n=5035&s=799568","confidence":"高"},{"id":"Z1-07","term":"2014–2018｜鄭文燦第一任","category":"02｜公共空間與文化生活","name":"橫山書法藝術館計畫","date":"2017-09-08（可確認動工）","decision":"新啟動","reason":"為獨立文化場館專案，至少可確認任內已進入正式工程。","scale":"S1｜重大／結構型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"2021開館屬鄭文燦第二任任內交付。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=7&s=1147135","source2":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=7&s=1147371","confidence":"中高"},{"id":"Z1-09","term":"2014–2018｜鄭文燦第一任","category":"01｜都市更新與城市空間","name":"市府主導公辦都市更新機制／中興巷首案","date":"2017-01-16（首案可確認節點）","decision":"新啟動","reason":"以『制度＋首件旗艦案』合併算1筆，避免把每個公辦都更基地拆成多筆。","scale":"S1｜重大／結構型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"後續東門、中興巷施工與完工屬推進／交付。","source1":"https://ohd.tycg.gov.tw/News.aspx?n=8631&sms=12599","source2":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=303014","confidence":"高"},{"id":"Z1-10","term":"2014–2018｜鄭文燦第一任","category":"02｜公共空間與文化生活","name":"桃園市立美術館／母館計畫","date":"2018","decision":"本任實質新啟動｜前任只有公開倡議","reason":"前任曾公開提出美術館構想；鄭第一任才查到正式選址小組、專業評估、基地確定與規劃設計費等可核實專案鏈。","scale":"S1｜重大／結構型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"前任：倡議；鄭第一任：正式選址、評估與設計工程鏈。","source1":"https://www.natnews.com.tw/news/news-35494.html","source2":"https://www.tycg.gov.tw/News_Content.aspx?n=95&s=287982","confidence":"高"},{"id":"Z1-13","term":"2014–2018｜鄭文燦第一任","category":"09｜環境與永續","name":"桃園生質能中心 BOT 專案","date":"2018-10-22","decision":"新啟動","reason":"具獨立重大建設專案、合約與生命週期。","scale":"S1｜重大／結構型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"後續興建與營運屬跨任期推進／交付。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=639436","source2":"https://tydep.tycg.gov.tw/News_Content.aspx?n=20082&s=1355088","confidence":"高"},{"id":"Z1-16","term":"2014–2018｜鄭文燦第一任","category":"04｜社會安全網與全齡照顧","name":"「三讚福利」／333生育育兒福利包","date":"2015-01~04","decision":"新啟動","reason":"為升格後新建立的市級福利政策包；為避免拆碎，生育津貼、育兒津貼、老人健保補助合併算1筆。","scale":"S2｜全市服務型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"中央後續推出0-6歲國家一起養，不改變桃園104年地方政策的起點。","source1":"https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=300243","source2":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=300392","confidence":"高"},{"id":"Z1-17","term":"2014–2018｜鄭文燦第一任","category":"10｜醫療與健康","name":"健康幸福家庭補助計畫","date":"2015-04-15","decision":"新啟動","reason":"2015年新推出的桃園地方生育健康方案，整合婚後孕前健康檢查、孕期羊膜穿刺與人工生殖補助，屬獨立全市性服務。","scale":"S2｜全市服務型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"後續擴充檢查與補助內容屬同一制度延伸，不重複計數。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=633529","source2":"https://news.tycg.gov.tw/News_Content.aspx?Create=1&n=5016&s=300475","confidence":"高"},{"id":"Z1-22","term":"2014–2018｜鄭文燦第一任","category":"10｜醫療與健康","name":"桃園市民醫療小管家","date":"2015-09","decision":"新啟動","reason":"2015年新啟動地方整合型社區醫療服務，串聯責任醫院、診所與藥局，將醫療照護延伸進社區與家庭。","scale":"S2｜全市服務型","autonomy":"B｜中央框架下地方自主加碼","compare":"核心比較","cross":"健保已有家庭醫師與基層照護制度；本項只計桃園自行建立的跨院所整合服務模式。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=633708","source2":null,"confidence":"高"}],"2018–2022｜鄭文燦第二任":[{"id":"Z2-06","term":"2018–2022｜鄭文燦第二任","category":"09｜環境與永續","name":"桃園2050淨零路徑","date":"2022","decision":"新啟動","reason":"2022官方資料已明確記載桃園提出2050淨零路徑。","scale":"S1｜重大／結構型","autonomy":"B｜中央框架下地方自主加碼","compare":"核心比較","cross":"2023張任公布『新版淨零路徑』屬修訂，不另算新啟動。","source1":"https://www.tycg.gov.tw/News_Content.aspx?n=10&s=318575","source2":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=7&s=1155688","confidence":"高"},{"id":"Z2-07","term":"2018–2022｜鄭文燦第二任","category":"13｜政府效能與數位服務","name":"桃園市線上繳費連結入口網","date":"2022-12-20","decision":"新啟動","reason":"在交接日前正式上線，具有獨立入口與跨機關繳費整合功能。","scale":"S2｜全市服務型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"後續新版入口屬改版／升級。","source1":"https://www.mpay.tycg.gov.tw/TYCGPayWeb/portal/Index","source2":null,"confidence":"高"},{"id":"Z2-12","term":"2018–2022｜鄭文燦第二任","category":"03｜城市發展與經濟","name":"ICLEI生態物流社群主席城市／桃園生態物流政策體系","date":"2019-10-27","decision":"新啟動","reason":"2019起形成具明確政策框架、專案治理與後續示範區的城市級生態物流政策，不是單一活動。","scale":"S1｜重大／結構型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"不把生態物流專案辦公室、6大示範區、55項政策逐項拆開重複計數。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=7&s=1150575","source2":"https://icleikcc.org/article/news_detail2/13","confidence":"高"},{"id":"Z2-13","term":"2018–2022｜鄭文燦第二任","category":"10｜醫療與健康","name":"桃食安心資訊平台","date":"2022-03-08","decision":"新啟動","reason":"具獨立平台與全市性食安服務；官方稱全國首創，並納入大量餐飲與食材資料。","scale":"S2｜全市服務型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"食藥署開放資料屬資料來源，不等於中央要求地方必須建置此平台。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=315927","source2":"https://gazette.tycg.gov.tw/TYBulletin/Home/ViewMain/447","confidence":"高"}],"2022–2026｜張善政第一任":[{"id":"C1-02","term":"2022–2026｜張善政第一任","category":"08｜教育與學習","name":"國中小免費營養午餐","date":"2023","decision":"新啟動","reason":"具獨立、全市性教育福利政策。","scale":"S2｜全市服務型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"後續年度延續不重複計。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=538442","source2":null,"confidence":"高"},{"id":"C1-06","term":"2022–2026｜張善政第一任","category":"10｜醫療與健康","name":"桃園市立醫院新設計畫","date":"2023（啟動選址評估）；2025-02定址八德","decision":"新啟動","reason":"前任曾多次討論市立醫院等概念，但目前這套『19處選址→八德定址→醫院設立計畫→都市計畫變更』專案鏈在張任形成；115年8月內政部都委會已通過八德總院4.8公頃醫院用地都市計畫變更，已明顯超過單純評估。","scale":"S1｜重大／結構型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"保留為張任實質新啟動；但公開頁註明前任已有市立醫院概念與其他方案。","source1":"https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=1782059","source2":"https://urdb.tycg.gov.tw/News_Content.aspx?n=10724&s=1674145&sms=14379","confidence":"高"},{"id":"C1-12","term":"2022–2026｜張善政第一任","category":"01｜都市更新與城市空間","name":"都更專案辦公室＋防災都更／民間申請公辦都更機制","date":"2024-08-30","decision":"新啟動","reason":"以『一組整合型都更加速政策包』合併算1筆，避免辦公室與兩項子機制各算一筆。","scale":"S1｜重大／結構型","autonomy":"B｜中央框架下地方自主加碼","compare":"核心比較","cross":"後續個案核定、施工不逐案新增計數。","source1":"https://ohd.tycg.gov.tw/News_Content.aspx?n=8601&s=1351155&sms=12585","source2":"https://ohd.tycg.gov.tw/News_Content.aspx?n=15462&s=1346678","confidence":"高"},{"id":"C1-15","term":"2022–2026｜張善政第一任","category":"08｜教育與學習","name":"國中小免費教科書","date":"2026（115學年度）","decision":"新啟動","reason":"具獨立全市性教育福利政策與明確實施年度。","scale":"S2｜全市服務型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"後續年度延續不重複計。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=1615189","source2":null,"confidence":"高"},{"id":"C1-26","term":"2022–2026｜張善政第一任","category":"08｜教育與學習","name":"5歲幼兒教育助學金（幼兒園大班免學雜費加碼）","date":"2023-02","decision":"新啟動","reason":"為桃園市另行編列的教育助學金，與國中小免費營養午餐為不同福利工具。","scale":"S2｜全市服務型","autonomy":"B｜中央框架下地方自主加碼","compare":"核心比較","cross":"需與中央既有幼兒教育補助分開呈現；本項列地方加碼。","source1":"https://gazette.tycg.gov.tw/TYBulletin/Doc/11204.pdf?v=040828","source2":"https://reiso.tycg.gov.tw/governance-plan/detail/8?tid=e2efa4cf-f21a-42da-8aa1-a71c0163aafd","confidence":"高"},{"id":"C1-27","term":"2022–2026｜張善政第一任","category":"04｜社會安全網與全齡照顧","name":"好孕專車","date":"2024-03-08","decision":"新啟動","reason":"2024年正式上路的全市孕產婦交通服務，每次懷孕提供9,000元乘車補助、每趟最高250元，具有獨立制度與服務流程。","scale":"S2｜全市服務型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"後續擴大車隊、服務範圍與兒童安全座椅等屬同一服務體系延伸，不另重複計數。","source1":"https://www.dayuan.tycg.gov.tw/News_Content.aspx?n=7664&s=1376213","source2":"https://dowcd.tycg.gov.tw/News_Content.aspx?Create=1&n=18052&s=1511276","confidence":"高"},{"id":"C1-28","term":"2022–2026｜張善政第一任","category":"04｜社會安全網與全齡照顧","name":"定點臨時托育服務","date":"2023-10","decision":"新啟動","reason":"2023年10月正式開辦新的定點臨托制度，讓家長可在固定托育據點短時送托，後續再快速擴大據點。","scale":"S2｜全市服務型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"既有居家保母臨托不等於本項定點臨托制度；後續據點擴張仍算同一政策。","source1":"https://sab.tycg.gov.tw/News_Content.aspx?n=7303&s=1027210","source2":null,"confidence":"高"},{"id":"C1-29","term":"2022–2026｜張善政第一任","category":"10｜醫療與健康","name":"產後憂鬱心理諮商計畫","date":"2023-05-10","decision":"新啟動","reason":"桃園2023年新建立全市產後心理健康服務，具獨立預算、篩檢、心理諮商與中醫調理機制，後續再擴大為孕產婦暨婦女心理健康促進計畫。","scale":"S2｜全市服務型","autonomy":"A｜地方自主新創","compare":"核心比較","cross":"與既有高風險孕產婦追蹤屬不同政策工具；2024後擴大服務對象不另重複計數。","source1":"https://www.tycg.gov.tw/News_Content.aspx?n=10&s=724752","source2":"https://sdgs.tycg.gov.tw/News_Content.aspx?n=17893&s=1261493","confidence":"高"},{"id":"C1-30","term":"2022–2026｜張善政第一任","category":"10｜醫療與健康","name":"新生兒自費篩檢地方補助","date":"2024起；2026擴大","decision":"新啟動／地方加碼","reason":"中央已有21項公費新生兒篩檢，桃園2024起另補助SMA，2026再擴至10項自費篩檢，每案最高補助2,000元，形成地方加碼制度。","scale":"S2｜全市服務型","autonomy":"B｜中央框架下地方自主加碼","compare":"核心比較","cross":"只計桃園額外補助的自費篩檢與自付額，不把中央公費篩檢算成地方新創。","source1":"https://dowcd.tycg.gov.tw/News_Content.aspx?n=16345&s=1619357","source2":null,"confidence":"高"}]};
const supplementByTerm={"2014–2018｜鄭文燦第一任":[{"id":"Z1-08","term":"2014–2018｜鄭文燦第一任","category":"04｜社會安全網與全齡照顧","name":"守護家庭小衛星","date":"2017","decision":"新啟動","reason":"具獨立政策名稱與服務模式，官方確認自106年開始。","scale":"S3｜專項／區域型","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"後續據點增加視為擴張，不再計。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=319070","source2":null,"confidence":"高"},{"id":"Z1-11","term":"2014–2018｜鄭文燦第一任","category":"13｜政府效能與數位服務","name":"桃園市政府資訊科技局","date":"2018-03-16","decision":"新啟動","reason":"新成立的市府一級數位治理機關，具明確法制與組織起點。","scale":"S4｜治理組織／平台","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"後續組織改制需另判斷是否屬升級／重組。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=637984","source2":null,"confidence":"高"},{"id":"Z1-12","term":"2014–2018｜鄭文燦第一任","category":"09｜環境與永續","name":"桃園市海岸管理處","date":"2018","decision":"新啟動","reason":"任內新設海岸專責治理機構；官方公報可確認107年成立。","scale":"S4｜治理組織／平台","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"後續海岸治理成果屬執行與交付。","source1":"https://gazette.tycg.gov.tw/TYBulletin/Home/ViewDetails/?cid=10721&classStr=%E5%B0%88%E8%BC%89","source2":null,"confidence":"中高"},{"id":"Z1-14","term":"2014–2018｜鄭文燦第一任","category":"02｜公共空間與文化生活","name":"桃園市兒童美術館服務","date":"2017-05-13","decision":"補充新服務｜與市立美術館體系去重","reason":"兒童美術館服務確實於鄭第一任出現，但與後續桃園市立美術館體系高度同源；為避免同一美術館體系重複計數，不列核心。","scale":"S3｜專項／區域型","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"保留為文化服務創新補充案例。","source1":"https://tmofa.tycg.gov.tw/images/upload/publication/33_60092df32d088.pdf","source2":"https://tmofa.tycg.gov.tw/ch/library/journal-search/chapter/4","confidence":"高"},{"id":"Z1-18","term":"2014–2018｜鄭文燦第一任","category":"12｜勞動與就業","name":"桃園市政府青年事務局","date":"2015-04-01","decision":"新啟動","reason":"建立專責青年治理的一級機關；與單一青年補助方案不同。","scale":"S4｜治理組織／平台","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"後續青創基地與活動屬該治理體系下的執行成果，不逐項全部重複計。","source1":"https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=631723","source2":"https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=633829","confidence":"高"},{"id":"Z1-19","term":"2014–2018｜鄭文燦第一任","category":"04｜社會安全網與全齡照顧","name":"桃園市政府性別平等辦公室","date":"2016-04-26","decision":"新啟動","reason":"新設跨局處性平治理辦公室，具明確成立日期。","scale":"S4｜治理組織／平台","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"屬治理組織，不與重大建設直接比規模。","source1":"https://www.oge.tycg.gov.tw/cp.aspx?n=19025","source2":"https://sab.tycg.gov.tw/News_Content.aspx?n=7303&s=704417","confidence":"高"},{"id":"Z1-20","term":"2014–2018｜鄭文燦第一任","category":"04｜社會安全網與全齡照顧","name":"桃園市新住民聯合服務中心","date":"2017","decision":"新啟動","reason":"建立新住民第一線專責服務窗口，具明確服務對象與機制。","scale":"S3｜專項／區域型","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"新住民事務委員會、文化會館等需避免與同一治理脈絡過度拆分。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=636689","source2":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=637952","confidence":"高"},{"id":"Z1-21","term":"2014–2018｜鄭文燦第一任","category":"10｜醫療與健康","name":"公共疫苗專業配送制度","date":"2018-03-01","decision":"新啟動","reason":"屬公共衛生流程制度創新，非單純擴大既有疫苗補助。","scale":"S3｜專項／區域型","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"107年時配送至253家合約醫療院所；屬專項型，不與醫院建設等重大項目同尺度。","source1":"https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=637971","source2":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=7&s=1148898","confidence":"高"}],"2018–2022｜鄭文燦第二任":[{"id":"Z2-04","term":"2018–2022｜鄭文燦第二任","category":"09｜環境與永續","name":"桃園市政府永續發展會","date":"2021","decision":"新啟動","reason":"具正式跨局處治理機制與明確成立年份。","scale":"S4｜治理組織／平台","autonomy":"B｜中央框架下地方自主加碼","compare":"補充比較","cross":"後續政策與VLR不另重複計為同一制度。","source1":"https://tydep.tycg.gov.tw/News_Content.aspx?n=20082&s=1359246","source2":null,"confidence":"高"},{"id":"Z2-05","term":"2018–2022｜鄭文燦第二任","category":"06｜治安與詐騙","name":"AI巡防系統","date":"2021-02","decision":"新啟動｜治理平台","reason":"2021起確為新開發的AI巡防系統，且覆蓋全市、提升警務效率；但它主要是警方內部執勤／預警系統，和免費午餐、公共自行車等直接市民服務不同尺度。","scale":"S4｜治理組織／平台","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"保留為第二任新啟動，但移到治理平台補充層，不進核心件數。","source1":"https://www.typd.gov.tw/index.php?action=view&catid=551&cid=10&id=757&pg=0","source2":"https://www.tycg.gov.tw/News_Content.aspx?n=10&s=314918","confidence":"高"},{"id":"Z2-09","term":"2018–2022｜鄭文燦第二任","category":"13｜政府效能與數位服務","name":"市政資料治理暨大數據分析／Azure混合雲治理平台","date":"2022-01-12","decision":"新啟動","reason":"建立跨局處市政資料治理基礎設施，與既有市民卡前台服務不同。","scale":"S4｜治理組織／平台","autonomy":"B｜中央框架下地方自主加碼","compare":"補充比較","cross":"在亞洲・矽谷等中央數位轉型框架下推動，但平台設計與導入屬地方主動。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=7&s=1153814","source2":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=7&s=1154904","confidence":"高"},{"id":"Z2-14","term":"2018–2022｜鄭文燦第二任","category":"02｜公共空間與文化生活","name":"台地－桃園社造資訊網／社造一站式申請","date":"2019建置；2020正式上線","decision":"新啟動","reason":"建立跨局處社造資訊整合與補助申請平台，降低社區申請行政成本。","scale":"S4｜治理組織／平台","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"屬治理／申請平台，不與重大建設或全市福利直接同尺度比較。","source1":"https://taidi.tycg.gov.tw/Community/Knowledge","source2":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=317727","confidence":"高"},{"id":"Z2-15","term":"2018–2022｜鄭文燦第二任","category":"12｜勞動與就業","name":"中高齡及高齡勞動力再運用獎勵計畫","date":"2021","decision":"新啟動","reason":"官方明確記載110年起推出且為全國首創，屬地方針對中高齡再就業的專項獎勵。","scale":"S3｜專項／區域型","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"中央另有繼續僱用高齡者等方案，本項為桃園自行推出的勞工端獎勵。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=7&s=1399358","source2":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=313042","confidence":"高"},{"id":"Z2-16","term":"2018–2022｜鄭文燦第二任","category":"12｜勞動與就業","name":"外國籍婦幼諮詢服務中心／移工生育諮詢暨安置措施","date":"2022-05-19","decision":"新啟動","reason":"為桃園大量移工人口設置的專項婦幼服務，有獨立服務中心與安置機制。","scale":"S3｜專項／區域型","autonomy":"B｜中央框架下地方自主加碼","compare":"補充比較","cross":"官方明確寫明市府『率先配合勞動部計畫』，因此不標成完全地方自主。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=317188","source2":null,"confidence":"高"},{"id":"Z2-17","term":"2018–2022｜鄭文燦第二任","category":"06｜治安與詐騙","name":"智慧救災派遣（救災車組派遣＋智慧車輛監控＋車聯網）","date":"2021","decision":"新啟動","reason":"2021起形成桃園消防局自己的救災車組智慧派遣與車聯網管理模式，後續有可量化救災效率成果。","scale":"S4｜治理組織／平台","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"中央消防署已有119基礎系統，本項只計桃園自行加上的救災車組／IoT派遣治理層，不把中央基礎系統算地方新創。","source1":"https://www.smart-taoyuan.tw/City/Case/11","source2":"https://ws.tycg.gov.tw/001/Upload/152/relfile/18575/1243240/4.pdf","confidence":"高"},{"id":"Z2-18","term":"2018–2022｜鄭文燦第二任","category":"11｜居住與住宅負擔","name":"實價登錄2.0申報後24小時便民查詢服務","date":"2020-07-01","decision":"新啟動","reason":"中央實價登錄2.0本身是全國制度，不算地方新政；僅把桃園額外設計的24小時查詢服務視為地方加值。","scale":"S3｜專項／區域型","autonomy":"B｜中央框架下地方自主加碼","compare":"補充比較","cross":"粒度較小，因此只放補充比較。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=305674","source2":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=305906","confidence":"高"},{"id":"Z2-19","term":"2018–2022｜鄭文燦第二任","category":"12｜勞動與就業","name":"銀領就業Bar／銀髮人才專屬求職服務據點","date":"2022-09-05","decision":"新啟動","reason":"建立中高齡專屬實體求職服務據點，與中高齡再運用獎勵金屬不同政策工具。","scale":"S3｜專項／區域型","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"同屬中高齡就業政策群，但一個是獎勵制度、一個是專責服務據點，因此保留為兩筆專項服務。","source1":"https://oes.tycg.gov.tw/News_Content.aspx?n=8400&s=980487","source2":null,"confidence":"高"}],"2022–2026｜張善政第一任":[{"id":"C1-03","term":"2022–2026｜張善政第一任","category":"03｜城市發展與經濟","name":"智慧製造服務中心","date":"2023","decision":"新啟動","reason":"具獨立產業服務平台與成立年份。","scale":"S3｜專項／區域型","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"2025升級為智慧產業學院屬升級，不另算第2筆。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=7&s=1616907","source2":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=1577532","confidence":"高"},{"id":"C1-07","term":"2022–2026｜張善政第一任","category":"10｜醫療與健康","name":"復興區洗腎中心","date":"2023（招標中）；2025-02-27揭牌","decision":"新啟動","reason":"具獨立設施與服務；官方2023資料已可確認任內進入正式建置。","scale":"S3｜專項／區域型","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"2025揭牌與服務屬同一項目的任內交付。","source1":"https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=785439","source2":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=1431266","confidence":"高"},{"id":"C1-08","term":"2022–2026｜張善政第一任","category":"04｜社會安全網與全齡照顧","name":"桃園市政府婦幼發展局","date":"2024-01-01","decision":"新啟動","reason":"全國首創婦幼專責局，具法制與組織起點。","scale":"S4｜治理組織／平台","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"婦幼衛生所等後續服務是否獨立計數另依設施／服務粒度判斷。","source1":"https://www.taoyuan-land.tycg.gov.tw/Epaper_Send.aspx?s=28FA1E36DD28DECD","source2":"https://dowcd.tycg.gov.tw/News_Content.aspx?n=18817&s=1451982","confidence":"高"},{"id":"C1-09","term":"2022–2026｜張善政第一任","category":"10｜醫療與健康","name":"婦幼衛生所","date":"2025-04","decision":"新啟動","reason":"具有獨立公共衛生服務機構與服務內容，非單純組織改名。","scale":"S3｜專項／區域型","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"官方資料有4/2揭牌與4/7服務日期差異，均落同任期。","source1":"https://reiso.tycg.gov.tw/governance-plan/detail/8?tid=aab0d3b2-dcf0-42b3-87e7-a08172caac18","source2":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=10&s=1445850","confidence":"高"},{"id":"C1-10","term":"2022–2026｜張善政第一任","category":"06｜治安與詐騙","name":"數位科技戰情中心","date":"2024","decision":"新啟動","reason":"具獨立數位治安治理中心與跨系統整合功能。","scale":"S4｜治理組織／平台","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"既有2021 AI巡防系統接入屬承接整合，不把AI巡防再算張任新創。","source1":"https://news.tycg.gov.tw/News_Content.aspx?n=5016&s=1371828","source2":null,"confidence":"高"},{"id":"C1-31","term":"2022–2026｜張善政第一任","category":"10｜醫療與健康","name":"凍卵營養金補助","date":"2023-04-17","decision":"新啟動","reason":"2023年開始受理，針對符合資格的女性提供凍卵營養金補助1萬元；服務對象與使用情境較特定，因此列專項服務。","scale":"S3｜專項／區域型","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"與一般生育補助不同，聚焦特定年齡與完成凍卵療程者。","source1":"https://www.tycg.gov.tw/NewsPage_Content.aspx?n=7&s=1155758","source2":null,"confidence":"高"},{"id":"C1-32","term":"2022–2026｜張善政第一任","category":"04｜社會安全網與全齡照顧","name":"不利處境及多胞胎產婦到宅坐月子服務","date":"2026-01-01","decision":"新啟動","reason":"2026年新開辦到宅產後照護，提供不利處境與多胞胎產婦120至200小時的產婦照顧、育兒指導、家務與月子餐服務；因對象特定，列專項服務。","scale":"S3｜專項／區域型","autonomy":"A｜地方自主新創","compare":"補充比較","cross":"屬特定家庭支持，不與全體孕產婦服務一筆對一筆混算。","source1":"https://dowcd.tycg.gov.tw/News_Content.aspx?n=24913&s=1601326&sms=20536","source2":null,"confidence":"高"}]};

const cleanLabel=s=>String(s||'').replace(/^S\d｜/,'').replace(/^[AB]｜/,'');
const scaleLabel=s=>({
  'S1｜重大／結構型':'重大制度／建設',
  'S2｜全市服務型':'全市性服務',
  'S3｜專項／區域型':'專項／區域服務',
  'S4｜治理組織／平台':'政府內部系統／跨局處協作'
}[s]||cleanLabel(s));
const autonomyLabel=s=>({
  'A｜地方自主新創':'桃園自己提出',
  'B｜中央框架下地方自主加碼':'中央已有制度，桃園另外加碼／自訂做法'
}[s]||cleanLabel(s));
const sourceLinks=item=>{
  const links=[];
  if(item.source1) links.push(`<a href="${item.source1}" target="_blank" rel="noopener noreferrer">主要來源 ↗</a>`);
  if(item.source2) links.push(`<a href="${item.source2}" target="_blank" rel="noopener noreferrer">補充來源 ↗</a>`);
  return links.length?`<div class="source-links">${links.join('')}</div>`:'';
};
const renderAuditItem=item=>`<div class="audit-item">
  <div class="audit-item-head"><div class="audit-item-title">${item.name}</div><div class="audit-date">${item.date||''}</div></div>
  <div class="item-tags"><span class="item-tag">${item.category}</span><span class="item-tag">${scaleLabel(item.scale)}</span><span class="item-tag">${autonomyLabel(item.autonomy)}</span></div>
  <p class="audit-reason">${item.reason}</p>
  ${sourceLinks(item)}
</div>`;
const auditGroups=(data,mode)=>termData.map((t,index)=>`<details class="audit-group" id="${mode}-term-${index}">
  <summary><span>${t.name}</span><span class="audit-count">${(data[t.key]||[]).length} 項</span></summary>
  <div class="audit-list">${(data[t.key]||[]).map(renderAuditItem).join('')}</div>
</details>`).join('');
const matrixShortNames=['鄭一','鄭二','張一'];
const mobileMatrixPanels=termData.map((term,termIndex)=>{
  const rows=categoryMatrix.map((item,categoryIndex)=>({item,count:item.counts[termIndex],categoryIndex}));
  const nonZero=rows.filter(row=>row.count>0).sort((a,b)=>(b.count-a.count)||(a.categoryIndex-b.categoryIndex));
  const zero=rows.filter(row=>row.count===0);
  const maxCount=Math.max(1,...nonZero.map(row=>row.count));
  return `<div class="matrix-mobile-panel ${termIndex===0?'is-active':''}" data-matrix-panel="${termIndex}">
    <div class="matrix-focus-list">${nonZero.map(row=>`<div class="matrix-focus-row">
      <a href="#${row.item.route}">${row.item.no}｜${row.item.title}</a>
      <span class="matrix-focus-count">${row.count}項</span>
      <div class="matrix-focus-track"><div class="matrix-focus-bar" style="--matrix-pct:${Math.round(row.count/maxCount*100)}%"></div></div>
    </div>`).join('')}</div>
    <details class="matrix-zero-details"><summary>其餘 ${zero.length} 類｜0項</summary><div class="matrix-zero-list">${zero.map(row=>`<a href="#${row.item.route}">${row.item.no}｜${row.item.title}</a>`).join('')}</div></details>
  </div>`;
}).join('');
const mobileMatrixFull=``;


return `<section class="term-dash"><div class="container">
  <div class="dash-hero">
    <div>
      <div class="eyebrow">任期行動總覽｜公開查核</div>
      <h1 class="h1">本站目前已查核的「新啟動重點」</h1>
      <p class="lead">這裡不是在數「任內做過多少事」，而是用同一套標準確認：哪些重大制度、建設或全市服務，是真的在該任期第一次開始執行。延續前任、只把原有政策做得更大、任內完成並開始使用、中央必辦，以及無法公平比較的細項，都不計進這個數字。</p>
    </div>
    
  </div>

  <div class="dashboard-update-note" role="note"><strong>本頁會持續更新</strong><span>隨 13 類研究補齊、官方資料更新或查核結果修正，項目與數字都可能調整。最後更新｜2026.09.16</span></div>

  <div class="dash-mobile-accordion dash-mobile-accordion-why" data-dashboard-accordion="why-start">
    <button type="button" class="dash-mobile-acc-head" aria-expanded="false">
      <span class="dash-mobile-acc-title">為什麼要特別看「新啟動」？</span>
      <span class="dash-mobile-acc-chevron" aria-hidden="true"></span>
    </button>
    <div class="dash-mobile-acc-body">
      <section class="why-start" aria-labelledby="why-new-start-title">
        <h2 id="why-new-start-title">為什麼要特別看「新啟動」？</h2>
        <p>因為一座城市很多成果都會跨任期。有人負責提出、有人負責規劃、有人負責施工，也可能到下一任才正式完工或開放。</p>
        <p>如果只看「哪一任完成」，很容易把前面的規劃與投入忽略掉；但如果只看「誰最早提過」，又可能把真正把事情推進執行的人低估。</p>
        <p>所以我另外整理「新啟動」，想看的不是誰剪綵比較多，而是：</p>
        <p class="why-emphasis">每一任政府到底有沒有主動開出新的政策、制度、建設或全市服務，替桃園增加新的發展方向。</p>
        <p>這也能幫助我理解一件事：</p>
        <p class="why-emphasis">不同任期，是在延續既有城市路線，還是有另外開出新的路？</p>
        <p>但「新啟動比較多」不代表施政一定比較好。</p>
        <p>有些政府的價值可能在於把前任留下的大型建設做好、把卡關案突破、或把既有制度營運得更成熟。</p>
        <p class="why-final">所以這一頁不是政績排行榜，而是一張「每一任新開了哪些路」的城市帳本。</p>
      </section>
    </div>
  </div>

  <div class="dash-mobile-accordion dash-mobile-accordion-definitions" data-dashboard-accordion="definitions">
    <button type="button" class="dash-mobile-acc-head" aria-expanded="false">
      <span><span class="dash-mobile-acc-title">這些數字怎麼算？</span><span class="dash-mobile-acc-meta">新啟動、其他新做的事、其他重要行動</span></span>
      <span class="dash-mobile-acc-chevron" aria-hidden="true"></span>
    </button>
    <div class="dash-mobile-acc-body">
  <div class="definition-grid">
    <div class="definition"><div class="icon"><i data-lucide="sparkles"></i></div><h3>我們怎麼算「新啟動」？</h3><p>只計重大制度／建設或全市性服務，而且必須是桃園自己提出，或中央已有制度、桃園另外加碼／自訂做法。前朝只有口號、研議或可行性評估，不算已經開始執行。</p></div>
    <div class="definition"><div class="icon"><i data-lucide="layers-3"></i></div><h3>其他新做的事</h3><p>專項／區域服務、政府內部系統或跨局處協作機制也會逐筆保留，但不和重大建設、全市性服務一筆對一筆混算，因此另外呈現。</p></div>
    <div class="definition"><div class="icon"><i data-lucide="git-branch"></i></div><h3>其他重要行動另列</h3><p>承接前任、把原有政策做得更大／更完整、任內完成並開始使用、中央／跨政府共同推動與尚未生效制度都可能很重要，只是不重複計進「新啟動重點」。</p></div>
  </div>
    </div>
  </div>

  <div class="term-grid term-grid-compact">
    ${termData.map((t,index)=>{const total=t.core+t.supplement;return `<button type="button" class="term-card term-card-compact term-card-jump ${t.className}" data-term-jump="core-term-${index}" aria-label="查看${t.name}的逐筆新啟動重點">
      <div class="term-period">${t.period}</div>
      <div class="term-name term-name-compact">${t.name}<span class="term-core-count">${t.core}項重點</span></div>
      <div class="term-total-note">共查到 <strong>${total} 項</strong>新行動，其中 <strong>${t.core} 項</strong>列為新啟動重點</div>
      <div class="term-breakdown">
        <div class="term-breakdown-row"><span class="term-breakdown-label">類型</span><div class="term-breakdown-values"><span>重大制度／建設 <strong>${t.s1}</strong></span><span>全市性服務 <strong>${t.s2}</strong></span></div></div>
        <div class="term-breakdown-row"><span class="term-breakdown-label">來源</span><div class="term-breakdown-values"><span>桃園自己提出 <strong>${t.a}</strong></span><span>中央已有、桃園加碼 <strong>${t.b}</strong></span></div></div>
      </div>
      <div class="term-other-row"><div><strong>另外還有 ${t.supplement} 項新行動</strong><span>規模較小或服務範圍較限定，不計入上方重點</span></div><span class="term-other-count">+${t.supplement}</span></div>
      <span class="term-card-jump-hint">看這任逐筆項目 →</span>
    </button>`}).join('')}
  </div>

  <div class="dash-mobile-static-section dash-mobile-accordion-matrix">
    <div class="dash-mobile-static-head">
      <span class="dash-mobile-acc-title">每一任把新的力氣放在哪裡？</span>
      <span class="dash-mobile-acc-meta">13 類議題分布</span>
    </div>
  <div class="dash-section dashboard-matrix-section">
    <div class="dash-section-head"><div><div class="eyebrow">13 類分布</div><h2>每一任把新的力氣放在哪裡？</h2></div><p>每格是目前已查核、符合上方計算標準的項目數；隨資料補齊仍可能更新。</p></div>
    <div class="dashboard-matrix-desktop">
      <div class="matrix">
        <div class="matrix-row"><div class="matrix-cell">城市議題</div><div class="matrix-cell">鄭 2014–2018</div><div class="matrix-cell">鄭 2018–2022</div><div class="matrix-cell">張 2022–2026</div></div>
        ${categoryMatrix.map(t=>`<div class="matrix-row data-row"><div class="matrix-cell topic"><a href="#${t.route}">${t.no}｜${t.title}</a></div>${t.counts.map(c=>`<div class="matrix-cell count"><span class="count-badge ${c===0?'zero':''}">${c}</span></div>`).join('')}</div>`).join('')}
      </div>
    </div>
    <div class="dashboard-matrix-mobile" data-mobile-matrix>
      <div class="matrix-term-tabs" role="tablist" aria-label="切換任期">
        ${termData.map((term,index)=>`<button type="button" class="matrix-term-tab ${index===0?'is-active':''}" data-matrix-term="${index}" role="tab" aria-selected="${index===0?'true':'false'}"><strong>${matrixShortNames[index]}</strong><span>${term.core}項</span></button>`).join('')}
      </div>
      ${mobileMatrixPanels}
    </div>
    <div class="dash-footnote">「0」代表目前沒有找到符合這套<strong>新啟動重點</strong>計算標準的項目，不代表該任在這個領域沒有施政、沒有承接工程或沒有成果。這是目前已查核到、符合標準的項目數，隨資料補齊仍可能更新；其他承接、擴大與跨政府推進仍在各議題研究頁與「其他重要行動」中呈現。</div>
  </div>
  </div>

  <div class="dash-section">
    <div class="dash-section-head"><div><div class="eyebrow">逐筆公開</div><h2>11／4／9 到底是哪幾項？</h2></div><p>預設收合，需要時再展開看判定理由與來源。</p></div>
    <div class="audit-groups">${auditGroups(coreByTerm,'core')}</div>
  </div>

  <div class="dash-section">
    <div class="dash-section-head"><div><div class="eyebrow">其他新做的事</div><h2>另外還有哪些新做的事，沒有和重大制度／全市性服務混在一起算？</h2></div><p>鄭1：8｜鄭2：9｜張1：7</p></div>
    <div class="supplement-note"><strong>為什麼另外列？</strong> 這些項目也是真的在任內新做，但多半是專項／區域服務、政府內部系統或跨局處協作機制。如果把一個小型專項中心、一套內部系統和一座重大建設全部當成同樣「1 筆」，反而會讓比較失真。</div>
    <div class="audit-groups">${auditGroups(supplementByTerm,'supplement')}</div>
  </div>

  <div class="download-box">
    <div><h3>想自己逐筆檢查？</h3><p>如果你想確認每一筆怎麼分類、為什麼列入或不列入，可以直接查看完整查核表。完整列出判定、分類理由與資料來源；查核表為唯讀版本。</p></div>
    <a class="btn secondary" href="https://docs.google.com/spreadsheets/d/1tSW-6fWMYJoHlLeHkMPegumqxijiI_C3/edit?gid=1786981178#gid=1786981178" target="_blank" rel="noopener noreferrer">線上查看完整查核表 →</a>
  </div>

  <div class="dash-mobile-accordion dash-mobile-accordion-method" data-dashboard-accordion="method">
    <button type="button" class="dash-mobile-acc-head" aria-expanded="false">
      <span><span class="dash-mobile-acc-title">公平比較規則</span><span class="dash-mobile-acc-meta">任期、前任承接與中央政策怎麼處理</span></span>
      <span class="dash-mobile-acc-chevron" aria-hidden="true"></span>
    </button>
    <div class="dash-mobile-acc-body">
  <div class="method-strip"><strong>公平比較規則：</strong>任期以 4 年為比較單位；張善政 2022–2026 任期尚未完全結束，因此標示資料截止日。前期倡議、研議與可行性評估不等於真正開始執行；前任已進入執行軌道者，本任即使大量施工、把規模做大或完成並開始使用，也不重複計入「新啟動重點」。中央必辦不計，中央／跨政府共同推動另列；件數不作為施政總分。</div>
    </div>
  </div>
  <div class="dash-actions"><a class="btn secondary" href="#issues">回 13 類城市議題</a><a class="btn ghost" href="#method">看研究方法</a></div>
</div></section>`}

