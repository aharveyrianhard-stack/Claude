/* MEXAMER v0.3 add-on: About one-pager + Notes/To-Do.
   Injected at runtime so the core page stays untouched. */
(function(){
  var $=function(s,e){return (e||document).querySelector(s)};
  var $$=function(s,e){return Array.prototype.slice.call((e||document).querySelectorAll(s))};
  var tabs=$('#tabs'), views=$('#views');
  if(!tabs||!views) return;

  /* ---- nav buttons ---- */
  var about=document.createElement('button');
  about.className='tab'; about.setAttribute('data-v','about'); about.textContent='About';
  tabs.insertBefore(about, tabs.firstChild);
  var notesBtn=document.createElement('button');
  notesBtn.className='tab'; notesBtn.setAttribute('data-v','notes'); notesBtn.textContent='Notes & To-Do';
  tabs.appendChild(notesBtn);

  /* ---- About section ---- */
  var A=document.createElement('section');
  A.className='view'; A.id='v-about';
  A.innerHTML=''+
  '<div class="grid g23" style="margin-top:4px">'+
   '<div class="card" style="padding:22px 26px">'+
    '<div style="font-size:10.5px;letter-spacing:.28em;text-transform:uppercase;color:var(--bronze);font-weight:700">What this is</div>'+
    '<h2 class="serif" style="font-size:26px;color:var(--spruce);font-weight:600;margin:6px 0 2px">A command center for building in Vail &amp; Aspen</h2>'+
    '<div class="prose" style="max-width:none">'+
     '<p><b>The one-sentence version.</b> Every decision this fund makes &mdash; buy that lot, price that spec, call that capital, lock that lumber &mdash; depends on two things that normally live in two different places: <b>what our own money and job sites are doing</b>, and <b>what the Vail and Aspen markets are doing.</b> This puts them on one screen and keeps them current by itself.</p>'+
     '<p><b>Why it exists.</b> Operational reality sits in BuilderTrend. Market reality sits in brokerage PDFs, resort filings, town agendas, lumber quotes and snow data &mdash; gathered by hand, when someone remembers, usually late. In a market where first-half dollar volume just moved <b>&minus;39%</b>, being a month behind is the difference between selling into strength and chasing a price down.</p>'+
     '<p><b>How it works &mdash; three workers, plain English:</b></p>'+
    '</div>'+
    '<div class="grid g3" style="margin:14px 0 6px">'+
     '<div class="card" style="background:var(--card2)"><h3>I &middot; The Ledger</h3><div style="font-size:12.5px;color:var(--ink2)">Reads the job sites and the bank. Knows what was budgeted, what has actually been spent, and what a two-week framing delay does to next month&rsquo;s cash.</div></div>'+
     '<div class="card" style="background:var(--card2)"><h3>II &middot; The Scout</h3><div style="font-size:12.5px;color:var(--ink2)">Watches the market without being asked: brokerage reports, Vail Resorts&rsquo; capital plans, town permit agendas, materials prices, snowpack.</div></div>'+
     '<div class="card" style="background:var(--card2)"><h3>III &middot; The Strategist</h3><div style="font-size:12.5px;color:var(--ink2)">Puts the two together and writes the memo: price this now, wait on that, issue the capital call by this date, this lot just got more valuable.</div></div>'+
    '</div>'+
    '<div class="prose" style="max-width:none">'+
     '<p><b>What a partner gets.</b> Fund tab: every commitment, every capital call, every distribution, and &mdash; the one that matters &mdash; <b>what we underwrote each deal at versus what it actually returned.</b> No deal hides. Underwriting tab: type a lot into the model and see the return before a dollar moves, with a grid showing what happens if costs run 10% over or the exit comes in 10% light.</p>'+
     '<p><b>What&rsquo;s real today.</b> Everything tagged <span class="t m">measured</span> is live sourced data &mdash; Aspen and Vail market reports, Vail Resorts&rsquo; $234&ndash;239M capital plan, live lumber and MTN quotes, real mountain weather. Everything tagged <span class="t demo">demo</span> is realistic placeholder &mdash; the fund register and job-site numbers &mdash; and becomes real the day we connect BuilderTrend, the bank, and the fund ledger. <b>Nothing here is dressed up as more finished than it is.</b> That is deliberate.</p>'+
     '<p><b>What it costs to run.</b> Today: nothing. The market feeds are public &mdash; SEC filings, town agendas, federal weather, free market reports. The one paid upgrade worth making is an MLS feed (roughly $50&ndash;300/month) which turns every neighborhood estimate on the Markets tab into a measured weekly number.</p>'+
    '</div>'+
   '</div>'+
   '<div>'+
    '<div class="card" style="margin-bottom:14px"><h3>Where to start</h3>'+
     '<ol style="padding-left:18px;font-size:13px;color:var(--ink2);margin:0">'+
      '<li style="margin:7px 0"><b style="color:var(--ink)">Overview</b> &mdash; today&rsquo;s memos. Click one.</li>'+
      '<li style="margin:7px 0"><b style="color:var(--ink)">Fund &amp; Partners</b> &mdash; click any partner for their account.</li>'+
      '<li style="margin:7px 0"><b style="color:var(--ink)">Underwriting</b> &mdash; move a slider, watch the return move.</li>'+
      '<li style="margin:7px 0"><b style="color:var(--ink)">Markets</b> &mdash; click a neighborhood for real comps.</li>'+
      '<li style="margin:7px 0"><b style="color:var(--ink)">Notes &amp; To-Do</b> &mdash; write down anything as we go.</li>'+
     '</ol></div>'+
    '<div class="card" style="margin-bottom:14px"><h3>The honest scorecard</h3>'+
     '<table class="dt" style="margin:0 -18px;width:calc(100% + 36px)"><tbody>'+
      '<tr><td>Market intelligence</td><td><span class="t m">live</span></td></tr>'+
      '<tr><td>Underwriting model</td><td><span class="t m">working</span></td></tr>'+
      '<tr><td>Fund register</td><td><span class="t demo">demo data</span></td></tr>'+
      '<tr><td>Job-site &amp; bank feeds</td><td><span class="t demo">not connected</span></td></tr>'+
      '<tr><td>Neighborhood pricing</td><td><span class="t e">estimates</span></td></tr>'+
     '</tbody></table></div>'+
    '<div class="card"><h3>Next three moves</h3>'+
     '<div style="font-size:12.5px;color:var(--ink2)"><b style="color:var(--ink)">1.</b> Import the real fund ledger.<br><b style="color:var(--ink)">2.</b> One call to the broker for the MLS feed.<br><b style="color:var(--ink)">3.</b> Connect BuilderTrend and the bank, read-only.</div></div>'+
   '</div>'+
  '</div>'+
  '<div class="card" style="margin-top:14px"><div class="prose" style="max-width:none;font-size:12.5px"><b>A note on the tags.</b> Every number on every screen carries its provenance: <span class="t m">measured</span> means sourced and checked, <span class="t r">reported</span> means one credible source and not yet confirmed, <span class="t e">estimate</span> means a bounded range awaiting real data, <span class="t demo">demo</span> means placeholder. A tool that quietly mixes those is how people get talked into bad decisions. This one never does.</div></div>';
  views.insertBefore(A, views.firstChild);

  /* ---- Notes section ---- */
  var N=document.createElement('section');
  N.className='view'; N.id='v-notes';
  N.innerHTML=''+
  '<div class="sect"><h2>Notes &amp; to-do</h2><div class="rule"></div><span class="sub">saved in this browser &middot; type and press Enter</span></div>'+
  '<div class="grid g23">'+
   '<div class="card"><h3>Running list <span class="right" style="font-size:11px;letter-spacing:0;text-transform:none;color:var(--muted)" id="tdCount"></span></h3>'+
    '<div style="display:flex;gap:8px;margin-bottom:12px">'+
     '<input id="tdInput" type="text" placeholder="Add a note, question, or to-do…" style="flex:1;padding:10px 12px;border:1px solid var(--line);border-radius:5px;background:var(--card2);color:var(--ink);font:14px/1 inherit">'+
     '<button class="btn pri" id="tdAdd">Add</button></div>'+
    '<div id="tdList"></div>'+
    '<div style="display:flex;gap:8px;margin-top:14px;flex-wrap:wrap">'+
     '<button class="btn" id="tdClearDone">Clear finished</button>'+
     '<button class="btn" id="tdCopy">Copy list as text</button></div>'+
   '</div>'+
   '<div class="card"><h3>Walkthrough prompts</h3>'+
    '<div style="font-size:12.5px;color:var(--ink2);line-height:1.8">What would you want on the first screen every morning?<br>Which number would you check before approving a capital call?<br>What did the last deal teach us that this should have caught?<br>Which neighborhoods are actually on our list for next year?<br>What would make you trust a number on here without checking it?</div>'+
    '<div style="border-top:1px solid var(--hair);margin:12px 0"></div>'+
    '<h3>Nothing here leaves this browser</h3>'+
    '<div style="font-size:12px;color:var(--muted)">Notes are stored locally on this device only &mdash; not uploaded, not shared. Use "Copy list as text" to send them anywhere.</div>'+
   '</div>'+
  '</div>';
  views.appendChild(N);

  /* ---- to-do logic ---- */
  var KEY='mexamer.todo.v1';
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||null}catch(e){return null}}
  function save(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){}}
  var TD=load()||[{t:'Walk through each tab with Dad',d:false},{t:'Decide: which neighborhoods are on the list for next year',d:false},{t:'Pull the real fund ledger for import',d:false},{t:'Call broker re: MLS feed',d:false}];
  function esc(s){return s.replace(/[&<>]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;'}[c]})}
  function render(){
    var done=TD.filter(function(x){return x.d}).length;
    $('#tdCount').textContent=TD.length?(done+' of '+TD.length+' done'):'';
    $('#tdList').innerHTML=TD.length?TD.map(function(x,i){
      return '<div class="alert" style="cursor:default;align-items:center;gap:10px">'+
       '<input type="checkbox" data-tdchk="'+i+'"'+(x.d?' checked':'')+' style="width:17px;height:17px;accent-color:var(--spruce);cursor:pointer;flex:none">'+
       '<div style="flex:1;font-size:13.5px;color:'+(x.d?'var(--muted)':'var(--ink)')+';'+(x.d?'text-decoration:line-through':'')+'">'+esc(x.t)+'</div>'+
       '<button class="btn" data-tddel="'+i+'" style="padding:4px 9px;font-size:11px">Remove</button></div>';
    }).join(''):'<div style="font-size:13px;color:var(--muted);padding:10px 0">Nothing yet. Add the first one above.</div>';
  }
  function add(){var v=$('#tdInput').value.trim();if(!v)return;TD.push({t:v,d:false});$('#tdInput').value='';save(TD);render();}
  $('#tdAdd').addEventListener('click',add);
  $('#tdInput').addEventListener('keydown',function(e){if(e.key==='Enter')add();});
  $('#tdList').addEventListener('change',function(e){var c=e.target.closest('[data-tdchk]');if(!c)return;TD[+c.dataset.tdchk].d=c.checked;save(TD);render();});
  $('#tdList').addEventListener('click',function(e){var b=e.target.closest('[data-tddel]');if(!b)return;TD.splice(+b.dataset.tddel,1);save(TD);render();});
  $('#tdClearDone').addEventListener('click',function(){TD=TD.filter(function(x){return !x.d});save(TD);render();});
  $('#tdCopy').addEventListener('click',function(){
    var txt='MEXAMER — notes & to-do\n\n'+TD.map(function(x){return (x.d?'[x] ':'[ ] ')+x.t}).join('\n');
    var b=$('#tdCopy');
    if(navigator.clipboard){navigator.clipboard.writeText(txt).then(function(){b.textContent='Copied';setTimeout(function(){b.textContent='Copy list as text'},1600);});}
  });
  render();

  /* ---- land on About ---- */
  $$('.tab').forEach(function(t){t.classList.toggle('on', t.getAttribute('data-v')==='about');});
  $$('section.view').forEach(function(s){s.classList.toggle('on', s.id==='v-about');});
})();
