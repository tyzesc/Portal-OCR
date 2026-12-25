let defaults = { sid: '', psw: '', autologin: false, timeout: 1000, lang: 'TW' };

// The page adds its language click handlers a little after loading,
// so keep clicking until the language changes (5 seconds at most).
function selectLanguage(lang, done, tries = 50) {
    const link = document.getElementById(lang === 'EN' ? 'lnkEN' : 'lnkTW');
    const selected = () => !link || link.classList.contains('lnkLangShow');

    if (!selected()) link.click();
    if (selected() || tries === 0) return done();
    setTimeout(() => selectLanguage(lang, done, tries - 1), 100);
}

chrome.storage.sync.get(defaults, settings => {
    document.getElementById('Txt_UserID').value = settings.sid;
    document.getElementById('Txt_Password').value = settings.psw;

    selectLanguage(settings.lang, () => {
        if (settings.autologin) {
            setTimeout(() => {
                document.querySelector('#ibnSubmit').click();
            }, settings.timeout);
        }
    });
})