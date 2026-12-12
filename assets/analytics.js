// Hueso Drums de Peso - GA4 + conversiones
(function(){
var GA_ID='G-XXXXXXXXXX'; // <-- CAMBIA ESTO POR TU ID DE GA4
if(GA_ID.indexOf('XXXX')>-1)return;
var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.appendChild(s);
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};
gtag('js',new Date());gtag('config',GA_ID);
var R=[['audiosparx','click_audiosparx'],['pond5','click_pond5'],['amazon.','click_amazon'],['a.co/','click_amazon'],['link.amazon','click_amazon'],['splice','click_splice'],['impact','click_splice'],['apple.com','click_apple'],['apple.co','click_apple'],['wa.me','click_whatsapp'],['whatsapp','click_whatsapp'],['mailto:','click_email'],['spotify','click_spotify'],['youtube','click_youtube'],['tiktok','click_tiktok'],['instagram','click_instagram'],['twitch','click_twitch'],['lnk.bio','click_lnkbio']];
document.addEventListener('click',function(e){
 var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.href.toLowerCase();
 for(var i=0;i<R.length;i++){if(h.indexOf(R[i][0])>-1){
  gtag('event',R[i][1],{link_url:a.href,link_text:(a.innerText||'').trim().slice(0,80),page_path:location.pathname,transport_type:'beacon'});return;}}
},true);
})();
