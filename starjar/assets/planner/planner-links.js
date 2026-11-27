// Carry campaign attribution through the planner without persisting form entries.
(function () {
  const incoming = new URLSearchParams(location.search);
  const campaign = new URLSearchParams();
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'utm_id']) {
    if (incoming.get(key)) campaign.set(key, incoming.get(key));
  }

  function attributed(path) {
    const url = new URL(path, location.href);
    if (campaign.size) url.search = campaign.toString();
    return url.href;
  }

  for (const link of document.querySelectorAll('[data-planner-app], [data-planner-language]')) {
    link.href = attributed(link.href);
  }
  document.querySelector('#lang').addEventListener('change', event => {
    const target = document.querySelector('[data-planner-language="' + event.target.value + '"]');
    if (target) location.assign(target.href);
  });

  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || typeof window.trackAnalyticsEvent !== 'function') return;
    const name = link.hasAttribute('data-planner-pdf') ? 'planner_pdf_click' :
      link.hasAttribute('data-planner-app') ? 'planner_app_click' : null;
    if (name) window.trackAnalyticsEvent(name, { planner_language: document.documentElement.lang });
  });
})();
