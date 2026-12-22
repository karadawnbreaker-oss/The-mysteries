/* Theme switcher: Paper (default), Midnight (black), Forest, Ink & Sand. */
(function(){
  var KEY='unresolved-theme-v1';
  var THEMES={paper:'Paper',midnight:'Midnight',forest:'Forest',ink:'Ink & Sand'};
  var root=document.documentElement;
  var toggle=document.getElementById('theme-toggle');
  var menu=document.getElementById('theme-menu');
  if(!toggle||!menu)return;

  function current(){
    var stored=null;
    try{stored=localStorage.getItem(KEY)}catch(e){}
    if(stored&&THEMES[stored])return stored;
    var sys=window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches?'midnight':'paper';
    return sys;
  }
  function paint(name){
    if(name==='paper'){root.removeAttribute('data-theme')}else{root.setAttribute('data-theme',name)}
    root.setAttribute('data-theme-choice',name);
    menu.querySelectorAll('[data-theme]').forEach(function(b){
      b.setAttribute('aria-checked',String(b.dataset.theme===name));
    });
    toggle.setAttribute('aria-label','Change colour theme. Current theme: '+THEMES[name]);
    var meta=document.querySelector('meta[name="theme-color"]');
    if(meta)meta.setAttribute('content',name==='paper'?'#1f2b26':(name==='forest'?'#151a13':(name==='ink'?'#10161d':'#111312')));
  }
  function set(name){
    if(!THEMES[name])return;
    try{localStorage.setItem(KEY,name)}catch(e){}
    paint(name);
  }
  function open(){
    menu.hidden=false;toggle.setAttribute('aria-expanded','true');
    var active=menu.querySelector('[aria-checked="true"]');
    if(active)active.focus();
  }
  function close(refocus){
    menu.hidden=true;toggle.setAttribute('aria-expanded','false');
    if(refocus)toggle.focus();
  }

  paint(current());

  toggle.addEventListener('click',function(e){
    e.stopPropagation();
    if(menu.hidden){open()}else{close(true)}
  });
  menu.addEventListener('click',function(e){
    var btn=e.target.closest('[data-theme]');
    if(btn){set(btn.dataset.theme);close(true)}
  });
  document.addEventListener('click',function(e){
    if(!menu.hidden&&!menu.contains(e.target)&&e.target!==toggle&&!toggle.contains(e.target))close(false);
  });
  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&!menu.hidden){close(true)}
    if(!menu.hidden&&(e.key==='ArrowDown'||e.key==='ArrowUp')){
      var items=[].slice.call(menu.querySelectorAll('[data-theme]'));
      var i=items.indexOf(document.activeElement);
      if(i>-1){e.preventDefault();var n=(i+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;items[n].focus()}
    }
  });
  // if the visitor has never chosen, follow the system setting live
  if(window.matchMedia){
    var mq=window.matchMedia('(prefers-color-scheme: dark)');
    var onChange=function(){var stored=null;try{stored=localStorage.getItem(KEY)}catch(e){};if(!stored){paint(mq.matches?'midnight':'paper')}};
    if(mq.addEventListener)mq.addEventListener('change',onChange);else if(mq.addListener)mq.addListener(onChange);
  }
})();
