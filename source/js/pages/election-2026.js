function election2026(){
  const d=election2026Data;
  return `
  <section class="e26-page">
    <div class="e26-wrap">
      <div class="e26-kicker">2026 桃園市長候選人政見</div>
      <h1>兩位候選人，準備怎麼改變桃園？</h1>
      <p class="e26-lead"><strong>目前黃世杰已陸續發布正式政策；張善政的下一任期正式政見尚待發布。</strong> 可先看主政策方向，再用搜尋或議題標籤找到你在意的內容。</p>

      <div class="e26-tabs" role="tablist" aria-label="候選人">
        <button class="is-active" type="button" data-e26-candidate="huang" aria-selected="true">黃世杰（${d.huangCount}）</button>
        <button type="button" data-e26-candidate="zhang" aria-selected="false">張善政（${d.zhangCount}）</button>
      </div>

      <div class="e26-meta-row">
        <span>資料更新至 ${d.updated}</span>
        <strong>30 秒先看</strong>
      </div>

      <div data-e26-view="huang">
        <section class="e26-focus">
          <h2>目前主政策方向</h2>
          <p class="e26-subtle">依目前已正式發布內容整理</p>
          <div class="e26-focus-grid">
            <div class="e26-focus-card"><span class="e26-icon">✚</span><strong>照顧與醫療</strong><b>24 項</b></div>
            <div class="e26-focus-card"><span class="e26-icon">◎</span><strong>運動與公共生活</strong><b>9 項</b></div>
            <div class="e26-focus-card"><span class="e26-icon">✦</span><strong>青年／就業／教育</strong><b>6 項</b></div>
            <div class="e26-focus-card"><span class="e26-icon">◇</span><strong>交通／環境／數位</strong><b>5 項</b></div>
            <div class="e26-focus-card"><span class="e26-icon">◆</span><strong>治安／防詐</strong><b>4 項</b></div>
          </div>
          <p class="e26-note">48 項正式承諾依主要議題各計一次；跨議題政策不重複計數。</p>
        </section>

        <section class="e26-issues">
          <div class="e26-section-head">
            <div class="e26-kicker">城市議題</div>
            <h2>這些政見分別在處理哪些城市問題？</h2>
            <p>先從你在意的城市問題往下看；展開後再看完整承諾。</p>
          </div>

          <div class="e26-finder">
            <div class="e26-search">
              <span aria-hidden="true">⌕</span>
              <input id="e26-search" type="search" placeholder="搜尋政見，例如：托育、心理諮商、AI、公車…" autocomplete="off">
              <button id="e26-search-clear" type="button" aria-label="清除搜尋">×</button>
            </div>
            <div class="e26-search-hint">可搜尋政策名稱、關鍵字或城市議題</div>
            <div class="e26-tag-label">找你在意的議題</div>
            <div class="e26-tags" id="e26-tags">
              <button class="is-active" type="button" data-e26-tag="all">全部</button>
              <button type="button" data-e26-tag="J">醫療健康</button>
              <button type="button" data-e26-tag="D">社會安全網</button>
              <button type="button" data-e26-tag="L">勞動就業</button>
              <button type="button" data-e26-tag="B">公共空間</button>
              <button type="button" data-e26-tag="E">交通移動</button>
              <button type="button" data-e26-tag="C">城市發展</button>
              <button type="button" data-e26-tag="H">教育學習</button>
              <button type="button" data-e26-tag="F">治安防詐</button>
              <button type="button" data-e26-tag="I">環境永續</button>
              <button type="button" data-e26-tag="K">居住住宅</button>
              <button type="button" data-e26-tag="M">政府效能</button>
              <button type="button" data-e26-tag="A">城市空間</button>
            </div>
            <div class="e26-filter-result" id="e26-filter-result" aria-live="polite"></div>
          </div>

          <p class="e26-caveat">政策數量僅供整理與查找，不代表重要性、完成度或政策表現。</p>
          <div class="e26-grid" id="e26-grid"></div>
        </section>
      </div>

      <div data-e26-view="zhang" hidden>
        <section class="e26-empty">
          <div class="e26-kicker">張善政｜2026 下一任期政見</div>
          <h2>目前正式政見尚待發布</h2>
          <p>截至 ${d.updated}，尚未找到符合本研究納入標準的 2026 下一任期競選承諾。</p>
          <p>現任施政、既有工程與市府已核定政策不會直接算成新的競選政見。正式發布後，會用相同的議題卡與分類方式加入。</p>
        </section>
      </div>

      <div class="e26-method"><strong>資料怎麼收？</strong> 只收候選人本人或正式競選團隊發布、且明確屬於 2026 未來承諾的內容。現任施政與媒體轉述不直接算新政見。</div>
    </div>
  </section>`;
}

function setupElection2026Page(){
  const d=election2026Data;
  const grid=document.getElementById('e26-grid');
  if(!grid)return;
  const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const countIssue=i=>i.packages.reduce((sum,p)=>sum+p.policies.length,0);
  const ordered=[...d.issues].sort((a,b)=>countIssue(b)-countIssue(a)||b.packages.length-a.packages.length||a.key.localeCompare(b.key));

  const promiseHtml=p=>`<div class="e26-promise"><div class="e26-promise-main"><div>${esc(p.promise)}</div>${p.detail?`<small>${esc(p.detail)}</small>`:''}</div>${p.url?`<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">來源 ↗</a>`:''}</div>`;
  const detailHtml=i=>i.packages.map(pkg=>`<div class="e26-package"><h4>${esc(pkg.name)}</h4><div class="e26-promise-list">${pkg.policies.map(promiseHtml).join('')}</div></div>`).join('');

  grid.innerHTML=ordered.map(i=>{
    const n=countIssue(i);
    if(!n)return '';
    const summary=i.packages.slice(0,2).map(p=>`<p><b>${esc(p.name)}</b> ${esc(p.summary)}</p>`).join('')+(i.packages.length>2?`<p class="e26-more">另有 ${i.packages.length-2} 組政策</p>`:'');
    return `<article class="e26-card" data-e26-key="${i.key}">
      <button class="e26-card-head" type="button" aria-expanded="false">
        <span><em>${esc(i.key)}</em><strong>${esc(i.name)}</strong></span><i aria-hidden="true">›</i>
      </button>
      <div class="e26-card-summary">${summary}</div>
      <div class="e26-card-detail">${detailHtml(i)}</div>
    </article>`;
  }).join('');

  let activeTag='all';
  const search=document.getElementById('e26-search');
  const clear=document.getElementById('e26-search-clear');
  const result=document.getElementById('e26-filter-result');
  const apply=()=>{
    const q=(search?.value||'').toLowerCase().replace(/\s+/g,'');
    let visible=0;
    grid.querySelectorAll('.e26-card').forEach(card=>{
      const tagOk=activeTag==='all'||card.dataset.e26Key===activeTag;
      const searchOk=!q||(card.textContent||'').toLowerCase().replace(/\s+/g,'').includes(q);
      card.hidden=!(tagOk&&searchOk);
      if(!card.hidden)visible++;
    });
    let empty=grid.querySelector('.e26-no-result');
    if(!visible){
      if(!empty){empty=document.createElement('div');empty.className='e26-no-result';grid.appendChild(empty);}
      empty.textContent='目前找不到符合這個條件的政見。';
    }else if(empty)empty.remove();
    const tagLabel=document.querySelector('#e26-tags .is-active')?.textContent.trim()||'全部';
    result.textContent=(q||activeTag!=='all')?`顯示 ${visible} 個城市議題｜${tagLabel}${q?`｜搜尋「${search.value.trim()}」`:''}`:'';
  };

  document.querySelectorAll('[data-e26-candidate]').forEach(btn=>btn.addEventListener('click',()=>{
    const target=btn.dataset.e26Candidate;
    document.querySelectorAll('[data-e26-candidate]').forEach(x=>{const on=x===btn;x.classList.toggle('is-active',on);x.setAttribute('aria-selected',on?'true':'false');});
    document.querySelectorAll('[data-e26-view]').forEach(v=>v.hidden=v.dataset.e26View!==target);
    trackEvent('candidate_policy_candidate_switch',{candidate:target});
  }));

  grid.querySelectorAll('.e26-card-head').forEach(btn=>btn.addEventListener('click',()=>{
    const card=btn.closest('.e26-card');
    const open=card.classList.toggle('is-open');
    btn.setAttribute('aria-expanded',open?'true':'false');
    trackEvent('candidate_policy_issue_toggle',{issue_id:card.dataset.e26Key,open:open?'yes':'no'});
  }));

  document.getElementById('e26-tags')?.addEventListener('click',e=>{
    const btn=e.target.closest('[data-e26-tag]');if(!btn)return;
    document.querySelectorAll('[data-e26-tag]').forEach(x=>x.classList.toggle('is-active',x===btn));
    activeTag=btn.dataset.e26Tag||'all';apply();
    trackEvent('candidate_policy_issue_filter',{issue_id:activeTag});
  });
  search?.addEventListener('input',()=>{clear.style.display=search.value?'block':'none';apply();});
  clear?.addEventListener('click',()=>{search.value='';clear.style.display='none';apply();search.focus();});
}
