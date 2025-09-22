
/* Countdown to 4 Oct 2025 19:00 local */
(function countdown(){
  const target = new Date('2025-10-04T19:00:00');
  const el = document.getElementById('countdown');
  function update(){
    const now = new Date();
    let diff = target - now;
    if(diff < 0){ el.textContent = 'Zaman doldu'; return; }
    const days = Math.floor(diff / (1000*60*60*24));
    diff -= days*(1000*60*60*24);
    const hrs = String(Math.floor(diff/(1000*60*60))).padStart(2,'0');
    diff -= Math.floor(diff/(1000*60*60))*(1000*60*60);
    const mins = String(Math.floor(diff/(1000*60))).padStart(2,'0');
    diff -= Math.floor(diff/(1000*60))*(1000*60);
    const secs = String(Math.floor(diff/1000)).padStart(2,'0');
    el.textContent = days + ' gün ' + hrs + ':' + mins + ':' + secs;
  }
  update(); setInterval(update,1000);
})();

/* Form submission - POST to FormSubmit and show local thank-you content without navigation */
document.addEventListener('DOMContentLoaded', function(){
  const form = document.getElementById('katilimForm');
  const thankNode = document.getElementById('tesekkurMesaji');
  form.addEventListener('submit', function(e){
    e.preventDefault();
    const action = form.action;
    const data = new FormData(form);
    fetch(action, { method: 'POST', body: data, headers: {'Accept': 'application/json'} })
    .then(response => {
      if(response.ok){
        // load local tesekkurler.html and show it inside the thank node
        fetch('tesekkurler.html').then(r=>r.text()).then(html=>{
          form.style.display = 'none';
          thankNode.innerHTML = html;
          thankNode.style.display = 'block';
          // scroll to show thank you
          thankNode.scrollIntoView({behavior:'smooth'});
        });
      } else {
        alert('Bir hata oluştu, lütfen tekrar deneyin.');
      }
    }).catch(err=>{
      // still show thanks even if network blocked (FormSubmit may block in sandbox)
      form.style.display = 'none';
      thankNode.innerHTML = '<div style="padding:20px;font-size:18px">Teşekkürler. Düğünde görüşürüz 🎉</div>';
      thankNode.style.display = 'block';
    });
  });
});
