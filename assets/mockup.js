
(function(){
  var q=document.getElementById('mock-q'); if(q){
    var chips=document.querySelectorAll('.chip'), cards=document.querySelectorAll('[data-filter]'), count=document.querySelector('.filter-bar__count'), kind='';
    function run(){var t=q.value.toLowerCase(),n=0;cards.forEach(function(c){var ok=c.dataset.filter.indexOf(t)>-1&&(!kind||c.dataset.filter.indexOf(kind)>-1);c.style.display=ok?'':'none';if(ok)n++;});
      count.textContent=n+' resources shown';}
    q.addEventListener('input',run);
    chips.forEach(function(b){b.addEventListener('click',function(){chips.forEach(function(x){x.classList.remove('is-on')});b.classList.add('is-on');kind=b.dataset.chip;run();});});
    run();
  }
  var s=document.getElementById('show'); if(s){s.addEventListener('click',function(e){e.preventDefault();document.getElementById('results').hidden=false;});}
})();
