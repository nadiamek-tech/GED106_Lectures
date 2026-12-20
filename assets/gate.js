/* GED 106 · course login. Only a SHA-256 hash of the password is stored here, never the password itself.
   Change the password: replace H with sha256('g106|' + NEW PASSWORD IN CAPITALS). */
(function(){
  var H='4fdb9e03b0ac162fb51188a3b16e141e7e1f78f98b566bedafaaf968c499c4b8', K='g106-auth', mem=false;
  function ok(){ if(mem) return true; try{ return localStorage.getItem(K)===H; }catch(e){ return false; } }
  if(ok()) return;
  var st=document.createElement('style');
  st.textContent='html.g106-lock body{display:none!important}#g106-gate{position:fixed;inset:0;display:grid;place-items:center;background:#f3f5f9;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;z-index:99999;padding:16px}#g106-gate form{background:#fff;border:1px solid #d8dde6;border-radius:16px;padding:28px 24px;max-width:360px;width:100%;box-shadow:0 8px 30px rgba(20,30,60,.08)}#g106-gate h1{font-size:1.25rem;margin:0 0 4px;color:#1a2233}#g106-gate p{margin:0 0 16px;color:#5a6478;font-size:.92rem}#g106-gate input{width:100%;box-sizing:border-box;padding:11px 12px;border:1px solid #c5ccd8;border-radius:10px;font-size:1rem;margin-bottom:10px}#g106-gate button{width:100%;padding:11px;border:0;border-radius:10px;background:#2D55C8;color:#fff;font-size:1rem;font-weight:600;cursor:pointer}#g106-gate .err{color:#b42318;font-size:.88rem;min-height:1.2em;margin:8px 0 0}@media (prefers-color-scheme:dark){#g106-gate{background:#0f1420}#g106-gate form{background:#171e2d;border-color:#2a3448}#g106-gate h1{color:#eef2fa}#g106-gate p{color:#a9b3c6}#g106-gate input{background:#0f1420;color:#eef2fa;border-color:#36425a}}';
  document.documentElement.appendChild(st);
  document.documentElement.classList.add('g106-lock');
  function hex(buf){ return Array.prototype.map.call(new Uint8Array(buf),function(b){ return ('0'+b.toString(16)).slice(-2); }).join(''); }
  function show(){
    if(document.getElementById('g106-gate')) return;
    var d=document.createElement('div'); d.id='g106-gate';
    d.innerHTML='<form autocomplete="off"><h1>GED 106 · Data Literacy &amp; Visualization</h1><p>Enter the course password from your instructor.</p><label for="g106-pw" style="position:absolute;left:-9999px">Password</label><input id="g106-pw" type="password" placeholder="Password" autofocus><button type="submit">Open the course</button><p class="err" role="alert"></p></form>';
    document.documentElement.appendChild(d);
    d.querySelector('form').addEventListener('submit',function(e){ e.preventDefault();
      var v=d.querySelector('input').value.trim().toUpperCase(), err=d.querySelector('.err');
      if(!(window.crypto&&crypto.subtle)){ err.textContent='Please open the course over https.'; return; }
      crypto.subtle.digest('SHA-256',new TextEncoder().encode('g106|'+v)).then(function(b){
        if(hex(b)===H){ mem=true; try{ localStorage.setItem(K,H); }catch(x){} d.remove(); document.documentElement.classList.remove('g106-lock'); }
        else { err.textContent='Wrong password. Try again.'; d.querySelector('input').select(); }
      });
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',show); else show();
})();
