// Uplyncio Order Tracking ID — format UPL-YYYY-NNNNN (e.g. UPL-2026-10482)
// One unique ID per order, shared by buyer, publisher and admin.
// DB sequence via RPC next_order_tracking_id() when ORDER_TRACKING_ID.sql
// has been run; local sequence fallback until then.
(function(){
  var RE=/^UPL-\d{4}-\d{5,}$/;
  function fmt(n,year){return 'UPL-'+(year||new Date().getFullYear())+'-'+String(n).padStart(5,'0');}
  function localNext(){
    var n=10482;
    try{
      n=parseInt(localStorage.getItem('uplyncio_order_seq')||'10482',10);
      if(!isFinite(n)||n<10482)n=10482;
      // stay ahead of any IDs already in local order lists
      ['uplyncio_buyer_orders','uplyncio_orders','uplyncio_content_orders'].forEach(function(k){
        try{(JSON.parse(localStorage.getItem(k)||'[]')).forEach(function(o){
          var m=String(o.tracking_id||o.order_id||o.id||'').match(/^UPL-\d{4}-(\d+)$/);
          if(m&&parseInt(m[1],10)>n)n=parseInt(m[1],10);
        });}catch(e){}
      });
      n+=1;
      localStorage.setItem('uplyncio_order_seq',String(n));
    }catch(e){n=10482+Math.floor(Math.random()*80000);}
    return fmt(n);
  }
  async function next(){
    try{
      if(typeof SUPABASE_URL!=='undefined'&&typeof SUPABASE_ANON_KEY!=='undefined'){
        var r=await fetch(SUPABASE_URL+'/rest/v1/rpc/next_order_tracking_id',{
          method:'POST',
          headers:{'apikey':SUPABASE_ANON_KEY,'Authorization':'Bearer '+SUPABASE_ANON_KEY,'Content-Type':'application/json'},
          body:'{}'});
        if(r.ok){var v=await r.json();if(typeof v==='string'&&RE.test(v))return v;}
      }
    }catch(e){}
    return localNext();
  }
  function display(o){
    if(!o)return '';
    var v=o.tracking_id||o.order_id||o.id||o.taskId||'';
    return String(v);
  }
  window.UplOrderId={format:fmt,isValid:function(v){return RE.test(String(v||''));},
    next:next,localNext:localNext,display:display};
})();
