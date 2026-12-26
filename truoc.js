// chạy trước game: vá trình duyệt iPhone cũ, chặn phóng to, chép bản lưu về máy tính ở nhà
(()=>{const P=CanvasRenderingContext2D.prototype;if(!P.roundRect)P.roundRect=function(x,y,w,h,r){r=Math.min(r||0,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()};
for(const k of['gesturestart','gesturechange','dblclick','contextmenu'])document.addEventListener(k,e=>e.preventDefault(),{passive:false});
document.addEventListener('touchmove',e=>{if(!e.target.closest('.phu,#xKhoi'))e.preventDefault()},{passive:false});
const K='truong-phep-thuat-1',nha=window.LUU_NHA;try{if(nha&&!localStorage.getItem(K))localStorage.setItem(K,JSON.stringify(nha))}catch(e){}
let cu='',cho=0,dang=0;const gui=()=>{if(dang||Date.now()<cho)return;let s;try{s=localStorage.getItem(K)}catch(e){}if(!s||s===cu)return;cu=s;dang=1;const x=new AbortController(),h=setTimeout(()=>x.abort(),6000);fetch('luu',{method:'POST',headers:{'content-type':'application/json'},body:s,signal:x.signal}).catch(()=>{cu='';cho=Date.now()+120000}).finally(()=>{dang=0;clearTimeout(h)})};

// dòng báo ở màn mở đầu: đã nằm trong máy chưa
const ngoai=navigator.standalone===true||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches,D='abu-da-tai';
// iPhone xoay xong mới báo đúng cỡ màn: tính lại vài lần cho game phủ kín
const tinhLai=()=>{for(const t of[60,350,900])setTimeout(()=>dispatchEvent(new Event('resize')),t)};
addEventListener('orientationchange',tinhLai);addEventListener('pageshow',tinhLai);document.addEventListener('visibilitychange',()=>{if(!document.hidden)tinhLai()});
// có bản mới: đang ở màn mở đầu thì nạp lại luôn
if(navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.addEventListener('controllerchange',()=>{const o=document.querySelector('#mo');if(o&&!o.hidden)location.reload()},{once:true});
// Safari không cho trang web giấu thanh địa chỉ, chỉ mở từ biểu tượng mới tràn màn hình: chỉ cách làm ngay khi vào
const laIP=/iPhone|iPod/.test(navigator.userAgent)&&!ngoai;
addEventListener('DOMContentLoaded',()=>{if(!laIP)return;const k=document.createElement('div');k.id='caiapp';
k.innerHTML='<div class="h"><img src="bt.png" alt=""><h2>Đưa game ra màn hình chính để chơi tràn màn hình</h2><ol><li><span>Chạm nút <b>Chia sẻ</b></span><svg viewBox="0 0 24 24"><path d="M12 15V3M8 6.5 12 2.6l4 3.9M7 10H5v11h14V10h-2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></li><li><span>Chọn <b>Thêm vào MH chính</b>, rồi chạm <b>Thêm</b></span><svg viewBox="0 0 24 24"><path d="M4 4h16v16H4zM12 8v8M8 12h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></li><li><span>Ra màn hình chính, chạm biểu tượng <b>Chiếc Nôi</b></span></li></ol><p>Không thấy nút Chia sẻ: chạm nút ba chấm trước. Có dòng “Mở dưới dạng ứng dụng web” thì để bật.</p><button type="button">Chơi tạm trong Safari</button></div>';
k.querySelector('button').onclick=()=>k.remove();document.body.append(k)});
addEventListener('DOMContentLoaded',()=>{const m=document.querySelector('#mo'),b=document.createElement('p');b.id='taive';m.append(b);const noi=(c,xong)=>{b.textContent=c;b.classList.toggle('xong',!!xong)};
if(!('serviceWorker' in navigator)){noi('Trình duyệt này chưa cất được game vào máy. Hãy mở bằng Safari.');return}
let da;try{da=localStorage.getItem(D)}catch(e){}if(!da)noi('Đang cất game vào máy, chờ chút nhé…');
navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).catch(()=>{if(!da)noi('Chưa cất được game vào máy. Mở lại khi có mạng nhé.')});
navigator.serviceWorker.ready.then(()=>{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist().catch(()=>{});if(!ngoai)noi('Chạm nút Chia sẻ, chọn “Thêm vào MH chính”, rồi mở game từ biểu tượng.');else if(!da){noi('✓ Xong! Game đã nằm trong máy, đi đâu cũng chơi được.',1);try{localStorage.setItem(D,'1')}catch(e){}}})});
})();
