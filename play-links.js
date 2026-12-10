if (location.protocol === 'file:') {
  const help = document.createElement('dialog');
  help.setAttribute('aria-labelledby', 'local-title');
  help.innerHTML = '<h2 id="local-title">Start the local preview</h2><p>Run the preview launcher in the downloaded folder, then select Play in browser on the page it opens.</p><form method="dialog"><button>Got it</button></form>';
  document.body.append(help);
  for (const link of document.querySelectorAll('a.play')) {
    link.addEventListener('click', event => {
      event.preventDefault();
      help.showModal();
    });
  }
}
