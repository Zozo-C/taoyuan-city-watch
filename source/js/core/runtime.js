function priorityTrail(currentRoute){
  if(!state.finalTop.length) return '';
  const issueRoutes = new Set(issues.map(x=>x.route));
  if(!issueRoutes.has(currentRoute)) return '';
  return `<div class="quiz-priority-trail"><div class="inner"><span class="quiz-priority-label">你的 3 個優先議題</span>${state.finalTop.map(x=>{const z=issues.find(v=>v.id===x.id);const current=z.route===currentRoute;return `<a class="quiz-priority-chip ${current?'current':''}" href="#${z.route}">${current?'<span class="check">✓</span>':''}${z.title}</a>`}).join('')}<a class="quiz-priority-back" href="#result">回測驗結果</a></div></div>`;
}



function teardownMobileScoreComparisons(){
  document.querySelectorAll('.mobile-score-compare').forEach(el=>el.remove());
  document.querySelectorAll('.has-mobile-score-compare').forEach(el=>el.classList.remove('has-mobile-score-compare'));
}

function setupMobileScoreComparison(route){
  const scoreSectionIds={urban:'urb-score',transport:'e-score',housing:'k-score',culture:'pub-score',health:'j-score',care:'d-score'};
  const sectionId=scoreSectionIds[route];
  if(!sectionId || !mobileResearchMql.matches) return;
  const section=document.getElementById(sectionId);
  if(!section || section.querySelector('.mobile-score-compare')) return;
  const source=section.querySelector('.k-score-table');
  if(!source) return;
  const cells=Array.from(source.children).filter(el=>el.classList.contains('k-cell'));
  if(cells.length<12 || cells.length%6!==0) return;

  const labels=cells.slice(0,6).map(el=>el.textContent.trim());
  const rows=[];
  for(let i=6;i<cells.length;i+=6){
    const rowCells=cells.slice(i,i+6);
    if(rowCells.length<6) continue;
    const termCell=rowCells[0];
    rows.push({
      name:(termCell.querySelector('strong')?.textContent||termCell.textContent).trim(),
      period:(termCell.querySelector('small')?.textContent||'').trim(),
      metrics:rowCells.slice(1).map((cell,idx)=>({
        label:labels[idx+1]||'',
        score:(cell.querySelector('strong')?.textContent||'—').trim(),
        copy:(cell.querySelector('small')?.textContent||'').trim()
      }))
    });
  }
  if(!rows.length) return;

  const shortName=name=>name
    .replace('鄭文燦第一任','鄭一')
    .replace('鄭文燦第二任','鄭二')
    .replace('張善政第一任','張一')
    .replace('吳志揚','吳');
  const cleanPeriod=(period,name)=>{
    let out=period.replace(/\s*[｜|]\s*鄭文燦\s*$/,'').replace(/\s*[｜|]\s*張善政[＊*]?\s*$/,'').replace(/\s*[｜|]\s*吳志揚\s*$/,'');
    return out.trim();
  };

  const root=document.createElement('div');
  root.className='mobile-score-compare';

  const title=document.createElement('div');
  title.className='mobile-score-compare-title';
  title.textContent='三任分數快速比較｜點分數看原因';
  root.appendChild(title);

  const summary=document.createElement('div');
  summary.className='mobile-score-summary';
  labels.forEach(label=>{
    const cell=document.createElement('div');
    cell.className='head';
    cell.textContent=label;
    summary.appendChild(cell);
  });

  const detail=document.createElement('div');
  detail.className='mobile-score-detail-panel';
  detail.id=`${sectionId}-score-detail`;
  detail.setAttribute('aria-live','polite');

  let selectedButton=null;
  const closeDetail=()=>{
    if(selectedButton){
      selectedButton.classList.remove('is-selected');
      selectedButton.setAttribute('aria-pressed','false');
    }
    selectedButton=null;
    detail.classList.remove('is-open');
    detail.replaceChildren();
  };

  const showDetail=(button,row,metric)=>{
    if(selectedButton===button){closeDetail();return;}
    if(selectedButton){
      selectedButton.classList.remove('is-selected');
      selectedButton.setAttribute('aria-pressed','false');
    }
    selectedButton=button;
    button.classList.add('is-selected');
    button.setAttribute('aria-pressed','true');

    const top=document.createElement('div');
    top.className='mobile-score-detail-kicker';
    const label=document.createElement('div');
    label.className='mobile-score-detail-label';
    label.textContent=metric.label;
    const score=document.createElement('div');
    score.className='mobile-score-detail-score';
    score.textContent=/^\d+(?:\.\d+)?$/.test(metric.score)?`${metric.score} 分`:metric.score;
    top.append(label,score);

    const meta=document.createElement('div');
    meta.className='mobile-score-detail-meta';
    const period=cleanPeriod(row.period,row.name);
    meta.textContent=period?`${row.name}｜${period}`:row.name;

    detail.replaceChildren(top,meta);
    if(metric.copy){
      const copy=document.createElement('div');
      copy.className='mobile-score-detail-copy';
      copy.textContent=metric.copy;
      detail.appendChild(copy);
    }
    detail.classList.add('is-open');
  };

  rows.forEach(row=>{
    const term=document.createElement('div');
    term.className='term';
    term.textContent=shortName(row.name);
    summary.appendChild(term);
    row.metrics.forEach(metric=>{
      const score=document.createElement('button');
      score.type='button';
      score.className='score';
      score.textContent=metric.score;
      score.setAttribute('aria-pressed','false');
      score.setAttribute('aria-controls',detail.id);
      score.setAttribute('aria-label',`${row.name}，${metric.label} ${metric.score}${/^\d+(?:\.\d+)?$/.test(metric.score)?' 分':''}，查看評分原因`);
      score.addEventListener('click',()=>showDetail(score,row,metric));
      summary.appendChild(score);
    });
  });
  root.append(summary,detail);

  source.insertAdjacentElement('beforebegin',root);
  section.classList.add('has-mobile-score-compare');
}

const MOBILE_RESEARCH_ROUTES=new Set(['urban','transport','housing','culture','health','care']);
const mobileResearchMql=window.matchMedia('(max-width: 640px)');

function teardownMobileResearchAccordions(){
  teardownMobileScoreComparisons();
  // Restore section DOM exactly to its desktop structure.
  document.querySelectorAll('.mobile-research-section').forEach(section=>{
    const wrap=section.querySelector(':scope > .k-wrap');
    const btn=wrap?.querySelector(':scope > .mobile-research-head');
    const body=wrap?.querySelector(':scope > .mobile-section-body');
    const head=btn?.querySelector(':scope > .k-section-head');
    if(wrap && btn && body && head){
      wrap.insertBefore(head,btn);
      const quickReadNote=body.querySelector(':scope > .j-quick-read-note[data-mobile-moved-into-body="true"]');
      if(quickReadNote){
        const headRight=head.querySelector(':scope > div:nth-child(2)');
        if(headRight){
          headRight.appendChild(quickReadNote);
          delete quickReadNote.dataset.mobileMovedIntoBody;
        }
      }
      while(body.firstChild) wrap.appendChild(body.firstChild);
      btn.remove();
      body.remove();
    }
    section.classList.remove('mobile-research-section','is-collapsed');
  });

  // Restore question cards exactly to their original desktop order.
  document.querySelectorAll('.mobile-question-accordion').forEach(card=>{
    const btn=card.querySelector(':scope > .mobile-question-head');
    const body=card.querySelector(':scope > .mobile-question-body');
    const titleWrap=btn?.querySelector(':scope > .mobile-question-title');
    if(btn && body && titleWrap){
      const titleNodes=Array.from(titleWrap.childNodes);
      titleNodes.forEach(n=>card.insertBefore(n,btn));
      while(body.firstChild) card.insertBefore(body.firstChild,btn);
      btn.remove();
      body.remove();
    }
    card.classList.remove('mobile-question-accordion','is-collapsed');
  });

  // Restore labels that were visually shortened only on mobile.
  document.querySelectorAll('[data-mobile-original-text]').forEach(el=>{
    el.textContent=el.dataset.mobileOriginalText;
    delete el.dataset.mobileOriginalText;
  });
}

function setupMobileResearchAccordions(route, anchor){
  if(!MOBILE_RESEARCH_ROUTES.has(route)) return;
  if(!mobileResearchMql.matches){
    teardownMobileResearchAccordions();
    return;
  }

  // Avoid duplicate transforms if viewport callbacks fire more than once.
  if(document.querySelector('.mobile-research-section, .mobile-question-accordion')) return;

  // V1.6.3: mobile-only duplicate-name cleanup is reversible on viewport widening.
  document.querySelectorAll('.k-period-card').forEach(card=>{
    const heading=card.querySelector(':scope > h3');
    const meta=card.querySelector(':scope > .muted');
    if(!heading || !meta) return;
    const names=['吳志揚','鄭文燦','張善政'];
    const repeated=names.find(name=>heading.textContent.includes(name));
    if(!repeated) return;
    meta.dataset.mobileOriginalText=meta.textContent;
    meta.textContent=meta.textContent.replace(new RegExp('｜'+repeated+'(?:＊)?$'),'');
  });
  document.querySelectorAll('.k-periods .k-period small').forEach(meta=>{
    meta.dataset.mobileOriginalText=meta.textContent;
    meta.textContent=meta.textContent.replace(/｜(?:吳志揚|鄭文燦|張善政)(?:＊)?$/,'');
  });

  const sectionConfig={
    urban:['urb-history','urb-aging','urb-public','urb-oldcity','urb-control','urb-period','urb-reading','urb-score','urb-sources'],
    transport:['e-long','e-control','e-period','e-feel','e-score','e-sources'],
    housing:['k-long','k-six','k-control','k-support','k-period','k-score','k-sources'],
    culture:['pub-park','pub-library','pub-culture','pub-life','pub-control','pub-period','pub-reading','pub-score','pub-sources'],
    health:['j-term-quick','j-prevention','j-long','j-gap','j-hospitals','j-control','j-period','j-reading','j-score','j-sources'],
    care:['d-term-quick','d-childcare','d-family-support','d-protection','d-early','d-longcare','d-control','d-period','d-reading','d-score','d-sources']
  };
  const questionConfig={urban:'#urb-q .urb-card',transport:'#e-life .k-period-card',housing:'#k-q .k-period-card',culture:'#pub-q .pub-card',health:'#j-life .j-life-card',care:'#d-life .d-life-card'};

  const setSectionState=(section,open,emit=false)=>{
    section.classList.toggle('is-collapsed',!open);
    const btn=section.querySelector(':scope > .k-wrap > .mobile-research-head');
    if(btn) btn.setAttribute('aria-expanded',open?'true':'false');
    if(open && emit){
      const meta=currentRouteMeta();
      trackEvent('research_section_expand',{page_route:route,...(meta.issue_id?{issue_id:meta.issue_id}:{}),section_id:section.id});
    }
  };

  (sectionConfig[route]||[]).forEach((id,index)=>{
    const section=document.getElementById(id);
    if(!section) return;
    const wrap=section.querySelector(':scope > .k-wrap');
    const head=wrap?.querySelector(':scope > .k-section-head');
    if(!wrap || !head) return;
    section.classList.add('mobile-research-section');

    const body=document.createElement('div');
    body.className='mobile-section-body';
    body.id=`${id}-mobile-body`;
    let node=head.nextSibling;
    const toMove=[];
    while(node){toMove.push(node);node=node.nextSibling;}
    toMove.forEach(n=>body.appendChild(n));

    // J quick summary: keep the short section title visible, but collapse the reading note with the details on mobile.
    if(id==='j-term-quick' || id==='d-term-quick'){
      const quickReadNote=head.querySelector(id==='j-term-quick'?'.j-quick-read-note':'.d-quick-read-note');
      if(quickReadNote){
        quickReadNote.dataset.mobileMovedIntoBody='true';
        body.prepend(quickReadNote);
      }
    }

    const btn=document.createElement('button');
    btn.type='button';
    btn.className='mobile-research-head';
    btn.setAttribute('aria-expanded','false');
    btn.setAttribute('aria-controls',body.id);
    btn.setAttribute('aria-label','展開或收合本區資料');
    head.remove();
    btn.appendChild(head);
    const chevron=document.createElement('span');
    chevron.className='mobile-chevron';
    chevron.setAttribute('aria-hidden','true');
    btn.appendChild(chevron);
    btn.addEventListener('click',()=>setSectionState(section,section.classList.contains('is-collapsed'),true));
    wrap.prepend(btn);
    wrap.appendChild(body);
    setSectionState(section,false,false);
  });

  document.querySelectorAll(questionConfig[route]).forEach((card,index)=>{
    const kicker=card.querySelector(':scope > .k-kicker');
    const title=card.querySelector(':scope > .q, :scope > .role');
    if(!title) return;
    card.classList.add('mobile-question-accordion');

    const btn=document.createElement('button');
    btn.type='button';
    btn.className='mobile-question-head';
    const body=document.createElement('div');
    body.className='mobile-question-body';
    body.id=`${card.id||`${route}-q${index+1}`}-mobile-body`;
    btn.setAttribute('aria-expanded','false');
    btn.setAttribute('aria-controls',body.id);
    btn.setAttribute('aria-label','展開或收合答案與資料');

    const titleWrap=document.createElement('div');
    titleWrap.className='mobile-question-title';
    if(kicker) titleWrap.appendChild(kicker);
    titleWrap.appendChild(title);
    btn.appendChild(titleWrap);
    const chevron=document.createElement('span');
    chevron.className='mobile-chevron';
    chevron.setAttribute('aria-hidden','true');
    btn.appendChild(chevron);

    Array.from(card.childNodes).forEach(n=>body.appendChild(n));
    card.appendChild(btn);
    card.appendChild(body);

    const setQuestionState=(open,emit=false)=>{
      card.classList.toggle('is-collapsed',!open);
      btn.setAttribute('aria-expanded',open?'true':'false');
      if(open && emit){
        const meta=currentRouteMeta();
        trackEvent('research_question_expand',{page_route:route,...(meta.issue_id?{issue_id:meta.issue_id}:{}),question_id:card.id||`${route}-q${index+1}`});
      }
    };
    btn.addEventListener('click',()=>setQuestionState(card.classList.contains('is-collapsed'),true));
    setQuestionState(false,false);
  });

  setupMobileScoreComparison(route);

  if(anchor){
    const target=document.getElementById(anchor);
    if(target){
      const section=target.classList.contains('mobile-research-section')?target:target.closest('.mobile-research-section');
      if(section)setSectionState(section,true,false);
      const card=target.classList.contains('mobile-question-accordion')?target:target.closest('.mobile-question-accordion');
      if(card){
        card.classList.remove('is-collapsed');
        const btn=card.querySelector(':scope > .mobile-question-head');
        if(btn) btn.setAttribute('aria-expanded','true');
      }
    }
  }
}

// Keep the layout truly responsive when a browser is resized across the mobile breakpoint.
// No rerender/page_view is triggered: only the accordion DOM is mounted/unmounted.
mobileResearchMql.addEventListener('change',()=>{
  const raw=(location.hash||'#home').slice(1);
  const parts=raw.split('/');
  const route=parts[0];
  const anchor=parts[1]||null;
  if(!MOBILE_RESEARCH_ROUTES.has(route)) return;
  if(mobileResearchMql.matches){
    setupMobileResearchAccordions(route,anchor);
  }else{
    teardownMobileResearchAccordions();
  }
});

mobileResearchMql.addEventListener('change',()=>{
  const raw=(location.hash||'#home').slice(1);
  const parts=raw.split('/');
  const route=parts[0];
  const anchor=parts[1]||null;
  if(route!=='road-paving') return;
  if(mobileResearchMql.matches) setupInvestigationMobileAccordions(route,anchor);
  else teardownInvestigationMobileAccordions();
});


function setupDashboardMobileAccordions(route){
  if(route!=='dashboard') return;
  document.querySelectorAll('[data-dashboard-accordion]').forEach(acc=>{
    const btn=acc.querySelector(':scope > .dash-mobile-acc-head');
    if(!btn || btn.dataset.bound==='true') return;
    btn.dataset.bound='true';
    btn.addEventListener('click',()=>{
      const open=!acc.classList.contains('is-open');
      acc.classList.toggle('is-open',open);
      btn.setAttribute('aria-expanded',open?'true':'false');
    });
  });
  document.querySelectorAll('[data-term-jump]').forEach(card=>{
    if(card.dataset.bound==='true') return;
    card.dataset.bound='true';
    card.addEventListener('click',()=>{
      const target=document.getElementById(card.dataset.termJump);
      if(!target) return;
      if(target.tagName==='DETAILS') target.open=true;
      target.scrollIntoView({behavior:'smooth',block:'start'});
    });
  });
  document.querySelectorAll('[data-mobile-matrix]').forEach(matrix=>{
    matrix.querySelectorAll('[data-matrix-term]').forEach(tab=>{
      if(tab.dataset.bound==='true') return;
      tab.dataset.bound='true';
      tab.addEventListener('click',()=>{
        const index=tab.dataset.matrixTerm;
        matrix.querySelectorAll('[data-matrix-term]').forEach(other=>{
          const active=other.dataset.matrixTerm===index;
          other.classList.toggle('is-active',active);
          other.setAttribute('aria-selected',active?'true':'false');
        });
        matrix.querySelectorAll('[data-matrix-panel]').forEach(panel=>{
          panel.classList.toggle('is-active',panel.dataset.matrixPanel===index);
        });
      });
    });
  });
}



const roadHeatmapPositions={
  dayuan:{x:44,y:13}, luzhu:{x:60,y:15}, guishan:{x:75,y:24}, taoyuan:{x:64,y:31}, bade:{x:65,y:42},
  zhongli:{x:47,y:32}, pingzhen:{x:48,y:46}, yangmei:{x:31,y:49}, longtan:{x:47,y:60}, daxi:{x:64,y:57},
  guanyin:{x:27,y:23}, xinwu:{x:20,y:38}, fuxing:{x:70,y:78}
};

const roadDistrictDefinitions={
  dayuan:{name:'大園區'}, luzhu:{name:'蘆竹區'}, guishan:{name:'龜山區'}, taoyuan:{name:'桃園區'}, bade:{name:'八德區'},
  zhongli:{name:'中壢區'}, pingzhen:{name:'平鎮區'}, yangmei:{name:'楊梅區'}, longtan:{name:'龍潭區'}, daxi:{name:'大溪區'},
  guanyin:{name:'觀音區'}, xinwu:{name:'新屋區'}, fuxing:{name:'復興區'}
};
const roadDistrictIdByName=Object.fromEntries(Object.entries(roadDistrictDefinitions).map(([id,d])=>[d.name,id]));
const roadOfficialTypeKey={'道路工程通報':'road','一般案件':'general','搶修案件':'emergency'};

let roadRecords=[];
let roadDataMeta={};
let roadDataReady=false;
let roadDataError='';
let roadSixMonthCounts=Object.fromEntries(Object.keys(roadDistrictDefinitions).map(id=>[id,0]));
let roadSixMonthTotal=0;
let roadHeatThresholds={q1:0,q2:0,q3:0};
let roadHeatmapState={type:'all',selected:'city'};

function roadQuantile(sorted,q){
  if(!sorted.length)return 0;
  const pos=(sorted.length-1)*q;
  const base=Math.floor(pos),rest=pos-base;
  return sorted[base+1]!==undefined?sorted[base]+rest*(sorted[base+1]-sorted[base]):sorted[base];
}
function recalcRoadStats(){
  roadSixMonthCounts=Object.fromEntries(Object.keys(roadDistrictDefinitions).map(id=>[id,0]));
  roadRecords.forEach(r=>{
    const id=roadDistrictIdByName[r.district];
    if(id) roadSixMonthCounts[id]=(roadSixMonthCounts[id]||0)+1;
  });
  roadSixMonthTotal=roadRecords.length;
  const sorted=Object.values(roadSixMonthCounts).slice().sort((a,b)=>a-b);
  roadHeatThresholds={q1:roadQuantile(sorted,.25),q2:roadQuantile(sorted,.5),q3:roadQuantile(sorted,.75)};
}
function hydrateRoadMeta(){
  document.querySelectorAll('[data-road-total]').forEach(el=>el.textContent=roadSixMonthTotal);
  const covered=Object.values(roadSixMonthCounts).filter(n=>n>0).length;
  document.querySelectorAll('[data-road-covered]').forEach(el=>el.textContent=covered);
  const snap=roadDataMeta.snapshot_date||'2026-09-13';
  document.querySelectorAll('[data-road-snapshot]').forEach(el=>el.textContent=snap.replaceAll('-','/'));
}
function escapeRoadHtml(value){
  return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[ch]));
}
function roadTypeKey(record){return roadOfficialTypeKey[record.official_type]||'general'}
function roadTypeLabel(record){return record.official_type||'未標示'}
function roadTypeCounts(records){
  return records.reduce((acc,r)=>{const k=roadTypeKey(r);acc[k]=(acc[k]||0)+1;return acc},{road:0,general:0,emergency:0});
}
function roadDistrictRecords(id){
  const name=roadDistrictDefinitions[id]?.name;
  return roadRecords.filter(r=>r.district===name);
}
function filteredRoadRecords(id){
  const source=id==='city'?roadRecords:roadDistrictRecords(id);
  return source.filter(r=>roadHeatmapState.type==='all'||roadTypeKey(r)===roadHeatmapState.type);
}
function heatPalette(level){
  if(level>=4) return {core:'rgba(122,61,240,.82)',mid:'rgba(176,94,255,.56)',ring:'rgba(176,94,255,0)'};
  if(level===3) return {core:'rgba(242,85,90,.82)',mid:'rgba(255,124,104,.56)',ring:'rgba(255,124,104,0)'};
  if(level===2) return {core:'rgba(255,159,67,.82)',mid:'rgba(255,191,92,.56)',ring:'rgba(255,191,92,0)'};
  if(level===1) return {core:'rgba(248,228,92,.84)',mid:'rgba(255,212,94,.55)',ring:'rgba(255,212,94,0)'};
  return {core:'rgba(126,217,87,.28)',mid:'rgba(173,232,120,.12)',ring:'rgba(173,232,120,0)'};
}
function levelFromCount(n){
  if(n<=0)return 0;
  if(n>roadHeatThresholds.q3)return 4;
  if(n>roadHeatThresholds.q2)return 3;
  if(n>roadHeatThresholds.q1)return 2;
  return 1;
}
function roadDistrictArray(){
  return Object.entries(roadDistrictDefinitions).map(([id,d])=>({id,name:d.name,...roadHeatmapPositions[id]}));
}
function renderRoadHeatmap(){
  const mount=document.getElementById('heat-spots');if(!mount)return;
  if(!roadDataReady){
    mount.innerHTML='';
    return;
  }
  mount.innerHTML=roadDistrictArray().map(d=>{
    const n=roadSixMonthCounts[d.id]||0;
    const p=heatPalette(levelFromCount(n));
    return `<button class="heat-spot ${n===0?'no-heat':''} ${roadHeatmapState.selected===d.id?'is-selected':''}" style="left:${d.x}%;top:${d.y}%;--heat-core:${p.core};--heat-mid:${p.mid};--heat-ring:${p.ring}" data-heat-district="${d.id}" aria-label="${escapeRoadHtml(d.name)}，9月13日施工中快照 ${n} 筆"><span class="heat-label">${escapeRoadHtml(d.name)}<b>${n}</b></span></button>`;
  }).join('');
  mount.querySelectorAll('[data-heat-district]').forEach(btn=>btn.addEventListener('click',()=>{
    const districtId=btn.dataset.heatDistrict;
    roadHeatmapState.selected=districtId;
    trackEvent('road_map_district_click',{
      investigation_id:INVESTIGATION_ID,page_route:'road-paving',
      district_id:districtId,district_name:roadDistrictDefinitions[districtId]?.name||'',
      filter_type:roadHeatmapState.type,event_count:roadSixMonthCounts[districtId]||0,
      representative_event_count:filteredRoadRecords(districtId).length
    });
    renderRoadHeatmap();updateHeatSide();
  }));
}
function roadRecordHtml(r,index=0){
  const key=roadTypeKey(r);
  const typeLabel=escapeRoadHtml(roadTypeLabel(r));
  const status=r.analysis_status||'待確認';
  const statusClass=status==='排除'?'exclude':'';
  const source=escapeRoadHtml(r.source_url||roadDataMeta.source_url||'#');
  return `<div class="current-event">
    <div class="current-event-top">
      <strong>${escapeRoadHtml(r.location)}</strong>
      <span class="etype ${key}">${typeLabel}</span>
    </div>
    <small>${escapeRoadHtml(r.start_date)} ～ ${escapeRoadHtml(r.end_date)}</small>
    <span class="analysis-tag ${statusClass}">後續分析：${escapeRoadHtml(status)}</span>
    <small>${escapeRoadHtml(r.analysis_note||'尚未完成工程性質查核。')}</small>
    <a class="heat-source-link" href="${source}" target="_blank" rel="noopener noreferrer">查看公開資料來源 ↗</a>
  </div>`;
}
function roadListAccordion(records){
  if(!records.length)return '<div class="heat-loading">這個篩選條件下沒有案件。</div>';
  return `<details class="road-list-accordion">
    <summary>查看是哪些路段</summary>
    <div class="road-list-accordion-body">${records.map((r,i)=>roadRecordHtml(r,i)).join('')}</div>
  </details>`;
}
function updateHeatSide(){
  const title=document.getElementById('heat-side-title'),read=document.getElementById('heat-side-read'),stateBox=document.getElementById('heat-data-state'),list=document.getElementById('heat-case-list');
  const mAll=document.getElementById('heat-metric-all'),mRoad=document.getElementById('heat-metric-paving'),mGen=document.getElementById('heat-metric-utility'),mJudge=document.getElementById('heat-metric-restoration');
  const lAll=document.getElementById('heat-label-all'),lRoad=document.getElementById('heat-label-paving'),lGen=document.getElementById('heat-label-utility'),lJudge=document.getElementById('heat-label-restoration');
  if(!title||!read||!stateBox||!list)return;

  if(!roadDataReady){
    read.textContent=roadDataError?'資料載入失敗':'正在載入道路施工資料…';
    stateBox.innerHTML=roadDataError
      ? `<strong>roadworks.json 無法載入。</strong><br>${escapeRoadHtml(roadDataError)}<br>請用 Vercel Preview 或本機 HTTP server 開啟；直接雙擊 index.html 可能會被瀏覽器阻擋 JSON 讀取。`
      : '<strong>資料讀取中。</strong><br>行政區總數與案件清單會由同一份道路施工資料自動計算。';
    list.innerHTML='<div class="heat-loading">等待資料檔…</div>';
    return;
  }

  const snapshot=(roadDataMeta.snapshot_date||'2026-09-13').replaceAll('-','/');
  const covered=Object.values(roadSixMonthCounts).filter(n=>n>0).length;

  if(roadHeatmapState.selected==='city'){
    const shown=filteredRoadRecords('city');
    const tc=roadTypeCounts(roadRecords);
    title.textContent='桃園全市';
    read.textContent=`${snapshot} 施工中快照｜${roadSixMonthTotal} 筆`;
    stateBox.innerHTML=`<strong>共 ${roadSixMonthTotal} 筆，分布在 ${covered} 個行政區。</strong><br>官方分類：一般案件 ${tc.general} 筆、道路工程通報 ${tc.road} 筆、搶修案件 ${tc.emergency} 筆。這只是公告分類，不代表道路工程通報就是鋪路，也不代表與選舉有關。`;
    lAll.textContent='總筆數';lRoad.textContent='有紀錄行政區';lGen.textContent='資料快照';lJudge.textContent='目前顯示';
    mAll.textContent=roadSixMonthTotal+' 筆';mRoad.textContent=covered+' / 13 區';mGen.textContent=snapshot;mJudge.textContent=shown.length+' 筆';
    const sorted=roadDistrictArray().map(d=>({name:d.name,n:roadSixMonthCounts[d.id]||0})).sort((a,b)=>b.n-a.n);
    list.innerHTML='<div class="heat-empty-state">各行政區的件數已經標在左側地圖上。<br>請點一個行政區，再查看這區有哪些施工路段。</div>';
  }else{
    const id=roadHeatmapState.selected;
    const name=roadDistrictDefinitions[id]?.name||'';
    const all=roadDistrictRecords(id);
    const shown=filteredRoadRecords(id);
    const tc=roadTypeCounts(all);
    title.textContent=name;
    read.textContent=`${snapshot} 施工中快照｜${all.length} 筆`;
    stateBox.innerHTML=`<strong>${name}共有 ${all.length} 筆施工中事件。</strong><br>其中官方分類：一般案件 ${tc.general} 筆、道路工程通報 ${tc.road} 筆、搶修 ${tc.emergency} 筆。下方目前顯示 ${shown.length} / ${all.length} 筆。分類名稱不等於工程性質，也不能直接判斷是否與選舉有關。`;
    lAll.textContent='該區總數';lRoad.textContent='道路工程通報';lGen.textContent='一般案件';lJudge.textContent='目前顯示';
    mAll.textContent=all.length+' 筆';mRoad.textContent=tc.road+' 筆';mGen.textContent=tc.general+' 筆';mJudge.textContent=shown.length+' / '+all.length;
    list.innerHTML=roadListAccordion(shown);
  }

  const legend=document.getElementById('heat-legend');
  if(legend){
    const zero=roadDistrictArray().filter(d=>(roadSixMonthCounts[d.id]||0)===0).map(d=>d.name);
    legend.lastElementChild?.remove?.();
    if(zero.length){
      const span=document.createElement('span');
      span.textContent=`｜本次快照 0 筆：${zero.join('、')}`;
      legend.appendChild(span);
    }
  }
}
async function loadRoadworksData(){
  if(roadDataReady){renderRoadHeatmap();updateHeatSide();return;}
  roadDataError='';updateHeatSide();
  try{
    let payload=window.__ROADWORKS_PREVIEW__||null;
    if(!payload){
      const res=await fetch('./roadworks.json',{cache:'no-store'});
      if(!res.ok)throw new Error(`HTTP ${res.status}`);
      payload=await res.json();
    }
    if(!payload||!Array.isArray(payload.records))throw new Error('資料格式不正確');
    roadRecords=payload.records;
    roadDataMeta=payload.meta||{};
    recalcRoadStats();hydrateRoadMeta();
    roadDataReady=true;
    renderRoadHeatmap();updateHeatSide();
  }catch(err){
    roadDataError=err?.message||String(err);
    roadDataReady=false;updateHeatSide();
    console.error('roadworks data load failed',err);
  }
}
function initRoadHeatmap(){
  const mount=document.getElementById('heat-spots');if(!mount)return;
  document.querySelectorAll('[data-heat-type] .heat-chip').forEach(btn=>{
    if(btn.dataset.bound==='true')return;
    btn.dataset.bound='true';
    btn.addEventListener('click',()=>{
      document.querySelectorAll('[data-heat-type] .heat-chip').forEach(x=>x.classList.toggle('is-active',x===btn));
      roadHeatmapState.type=btn.dataset.heatTypeValue;
      trackEvent('road_map_filter_change',{
        investigation_id:INVESTIGATION_ID,page_route:'road-paving',
        filter_type:roadHeatmapState.type,filter_label:btn.textContent.trim(),
        selected_district:roadHeatmapState.selected
      });
      renderRoadHeatmap();updateHeatSide();
    });
  });
  roadHeatmapState.selected='city';
  loadRoadworksData();
}


function teardownInvestigationMobileAccordions(){
  document.querySelectorAll('body[data-route="road-paving"] .inv-section[data-inv-mobile-accordion]').forEach(section=>{
    const head=section.querySelector(':scope > .inv-mobile-acc-head');
    const body=section.querySelector(':scope > .inv-mobile-acc-body');
    if(head) head.remove();
    if(body){while(body.firstChild)section.appendChild(body.firstChild);body.remove();}
    section.classList.remove('is-collapsed');
  });
}

function setupInvestigationSummaryDetailToggles(route){
  if(route!=='road-paving') return;
  document.querySelectorAll('body[data-route="road-paving"] .summary-detail-card').forEach(card=>{
    const btn=card.querySelector('.summary-detail-toggle');
    if(!btn || btn.dataset.bound==='true') return;
    btn.dataset.bound='true';
    const setState=(open)=>{card.classList.toggle('is-open',open);btn.setAttribute('aria-expanded',open?'true':'false');btn.setAttribute('aria-label',open?'收起說明':'展開說明')};
    setState(false);
    btn.addEventListener('click',()=>{
      const open=!card.classList.contains('is-open');
      setState(open);
      trackEvent('investigation_detail_toggle',{
        investigation_id:INVESTIGATION_ID,
        page_route:'road-paving',
        detail_type:'summary_explanation',
        detail_label:(card.querySelector('.mark')?.textContent||'').trim(),
        action:open?'expand':'collapse'
      });
    });
  });
}

function setupInvestigationMobileAccordions(route,anchor){
  if(route!=='road-paving') return;
  if(!mobileResearchMql.matches){teardownInvestigationMobileAccordions();return;}
  document.querySelectorAll('body[data-route="road-paving"] .inv-section[data-inv-mobile-accordion]').forEach((section,index)=>{
    if(section.querySelector(':scope > .inv-mobile-acc-head')) return;
    const body=document.createElement('div');
    body.className='inv-mobile-acc-body';
    body.id=`road-investigation-mobile-${index+1}`;
    Array.from(section.childNodes).forEach(n=>body.appendChild(n));
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='inv-mobile-acc-head';
    btn.setAttribute('aria-expanded','false');
    btn.setAttribute('aria-controls',body.id);
    btn.setAttribute('aria-label','展開或收合本區資料');
    const kicker=document.createElement('span');
    kicker.className='inv-mobile-acc-kicker';
    kicker.textContent=section.dataset.mobileKicker||'延伸調查';
    const title=document.createElement('span');
    title.className='inv-mobile-acc-title';
    title.textContent=section.dataset.mobileTitle||'查看內容';
    const chevron=document.createElement('span');
    chevron.className='mobile-chevron';
    chevron.setAttribute('aria-hidden','true');
    btn.append(kicker,title,chevron);
    const setState=(open)=>{section.classList.toggle('is-collapsed',!open);btn.setAttribute('aria-expanded',open?'true':'false')};
    btn.addEventListener('click',()=>{
      const open=section.classList.contains('is-collapsed');
      setState(open);
      trackEvent('investigation_detail_toggle',{
        investigation_id:INVESTIGATION_ID,
        page_route:'road-paving',
        detail_type:'section_accordion',
        section_id:section.id||body.id,
        section_label:section.dataset.mobileTitle||'',
        action:open?'expand':'collapse'
      });
    });
    section.appendChild(btn);section.appendChild(body);setState(false);
    if(anchor && section.id===anchor)setState(true);
  });
}


function expandInvestigationTargetIfNeeded(target){
  if(!target || !mobileResearchMql.matches) return;
  const head=target.querySelector(':scope > .inv-mobile-acc-head');
  if(head && target.classList.contains('is-collapsed')) head.click();
}

function investigationStickyOffset(){
  const header=document.querySelector('.site-header');
  const subnav=document.querySelector('.inv-investigation-subnav');
  return {
    headerH:header?header.getBoundingClientRect().height:0,
    navH:subnav?subnav.getBoundingClientRect().height:0,
    subnav
  };
}

function scrollToInvestigationAnchor(id,behavior='smooth'){
  const target=document.getElementById(id);
  if(!target) return;
  expandInvestigationTargetIfNeeded(target);

  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    const {headerH,navH,subnav}=investigationStickyOffset();
    const gap=10;
    const targetTop=target.getBoundingClientRect().top+window.scrollY;
    const subnavTop=subnav?subnav.getBoundingClientRect().top+window.scrollY:0;
    // 目標一定在段落導覽下方。最終位置至少要讓 subnav 真正進入 sticky 狀態；
    // 否則第一個 section（快速結論）會停在 sticky 臨界點之前，看起來像跳錯位置。
    const stickyStart=Math.max(0,subnavTop-headerH);
    const targetAligned=Math.max(0,targetTop-headerH-navH-gap);
    const top=Math.max(stickyStart,targetAligned);
    window.scrollTo({top,behavior});
  }));
}

function setupInvestigationSubnav(route,anchor){
  if(route!=='road-paving') return;
  const nav=[...document.querySelectorAll('[data-inv-nav]')];
  if(!nav.length) return;
  const ids=nav.map(a=>a.dataset.invNav);
  const navInner=document.querySelector('.inv-investigation-subnav .inner');

  const centerTab=(active,behavior='smooth')=>{
    if(!active||!navInner) return;
    const left=active.offsetLeft-(navInner.clientWidth-active.offsetWidth)/2;
    navInner.scrollTo({left:Math.max(0,left),behavior});
  };
  const activate=(id,center=false)=>{
    nav.forEach(a=>a.classList.toggle('is-active',a.dataset.invNav===id));
    if(center){
      const active=nav.find(a=>a.dataset.invNav===id);
      centerTab(active);
    }
  };

  nav.forEach(a=>{
    a.addEventListener('click',e=>{
      e.preventDefault();
      const id=a.dataset.invNav;
      const target=document.getElementById(id);
      if(!target) return;
      trackEvent('investigation_tab_click',{
        investigation_id:INVESTIGATION_ID,
        page_route:'road-paving',
        tab_id:id,
        tab_label:a.textContent.trim()
      });
      activate(id,true);
      expandInvestigationTargetIfNeeded(target);
      // 只更新網址，不觸發 hashchange → 避免整頁重 render 後高度再次改變。
      history.replaceState(null,'',`#road-paving/${id}`);
      scrollToInvestigationAnchor(id,'smooth');
    });
  });

  activate(ids.includes(anchor)?anchor:'inv-summary',true);
  if(!('IntersectionObserver' in window)) return;
  const sections=ids.map(id=>document.getElementById(id)).filter(Boolean);
  const observer=new IntersectionObserver(entries=>{
    const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top);
    if(visible.length) activate(visible[0].target.id,true);
  },{rootMargin:'-24% 0px -66% 0px',threshold:[0,.01]});
  sections.forEach(s=>observer.observe(s));
}


function setupInvestigationSectionTracking(route){
  if(investigationSectionObserver){investigationSectionObserver.disconnect();investigationSectionObserver=null;}
  if(route!=='road-paving'){investigationSectionSeen=new Set();return;}
  investigationSectionSeen=new Set();
  const nav=[...document.querySelectorAll('[data-inv-nav]')];
  if(!nav.length)return;
  const labelById=new Map(nav.map(a=>[a.dataset.invNav,a.textContent.trim()]));
  const sections=nav.map(a=>document.getElementById(a.dataset.invNav)).filter(Boolean);
  const markSeen=(section)=>{
    const id=section.id;
    if(!id||investigationSectionSeen.has(id))return;
    investigationSectionSeen.add(id);
    trackEvent('investigation_section_view',{
      investigation_id:INVESTIGATION_ID,
      page_route:'road-paving',
      section_id:id,
      section_label:labelById.get(id)||''
    });
  };
  if(!('IntersectionObserver' in window)){
    if(sections[0])markSeen(sections[0]);
    return;
  }
  investigationSectionObserver=new IntersectionObserver(entries=>{
    entries.filter(e=>e.isIntersecting).forEach(e=>markSeen(e.target));
  },{rootMargin:'-12% 0px -58% 0px',threshold:[0,.01,.2]});
  sections.forEach(section=>investigationSectionObserver.observe(section));
}


function setupMobileCoreAnswerBullets(){
  document.querySelectorAll('.k-answer > strong').forEach(answer=>{
    if(answer.dataset.mobileBullets==='ready') return;
    const raw=(answer.textContent||'').replace(/\s+/g,' ').trim();
    if(!raw) return;
    const items=raw.split(/[。；]/).map(s=>s.trim()).filter(Boolean);
    if(items.length<2) return;
    const list=document.createElement('ul');
    list.className='k-answer-mobile-list';
    list.setAttribute('aria-label','核心答案重點');
    items.forEach(item=>{
      const li=document.createElement('li');
      li.textContent=item;
      list.appendChild(li);
    });
    answer.dataset.mobileBullets='ready';
    answer.insertAdjacentElement('afterend',list);
  });
}

function render(){
const raw=(location.hash||'#home').slice(1);
const parts=raw.split('/');
const r=parts[0];
const anchor=parts[1]||null;
document.body.dataset.route=r;
if(r==='quiz'&&!state.started){state.started=true;trackQuizEvent('quiz_start');}
trackVirtualPage(r);
let v;
if(r==='home')v=home();else if(r==='quiz')v=quiz();else if(r==='result')v=result();else if(r==='issues')v=issueGrid();else if(r==='dashboard')v=dashboard();else if(r==='election-2026')v=election2026();else if(r==='investigations')v=investigations();else if(r==='road-paving')v=roadPavingInvestigation();else if(r==='method')v=method();else if(r==='transport')v=transport();else if(r==='housing')v=housing();else if(r==='health')v=health();else if(r==='care')v=care();else if(r==='safety')v=safety();else if(r==='education')v=education();else if(r==='environment')v=environment();else if(r==='finance')v=finance();else if(r==='labor')v=labor();else if(r==='economy')v=economy();else if(r==='urban')v=urban();else if(r==='culture')v=culture();else if(r==='government')v=government();else v=home();
const trail=priorityTrail(r);
document.body.dataset.quizContext=trail?'true':'false';
document.getElementById('app').innerHTML=trail+v;
setupMobileCoreAnswerBullets();
if(window.lucide) lucide.createIcons({attrs:{'aria-hidden':'true'}});
bind();
initRoadHeatmap();
setupInvestigationSubnav(r,anchor);
setupInvestigationMobileAccordions(r,anchor);
setupInvestigationSummaryDetailToggles(r);
setupInvestigationSectionTracking(r);
setupMobileResearchAccordions(r,anchor);
setupDashboardMobileAccordions(r);
if(r==='election-2026') setupElection2026Page();
setupResearchSectionTracking(r);
if(anchor){
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    if(r==='road-paving') scrollToInvestigationAnchor(anchor,'smooth');
    else{
      const target=document.getElementById(anchor);
      if(target) target.scrollIntoView({behavior:'smooth',block:'start'});
    }
  }));
}else{
  window.scrollTo(0,0);
}
}
function bind(){
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>location.hash=b.dataset.go);
document.querySelectorAll('[data-option]').forEach(b=>b.onclick=()=>{let a=state.sel[state.qi],o=b.dataset.option;if(a.includes(o))a.splice(a.indexOf(o),1);else if(a.length<2)a.push(o);clearQuizDerived();render()});
const n=document.querySelector('[data-qnext]');if(n)n.onclick=()=>{const selected=state.sel[state.qi];trackQuizEvent('quiz_question_submit',{question_id:questionId(state.qi),question_index:state.qi+1,selected_count:selected.length,selected_option_ids:selected.map(o=>optionId(state.qi,o)).join(','),selected_issue_ids:[...new Set(selected.map(o=>map[o]).filter(Boolean))].join(',')});if(state.qi===qs.length-1){trackQuizEvent('quiz_stage1_complete',{question_count:qs.length,selected_option_count:state.sel.reduce((sum,a)=>sum+a.length,0)});}state.qi++;render()};
const p=document.querySelector('[data-qback]');if(p)p.onclick=()=>{if(state.qi>0)state.qi--;render()};
document.querySelectorAll('[data-candidate]').forEach(b=>b.onclick=()=>{const id=b.dataset.candidate;const needed=Math.min(3,state.candidates.length);if(state.confirmed.includes(id))state.confirmed=state.confirmed.filter(x=>x!==id);else if(state.confirmed.length<needed)state.confirmed=[...state.confirmed,id];state.finalTop=[];render()});
const cb=document.querySelector('[data-confirm-back]');if(cb)cb.onclick=()=>{state.qi=Math.max(qs.length-1,0);state.confirmed=[];state.finalTop=[];state.feel=0;state.feelings={};render()};
const cn=document.querySelector('[data-confirm-next]');if(cn)cn.onclick=()=>{buildFinalTop();trackQuizEvent('quiz_priority_selected',{issue_ids:state.finalTop.map(x=>x.id).join(','),issue_count:state.finalTop.length});state.feel=0;render()};
document.querySelectorAll('[data-feel]').forEach(b=>b.onclick=()=>{const id=state.finalTop[state.feel].id;state.feelings[id]=b.dataset.feel;trackQuizEvent('quiz_feel_answer',{issue_id:id,feeling_code:feelingCodeMap[b.dataset.feel]||'unknown',feeling_label:b.dataset.feel});state.feel++;if(state.feel>=state.finalTop.length){emitQuizFinalSnapshot();render();}else render()});
const fb=document.querySelector('[data-feel-back]');if(fb)fb.onclick=()=>{if(state.feel>0){state.feel--;render();}else{state.finalTop=[];render();}};
const rr=document.querySelector('[data-restart]');if(rr)rr.onclick=()=>{trackQuizEvent('quiz_restart',{previous_attempt_completed:state.finalSnapshotSent?'yes':'no'});state={qi:0,sel:qs.map(()=>[]),candidates:[],confirmed:[],finalTop:[],feel:0,feelings:{},responseId:null,started:false,finalSnapshotSent:false,researchBackground:{residency:'',district:'',submitted:false,skipped:false,viewed:false}};location.hash='quiz';render()};
const bgCard=document.querySelector('[data-research-background-card]');
if(bgCard){
  const bg=state.researchBackground;
  const districtWrap=bgCard.querySelector('[data-research-district-wrap]');
  const districtSelect=bgCard.querySelector('[data-research-district]');
  const submit=bgCard.querySelector('[data-research-background-submit]');
  const skip=bgCard.querySelector('[data-research-background-skip]');
  const status=bgCard.querySelector('[data-research-background-status]');
  const updateBackgroundUI=()=>{
    const needsDistrict=bg.residency==='resident'||bg.residency==='active_connection';
    districtWrap.classList.toggle('hidden',!needsDistrict);
    if(!needsDistrict){bg.district='';districtSelect.value='';}
    submit.disabled=bg.submitted||!bg.residency||(needsDistrict&&!bg.district);
    if(!bg.submitted) status.textContent='';
  };
  bgCard.querySelectorAll('input[name="research-residency"]').forEach(input=>input.addEventListener('change',()=>{
    if(bg.submitted)return;
    bg.residency=input.value;
    updateBackgroundUI();
  }));
  districtSelect?.addEventListener('change',()=>{
    if(bg.submitted)return;
    bg.district=districtSelect.value;
    updateBackgroundUI();
  });
  submit?.addEventListener('click',()=>{
    if(bg.submitted||!bg.residency)return;
    const needsDistrict=bg.residency==='resident'||bg.residency==='active_connection';
    if(needsDistrict&&!bg.district)return;
    trackQuizEvent('research_background_submit',{
      research_context_version:RESEARCH_CONTEXT_VERSION,
      residency_status:bg.residency,
      district_code:needsDistrict?bg.district:'not_applicable'
    });
    bg.submitted=true;
    bg.skipped=false;
    location.hash='result';
  });
  skip?.addEventListener('click',()=>{
    if(bg.submitted||bg.skipped)return;
    trackQuizEvent('research_background_skip',{research_context_version:RESEARCH_CONTEXT_VERSION});
    bg.skipped=true;
    location.hash='result';
  });
  if(!bg.viewed&&'IntersectionObserver' in window){
    const bgObserver=new IntersectionObserver(entries=>{
      if(!entries.some(entry=>entry.isIntersecting))return;
      bg.viewed=true;
      trackQuizEvent('research_background_view',{research_context_version:RESEARCH_CONTEXT_VERSION});
      bgObserver.disconnect();
    },{threshold:.25});
    bgObserver.observe(bgCard);
  }
}

document.querySelectorAll('.result-pick a[href^="#"]').forEach(a=>a.addEventListener('click',()=>trackQuizEvent('quiz_result_issue_click',{route:a.getAttribute('href').slice(1)})));
document.querySelectorAll('.quiz-priority-chip').forEach(a=>a.addEventListener('click',()=>trackQuizEvent('quiz_priority_nav_click',{route:a.getAttribute('href').slice(1)})));
document.querySelectorAll('.issue-explore-card').forEach(a=>a.addEventListener('click',()=>trackEvent('issue_page_click',{route:a.getAttribute('href').slice(1)})));
document.querySelectorAll('details[class$="source-more"],details[class*="source-more "],details.site-source-more').forEach(d=>d.addEventListener('toggle',()=>{if(!d.open)return;const meta=currentRouteMeta();trackEvent('source_expand',{page_route:currentRoute(),page_group:meta.group,...(meta.issue_id?{issue_id:meta.issue_id}:{})});}));
document.querySelectorAll('.site-source-list a,.j-source-list a,.d-source-list a,.f-source-list a,.h-source-list a,.env-source-list a,.fin-source-list a,.lab-source-list a,.eco-source-list a,.urb-source-list a,.pub-source-list a,.gov-source-list a,.inv-source-list a').forEach((a,index)=>a.addEventListener('click',()=>{const meta=currentRouteMeta();let domain='';try{domain=new URL(a.href,location.href).hostname;}catch(e){}const sourceSection=a.closest('.inv-section');trackEvent('source_click',{page_route:currentRoute(),page_group:meta.group,...(meta.issue_id?{issue_id:meta.issue_id}:{}),...(currentRoute()==='road-paving'?{investigation_id:INVESTIGATION_ID,section_id:sourceSection?.id||'sources'}:{}),source_domain:domain,source_url:a.href.slice(0,100),source_index:index+1,source_label:(a.childNodes[0]?.textContent||a.textContent||'').replace(/\s+/g,' ').trim().slice(0,90)});}));
document.querySelectorAll('[data-jump-issue]').forEach(b=>b.onclick=()=>{const target=document.getElementById('issue-card-'+b.dataset.jumpIssue);if(!target)return;target.scrollIntoView({behavior:'smooth',block:'center'});target.classList.add('issue-flash');window.setTimeout(()=>target.classList.remove('issue-flash'),1400);});
}
window.addEventListener('hashchange',render);render();
document.getElementById('menuBtn').onclick=()=>document.getElementById('mobileMenu').classList.toggle('open');
document.querySelectorAll('#mobileMenu a,#mobileMenu button').forEach(x=>x.addEventListener('click',()=>document.getElementById('mobileMenu').classList.remove('open')));
