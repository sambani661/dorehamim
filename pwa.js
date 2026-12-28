// نصب روی گوشی و کار کردن بدون اینترنت
{
let ev=null;const on=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
self.PWA={can:()=>!on(),prompt(){if(!ev)return false;ev.prompt();ev=null;return true}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e});
addEventListener('appinstalled',()=>{ev=null;self.redraw?.()});
if('serviceWorker'in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
navigator.storage?.persist?.().catch(()=>{});
}
