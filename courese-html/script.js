(function(){

    try{

      var saved = localStorage.getItem('theme');

      var theme = saved || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

      document.documentElement.setAttribute('data-theme', theme);

    }catch(e){

      document.documentElement.setAttribute('data-theme', 'light');

    }

  })();

(function(){

    var btn = document.getElementById('themeToggle');

    function updateLabel(){

      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';

      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');

    }

    updateLabel();

    btn.addEventListener('click', function(){

      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';

      document.documentElement.setAttribute('data-theme', next);

      try{ localStorage.setItem('theme', next); }catch(e){}

      updateLabel();

    });

  })();
