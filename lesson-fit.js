/* lesson-fit.js — универсальный фикс размера урока v2 */
(function(){
  'use strict';
  if(window.__lessonFitLoaded) return;
  window.__lessonFitLoaded = true;

  let fitTimer = null;

  function viewportSize(){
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
    stage.style.transformOrigin = '0 0';
    stage.style.transform = 'scale(' + scale + ')';
    stage.style.left = ((w - 1280 * scale) / 2) + 'px';
    stage.style.top  = ((h - 720 * scale) / 2) + 'px';
    stage.style.position = 'absolute';
  }

  function schedule(){
    if(fitTimer) clearTimeout(fitTimer);
    fitTimer = setTimeout(fit, 30);
    setTimeout(fit, 150);
    setTimeout(fit, 350);
    setTimeout(fit, 700);
  }

  // Все события, которые могут означать «размер изменился»
  window.addEventListener('resize', schedule, {passive: true});
  window.addEventListener('orientationchange', schedule);
  if(screen.orientation && screen.orientation.addEventListener){
    screen.orientation.addEventListener('change', schedule);
  }
  if(window.visualViewport){
    window.visualViewport.addEventListener('resize', schedule);
    window.visualViewport.addEventListener('scroll', schedule);
  }
  document.addEventListener('fullscreenchange', schedule);

  // Начальная подгонка
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', schedule);
  } else {
    schedule();
  }

  // Принудительный пересчёт при повторном возврате на вкладку
  document.addEventListener('visibilitychange', () => {
    if(!document.hidden) schedule();
  });

  // Экспорт для ручного вызова (пригодится для iframe)
  window.__lessonFit = fit;
})();