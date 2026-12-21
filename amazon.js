/* Sends Amazon buttons to the reader's own Amazon store.
   Guess the country from the browser time zone, then the language; default amazon.com.
   KDP paperbacks share one ASIN across these stores. Use on links:
   <a data-amazon="dp" data-asin="B0HWZPX1Q6" href="https://www.amazon.com/dp/B0HWZPX1Q6">  (or data-amazon="review") */
(function(){
  var tzMap={'Europe/London':'co.uk','Europe/Dublin':'co.uk','Europe/Berlin':'de','Europe/Vienna':'de','Europe/Zurich':'de',
    'Europe/Paris':'fr','Europe/Brussels':'fr','Europe/Luxembourg':'fr','Europe/Madrid':'es','Atlantic/Canary':'es','Europe/Rome':'it',
    'Europe/Amsterdam':'nl','Europe/Warsaw':'pl','Europe/Stockholm':'se','Asia/Tokyo':'co.jp'};
  var tz='';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||'';}catch(e){}
  var lang=(navigator.language||'').toLowerCase();
  var d=tzMap[tz];
  if(!d){
    if(/^Australia\//.test(tz))d='com.au';
    else if(/^America\/(Toronto|Vancouver|Edmonton|Winnipeg|Halifax|St_Johns|Regina|Montreal)/.test(tz))d='ca';
    else if(/^America\//.test(tz))d='com';
    else if(/-gb$/.test(lang))d='co.uk';
    else if(/^de/.test(lang))d='de';else if(/^fr/.test(lang))d='fr';else if(/^es-es/.test(lang))d='es';
    else if(/^it/.test(lang))d='it';else if(/^nl/.test(lang))d='nl';else if(/^pl/.test(lang))d='pl';
    else if(/^sv/.test(lang))d='se';else if(/^ja/.test(lang))d='co.jp';else if(/-au$/.test(lang))d='com.au';else if(/-ca$/.test(lang))d='ca';
    else d='com';
  }
  var links=document.querySelectorAll('a[data-amazon]');
  for(var i=0;i<links.length;i++){
    var a=links[i],asin=a.getAttribute('data-asin');
    a.href=a.getAttribute('data-amazon')==='review'
      ?'https://www.amazon.'+d+'/review/create-review?asin='+asin
      :'https://www.amazon.'+d+'/dp/'+asin;
  }
})();
