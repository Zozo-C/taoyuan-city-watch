function method(){
return `<section class="section"><div class="container"><div class="eyebrow">研究方法</div><h1 class="h1">先確認城市發生了什麼，再判斷政府能歸因多少。</h1><p class="lead">同一套規則會套用到十三個面向，避免因為喜歡或討厭某一位市長就換尺。</p>
<div style="margin-top:28px">
${[
['一','城市到底有沒有變好？','先看長期結果，不管功勞歸誰。'],
['二','誰實際做了哪一段？','重大建設拆成提出、規劃、核定、施工、完工、營運與實際成效。'],
['三','這個結果能不能歸因給市長？','中央政策、市場、前任工程與全國趨勢會先被分開。'],
['四','政府真正做得怎麼樣？','分別看執行、觸及、直接成果、城市影響與公平性。'],
['五','市民到底有沒有感覺？','有代表性民調最好；行為資料其次；社群與地方聲音只作質性訊號。'],
['六','不知道就寫不知道。','沒有足夠資料時不補一個看起來很精準的數字。']
].map(x=>`<div class="method"><div class="method-no">${x[0]}</div><div><h3 class="h3">${x[1]}</h3><p class="muted">${x[2]}</p></div></div>`).join('')}
</div>

<div class="method-deep">
  <div class="method-deep-head">
    <div><div class="eyebrow">想再往下看？</div><h2 class="h2" style="margin:0">我們實際怎麼判斷？</h2></div>
    <p class="muted" style="margin:0">下面公開的是操作規則。一般閱讀不需要全部展開；如果你想檢查這份研究是否公平，可以從這裡開始。</p>
  </div>
  <div class="method-accordion">
    <details>
      <summary>指標怎麼選？</summary>
      <div class="method-answer"><p>優先選擇能直接回答市民問題、定義清楚、可跨年度比較，且能找到可靠原始來源的指標。相同問題盡量使用同一套判準，不因某個結果對特定任期有利或不利而更換尺。</p></div>
    </details>
    <details>
      <summary>資料來源怎麼分級？</summary>
      <div class="method-answer"><p>證據優先順序以「越接近原始資料越優先」為原則：</p><ul><li><strong>第一層：</strong>主管機關統計、政府開放資料、法規、決算、審計與工程資料。</li><li><strong>第二層：</strong>學術研究、研究機構或有完整方法說明的第三方調查。</li><li><strong>第三層：</strong>新聞與民間資料，用來找事件、爭議與背景，再回頭查原始來源。</li><li><strong>第四層：</strong>社群與個人經驗，只作為體感線索，不直接當城市結果。</li></ul></div>
    </details>
    <details>
      <summary>什麼資料可以放在一起比較？</summary>
      <div class="method-answer"><p>只有在年度定義、統計母體與計算方式足夠一致時，才直接做長期比較。若統計方式改變、制度變更或資料中斷，會標示斷點、分段解讀，或明確說明不能公平比較。</p></div>
    </details>
    <details>
      <summary>遇到異常值怎麼處理？</summary>
      <div class="method-answer"><p>單年或單季突然變化，不直接寫成政策成果或失敗。會先檢查統計方式、制度變動、中央政策、景氣與特殊事件；證據不足時，只描述變化，不硬做因果解釋。</p></div>
    </details>
    <details>
      <summary>跨任期成果怎麼歸因？</summary>
      <div class="method-answer"><p>大型政策與建設拆成提出、規劃、核定、施工、完工、營運與實際成果。同一項成果可以由不同任期取得不同階段的信用，不採「誰任內開幕，就全部算誰」的方式。</p></div>
    </details>
    <details>
      <summary>資料、事實與判讀怎麼分開？</summary>
      <div class="method-answer"><p>本站盡量區分三個層級：原始數據、由數據可直接確認的事實，以及需要解釋的判讀。判讀會說明依據與限制；推論不寫成已被證明的事實。</p></div>
    </details>
  </div>

  <details class="method-ai">
    <summary>人工智慧在研究裡做了什麼？</summary>
    <div class="method-answer"><p>人工智慧協助搜尋、整理與交叉檢查，不作為事實證據。真正影響結論的資料，仍回到政府原始統計、法規、工程資料、審計資料或可查核的第三方來源；若資料、歸因或解讀有誤，會重新查核並修正。</p></div>
  </details>
</div>
</div></section>`}

