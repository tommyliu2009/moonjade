const tabs = [...document.querySelectorAll('[role="tab"]')];
const panels = [...document.querySelectorAll('[role="tabpanel"]')];

if (tabs.length && panels.length) {
  function selectTab(tab) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    panels.forEach((p) => {
      const on = p.getAttribute('aria-labelledby') === tab.id;
      if (on) {
        p.removeAttribute('hidden');
        p.tabIndex = 0;
      } else {
        p.setAttribute('hidden', 'until-found');
        p.removeAttribute('tabindex');
      }
    });
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      let idx = i;
      if (e.key === 'ArrowRight') idx = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') idx = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') idx = 0;
      else if (e.key === 'End') idx = tabs.length - 1;
      else return;
      e.preventDefault();
      tabs[idx].focus();
      selectTab(tabs[idx]);
    });
  });

  panels.forEach((p) => {
    p.addEventListener('beforematch', () => {
      const t = document.getElementById(p.getAttribute('aria-labelledby'));
      if (t) selectTab(t);
    });
  });
}
