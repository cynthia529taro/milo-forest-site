const canvas = document.querySelector('#unity-canvas');
const loading = document.querySelector('#unity-loading-bar');
const progress = document.querySelector('#progress');
const label = document.querySelector('#progress-label');
const fullscreen = document.querySelector('#fullscreen');
const notice = document.querySelector('#notice');

function showError(message) {
  label.textContent = 'The game could not open. Refresh to try again, or return to the home page.';
  loading.style.display = 'grid';
  progress.hidden = true;
  notice.textContent = String(message);
  notice.hidden = false;
}

const config = {
  dataUrl: './Build/play.data.unityweb?v=adventure-1',
  frameworkUrl: './Build/play.framework.js.unityweb?v=adventure-1',
  codeUrl: './Build/play.wasm.unityweb?v=adventure-1',
  streamingAssetsUrl: 'StreamingAssets',
  companyName: 'Non-full-time Developers',
  productName: "Milo's Forest Adventure",
  productVersion: '1.0',
  autoSyncPersistentDataPath: true,
  onQuit: () => location.assign('../'),
  showBanner: (message, type) => {
    if (type === 'error') showError(message);
    else console.warn(message);
  }
};

if (typeof createUnityInstance === 'function') {
  createUnityInstance(canvas, config, fraction => {
    progress.value = fraction;
    label.textContent = 'Opening the forest… ' + Math.round(fraction * 100) + '%';
  }).then(game => {
    loading.style.display = 'none';
    fullscreen.disabled = false;
    fullscreen.addEventListener('click', () => game.SetFullscreen(1));
  }).catch(showError);
} else {
  showError('The Unity web player could not load.');
}
