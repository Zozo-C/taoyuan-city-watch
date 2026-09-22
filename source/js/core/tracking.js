const routeMeta={
  home:{title:'桃園城市觀察｜首頁',group:'core'},
  quiz:{title:'我的桃園｜測驗',group:'quiz'},
  result:{title:'我的桃園｜結果',group:'quiz'},
  issues:{title:'13 類城市議題｜桃園城市觀察',group:'core'},
  dashboard:{title:'任期行動總覽｜桃園城市觀察',group:'core'},\n  'election-2026':{title:'2026 桃園市長候選人政見｜桃園城市觀察',group:'election'},
  investigations:{title:'延伸調查｜桃園城市觀察',group:'investigation'},
  'road-paving':{title:'選舉前真的比較常鋪路嗎？｜延伸調查',group:'investigation'},
  method:{title:'研究方法｜桃園城市觀察',group:'core'}
};
issues.forEach(x=>{routeMeta[x.route]={title:`${x.title}｜桃園城市觀察`,group:'research',issue_id:x.id};});
const feelingCodeMap={'明顯變好':'much_better','有一點變好':'slightly_better','差不多':'same','變差':'worse'};
const RESEARCH_CONTEXT_VERSION='v1';
const residencyOptions=[
  ['resident','是，目前居住在桃園'],
  ['active_connection','不是，但在桃園工作、就學或經常活動'],
  ['low_connection','不是，與桃園關聯較少'],
  ['prefer_not','不想回答']
];
const districtOptions=[
  ['taoyuan','桃園區'],['zhongli','中壢區'],['pingzhen','平鎮區'],['bade','八德區'],['yangmei','楊梅區'],
  ['luzhu','蘆竹區'],['daxi','大溪區'],['guishan','龜山區'],['dayuan','大園區'],['longtan','龍潭區'],
  ['xinwu','新屋區'],['guanyin','觀音區'],['fuxing','復興區'],['multi_area','跨區／不固定'],['prefer_not','不想回答']
];
const TRACKING_VERSION='ga-v1.3';
const QUIZ_VERSION='v1';
const CONTENT_VERSION='2026-09-v1';
const INVESTIGATION_ID='road_paving_2026';
let lastTrackedRoute=null;
let lastVirtualPageLocation=document.referrer||'';
let researchSectionObserver=null;
let researchSectionSeen=new Set();
let researchSectionRoute=null;
let investigationSectionObserver=null;
let investigationSectionSeen=new Set();

function makeResponseId(){
  if(window.crypto&&typeof window.crypto.randomUUID==='function') return window.crypto.randomUUID();
  return `r_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,12)}`;
}
function ensureResponseId(){
  if(!state.responseId) state.responseId=makeResponseId();
  return state.responseId;
}
function questionId(index){return `q${String(index+1).padStart(2,'0')}`;}
function optionId(questionIndex, option){
  const idx=qs[questionIndex].indexOf(option);
  return `${questionId(questionIndex)}_o${String(Math.max(idx,0)+1).padStart(2,'0')}`;
}
function trackEvent(name, params={}){
  if(typeof window.gtag==='function') window.gtag('event', name, {tracking_version:TRACKING_VERSION,content_version:CONTENT_VERSION,...params});
}
function trackQuizEvent(name, params={}){
  trackEvent(name,{response_id:ensureResponseId(),quiz_version:QUIZ_VERSION,...params});
}
function virtualPageLocation(route){
  const base=location.pathname.replace(/\/index\.html$/,'').replace(/\/$/,'');
  return `${location.origin}${base}/${route}${location.search||''}`;
}
function trackVirtualPage(route){
  if(lastTrackedRoute===route) return;
  const meta=routeMeta[route]||{title:'桃園城市觀察',group:'other'};
  const pageLocation=virtualPageLocation(route);
  const pageReferrer=lastVirtualPageLocation||document.referrer||'';
  lastTrackedRoute=route;
  trackEvent('page_view',{
    page_title:meta.title,
    page_location:pageLocation,
    page_referrer:pageReferrer,
    page_route:route,
    page_group:meta.group,
    ...(meta.issue_id?{issue_id:meta.issue_id}:{})
  });
  if(route==='road-paving'){
    trackEvent('investigation_view',{
      investigation_id:INVESTIGATION_ID,
      page_route:route,
      page_title:meta.title,
      page_referrer:pageReferrer
    });
  }
  if(meta.group==='research'){
    researchSectionRoute=route;
    researchSectionSeen=new Set();
    const params={issue_id:meta.issue_id,page_route:route,page_title:meta.title,page_referrer:pageReferrer};
    if(state.responseId) params.response_id=state.responseId;
    trackEvent('research_page_view',params);
  }else{
    researchSectionRoute=null;
    researchSectionSeen=new Set();
  }
  lastVirtualPageLocation=pageLocation;
}
function currentRoute(){return (location.hash||'#home').slice(1).split('/')[0];}
function currentRouteMeta(){return routeMeta[currentRoute()]||{title:'桃園城市觀察',group:'other'};}
function sectionLabel(el){
  const label=el.querySelector('.k-side-title,.k-main-title,.num,h2,h3');
  return (label?.textContent||el.id||'').replace(/\s+/g,' ').trim().slice(0,90);
}
function setupResearchSectionTracking(route){
  if(researchSectionObserver){researchSectionObserver.disconnect();researchSectionObserver=null;}
  const meta=routeMeta[route];
  if(!meta||meta.group!=='research') return;
  if(researchSectionRoute!==route){researchSectionRoute=route;researchSectionSeen=new Set();}
  const sections=[...document.querySelectorAll('#app .k-section[id],#app section[id]')];
  if(!sections.length||!('IntersectionObserver' in window)) return;
  researchSectionObserver=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting) return;
      const id=entry.target.id;
      if(!id||researchSectionSeen.has(id)) return;
      researchSectionSeen.add(id);
      const params={issue_id:meta.issue_id,page_route:route,section_id:id,section_label:sectionLabel(entry.target)};
      if(state.responseId) params.response_id=state.responseId;
      trackEvent('research_section_view',params);
    });
  },{root:null,rootMargin:'-18% 0px -68% 0px',threshold:0});
  sections.forEach(section=>researchSectionObserver.observe(section));
}
function emitQuizFinalSnapshot(){
  if(state.finalSnapshotSent) return;
  state.finalSnapshotSent=true;
  const responseId=ensureResponseId();
  state.sel.forEach((selected,qi)=>{
    selected.forEach(option=>{
      trackEvent('quiz_answer_final',{
        response_id:responseId,
        quiz_version:QUIZ_VERSION,
        question_id:questionId(qi),
        question_index:qi+1,
        option_id:optionId(qi,option),
        option_label:option,
        issue_id:map[option]||'unknown'
      });
    });
  });
  state.finalTop.forEach(x=>{
    trackEvent('quiz_priority_final',{
      response_id:responseId,
      quiz_version:QUIZ_VERSION,
      issue_id:x.id,
      issue_label:x.title,
      priority_set_size:state.finalTop.length
    });
  });
  state.finalTop.forEach(x=>{
    const feeling=state.feelings[x.id]||'未作答';
    trackEvent('quiz_feeling_final',{
      response_id:responseId,
      quiz_version:QUIZ_VERSION,
      issue_id:x.id,
      issue_label:x.title,
      feeling_code:feelingCodeMap[feeling]||'unanswered',
      feeling_label:feeling
    });
  });
  trackEvent('quiz_complete',{
    response_id:responseId,
    quiz_version:QUIZ_VERSION,
    issue_ids:state.finalTop.map(x=>x.id).join(','),
    issue_count:state.finalTop.length,
    selected_option_count:state.sel.reduce((sum,a)=>sum+a.length,0)
  });
}
