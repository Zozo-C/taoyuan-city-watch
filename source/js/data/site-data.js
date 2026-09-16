
const issues=[
{id:'urban',icon:'building-2',title:'都市更新與城市空間',status:'完整頁已建立',active:true,route:'urban'},
{id:'culture',icon:'tree-pine',title:'公共空間與文化生活',status:'完整頁已建立',active:true,route:'culture'},
{id:'economy',icon:'factory',title:'城市發展與經濟',status:'完整頁已建立',active:true,route:'economy'},
{id:'care',icon:'heart-handshake',title:'社會安全網與全齡照顧',status:'完整頁已建立',active:true,route:'care'},
{id:'transport',icon:'bus-front',title:'交通與移動',status:'完整頁已建立',active:true,route:'transport'},
{id:'safety',icon:'shield-check',title:'治安與詐騙',status:'完整頁已建立',active:true,route:'safety'},
{id:'finance',icon:'banknote',title:'財政與預算',status:'完整頁已建立',active:true,route:'finance'},
{id:'education',icon:'book-open',title:'教育與學習',status:'完整頁已建立',active:true,route:'education'},
{id:'environment',icon:'leaf',title:'環境與永續',status:'完整頁已建立',active:true,route:'environment'},
{id:'health',icon:'hospital',title:'醫療與健康',status:'完整頁已建立',active:true,route:'health'},
{id:'housing',icon:'house',title:'居住與住宅負擔',status:'完整頁已建立',active:true,route:'housing'},
{id:'labor',icon:'briefcase',title:'勞動與就業',status:'完整頁已建立',active:true,route:'labor'},
{id:'government',icon:'landmark',title:'政府效能與數位服務',status:'完整頁已建立',active:true,route:'government'}];

const issueQuestions={
  urban:'舊市區、車站與生活空間，真的變得更好用了嗎？',
  culture:'桃園有更多真正好用、讓人想去的公共與文化空間嗎？',
  economy:'企業與產業有成長，真的有帶動城市發展嗎？',
  care:'托育、長照與弱勢支持，需要時找得到嗎？',
  transport:'每天通勤、搭車與走路，有真的變方便嗎？',
  safety:'犯罪與詐騙風險，有真的變少嗎？',
  finance:'城市做更多建設的同時，財政撐得住嗎？',
  education:'孩子在哪裡長大，都能得到足夠的教育資源嗎？',
  environment:'城市成長的同時，空氣、水與生活環境有變好嗎？',
  health:'人口一直增加，醫療資源跟得上嗎？',
  housing:'房子與租屋，對一般家庭來說有比較負擔得起嗎？',
  labor:'桃園的工作機會與薪資，有跟著城市成長嗎？',
  government:'需要市府服務時，事情真的變得更好辦嗎？'
};

const qs=[
['每天通勤更方便','房子更負擔得起','醫療資源更充足','有更好的工作機會與薪資'],
['道路更安全','托育與長照更容易取得','學校與教育資源更好','詐騙與犯罪更少'],
['有更多好用的公園與公共空間','有更多文化活動與圖書館資源','空氣、水與生活環境更好','政府辦事情更方便'],
['舊市區與生活空間更好用','有更多企業與新產業投資','城市財政更穩健','偏遠地區也能得到照顧資源'],
['上下班時間更可預期','租屋與居住支持更完整','急重症醫療更充足','工作環境更安全'],
['城市開發不要只集中少數區域','公共空間真的有人使用','孩子不因居住地而有教育落差','污染與環境風險更低'],
['公共運輸更可靠','弱勢家庭更容易得到支持','警察與反詐能真正減少損失','市府服務不用一直跑現場'],
['新開發區要有完整生活機能','經濟成長能轉成更好的薪資','重大建設不要留下財務負擔','醫療資源能跟上人口成長']];

const map={
'每天通勤更方便':'transport','房子更負擔得起':'housing','醫療資源更充足':'health','有更好的工作機會與薪資':'labor',
'道路更安全':'transport','托育與長照更容易取得':'care','學校與教育資源更好':'education','詐騙與犯罪更少':'safety',
'有更多好用的公園與公共空間':'culture','有更多文化活動與圖書館資源':'culture','空氣、水與生活環境更好':'environment','政府辦事情更方便':'government',
'舊市區與生活空間更好用':'urban','有更多企業與新產業投資':'economy','城市財政更穩健':'finance','偏遠地區也能得到照顧資源':'care',
'上下班時間更可預期':'transport','租屋與居住支持更完整':'housing','急重症醫療更充足':'health','工作環境更安全':'labor',
'城市開發不要只集中少數區域':'urban','公共空間真的有人使用':'culture','孩子不因居住地而有教育落差':'education','污染與環境風險更低':'environment',
'公共運輸更可靠':'transport','弱勢家庭更容易得到支持':'care','警察與反詐能真正減少損失':'safety','市府服務不用一直跑現場':'government',
'新開發區要有完整生活機能':'urban','經濟成長能轉成更好的薪資':'economy','重大建設不要留下財務負擔':'finance','醫療資源能跟上人口成長':'health'};

const issueAppearances=qs.flat().reduce((acc,o)=>{const id=map[o];acc[id]=(acc[id]||0)+1;return acc;},{});

let state={qi:0,sel:qs.map(()=>[]),candidates:[],confirmed:[],finalTop:[],feel:0,feelings:{},responseId:null,started:false,finalSnapshotSent:false,researchBackground:{residency:'',district:'',submitted:false,skipped:false,viewed:false}};

