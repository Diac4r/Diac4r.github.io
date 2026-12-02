// Page d'invitation de Convoi (convoi/, club/, amis/), ouverte par les liens que l'app partage (src/lib/invite.ts).
// Android : ouvre Convoi, ou sa page Google Play s'il n'est pas installé. iPhone : Convoi n'est pas encore sur l'App
// Store, la page explique Expo Go. Quand l'app déclare ce site (liens d'app), elle s'ouvre sans passer par ici.
(function () {
  var PROJECT = '2feabc74-f3ae-46bd-8d6d-81566bed3630';
  var PACKAGE = 'fr.convoi.app';
  var PLAY = 'https://play.google.com/store/apps/details?id=' + PACKAGE;
  var EXPO_GO_IOS = 'https://apps.apple.com/app/expo-go/id982107779';

  var screen = document.body.getAttribute('data-screen'); // convoi, club ou amis : l'écran de l'app à ouvrir
  var key = screen === 'amis' ? 'code' : 'join';
  var q = new URLSearchParams(location.search);
  var code = (q.get(key) || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12);
  var sdk = /^\d{2,3}$/.test(q.get('sdk') || '') ? q.get('sdk') : '58'; // version d'Expo de l'app, pour Expo Go
  var param = code ? key + '=' + code : '';

  var fr = /^fr/i.test(navigator.language || '');
  var t = function (f, e) { return fr ? f : e; };
  var ua = navigator.userAgent;
  var android = /Android/i.test(ua);
  var ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  var openAndroid = 'intent://' + screen + (param ? '?' + param : '') + '#Intent;scheme=convoi;package=' + PACKAGE +
    ';S.browser_fallback_url=' + encodeURIComponent(PLAY) + ';end';
  var openExpoGo = 'exp://u.expo.dev/' + PROJECT + '/--/' + screen + '?' + (param ? param + '&' : '') +
    'channel-name=main&runtime-version=exposdk:' + sdk + '.0.0';

  var titles = {
    convoi: t('Tu es invité dans un convoi', 'You’re invited to a convoy'),
    club: t('Tu es invité dans un club', 'You’re invited to a club'),
    amis: t('Rejoins-moi sur Convoi', 'Join me on Convoi'),
  };
  var codeLabels = {
    convoi: t('Code du convoi', 'Convoy code'),
    club: t('Code du club', 'Club code'),
    amis: t('Code ami', 'Friend code'),
  };

  var main = document.querySelector('main');
  function add(tag, text, cls) {
    var el = document.createElement(tag);
    if (text) el.textContent = text;
    if (cls) el.className = cls;
    main.appendChild(el);
    return el;
  }
  function button(text, href, secondary) {
    var a = add('a', text, secondary ? 'button secondary' : 'button');
    a.href = href;
    return a;
  }

  document.documentElement.lang = fr ? 'fr' : 'en';
  document.title = titles[screen] + ' · Convoi';
  add('h1', titles[screen]);
  add('p', t('Convoi, l’app pour rouler ensemble.', 'Convoi, the app for driving together.'), 'muted');
  if (code) {
    add('p', codeLabels[screen], 'label');
    add('p', code, 'code');
  }

  if (android) {
    button(t('Ouvrir dans Convoi', 'Open in Convoi'), openAndroid);
    add('p', t(
      'Pas encore l’app ? Le bouton ouvre Google Play. Une fois Convoi installé, reviens sur ce lien, ou entre le code dans l’app.',
      'Don’t have the app yet? The button opens Google Play. Once Convoi is installed, come back to this link, or enter the code in the app.',
    ), 'muted');
  } else if (ios) {
    add('p', t(
      'Convoi arrive bientôt sur l’App Store. En attendant, essaie-le gratuitement avec Expo Go :',
      'Convoi is coming soon to the App Store. Meanwhile, try it for free with Expo Go:',
    ));
    button(t('1. Installer Expo Go', '1. Install Expo Go'), EXPO_GO_IOS, true);
    button(t('2. Ouvrir Convoi dans Expo Go', '2. Open Convoi in Expo Go'), openExpoGo);
    add('p', t(
      'S’il reste bloqué au chargement : ferme complètement Expo Go et rouvre ce lien.',
      'If it gets stuck loading: fully close Expo Go and open this link again.',
    ), 'muted');
  } else {
    add('p', t('Ouvre ce lien sur ton téléphone.', 'Open this link on your phone.'));
    button(t('Convoi sur Google Play', 'Convoi on Google Play'), PLAY, true);
  }
})();
