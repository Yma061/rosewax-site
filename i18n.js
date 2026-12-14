// Traductions du site : SOURCE UNIQUE de tous les textes.

// Ce fichier n'est pas chargé par les pages : après chaque modification, lancez

//     python build.py

// qui régénère index.html (français) et les pages en/, es/, de/, it/.

// Pour ajouter une langue : copier le bloc "en", le traduire, puis l'ajouter dans LANGS (build.py).

const I18N = {

  fr: {

    "meta.title": "Rosewax – Vos playlists hors ligne sur Windows et Android",

    "meta.desc": "Rosewax : application Windows et Android open source pour organiser vos fichiers audio autorisés et les écouter hors ligne.",

    "lang.label": "Langue",

    "aria.logo": "Rosewax, retour en haut",

    "aria.menu": "Ouvrir le menu",

    "aria.close": "Fermer le menu",

    "a11y.skip": "Aller au contenu",

    "a11y.newtab": "(s’ouvre dans un nouvel onglet)",

    "nav.features": "Fonctionnalités",

    "nav.install": "Installation",

    "nav.faq": "FAQ",

    "nav.source": "Code source",

    "nav.cta": "Voir le projet sur GitHub",

 

    "hero.eyebrow": "Open source · Windows &amp; Android",

    "hero.title": "Gérez vos playlists et écoutez vos fichiers audio <span class=\"grad\">hors ligne</span>",

    "hero.lead": "Rosewax est un projet open source qui associe une application Windows à une application Android. Il permet d’organiser des fichiers audio autorisés et de les synchroniser sur votre réseau local pour les écouter hors ligne.",

    "hero.dl": "Télécharger pour Windows",

    "hero.src": "Voir le code source",

    "hero.note": "Disponible pour Windows 10/11 et Android 8.0 ou version ultérieure.",

    "hero.visual": "Illustration : l’ordinateur envoie une playlist au téléphone via le Wi‑Fi local",

    "sv.computer": "Ordinateur",

    "sv.wifi": "Wi‑Fi local",

    "sv.phone": "Téléphone",

    "sv.sync": "Synchronisation…",

 

    "feat.kicker": "Fonctionnalités",

    "feat.title": "Tout au même endroit",

    "feat.sub": "Une application de bureau pour organiser, une application mobile pour écouter.",

    "feat.1t": "Bibliothèque de playlists",

    "feat.1d": "Créez vos propres playlists sur le téléphone, retirez des titres et changez leur ordre.",

    "feat.2t": "Synchronisation locale",

    "feat.2d": "Copiez une playlist entière ou seulement les titres choisis, par le Wi‑Fi de la maison.",

    "feat.3t": "Lecture hors ligne",

    "feat.3d": "Écoutez les titres copiés sans connexion, en qualité réduite si votre téléphone manque de place.",

    "feat.4t": "Lecteur intégré",

    "feat.4d": "Pochettes, lecture aléatoire, répétition, et écoute en Wi‑Fi depuis le PC sans rien copier.",

 

    "how.kicker": "Comment ça marche ?",

    "how.title": "De l’ordinateur au téléphone",

    "how.sub": "Six étapes, tout reste sur votre réseau local.",

    "step.1t": "Installez et lancez l’application Windows",

    "step.1d": "Aucune installation lourde : double-cliquez sur le programme pour le lancer.",

    "step.2t": "Ajoutez vos fichiers audio",

    "step.2d": "Uniquement des fichiers que vous êtes autorisé à utiliser.",

    "step.3t": "Connectez-vous au même Wi‑Fi",

    "step.3d": "L’ordinateur et le téléphone doivent être sur le même réseau. L’interface de synchronisation s’ouvre en local sur <code>localhost:8888</code>.",

    "step.4t": "Recherchez l’ordinateur depuis Android",

    "step.4d": "Dans l’application, ouvrez l’onglet « Synchro » : l’ordinateur est trouvé automatiquement.",

    "step.5t": "Choisissez une playlist et synchronisez-la",

    "step.5d": "Copiez toute la playlist ou seulement les titres que vous voulez.",

    "step.6t": "Écoutez hors ligne",

    "step.6d": "Retrouvez les fichiers dans votre bibliothèque, même sans connexion.",

 

    "inst.kicker": "Installation",

    "inst.title": "Télécharger l’application",

    "inst.sub": "Version actuelle : <strong>v3.2.0</strong>. Les fichiers sont publiés sur la page des versions GitHub du projet.",

    "inst.win": "Application de bureau pour Windows 10/11.",

    "inst.and": "Application Android compatible avec Android 8.0 ou version ultérieure.",

    "inst.apk": "Télécharger l’APK",

    "inst.notice": "<strong>Installation hors boutique officielle.</strong> L’APK n’est pas distribué via le Google Play Store. Ne l’installez que si vous faites confiance à la source.<ol><li>Téléchargez le fichier <code>.apk</code>.</li><li>Autorisez l’installation depuis des sources inconnues pour l’application utilisée (navigateur ou gestionnaire de fichiers).</li><li>Ouvrez le fichier et installez-le, puis désactivez à nouveau cette autorisation si vous le souhaitez.</li></ol>",

    "inst.verify": "<strong>Vérifier un fichier :</strong> téléchargez toujours depuis la <a href=\"https://github.com/Yma061/Rosewax/releases\" target=\"_blank\" rel=\"noopener\">page officielle des versions</a>. Sous Windows, vous pouvez calculer l’empreinte avec <code>Get-FileHash .\\Rosewax.exe -Algorithm SHA256</code> et la comparer à celle publiée avec la version.",
    "ios.title": "iPhone et iPad",
    "ios.intro": "Il n’y a pas d’application iOS : sur iPhone, utilisez le lecteur web à la maison, et copiez vos playlists sur le téléphone pour les écouter partout.",
    "ios.webt": "À la maison : le lecteur web",
    "ios.webd": "<p>Dans Rosewax sur le PC, ouvrez <strong>Synchro téléphone</strong> et scannez le QR code avec l’appareil photo de l’iPhone.</p><p>Pochettes, recherche, lecture aléatoire et commandes sur l’écran verrouillé. Touchez <strong>Partager → Sur l’écran d’accueil</strong> pour l’ouvrir comme une app.</p><p class=\"ios-note\">L’iPhone doit être sur le même Wi-Fi que le PC (pas en 4G/5G).</p>",
    "ios.vlct": "Partout : avec VLC (gratuit)",
    "ios.vlcd": "<ol><li>Installez <strong>VLC</strong> depuis l’App Store.</li><li>Dans VLC, onglet <strong>Réseau</strong>, activez <strong>Partage via Wi-Fi</strong> : une adresse s’affiche.</li><li>Ouvrez cette adresse dans le navigateur du PC et glissez-y les MP3 du dossier de la playlist (<code>C:\\Users\\&lt;vous&gt;\\Rosewax</code>).</li><li>Les titres restent sur l’iPhone : écoutez-les dans VLC, même hors connexion.</li></ol>",
    "ios.applet": "Dans l’app Musique : par câble",
    "ios.appled": "<ol><li>Sur le PC, installez <strong>Apple Music</strong> et <strong>Appareils Apple</strong> depuis le Microsoft Store.</li><li>Dans Apple Music, importez le dossier de la playlist (<strong>Fichier → Importer</strong>).</li><li>Branchez l’iPhone, ouvrez Appareils Apple, puis <strong>Musique → Synchroniser</strong>.</li></ol><p class=\"ios-note\">Ne fonctionne pas si la synchronisation de la bibliothèque iCloud est activée sur l’iPhone.</p>",

 

    "shots.kicker": "Aperçu",

    "shots.title": "Découvrez l’interface",

    "shots.sub": "Captures de l’application réelle.",

    "shots.soon": "Capture à venir",

    "shot.1t": "Bienvenue",

    "shot.1d": "La présentation au premier lancement.",

    "shot.2t": "Bibliothèque",

    "shot.2d": "Vos playlists synchronisées, avec leurs pochettes.",

    "shot.3t": "Lecteur",

    "shot.3d": "Pochette, aléatoire et répétition.",

    "shot.4t": "Synchronisation",

    "shot.4d": "Le PC est trouvé tout seul, il reste à choisir les playlists.",

    "shots.win": "Application Windows",

    "shots.android": "Application Android",

    "wshot.1t": "Accueil",

    "wshot.1d": "Les actions principales et l’activité récente.",

    "wshot.2t": "Ajout d’une playlist",

    "wshot.2d": "Le suivi titre par titre, en direct.",

    "wshot.3t": "En lecture",

    "wshot.3d": "Pochette, file d’attente, lecture aléatoire.",

    "wshot.4t": "Bibliothèque",

    "wshot.4d": "Vos playlists et une recherche dans tous les titres.",

    "wshot.1a": "Écran d’accueil de Rosewax sur Windows",

    "wshot.2a": "Suivi d’une playlist en cours de téléchargement dans Rosewax",

    "wshot.3a": "Écran En lecture de Rosewax avec la pochette et la file d’attente",

    "wshot.4a": "Bibliothèque de playlists de Rosewax",

    "shot.1a": "Écran de bienvenue de Rosewax sur Android, avec le chat aux écouteurs",

    "shot.2a": "Bibliothèque de playlists de Rosewax sur Android",

    "shot.3a": "Lecteur de Rosewax sur Android, avec la pochette du titre en cours",

    "shot.4a": "Écran de synchronisation de Rosewax sur Android, connecté au PC",

 

    "resp.title": "Utilisation responsable",

    "resp.p1": "Utilisez uniquement des fichiers et contenus que vous possédez ou que vous êtes autorisé à télécharger et à utiliser : vos propres créations, des œuvres sous licence appropriée ou des fichiers autorisés par leur titulaire.",

    "resp.p2": "Le respect des droits d’auteur, des conditions des plateformes et des lois applicables relève de chaque utilisateur. Le projet n’est pas affilié aux plateformes musicales ou vidéo mentionnées dans son code.",

 

    "faq.title": "Questions fréquentes",

    "faq.q1": "Quelles plateformes sont prises en charge ?",

    "faq.a1": "L’application fonctionne sur Windows 10/11 et Android 8.0 ou version ultérieure. Pour les fonctions réellement disponibles dans la version actuelle, consultez la <a href=\"https://github.com/Yma061/Rosewax#readme\" target=\"_blank\" rel=\"noopener\">documentation du projet</a>.",

    "faq.q2": "Est-ce que la lecture fonctionne sans Internet ?",

    "faq.a2": "Oui, pour les fichiers déjà présents sur le téléphone après synchronisation.",

    "faq.q3": "L’ordinateur et le téléphone doivent-ils être sur le même Wi‑Fi ?",

    "faq.a3": "Oui, la synchronisation repose sur le réseau local : le téléphone détecte l’ordinateur via le Wi‑Fi. Le téléphone doit être connecté au Wi‑Fi, pas en 4G ou 5G.",

    "faq.q4": "Le téléchargement est-il sûr ?",

    "faq.a4": "Les fichiers sont distribués par le mainteneur du projet sur GitHub. Comme pour tout programme téléchargé, vérifiez la source et n’installez que les fichiers auxquels vous faites confiance.",

    "faq.q5": "Comment signaler un problème ?",

    "faq.a5": "Ouvrez une <a href=\"https://github.com/Yma061/Rosewax/issues\" target=\"_blank\" rel=\"noopener\">issue sur GitHub</a> en indiquant votre système, la version de l’application et les étapes pour reproduire le problème. N’incluez pas de mots de passe, cookies ou données privées.",

    "faq.q6": "Mon téléphone manque de place, que faire ?",

    "faq.a6": "Dans les réglages de l’app Android, choisissez une qualité réduite (128 ou 96 kbps) : les titres prennent environ un tiers ou moitié moins de place. Vous pouvez aussi ne copier que certains titres, ou écouter une playlist en Wi‑Fi depuis le PC sans rien copier.",

 

    "foot.tag": "Projet open source",

    "foot.src": "Code source : GitHub",

    "foot.issue": "Signaler un problème",

    "foot.license": "Licence",

    "foot.privacy": "Confidentialité",

    "foot.logo": "Logo par @44_emmy.b",

    "foot.disclaimer": "Ce site ne collecte aucune donnée personnelle. La synchronisation s’effectue uniquement sur votre réseau local.<br>Ce projet n’est pas affilié aux services tiers cités dans sa documentation."

  },

 

  en: {

    "meta.title": "Rosewax – Your playlists offline on Windows and Android",

    "meta.desc": "Rosewax: an open-source Windows and Android app to organize your authorized audio files and listen to them offline.",

    "lang.label": "Language",

    "aria.logo": "Rosewax, back to top",

    "aria.menu": "Open menu",

    "aria.close": "Close menu",

    "a11y.skip": "Skip to content",

    "a11y.newtab": "(opens in a new tab)",

    "nav.features": "Features",

    "nav.install": "Installation",

    "nav.faq": "FAQ",

    "nav.source": "Source code",

    "nav.cta": "View the project on GitHub",

 

    "hero.eyebrow": "Open source · Windows &amp; Android",

    "hero.title": "Manage your playlists and listen to your audio files <span class=\"grad\">offline</span>",

    "hero.lead": "Rosewax is an open-source project that pairs a Windows app with an Android app. It lets you organize authorized audio files and sync them over your local network to listen offline.",

    "hero.dl": "Download for Windows",

    "hero.src": "View the source code",

    "hero.note": "Available for Windows 10/11 and Android 8.0 or later.",

    "hero.visual": "Illustration: the computer sends a playlist to the phone over local Wi‑Fi",

    "sv.computer": "Computer",

    "sv.wifi": "Local Wi‑Fi",

    "sv.phone": "Phone",

    "sv.sync": "Syncing…",

 

    "feat.kicker": "Features",

    "feat.title": "Everything in one place",

    "feat.sub": "A desktop app to organize, a mobile app to listen.",

    "feat.1t": "Playlist library",

    "feat.1d": "Create your own playlists on the phone, remove tracks and change their order.",

    "feat.2t": "Local sync",

    "feat.2d": "Copy a whole playlist or only the tracks you pick, over your home Wi‑Fi.",

    "feat.3t": "Offline playback",

    "feat.3d": "Listen to copied tracks without a connection, in a lighter quality if your phone is short on space.",

    "feat.4t": "Built-in player",

    "feat.4d": "Cover art, shuffle, repeat, and Wi‑Fi listening from the PC without copying anything.",

 

    "how.kicker": "How does it work?",

    "how.title": "From computer to phone",

    "how.sub": "Six steps, and everything stays on your local network.",

    "step.1t": "Install and launch the Windows app",

    "step.1d": "No heavy setup: double-click the program to launch it.",

    "step.2t": "Add your audio files",

    "step.2d": "Only files you are authorized to use.",

    "step.3t": "Connect to the same Wi‑Fi",

    "step.3d": "The computer and the phone must be on the same network. The sync interface opens locally at <code>localhost:8888</code>.",

    "step.4t": "Find the computer from Android",

    "step.4d": "In the app, open the “Sync” tab: your computer is found automatically.",

    "step.5t": "Pick a playlist and sync it",

    "step.5d": "Copy the whole playlist or only the tracks you want.",

    "step.6t": "Listen offline",

    "step.6d": "Find the files in your library, even without a connection.",

 

    "inst.kicker": "Installation",

    "inst.title": "Download the app",

    "inst.sub": "Current version: <strong>v3.2.0</strong>. Files are published on the project’s GitHub releases page.",

    "inst.win": "Desktop app for Windows 10/11.",

    "inst.and": "Android app compatible with Android 8.0 or later.",

    "inst.apk": "Download the APK",

    "inst.notice": "<strong>Installed outside the official store.</strong> The APK is not distributed through the Google Play Store. Only install it if you trust the source.<ol><li>Download the <code>.apk</code> file.</li><li>Allow installation from unknown sources for the app you are using (browser or file manager).</li><li>Open the file and install it, then turn that permission back off if you wish.</li></ol>",

    "inst.verify": "<strong>Verify a file:</strong> always download from the <a href=\"https://github.com/Yma061/Rosewax/releases\" target=\"_blank\" rel=\"noopener\">official releases page</a>. On Windows, you can compute the hash with <code>Get-FileHash .\\Rosewax.exe -Algorithm SHA256</code> and compare it with the one published with the release.",
    "ios.title": "iPhone and iPad",
    "ios.intro": "There is no iOS app: on iPhone, use the web player at home, and copy your playlists to the phone to listen anywhere.",
    "ios.webt": "At home: the web player",
    "ios.webd": "<p>In Rosewax on the computer, open <strong>Phone sync</strong> and scan the QR code with the iPhone camera.</p><p>Cover art, search, shuffle and lock-screen controls. Tap <strong>Share → Add to Home Screen</strong> to open it like an app.</p><p class=\"ios-note\">The iPhone must be on the same Wi-Fi as the computer (not on 4G/5G).</p>",
    "ios.vlct": "Anywhere: with VLC (free)",
    "ios.vlcd": "<ol><li>Install <strong>VLC</strong> from the App Store.</li><li>In VLC, open the <strong>Network</strong> tab and turn on <strong>Sharing via WiFi</strong>: an address appears.</li><li>Open that address in the computer’s browser and drop in the MP3 files from the playlist folder (<code>C:\\Users\\&lt;you&gt;\\Rosewax</code>).</li><li>The tracks stay on the iPhone: play them in VLC, even offline.</li></ol>",
    "ios.applet": "In the Music app: with a cable",
    "ios.appled": "<ol><li>On the computer, install <strong>Apple Music</strong> and <strong>Apple Devices</strong> from the Microsoft Store.</li><li>In Apple Music, import the playlist folder (<strong>File → Import</strong>).</li><li>Plug in the iPhone, open Apple Devices, then <strong>Music → Sync</strong>.</li></ol><p class=\"ios-note\">This does not work if iCloud music library sync is turned on on the iPhone.</p>",

 

    "shots.kicker": "Preview",

    "shots.title": "Explore the interface",

    "shots.sub": "Screenshots of the real app.",

    "shots.soon": "Screenshot coming soon",

    "shot.1t": "Welcome",

    "shot.1d": "The introduction on first launch.",

    "shot.2t": "Library",

    "shot.2d": "Your synced playlists, with their cover art.",

    "shot.3t": "Player",

    "shot.3d": "Cover art, shuffle and repeat.",

    "shot.4t": "Sync",

    "shot.4d": "Your PC is found automatically, just pick the playlists.",

    "shots.win": "Windows app",

    "shots.android": "Android app",

    "wshot.1t": "Home",

    "wshot.1d": "The main actions and recent activity.",

    "wshot.2t": "Adding a playlist",

    "wshot.2d": "Live, track-by-track progress.",

    "wshot.3t": "Now playing",

    "wshot.3d": "Cover art, queue, shuffle.",

    "wshot.4t": "Library",

    "wshot.4d": "Your playlists and a search across every track.",

    "wshot.1a": "Rosewax home screen on Windows",

    "wshot.2a": "A playlist being downloaded in Rosewax, track by track",

    "wshot.3a": "Rosewax Now playing screen with cover art and queue",

    "wshot.4a": "Rosewax playlist library",

    "shot.1a": "Rosewax welcome screen on Android, with the cat wearing earphones",

    "shot.2a": "Rosewax playlist library on Android",

    "shot.3a": "Rosewax player on Android, with the current track’s cover art",

    "shot.4a": "Rosewax sync screen on Android, connected to the PC",

 

    "resp.title": "Responsible use",

    "resp.p1": "Only use files and content that you own or are authorized to download and use: your own creations, works under an appropriate license, or files authorized by their rights holder.",

    "resp.p2": "Each user is responsible for respecting copyright, platform terms and applicable laws. The project is not affiliated with the music or video platforms mentioned in its code.",

 

    "faq.title": "Frequently asked questions",

    "faq.q1": "Which platforms are supported?",

    "faq.a1": "The app runs on Windows 10/11 and Android 8.0 or later. For the features actually available in the current version, see the <a href=\"https://github.com/Yma061/Rosewax#readme\" target=\"_blank\" rel=\"noopener\">project documentation</a>.",

    "faq.q2": "Does playback work without Internet?",

    "faq.a2": "Yes, for files already on the phone after syncing.",

    "faq.q3": "Do the computer and the phone need to be on the same Wi‑Fi?",

    "faq.a3": "Yes, syncing relies on the local network: the phone detects the computer over Wi‑Fi. The phone must be on Wi‑Fi, not on 4G or 5G.",

    "faq.q4": "Is the download safe?",

    "faq.a4": "The files are distributed by the project maintainer on GitHub. As with any downloaded program, check the source and only install files you trust.",

    "faq.q5": "How do I report a problem?",

    "faq.a5": "Open an <a href=\"https://github.com/Yma061/Rosewax/issues\" target=\"_blank\" rel=\"noopener\">issue on GitHub</a> with your system, the app version and the steps to reproduce the problem. Do not include passwords, cookies or private data.",

    "faq.q6": "My phone is short on space, what can I do?",

    "faq.a6": "In the Android app’s settings, pick a lighter quality (128 or 96 kbps): tracks take about a third or half less space. You can also copy only some tracks, or listen to a playlist over Wi‑Fi from the PC without copying anything.",

 

    "foot.tag": "Open-source project",

    "foot.src": "Source code: GitHub",

    "foot.issue": "Report a problem",

    "foot.license": "License",

    "foot.privacy": "Privacy",

    "foot.logo": "Logo by @44_emmy.b",

    "foot.disclaimer": "This site does not collect any personal data. Syncing happens only on your local network.<br>This project is not affiliated with the third-party services mentioned in its documentation."

  },

 

  es: {

    "meta.title": "Rosewax – Tus playlists sin conexión en Windows y Android",

    "meta.desc": "Rosewax: aplicación de código abierto para Windows y Android para organizar tus archivos de audio autorizados y escucharlos sin conexión.",

    "lang.label": "Idioma",

    "aria.logo": "Rosewax, volver arriba",

    "aria.menu": "Abrir el menú",

    "aria.close": "Cerrar el menú",

    "a11y.skip": "Ir al contenido",

    "a11y.newtab": "(se abre en una nueva pestaña)",

    "nav.features": "Funciones",

    "nav.install": "Instalación",

    "nav.faq": "FAQ",

    "nav.source": "Código fuente",

    "nav.cta": "Ver el proyecto en GitHub",

 

    "hero.eyebrow": "Código abierto · Windows y Android",

    "hero.title": "Gestiona tus playlists y escucha tus archivos de audio <span class=\"grad\">sin conexión</span>",

    "hero.lead": "Rosewax es un proyecto de código abierto que combina una aplicación para Windows con una aplicación para Android. Permite organizar archivos de audio autorizados y sincronizarlos en tu red local para escucharlos sin conexión.",

    "hero.dl": "Descargar para Windows",

    "hero.src": "Ver el código fuente",

    "hero.note": "Disponible para Windows 10/11 y Android 8.0 o posterior.",

    "hero.visual": "Ilustración: el ordenador envía una playlist al teléfono a través del Wi‑Fi local",

    "sv.computer": "Ordenador",

    "sv.wifi": "Wi‑Fi local",

    "sv.phone": "Teléfono",

    "sv.sync": "Sincronizando…",

 

    "feat.kicker": "Funciones",

    "feat.title": "Todo en un mismo lugar",

    "feat.sub": "Una aplicación de escritorio para organizar y una aplicación móvil para escuchar.",

    "feat.1t": "Biblioteca de playlists",

    "feat.1d": "Crea tus propias playlists en el teléfono, quita canciones y cambia su orden.",

    "feat.2t": "Sincronización local",

    "feat.2d": "Copia una playlist entera o solo las canciones que elijas, por el Wi‑Fi de casa.",

    "feat.3t": "Reproducción sin conexión",

    "feat.3d": "Escucha las canciones copiadas sin conexión, en calidad reducida si tu teléfono va justo de espacio.",

    "feat.4t": "Reproductor integrado",

    "feat.4d": "Portadas, aleatorio, repetición y escucha por Wi‑Fi desde el PC sin copiar nada.",

 

    "how.kicker": "¿Cómo funciona?",

    "how.title": "Del ordenador al teléfono",

    "how.sub": "Seis pasos, y todo se queda en tu red local.",

    "step.1t": "Instala y abre la aplicación de Windows",

    "step.1d": "Sin instalaciones pesadas: haz doble clic en el programa para abrirlo.",

    "step.2t": "Añade tus archivos de audio",

    "step.2d": "Solo archivos que tengas autorización para usar.",

    "step.3t": "Conéctate a la misma red Wi‑Fi",

    "step.3d": "El ordenador y el teléfono deben estar en la misma red. La interfaz de sincronización se abre en local en <code>localhost:8888</code>.",

    "step.4t": "Busca el ordenador desde Android",

    "step.4d": "En la aplicación, abre la pestaña «Sync»: el ordenador se detecta automáticamente.",

    "step.5t": "Elige una playlist y sincronízala",

    "step.5d": "Copia toda la playlist o solo las canciones que quieras.",

    "step.6t": "Escucha sin conexión",

    "step.6d": "Encuentra los archivos en tu biblioteca, incluso sin conexión.",

 

    "inst.kicker": "Instalación",

    "inst.title": "Descargar la aplicación",

    "inst.sub": "Versión actual: <strong>v3.2.0</strong>. Los archivos se publican en la página de versiones de GitHub del proyecto.",

    "inst.win": "Aplicación de escritorio para Windows 10/11.",

    "inst.and": "Aplicación para Android compatible con Android 8.0 o posterior.",

    "inst.apk": "Descargar el APK",

    "inst.notice": "<strong>Instalación fuera de la tienda oficial.</strong> El APK no se distribuye a través de Google Play Store. Instálalo solo si confías en la fuente.<ol><li>Descarga el archivo <code>.apk</code>.</li><li>Permite la instalación desde fuentes desconocidas para la aplicación que uses (navegador o gestor de archivos).</li><li>Abre el archivo e instálalo; después puedes volver a desactivar ese permiso.</li></ol>",

    "inst.verify": "<strong>Verificar un archivo:</strong> descarga siempre desde la <a href=\"https://github.com/Yma061/Rosewax/releases\" target=\"_blank\" rel=\"noopener\">página oficial de versiones</a>. En Windows, puedes calcular la huella con <code>Get-FileHash .\\Rosewax.exe -Algorithm SHA256</code> y compararla con la publicada junto a la versión.",
    "ios.title": "iPhone y iPad",
    "ios.intro": "No hay aplicación para iOS: en el iPhone, usa el reproductor web en casa y copia tus playlists al teléfono para escucharlas en cualquier lugar.",
    "ios.webt": "En casa: el reproductor web",
    "ios.webd": "<p>En Rosewax en el PC, abre <strong>Phone sync</strong> y escanea el código QR con la cámara del iPhone.</p><p>Carátulas, búsqueda, modo aleatorio y controles en la pantalla bloqueada. Toca <strong>Compartir → Añadir a pantalla de inicio</strong> para abrirlo como una app.</p><p class=\"ios-note\">El iPhone debe estar en la misma red Wi-Fi que el PC (no en 4G/5G).</p>",
    "ios.vlct": "En cualquier lugar: con VLC (gratis)",
    "ios.vlcd": "<ol><li>Instala <strong>VLC</strong> desde el App Store.</li><li>En VLC, pestaña <strong>Red</strong>, activa <strong>Compartir vía Wi-Fi</strong>: aparece una dirección.</li><li>Abre esa dirección en el navegador del PC y arrastra los MP3 de la carpeta de la playlist (<code>C:\\Users\\&lt;tú&gt;\\Rosewax</code>).</li><li>Las canciones quedan en el iPhone: escúchalas en VLC, incluso sin conexión.</li></ol>",
    "ios.applet": "En la app Música: con cable",
    "ios.appled": "<ol><li>En el PC, instala <strong>Apple Music</strong> y <strong>Dispositivos Apple</strong> desde Microsoft Store.</li><li>En Apple Music, importa la carpeta de la playlist (<strong>Archivo → Importar</strong>).</li><li>Conecta el iPhone, abre Dispositivos Apple y luego <strong>Música → Sincronizar</strong>.</li></ol><p class=\"ios-note\">No funciona si la sincronización de la biblioteca de iCloud está activada en el iPhone.</p>",

 

    "shots.kicker": "Vista previa",

    "shots.title": "Descubre la interfaz",

    "shots.sub": "Capturas de la aplicación real.",

    "shots.soon": "Captura próximamente",

    "shot.1t": "Bienvenida",

    "shot.1d": "La presentación en el primer inicio.",

    "shot.2t": "Biblioteca",

    "shot.2d": "Tus playlists sincronizadas, con sus portadas.",

    "shot.3t": "Reproductor",

    "shot.3d": "Portada, aleatorio y repetición.",

    "shot.4t": "Sincronización",

    "shot.4d": "El PC se detecta solo, solo queda elegir las playlists.",

    "shots.win": "Aplicación de Windows",

    "shots.android": "Aplicación de Android",

    "wshot.1t": "Inicio",

    "wshot.1d": "Las acciones principales y la actividad reciente.",

    "wshot.2t": "Añadir una playlist",

    "wshot.2d": "El progreso canción por canción, en directo.",

    "wshot.3t": "Reproduciendo",

    "wshot.3d": "Portada, cola de reproducción, modo aleatorio.",

    "wshot.4t": "Biblioteca",

    "wshot.4d": "Tus playlists y una búsqueda en todas las canciones.",

    "wshot.1a": "Pantalla de inicio de Rosewax en Windows",

    "wshot.2a": "Una playlist descargándose en Rosewax, canción por canción",

    "wshot.3a": "Pantalla de reproducción de Rosewax con portada y cola",

    "wshot.4a": "Biblioteca de playlists de Rosewax",

    "shot.1a": "Pantalla de bienvenida de Rosewax en Android, con el gato con auriculares",

    "shot.2a": "Biblioteca de playlists de Rosewax en Android",

    "shot.3a": "Reproductor de Rosewax en Android, con la portada de la canción actual",

    "shot.4a": "Pantalla de sincronización de Rosewax en Android, conectada al PC",

 

    "resp.title": "Uso responsable",

    "resp.p1": "Utiliza únicamente archivos y contenidos que te pertenezcan o que tengas autorización para descargar y usar: tus propias creaciones, obras con una licencia adecuada o archivos autorizados por su titular.",

    "resp.p2": "Cada usuario es responsable de respetar los derechos de autor, las condiciones de las plataformas y las leyes aplicables. El proyecto no está afiliado a las plataformas de música o vídeo mencionadas en su código.",

 

    "faq.title": "Preguntas frecuentes",

    "faq.q1": "¿Qué plataformas son compatibles?",

    "faq.a1": "La aplicación funciona en Windows 10/11 y Android 8.0 o posterior. Para conocer las funciones disponibles en la versión actual, consulta la <a href=\"https://github.com/Yma061/Rosewax#readme\" target=\"_blank\" rel=\"noopener\">documentación del proyecto</a>.",

    "faq.q2": "¿Funciona la reproducción sin Internet?",

    "faq.a2": "Sí, para los archivos que ya están en el teléfono tras la sincronización.",

    "faq.q3": "¿El ordenador y el teléfono deben estar en la misma red Wi‑Fi?",

    "faq.a3": "Sí, la sincronización se basa en la red local: el teléfono detecta el ordenador a través del Wi‑Fi. El teléfono debe estar conectado al Wi‑Fi, no en 4G o 5G.",

    "faq.q4": "¿Es segura la descarga?",

    "faq.a4": "Los archivos los distribuye el responsable del proyecto en GitHub. Como con cualquier programa descargado, comprueba la fuente e instala solo los archivos en los que confíes.",

    "faq.q5": "¿Cómo informo de un problema?",

    "faq.a5": "Abre una <a href=\"https://github.com/Yma061/Rosewax/issues\" target=\"_blank\" rel=\"noopener\">issue en GitHub</a> indicando tu sistema, la versión de la aplicación y los pasos para reproducir el problema. No incluyas contraseñas, cookies ni datos privados.",

    "faq.q6": "Mi teléfono no tiene espacio, ¿qué hago?",

    "faq.a6": "En los ajustes de la app Android, elige una calidad reducida (128 o 96 kbps): las canciones ocupan aproximadamente un tercio o la mitad menos. También puedes copiar solo algunas canciones, o escuchar una playlist por Wi‑Fi desde el PC sin copiar nada.",

 

    "foot.tag": "Proyecto de código abierto",

    "foot.src": "Código fuente: GitHub",

    "foot.issue": "Informar de un problema",

    "foot.license": "Licencia",

    "foot.privacy": "Privacidad",

    "foot.logo": "Logo de @44_emmy.b",

    "foot.disclaimer": "Este sitio no recopila ningún dato personal. La sincronización se realiza únicamente en tu red local.<br>Este proyecto no está afiliado a los servicios de terceros citados en su documentación."

  },

 

  de: {

    "meta.title": "Rosewax – Deine Playlists offline auf Windows und Android",

    "meta.desc": "Rosewax: Open-Source-App für Windows und Android, um deine erlaubten Audiodateien zu organisieren und offline anzuhören.",

    "lang.label": "Sprache",

    "aria.logo": "Rosewax, nach oben",

    "aria.menu": "Menü öffnen",

    "aria.close": "Menü schließen",

    "a11y.skip": "Zum Inhalt springen",

    "a11y.newtab": "(öffnet in einem neuen Tab)",

    "nav.features": "Funktionen",

    "nav.install": "Installation",

    "nav.faq": "FAQ",

    "nav.source": "Quellcode",

    "nav.cta": "Projekt auf GitHub ansehen",

 

    "hero.eyebrow": "Open Source · Windows &amp; Android",

    "hero.title": "Verwalte deine Playlists und höre deine Audiodateien <span class=\"grad\">offline</span>",

    "hero.lead": "Rosewax ist ein Open-Source-Projekt, das eine Windows-App mit einer Android-App verbindet. Damit organisierst du erlaubte Audiodateien und synchronisierst sie über dein lokales Netzwerk, um sie offline zu hören.",

    "hero.dl": "Für Windows herunterladen",

    "hero.src": "Quellcode ansehen",

    "hero.note": "Verfügbar für Windows 10/11 und Android 8.0 oder neuer.",

    "hero.visual": "Illustration: Der Computer sendet eine Playlist über das lokale WLAN an das Smartphone",

    "sv.computer": "Computer",

    "sv.wifi": "Lokales WLAN",

    "sv.phone": "Smartphone",

    "sv.sync": "Synchronisiere…",

 

    "feat.kicker": "Funktionen",

    "feat.title": "Alles an einem Ort",

    "feat.sub": "Eine Desktop-App zum Organisieren, eine Mobile-App zum Hören.",

    "feat.1t": "Playlist-Bibliothek",

    "feat.1d": "Erstelle eigene Playlists auf dem Smartphone, entferne Titel und ändere ihre Reihenfolge.",

    "feat.2t": "Lokale Synchronisierung",

    "feat.2d": "Kopiere eine ganze Playlist oder nur ausgewählte Titel über dein WLAN zu Hause.",

    "feat.3t": "Offline-Wiedergabe",

    "feat.3d": "Höre kopierte Titel ohne Verbindung, in geringerer Qualität, wenn dein Smartphone wenig Speicher hat.",

    "feat.4t": "Integrierter Player",

    "feat.4d": "Cover, Zufallswiedergabe, Wiederholen und Hören per WLAN vom PC, ohne etwas zu kopieren.",

 

    "how.kicker": "Wie funktioniert es?",

    "how.title": "Vom Computer aufs Smartphone",

    "how.sub": "Sechs Schritte, alles bleibt in deinem lokalen Netzwerk.",

    "step.1t": "Windows-App installieren und starten",

    "step.1d": "Keine aufwendige Installation: Doppelklick auf das Programm genügt.",

    "step.2t": "Audiodateien hinzufügen",

    "step.2d": "Nur Dateien, die du verwenden darfst.",

    "step.3t": "Mit demselben WLAN verbinden",

    "step.3d": "Computer und Smartphone müssen im selben Netzwerk sein. Die Sync-Oberfläche öffnet sich lokal unter <code>localhost:8888</code>.",

    "step.4t": "Computer in Android suchen",

    "step.4d": "Öffne in der App den Tab „Sync“: Der Computer wird automatisch gefunden.",

    "step.5t": "Playlist auswählen und synchronisieren",

    "step.5d": "Kopiere die ganze Playlist oder nur die Titel, die du möchtest.",

    "step.6t": "Offline hören",

    "step.6d": "Finde die Dateien in deiner Bibliothek – auch ohne Verbindung.",

 

    "inst.kicker": "Installation",

    "inst.title": "App herunterladen",

    "inst.sub": "Aktuelle Version: <strong>v3.2.0</strong>. Die Dateien werden auf der GitHub-Release-Seite des Projekts veröffentlicht.",

    "inst.win": "Desktop-App für Windows 10/11.",

    "inst.and": "Android-App, kompatibel mit Android 8.0 oder neuer.",

    "inst.apk": "APK herunterladen",

    "inst.notice": "<strong>Installation außerhalb des offiziellen Stores.</strong> Die APK wird nicht über den Google Play Store verteilt. Installiere sie nur, wenn du der Quelle vertraust.<ol><li>Lade die <code>.apk</code>-Datei herunter.</li><li>Erlaube die Installation aus unbekannten Quellen für die verwendete App (Browser oder Dateimanager).</li><li>Öffne die Datei, installiere sie und deaktiviere die Berechtigung danach bei Bedarf wieder.</li></ol>",

    "inst.verify": "<strong>Datei prüfen:</strong> Lade immer von der <a href=\"https://github.com/Yma061/Rosewax/releases\" target=\"_blank\" rel=\"noopener\">offiziellen Release-Seite</a> herunter. Unter Windows kannst du den Hash mit <code>Get-FileHash .\\Rosewax.exe -Algorithm SHA256</code> berechnen und mit dem zur Version veröffentlichten Wert vergleichen.",
    "ios.title": "iPhone und iPad",
    "ios.intro": "Es gibt keine iOS-App: Nutze auf dem iPhone zu Hause den Web-Player und kopiere deine Playlists aufs Telefon, um sie überall zu hören.",
    "ios.webt": "Zu Hause: der Web-Player",
    "ios.webd": "<p>Öffne in Rosewax auf dem PC <strong>Phone sync</strong> und scanne den QR-Code mit der iPhone-Kamera.</p><p>Cover, Suche, Zufallswiedergabe und Steuerung auf dem Sperrbildschirm. Tippe auf <strong>Teilen → Zum Home-Bildschirm</strong>, um ihn wie eine App zu öffnen.</p><p class=\"ios-note\">Das iPhone muss im selben WLAN wie der PC sein (nicht über 4G/5G).</p>",
    "ios.vlct": "Überall: mit VLC (kostenlos)",
    "ios.vlcd": "<ol><li>Installiere <strong>VLC</strong> aus dem App Store.</li><li>Aktiviere in VLC im Tab <strong>Netzwerk</strong> die Option <strong>Teilen über WLAN</strong>: Eine Adresse wird angezeigt.</li><li>Öffne diese Adresse im Browser des PCs und ziehe die MP3-Dateien aus dem Playlist-Ordner hinein (<code>C:\\Users\\&lt;du&gt;\\Rosewax</code>).</li><li>Die Titel bleiben auf dem iPhone: Höre sie in VLC, auch offline.</li></ol>",
    "ios.applet": "In der Musik-App: per Kabel",
    "ios.appled": "<ol><li>Installiere auf dem PC <strong>Apple Music</strong> und <strong>Apple Geräte</strong> aus dem Microsoft Store.</li><li>Importiere in Apple Music den Playlist-Ordner (<strong>Datei → Importieren</strong>).</li><li>Schließe das iPhone an, öffne Apple Geräte und dann <strong>Musik → Synchronisieren</strong>.</li></ol><p class=\"ios-note\">Funktioniert nicht, wenn auf dem iPhone die iCloud-Musikmediathek aktiviert ist.</p>",

 

    "shots.kicker": "Vorschau",

    "shots.title": "Die Oberfläche entdecken",

    "shots.sub": "Screenshots der echten App.",

    "shots.soon": "Screenshot folgt",

    "shot.1t": "Willkommen",

    "shot.1d": "Die Einführung beim ersten Start.",

    "shot.2t": "Bibliothek",

    "shot.2d": "Deine synchronisierten Playlists mit ihren Covern.",

    "shot.3t": "Player",

    "shot.3d": "Cover, Zufallswiedergabe und Wiederholen.",

    "shot.4t": "Synchronisierung",

    "shot.4d": "Der PC wird automatisch gefunden, du wählst nur die Playlists.",

    "shots.win": "Windows-App",

    "shots.android": "Android-App",

    "wshot.1t": "Startseite",

    "wshot.1d": "Die wichtigsten Aktionen und die letzten Aktivitäten.",

    "wshot.2t": "Playlist hinzufügen",

    "wshot.2d": "Der Fortschritt Titel für Titel, live.",

    "wshot.3t": "Wiedergabe",

    "wshot.3d": "Cover, Warteschlange, Zufallswiedergabe.",

    "wshot.4t": "Bibliothek",

    "wshot.4d": "Deine Playlists und eine Suche über alle Titel.",

    "wshot.1a": "Rosewax-Startseite unter Windows",

    "wshot.2a": "Eine Playlist wird in Rosewax Titel für Titel heruntergeladen",

    "wshot.3a": "Rosewax-Wiedergabe mit Cover und Warteschlange",

    "wshot.4a": "Rosewax-Playlist-Bibliothek",

    "shot.1a": "Willkommensbildschirm von Rosewax auf Android mit der Katze mit Kopfhörern",

    "shot.2a": "Playlist-Bibliothek von Rosewax auf Android",

    "shot.3a": "Player von Rosewax auf Android mit dem Cover des aktuellen Titels",

    "shot.4a": "Synchronisierungsbildschirm von Rosewax auf Android, mit dem PC verbunden",

 

    "resp.title": "Verantwortungsvolle Nutzung",

    "resp.p1": "Verwende nur Dateien und Inhalte, die dir gehören oder die du herunterladen und nutzen darfst: eigene Werke, Werke mit passender Lizenz oder vom Rechteinhaber freigegebene Dateien.",

    "resp.p2": "Jede Nutzerin und jeder Nutzer ist selbst für die Einhaltung von Urheberrecht, Plattformbedingungen und geltenden Gesetzen verantwortlich. Das Projekt ist nicht mit den im Code erwähnten Musik- oder Videoplattformen verbunden.",

 

    "faq.title": "Häufige Fragen",

    "faq.q1": "Welche Plattformen werden unterstützt?",

    "faq.a1": "Die App läuft unter Windows 10/11 und Android 8.0 oder neuer. Welche Funktionen in der aktuellen Version verfügbar sind, steht in der <a href=\"https://github.com/Yma061/Rosewax#readme\" target=\"_blank\" rel=\"noopener\">Projektdokumentation</a>.",

    "faq.q2": "Funktioniert die Wiedergabe ohne Internet?",

    "faq.a2": "Ja, für Dateien, die nach der Synchronisierung bereits auf dem Smartphone sind.",

    "faq.q3": "Müssen Computer und Smartphone im selben WLAN sein?",

    "faq.a3": "Ja, die Synchronisierung läuft über das lokale Netzwerk: Das Smartphone erkennt den Computer über das WLAN. Das Smartphone muss im WLAN sein, nicht im 4G- oder 5G-Netz.",

    "faq.q4": "Ist der Download sicher?",

    "faq.a4": "Die Dateien werden vom Projektbetreuer auf GitHub bereitgestellt. Wie bei jedem heruntergeladenen Programm gilt: Prüfe die Quelle und installiere nur Dateien, denen du vertraust.",

    "faq.q5": "Wie melde ich ein Problem?",

    "faq.a5": "Eröffne ein <a href=\"https://github.com/Yma061/Rosewax/issues\" target=\"_blank\" rel=\"noopener\">Issue auf GitHub</a> mit deinem System, der App-Version und den Schritten zur Reproduktion. Gib keine Passwörter, Cookies oder privaten Daten an.",

    "faq.q6": "Mein Smartphone hat zu wenig Speicher, was tun?",

    "faq.a6": "Wähle in den Einstellungen der Android-App eine geringere Qualität (128 oder 96 kbps): Die Titel brauchen etwa ein Drittel bzw. die Hälfte weniger Platz. Du kannst auch nur einige Titel kopieren oder eine Playlist per WLAN vom PC hören, ohne etwas zu kopieren.",

 

    "foot.tag": "Open-Source-Projekt",

    "foot.src": "Quellcode: GitHub",

    "foot.issue": "Problem melden",

    "foot.license": "Lizenz",

    "foot.privacy": "Datenschutz",

    "foot.logo": "Logo von @44_emmy.b",

    "foot.disclaimer": "Diese Website erhebt keine personenbezogenen Daten. Die Synchronisierung erfolgt ausschließlich in deinem lokalen Netzwerk.<br>Dieses Projekt ist nicht mit den in seiner Dokumentation genannten Drittanbietern verbunden."

  },

 

  it: {

    "meta.title": "Rosewax – Le tue playlist offline su Windows e Android",

    "meta.desc": "Rosewax: app open source per Windows e Android per organizzare i tuoi file audio autorizzati e ascoltarli offline.",

    "lang.label": "Lingua",

    "aria.logo": "Rosewax, torna su",

    "aria.menu": "Apri il menu",

    "aria.close": "Chiudi il menu",

    "a11y.skip": "Vai al contenuto",

    "a11y.newtab": "(si apre in una nuova scheda)",

    "nav.features": "Funzionalità",

    "nav.install": "Installazione",

    "nav.faq": "FAQ",

    "nav.source": "Codice sorgente",

    "nav.cta": "Vedi il progetto su GitHub",

 

    "hero.eyebrow": "Open source · Windows &amp; Android",

    "hero.title": "Gestisci le tue playlist e ascolta i tuoi file audio <span class=\"grad\">offline</span>",

    "hero.lead": "Rosewax è un progetto open source che unisce un’app per Windows a un’app per Android. Permette di organizzare file audio autorizzati e sincronizzarli sulla rete locale per ascoltarli offline.",

    "hero.dl": "Scarica per Windows",

    "hero.src": "Vedi il codice sorgente",

    "hero.note": "Disponibile per Windows 10/11 e Android 8.0 o successivo.",

    "hero.visual": "Illustrazione: il computer invia una playlist al telefono tramite il Wi‑Fi locale",

    "sv.computer": "Computer",

    "sv.wifi": "Wi‑Fi locale",

    "sv.phone": "Telefono",

    "sv.sync": "Sincronizzazione…",

 

    "feat.kicker": "Funzionalità",

    "feat.title": "Tutto in un unico posto",

    "feat.sub": "Un’app desktop per organizzare, un’app mobile per ascoltare.",

    "feat.1t": "Libreria di playlist",

    "feat.1d": "Crea le tue playlist sul telefono, togli brani e cambia il loro ordine.",

    "feat.2t": "Sincronizzazione locale",

    "feat.2d": "Copia una playlist intera o solo i brani scelti, tramite il Wi‑Fi di casa.",

    "feat.3t": "Ascolto offline",

    "feat.3d": "Ascolta i brani copiati senza connessione, in qualità ridotta se il telefono ha poco spazio.",

    "feat.4t": "Lettore integrato",

    "feat.4d": "Copertine, riproduzione casuale, ripetizione e ascolto in Wi‑Fi dal PC senza copiare nulla.",

 

    "how.kicker": "Come funziona?",

    "how.title": "Dal computer al telefono",

    "how.sub": "Sei passaggi, e tutto resta sulla tua rete locale.",

    "step.1t": "Installa e avvia l’app per Windows",

    "step.1d": "Nessuna installazione pesante: fai doppio clic sul programma per avviarlo.",

    "step.2t": "Aggiungi i tuoi file audio",

    "step.2d": "Solo file che sei autorizzato a utilizzare.",

    "step.3t": "Connettiti alla stessa rete Wi‑Fi",

    "step.3d": "Computer e telefono devono essere sulla stessa rete. L’interfaccia di sincronizzazione si apre in locale su <code>localhost:8888</code>.",

    "step.4t": "Cerca il computer da Android",

    "step.4d": "Nell’app, apri la scheda «Sync»: il computer viene trovato automaticamente.",

    "step.5t": "Scegli una playlist e sincronizzala",

    "step.5d": "Copia tutta la playlist o solo i brani che vuoi.",

    "step.6t": "Ascolta offline",

    "step.6d": "Ritrova i file nella tua libreria, anche senza connessione.",

 

    "inst.kicker": "Installazione",

    "inst.title": "Scarica l’app",

    "inst.sub": "Versione attuale: <strong>v3.2.0</strong>. I file sono pubblicati nella pagina delle release GitHub del progetto.",

    "inst.win": "App desktop per Windows 10/11.",

    "inst.and": "App Android compatibile con Android 8.0 o successivo.",

    "inst.apk": "Scarica l’APK",

    "inst.notice": "<strong>Installazione al di fuori dello store ufficiale.</strong> L’APK non è distribuito tramite Google Play Store. Installalo solo se ti fidi della fonte.<ol><li>Scarica il file <code>.apk</code>.</li><li>Consenti l’installazione da origini sconosciute per l’app che usi (browser o file manager).</li><li>Apri il file e installalo, poi disattiva di nuovo l’autorizzazione se lo desideri.</li></ol>",

    "inst.verify": "<strong>Verifica un file:</strong> scarica sempre dalla <a href=\"https://github.com/Yma061/Rosewax/releases\" target=\"_blank\" rel=\"noopener\">pagina ufficiale delle release</a>. Su Windows puoi calcolare l’impronta con <code>Get-FileHash .\\Rosewax.exe -Algorithm SHA256</code> e confrontarla con quella pubblicata insieme alla versione.",
    "ios.title": "iPhone e iPad",
    "ios.intro": "Non esiste un’app per iOS: su iPhone usa il lettore web a casa e copia le tue playlist sul telefono per ascoltarle ovunque.",
    "ios.webt": "A casa: il lettore web",
    "ios.webd": "<p>In Rosewax sul PC, apri <strong>Phone sync</strong> e inquadra il codice QR con la fotocamera dell’iPhone.</p><p>Copertine, ricerca, riproduzione casuale e controlli sulla schermata di blocco. Tocca <strong>Condividi → Aggiungi alla schermata Home</strong> per aprirlo come un’app.</p><p class=\"ios-note\">L’iPhone deve essere sulla stessa rete Wi-Fi del PC (non in 4G/5G).</p>",
    "ios.vlct": "Ovunque: con VLC (gratuito)",
    "ios.vlcd": "<ol><li>Installa <strong>VLC</strong> dall’App Store.</li><li>In VLC, scheda <strong>Rete</strong>, attiva <strong>Condivisione via Wi-Fi</strong>: compare un indirizzo.</li><li>Apri quell’indirizzo nel browser del PC e trascina i file MP3 della cartella della playlist (<code>C:\\Users\\&lt;tu&gt;\\Rosewax</code>).</li><li>I brani restano sull’iPhone: ascoltali in VLC, anche offline.</li></ol>",
    "ios.applet": "Nell’app Musica: con il cavo",
    "ios.appled": "<ol><li>Sul PC, installa <strong>Apple Music</strong> e <strong>Dispositivi Apple</strong> dal Microsoft Store.</li><li>In Apple Music, importa la cartella della playlist (<strong>File → Importa</strong>).</li><li>Collega l’iPhone, apri Dispositivi Apple, poi <strong>Musica → Sincronizza</strong>.</li></ol><p class=\"ios-note\">Non funziona se sull’iPhone è attiva la sincronizzazione della libreria iCloud.</p>",

 

    "shots.kicker": "Anteprima",

    "shots.title": "Scopri l’interfaccia",

    "shots.sub": "Schermate dell’app reale.",

    "shots.soon": "Schermata in arrivo",

    "shot.1t": "Benvenuto",

    "shot.1d": "La presentazione al primo avvio.",

    "shot.2t": "Libreria",

    "shot.2d": "Le tue playlist sincronizzate, con le copertine.",

    "shot.3t": "Lettore",

    "shot.3d": "Copertina, riproduzione casuale e ripetizione.",

    "shot.4t": "Sincronizzazione",

    "shot.4d": "Il PC viene trovato da solo, basta scegliere le playlist.",

    "shots.win": "App per Windows",

    "shots.android": "App per Android",

    "wshot.1t": "Home",

    "wshot.1d": "Le azioni principali e l’attività recente.",

    "wshot.2t": "Aggiunta di una playlist",

    "wshot.2d": "L’avanzamento brano per brano, in diretta.",

    "wshot.3t": "In riproduzione",

    "wshot.3d": "Copertina, coda, riproduzione casuale.",

    "wshot.4t": "Libreria",

    "wshot.4d": "Le tue playlist e una ricerca in tutti i brani.",

    "wshot.1a": "Schermata iniziale di Rosewax su Windows",

    "wshot.2a": "Una playlist in download su Rosewax, brano per brano",

    "wshot.3a": "Schermata In riproduzione di Rosewax con copertina e coda",

    "wshot.4a": "Libreria di playlist di Rosewax",

    "shot.1a": "Schermata di benvenuto di Rosewax su Android, con il gatto con gli auricolari",

    "shot.2a": "Libreria di playlist di Rosewax su Android",

    "shot.3a": "Lettore di Rosewax su Android, con la copertina del brano in corso",

    "shot.4a": "Schermata di sincronizzazione di Rosewax su Android, collegata al PC",

 

    "resp.title": "Uso responsabile",

    "resp.p1": "Usa solo file e contenuti di tua proprietà o che sei autorizzato a scaricare e utilizzare: le tue creazioni, opere con licenza adeguata o file autorizzati dal titolare dei diritti.",

    "resp.p2": "Il rispetto del diritto d’autore, dei termini delle piattaforme e delle leggi applicabili è responsabilità di ciascun utente. Il progetto non è affiliato alle piattaforme musicali o video citate nel suo codice.",

 

    "faq.title": "Domande frequenti",

    "faq.q1": "Quali piattaforme sono supportate?",

    "faq.a1": "L’app funziona su Windows 10/11 e Android 8.0 o successivo. Per le funzioni effettivamente disponibili nella versione attuale, consulta la <a href=\"https://github.com/Yma061/Rosewax#readme\" target=\"_blank\" rel=\"noopener\">documentazione del progetto</a>.",

    "faq.q2": "La riproduzione funziona senza Internet?",

    "faq.a2": "Sì, per i file già presenti sul telefono dopo la sincronizzazione.",

    "faq.q3": "Computer e telefono devono essere sulla stessa rete Wi‑Fi?",

    "faq.a3": "Sì, la sincronizzazione si basa sulla rete locale: il telefono rileva il computer tramite il Wi‑Fi. Il telefono deve essere connesso al Wi‑Fi, non in 4G o 5G.",

    "faq.q4": "Il download è sicuro?",

    "faq.a4": "I file sono distribuiti dal manutentore del progetto su GitHub. Come per qualsiasi programma scaricato, verifica la fonte e installa solo i file di cui ti fidi.",

    "faq.q5": "Come segnalo un problema?",

    "faq.a5": "Apri una <a href=\"https://github.com/Yma061/Rosewax/issues\" target=\"_blank\" rel=\"noopener\">issue su GitHub</a> indicando il tuo sistema, la versione dell’app e i passaggi per riprodurre il problema. Non includere password, cookie o dati privati.",

    "faq.q6": "Il mio telefono ha poco spazio, cosa faccio?",

    "faq.a6": "Nelle impostazioni dell’app Android, scegli una qualità ridotta (128 o 96 kbps): i brani occupano circa un terzo o la metà di spazio in meno. Puoi anche copiare solo alcuni brani, o ascoltare una playlist in Wi‑Fi dal PC senza copiare nulla.",

 

    "foot.tag": "Progetto open source",

    "foot.src": "Codice sorgente: GitHub",

    "foot.issue": "Segnala un problema",

    "foot.license": "Licenza",

    "foot.privacy": "Privacy",

    "foot.logo": "Logo di @44_emmy.b",

    "foot.disclaimer": "Questo sito non raccoglie alcun dato personale. La sincronizzazione avviene esclusivamente sulla tua rete locale.<br>Questo progetto non è affiliato ai servizi di terze parti citati nella sua documentazione."

  }

};

