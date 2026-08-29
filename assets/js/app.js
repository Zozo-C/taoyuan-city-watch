const issueCatalog = [
  { id:'urban', code:'A', icon:'🏙️', title:'都市更新與城市空間', availability:'主要呈現政策演進' },
  { id:'culture', code:'B', icon:'🌳', title:'公共空間與文化生活', availability:'部分資料可比較' },
  { id:'economy', code:'C', icon:'🏭', title:'城市發展與經濟', availability:'可做長期比較' },
  { id:'care', code:'D', icon:'👨‍👩‍👧', title:'社會安全網與全齡照顧', availability:'部分資料可比較' },
  { id:'transport', code:'E', icon:'🚌', title:'交通與移動', availability:'部分資料可比較', full:true },
  { id:'safety', code:'F', icon:'🛡️', title:'治安與詐騙', availability:'部分資料可比較' },
  { id:'finance', code:'G', icon:'💰', title:'財政與預算', availability:'可做長期比較' },
  { id:'education', code:'H', icon:'📚', title:'教育與學習', availability:'部分資料可比較' },
  { id:'environment', code:'I', icon:'🌱', title:'環境與永續', availability:'可做長期比較' },
  { id:'health', code:'J', icon:'🏥', title:'醫療與健康', availability:'部分資料可比較' },
  { id:'housing', code:'K', icon:'🏠', title:'居住與住宅負擔', availability:'可做長期比較', full:true },
  { id:'labor', code:'L', icon:'💼', title:'勞動與就業', availability:'可做長期比較' },
  { id:'government', code:'M', icon:'🏛️', title:'政府效能與數位服務', availability:'主要呈現政策演進' },
];

const quizQuestions = [
  ['每天通勤更方便','房子更負擔得起','醫療資源更充足','有更好的工作機會與薪資'],
  ['道路更安全','托育與長照更容易取得','學校與教育資源更好','詐騙與犯罪更少'],
  ['有更多好用的公園與公共空間','有更多文化活動與圖書館資源','空氣、水與生活環境更好','政府辦事情更方便'],
  ['舊市區與生活空間更好用','有更多企業與新產業投資','城市財政更穩健','偏遠地區也能得到照顧資源'],
  ['上下班時間更可預期','租屋與居住支持更完整','急重症醫療更充足','工作環境更安全'],
  ['城市開發不要只集中少數區域','公共空間真的有人使用','孩子不因居住地而有教育落差','污染與環境風險更低'],
  ['公共運輸更可靠','弱勢家庭更容易得到支持','警察與反詐能真正減少損失','市府服務不用一直跑現場'],
  ['新開發區要有完整生活機能','經濟成長能轉成更好的薪資','重大建設不要留下財務負擔','醫療資源能跟上人口成長'],
];

const optionMap = {
  '每天通勤更方便':'transport','房子更負擔得起':'housing','醫療資源更充足':'health','有更好的工作機會與薪資':'labor',
  '道路更安全':'transport','托育與長照更容易取得':'care','學校與教育資源更好':'education','詐騙與犯罪更少':'safety',
  '有更多好用的公園與公共空間':'culture','有更多文化活動與圖書館資源':'culture','空氣、水與生活環境更好':'environment','政府辦事情更方便':'government',
  '舊市區與生活空間更好用':'urban','有更多企業與新產業投資':'economy','城市財政更穩健':'finance','偏遠地區也能得到照顧資源':'care',
  '上下班時間更可預期':'transport','租屋與居住支持更完整':'housing','急重症醫療更充足':'health','工作環境更安全':'labor',
  '城市開發不要只集中少數區域':'urban','公共空間真的有人使用':'culture','孩子不因居住地而有教育落差':'education','污染與環境風險更低':'environment',
  '公共運輸更可靠':'transport','弱勢家庭更容易得到支持':'care','警察與反詐能真正減少損失':'safety','市府服務不用一直跑現場':'government',
  '新開發區要有完整生活機能':'urban','經濟成長能轉成更好的薪資':'labor','重大建設不要留下財務負擔':'finance','醫療資源能跟上人口成長':'health',
};

const perceptions = [
  '明顯變好','有一點變好','差不多','有一點變差','明顯變差','我不知道'
];

const issueDetails = {
  housing: {
    icon:'🏠', title:'居住與住宅負擔', question:'桃園這幾年，住得起嗎？',
    summary:[
      ['一般家庭購屋負擔','變重','bad'],['社會住宅供給','增加','good'],['弱勢居住保障','改善','good'],['新住宅制度','推進中','warn']
    ],
    intro:'居住不是只有「有沒有蓋房子」。我們同時看一般家庭負擔、公共住宅供給、弱勢保障，以及新制度是否真正落地。',
    trend:{ title:'一般家庭購屋負擔', unit:'示意指標', points:[34,36,46,58], labels:['2014','2018','2022','最新'], note:'示意資料：正式版應以同口徑的房價所得比、房貸負擔率等官方統計取代。', interpretation:'目前原型呈現「一般家庭負擔比交接時更重」的資料故事，但不把全部變化直接歸因於地方政府。' },
    influence:{level:'中',desc:'地方政府可影響土地、都市計畫、住宅供給與社會住宅；但利率、信貸、全國房市景氣與中央制度並非地方政府單獨控制。'},
    timeline:{title:'一項社會住宅如何跨任期完成',summary:'跨任期成果',stages:[
      ['規劃','前一任政府'],['決標','前一任政府'],['開工','前一任政府'],['後段施工','現任政府'],['完工','現任政府'],['營運','現任政府']
    ]},
    maturity:[['制度／建設','已推進',true],['市民實際使用','部分實現',true],['生活結果改善','仍需分項判斷',false]],
    performance:[['執行力','良好'],['觸及程度','普通'],['實際成果','偏弱'],['長期影響','尚待觀察'],['公平性','普通']],
    verdict:'不能簡單說「停滯」。公共住宅與弱勢保障有推進，但如果市民最在意的是「一般家庭是否更買得起房」，目前原型所呈現的研究方向是：核心負擔並沒有改善。'
  },
  transport: {
    icon:'🚌', title:'交通與移動', question:'桃園這幾年，真的變得比較好移動嗎？',
    summary:[
      ['公共運輸供給','增加','good'],['公共運輸使用','有增加訊號','good'],['道路安全','近期改善','warn'],['捷運綠線','推進中','warn']
    ],
    intro:'交通必須拆成「供給、使用、可靠度、安全」來看。工程進度不能直接等同於市民已經得到的移動成果。',
    trend:{ title:'道路安全長期趨勢', unit:'示意指標', points:[52,57,60,49], labels:['2014','2018','2022','最新'], note:'示意資料：正式版應使用人口校正後的長期事故／死亡序列，並處理年度波動。', interpretation:'原型刻意顯示：單一年份改善不等於長期問題已經解決，正式版應使用多年趨勢而非只挑最好看的年份。' },
    influence:{level:'高到中',desc:'市府能直接影響道路設計、公車路網、號誌、地方軌道建設與執法資源；但通勤型態仍受到都市結構、人口與跨縣市移動共同影響。'},
    timeline:{title:'桃園捷運綠線如何一路走到今天',summary:'跨任期成果',stages:[
      ['前期研究','前期政府／中央'],['規劃與核定','前一任政府／中央'],['開工','前一任政府'],['大規模施工','前一任政府'],['後續施工','現任政府'],['測試與營運準備','現任政府'],['正式載客','尚未完成']
    ]},
    maturity:[['建設／制度','高度推進',true],['市民實際使用','部分項目已實現',true],['生活結果改善','仍未全面兌現',false]],
    performance:[['執行力','良好'],['觸及程度','良好'],['實際成果','普通'],['長期影響','尚待觀察'],['公平性','普通']],
    verdict:'目前不支持「交通完全停滯」。公共運輸、公共自行車與多項系統改革有推進，但軌道載客、可靠度與安全等重要結果仍有一部分在兌現途中。'
  }
};

let state = {
  route: location.hash.replace('#','') || 'home',
  quizIndex: 0,
  quizSelections: quizQuestions.map(()=>[]),
  scores: {},
  topIssues: [],
  perceptionIndex: 0,
  perceptions: {},
};

const app = document.getElementById('app');

function issueById(id){ return issueCatalog.find(x=>x.id===id); }
function badgeClass(text){
  if(/可做長期比較/.test(text)) return 'good';
  if(/部分/.test(text)) return 'warn';
  return 'neutral';
}
function statusBadge(text, kind='neutral'){ return `<span class="badge ${kind}">${text}</span>`; }

function homeView(){
  return `
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <div class="eyebrow">從「我是不是看錯了？」開始的一份桃園城市研究</div>
          <h1 class="display">桃園，這些年到底發生了什麼？</h1>
          <p class="lead">我原本也有一個很直覺的感受：桃園這幾年，好像沒有什麼明顯的發展。</p>
          <p class="muted">但我不想只靠新聞印象、社群留言或自己的同溫層下結論，所以開始整理公開資料，重新看看桃園這十多年究竟發生了什麼。</p>
          <div class="hero-actions">
            <button class="primary" data-go="quiz">從我在意的事情開始</button>
            <button class="secondary" data-go="issues">直接看桃園發生了什麼</button>
          </div>
        </div>
        <div class="hero-note">
          <strong>這不是替任何一位市長辯護，也不是市長成績單。</strong>
          <p class="muted">研究從「我的感覺到底準不準？」開始。先看城市本身發生什麼，再追一項政策跨越哪些任期，最後才討論現任政府真正能歸因的部分。</p>
          <div class="badge neutral">Usability Test｜資料截至 2026 年 8 月</div>
          <div class="disclosure"><strong>關於資料整理：</strong>本研究使用人工智慧協助查找、整理與交叉檢查公開資料，但不把人工智慧輸出本身當成證據。正式版會盡量附上原始來源與查核日期；若發現錯誤，也歡迎來信協助更正。</div>
        </div>
      </div>
    </section>

    <section class="section tint">
      <div class="container split">
        <div>
          <div class="eyebrow">為什麼開始做這份研究？</div>
          <h2 class="h2">我想先確認：是不是我的感覺，跑在資料前面了？</h2>
        </div>
        <div>
          <p>一開始，我只是想驗證一個很單純的問題：<strong>桃園這幾年是真的停滯，還是我只是沒有注意到它的改變？</strong></p>
          <p class="muted">查資料之後，我慢慢發現，城市治理比「某一任市長有沒有做事」複雜很多。有些現在看得到的成果，早在前幾任就開始；有些政策確實推進了，卻還沒有變成市民真正得到的結果；也有些城市已經改變，只是改變的剛好不是我所在意的事情。</p>
          <div class="callout"><strong>所以這個網站想拆開四個不同問題：</strong><br>城市有沒有進步？這是不是某一任市長的成果？政府有沒有真的把事情做完？以及，這是不是你想要的城市？</div>
          <p class="muted">網站不替你決定哪一位市長比較好，也不告訴你應該支持誰。資料攤開之後，最後的政治判斷留給你自己。</p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="eyebrow">其中一個研究問題</div>
        <h2 class="h2">所以，「桃園這四年都在停滯」是真的嗎？</h2>
        <p class="lead">這是我們想驗證的問題之一，而不是預設好的答案。能做十二年比較的領域就看長期資料；不能公平比較的，就只說目前知道到哪裡。</p>
      </div>
    </section>

    <section class="section tint">
      <div class="container">
        <div class="eyebrow">先拆解「停滯感」</div>
        <h2 class="h2">為什麼「沒有感覺進步」可能代表不同事情？</h2>
        <div class="grid-4" style="margin-top:28px">
          ${[
            ['01','真的沒有改善','你在意的事情，客觀資料也沒有明顯變好。'],
            ['02','城市有變，但不是你在意的地方','政府投入了資源，只是改變的方向和你的生活需求不同。'],
            ['03','有成果，但沒有觸及你的生活','全市數據改善了，但不同地區或生活情境得到的改善不一定相同。'],
            ['04','有推進，但成果還沒兌現','規劃、核定或施工正在進行，但市民目前還沒有真正使用到成果。']
          ].map(([n,t,d])=>`<article class="card number-card"><div class="number">${n}</div><h3 class="h3">${t}</h3><p class="muted">${d}</p></article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="eyebrow">三個層次</div>
        <h2 class="h2">我們怎麼看一座城市？</h2>
        <div class="grid-3" style="margin-top:28px">
          <article class="card"><h3 class="h3">城市真的變了嗎？</h3><p class="muted">先看長期資料與市民最終結果，不先問市長是誰。</p></article>
          <article class="card"><h3 class="h3">這是誰做的？</h3><p class="muted">大型政策拆成提出、規劃、核定、施工、完工、營運與實際成果。</p></article>
          <article class="card"><h3 class="h3">這是你想要的改變嗎？</h3><p class="muted">先找出你真正關心的城市問題，再和資料結果對照。</p></article>
        </div>
        <div class="hero-actions" style="justify-content:center;margin-top:36px"><button class="primary" data-go="quiz">開始我的桃園測驗</button></div>
      </div>
    </section>
  `;
}

function quizView(){
  if(state.quizIndex < quizQuestions.length) return priorityQuizView();
  if(!state.topIssues.length) calculateTopIssues();
  if(state.perceptionIndex < state.topIssues.length) return perceptionView();
  location.hash = 'result';
  return '';
}

function priorityQuizView(){
  const q = quizQuestions[state.quizIndex];
  const selected = state.quizSelections[state.quizIndex];
  return `<div class="quiz-wrap">
    <div class="eyebrow">我的桃園｜第 ${state.quizIndex+1} / ${quizQuestions.length} 題</div>
    <div class="progress"><span style="width:${((state.quizIndex+1)/(quizQuestions.length+3))*100}%"></span></div>
    <section class="quiz-card">
      <h1 class="h2">如果只能優先改善其中兩件事，你會選哪兩個？</h1>
      <p class="muted">請選最多兩項。這裡測的是你的城市優先順序，不是在問哪個政策「好不好」。</p>
      <div class="option-grid">
        ${q.map(opt=>`<button class="option ${selected.includes(opt)?'selected':''}" data-option="${opt}"><span class="dot"></span><span>${opt}</span></button>`).join('')}
      </div>
      <div class="quiz-actions">
        <button class="ghost" data-quiz-back ${state.quizIndex===0?'disabled':''}>上一題</button>
        <span class="small-text">已選 ${selected.length} / 2</span>
        <button class="primary" data-quiz-next ${selected.length===0?'disabled':''}>下一題</button>
      </div>
    </section>
  </div>`;
}

function calculateTopIssues(){
  const scores = {};
  state.quizSelections.flat().forEach(opt=>{
    const id=optionMap[opt];
    scores[id]=(scores[id]||0)+1;
  });
  state.scores=scores;
  state.topIssues=Object.entries(scores).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([id,score])=>({id,score}));
  while(state.topIssues.length<3){
    const candidate=issueCatalog.find(i=>!state.topIssues.some(x=>x.id===i.id));
    state.topIssues.push({id:candidate.id,score:0});
  }
}

function perceptionView(){
  const current = state.topIssues[state.perceptionIndex];
  const issue=issueById(current.id);
  return `<div class="quiz-wrap">
    <div class="eyebrow">你的城市體感｜第 ${state.perceptionIndex+1} / 3 題</div>
    <div class="progress"><span style="width:${((quizQuestions.length+state.perceptionIndex+1)/(quizQuestions.length+3))*100}%"></span></div>
    <section class="quiz-card">
      <h1 class="h2">過去四年，你覺得桃園在「${issue.title}」方面怎麼變？</h1>
      <p class="muted">這裡只記錄你的主觀感受，不會改變前面算出的關注權重。</p>
      <div class="option-grid">
        ${perceptions.map(p=>`<button class="option ${state.perceptions[issue.id]===p?'selected':''}" data-perception="${p}"><span class="dot"></span><span>${p}</span></button>`).join('')}
      </div>
      <div class="quiz-actions">
        <button class="ghost" data-perception-back>上一題</button>
        <button class="primary" data-perception-next ${!state.perceptions[issue.id]?'disabled':''}>${state.perceptionIndex===2?'看我的結果':'下一題'}</button>
      </div>
    </section>
  </div>`;
}

function resultView(){
  if(!state.topIssues.length) calculateTopIssues();
  const max=Math.max(...state.topIssues.map(x=>x.score),1);
  return `
    <section class="result-hero">
      <div class="container split">
        <div>
          <div class="eyebrow">你的城市優先順序</div>
          <h1 class="h1">你的桃園，最重要的是……</h1>
          <p class="lead">這不是政治人格分類，而是你目前最優先希望城市改善的三件事。</p>
        </div>
        <div class="card">
          <div class="priority-list">
            ${state.topIssues.map((x,i)=>{const issue=issueById(x.id);return `<div class="priority-row"><span class="rank">${i+1}</span><strong>${issue.title}</strong><div class="bar"><span style="width:${Math.max(22,x.score/max*100)}%"></span></div><span class="small-text">${x.score}</span></div>`}).join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="section tint">
      <div class="container">
        <div class="eyebrow">你的感受 × 目前研究方向</div>
        <h2 class="h2">你的「停滯感」可能來自哪裡？</h2>
        <p class="muted">目前數據區塊為產品原型，正式版需替換成完成查核的研究資料。</p>
        <div class="grid-3" style="margin-top:28px">
          ${state.topIssues.map(x=>resultIssueCard(x.id)).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container card">
        <div class="split">
          <div><div class="eyebrow">下一步</div><h2 class="h2">不要只看一句「有做」或「沒做」。</h2></div>
          <div><p class="muted">深入議題頁後，可以分開看城市長期變化、地方政府可控制程度、跨任期政策生命週期，以及現任政府真正做到哪一層。</p><div class="hero-actions"><button class="primary" data-go="issues">查看十三個城市議題</button></div></div>
        </div>
      </div>
    </section>`;
}

function resultIssueCard(id){
  const issue=issueById(id); const detail=issueDetails[id];
  const perception=state.perceptions[id]||'尚未回答';
  let interpretation='這個領域目前尚未建立完整示範資料，正式版會依研究證據判讀。';
  let statuses=[['資料狀態','仍待補充','neutral']];
  if(detail){
    statuses=detail.summary.slice(0,4);
    interpretation = id==='housing'
      ? '如果你所在意的是一般家庭的購屋負擔，你的體感需要和負擔指標分開核對；同時也要看到社宅與弱勢保障可能往另一個方向改善。'
      : '資料較不適合用「有做／沒做」二分。交通可能同時出現供給增加、使用成長，但可靠度與最終生活結果仍未完全改善。';
  }
  return `<article class="card">
    <div class="issue-icon">${issue.icon}</div><h3 class="h3">${issue.title}</h3>
    <p class="small-text">你的原本感覺</p><strong>${perception}</strong>
    <div class="status-list">${statuses.map(([t,s,k])=>`<div class="status-row"><span>${t}</span>${statusBadge(s,k)}</div>`).join('')}</div>
    <p class="muted">${interpretation}</p>
    <button class="secondary small" data-issue="${id}">${detail?'深入看看為什麼':'查看議題狀態'}</button>
  </article>`;
}

function issuesView(){
  return `<section class="section">
    <div class="container">
      <div class="eyebrow">十三個城市面向</div>
      <h1 class="h1">桃園發生了什麼？</h1>
      <p class="lead">從城市結果、政策投入與長期變化分開看。不是每個領域都有資格被硬算成一條「進步速度」。</p>
      <div class="issue-grid" style="margin-top:34px">
        ${issueCatalog.map(i=>`<article class="card issue-card"><div><div class="issue-icon">${i.icon}</div><div class="issue-title">${i.title}</div><p class="muted">${i.full?'已完成第一版完整議題頁。':'第一版先保留資料狀態與入口，待產品原型驗證後再補完整研究。'}</p></div><div class="issue-meta">${statusBadge(i.availability,badgeClass(i.availability))}<button class="ghost small" data-issue="${i.id}">${i.full?'查看':'預覽'}</button></div></article>`).join('')}
      </div>
    </div>
  </section>`;
}

function officialLineChart(data, suffix='', chartId='chart'){
  const rows=data.map(d=>Array.isArray(d)?{label:String(d[0]),v:Number(d[1])}:{label:String(d.label),v:Number(d.v)}).filter(d=>Number.isFinite(d.v));
  const w=980,h=420,padL=76,padR=34,padT=78,padB=64;
  if(rows.length<2) return `<div class="chart-empty">目前沒有足夠資料可以繪製趨勢。</div>`;
  const vals=rows.map(d=>d.v);
  let min=Math.floor(Math.min(...vals)*.94*10)/10;
  let max=Math.ceil(Math.max(...vals)*1.04*10)/10;
  if(max===min){max+=1;min-=1}
  const x=i=>padL+i*(w-padL-padR)/(rows.length-1);
  const y=v=>padT+(max-v)/(max-min)*(h-padT-padB);
  const ticks=5; let grid='',yl='';
  for(let i=0;i<=ticks;i++){
    const val=max-(max-min)*i/ticks;
    const yy=padT+(h-padT-padB)*i/ticks;
    grid+=`<line class="gridline" x1="${padL}" y1="${yy}" x2="${w-padR}" y2="${yy}"/>`;
    yl+=`<text class="axis-label y-axis" x="${padL-14}" y="${yy+5}" text-anchor="end">${val.toFixed(1)}${suffix}</text>`;
  }
  const pts=rows.map((d,i)=>`${x(i)},${y(d.v)}`).join(' ');
  const dots=rows.map((d,i)=>{
    const annotationKey=(d.label==='2024 Q4' && chartId==='pir')?'pir2024Peak':(d.label==='2024 Q4' && chartId==='burden')?'burden2024Peak':'';
    const isAnnotated=Boolean(annotationKey);
    const annotationLabel=chartId==='pir'?'查看 2024 Q4 房價所得比 9.22 倍的變化原因':'查看 2024 Q4 房貸負擔率 39.97% 的變化原因';
    return `<g class="data-point ${isAnnotated?'annotated-point':''}" ${isAnnotated?`data-chart-annotation="${annotationKey}" role="button" tabindex="0" aria-label="${annotationLabel}"`:''}>${isAnnotated?`<circle class="annotation-hit" cx="${x(i)}" cy="${y(d.v)}" r="28"></circle><circle class="annotation-pulse" cx="${x(i)}" cy="${y(d.v)}" r="13"></circle>`:''}<circle class="series-dot" cx="${x(i)}" cy="${y(d.v)}" r="${isAnnotated?8:6}"><title>${d.label}：${d.v}${suffix}${isAnnotated?'，點擊查看原因':''}</title></circle><text class="value-label ${isAnnotated?'annotated-value':''}" x="${x(i)}" y="${y(d.v)-16}" text-anchor="middle">${d.v}${suffix}</text><text class="axis-label x-axis" x="${x(i)}" y="${h-20}" text-anchor="middle">${d.label}</text></g>`;
  }).join('');
  const ranges=[
    {name:'鄭文燦 第一任',years:'2014–2018',from:0,to:1,current:false},
    {name:'鄭文燦 第二任',years:'2018–2022',from:1,to:2,current:false},
    {name:'張善政 現任',years:'2022–2026＊',from:2,to:rows.length-1,current:true}
  ].filter(b=>b.from<rows.length && b.to<rows.length);
  const bandSvg=ranges.map(b=>{
    const left=Math.max(padL,x(b.from));
    const right=Math.min(w-padR,x(b.to));
    const width=Math.max(100,right-left);
    const mid=left+width/2;
    return `<g class="term-overlay"><rect class="term-band ${b.current?'current':''}" x="${left}" y="12" width="${width}" height="46" rx="10"/><text class="term-label" x="${mid}" y="31" text-anchor="middle">${b.name}</text><text class="term-years" x="${mid}" y="47" text-anchor="middle">${b.years}</text></g>`;
  }).join('');
  return `<div class="chart-toolbar"><div class="mini-toggle"><button class="active" data-term-toggle="${chartId}" data-mode="show">顯示市長任期</button><button data-term-toggle="${chartId}" data-mode="hide">只看數據</button></div></div><div class="mobile-scroll chart-scroll"><div class="minw official-chart" data-chart-id="${chartId}"><svg viewBox="0 0 ${w} ${h}" role="img" aria-label="趨勢折線圖">${bandSvg}${grid}${yl}<polyline class="series-line" points="${pts}"/>${dots}</svg></div></div>`;
}
function issueView(id){
  const issue=issueById(id); const d=issueDetails[id];
  if(!d) return placeholderIssue(issue);
  if(id==='housing') return housingIssueView(d);
  return `
    <section class="issue-hero">
      <div class="container issue-layout">
        <div>
          <div class="eyebrow">${d.icon} ${d.title}</div>
          <h1 class="h1">${d.question}</h1>
          <p class="lead">${d.intro}</p>
          <div class="summary-table" style="margin-top:28px">${d.summary.map(([t,s,k])=>`<div class="summary-row"><strong>${t}</strong>${statusBadge(s,k)}</div>`).join('')}</div>
        </div>
        <aside class="card sticky-note">
          <div class="badge neutral">原型資料提醒</div>
          <p class="muted">本頁的數值圖表目前使用示意資料。頁面結構與判讀邏輯才是本版主要驗證目標。</p>
          <button class="source-link" data-source="prototype">查看資料狀態</button>
        </aside>
      </div>
    </section>

    <section class="section tint">
      <div class="container">
        <div class="eyebrow">城市變化</div><h2 class="h2">十二年來，桃園怎麼變？</h2>
        <div class="card" style="margin-top:24px"><div class="split"><div><h3 class="h3">${d.trend.title}</h3><p class="muted">${d.trend.interpretation}</p><div class="note">${d.trend.note}</div></div><div>${lineChart(d.trend.points,d.trend.labels)}</div></div></div>
      </div>
    </section>

    <section class="section">
      <div class="container grid-2">
        <article class="card"><div class="eyebrow">背景校正</div><h2 class="h3">這是桃園自己的變化，還是大家都一樣？</h2><p class="muted">正式版會加入全國、六都或相似城市背景值。這一層用來避免看到桃園變差，就立刻把所有變化歸因於地方政府。</p><div class="empty">背景比較圖表｜示意區</div></article>
        <article class="card"><div class="eyebrow">地方政府影響</div><h2 class="h3">這件事情，地方政府能控制多少？</h2><div style="margin:18px 0">${statusBadge(d.influence.level,'warn')}</div><p class="muted">${d.influence.desc}</p></article>
      </div>
    </section>

    <section class="section tint">
      <div class="container split">
        <div><div class="eyebrow">政策歸因</div><h2 class="h2">這項政策，是怎麼一路走到今天的？</h2><p class="muted">大型公共政策通常跨越多個任期。這裡追的是每個階段由誰推進，而不是只看誰最後完工或剪綵。</p></div>
        <div class="card"><h3 class="h3">${d.timeline.title}</h3><div style="margin:10px 0 18px">${statusBadge(d.timeline.summary,'neutral')}</div><div class="timeline">${d.timeline.stages.map(([stage,who])=>`<div class="timeline-item"><span class="timeline-dot"></span><div class="timeline-content"><strong>${stage}</strong><span class="badge neutral timeline-tag">${who}</span></div></div>`).join('')}</div></div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="eyebrow">成果成熟度</div><h2 class="h2">做了事情，不等於市民已經得到結果。</h2>
        <div class="maturity">${d.maturity.map(([t,s,a],i)=>`<div class="maturity-step ${a?'active':''}"><div class="step-no">第 ${i+1} 層</div><h3>${t}</h3><p class="muted">${s}</p></div>`).join('')}</div>
      </div>
    </section>

    <section class="section tint">
      <div class="container">
        <div class="eyebrow">現任政府表現</div><h2 class="h2">接手之後，做得怎麼樣？</h2>
        <p class="muted">先用文字判讀，不把網站做成政治人物總分排行榜。</p>
        <div class="score-grid">${d.performance.map(([k,v])=>`<div class="score-card"><span class="small-text">${k}</span><strong>${v}</strong></div>`).join('')}</div>
        <button class="source-link" style="margin-top:18px" data-source="score">查看完整評分方法</button>
      </div>
    </section>

    <section class="section dark">
      <div class="container split">
        <div><div class="eyebrow" style="color:#b9c9c1">最後判讀</div><h2 class="h2">所以，這四年在這個領域算停滯嗎？</h2></div>
        <div><p class="lead">${d.verdict}</p><p class="small-text" style="color:#cdd7d2">正式版應在此附上資料期間、查核日期與不確定性。</p></div>
      </div>
    </section>`;
}

function placeholderIssue(issue){
  return `<section class="section"><div class="container"><div class="eyebrow">${issue.icon} ${issue.title}</div><h1 class="h1">這個議題第一版先不硬補完整。</h1><p class="lead">目前資料狀態：${issue.availability}。我們先用 K 居住與 E 交通驗證共用頁面模型，再決定哪些研究值得優先補齊。</p><div class="card" style="margin-top:30px"><h2 class="h3">為什麼留白？</h2><p class="muted">如果長期資料不足，就不為了版面完整製造假精準。正式版會依「可比較長期變化／只能判斷方向／只能判斷政策推進／證據不足」四種狀態呈現。</p><button class="secondary" data-go="issues">回十三個城市議題</button></div></div></section>`;
}

function methodologyView(){
  const steps=[
    ['先看城市本身有沒有改變','不先問市長是誰。先確認城市結果是改善、惡化、持平，還是根本沒有足夠資料。'],
    ['再追政策從哪一任開始','大型政策拆成問題提出、規劃、核定、預算、開工、施工、完工、營運與實際成果。'],
    ['再看現任政府真正做了什麼','不是前任提出就全部算前任，也不是現任完工就全部算現任。'],
    ['做了事情，不代表產生結果','我們區分建設／制度、實際使用、生活結果三層。'],
    ['遇到異常轉折，先查原因再歸因','當時間序列出現明顯異常、轉折或快速變動時，本研究會優先查找可能原因，並區分中央政策、地方政策、外部環境與無法確認的影響；只有證據足夠時才進行因果判讀。'],
    ['不知道，就寫不知道','如果資料不足以公平比較，就不製造假精準。']
  ];
  return `<section class="section"><div class="container split"><div><div class="eyebrow">研究方法</div><h1 class="h1">我是怎麼判斷的？</h1><p class="lead">網站把「城市變化」、「政策歸因」與「現任政府表現」分開處理，避免把城市自然趨勢或跨任期工程整包塞給某一位市長。</p></div><div class="card">${steps.map((s,i)=>`<div class="method-step"><div class="method-no">${i+1}</div><div><h3 class="h3">${s[0]}</h3><p class="muted">${s[1]}</p></div></div>`).join('')}</div></div></section>
  <section class="section tint"><div class="container"><div class="eyebrow">四種資料狀態</div><h2 class="h2">不是所有議題都能公平比較「速度」。</h2><div class="grid-4" style="margin-top:24px">${[
    ['可以判斷變化速度','有長期一致資料，可以做跨任期比較。','good'],
    ['可以判斷方向','知道改善或惡化，但不能公平說快幾倍。','warn'],
    ['可以判斷政策推進','知道政府做到哪一步，但市民結果尚未完全出現。','neutral'],
    ['證據不足','直接標示不知道，不用代理數字硬湊。','neutral']
  ].map(([t,d,k])=>`<div class="card"><div>${statusBadge(t,k)}</div><p class="muted">${d}</p></div>`).join('')}</div></div></section>`;
}

function lineChart(points,labels){
  const min=Math.min(...points), max=Math.max(...points); const range=(max-min)||1;
  const coords=points.map((p,i)=>`${i/(points.length-1)*100},${100-(p-min)/range*82-9}`);
  return `<div class="chart"><div class="chart-grid"></div><svg class="chart-svg" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${coords.join(' ')}" fill="none" stroke="#786757" stroke-width="3" vector-effect="non-scaling-stroke"/>${coords.map(c=>{const [x,y]=c.split(',');return `<circle cx="${x}" cy="${y}" r="2.4" fill="#594a3e" vector-effect="non-scaling-stroke"/>`}).join('')}</svg><div class="chart-labels">${labels.map(l=>`<span>${l}</span>`).join('')}</div></div>`;
}

function render(){
  const hash=location.hash.replace('#','') || 'home'; state.route=hash;
  const parts=hash.split('/');
  const isIssueRoute=parts[0]==='issue' && parts[1];
  const issueId=isIssueRoute?parts[1]:null;
  const sectionId=isIssueRoute&&parts[2]?parts[2]:null;
  let html='';
  if(hash==='home') html=homeView();
  else if(hash==='quiz') html=quizView();
  else if(hash==='result') html=resultView();
  else if(hash==='issues') html=issuesView();
  else if(hash==='methodology') html=methodologyView();
  else if(isIssueRoute) html=issueView(issueId);
  else html=homeView();
  app.innerHTML=html;
  bindEvents();

  if(isIssueRoute){
    const activeSection=sectionId||'overview';
    document.querySelectorAll('.issue-subnav a').forEach(link=>{
      link.classList.toggle('active',link.getAttribute('href')===`#issue/${issueId}/${activeSection}`);
    });
    if(sectionId){
      requestAnimationFrame(()=>{
        const target=document.getElementById(sectionId);
        if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
      });
    }else{
      window.scrollTo({top:0,behavior:'instant'});
    }
  }else{
    window.scrollTo({top:0,behavior:'instant'});
  }
}

function bindEvents(){
  document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>location.hash=el.dataset.go));
  const openMobile=document.querySelector('[data-open-mobile-menu]'); if(openMobile) openMobile.addEventListener('click',openMobileMenu);
  document.querySelectorAll('[data-mobile-nav]').forEach(el=>el.addEventListener('click',(e)=>{e.preventDefault(); closeMobileMenu(); location.hash=el.dataset.mobileNav;}));
  document.querySelectorAll('[data-nav]').forEach(el=>el.addEventListener('click',(e)=>{e.preventDefault(); location.hash=el.dataset.nav;}));
  document.querySelectorAll('[data-issue]').forEach(el=>el.addEventListener('click',()=>location.hash=`issue/${el.dataset.issue}`));
  document.querySelectorAll('[data-option]').forEach(el=>el.addEventListener('click',()=>{
    const opt=el.dataset.option; const arr=state.quizSelections[state.quizIndex];
    if(arr.includes(opt)) arr.splice(arr.indexOf(opt),1); else if(arr.length<2) arr.push(opt);
    render();
  }));
  const next=document.querySelector('[data-quiz-next]'); if(next) next.addEventListener('click',()=>{ if(state.quizSelections[state.quizIndex].length){state.quizIndex++; render();} });
  const back=document.querySelector('[data-quiz-back]'); if(back) back.addEventListener('click',()=>{if(state.quizIndex>0){state.quizIndex--;render();}});
  document.querySelectorAll('[data-perception]').forEach(el=>el.addEventListener('click',()=>{ const id=state.topIssues[state.perceptionIndex].id; state.perceptions[id]=el.dataset.perception; render(); }));
  const pn=document.querySelector('[data-perception-next]'); if(pn) pn.addEventListener('click',()=>{const id=state.topIssues[state.perceptionIndex].id;if(state.perceptions[id]){state.perceptionIndex++; if(state.perceptionIndex>=3) location.hash='result'; else render();}});
  const pb=document.querySelector('[data-perception-back]'); if(pb) pb.addEventListener('click',()=>{if(state.perceptionIndex>0){state.perceptionIndex--;render();}else{state.quizIndex=quizQuestions.length-1;state.topIssues=[];render();}});
  document.querySelectorAll('[data-source]').forEach(el=>el.addEventListener('click',()=>openDrawer(el.dataset.source)));
  document.querySelectorAll('[data-term-toggle]').forEach(btn=>btn.addEventListener('click',()=>{
    const id=btn.dataset.termToggle; const chart=document.querySelector(`[data-chart-id="${id}"]`); if(!chart) return;
    btn.parentElement.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===btn));
    chart.querySelectorAll('.term-overlay').forEach(x=>x.style.display=btn.dataset.mode==='hide'?'none':'');
  }));
  document.querySelectorAll('[data-term-card]').forEach(btn=>btn.addEventListener('click',()=>{
    const card=btn.closest('.term-card'); card.classList.toggle('open'); btn.textContent=card.classList.contains('open')?'收合內容 －':'看更多具體內容 ＋';
  }));
  document.querySelectorAll('[data-performance-view]').forEach(btn=>btn.addEventListener('click',()=>{
    btn.parentElement.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b===btn));
    const current=document.getElementById('performance-current'), compare=document.getElementById('performance-compare');
    if(current&&compare){current.style.display=btn.dataset.performanceView==='current'?'':'none';compare.style.display=btn.dataset.performanceView==='compare'?'':'none';}
  }));
  const mobileResearchMq=window.matchMedia('(max-width:620px)');
  const syncResearchResponsiveContent=()=>{
    const isMobile=mobileResearchMq.matches;

    const controlPanel=document.querySelector('#control .control-panel');
    const controlSummary=document.querySelector('#control .mobile-control-summary');
    const controlMain=document.querySelector('#control .control-main');
    const controlFull=document.querySelector('#control .mobile-control-full');
    if(controlPanel&&controlSummary&&controlMain&&controlFull){
      if(isMobile){
        if(controlMain.parentElement!==controlFull)controlFull.append(controlMain);
      }else{
        if(controlMain.parentElement!==controlPanel)controlSummary.insertAdjacentElement('afterend',controlMain);
      }
    }

    document.querySelectorAll('.deep-dive').forEach(d=>{
      const full=d.querySelector(':scope > .deep-dive-body');
      const mobileBody=d.querySelector('.mobile-full-research-body');
      if(!full||!mobileBody)return;
      if(isMobile){
        if(full.childNodes.length)mobileBody.append(...Array.from(full.childNodes));
      }else{
        if(mobileBody.childNodes.length)full.append(...Array.from(mobileBody.childNodes));
      }
    });
  };
  syncResearchResponsiveContent();
  if(mobileResearchMq.addEventListener)mobileResearchMq.addEventListener('change',syncResearchResponsiveContent);
  else if(mobileResearchMq.addListener)mobileResearchMq.addListener(syncResearchResponsiveContent);
  document.querySelectorAll('[data-contribution-lens]').forEach(btn=>btn.addEventListener('click',()=>{
    const key=btn.dataset.contributionLens;
    btn.parentElement.querySelectorAll('[data-contribution-lens]').forEach(b=>{b.classList.toggle('active',b===btn);b.setAttribute('aria-selected',b===btn?'true':'false');});
    document.querySelectorAll('[data-contribution-panel]').forEach(panel=>panel.classList.toggle('active',panel.dataset.contributionPanel===key));
  }));
  const openChartAnnotation=(node)=>{
    const key=node.dataset.chartAnnotation;
    const ann=window.TAOYUAN_DATA?.housing?.affordability?.annotations?.[key];
    const panel=document.querySelector(`[data-annotation-panel="${key}"]`);
    if(!ann||!panel)return;
    const wasOpen=panel.classList.contains('open');
    document.querySelectorAll('[data-chart-annotation]').forEach(n=>n.classList.remove('active'));
    document.querySelectorAll('[data-annotation-panel]').forEach(p=>p.classList.remove('open'));
    if(wasOpen)return;
    node.classList.add('active');
    panel.innerHTML=`<div class="annotation-card-head"><div><div class="data-kicker">圖表轉折解讀</div><h4>${ann.question}</h4></div><button type="button" class="annotation-close" aria-label="關閉轉折解讀">×</button></div><p class="annotation-summary">${ann.summary}</p><div class="annotation-cause-list">${ann.causes.map(([who,level,desc])=>`<div class="annotation-cause"><div><strong>${who}</strong><span>${level}</span></div><p>${desc}</p></div>`).join('')}</div><div class="annotation-reversal"><strong>那為什麼後來又降？</strong><p>${ann.reversal}</p></div><div class="annotation-verdict"><span>歸因判讀</span><strong>${ann.attribution}</strong><small>證據信心：${ann.confidence}</small></div><details class="annotation-sources"><summary>查看資料來源</summary>${ann.sources.map(s=>`<div>${s}</div>`).join('')}</details>`;
    panel.classList.add('open');
    panel.querySelector('.annotation-close')?.addEventListener('click',(e)=>{e.stopPropagation();panel.classList.remove('open');node.classList.remove('active');});
    panel.scrollIntoView({behavior:'smooth',block:'nearest'});
  };
  document.querySelectorAll('[data-chart-annotation]').forEach(node=>{
    node.addEventListener('click',()=>openChartAnnotation(node));
    node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openChartAnnotation(node);}});
  });
  document.querySelectorAll('[data-term-score]').forEach(cell=>cell.addEventListener('click',()=>{
    const box=document.getElementById('term-score-explainer'); if(!box)return;
    document.querySelectorAll('[data-term-score]').forEach(x=>x.classList.toggle('active',x===cell));
    box.innerHTML=`<div class="term-score-detail-head"><strong>${cell.dataset.term}｜${cell.dataset.metric}</strong><span class="term-score-pill">${cell.dataset.scoreValue}／5</span><span class="term-score-pill">${cell.dataset.summary}</span></div><p class="why"><strong>為什麼這樣評：</strong>${cell.dataset.detail}</p><p class="why"><strong>判讀原則：</strong>這裡評的是該任真正負責的政策與工程階段做得如何；不是因為「自己首創」就加分，也不因為「承接前任」就扣分。</p>`;
    box.scrollIntoView({behavior:'smooth',block:'nearest'});
  }));
  document.querySelectorAll('[data-open-score-method]').forEach(btn=>btn.addEventListener('click',()=>{
    const box=document.getElementById('term-score-explainer'); if(!box)return;
    document.querySelectorAll('[data-term-score]').forEach(x=>x.classList.remove('active'));
    box.innerHTML=`<div class="term-score-detail-head"><strong>三任都用同一把尺</strong><span class="term-score-pill">評分方法</span></div><div class="definition-grid"><div class="definition-item"><strong>執行力</strong><p>真正負責的政策、預算、工程或制度有沒有往下一個重要階段推進。</p></div><div class="definition-item"><strong>觸及程度</strong><p>有多少人、多少地區已經真正取得或使用這項住宅支持。</p></div><div class="definition-item"><strong>實際成果</strong><p>核心生活結果是否改善；K 特別看住宅負擔與實際可用供給。</p></div><div class="definition-item"><strong>長期影響</strong><p>是否形成足以持續、甚至改變城市住宅結構的效果。</p></div><div class="definition-item"><strong>公平性</strong><p>不同所得、弱勢族群與不同區域是否都能合理受益。</p></div></div>`;
    box.scrollIntoView({behavior:'smooth',block:'nearest'});
  }));
  document.querySelectorAll('[data-score]').forEach(card=>card.addEventListener('click',()=>{
    const defs={
      '執行力':['執行力','政策、預算、工程或制度是否真的往下一階段推進，而不是只有宣布。','4／5｜良好','社宅管線持續推進；約 3,099 戶在本屆才正式納入／啟動社宅用途；弱勢政策戶制度修正；可負擔住宅完成地方立法，但尚未中央核定。'],
      '觸及程度':['觸及程度','政策或服務實際觸及多少人、多少區域，以及是否已經有人真正使用。','3／5｜普通','已有社宅營運與弱勢保障改善，但相對全市人口仍屬集中；可負擔住宅目前尚無住戶。'],
      '實際成果':['實際成果','市民最核心的生活結果是否改善。居住項最核心之一是購屋負擔是否變輕。','2／5｜偏弱','2026 Q1 房價所得比與房貸負擔率仍高於 2022 交接點，因此不能用社宅增加取代「買得起」這個結果。'],
      '長期影響':['長期影響','是否已形成可持續、足以改變城市結構的效果，而不是短期活動或尚未兌現的管線。','2／5｜偏弱','可負擔住宅制度有潛力，但截至目前仍未完整落地；社宅規模也尚不足以改變整體住宅市場。'],
      '公平性':['公平性','改善是否有照顧不同所得、弱勢族群與區域，而不是只讓少數族群受益。','3／5｜普通','弱勢政策戶占比有改善，但整體居住公平仍受到供給規模與市場負擔限制。']
    };
    const d=defs[card.dataset.score], box=document.getElementById('score-explainer'); if(!d||!box)return;
    if(window.matchMedia('(max-width:620px)').matches){
      const inline=card.querySelector('.mobile-inline-score-reason');
      const isOpen=card.classList.contains('reason-open');
      document.querySelectorAll('#performance-current .metric-score-card.reason-open').forEach(other=>{
        if(other!==card){
          other.classList.remove('reason-open');
          const otherInline=other.querySelector('.mobile-inline-score-reason'); if(otherInline)otherInline.innerHTML='';
          const otherHint=other.querySelector('.hint'); if(otherHint)otherHint.textContent='查看評分理由 ＋';
        }
      });
      if(isOpen){
        card.classList.remove('reason-open');
        if(inline)inline.innerHTML='';
        const hint=card.querySelector('.hint'); if(hint)hint.textContent='查看評分理由 ＋';
        return;
      }
      card.classList.add('reason-open');
      if(inline)inline.innerHTML=`<div class="mobile-reason-head"><strong>為什麼是 ${d[2]}？</strong></div><p>${d[3]}</p><div class="mobile-reason-principle"><strong>這項在看什麼？</strong>${d[1]}</div>`;
      const hint=card.querySelector('.hint'); if(hint)hint.textContent='收起評分理由 －';
      box.innerHTML=''; box.classList.remove('open');
      return;
    }
    box.innerHTML=`<strong style="font-size:20px">${d[0]}｜${d[2]}</strong><p style="margin:8px 0 4px">${d[1]}</p><p class="muted" style="margin:0"><strong>這次為什麼這樣評：</strong>${d[3]}</p>`; box.classList.add('open'); box.scrollIntoView({behavior:'smooth',block:'nearest'});
  }));
}

function openDrawer(type){
  const content=document.getElementById('drawer-content');
  const templates={
    prototype:`<div class="eyebrow">資料狀態</div><h2 id="drawer-title" class="h2">這一版目前在驗證什麼？</h2><p class="muted">頁面結構、互動流程與研究邏輯已做成可操作原型；圖表數值仍為示意資料。正式版需要把每一條資料替換成原始官方來源，並附資料期間、最新查核日期、統計口徑與證據可靠度。</p><div class="note">原型不應被當成正式市政結論發布。</div>`,
    score:`<div class="eyebrow">評分方法</div><h2 id="drawer-title" class="h2">現任政府表現怎麼看？</h2><p class="muted">完整研究會分別評估：執行力、觸及程度、實際成果、長期影響與公平性。一般頁面先用文字呈現，避免把網站做成「市長總分排行榜」。</p><ul><li>執行力：政策、資源與工程是否真正推進</li><li>觸及程度：實際有多少市民或區域得到服務</li><li>實際成果：核心生活結果是否改善</li><li>長期影響：是否形成可持續的結構性改變</li><li>公平性：改善是否涵蓋不同地區與需要者</li></ul>`
  };
  content.innerHTML=templates[type]||templates.prototype;
  const drawer=document.getElementById('drawer'); drawer.classList.add('open'); drawer.setAttribute('aria-hidden','false');
}
function openMobileMenu(){ const d=document.getElementById('mobile-menu'); const b=document.querySelector('[data-open-mobile-menu]'); d.classList.add('open'); d.setAttribute('aria-hidden','false'); if(b) b.setAttribute('aria-expanded','true'); }
function closeMobileMenu(){ const d=document.getElementById('mobile-menu'); const b=document.querySelector('[data-open-mobile-menu]'); d.classList.remove('open'); d.setAttribute('aria-hidden','true'); if(b) b.setAttribute('aria-expanded','false'); }
function closeDrawer(){ const d=document.getElementById('drawer'); d.classList.remove('open'); d.setAttribute('aria-hidden','true'); }
document.querySelectorAll('[data-close-drawer]').forEach(el=>el.addEventListener('click',closeDrawer));
document.querySelectorAll('[data-close-mobile-menu]').forEach(el=>el.addEventListener('click',closeMobileMenu));
window.addEventListener('hashchange',render);
window.addEventListener('keydown',e=>{if(e.key==='Escape'){closeDrawer();closeMobileMenu();}});
render();