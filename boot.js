/* Static bootstrap for the loading screen. Kept external so the CSP can
 * forbid inline scripts. */
performance.mark('cc:html-start');

(function () {
  function updateLoadingText() {
    try {
      const isLogoutInProgress = localStorage.getItem('circuitcourt_logout_in_progress') === 'true';
      const selectedLanguage = localStorage.getItem('selectedLanguage');
      const language = selectedLanguage || 'fr';

      const loadingMessages = {
        en: 'Loading...',
        fr: 'Chargement...',
        ty: 'E tatari nei...',
        es: 'Cargando...',
        de: 'Lädt...',
        zh: '加载中...',
        ja: '読み込み中...',
        ru: 'Загрузка...',
        ar: 'جاري التحميل...',
        pt: 'Carregando...',
        id: 'Memuat...'
      };

      const logoutMessages = {
        en: 'Logging out...',
        fr: 'Déconnexion en cours...',
        ty: 'E haere atu nei...',
        es: 'Cerrando sesión...',
        de: 'Wird abgemeldet...',
        zh: '正在登出...',
        ja: 'ログアウト中...',
        ru: 'Выход из системы...',
        ar: 'جاري تسجيل الخروج...',
        pt: 'Desconectando...',
        id: 'Sedang keluar...'
      };

      const loadingTextElement = document.getElementById('loading-text');
      if (!loadingTextElement) return;

      let message;
      if (isLogoutInProgress) {
        message = logoutMessages[language] || logoutMessages.fr;
        localStorage.removeItem('circuitcourt_logout_in_progress');
      } else {
        message = loadingMessages[language] || loadingMessages.fr;
      }
      loadingTextElement.textContent = message;
    } catch (error) {
      console.warn('[LoadingScreen] Failed to update loading text:', error);
    }
  }

  updateLoadingText();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateLoadingText);
  }
})();
