(function(){
  var b=document.getElementById('copyBtn'); if(!b) return;
  b.addEventListener('click',function(){
    var orig=b.textContent, text='meromarketingagency@gmail.com';
    function done(m){ b.textContent=m; setTimeout(function(){ b.textContent=orig; },1500); }
    function fb(){ try{ var r=document.createRange(); r.selectNodeContents(document.getElementById('emailText')); var s=window.getSelection(); s.removeAllRanges(); s.addRange(r); done('Selected, copy it'); }catch(e){ done('Select it'); } }
    try{ navigator.clipboard.writeText(text).then(function(){ done('Copied'); }).catch(fb); }catch(e){ fb(); }
  });
})();
