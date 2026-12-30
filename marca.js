/* roda antes da página: anota o que mudou no progresso para ser enviado à conta */
(()=>{if(window.__bruto)return;const S=Storage.prototype,set=S.setItem,del=S.removeItem;window.__bruto={set,del};
const marca=k=>{set.call(localStorage,'~p:'+k,String(Date.now()));try{(window.top||window).dispatchEvent(new Event('cad-mudou'))}catch(e){}};
S.setItem=function(k,v){k=String(k);if(this===localStorage&&k[0]!=='~'){v=String(v);if(this.getItem(k)===v)return;set.call(this,k,v);marca(k)}else set.call(this,k,v)};
S.removeItem=function(k){k=String(k);if(this===localStorage&&k[0]!=='~'){if(this.getItem(k)===null)return;del.call(this,k);marca(k)}else del.call(this,k)};
S.clear=function(){for(let i=this.length-1;i>=0;i--){const k=this.key(i);if(k&&k[0]!=='~')this.removeItem(k)}};
if(window.top===window){const s=document.createElement('script');s.src=new URL('agente.js',window.__RAIZ).href;s.defer=true;document.head.appendChild(s)}})();
