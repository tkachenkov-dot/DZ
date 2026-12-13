/* lesson-fit.js — универсальный фикс размера урока
   Подключение: <script src="lesson-fit.js" defer></script>
   перед </body> в каждом уроке
*/
(function(){
  'use strict';
  if(window.__lessonFitLoaded) return;
  window.__lessonFitLoaded = true;

  let fitTimer = null;
  let rotateHintEl = null;

  function viewportSize(){
    // visualViewport — самый точный размер на мобильных
    // (учитывает адресную строку и клавиатуру)
    if(window.visualViewport && window.visualViewport.width > 0){
      return {
        w: window.visualViewport.width,
        h: window.visualViewport.height
      };
    }
    return {
      w: window.innerWidth || document.documentElement.clientWidth,
      h: window.innerHeight || document.documentElement.clientHeight
    };
  }

  function fit(){
    const stage = document.getElementById('stage');
    if(!stage) return;
    const {w, h} = viewportSize();
    if(!w || !h) return;

    const scale = Math.min(w / 1280, h / 720);
    stage.style.transform = 'scale(' + scale + ')';
    stage.style.transformOrigin = '0 0';
    stage.style.left = ((w - 1280 * scale) / 2) + 'px';
    stage.style.top  = ((h - 720 * scale) / 2) + 'px';
    stage.style.position = 'absolute';

    updateRotateHint(w, h);
  }

  function updateRotateHint(w, h){
    const portrait = h > w;
    const phone = Math.min(w, h) < 520;
    const needed = portrait && phone;

    if(needed && !rotateHintEl){
      rotateHintEl = document.createElement('div');
      rotateHintEl.id = 'lessonRotateHint';
      rotateHintEl.innerHTML =
        '<div style="font-size:72px;animation:lf-spin 2.2s ease-in-out infinite">📱</div>' +
        '<div style="font-size:22px;font-weight:800;margin-top:22px">Поверните устройство</div>' +
        '<div style="font-size:15px;opacity:.72;margin-top:12px;max-width:300px;' +
          'line-height:1.45;font-weight:500">' +
          'Урок рассчитан на горизонтальный экран — поверните телефон или планшет.' +
        '</div>' +
        '<button style="margin-top:28px;padding:10px 22px;background:rgba(96,165,250,.15);' +
          'color:#93c5fd;border:1px solid rgba(96,165,250,.3);border-radius:10px;' +
          'font-size:14px;font-weight:700;font-family:inherit;cursor:pointer">' +
          'Продолжить всё равно</button>';
      rotateHintEl.style.cssText =
        'position:fixed;inset:0;background:rgba(5,7,26,.97);color:#e2e8f0;' +
        'display:flex;flex-direction:column;align-items:center;justify-content:center;' +
        'z-index:2147483647;font-family:-apple-system,"Segoe UI",Roboto,sans-serif;' +
        'text-align:center;padding:24px;';

      rotateHintEl.querySelector('button').addEventListener('click', () => {
        rotateHintEl.style.display = 'none';
      });

      if(!document.getElementById('lf-styles')){
        const s = document.createElement('style');
        s.id = 'lf-styles';
        s.textContent = '@keyframes lf-spin{0%,100%{transform:rotate(0)}50%{transform:rotate(90deg)}}';
        document.head.appendChild(s);
      }

      document.body.appendChild(rotateHintEl);
    } else if(!needed && rotateHintEl){
      rotateHintEl.remove();
      rotateHintEl = null;
    }
  }

  function schedule(){
    if(fitTimer) clearTimeout(fitTimer);
    fitTimer = setTimeout(fit, 50);
  }

  window.addEventListener('resize', schedule, {passive: true});
  window.addEventListener('orientationchange', () => {
    schedule();
    setTimeout(fit, 150);   // iOS Safari иногда «долго думает»
    setTimeout(fit, 400);
  });

  if(window.visualViewport){
    window.visualViewport.addEventListener('resize', schedule);
    window.visualViewport.addEventListener('scroll', schedule);
  }
  document.addEventListener('fullscreenchange', schedule);

  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', fit);
  } else {
    fit();
  }
  // Догоняющие вызовы — на случай, если URL-бар ещё «не устоялся»
  setTimeout(fit, 50);
  setTimeout(fit, 300);
  setTimeout(fit, 800);
})();