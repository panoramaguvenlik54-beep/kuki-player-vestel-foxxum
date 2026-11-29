/* KUKİ PLAYER Foxxum V4.2: protected device registration and manual code rotation. */
(function (window,document) {
'use strict';
var API='https://jelkfpfpqaialuwhelhd.supabase.co/functions/v1/kuki-device-api';
var STORE='kuki_foxxum_device_identity_v1', LEGAL='kuki_foxxum_legal_v1';
var IDB_NAME='kuki_foxxum_identity_v1', IDB_STORE='identity', idChecked=false, attempted=false, repaired=false, deletedOnServer=false;
var screen='legal', device=null, authorized=false, busy=false, playerHls=null, playerTs=null, currentLive=null;
var server='',username='',password='', dataLoaded=false, loading=false, overlayTimer=null;
var lists={live:[],movies:[],series:[]},cats={live:[],movies:[],series:[]};
var choice={live:'all',movies:'all',series:'all'}, lastType='movies',selected=null,episode=null;
var favorites={},cache={},liveFullscreen=false;
var exitDialogOpen=false,exitBeforeFocus=null,exitBusy=false;
var remoteBackAt=0,remoteBackGuard=false;
var heroMovies=[],heroIndex=0,heroTimer=null,demoMode=false,sessionGeneration=0,accountExpiry='',repairAt=0,legalFirst=false,modalOpen=false,modalReturn=null,pinCapture=false,pinDraft='',playItem=null,playKind='',resumeAt=0,historyAt=0,historyData=null,historyAccount='',batchState={},lang=read('kuki_lang_v44')||'en';
var APP_UA='by.kizmaz',uaBlocked=false,cachePending=null,cacheJob=0,recoveryTimer=null,userPaused=false,nextTimer=null,nextItem=null,nextOpen=false,playerHideTimer=null,trackPanelOpen=false,trackReturnId='',vodLastControl='play-toggle',vodBuffering=false,vodBufferMessage='',vodStopping=false,vodSourceGeneration=0,seriesEpisodes=null,chosenSeason='';
var pinDialogOpen=false,pinValue='',pinSuccess=null,pinPreviousFocus=null;
var adultUnlocked={live:'',movies:'',series:''},vodScrubActive=false,vodScrubTime=0; 
var dictionary=[["CANLI TV","LIVE TV","LIVE-TV","TV EN DIRECT"],["FİLMLER","MOVIES","FILME","FILMS"],["DİZİLER","SERIES","SERIEN","SÉRIES"],["AYARLAR","SETTINGS","EINSTELLUNGEN","PARAMÈTRES"],["Canlı TV","Live TV","Live-TV","TV en direct"],["Filmler","Movies","Filme","Films"],["Diziler","Series","Serien","Séries"],["Ayarlar","Settings","Einstellungen","Paramètres"],["← Menü","← Menu","← Menü","← Menu"],["← Geri","← Back","← Zurück","← Retour"],["Geri","Back","Zurück","Retour"],["Kategoriler","Categories","Kategorien","Catégories"],["Kanallar","Channels","Sender","Chaînes"],["TÜMÜ","ALL","ALLE","TOUT"],["♥ FAVORİLER","♥ FAVORITES","♥ FAVORITEN","♥ FAVORIS"],["Kanallarda ara...","Search channels...","Sender suchen...","Rechercher des chaînes..."],["Tüm filmlerde ara...","Search movies...","Filme suchen...","Rechercher des films..."],["Tüm dizilerde ara...","Search series...","Serien suchen...","Rechercher des séries..."],["VİZYONDAKİ FİLMLER","FEATURED MOVIES","AKTUELLE FILME","FILMS À L’AFFICHE"],["İçerikler hazırlanıyor...","Preparing content...","Inhalte werden vorbereitet...","Préparation des contenus..."],["Tekrar dene","Retry","Erneut versuchen","Réessayer"],["İçerik yüklenemedi. Tekrar deneyin.","Content could not load. Please retry.","Inhalte konnten nicht geladen werden.","Impossible de charger les contenus."],["Ebeveyn Kontrolü","Parental control","Kindersicherung","Contrôle parental"],["EBEVEYN KONTROLÜ","PARENTAL CONTROL","KINDERSICHERUNG","CONTRÔLE PARENTAL"],["Uygulama Dili","App language","App-Sprache","Langue de l’application"],["Oynatıcı Motoru","Player engine","Player-Engine","Moteur de lecture"],["Altyazı Dili","Subtitle language","Untertitelsprache","Langue des sous-titres"],["Altyazı Ayarları","Subtitle settings","Untertiteleinstellungen","Paramètres des sous-titres"],["Altyazı","Subtitles","Untertitel","Sous-titres"],["Ses Dili","Audio language","Audiosprache","Langue audio"],["Otomatik","Automatic","Automatisch","Automatique"],["Açık","On","Ein","Activé"],["Kapalı","Off","Aus","Désactivé"],["KAPALI","OFF","AUS","DÉSACTIVÉ"],["Listeyi Yenile","Refresh list","Liste aktualisieren","Actualiser la liste"],["Hesaptan Çıkış","Sign out","Abmelden","Déconnexion"],["PIN Değiştir","Change PIN","PIN ändern","Modifier le PIN"],["Mevcut PIN kodunu girin.","Enter current PIN.","Aktuelle PIN eingeben.","Saisissez le PIN actuel."],["Yeni 4 haneli PIN girin.","Enter a new 4-digit PIN.","Neue vierstellige PIN eingeben.","Saisissez un nouveau PIN à 4 chiffres."],["Yeni PIN kodunu tekrar girin.","Confirm new PIN.","Neue PIN bestätigen.","Confirmez le nouveau PIN."],["PIN değiştirildi.","PIN changed.","PIN geändert.","PIN modifié."],["PIN kodları eşleşmiyor.","PINs do not match.","PINs stimmen nicht überein.","Les PIN ne correspondent pas."],["4 haneli PIN giriniz.","Enter 4-digit PIN.","Vierstellige PIN eingeben.","Saisissez le PIN à 4 chiffres."],["Yanlış PIN. Tekrar deneyin.","Wrong PIN. Try again.","Falsche PIN. Erneut versuchen.","PIN incorrect. Réessayez."],["SİL","DELETE","LÖSCHEN","EFFACER"],["İPTAL","CANCEL","ABBRECHEN","ANNULER"],["EVET","YES","JA","OUI"],["HAYIR","NO","NEIN","NON"],["Uygulamadan çıkmak istiyor musunuz?","Exit the app?","App verlassen?","Quitter l’application ?"],["Kaldığınız yerden devam etmek ister misiniz?","Resume from where you left off?","Wiedergabe fortsetzen?","Reprendre la lecture ?"],["Baştan başlat","Start over","Von Anfang an","Recommencer"],["Devam et","Resume","Fortsetzen","Reprendre"],["İZLENDİ","WATCHED","GESEHEN","VU"],["Yükleniyor...","Loading...","Wird geladen...","Chargement..."],["Film Ayrıntıları","Movie details","Filmdetails","Détails du film"],["Dizi Ayrıntıları","Series details","Seriendetails","Détails de la série"],["İçerik Ayrıntıları","Content details","Inhaltsdetails","Détails du contenu"],["▶ HEMEN BAŞLAT","▶ PLAY NOW","▶ JETZT ABSPIELEN","▶ LIRE"],["♥ FAVORİ","♥ FAVORITE","♥ FAVORIT","♥ FAVORI"],["♥ FAVORİDEN ÇIKAR","♥ REMOVE FAVORITE","♥ FAVORIT ENTFERNEN","♥ RETIRER DES FAVORIS"],["SEZON","SEASON","STAFFEL","SAISON"],["Bölüm","Episode","Folge","Épisode"],["Bölümler getiriliyor...","Loading episodes...","Folgen werden geladen...","Chargement des épisodes..."],["Bölüm bilgileri alınamadı.","Could not load episodes.","Folgen nicht verfügbar.","Épisodes indisponibles."],["Sezon bilgileri bulunamadı.","No seasons found.","Keine Staffeln gefunden.","Aucune saison trouvée."],["Bu sezonda bölüm bulunamadı.","No episodes in this season.","Keine Folgen in dieser Staffel.","Aucun épisode dans cette saison."],["Açıklama bulunamadı.","No description available.","Keine Beschreibung.","Aucune description."],["ŞU AN OYNATILAN PROGRAM","NOW PLAYING","JETZT","EN COURS"],["SONRAKİ PROGRAM","UP NEXT","ALS NÄCHSTES","À SUIVRE"],["Program bilgisi yok","No program information","Keine Programminformation","Aucune information"],["Kanal Seçilmedi","No channel selected","Kein Sender ausgewählt","Aucune chaîne sélectionnée"],["Kanal seçilmedi","No channel selected","Kein Sender ausgewählt","Aucune chaîne sélectionnée"],["Video alanı hazır","Video ready","Video bereit","Vidéo prête"],["Liste hazırlanıyor...","Preparing list...","Liste wird vorbereitet...","Préparation de la liste..."],["Seçilen bölümde içerik bulunamadı.","No content found.","Keine Inhalte gefunden.","Aucun contenu trouvé."],["İçerikler henüz alınamadı. Sunucu erişimini kontrol edin.","Content unavailable. Check server.","Inhalte nicht verfügbar. Server prüfen.","Contenus indisponibles. Vérifiez le serveur."],["Film kataloğu","Movie catalog","Filmkatalog","Catalogue de films"],["Dizi kataloğu","Series catalog","Serienkatalog","Catalogue de séries"],["içerik","items","Einträge","éléments"],["Boyut","Size","Größe","Taille"],["Renk","Color","Farbe","Couleur"],["Stil","Style","Stil","Style"],["Küçük","Small","Klein","Petit"],["Normal","Normal","Normal","Normal"],["Büyük","Large","Groß","Grand"],["Beyaz","White","Weiß","Blanc"],["Sarı","Yellow","Gelb","Jaune"],["Yeşil","Green","Grün","Vert"],["Mavi","Blue","Blau","Bleu"],["Kırmızı","Red","Rot","Rouge"],["Kenarlıklı","Outline","Kontur","Contour"],["Gölgeli","Shadow","Schatten","Ombre"],["Siyah arka plan","Black background","Schwarzer Hintergrund","Fond noir"],["Bu cihazın hesabını kaldırıp yeni eşleştirme kodu oluşturulsun mu?","Sign out and request a new device code?","Abmelden und neuen Gerätecode anfordern?","Se déconnecter et demander un nouveau code ?"],["Yayın yükleniyor...","Loading stream...","Stream wird geladen...","Chargement du flux..."],["Bu içerikte ileri/geri sarma desteklenmiyor.","Seeking is not supported.","Spulen nicht unterstützt.","Recherche non prise en charge."],["Favorilerden çıkarıldı.","Removed from favorites.","Aus Favoriten entfernt.","Retiré des favoris."],["Favorilere eklendi.","Added to favorites.","Zu Favoriten hinzugefügt.","Ajouté aux favoris."],["Sonraki bölüm","Next episode","Nächste Folge","Épisode suivant"],["Sonraki bölüm otomatik başlayacak.","The next episode will start automatically.","Die nächste Folge startet automatisch.","L’épisode suivant démarre automatiquement."],["Şimdi Başlat","Play now","Jetzt abspielen","Lire maintenant"],["Yeniden bağlanılıyor...","Reconnecting...","Verbindung wird wiederhergestellt...","Reconnexion..."],["Yayın bağlantısı kurulamadı.","Unable to reconnect to the stream.","Stream-Verbindung fehlgeschlagen.","Impossible de reconnecter le flux."],["Yetişkin içeriği — PIN girin.","Adult content — enter PIN.","Inhalt für Erwachsene — PIN eingeben.","Contenu adulte — saisissez le PIN."],["Yetişkin kanalı — PIN girin.","Adult channel — enter PIN.","Erwachsenensender — PIN eingeben.","Chaîne adulte — saisissez le PIN."],["Bu klasör için 4 haneli PIN girin.","Enter the 4-digit PIN for this folder.","Vierstellige PIN für diesen Ordner eingeben.","Saisissez le PIN à 4 chiffres pour ce dossier."],["PIN: 0000 (varsayılan)","PIN: 0000 (default)","PIN: 0000 (Standard)","PIN : 0000 (par défaut)"],["Geçerli yayın bağlantısı bulunamadı.","No valid stream URL found.","Keine gültige Stream-URL gefunden.","Aucune URL de flux valide."],["Oynatmak için OK tuşuna basın.","Press OK to play.","Zum Abspielen OK drücken.","Appuyez sur OK pour lire."],["Video başlatılamadı.","Could not start video.","Video konnte nicht gestartet werden.","Impossible de lancer la vidéo."],["Yayın oynatılamadı. Video biçimi, HTTPS, CORS ve TV desteğini kontrol edin.","Unable to play. Check format, HTTPS, CORS and TV support.","Wiedergabe nicht möglich. Format, HTTPS, CORS und TV prüfen.","Lecture impossible. Vérifiez le format, HTTPS, CORS et le téléviseur."],["Bu Vestel tarayıcısında HLS oynatma desteği bulunamadı.","HLS is not supported by this TV browser.","Dieser TV-Browser unterstützt HLS nicht.","Ce navigateur TV ne prend pas en charge HLS."],["HLS akışı çözümlenemedi.","Could not decode the HLS stream.","HLS-Stream konnte nicht dekodiert werden.","Impossible de décoder le flux HLS."],["HLS başlatılamadı.","Could not start HLS.","HLS konnte nicht gestartet werden.","Impossible de démarrer HLS."],["Kanal listesi boş.","Channel list is empty.","Senderliste ist leer.","La liste des chaînes est vide."],["Bu yayında konum değiştirilemedi.","Could not seek in this stream.","Spulen in diesem Stream nicht möglich.","Impossible de rechercher dans ce flux."],["Bu filmde zaman çubuğu kullanılamıyor.","Timeline unavailable for this movie.","Zeitleiste für diesen Film nicht verfügbar.","Barre de progression indisponible."],["Bu filmde belirtilen dakikaya gidilemedi.","Could not seek to that position.","Position konnte nicht erreicht werden.","Impossible d’atteindre cette position."],["Oynatıcı komutu desteklenmiyor.","Player command not supported.","Player-Befehl nicht unterstützt.","Commande non prise en charge."],["TV bu medya parçasını seçemedi.","The TV could not select this track.","TV konnte diese Spur nicht auswählen.","Le téléviseur n’a pas pu sélectionner cette piste."],["Bu Xtream içeriğinde altyazı parçası yok.","No subtitles available for this content.","Keine Untertitel für diesen Inhalt verfügbar.","Aucun sous-titre disponible."],["Bu içerikte seçilebilir parça bulunamadı.","No selectable tracks for this content.","Keine auswählbaren Spuren verfügbar.","Aucune piste sélectionnable."],["Uygulama yeniden başlatılıyor. Lütfen ana ekranın tekrar açılmasını bekleyin.","Restarting the app.","App wird neu gestartet.","Redémarrage de l’application."],["Web App Tester yeniden yüklemeyi engellediyse aynı adresi bir kez yeniden açın.","If reload is blocked, reopen the same address.","Bei blockiertem Neuladen dieselbe Adresse erneut öffnen.","Si le rechargement est bloqué, rouvrez la même adresse."],["Hesaptan çıkış başarısız: ","Sign-out failed: ","Abmeldung fehlgeschlagen: ","Échec de la déconnexion : "],["Uygulamadan çıkılıyor...","Exiting the app...","App wird beendet...","Fermeture de l’application..."],["Otomatik çıkış TV tarafından engellendi. Kumandanın EXIT veya HOME tuşuyla çıkabilirsiniz.","Use EXIT or HOME on the remote to close the app.","Mit EXIT oder HOME auf der Fernbedienung schließen.","Utilisez EXIT ou HOME pour fermer l’application."],["Seçilen İçerik","Selected content","Ausgewählter Inhalt","Contenu sélectionné"],["Duraklat","Pause","Pause","Pause"],["Oynat","Play","Abspielen","Lire"],["Kullanıcı adı","Username","Benutzername","Nom d’utilisateur"],["Bitiş tarihi","Expiry date","Ablaufdatum","Date d’expiration"],["Sınırsız","Unlimited","Unbegrenzt","Illimité"],["Parça","Track","Spur","Piste"],["GİT","GO","GEHEN","ALLER"],["Yetişkin kategorisi: ","Adult category: ","Erwachsenenkategorie: ","Catégorie adulte : "],["Sunucu hatası","Server error","Serverfehler","Erreur du serveur"],["Zaman aşımı","Timeout","Zeitüberschreitung","Délai dépassé"],["Geçersiz liste yanıtı","Invalid list response","Ungültige Listenantwort","Réponse de liste invalide"],["Ağ / CORS","Network / CORS","Netzwerk / CORS","Réseau / CORS"],["Geçersiz JSON","Invalid JSON","Ungültiges JSON","JSON invalide"],["Cihaz kontrol ediliyor...","Checking device...","Gerät wird geprüft...","Vérification de l’appareil..."],["Aktivasyon bekleniyor...","Waiting for activation...","Warten auf Aktivierung...","En attente d’activation..."],["Cihaz etkinleştirildi. Uygulama açılıyor...","Device activated. Opening app...","Gerät aktiviert. App wird geöffnet...","Appareil activé. Ouverture..."],["Bağlantı veya doğrulama başarısız. Tekrar deneniyor...","Connection or verification failed. Retrying...","Verbindung oder Prüfung fehlgeschlagen. Neuer Versuch...","Connexion ou vérification échouée. Nouvel essai..."],["Cihazın yeniden kaydı bekleniyor...","Waiting to register device again...","Warten auf erneute Registrierung...","En attente d’une nouvelle inscription..."],["Cihaz kaydı silindi. Yeni kod alınıyor...","Device record removed. Requesting a new code...","Gerät gelöscht. Neuer Code wird angefordert...","Appareil supprimé. Demande d’un nouveau code..."],["Yeni kod alınıyor...","Requesting a new code...","Neuer Code wird angefordert...","Demande d’un nouveau code..."],["Kod yenilenemedi. Tekrar deneniyor...","Could not renew code. Retrying...","Code konnte nicht erneuert werden. Neuer Versuch...","Impossible de renouveler le code. Nouvel essai..."],["Sunucudan geçersiz kod geldi.","Invalid code from server.","Ungültiger Servercode.","Code serveur invalide."],["Geçerli kod bekleniyor. Tekrar yükle ile deneyin.","Waiting for a valid code. Use RELOAD to retry.","Warten auf gültigen Code. Mit NEU LADEN wiederholen.","En attente d’un code valide. Rechargez pour réessayer."],["Cihaz aktivasyonu bekleniyor...","Waiting for device activation...","Warten auf Geräteaktivierung...","En attente de l’activation..."],["Kayıt tamamlanmadı. Tekrar yükleye basın.","Registration incomplete. Press RELOAD to retry.","Registrierung unvollständig. NEU LADEN drücken.","Inscription incomplète. Rechargez pour réessayer."],["Kalıcı TV depolaması kullanılamıyor.","Persistent TV storage is unavailable.","Dauerhafter TV-Speicher nicht verfügbar.","Stockage permanent indisponible."],["Kayıt başarısız. Tekrar yükleye basın.","Registration failed. Press RELOAD to retry.","Registrierung fehlgeschlagen. NEU LADEN drücken.","Inscription échouée. Rechargez pour réessayer."],["Geçersiz kayıt yanıtı.","Invalid registration response.","Ungültige Registrierungsantwort.","Réponse d’inscription invalide."],["Lütfen cihaz kontrolünü bekleyin.","Please wait for the device check.","Bitte Geräteprüfung abwarten.","Veuillez attendre la vérification."],["Önce cihazınızı etkinleştirin.","Please activate your device first.","Bitte zuerst das Gerät aktivieren.","Activez d’abord votre appareil."],["Yeni kod kontrol ediliyor...","Checking new code...","Neuer Code wird geprüft...","Vérification du nouveau code..."],["Cihaz hafızasına kod kaydedilemedi.","Device storage could not save the code.","Gerätespeicher konnte den Code nicht speichern.","Impossible d’enregistrer le code."],["Bu bir altyazı ön izlemesidir.","This is a subtitle preview.","Dies ist eine Untertitelvorschau.","Ceci est un aperçu des sous-titres."],["Tam ekran","Full screen","Vollbild","Plein écran"],["İlerleme","Progress","Fortschritt","Progression"],["Önceki","Previous","Zurück","Précédent"],["Sonraki","Next","Weiter","Suivant"],["10 saniye geri","10 seconds back","10 Sekunden zurück","Reculer de 10 secondes"],["10 saniye ileri","10 seconds forward","10 Sekunden vor","Avancer de 10 secondes"],["Oynat / Duraklat","Play / pause","Abspielen / Pause","Lecture / pause"],["Uygulamayı yeniden başlat","Restart application","App neu starten","Redémarrer l’application"],["Yükleniyor","Loading","Wird geladen","Chargement"],["CİHAZINIZ HAZIR","YOUR DEVICE IS READY","IHR GERÄT IST BEREIT","VOTRE APPAREIL EST PRÊT"],["YÜKLEMEK İÇİN TARA","SCAN TO UPLOAD","ZUM HOCHLADEN SCANNEN","SCANNER POUR AJOUTER"],["↻ TEKRAR YÜKLE","↻ RELOAD","↻ NEU LADEN","↻ RECHARGER"],["▶ DEMO","▶ DEMO","▶ DEMO","▶ DÉMO"],["üzerinden kanal listenizi ekleyin.","to upload your playlist.","um Ihre Wiedergabeliste hinzuzufügen.","pour ajouter votre liste de lecture."],["6 haneli kodu girin:","Enter the 6-digit code at","Geben Sie den sechsstelligen Code ein unter","Saisissez le code à six chiffres sur"],["Telefonunuzla QR kodunu tarayın veya şu adresi açın:","Scan the QR code with your phone or visit","Scannen Sie den QR-Code oder besuchen Sie","Scannez le QR code ou rendez-vous sur"],[". Cihaz kodunu girip hesabınızı ekleyin. Aktivasyon sonrası uygulama otomatik devam eder.",". Enter your device code and add your account. The app will continue automatically after activation.",". Geben Sie den Gerätecode ein und fügen Sie Ihr Konto hinzu. Nach Aktivierung geht es automatisch weiter.",". Saisissez le code de l’appareil et ajoutez votre compte. L’application continue automatiquement après activation."],["KUKİ PLAYER yalnızca medya oynatıcıdır. Üçüncü taraf yayın içeriklerini satmaz, sağlamaz veya dağıtmaz.","KUKİ PLAYER is a media player only. It does not sell, provide or distribute third-party streaming content.","KUKİ PLAYER ist nur ein Mediaplayer. Er verkauft, liefert oder verbreitet keine fremden Streaming-Inhalte.","KUKİ PLAYER est uniquement un lecteur multimédia. Il ne vend, ne fournit ni ne distribue de contenus tiers."]],iconUris={"tv":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////AAD/////////gAD/////////gAD/////////gAD/////////gAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAIAAAAPgAD4AAMAAAAPgAD4AAPAAAAPgAD4AAPwAAAPgAD4AAP8AAAPgAD4AAP/AAAPgAD4AAP/gAAPgAD4AAP/4AAPgAD4AAP/+AAPgAD4AAP//gAPgAD4AAP//4APgAD4AAP//gAPgAD4AAP/+AAPgAD4AAP/4AAPgAD4AAP/gAAPgAD4AAP/AAAPgAD4AAP8AAAPgAD4AAPwAAAPgAD4AAPAAAAPgAD4AAMAAAAPgAD4AAIAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD/////////gAD/////////gAD/////////gAD/////////gAB/////////AAAAAAA+AAAAAAAAAAA+AAAAAAAAAAA+AAAAAAAAAAA+AAAAAAAAAAA+AAAAAAAAAf///8AAAAAAA////+AAAAAAA////+AAAAAAA////+AAAAAAAf///8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC4cqFse117ggAAAABJRU5ErkJggg==","movies":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAAAAAcAAAAAAAAAAP+AAAAAAAAAP/+AAAAAAAAH//+AAAAAAAD///+AAAAAAB///+eAAAAAA////AeAAAAA////gAfAAAAf///+AAfAAAP///w/AAfAAH///4AfgAPAAP//8AAPgAPAAP//+AAPwAPAAP+A/AAH4D/gAHgAfgAD///gAHgAPgAB///gAHgAPwA////AAHwAH4f///gAAHwAD////wAAAHwAP///4AAAADwH///4AAAAADz///8AAAAAAD/////////AAD/////////gAD/////////gAD/////////gAD/////////gAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD/////////gAD/////////gAD/////////gAD/////////gAB/////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATl7oyoL+MqgAAAABJRU5ErkJggg==","series":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////AAD/////////gAD/////////gAD/////////gAD/////////gAD4D4AAAPgPgAD4D4AAAPgPgAD4D4AAAPgPgAD4D4AAAPgPgAD4D4AAAPgPgAD4D4AAAPgPgAD4D4AAAPgPgAD4D4AAAPgPgAD4D4AAAPgPgAD//4AAAP//gAD//4AAAP//gAD//4AAAP//gAD//4AAAP//gAD//4IAAP//gAD4D4MAAPgPgAD4D4OAAPgPgAD4D4PgAPgPgAD4D4PwAPgPgAD4D4P8APgPgAD4D4P+APgPgAD4D4P/APgPgAD4D4P/wPgPgAD4D4P/4PgPgAD4D4P/+PgPgAD4D4P/4PgPgAD4D4P/wPgPgAD4D4P/APgPgAD4D4P+APgPgAD4D4P8APgPgAD4D4PwAPgPgAD4D4PgAPgPgAD4D4OAAPgPgAD4D4MAAPgPgAD//4IAAP//gAD//4AAAP//gAD//4AAAP//gAD//4AAAP//gAD//4AAAP//gAD4D4AAAPgPgAD4D4AAAPgPgAD4D4AAAPgPgAD4D4AAAPgPgAD4D4AAAPgPgAD4D4AAAPgPgAD4D4AAAPgPgAD4D4AAAPgPgAD4D4AAAPgPgAD/////////gAD/////////gAD/////////gAD/////////gAB/////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD30e67jbDfNQAAAABJRU5ErkJggg==","settings":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAIAAAAAAAAAAA+AAAAAAAAAAB/AAAAAAAAAAB/AAAAAAAAAAD/AAAAAAAAAAD/AAAAAAAAAAD/AAAAAAAAAAD/AAAAAAAAAAf/8AAAAAAD4D///gPgAAAH8P///4fwAAAH+f///8/wAAAH///////wAAAH///////wAAAH//4IP//wAAAD//AAB//gAAAB/+AAA//AAAAA/4AAAP+AAAAA/4AAAP+AAAAB/wAAAH/AAAAD/gA+AD/gAAAD+AH/wA/gAAAH+Af/8A/wAAAH8A//+AfwAAAH4B///APwAAAP4D+A/gP4AAAP4D8AfgP4AAAPwH4APwH4AAD/wHwAHwH/gAP/wHgADwH/4Af/wPgAD4H/8Af/wPgAD4H/8A//4PgAD4P/8Af/wPgAD4H/8Af/wPgAD4H/8AP/wHgADwH/4AD/wHwAHwH/gAAPwH4APwH4AAAP4D8AfgP4AAAP4D+A/gP4AAAH4B///APwAAAH8A//+AfwAAAH+Af/8A/wAAAD+AH/wA/gAAAD/gA+AD/gAAAB/wAAAH/AAAAA/4AAAP+AAAAA/4AAAP+AAAAB/+AAA//AAAAD//AAB//gAAAH//4IP//wAAAH///////wAAAH///////wAAAH+f///8/wAAAH8P///4fwAAAD4D///gPgAAAAAAf/8AAAAAAAAAD/gAAAAAAAAAD/gAAAAAAAAAD/gAAAAAAAAAD/gAAAAAAAAAB/AAAAAAAAAAB/AAAAAAAAAAA+AAAABBKLrliiWtSwAAAABJRU5ErkJggg==","refresh":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAD4AAAAAAAAAAD4AAAAAAAAAAD4AAAAAAB/AAD4AAAAAAf/8AD4AAAAAD///gD4AAAAAP///4D4AAAAAf///8D4AAAAB/4AP/D4AAAAD/AAB/j4AAAAH+AAA/z4AAAAP4AAAP74AAAAfwAAAH/4AAAAfgAAAD/4AAAA/AAAAB/4AAAB+AAAAA/4AAAB8AAAAAf4AAAD8AAB///4AAAD4AAD///4AAADwAAD///4AAAHwAAD///4AAAHwAAB///wAAAHgAAAAAAAAAAHgAAAAAAAAAAHgAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAADwAAAAAAAAAADwAAAAAAAAAADwAAAH///AAAHwAAAP///gAAHwAAAP///gAAHgAAAP///gAAPgAAAP///AAAfgAAAP8AAAAAfAAAAP+AAAAA/AAAAP/AAAAB+AAAAP/gAAAD8AAAAP/wAAAH8AAAAPv4AAAP4AAAAPn+AAA/wAAAAPj/AAB/gAAAAPh/4AP/AAAAAPgf///8AAAAAPgP///4AAAAAPgD///gAAAAAPgAf/8AAAAAAPgAB/AAAAAAAPgAAAAAAAAAAPgAAAAAAAAAAPgAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABLnXFHQJj9FwAAAABJRU5ErkJggg==","prev":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAIAAAAD4AAAAAYAAAAD4AAAAA4AAAAD4AAAAD4AAAAD4AAAAH4AAAAD4AAAAP4AAAAD4AAAA/4AAAAD4AAAB/4AAAAD4AAAD/4AAAAD4AAAP/4AAAAD4AAAf/4AAAAD4AAB//4AAAAD4AAD//4AAAAD4AAH//4AAAAD4AAf//4AAAAD4AA///4AAAAD4AB///4AAAAD4AH///4AAAAD4AP///4AAAAD4Af///4AAAAD4B////4AAAAD4D////4AAAAD4P////4AAAAD4D////4AAAAD4B////4AAAAD4Af///4AAAAD4AP///4AAAAD4AH///4AAAAD4AB///4AAAAD4AA///4AAAAD4AAf//4AAAAD4AAH//4AAAAD4AAD//4AAAAD4AAB//4AAAAD4AAAf/4AAAAD4AAAP/4AAAAD4AAAD/4AAAAD4AAAB/4AAAAD4AAAA/4AAAAD4AAAAP4AAAAD4AAAAH4AAAAD4AAAAD4AAAAD4AAAAA4AAAAD4AAAAAYAAAAD4AAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAC1Omf35BvJTgAAAABJRU5ErkJggg==","next":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAPgAAAAMAAAAAPgAAAAOAAAAAPgAAAAPgAAAAPgAAAAPwAAAAPgAAAAP4AAAAPgAAAAP+AAAAPgAAAAP/AAAAPgAAAAP/gAAAPgAAAAP/4AAAPgAAAAP/8AAAPgAAAAP//AAAPgAAAAP//gAAPgAAAAP//wAAPgAAAAP//8AAPgAAAAP//+AAPgAAAAP///AAPgAAAAP///wAPgAAAAP///4APgAAAAP///8APgAAAAP////APgAAAAP////gPgAAAAP////4PgAAAAP////gPgAAAAP////APgAAAAP///8APgAAAAP///4APgAAAAP///wAPgAAAAP///AAPgAAAAP//+AAPgAAAAP//8AAPgAAAAP//wAAPgAAAAP//gAAPgAAAAP//AAAPgAAAAP/8AAAPgAAAAP/4AAAPgAAAAP/gAAAPgAAAAP/AAAAPgAAAAP+AAAAPgAAAAP4AAAAPgAAAAPwAAAAPgAAAAPgAAAAPgAAAAOAAAAAPgAAAAMAAAAAPgAAAAIAAAAAPgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABfM2Kf29z9LAAAAABJRU5ErkJggg==","rewind":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAPgAAAAAAAAAAPgAAAAAAAAAAPgAAAAAAAAAAPgAB/AAAAAAAPgAf/8AAAAAAPgD///gAAAAAPgP///4AAAAAPgf///8AAAAAPh/4AP/AAAAAPj/AAB/gAAAAPn+AAAfwAAAAPv4AAAP4AAAAPvwAAAH8AAAAP/gAAAD8AAAAPvAAAAB+AAAAP//8AAA/AAAAP//+AAAfAAAAP//+AAAfgAAAP//+AAAPgAAAH//8AAAHgAAAHwBwf/wHwAAAHwDwf/wHwAAAHgHwf/wDwAAAHgHwcBwDwAAAPgHwcBwD4AAAPgBwcBwD4AAAPgBwcBwD4AAAPgBwcBwD4AAAPgBwcBwD4AAAPgBwcBwD4AAAPgBwcBwD4AAAHgBwcBwDwAAAHgBwcBwDwAAAHwBwcBwHwAAAHwBwf/wHwAAADwBwf/wHgAAAD4Bwf/wPgAAAD8AAAAAfgAAAB8AAAAAfAAAAB+AAAAA/AAAAA/AAAAB+AAAAAfgAAAD8AAAAAfwAAAH8AAAAAP4AAAP4AAAAAH8AAAfwAAAAAD/AAB/gAAAAAB/4AP/AAAAAAAf///8AAAAAAAP///4AAAAAAAD///gAAAAAAAAf/8AAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACHhYpv8kXhngAAAABJRU5ErkJggg==","forward":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAD4AAAAAAAAAAD4AAAAAAAAAAD4AAAAAAB/AAD4AAAAAAf/8AD4AAAAAD///gD4AAAAAP///4D4AAAAAf///8D4AAAAB/4AP/D4AAAAD/AAB/j4AAAAH8AAA/z4AAAAP4AAAP74AAAAfwAAAH74AAAAfgAAAD/4AAAA/AAAAB74AAAB+AAAf//4AAAB8AAA///4AAAD8AAA///4AAAD4AAA///4AAADwAAAf//wAAAHwBwf/wHwAAAHwDwf/wHwAAAHgHwf/wDwAAAHgHwcBwDwAAAPgHwcBwD4AAAPgBwcBwD4AAAPgBwcBwD4AAAPgBwcBwD4AAAPgBwcBwD4AAAPgBwcBwD4AAAPgBwcBwD4AAAHgBwcBwDwAAAHgBwcBwDwAAAHwBwcBwHwAAAHwBwf/wHwAAADwBwf/wHgAAAD4Bwf/wPgAAAD8AAAAAfgAAAB8AAAAAfAAAAB+AAAAA/AAAAA/AAAAB+AAAAAfgAAAD8AAAAAfwAAAH8AAAAAP4AAAP4AAAAAH8AAAfwAAAAAD/AAB/gAAAAAB/4AP/AAAAAAAf///8AAAAAAAP///4AAAAAAAD///gAAAAAAAAf/8AAAAAAAAAB/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACL+4D9BB5BNwAAAABJRU5ErkJggg==","pause":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAA/4AP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABnoFch64pOZgAAAABJRU5ErkJggg==","play":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAMAAAAAAAAAAAPAAAAAAAAAAAPgAAAAAAAAAAP4AAAAAAAAAAP8AAAAAAAAAAP/AAAAAAAAAAP/gAAAAAAAAAP/4AAAAAAAAAP/8AAAAAAAAAP//AAAAAAAAAP//wAAAAAAAAP//4AAAAAAAAP//+AAAAAAAAP///AAAAAAAAP///wAAAAAAAP///4AAAAAAAP///+AAAAAAAP////AAAAAAAP////wAAAAAAP////4AAAAAAP////+AAAAAAP/////gAAAAAP////+AAAAAAP////4AAAAAAP////wAAAAAAP////AAAAAAAP///+AAAAAAAP///4AAAAAAAP///wAAAAAAAP///AAAAAAAAP//+AAAAAAAAP//4AAAAAAAAP//wAAAAAAAAP//AAAAAAAAAP/8AAAAAAAAAP/4AAAAAAAAAP/gAAAAAAAAAP/AAAAAAAAAAP8AAAAAAAAAAP4AAAAAAAAAAPgAAAAAAAAAAPAAAAAAAAAAAMAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABeelq5haGUKQAAAABJRU5ErkJggg==","captions":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/////////AAD/////////gAD/////////gAD/////////gAD/////////gAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AgAIACAPgAD4D4A+APgPgAD4D4A+APgPgAD4H8B/AfwPgAD4D4A+APgPgAD4D4A+APgPgAD4AgAIACAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD4AAAAAAAPgAD//8AH////gAD//+AP////gAD//+Af////gAD//+B/////gAB//+D/////AAAAA+P8AAAAAAAAA+f4AAAAAAAAA+/gAAAAAAAAA//AAAAAAAAAA/+AAAAAAAAAA/4AAAAAAAAAA/wAAAAAAAAAA/AAAAAAAAAAA+AAAAAAAAAAAcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABOy4Z3+KEpGQAAAABJRU5ErkJggg==","audio":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB/AAAAAAAAAAf/8AAAAAAAAD///gAAAAAAAP///4AAAAAAAf///8AAAAAAB/4AP/AAAAAAD/AAB/gAAAAAH+AAA/wAAAAAP4AAAP4AAAAAfwAAAH8AAAAAfgAAAD8AAAAA/AAAAB+AAAAB+AAAAA/AAAAB8AAAAAfAAAAD8AAAAAfgAAAD4AAAAAPgAAADwAAAAAHgAAAHwAAAAAHwAAAHwAAAAAHwAAAHgAAAAADwAAAHgAAAAADwAAAPgAAAAAD4AAAPgAAAAAD4AAAPgAAAAAD4AAAP/8AAAf/4AAAP/+AAA//4AAAP/+AAA//4AAAP/+AAA//4AAAP/+AAA//4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAPg+AAA+D4AAAP/+AAA//4AAAP/+AAA//4AAAP/+AAA//4AAAP/+AAA//4AAAH/8AAAf/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcuGorW9KMqwAAAABJRU5ErkJggg==","full":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///gAD//+AAD///4AP///gAD///4AP///gAH///8Af///wAH///4AP///wAH///4AP///wAH///gAD///wAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAD4AAAAAAAPgAD4AAAAAAAPgAAgAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAACAAD4AAAAAAAPgAD4AAAAAAAPgAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH8AAAAAAAfwAH///gAD///wAH///4AP///wAH///4AP///wAH///8Af///wAD///4AP///gAD///4AP///gAA///gAD//+AAAAAAAAAAAAAAAAAAAAAAAADaEo+xYRQzaQAAAABJRU5ErkJggg==","back":"data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABAAQMAAACQp+OdAAAABlBMVEUAAAD///+l2Z/dAAAAAnRSTlMA/1uRIrUAAAJLSURBVHgBAUACv/0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAPgAAAAAAAAAAfwAAAAAAAAAA/wAAAAAAAAAB/4AAAAAAAAAD/wAAAAAAAAAH/wAAAAAAAAAP/gAAAAAAAAAf/AAAAAAAAAA/+AAAAAAAAAB/8AAAAAAAAAD/4AAAAAAAAAH/wAAAAAAAAAP/gAAAAAAAAAf/AAAAAAAAAA/+AAAAAAAAAB/8AAAAAAAAAD/4AAAAAAAAAH/wAAAAAAAAAP/gAAAAAAAAAf/AAAAAAAAAA/+AAAAAAAAAB/8AAAAAAAAAD/4AAAAAAAAAH/wAAAAAAAAAH/gAAAAAAAAAP/AAAAAAAAAAH/gAAAAAAAAAH/wAAAAAAAAAD/4AAAAAAAAAB/8AAAAAAAAAA/+AAAAAAAAAAf/AAAAAAAAAAP/gAAAAAAAAAH/wAAAAAAAAAD/4AAAAAAAAAB/8AAAAAAAAAA/+AAAAAAAAAAf/AAAAAAAAAAP/gAAAAAAAAAH/wAAAAAAAAAD/4AAAAAAAAAB/8AAAAAAAAAA/+AAAAAAAAAAf/AAAAAAAAAAP/gAAAAAAAAAH/wAAAAAAAAAD/wAAAAAAAAAB/4AAAAAAAAAA/wAAAAAAAAAAfwAAAAAAAAAAPgAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACaIUUxo2LhFQAAAABJRU5ErkJggg=="};
function tr(s){s=String(s==null?'':s);var k={en:1,de:2,fr:3}[lang];for(var i=0;i<dictionary.length;i++){if(dictionary[i][0]===s||dictionary[i][1]===s)return dictionary[i][k||0];}if(!k)return s;return s.replace(/^Yetişkin kategorisi: /,tr('Yetişkin kategorisi: ')).replace(/^Hesaptan çıkış başarısız: /,tr('Hesaptan çıkış başarısız: ')).replace(/^TÜMÜ(?= \()/,tr('TÜMÜ')).replace(/^SEZON (?=\d)/,tr('SEZON')+' ').replace(/^(\d+) içerik$/,function(_,n){return n+' '+tr('içerik');});}
function translateStatic(){var roots=['pair','home','live','movies','series','detail','settings','loading','play-screen','pin-dialog','exit-dialog','options44'];function walk(n){if(n.nodeType===3){var v=n.nodeValue,clean=v.replace(/^\s+|\s+$/g,'');if(clean)n.nodeValue=v.replace(clean,tr(clean));return;}if(n.nodeType!==1)return;var p=n.getAttribute('placeholder');if(p)n.setAttribute('placeholder',tr(p));var a=n.getAttribute('aria-label');if(a)n.setAttribute('aria-label',tr(a));for(var i=0;i<n.childNodes.length;i++)walk(n.childNodes[i]);}for(var i=0;i<roots.length;i++)walk(el(roots[i]));document.documentElement.lang=lang;say('lang-label',({en:'English',de:'Deutsch',fr:'Français',tr:'Türkçe'})[lang]||'English');}
function el(id){return document.getElementById(id);}
function say(id,s){if(el(id))el(id).textContent=tr(String(s==null?'':s));}
function save(k,v){try{window.localStorage.setItem(k,v);return true;}catch(e){return false;}}
function read(k){try{return window.localStorage.getItem(k)||'';}catch(e){return '';}}
function del(k){try{window.localStorage.removeItem(k);}catch(e){}}
function escapeText(t){return String(t==null?'':t).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function validDevice(x){return !!(x&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(x.device_id||'')&&/^[0-9a-f]{64}$/i.test(x.device_token||''));}
function loadDevice(){
 var v=null,raw=read(STORE);
 if(!raw){try{raw=window.sessionStorage.getItem(STORE)||'';}catch(e){}}
 try{v=JSON.parse(raw);}catch(e){}
 return validDevice(v)?v:null;
}
function localStoreOK(){
 var k='kuki_foxxum_store_probe_v1';
 try{window.localStorage.setItem(k,'1');var ok=window.localStorage.getItem(k)==='1';window.localStorage.removeItem(k);return ok;}catch(e){return false;}
}
function idb(op,value,cb){
 var db=null,req,done=false,timeout;
 function finish(result){
  if(done)return;done=true;if(timeout)clearTimeout(timeout);
  if(db)try{db.close();}catch(e){}
  cb(result);
 }
 if(!window.indexedDB){cb(op==='read'?null:false);return;}
 try{
  req=window.indexedDB.open(IDB_NAME,1);
  timeout=setTimeout(function(){finish(op==='read'?null:false);},2700);
  req.onupgradeneeded=function(){
   try{if(!req.result.objectStoreNames.contains(IDB_STORE))req.result.createObjectStore(IDB_STORE);}catch(e){}
  };
  req.onerror=function(){finish(op==='read'?null:false);};
  req.onblocked=function(){finish(op==='read'?null:false);};
  req.onsuccess=function(){
   if(done){try{req.result.close();}catch(e){}return;}
   db=req.result;
   try{
    var tx=db.transaction([IDB_STORE],op==='read'?'readonly':'readwrite');
    var r=op==='read'?tx.objectStore(IDB_STORE).get('current'):tx.objectStore(IDB_STORE).put(value,op==='probe'?'probe':'current');
    if(op==='read')r.onsuccess=function(){finish(validDevice(r.result)?r.result:null);};
    else tx.oncomplete=function(){finish(true);};
    r.onerror=function(){finish(op==='read'?null:false);};
    tx.onabort=function(){finish(op==='read'?null:false);};
   }catch(e){finish(op==='read'?null:false);}
  };
 }catch(e){finish(op==='read'?null:false);}
}
function persistIdentity(value,cb){
 var raw=JSON.stringify(value),local=save(STORE,raw)&&read(STORE)===raw;
 try{window.sessionStorage.setItem(STORE,raw);}catch(e){}
 idb('write',value,function(ok){cb(local||ok);});
}
function rememberDevice(cb){
 if(!device)device=loadDevice();
 if(device){persistIdentity(device,function(){cb();});return;}
 idb('read',null,function(value){
  if(value){device=value;var raw=JSON.stringify(value);save(STORE,raw);try{window.sessionStorage.setItem(STORE,raw);}catch(e){}}
  cb();
 });
}
function storageAvailable(cb){
 if(localStoreOK()){cb(true);return;}
 idb('probe','1',function(ok){cb(ok);});
}
function forgetIdentity(cb){
 del(STORE);try{window.sessionStorage.removeItem(STORE);}catch(e){}
 idb('write',null,function(){cb();});
}
function legalKey(){return validDevice(device)?'kuki_legal44_'+device.device_id+'_'+device.activation_code:'';}
function rememberLegal(){var k=legalKey();if(k){save(k,'1');save('kuki_v44_migrated','1');}else legalFirst=true;}
function acceptedLegal(){var k=legalKey();return !!(k&&read(k)==='1');}
function requireLegal(){if(screen==='legal')return;switchTo('legal');el('legal-text').scrollTop=0;el('legal-text').focus();legalUpdate();}
function codeConsent(){if(legalFirst){legalFirst=false;rememberLegal();return true;}if(acceptedLegal())return true;requireLegal();return false;}
function toast(msg){var node=el('toast');node.textContent=tr(msg);node.style.display='block';if(overlayTimer)clearTimeout(overlayTimer);overlayTimer=setTimeout(function(){node.style.display='none';},5500);}
function activeButtons(){var all=el(screen).querySelectorAll('.nav'),out=[],i;for(i=0;i<all.length;i++)if(!all[i].disabled&&all[i].offsetWidth>0)out.push(all[i]);return out;}
function focusFirst(){var buttons=activeButtons();if(buttons.length){try{buttons[0].focus();}catch(e){}}}
function enterLiveFullscreen(){
 if(screen!=='live'||!currentLive||liveFullscreen)return;
 liveFullscreen=true;
 el('live').className+=' fullscreen';
}
function focusPlayingLiveChannel(){
 if(screen!=='live'||!currentLive)return;
 var nodes=el('live-list').querySelectorAll('button[data-stream-id]'),i,
     id=itemID('live',currentLive);
 for(i=0;i<nodes.length;i++){
  if(nodes[i].getAttribute('data-stream-id')===id){
   focusSafe(nodes[i]);
   break;
  }
 }
}
function exitLiveFullscreen(){
 if(!liveFullscreen)return;
 liveFullscreen=false;
 el('live').className=el('live').className.replace(/\s*fullscreen\b/g,'');
 focusPlayingLiveChannel();
}
function switchTo(id){
 if(!el(id))return;
 var changed=screen!==id;
 exitLiveFullscreen();
 if(screen==='live'&&id!=='live')currentLive=null;
 if(screen==='play-screen')saveProgress(true);stopVideo();
 var all=document.querySelectorAll('.screen'),i;
 for(i=0;i<all.length;i++)all[i].className=all[i].className.replace(/\s*active\b/g,'');
 el(id).className+=' active';screen=id;
 if(id==='home'){if(cachePending){cats=cachePending.cats;lists=cachePending.lists;cachePending=null;initHeroSlider();}resetAdultView();tickClock();updateHero();updateAccountSummary();}
 if(id==='live'||id==='movies'||id==='series'){choice[id]='all';adultUnlocked[id]='';el(id+'-search').value='';drawCats(id);drawType(id);if(id==='live'&&changed){var a=filtered('live'),pick=null;for(var k=0;k<a.length;k++){if(/bilgi\s*ekran|information|info\s*screen/i.test(movieBannerCategoryName(titleOf(a[k])))){pick=a[k];break;}}if(pick||a.length)playLive(pick||a[0]);}}
 // The REGAL browser may perform a native Back outside the JS key handler.
 // Keep a same-origin same-document history stop for each page transition.
 if(changed&&id!=='legal')guardBrowserHistory();
 setTimeout(function(){if(screen==='home'){var t=el('home').querySelector('.tile');if(t)t.focus();}else if(screen==='live'||screen==='movies'||screen==='series'){var first=el(screen+'-cats').querySelector('button');if(first)focusSafe(first);}else if(screen==='settings'){focusSafe(el('setting-pin'));}else if(screen==='detail'&&lastType==='movies'){focusSafe(el('detail-play'));}else if(screen==='play-screen'){focusSafe(el('play-toggle'));}else focusFirst();},20);
}
function focusSafe(node){var p=node.parentNode,y=p&&p.scrollTop||0;try{node.focus();if(p&&(/list|gridlist/.test(p.className)||p.id==='detail-episodes')){p.scrollTop=y;var a=node.getBoundingClientRect(),b=p.getBoundingClientRect();if(a.bottom>b.bottom)p.scrollTop+=Math.ceil(a.bottom-b.bottom)+2;else if(a.top<b.top)p.scrollTop-=Math.ceil(b.top-a.top)+2;}}catch(e){}}
function directional(key){
 var d=document.activeElement;if(screen==='detail'&&d&&d.parentNode===el('detail-episodes')&&(key===38||key===40)){var rows=el('detail-episodes').querySelectorAll('.episode-choice'),idx=Array.prototype.indexOf.call(rows,d),next=idx+(key===40?1:-1);if(next>=0&&next<rows.length){focusSafe(rows[next]);return;}if(key===38){var tab=el('detail-season-tabs').querySelector('[aria-pressed="true"]');if(tab)focusSafe(tab);return;}return;}
 var current=document.activeElement,p=current&&current.parentNode;if(p&&p.id===screen+'-list'&&(key===40||key===39))appendBatch(screen,false);var all=activeButtons(),idx=all.indexOf?all.indexOf(current):Array.prototype.indexOf.call(all,current);
 if(!all.length)return;
 if(idx<0){all[0].focus();return;}
 var x=current.getBoundingClientRect(), cx=(x.left+x.right)/2,cy=(x.top+x.bottom)/2, best=null,score=1e15,i;
 for(i=0;i<all.length;i++){
   if(all[i]===current)continue;
   var rect=all[i].getBoundingClientRect(), dx=(rect.left+rect.right)/2-cx,dy=(rect.top+rect.bottom)/2-cy;
   var aligned=(key===37&&dx< -10)||(key===39&&dx>10)||(key===38&&dy< -10)||(key===40&&dy>10);
   if(!aligned)continue;
   var horizontal=key===37||key===39;
   var main=horizontal?Math.abs(dx):Math.abs(dy),other=horizontal?Math.abs(dy):Math.abs(dx);
   var points=main+other*2.3;
   if(points<score){score=points;best=all[i];}
 }
 if(!best)return;
 focusSafe(best);
}
function setClock(){var d=new Date(),hh=d.getHours(),mm=d.getMinutes();say('clock',(hh<10?'0':'')+hh+':'+(mm<10?'0':'')+mm);}
function tickClock(){setClock();}
function stopVideo(){
 vodSourceGeneration++;vodStopping=true;cancelNext(false);if(recoveryTimer){clearTimeout(recoveryTimer);recoveryTimer=null;}
 var vids=[el('live-video'),el('movie-video')],i;
 if(playerHls){try{playerHls.destroy();}catch(e){}playerHls=null;}
 if(playerTs){try{playerTs.destroy();}catch(e){}playerTs=null;}
 for(i=0;i<vids.length;i++)if(vids[i]){try{vids[i].pause();vids[i].removeAttribute('src');vids[i].load();}catch(e){}}
 vodStopping=false;
}
function requestJSON(url,payload,callback,timeoutMs,plainUA){
 var xhr,done=false,tid,limit=timeoutMs||14000;
 function finish(err,data){if(done)return;done=true;if(tid)clearTimeout(tid);callback(err,data);}
 try{
  xhr=new XMLHttpRequest();xhr.open(payload?'POST':'GET',url,true);try{xhr.timeout=limit;}catch(e){}
  if(payload)xhr.setRequestHeader('Content-Type','application/json');
  var customUA=!payload&&!plainUA&&!uaBlocked&&!demoMode&&server&&url.indexOf(server+'/')===0;if(customUA){try{xhr.setRequestHeader('User-Agent',APP_UA);}catch(e){customUA=false;uaBlocked=true;}}
  xhr.onload=function(){var dat=null,s=xhr.status||0;
    try{dat=JSON.parse(xhr.responseText||'{}');}catch(e){return finish('Sunucu yanıtı okunamadı (HTTP '+s+').');}
    if(s<200||s>=300)return finish((dat&&dat.message)||('HTTP '+s),dat||{});finish(null,dat);
  };
  xhr.onreadystatechange=function(){if(xhr.readyState===4)setTimeout(function(){if(!done&&xhr.status)xhr.onload();},180);};
  xhr.onerror=function(){if(customUA&&!done){done=true;if(tid)clearTimeout(tid);uaBlocked=true;requestJSON(url,payload,callback,timeoutMs,true);return;}finish('Ağ erişimi reddedildi. HTTPS/CORS ayarlarını kontrol edin.');};
  xhr.ontimeout=function(){finish('Sunucu yanıtı zaman aşımına uğradı.');};
  tid=setTimeout(function(){if(!done){finish('Sunucudan zamanında yanıt alınamadı.');try{xhr.abort();}catch(e){}}},limit+2000);
  xhr.send(payload?JSON.stringify(payload):null);
 }catch(e){finish('TV tarayıcısı bağlantıyı başlatamadı.');}
}
function foxxumMetadata(){
 var values={}, ua='';
 try{ua=String((window.navigator&&window.navigator.userAgent)||'');}catch(e){}
 // Only report explicitly declared OS versions; OMI browser version is not the OS.
 var os=ua.match(/\b(?:FoxxumOS|VestelOS|Linux)[\s\/]+([0-9]+(?:\.[0-9]+){1,3})\b/i);
 if(os)values.os_version=String(os[0]).slice(0,60);
 // Do not infer a model year from browser or firmware release numbers.
 var year=ua.match(/\b(?:model[_-]?year|tv[_-]?year)[\s:=\/]+(20(?:1[7-9]|2[0-9]))\b/i);
 if(year)values.model_year=parseInt(year[1],10);
 return values;
}
function deviceCall(action,extra,cb){
 var b={action:action,platform:'vestel_foxxum',app_version:'foxxum-v4.6'},k,m=foxxumMetadata();
 for(k in m)if(Object.prototype.hasOwnProperty.call(m,k))b[k]=m[k];
 for(k in extra)if(Object.prototype.hasOwnProperty.call(extra,k))b[k]=extra[k];
 requestJSON(API,b,function(error,data){
  if(!error&&(!data||data.success!==true))error=(data&&data.message)||'Cihaz API yanıtı geçersiz.';
  cb(error,data||{});
 });
}
function clearSession(){
 catalogAttempt=null;cachePending=null;cacheJob++;uaBlocked=false;cancelNext(false);playItem=null;sessionGeneration++;authorized=false;demoMode=false;server='';username='';password='';accountExpiry='';loading=false;dataLoaded=false;
 lists={live:[],movies:[],series:[]};cats={live:[],movies:[],series:[]};
 choice={live:'all',movies:'all',series:'all'};cache={};selected=null;episode=null;currentLive=null;
 if(heroTimer){clearInterval(heroTimer);heroTimer=null;}heroMovies=[];heroIndex=0;
 try{window.sessionStorage.removeItem('kuki_foxxum_demo_v43');}catch(e){}
}
function updateAccountSummary(){
 el('demo-badge').className=demoMode?'':'hidden';
 say('account-summary',demoMode?'':(authorized?tr('Kullanıcı adı')+': '+username+'  |  '+tr('Bitiş tarihi')+': '+(accountExpiry||'—'):''));
}
function expiryText(info){
 var raw=info&&info.exp_date;
 if(raw===null||raw==='0'||raw===0)return tr('Sınırsız');
 if(!raw||!isFinite(Number(raw))||Number(raw)<=0)return '—';
 var d=new Date(Number(raw)*1000);if(isNaN(d.getTime()))return '—';
 return ('0'+d.getDate()).slice(-2)+'.'+('0'+(d.getMonth()+1)).slice(-2)+'.'+d.getFullYear();
}
function activeAccount(d){
 clearSession();
 authorized=true;server=String(d.server_url).replace(/\/+$/,'');username=String(d.account_username);password=String(d.account_password);
 var gen=sessionGeneration;
 say('pair-status','Device activated. Opening app...');
 switchTo('loading');openCatalog46(gen);
 requestJSON(apiBase(),null,function(err,r){if(gen!==sessionGeneration||!authorized||demoMode)return;accountExpiry=err?'—':expiryText(r&&r.user_info);updateAccountSummary();});
}
function pairingFinish(){busy=false;el('pair-retry').disabled=false;}
function repairDeleted(){
 if(Date.now()-repairAt<15000){say('pair-code','------');say('pair-status','Waiting to register device again...');return;}
 repairAt=Date.now();busy=true;el('pair-retry').disabled=true;
 say('pair-code','------');say('pair-status','Device record removed. Requesting a new code...');
 forgetIdentity(function(){device=null;deletedOnServer=false;attempted=false;repaired=false;pairingFinish();if(screen==='pair')beginPair();});
}
function newPairingCode(){
 if(busy||!validDevice(device)||screen!=='pair')return;
 busy=true;el('pair-retry').disabled=true;
 say('pair-code','------');say('pair-status','Requesting a new code...');
 deviceCall('reset_pairing',{device_id:device.device_id,device_token:device.device_token},function(err,d){
  pairingFinish();
  if(err){if(d.code==='DEVICE_DELETED'||err.indexOf('Cihaz kaydı silinmiş')>=0){repairDeleted();return;}say('pair-status','Could not renew code. Retrying...');return;}
  if(!/^[0-9]{6}$/.test(String(d.activation_code||''))){say('pair-status','Invalid code from server.');return;}
  device.activation_code=String(d.activation_code);device.savedCode=device.activation_code;
  persistIdentity(device,function(ok){if(screen==='pair'&&codeConsent()){say('pair-code',device.activation_code);say('pair-status',ok?'Waiting for activation...':'Device storage could not save the code.');}});
 });
}
function beginPair(){
 if(busy||screen!=='pair'||demoMode)return;
 busy=true;el('pair-retry').disabled=true;say('pair-status','Checking device...');
 if(!idChecked){idChecked=true;rememberDevice(function(){pairingFinish();beginPair();});return;}
 if(!device)device=loadDevice();
 if(device){
  deviceCall('check_activation',{device_id:device.device_id,device_token:device.device_token},function(err,d){
   pairingFinish();if(screen!=='pair'||demoMode)return;
   if(err){
    if(d.code==='DEVICE_DELETED'||err.indexOf('Cihaz kaydı silinmiş')>=0){repairDeleted();return;}
    say('pair-status','Connection or verification failed. Retrying...');return;
   }
   deletedOnServer=false;
   if(d.activation==='active'&&d.server_url&&d.account_username&&d.account_password){if(!acceptedLegal()){if((device.legal_accepted_v4===true||read(LEGAL)==='1')&&device.activation_code&&!read('kuki_v44_migrated'))rememberLegal();else if(!codeConsent())return;}activeAccount(d);return;}
   if(!/^[0-9]{6}$/.test(String(d.activation_code||''))){
    say('pair-code','------');
    if(d.activation==='pending'){if(!repaired){repaired=true;newPairingCode();}else say('pair-status','Waiting for a valid code. Use RELOAD to retry.');}
    else say('pair-status','Waiting for device activation...');
    return;
   }
   repaired=false;device.activation_code=String(d.activation_code);
   if(!device.savedCode||device.savedCode!==device.activation_code){device.savedCode=device.activation_code;persistIdentity(device,function(){});}
   if(!codeConsent())return;say('pair-code',device.activation_code);say('pair-status','Waiting for activation...');
  });return;
 }
 if(attempted){pairingFinish();say('pair-status','Registration incomplete. Press RELOAD to retry.');return;}
 attempted=true;
 storageAvailable(function(ok){
  if(!ok){pairingFinish();attempted=false;say('pair-status','Persistent TV storage is unavailable.');return;}
  deviceCall('register_device',{},function(err,d){
   if(err){pairingFinish();say('pair-status','Registration failed. Press RELOAD to retry.');return;}
   var value={device_id:String(d.device_id||''),device_token:String(d.device_token||''),activation_code:String(d.activation_code||'')};
   if(!validDevice(value)||!/^[0-9]{6}$/.test(value.activation_code)){pairingFinish();say('pair-status','Invalid registration response.');return;}
   device=value;device.savedCode=value.activation_code;
   persistIdentity(device,function(saved){pairingFinish();if(screen==='pair'&&!demoMode&&codeConsent()){say('pair-code',device.activation_code);say('pair-status',saved?'Waiting for activation...':'Device storage could not save the code.');}});
  });
 });
}
function enterDemo(){
 if(busy){toast('Please wait for the device check.');return;}
 clearSession();demoMode=true;authorized=true;dataLoaded=true;
 try{window.sessionStorage.setItem('kuki_foxxum_demo_v43','1');}catch(e){}
 var base='https://storage.googleapis.com/gtv-videos-bucket/sample/';
 var titles=['Big Buck Bunny','Elephants Dream','Sintel','Tears of Steel'],files=['BigBuckBunny','ElephantsDream','Sintel','TearsOfSteel'],i;
 cats.live=[{category_id:'demo-live',category_name:'Demo test streams'}];
 cats.movies=[{category_id:'demo-movies',category_name:'Vizyondaki Filmler'}];
 cats.series=[{category_id:'demo-series',category_name:'Demo series'}];
 for(i=0;i<files.length;i++){lists.movies.push({stream_id:'demo-movie-'+i,category_id:'demo-movies',name:titles[i],stream_icon:base+'images/'+files[i]+'.jpg',demo_url:base+files[i]+'.mp4',plot:'Open movie by Blender Studio.'});}
 lists.movies.push({stream_id:'demo-movie-flower-mp4',category_id:'demo-movies',name:'Flower - MP4 Test',demo_url:'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',plot:'CC0 sample video from MDN. MP4 playback compatibility test.'});
 lists.live=[{stream_id:'demo-live-1',category_id:'demo-live',name:'HLS Test Stream',demo_url:'https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_ts/master.m3u8'},{stream_id:'demo-live-2',category_id:'demo-live',name:'Video Test Stream (MP4)',demo_url:'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'}];
 lists.series=[{series_id:'demo-series-1',category_id:'demo-series',name:'Open Movie Collection',cover:base+'images/Sintel.jpg',plot:'Open movie playback test collection.'}];
 switchTo('loading');resetLoad();setTimeout(function(){if(screen!=='loading'||!demoMode)return;loadState('live',true);loadState('movies',true);loadState('series',true);initHeroSlider();switchTo('home');},120);
}
function leaveDemo(){
 clearSession();switchTo('pair');if(device&&device.activation_code)say('pair-code',device.activation_code);beginPair();
}

function apiBase(){return server+'/player_api.php?username='+encodeURIComponent(username)+'&password='+encodeURIComponent(password);}
function xtream(action,extra,cb){if(demoMode){if(action==='get_series_info'){var eps=[],i;for(i=0;i<lists.movies.length;i++)eps.push({id:'demo-ep-'+i,title:lists.movies[i].name,episode_num:i+1,demo_url:lists.movies[i].demo_url});cb(null,{episodes:{'1':eps}});}else cb(null,{info:{plot:'Open movie playback test.'}});return;}requestJSON(apiBase()+'&action='+encodeURIComponent(action)+(extra||''),null,cb);}
function resetLoad(){var a=['live','movies','series'];for(var i=0;i<a.length;i++){say('load-'+a[i],'…');el('bar-'+a[i]).style.width='35%';el('load-'+a[i]).className='load-state';}say('load-message','İçerikler hazırlanıyor...');el('load-retry').className='action nav hidden';}
function loadState(t,ok){say('load-'+t,ok?'✓':'!');el('load-'+t).className='load-state '+(ok?'done':'failed');el('bar-'+t).style.width=ok?'100%':'35%';}
var catalogAttempt=null;
function catalogRows(data){if(Array.isArray(data))return data;if(!data||typeof data!=='object')return null;var keys=Object.keys(data),out=[],i;if(!keys.length)return null;for(i=0;i<keys.length;i++){if(!/^\d+$/.test(keys[i])||!data[keys[i]]||typeof data[keys[i]]!=='object')return null;out.push(data[keys[i]]);}return out;}
function catalogError(err,dat){if(!err)return tr('Geçersiz liste yanıtı');if(/zaman|timeout/i.test(err))return tr('Zaman aşımı');var h=String(err).match(/HTTP\s+\d{3}/i);if(h)return h[0];if(/okunamadı/i.test(err))return tr('Geçersiz JSON');if(/ağ|erişim|bağlantı/i.test(err))return tr('Ağ / CORS');return tr('Sunucu hatası');}
function accountKey46(){var s=demoMode?'demo':server+'|'+username,a=2166136261,b=5381;for(var i=0;i<s.length;i++){a^=s.charCodeAt(i);a=(a+(a<<1)+(a<<4)+(a<<7)+(a<<8)+(a<<24))|0;b=((b<<5)+b)^s.charCodeAt(i);}return (a>>>0).toString(36)+'_'+(b>>>0).toString(36);}
function catalogValid46(v){if(!v||v.key!==accountKey46()||!v.cats||!v.lists||!isFinite(v.saved)||Date.now()-v.saved>7*86400000||v.saved>Date.now()+60000)return false;var ts=['live','movies','series'];for(var i=0;i<ts.length;i++){if(!Array.isArray(v.cats[ts[i]])||!Array.isArray(v.lists[ts[i]]))return false;}return true;}
function catalogDB46(mode,fn,cb){var done=false,db=null,timer=setTimeout(function(){finish(null);},mode==='readonly'?1500:10000);function finish(v){if(done)return;done=true;clearTimeout(timer);if(db)try{db.close();}catch(e){}cb(v);}try{var idb=window.indexedDB||window.webkitIndexedDB;if(!idb){finish(null);return;}var req=idb.open('kuki_catalog46',1);req.onupgradeneeded=function(){var d=req.result;if(!d.objectStoreNames.contains('catalog'))d.createObjectStore('catalog');};req.onerror=function(){finish(null);};req.onsuccess=function(){db=req.result;if(done){db.close();return;}try{var tx=db.transaction(['catalog'],mode),s=tx.objectStore('catalog'),q=fn(s),result=null;q.onsuccess=function(){result=q.result;};q.onerror=function(){finish(null);};tx.oncomplete=function(){finish(result||true);};tx.onerror=tx.onabort=function(){finish(null);};}catch(e){finish(null);}};}catch(e){finish(null);}}
function saveCatalog46(snapshot){if(!snapshot||demoMode)return;var total=0,ts=['live','movies','series'];for(var i=0;i<ts.length;i++)total+=snapshot.lists[ts[i]].length;if(total>65000)return;var obj={key:accountKey46(),saved:Date.now(),cats:snapshot.cats,lists:snapshot.lists};catalogDB46('readwrite',function(s){return s.put(obj,'last');},function(){});}
function openCatalog46(gen){var force=false;try{force=window.sessionStorage.getItem('kuki_force_catalog46')==='1';window.sessionStorage.removeItem('kuki_force_catalog46');}catch(e){}if(force){fetchCatalog();return;}catalogDB46('readonly',function(s){return s.get('last');},function(v){if(gen!==sessionGeneration||!authorized||screen!=='loading')return;if(!catalogValid46(v)){fetchCatalog();return;}cats=v.cats;lists=v.lists;dataLoaded=true;loading=false;initHeroSlider();switchTo('home');setTimeout(function(){if(gen===sessionGeneration&&authorized&&!demoMode)fetchCatalog(true);},1800);});}
function fetchCatalog(background){
 background=background===true;if(!authorized||loading||demoMode)return;
 var gen=sessionGeneration,job=++cacheJob;loading=true;if(!background){dataLoaded=false;switchTo('loading');resetLoad();}var nextCats={},nextLists={};
 var groups=[['live','get_live_categories','get_live_streams'],['movies','get_vod_categories','get_vod_streams'],['series','get_series_categories','get_series']];
 if(!catalogAttempt||catalogAttempt.gen!==gen)catalogAttempt={gen:gen,results:{},errors:{}};
 var state=catalogAttempt,index=0;
 function valid(){return gen===sessionGeneration&&job===cacheJob&&authorized&&(background||screen==='loading');}
 function request(action,cb){if(state.results.hasOwnProperty(action)){cb(state.results[action]);return;}requestJSON(apiBase()+'&action='+encodeURIComponent(action),null,function(err,dat){if(!valid())return;var rows=err?null:catalogRows(dat);if(rows!==null){state.results[action]=rows;delete state.errors[action];}else state.errors[action]=catalogError(err,dat);cb(rows);},90000);}
 function next(){if(!valid())return;if(index>=groups.length){loading=false;var failed=[],i,g;for(i=0;i<groups.length;i++){g=groups[i];if(!state.results.hasOwnProperty(g[1])||!state.results.hasOwnProperty(g[2]))failed.push(g[0]+': '+(state.errors[g[1]]||state.errors[g[2]]||'Server error'));}
 if(failed.length){if(background){catalogAttempt=null;return;}say('load-message',tr('İçerik yüklenemedi. Tekrar deneyin.')+' — '+failed.join(' / '));el('load-retry').className='action nav';el('load-retry').focus();return;}
 var snapshot={cats:nextCats,lists:nextLists};dataLoaded=true;catalogAttempt=null;saveCatalog46(snapshot);if(background){if(screen==='home'){cats=nextCats;lists=nextLists;initHeroSlider();}else cachePending=snapshot;return;}cats=nextCats;lists=nextLists;initHeroSlider();switchTo('home');return;}
 var g=groups[index++],t=g[0];if(state.results.hasOwnProperty(g[1])&&state.results.hasOwnProperty(g[2])){nextCats[t]=state.results[g[1]];nextLists[t]=state.results[g[2]];if(!background)loadState(t,true);next();return;}
 if(!background){say('load-'+t,'…');el('bar-'+t).style.width='35%';}
 request(g[1],function(categories){if(!valid())return;if(!background&&categories!==null)el('bar-'+t).style.width='55%';request(g[2],function(items){if(!valid())return;var ok=categories!==null&&items!==null;if(ok){nextCats[t]=categories;nextLists[t]=items;}if(!background)loadState(t,ok);setTimeout(next,30);});});
 }
 next();
}
function catID(obj){return String(obj.category_id==null?'':obj.category_id);}
function itemID(type,x){return String(type==='series'?x.series_id:x.stream_id);}
function titleOf(x){return String(x.name||x.title||'İsimsiz');}
function favKey(type){return 'kuki_fav46_'+accountKey46()+'_'+type;}
function getFav(type){var raw=read(favKey(type)),arr;try{arr=JSON.parse(raw);}catch(e){}return Array.isArray(arr)?arr:[];}
function hasFav(type,x){return getFav(type).indexOf(itemID(type,x))!==-1;}
function toggleFav(type,x){var f=getFav(type),id=itemID(type,x),i=f.indexOf(id);if(i>=0)f.splice(i,1);else f.push(id);save(favKey(type),JSON.stringify(f));toast(i>=0?'Favorilerden çıkarıldı.':'Favorilere eklendi.');drawType(type);}
function safeImage(src){var s=String(src||'');return /^https?:\/\//i.test(s)?s:'';}
function emptyList(node,msg){node.innerHTML='';var d=document.createElement('div');d.className='empty';d.textContent=tr(msg);node.appendChild(d);}
function makeButton(label,cls,onClick){var b=document.createElement('button');b.type='button';b.className=cls+' nav';b.textContent=tr(label);b.onclick=onClick;return b;}

/* Protected folders stay hidden in TUMU/search/favorites until the PIN is
   entered for the chosen folder. Lock is ON by default. */
function parentActive(){return read('kuki_vestel_parental_v1')!=='off';}
function isAdultCategoryName(name){
 var s=String(name||'').toLowerCase().replace(/\u0307/g,'').replace(/ı/g,'i');
 return /(?:xxx|porn|erotik|erotic|adult|yetişkin|yetiskin|cinsel|18\s*(?:\+|yaş|yas|plus)|\+\s*18)/i.test(s);
}
function adultCategory(type,id){
 var list=cats[type]||[],i;
 for(i=0;i<list.length;i++){
  if(catID(list[i])===String(id)&&isAdultCategoryName(list[i].category_name))return list[i];
 }
 return null;
}
function adultItem(type,item){
 return !!(item&&adultCategory(type,item.category_id==null?'':item.category_id));
}
function adultAuthorized(type,item){
 if(!parentActive()||!adultItem(type,item))return true;
 var id=String(item.category_id==null?'':item.category_id);
 return choice[type]===id&&adultUnlocked[type]===id;
}
function pinIndicators(){
 var s='',i;
 for(i=0;i<4;i++)s+=(i?' ':'')+(i<pinValue.length?'●':'○');
 say('pin-indicators',s);
}
function openPinPrompt(description,onSuccess){
 pinValue='';pinSuccess=onSuccess;pinDialogOpen=true;
 pinPreviousFocus=document.activeElement;
 say('pin-description',description||'4 haneli ebeveyn PIN kodunu girin.');
 say('pin-feedback','4 haneli PIN giriniz.');
 pinIndicators();
 el('pin-dialog').className='';
 setTimeout(function(){
  if(pinDialogOpen){
   var zero=el('pin-dialog').querySelector('[data-pin-digit="0"]');
   if(zero)try{zero.focus();}catch(e){}
  }
 },25);
}
function closePinPrompt(){
 if(!pinDialogOpen)return;
 pinDialogOpen=false;pinValue='';pinCapture=false;
 pinSuccess=null;el('pin-dialog').className='hidden';
 if(pinPreviousFocus&&pinPreviousFocus.focus)try{pinPreviousFocus.focus();}catch(e){}
 pinPreviousFocus=null;
}
function inputPinDigit(digit){
 if(!pinDialogOpen||!/^[0-9]$/.test(String(digit)))return;
 pinValue+=String(digit);
 pinIndicators();
 if(pinValue.length!==4)return;
 if(pinCapture||pinValue===(read('kuki_pin_v44')||'0000')){
  var callback=pinSuccess,entered=pinValue;pinCapture=false;closePinPrompt();if(typeof callback==='function')callback(entered);
 }else{
  pinValue='';
  pinIndicators();
  say('pin-feedback','Yanlış PIN. Tekrar deneyin.');
 }
}
function deletePinDigit(){
 if(!pinDialogOpen)return;
 pinValue=pinValue.substring(0,Math.max(0,pinValue.length-1));
 pinIndicators();
 say('pin-feedback','4 haneli PIN giriniz.');
}
function movePinFocus(key){
 var nodes=el('pin-dialog').querySelectorAll('button.pin-key'),i,idx=-1,n;
 for(i=0;i<nodes.length;i++)if(nodes[i]===document.activeElement){idx=i;break;}
 if(idx<0)idx=9;
 var row=Math.floor(idx/3),col=idx%3;
 if(key===37)col=Math.max(0,col-1);
 if(key===39)col=Math.min(2,col+1);
 if(key===38)row=Math.max(0,row-1);
 if(key===40)row=Math.min(3,row+1);
 n=nodes[row*3+col];
 if(n)try{n.focus();}catch(e){}
}
function selectCategory(type,id){
 id=String(id);
 var adult=adultCategory(type,id);
 if(adult&&parentActive()){
  openPinPrompt('Yetişkin kategorisi: '+String(adult.category_name||'')+' — PIN girin.',function(){
   adultUnlocked[type]=id;choice[type]=id;drawType(type);
  });
  return;
 }
 adultUnlocked[type]='';choice[type]=id;drawType(type);
}
function resetAdultView(){
 var names=['live','movies','series'],i,t;
 for(i=0;i<names.length;i++){
  t=names[i];adultUnlocked[t]='';
  if(parentActive()&&adultCategory(t,choice[t]))choice[t]='all';
  if(dataLoaded&&screen===t)drawType(t);
 }
}

function drawCats(type){
 var root=el(type+'-cats'),categories=cats[type],c,i;root.innerHTML='';
 c=makeButton('TÜMÜ ('+lists[type].length+')','rowitem',function(){selectCategory(type,'all');});root.appendChild(c);
 c=makeButton('♥ FAVORİLER','rowitem',function(){selectCategory(type,'fav');});root.appendChild(c);
 for(i=0;i<categories.length;i++){(function(cat){var b=makeButton(cat.category_name||'Kategori','rowitem',function(){selectCategory(type,catID(cat));});root.appendChild(b);})(categories[i]);}
}
function filtered(type){
 var all=lists[type],cat=choice[type],q=(el(type+'-search')||{value:''}).value.toLowerCase().replace(/^\s+|\s+$/g,''),out=[],i,x;
 for(i=0;i<all.length;i++){x=all[i];if(!adultAuthorized(type,x))continue;if(cat==='fav'&&!hasFav(type,x))continue;if(cat!=='fav'&&cat!=='all'&&String(x.category_id||'')!==cat)continue;if(q&&titleOf(x).toLowerCase().indexOf(q)<0)continue;out.push(x);}
 return out;
}
function drawType(type){var all=filtered(type),root=el(type+'-list'),i;root.innerHTML='';root.scrollTop=0;var b=el(type+'-cats').querySelectorAll('.rowitem');for(i=0;i<b.length;i++)b[i].className='rowitem nav'+((choice[type]==='all'&&i===0)||(choice[type]==='fav'&&i===1)||(i>=2&&catID(cats[type][i-2])===choice[type])?' active':'');say(type+'-total',all.length+' içerik');batchState[type]={all:all,next:0};if(!all.length){emptyList(root,'Seçilen bölümde içerik bulunamadı.');return;}appendBatch(type,true);root.onscroll=function(){if(root.scrollTop+root.clientHeight>=root.scrollHeight-180)appendBatch(type,true);};}
function appendBatch(type,force){var state=batchState[type],root=el(type+'-list');if(!state||state.next>=state.all.length)return;if(!force){var at=document.activeElement,nodes=root.querySelectorAll('button');if(nodes.length>12&&at&&at.parentNode===root&&Array.prototype.indexOf.call(nodes,at)<nodes.length-12)return;}var end=Math.min(state.all.length,state.next+(type==='live'?40:24));for(;state.next<end;state.next++){(function(item){if(type==='live'){var n=makeButton((hasFav(type,item)?'♥ ':'')+titleOf(item),'rowitem',function(){playLive(item);});n.setAttribute('data-stream-id',itemID('live',item));root.appendChild(n);}else{var b=document.createElement('button');b.type='button';b.className='poster nav';var src=safeImage(type==='movies'?(item.stream_icon||item.cover):(item.cover||item.stream_icon));if(src){var im=document.createElement('img');im.src=src;im.alt='';im.onerror=function(){this.style.visibility='hidden';};b.appendChild(im);}else{var d=document.createElement('div');d.className='noimg';d.textContent='▶';b.appendChild(d);}var s=document.createElement('span');s.textContent=(hasFav(type,item)?'♥ ':'')+titleOf(item);b.appendChild(s);addProgress(b,type==='movies'?'movies':'series-summary',item);b.onclick=function(){openDetail(type,item);};root.appendChild(b);}})(state.all[state.next]);}}
function drawAll(){var ts=['live','movies','series'];for(var i=0;i<ts.length;i++){drawCats(ts[i]);drawType(ts[i]);}}
function movieBannerCategoryName(name){
 // Turkish dotted I is sometimes lowercased as i + combining dot.
 return String(name||'').toLowerCase().replace(/\u0307/g,'').replace(/ı/g,'i');
}
function isRestrictedBannerTitle(name){
 return /(^|[\s\-])(adult|erotik|porno|porn|xxx|18\+|18 yaş|yetişkin)([\s\-]|$)/i.test(movieBannerCategoryName(name));
}
function initHeroSlider(){
 if(heroTimer){clearInterval(heroTimer);heroTimer=null;}
 heroMovies=[];heroIndex=0;
 var categoryId='',i,c,list=lists.movies||[],categories=cats.movies||[],movie,art;
 for(i=0;i<categories.length;i++){
  c=categories[i];
  if(movieBannerCategoryName(c.category_name).indexOf('vizyon')!==-1&&!isRestrictedBannerTitle(c.category_name)){
   categoryId=String(c.category_id);break;
  }
 }
 if(categoryId){
  for(i=0;i<list.length;i++){
   movie=list[i];
   art=safeImage(movie.stream_icon||movie.cover);
   if(String(movie.category_id)===categoryId&&art&&!isRestrictedBannerTitle(titleOf(movie))){
    heroMovies.push(movie);
    if(heroMovies.length===9)break;
   }
  }
 }
 if(heroMovies.length>1){
  heroTimer=setInterval(function(){
   if(screen!=='home')return; // Avoid poster rendering during video playback or menu browsing.
   heroIndex=(heroIndex+1)%heroMovies.length;
   showHeroSlide();
  },8000);
 }
 showHeroSlide();
}
function showHeroSlide(){var banner=el('hero-art'),frame=el('hero-art-frame'),hero=el('home').querySelector('.hero'),m,url;if(!heroMovies.length){hero.className='hero';frame.style.display='none';banner.removeAttribute('src');say('hero-head','');return;}m=heroMovies[heroIndex];url=safeImage(m.backdrop_path&&m.backdrop_path[0]||m.stream_icon||m.cover);hero.className='hero has-posters';frame.style.display='block';banner.alt=titleOf(m);banner.src=url;say('hero-head',titleOf(m));}
function updateHero(){if(screen==='home')showHeroSlide();}

function fitDetail(){if(screen!=='detail')return;var root=el('detail'),desc=el('detail-desc'),layout=root.querySelector('.detail-layout'),body=el('detail-body'),browser=el('detail-series-browser'),header=root.querySelector('.topbar'),height=root.clientHeight,series=lastType==='series',available=height-header.offsetHeight-(series?Math.round(height*.40):Math.round(height*.04))-24;var size=Math.max(12,Math.round(height*(series ? .026 : .034)));desc.style.fontSize=size+'px';while(body.scrollHeight>available&&size>9){size--;desc.style.fontSize=size+'px';}if(series){var top=layout.offsetTop+layout.offsetHeight+10;browser.style.top=top+'px';browser.style.height='auto';}else{browser.style.top='';browser.style.height='';}}
function showSeason(season){
 if(!seriesEpisodes)return;
 var refocus=document.activeElement&&String(document.activeElement.className||'').indexOf('season-tab')>=0;
 chosenSeason=String(season);
 var keys=Object.keys(seriesEpisodes).sort(function(a,b){return Number(a)-Number(b);});
 var tabs=el('detail-season-tabs'),root=el('detail-episodes'),i,j,episodes,b;
 tabs.innerHTML='';root.innerHTML='';
 for(i=0;i<keys.length;i++){
  (function(key){
   var tab=makeButton('SEZON '+key,'season-tab'+(key===chosenSeason?' active':''),function(){showSeason(key);});
   tab.setAttribute('aria-pressed',key===chosenSeason?'true':'false');
   tabs.appendChild(tab);
  })(keys[i]);
 }
 episodes=seriesEpisodes[chosenSeason]||[];
 if(!episodes.length){emptyList(root,'Bu sezonda bölüm bulunamadı.');return;}
 for(j=0;j<episodes.length;j++){
  (function(ep,number){
   var label=ep.title||('Bölüm '+(ep.episode_num||number+1));
   b=makeButton('','episode-choice',function(){episode=ep;startVOD('series',ep);});
   var play=document.createElement('img');play.className='episode-play-icon';play.src=iconUris.play;play.alt='';b.appendChild(play);var content=document.createElement('span');content.className='episode-content';var main=document.createElement('strong');main.textContent=label;content.appendChild(main);var sub=document.createElement('small');sub.textContent=tr('SEZON')+' '+chosenSeason+' • '+tr('Bölüm')+' '+(ep.episode_num||number+1);content.appendChild(sub);b.appendChild(content);addProgress(b,'series',ep);root.appendChild(b);
  })(episodes[j],j);
 }
 root.scrollTop=0;
 if(refocus){
  var btns=tabs.querySelectorAll('.season-tab');
  for(i=0;i<btns.length;i++)if(btns[i].getAttribute('aria-pressed')==='true'){
   try{btns[i].focus();}catch(e){}break;
  }
 }
}
function openDetail(type,x){
 if(!adultAuthorized(type,x)){
  openPinPrompt('Yetişkin içeriği — PIN girin.',function(){
   adultUnlocked[type]=String(x.category_id);choice[type]=String(x.category_id);drawType(type);openDetail(type,x);
  });return;
 }
 lastType=type;selected=x;episode=null;seriesEpisodes=null;chosenSeason='';
 el('detail').className=el('detail').className.replace(/\s*series-mode\b/g,'');
 el('detail-series-browser').className=type==='series'?'':'hidden';
 say('detail-heading',type==='movies'?'Film Ayrıntıları':'Dizi Ayrıntıları');
 say('detail-title',titleOf(x));say('detail-desc',x.plot||x.description||'Açıklama bulunamadı.');
 say('detail-info',(x.releaseDate||x.release_date||x.year||'')+'  '+(x.rating?'★ '+x.rating:''));
 var src=safeImage(type==='movies'?(x.stream_icon||x.cover):x.cover);
 if(src){el('detail-poster').src=src;el('detail-poster').style.display='block';}else el('detail-poster').style.display='none';
 say('detail-fav',hasFav(type,x)?'♥ FAVORİDEN ÇIKAR':'♥ FAVORİ');
 el('detail-play').style.display=type==='series'?'none':'inline-block';
 el('detail-season-tabs').innerHTML='';
 emptyList(el('detail-episodes'),type==='series'?'Bölümler getiriliyor...':'');
 switchTo('detail');
 if(type==='series')el('detail').className+=' series-mode';
 fitDetail();
 if(type==='movies')xtream('get_vod_info','&vod_id='+encodeURIComponent(x.stream_id),function(err,r){
  if(screen!=='detail'||selected!==x||err||!r)return;
  var info=r.info||{};say('detail-desc',info.plot||x.plot||'Açıklama bulunamadı.');say('detail-info',(info.releaseDate||x.releaseDate||'')+'  '+(info.rating?'★ '+info.rating:''));fitDetail();
 });
 else xtream('get_series_info','&series_id='+encodeURIComponent(x.series_id),function(err,r){
  if(screen!=='detail'||selected!==x)return;
  var root=el('detail-episodes');
  if(err||!r||!r.episodes){emptyList(root,'Bölüm bilgileri alınamadı.');return;}
  var seasons=Object.keys(r.episodes).sort(function(a,b){return Number(a)-Number(b);});
  if(r.info&&r.info.plot)say('detail-desc',r.info.plot);fitDetail();
  if(!seasons.length){emptyList(root,'Sezon bilgileri bulunamadı.');return;}
  seriesEpisodes=r.episodes;
  showSeason(seasons[0]);
 });
}

function sourceURL(type,x){
 if(demoMode)return safeImage(x.demo_url);
 if(!server||!username||!password)return '';
 var ext=type==='live'?'m3u8':(x.container_extension||'mp4'),id=type==='series'?x.id:x.stream_id,section=type==='live'?'live':type==='movies'?'movie':'series';
 if(!/^[a-z0-9]{1,6}$/i.test(String(ext)))ext='mp4';
 if(!/^[a-zA-Z0-9_-]+$/.test(String(id)))return '';
 return server+'/'+section+'/'+encodeURIComponent(username)+'/'+encodeURIComponent(password)+'/'+encodeURIComponent(id)+'.'+ext;
}
function loadJs(src,cb){
 var existing=document.querySelector('script[data-vendor="'+src+'"]');
 if(existing){if(existing.getAttribute('data-loaded')==='1'){cb();return;}if(existing.getAttribute('data-loaded')==='error'){if(existing.parentNode)existing.parentNode.removeChild(existing);}else{existing.addEventListener('load',function(){cb();});existing.addEventListener('error',function(){cb(new Error('Player component unavailable'));});return;}}
 var s=document.createElement('script');s.src=src;s.setAttribute('data-vendor',src);
 s.onload=function(){s.setAttribute('data-loaded','1');cb();};
 s.onerror=function(){s.setAttribute('data-loaded','error');cb(new Error('Oynatıcı bileşeni yüklenemedi.'));};document.head.appendChild(s);
}
function startSource(video,url,label,isLive,fallback,retryState){
 if(!url){toast('Geçerli yayın bağlantısı bulunamadı.');return;}
 stopVideo();
 var sourceGen=vodSourceGeneration,firstPlaying=true,rs=retryState||{attempt:0,plain:false};if(!retryState)userPaused=false;
 function currentSource(){return sourceGen===vodSourceGeneration&&screen===(isLive?'live':'play-screen');}
 if(isLive)say('live-name',label+' · '+tr('Yükleniyor...'));else setVodBuffer(true,'Yükleniyor...');
 if(isLive){say('live-cover','Yayın yükleniyor...');el('live-cover').style.display='flex';}
 var ext=String(url).split('?')[0].toLowerCase(),hls=/\.m3u8$/i.test(ext);
 function play(){
  if(!currentSource())return;try{var promise=video.play();if(promise&&promise.catch)promise.catch(function(){toast('Oynatmak için OK tuşuna basın.');});}
  catch(e){toast('Video başlatılamadı.');}
 }
 function fail(msg){if(!currentSource())return;if(recoveryTimer){clearTimeout(recoveryTimer);recoveryTimer=null;}if(isLive){say('live-cover',msg);el('live-cover').style.display='flex';}else{setVodBuffer(false,msg);}toast(msg);}
 function recover(msg,delay){if(!currentSource()||userPaused||video.ended||recoveryTimer)return;if(rs.attempt>=3){fail(msg);return;}var at=Number(video.currentTime)||0;recoveryTimer=setTimeout(function(){recoveryTimer=null;if(!currentSource()||userPaused||video.ended)return;rs.attempt++;rs.plain=true;if(isLive){say('live-cover','Yeniden bağlanılıyor...');el('live-cover').style.display='flex';}else setVodBuffer(true,'Yeniden bağlanılıyor...');if(!isLive){var p=Number(video.currentTime)||at;saveProgress(true);if(p>0)resumeAt=p;}startSource(video,url,label,isLive,fallback,rs);},delay||2000);}
 video.onplaying=function(){
  if(!currentSource())return;if(recoveryTimer){clearTimeout(recoveryTimer);recoveryTimer=null;}if(isLive)el('live-cover').style.display='none';
  else{setVodBuffer(false);if(firstPlaying){applySubtitleLanguage();firstPlaying=false;}updateVodProgress();updateVodPlayIcon();if(vodControlsVisible()&&!playerHideTimer)scheduleVodHide();}
 };
 video.onerror=function(){
  if(!currentSource())return;if(fallback&&url!==fallback){startSource(video,fallback,label,isLive,'',rs);return;}
  if(video.error&&(video.error.code===3||video.error.code===4)){fail('Yayın oynatılamadı. Video biçimi, HTTPS, CORS ve TV desteğini kontrol edin.');return;}recover('Yayın oynatılamadı. Video biçimi, HTTPS, CORS ve TV desteğini kontrol edin.',2000*(rs.attempt+1));
 };
 video.onwaiting=function(){if(!currentSource()||vodStopping||userPaused)return;if(!isLive)setVodBuffer(true,'Yükleniyor...');recover('Yayın bağlantısı kurulamadı.',12000);};video.onstalled=function(){if(currentSource()&&!vodStopping&&!userPaused&&video.readyState<3)video.onwaiting();};
 if(hls&&!video.canPlayType('application/vnd.apple.mpegurl')&&!video.canPlayType('application/x-mpegURL')){
  loadJs('https://cdn.jsdelivr.net/npm/hls.js@1.4.12/dist/hls.min.js',function(err){
   if(!currentSource())return;if(err||!window.Hls||!window.Hls.isSupported()){fail('Bu Vestel tarayıcısında HLS oynatma desteği bulunamadı.');return;}
   try{playerHls=new window.Hls({enableWorker:false,xhrSetup:function(xhr,requestUrl){if(!demoMode&&!rs.plain&&!uaBlocked&&server&&String(requestUrl).indexOf(server+'/')===0)try{if(xhr.readyState===0)xhr.open('GET',requestUrl,true);xhr.setRequestHeader('User-Agent',APP_UA);}catch(e){uaBlocked=true;}}});playerHls.on(window.Hls.Events.ERROR,function(_event,d){if(d&&d.fatal){if(d.type===window.Hls.ErrorTypes.NETWORK_ERROR)recover('HLS akışı çözümlenemedi.',2000*(rs.attempt+1));else fail('HLS akışı çözümlenemedi.');}});
     playerHls.loadSource(url);playerHls.attachMedia(video);playerHls.on(window.Hls.Events.MANIFEST_PARSED,play);
   }catch(e){fail('HLS başlatılamadı.');}
  });return;
 }
 video.src=url;play();
}
function changeFullscreenChannel(direction){
 if(!liveFullscreen||!currentLive)return;
 // Respect the channel category and search currently selected in the TV list.
 var available=filtered('live'),i=-1,k,target,next;
 if(available.length===0)available=lists.live;
 if(!available.length){toast('Kanal listesi boş.');return;}
 for(k=0;k<available.length;k++){
  if(itemID('live',available[k])===itemID('live',currentLive)){i=k;break;}
 }
 if(i<0){
  available=lists.live;
  for(k=0;k<available.length;k++){
   if(itemID('live',available[k])===itemID('live',currentLive)){i=k;break;}
  }
 }
 if(!available.length)return;
 next=(i+direction+available.length)%available.length;
 target=available[next];
 if(!target||itemID('live',target)===itemID('live',currentLive))return;
 // New channel needs a new stream; the fullscreen DOM layout stays in place.
 currentLive=target;
 say('live-name',titleOf(target));
 var url=sourceURL('live',target),alt=url.replace(/\.m3u8$/i,'.ts');
 startSource(el('live-video'),url,titleOf(target),true,alt!==url?alt:'');
}
function playLive(x){
 if(!adultAuthorized('live',x)){
  openPinPrompt('Yetişkin kanalı — PIN girin.',function(){
   adultUnlocked.live=String(x.category_id);choice.live=String(x.category_id);drawType('live');playLive(x);
  });return;
 }
 // Second OK on the same channel expands the existing video without
 // calling stopVideo(), changing the source URL or seeking.
 if(currentLive&&itemID('live',currentLive)===itemID('live',x)){
   enterLiveFullscreen();
   return;
 }
 exitLiveFullscreen();
 currentLive=x;
 say('live-name',titleOf(x));
 var url=sourceURL('live',x),alt=url.replace(/\.m3u8$/i,'.ts');
 startSource(el('live-video'),url,titleOf(x),true,alt!==url?alt:'');
}

/* Audio/subtitle options come exclusively from the currently opened Xtream stream. */
function fmtVodTime(sec){
 sec=Math.max(0,Math.floor(Number(sec)||0));
 var h=Math.floor(sec/3600),m=Math.floor(sec%3600/60),s=sec%60;
 var p=function(n){return n<10?'0'+n:String(n);};
 return h?h+':'+p(m)+':'+p(s):p(m)+':'+p(s);
}
function updateVodProgress(){
 if(vodScrubActive)return;
 var v=el('movie-video'),d=Number(v.duration),now=Number(v.currentTime)||0,r=el('play-progress');
 var seekable=isFinite(d)&&d>0;
 r.disabled=!seekable;r.value=seekable?Math.round(Math.max(0,Math.min(1,now/d))*1000):0;
 say('play-time',fmtVodTime(now)+' / '+(seekable?fmtVodTime(d):'--:--'));
}
function updateVodPlayIcon(){
 var v=el('movie-video'),playing=!v.paused&&!v.ended,b=el('play-toggle');
 b.innerHTML='<img class="p-icon" src="'+iconUris[playing?'pause':'play']+'" alt="">';
 b.setAttribute('aria-label',tr(playing?'Duraklat':'Oynat'));
}
function vodControlsVisible(){return el('play-transport').className!=='hidden';}
function renderVodBuffer(){var hint=el('play-hint'),mini=el('play-buffer-mini');hint.className=vodBuffering?'hint-busy':vodBufferMessage?'hint-error':'hint-idle';say('play-hint',vodBufferMessage||'Yükleniyor...');mini.className=vodBuffering&&!vodControlsVisible()?'':'hidden';}
function setVodBuffer(on,message){if(screen!=='play-screen')return;vodBuffering=!!on;vodBufferMessage=message||'';renderVodBuffer();}
function hideVodControls(){if(playerHideTimer){clearTimeout(playerHideTimer);playerHideTimer=null;}el('play-transport').className='hidden';el('play-top').className='hidden';renderVodBuffer();}
function scheduleVodHide(){if(playerHideTimer){clearTimeout(playerHideTimer);playerHideTimer=null;}if(screen!=='play-screen'||!vodControlsVisible()||trackPanelOpen||modalOpen||vodScrubActive||el('movie-video').paused||el('movie-video').ended)return;playerHideTimer=setTimeout(function(){playerHideTimer=null;if(screen==='play-screen'&&!trackPanelOpen&&!modalOpen&&!vodScrubActive&&!el('movie-video').paused)hideVodControls();},5000);}
function showVodControls(){if(screen!=='play-screen')return;el('play-transport').className='';el('play-top').className='';renderVodBuffer();updateVodPlayIcon();updateVodProgress();scheduleVodHide();}
function resetVodControls(){vodScrubActive=false;vodScrubTime=0;if(playerHideTimer){clearTimeout(playerHideTimer);playerHideTimer=null;}trackPanelOpen=false;trackReturnId='';vodLastControl='play-toggle';el('play-track-options').className='hidden';el('play-track-list').innerHTML='';el('play-transport').className='';el('play-top').className='';setVodBuffer(false);}
function vodControlIds(){var ids=['play-previous','play-rewind','play-toggle','play-forward','play-next','play-subtitle','play-audio','play-settings','play-full'],out=[];for(var i=0;i<ids.length;i++){var b=el(ids[i]);if(b&&!b.disabled)out.push(ids[i]);}return out;}
function vodControlTarget(ids,current,key,last,seekable){var i=ids.indexOf(current),fallback=ids.indexOf(last)>=0?last:'play-toggle';if(current==='play-progress')return key===38?fallback:current;if(current==='play-stop')return key===40?fallback:current;if(i<0)return fallback;if(key===40)return seekable?'play-progress':current;if(key===38)return 'play-stop';if(key===37||key===39)return ids[Math.max(0,Math.min(ids.length-1,i+(key===39?1:-1)))];return current;}
function vodDirectional(key){var ids=vodControlIds(),current=document.activeElement&&document.activeElement.id||'',target=vodControlTarget(ids,current,key,vodLastControl,!el('play-progress').disabled);if(ids.indexOf(current)>=0)vodLastControl=current;if(ids.indexOf(target)>=0)vodLastControl=target;if(target&&target!==current)focusSafe(el(target));}

function seekVod(delta){
 var v=el('movie-video'),d=Number(v.duration);
 if(!isFinite(d)||d<=0){toast('Bu içerikte ileri/geri sarma desteklenmiyor.');showVodControls();return;}
 try{v.currentTime=Math.max(0,Math.min(d,(Number(v.currentTime)||0)+delta));}
 catch(e){toast('Bu yayında konum değiştirilemedi.');}
 showVodControls();
}
/* Native range change events are not reliable on REGAL/OMI.  A TV remote
   first selects a timestamp with LEFT/RIGHT, then OK commits the seek.
   Never read the browser's unsolicited range value as the seek target. */
function renderVodScrub(){
 var d=Number(el('movie-video').duration),r=el('play-progress');
 if(!isFinite(d)||d<=0)return;
 vodScrubTime=Math.max(0,Math.min(Math.max(0,d-1),vodScrubTime));
 r.value=Math.round(1000*vodScrubTime/d);
 say('play-time',fmtVodTime(vodScrubTime)+' / '+fmtVodTime(d)+' • OK: '+tr('GİT'));
}
function beginVodScrub(){
 var v=el('movie-video'),d=Number(v.duration);
 if(!isFinite(d)||d<=0){toast('Bu filmde zaman çubuğu kullanılamıyor.');return;}
 vodScrubActive=true;vodScrubTime=Number(v.currentTime)||0;
 showVodControls();renderVodScrub();
}
function shiftVodScrub(delta){
 if(!vodScrubActive)beginVodScrub();
 if(!vodScrubActive)return;
 vodScrubTime+=delta;
 renderVodScrub();showVodControls();
}
function finishVodScrub(commit){
 if(!vodScrubActive)return;
 var v=el('movie-video'),d=Number(v.duration),target=vodScrubTime;
 vodScrubActive=false;
 if(commit&&isFinite(d)&&d>0){
  target=Math.max(0,Math.min(Math.max(0,d-1),target));
  try{v.currentTime=target;}catch(e){toast('Bu filmde belirtilen dakikaya gidilemedi.');}
 }
 updateVodProgress();showVodControls();
}
function selectVodPosition(){
 /* Native slider onchange may report the end of the film even when
    the user only pressed a direction key. Never seek here. */
 if(vodScrubActive)renderVodScrub();else updateVodProgress();
}
function toggleVodPause(){
 var v=el('movie-video');
 try{if(v.paused){userPaused=false;var p=v.play();if(p&&p.catch)p.catch(function(){});}else{userPaused=true;if(recoveryTimer){clearTimeout(recoveryTimer);recoveryTimer=null;}v.pause();}}
 catch(e){toast('Oynatıcı komutu desteklenmiyor.');}
 updateVodPlayIcon();showVodControls();
}
function closeVodTrackChoices(){
 var id=trackReturnId||'play-subtitle';trackPanelOpen=false;trackReturnId='';el('play-track-options').className='hidden';
 el('play-track-list').innerHTML='';showVodControls();vodLastControl=id;focusSafe(el(id));
}
function alignTrack46(){if(!trackPanelOpen)return;var p=el('play-transport'),box=el('play-track-options');box.style.bottom=p.offsetHeight+'px';box.style.left=p.offsetLeft+'px';box.style.width=p.offsetWidth+'px';}
function trackIndex46(n,i,k,cols){if(n<1)return -1;if(i<0)return 0;var col=i%cols;if(k===37)return col>0?i-1:i;if(k===39)return col<cols-1&&i+1<n?i+1:i;if(k===38)return i>=cols?i-cols:i;if(k===40)return Math.floor(i/cols)<Math.floor((n-1)/cols)?Math.min(n-1,i+cols):i;return i;}
function focusTrack46(b){if(!b)return;var root=el('play-track-list'),y=root.scrollTop;try{b.focus();root.scrollTop=y;var a=b.getBoundingClientRect(),z=root.getBoundingClientRect();if(a.bottom>z.bottom)root.scrollTop+=a.bottom-z.bottom+3;else if(a.top<z.top)root.scrollTop-=z.top-a.top+3;}catch(e){}}
function vodTrackName(t,i){
 return String((t&&(t.label||t.name||t.lang||t.language))||(tr('Parça')+' '+(i+1)));
}
function chooseVodTrack(kind){
 if(screen!=='play-screen')return;trackReturnId=kind==='audio'?'play-audio':'play-subtitle';vodLastControl=trackReturnId;
 if(playerHideTimer){clearTimeout(playerHideTimer);playerHideTimer=null;}
 var list=el('play-track-list'),v=el('movie-video'),options=[],i;
 list.innerHTML='';
 var isAudio=kind==='audio',heading=isAudio?'Ses Dili':'Altyazı';
 say('play-track-heading',heading);
 var hTracks=playerHls?(isAudio?playerHls.audioTracks:playerHls.subtitleTracks):null;
 var hlsUse=!!(hTracks&&hTracks.length);
 if(hlsUse){
  for(i=0;i<hTracks.length;i++){
   (function(index){
    options.push({name:vodTrackName(hTracks[index],index),active:isAudio?playerHls.audioTrack===index:playerHls.subtitleDisplay!==false&&playerHls.subtitleTrack===index,apply:function(){
     try{
      if(isAudio)playerHls.audioTrack=index;
      else{playerHls.subtitleDisplay=true;playerHls.subtitleTrack=index;}
     }catch(e){toast('TV bu medya parçasını seçemedi.');}
    }});
   })(i);
  }
 }else{
  var tracks=isAudio?v.audioTracks:v.textTracks;
  if(tracks&&tracks.length){
   for(i=0;i<tracks.length;i++){
    (function(index){
     var track=tracks[index];
     if(!isAudio&&track.kind&&track.kind!=='subtitles'&&track.kind!=='captions')return;
     options.push({name:vodTrackName(track,index),active:isAudio?!!track.enabled:track.mode==='showing',apply:function(){
      try{
       var k;
       if(isAudio){for(k=0;k<tracks.length;k++)tracks[k].enabled=(k===index);}
       else{for(k=0;k<tracks.length;k++)tracks[k].mode=(k===index?'showing':'disabled');}
      }catch(e){toast('TV bu medya parçasını seçemedi.');}
     }});
    })(i);
   }
  }
 }
 if(!isAudio){
  options.unshift({name:'KAPALI',active:!options.some(function(o){return o.active;}),apply:function(){
   try{
    if(hlsUse){playerHls.subtitleTrack=-1;playerHls.subtitleDisplay=false;}
    else if(v.textTracks){for(var k=0;k<v.textTracks.length;k++)v.textTracks[k].mode='disabled';}
   }catch(e){}
  }});
 }
 if(!options.length){toast('Bu içerikte seçilebilir parça bulunamadı.');closeVodTrackChoices();return;}
 if(!isAudio&&options.length===1)toast('Bu Xtream içeriğinde altyazı parçası yok.');
 trackPanelOpen=true;el('play-transport').className='';el('play-track-options').className='';alignTrack46();
 for(i=0;i<options.length;i++){
  (function(item){
   var button=makeButton(item.name,'play-track-choice',function(){item.apply();closeVodTrackChoices();toast(tr(heading)+': '+tr(item.name));});
   button.setAttribute('aria-pressed',item.active?'true':'false');if(item.active)button.className+=' track-active';list.appendChild(button);
  })(options[i]);
 }
 try{var all=list.querySelectorAll('button'),active=list.querySelector('[aria-pressed="true"]');if(all.length)focusTrack46(active||all[0]);}catch(e){}
}

function historyKey(){var s=demoMode?'demo':server+'|'+username,h=0;for(var i=0;i<s.length;i++)h=((h<<5)-h+s.charCodeAt(i))|0;return 'kuki_watch44_'+h;}
function histories(){var k=historyKey();if(historyAccount!==k){historyAccount=k;try{historyData=JSON.parse(read(k)||'{}')||{};}catch(e){historyData={};}}return historyData;}
function contentKey(t,x){return t+':'+(t==='series'?String(selected&&selected.series_id||'')+':'+String(x.id||x.episode_num):String(x.stream_id||x.series_id||x.id));}
function savedProgress(t,x){return histories()[contentKey(t,x)]||null;}
function addProgress(node,t,x){var p=savedProgress(t,x);if(!p||!p.duration)return;var pct=p.ended?100:Math.min(99,Math.floor(100*p.position/p.duration));if(pct<1)return;var b=document.createElement('div');b.className='watchbar';var f=document.createElement('i');f.style.width=pct+'%';b.appendChild(f);node.appendChild(b);var l=document.createElement('em');l.className='watch-label';l.textContent=pct===100?tr('İZLENDİ'):pct+'%';node.appendChild(l);}
function saveProgress(force){if(!playItem||screen!=='play-screen'||vodStopping||resumeAt>0)return;var v=el('movie-video'),d=Number(v.duration),p=Number(v.currentTime);if(!isFinite(d)||d<=0||!isFinite(p)||p<0||(!force&&Date.now()-historyAt<5000))return;historyAt=Date.now();var data=histories(),rec={position:p,duration:d,ended:!!v.ended||p>=d-2};data[contentKey(playKind,playItem)]=rec;if(rec.ended){rec.position=d;}if(playKind==='series'&&selected){var all=episodeList46(),total=all.length,done=0,sum=0;for(var i=0;i<total;i++){var q=data[contentKey('series',all[i].item)];if(q&&q.ended){done++;sum++;}else if(q&&q.duration>0)sum+=Math.max(0,Math.min(.99,q.position/q.duration));}if(total)data[contentKey('series-summary',selected)]={position:sum,duration:total,ended:done===total};}save(historyKey(),JSON.stringify(data));}
function startVOD(type,x){var p=savedProgress(type,x);if(p&&!p.ended&&p.position>=5&&p.position<p.duration-2){showOptions('Kaldığınız yerden devam etmek ister misiniz?',[[tr('EVET')+' — '+tr('Devam et')+' '+fmtVodTime(p.position),function(){beginVOD(type,x,p.position); }],[tr('HAYIR')+' — '+tr('Baştan başlat'),function(){beginVOD(type,x,0);}]]);return;}beginVOD(type,x,0);}
function beginVOD(type,x,at){
 if(!authorized){toast('Please activate your device first.');return;}
 var url=sourceURL(type,x);
 switchTo('play-screen');playItem=x;playKind=type;resumeAt=at||0;historyAt=0;var t=playTitle46(type,x);say('play-title',t);say('play-content-title',t);var p=safeImage(x.stream_icon||x.cover||(selected&&(selected.cover||selected.stream_icon)));if(p){el('play-poster').src=p;el('play-poster').style.display='block';}else el('play-poster').style.display='none';el('play-previous').disabled=type!=='series'||!neighborEpisode46(-1);el('play-next').disabled=type!=='series'||!neighborEpisode46(1);
 resetVodControls();
 setVodBuffer(true,'Yükleniyor...');
 updateVodProgress();updateVodPlayIcon();
 startSource(el('movie-video'),url,titleOf(x),false,'');
 showVodControls();
 window.setTimeout(function(){if(screen==='play-screen')try{el('play-toggle').focus();}catch(e){}},70);
}
var reloadInProgress=false;
function refresh(force){
 if(reloadInProgress)return;if(force!==false){try{window.sessionStorage.setItem('kuki_force_catalog46','1');}catch(e){}}cacheJob++;catalogAttempt=null;loading=false;cachePending=null;
 if(demoMode){try{window.sessionStorage.setItem('kuki_foxxum_demo_v43','1');}catch(e){}}
 reloadInProgress=true;
 saveProgress(true);
 var button=el('setting-refresh');
 if(button){button.disabled=true;button.setAttribute('aria-busy','true');}
 say('settings-tip','Uygulama yeniden başlatılıyor. Lütfen ana ekranın tekrar açılmasını bekleyin.');
 switchTo('loading');resetLoad();
 var path=window.location.pathname||'/kuki-player-vestel-foxxum/index-v43.html';
 var stamp=new Date().getTime(),url=path+'?update='+stamp;
 window.setTimeout(function(){
  try{window.location.assign(url);}catch(e){try{window.location.href=url;}catch(e2){}}
 },400);
 // Some Vestel Web App Tester builds silently refuse same-page navigation.
 // Retry with the native refresh operation, keeping persisted pairing data.
 window.setTimeout(function(){
  if(!reloadInProgress)return;
  try{window.location.reload(true);}catch(e){}
 },2800);
 window.setTimeout(function(){
  if(!reloadInProgress)return;
  reloadInProgress=false;
  if(button){button.disabled=false;button.removeAttribute('aria-busy');}
  say('settings-tip','Web App Tester yeniden yüklemeyi engellediyse aynı adresi bir kez yeniden açın.');
  try{window.sessionStorage.removeItem('kuki_force_catalog46');}catch(e){}if(authorized)fetchCatalog();
 },6500);
}
function logout(){
 if(demoMode){leaveDemo();return;}
 if(!validDevice(device)||busy)return;
 if(!window.confirm(tr('Bu cihazın hesabını kaldırıp yeni eşleştirme kodu oluşturulsun mu?')))return;
 busy=true;
 deviceCall('reset_pairing',{device_id:device.device_id,device_token:device.device_token},function(err,d){
  busy=false;
  if(err){toast('Hesaptan çıkış başarısız: '+err);return;}
  catalogDB46('readwrite',function(s){return s.delete('last');},function(){});clearSession();stopVideo();switchTo('pair');say('pair-code','------');
  if(!/^[0-9]{6}$/.test(String(d.activation_code||''))){say('pair-status','Checking new code...');beginPair();return;}
  device.activation_code=String(d.activation_code);device.savedCode=device.activation_code;
  persistIdentity(device,function(saved){if(!saved)toast('Device storage could not save the code.');requireLegal();});
 });
}

function legalUpdate(){var area=el('legal-text');var end=area.scrollTop+area.clientHeight>=area.scrollHeight-12;el('legal-accept').disabled=!end;say('legal-status',end?'Read and accept to continue. / Kabul ederek devam edin.':'Press DOWN to read the full notice. / Aşağı tuşuyla metni okuyun.');}

function showExitDialog(){
 if(screen!=='home'||exitDialogOpen)return;
 exitDialogOpen=true;exitBusy=false;exitBeforeFocus=document.activeElement;
 say('exit-feedback','');
 el('exit-dialog').className='';
 try{el('exit-no').focus();}catch(e){}
}
function dismissExitDialog(){
 if(!exitDialogOpen)return;
 exitDialogOpen=false;exitBusy=false;
 el('exit-dialog').className='hidden';
 say('exit-feedback','');
 try{if(exitBeforeFocus&&exitBeforeFocus.focus)exitBeforeFocus.focus();else focusFirst();}catch(e){}
 exitBeforeFocus=null;
}
function confirmExit(){
 if(!exitDialogOpen||exitBusy)return;
 rememberLegal();
 exitBusy=true;
 say('exit-feedback','Uygulamadan çıkılıyor...');
 // Native method is part of Smart TV Alliance. Web App Tester may not expose it.
 try{
  if(window.SmartTvA_API&&typeof window.SmartTvA_API.exit==='function'){
   window.SmartTvA_API.exit();
  }
 }catch(e){}
 try{window.close();}catch(e){}
 window.setTimeout(function(){
  if(!exitDialogOpen)return;
  if(document.visibilityState==='hidden')return;
  try{
   if(window.history&&window.history.length>1){
    // This branch runs ONLY after the user explicitly chose EVET.
    // New history guards may add many internal entries; -2 would
    // merely return to a menu, not exit the Web App Tester.
    window.history.go(-999);
    return;
   }
  }catch(e){}
  say('exit-feedback','Otomatik çıkış TV tarafından engellendi. Kumandanın EXIT veya HOME tuşuyla çıkabilirsiniz.');
  exitBusy=false;
 },650);
}


/* Legacy REGAL/Foxxum remote Back is sometimes a browser-history operation.
   Capture both keydown AND keypress, and protect the one-page TV app with a
   single same-URL history entry when this browser supports pushState. */
function isRemoteBack(e){
 if(!e)return false;
 var k=e.keyCode||e.which||0, n=String(e.key||'').toLowerCase(), vk=null,vkAlt=null;
 try{if(typeof window.VK_BACK==='number')vk=window.VK_BACK;}catch(err){}
 try{if(window.KeyEvent&&typeof window.KeyEvent.VK_BACK==='number')vkAlt=window.KeyEvent.VK_BACK;}catch(err){}
 return k===8||k===27||k===461||k===10009||k===166||k===vk||k===vkAlt||
   n==='back'||n==='backspace'||n==='browserback'||n==='goback'||n==='escape';
}
function consumeRemoteEvent(e){
 if(!e)return;
 try{if(e.preventDefault)e.preventDefault();}catch(err){}
 try{if(e.stopPropagation)e.stopPropagation();}catch(err){}
 try{if(e.stopImmediatePropagation)e.stopImmediatePropagation();}catch(err){}
 try{e.returnValue=false;e.cancelBubble=true;}catch(err){}
}
function appBack(){
 if(nextOpen){cancelNext(true);return;}
 if(pinDialogOpen){closePinPrompt();return;}
 if(modalOpen){closeOptions();return;}
 if(screen==='play-screen'&&trackPanelOpen){closeVodTrackChoices();return;}
 if(screen==='play-screen'&&vodScrubActive){finishVodScrub(false);return;}
 if(exitDialogOpen){dismissExitDialog();return;}
 if(liveFullscreen){exitLiveFullscreen();return;}
 if(screen==='play-screen'){saveProgress(true);resetVodControls();switchTo('detail');if(lastType==='series'&&seriesEpisodes)showSeason(chosenSeason);fitDetail();return;}
 if(screen==='detail'){switchTo(lastType);return;}
 if(screen==='live'||screen==='movies'||screen==='series'||screen==='settings'){
  switchTo('home');return;
 }
 if(screen==='home'){showExitDialog();}else if(screen==='loading'&&!loading){refresh();}
}
function receiveRemoteBack(e){
 if(!isRemoteBack(e))return;
 consumeRemoteEvent(e);
 if(e.type==='keyup')return false;
 var now=new Date().getTime();
 if(now-remoteBackAt>1000){
  remoteBackAt=now;
  appBack();
 }
 return false;
}
function guardBrowserHistory(){
 try{
  if(!window.history||typeof window.history.pushState!=='function')return;
  var state=window.history.state;
  var sameUrl=window.location.pathname+window.location.search+window.location.hash;
  // A fresh guard on transitions protects even when the TV firmware
  // handles Back as a native history action rather than a keypress.
  window.history.pushState({kukiBackGuard:'yes',kukiRoute:screen},'',sameUrl);
  remoteBackGuard=true;
 }catch(err){remoteBackGuard=false;}
}
function browserBackEvent(){
 // A confirmed Yes may deliberately exit via the TV/browser history.
 if(exitBusy&&exitDialogOpen)return;
 var now=new Date().getTime();
 // Some TVs dispatch both a key event and the native history operation
 // for one press. Never navigate twice for the same physical button.
 if(now-remoteBackAt>1200){
  remoteBackAt=now;
  appBack();
 }
 guardBrowserHistory();
}

function onKey(e){
 e=e||window.event;
 var key=e.keyCode||e.which;
 if(nextOpen){if(isRemoteBack(e))cancelNext(true);else if(key===37||key===38||key===39||key===40)focusSafe(document.activeElement===el('next-now')?el('next-cancel'):el('next-now'));else if(key===13&&document.activeElement)document.activeElement.click();consumeRemoteEvent(e);return false;}
 if(modalOpen&&!pinDialogOpen){if(isRemoteBack(e)){closeOptions();consumeRemoteEvent(e);return false;}var bs=el('options44').querySelectorAll('button'),idx=Array.prototype.indexOf.call(bs,document.activeElement);if(key===37||key===38||key===39||key===40)bs[Math.max(0,Math.min(bs.length-1,idx+(key===37||key===38?-1:1)))].focus();else if(key===13&&idx>=0)bs[idx].click();consumeRemoteEvent(e);return false;}
 if(pinDialogOpen){
  if(isRemoteBack(e))return receiveRemoteBack(e);
  var digit=-1;
  if(key>=48&&key<=57)digit=key-48;
  else if(key>=96&&key<=105)digit=key-96;
  if(digit>=0)inputPinDigit(String(digit));
  else if(key===37||key===38||key===39||key===40)movePinFocus(key);
  else if(key===13){
   var pinTarget=document.activeElement;
   if(pinTarget&&pinTarget.click&&el('pin-dialog').contains(pinTarget))pinTarget.click();
  }
  consumeRemoteEvent(e);return false;
 }
 if(isRemoteBack(e)){return receiveRemoteBack(e);}
 if(exitDialogOpen){
  if(key===8||key===27||key===461||key===10009||key===166){
   dismissExitDialog();
  }else if(key===37||key===38||key===39||key===40){
   try{(document.activeElement===el('exit-no')?el('exit-yes'):el('exit-no')).focus();}catch(er){}
  }else if(key===13){
   if(document.activeElement===el('exit-yes'))confirmExit();
   else dismissExitDialog();
  }
  if(e.preventDefault)e.preventDefault();
  if(e.stopPropagation)e.stopPropagation();
  return false;
 }
 if(screen==='legal'){
  if(key===40||key===34){el('legal-text').scrollTop+=100;legalUpdate();if(!el('legal-accept').disabled)el('legal-accept').focus();}
  else if(key===38||key===33){el('legal-text').scrollTop-=95;legalUpdate();}
  else if(key===13&&!el('legal-accept').disabled){el('legal-accept').click();}
  else return;
  if(e.preventDefault)e.preventDefault();return false;
 }
 if(liveFullscreen){
  // Vestel program +/- variants, browser PageUp/PageDown,
  // generic Smart TV CH+/CH-, plus arrow up/down as a fallback.
  var keyName=String(e.key||'').toLowerCase();
  var channelUp=(key===427||key===1032||key===33||key===38||
    keyName==='channelup'||keyName==='pageup');
  var channelDown=(key===428||key===1033||key===34||key===40||
    keyName==='channeldown'||keyName==='pagedown');
  if(channelUp||channelDown){
   changeFullscreenChannel(channelUp?1:-1);
   if(e.preventDefault)e.preventDefault();
   if(e.stopPropagation)e.stopPropagation();
   return false;
  }
  if(key===8||key===27||key===461||key===10009||key===166){
   exitLiveFullscreen();if(e.preventDefault)e.preventDefault();return false;
  }
  if(key===13||key===37||key===39){if(e.preventDefault)e.preventDefault();return false;}
 }
 /* Back navigation is handled before screen-specific keys and in capture phase. */
 if(screen==='play-screen'){
  if(trackPanelOpen){var opts=el('play-track-list').querySelectorAll('button'),pos=Array.prototype.indexOf.call(opts,document.activeElement);if(key===37||key===38||key===39||key===40){if(opts.length)focusTrack46(opts[trackIndex46(opts.length,pos,key,4)]);}else if(key===13&&pos>=0)opts[pos].click();consumeRemoteEvent(e);return false;}
  var hiddenControls=el('play-transport').className==='hidden';
  var scrubFocused=document.activeElement===el('play-progress');
  if(key===415||key===19){toggleVodPause();}
  else if(key===412){seekVod(-10);}
  else if(key===417){seekVod(10);}
  else if((key===37||key===38||key===39||key===40)&&hiddenControls){
   if(key===37||key===39)seekVod(key===37?-10:10);showVodControls();try{el('play-toggle').focus();}catch(er){}
  }
  else if(scrubFocused&&(key===37||key===39)){
   shiftVodScrub(key===37?-60:60);
  }
  else if(key===37||key===38||key===39||key===40){
   if(vodScrubActive)finishVodScrub(false);
   showVodControls();vodDirectional(key);
  }
  else if(key===13){
   if(hiddenControls){showVodControls();try{el('play-toggle').focus();}catch(er){}}
   else if(scrubFocused){
    if(vodScrubActive)finishVodScrub(true);else beginVodScrub();
   }
   else if(document.activeElement&&document.activeElement.tagName==='BUTTON'&&document.activeElement.click){
    var clicked=document.activeElement.id;if(vodControlIds().indexOf(clicked)>=0)vodLastControl=clicked;document.activeElement.click();if(screen==='play-screen'&&clicked!=='play-full'&&!trackPanelOpen&&!modalOpen)showVodControls();
   }else toggleVodPause();
  }else return;
  if(e.preventDefault)e.preventDefault();return false;
 }
 if((key===37||key===38||key===39||key===40)&&screen!=='play-screen'){
  if(document.activeElement&&document.activeElement.tagName==='INPUT'&&key===37)return;
  directional(key);if(e.preventDefault)e.preventDefault();return false;
 }
 if(key===403){var x=screen==='live'?currentLive:screen==='detail'?selected:null,t=screen==='live'?'live':lastType;if(x&&t)toggleFav(t,x);return;}
 if(key===13&&screen==='settings'&&document.activeElement===el('setting-refresh')){
  refresh();if(e.preventDefault)e.preventDefault();return false;
 }
 if(key===13&&document.activeElement&&document.activeElement.click&&document.activeElement.tagName!=='INPUT'){
   document.activeElement.click();if(e.preventDefault)e.preventDefault();return false;
 }
}
function installHandlers(){
 var go=document.querySelectorAll('[data-go]'),i;
 for(i=0;i<go.length;i++)go[i].onclick=function(){var id=this.getAttribute('data-go');switchTo(id);if((id==='live'||id==='movies'||id==='series')&&!dataLoaded&&authorized&&!loading)fetchCatalog();};
 el('legal-text').onscroll=legalUpdate;
 el('legal-accept').onclick=function(){if(this.disabled)return;rememberLegal();switchTo('pair');beginPair();};
 el('load-retry').onclick=fetchCatalog;
 el('pair-retry').onclick=function(){if(busy)return;attempted=false;repaired=false;beginPair();};
 el('pair-demo').onclick=enterDemo;
 el('home-refresh').onclick=refresh;
 setInterval(function(){if(screen==='pair'&&!busy&&!demoMode&&document.hidden!==true&&(!attempted||device))beginPair();},5000);
 el('live-search').oninput=function(){drawType('live');};
 el('movies-search').oninput=function(){drawType('movies');};
 el('series-search').oninput=function(){drawType('series');};
 el('detail-back').onclick=function(){switchTo(lastType);};
 el('detail-play').onclick=function(){if(selected)startVOD('movies',selected);};
 el('detail-fav').onclick=function(){if(selected){toggleFav(lastType,selected);say('detail-fav',hasFav(lastType,selected)?'♥ FAVORİDEN ÇIKAR':'♥ FAVORİ');}};
 el('exit-yes').onclick=confirmExit;
 el('exit-no').onclick=dismissExitDialog;
 el('next-now').onclick=launchNext46;el('next-cancel').onclick=function(){cancelNext(true);};window.addEventListener('resize',alignTrack46,false);
 el('play-stop').onclick=function(){saveProgress(true);resetVodControls();switchTo('detail');if(lastType==='series'&&seriesEpisodes)showSeason(chosenSeason);fitDetail();};
 el('play-toggle').onclick=toggleVodPause;
 el('play-rewind').onclick=function(){seekVod(-10);};
 el('play-forward').onclick=function(){seekVod(10);};
 el('play-previous').onclick=function(){changeEpisode(-1);};el('play-next').onclick=function(){changeEpisode(1);};el('play-settings').onclick=function(){vodLastControl='play-settings';focusSafe(el('play-settings'));subtitleSettings();};el('play-full').onclick=hideVodControls;
 el('play-audio').onclick=function(){chooseVodTrack('audio');};
 el('play-subtitle').onclick=function(){chooseVodTrack('subtitle');};
 el('play-progress').onchange=selectVodPosition;
 el('play-progress').oninput=selectVodPosition;
 el('play-progress').onfocus=showVodControls;
 el('play-progress').onblur=function(){if(vodScrubActive)finishVodScrub(false);};
 el('play-screen').onmousemove=showVodControls;
 el('movie-video').onplay=function(){if(screen==='play-screen'&&!vodStopping){updateVodPlayIcon();if(vodControlsVisible())scheduleVodHide();}};
 el('movie-video').onended=function(){if(screen==='play-screen'&&!vodStopping){saveProgress(true);setVodBuffer(false);if(playKind==='series'&&neighborEpisode46(1))showNext46();else showVodControls();}};
 el('movie-video').onloadedmetadata=function(){if(resumeAt>0){try{this.currentTime=Math.min(resumeAt,Math.max(0,this.duration-1));}catch(e){}resumeAt=0;}applySubtitleLanguage();updateVodProgress();};
 el('movie-video').onwaiting=function(){if(screen==='play-screen'&&!vodStopping)setVodBuffer(true,'Yükleniyor...');};
 el('movie-video').onstalled=function(){if(screen==='play-screen'&&!vodStopping&&this.readyState<3)setVodBuffer(true,'Yükleniyor...');};
 el('movie-video').onpause=function(){if(screen==='play-screen'&&!vodStopping){saveProgress(true);updateVodPlayIcon();}};
 el('setting-refresh').onclick=refresh;
 if(el('setting-refresh').addEventListener){
  el('setting-refresh').addEventListener('click',refresh,false);
 }
 var pinKeys=el('pin-dialog').querySelectorAll('[data-pin-digit]'),pinI;
 for(pinI=0;pinI<pinKeys.length;pinI++){
  pinKeys[pinI].onclick=function(){inputPinDigit(this.getAttribute('data-pin-digit'));};
 }
 el('pin-delete').onclick=deletePinDigit;
 el('pin-cancel').onclick=closePinPrompt;
 el('setting-exit').onclick=logout;
 el('setting-pin').onclick=parentSettings;el('setting-lang').onclick=languageSettings;el('setting-player').onclick=function(){showOptions('Oynatıcı Motoru',[['HTML5 / HLS — '+tr('Otomatik'),function(){}]]);};el('setting-sub').onclick=subtitleLanguages;el('setting-style').onclick=subtitleSettings;
 document.onkeydown=onKey;
 if(window.addEventListener){
  window.addEventListener('keydown',receiveRemoteBack,true);
  window.addEventListener('keypress',receiveRemoteBack,true);
  window.addEventListener('keyup',receiveRemoteBack,true);
  window.addEventListener('popstate',browserBackEvent,false);
 }
 if(document.addEventListener){
  document.addEventListener('keypress',receiveRemoteBack,true);
  document.addEventListener('keydown',receiveRemoteBack,true);
 }
 window.onkeypress=function(e){if(isRemoteBack(e))return receiveRemoteBack(e);};
 document.onkeypress=function(e){if(isRemoteBack(e))return receiveRemoteBack(e);};
 guardBrowserHistory();
 el('movie-video').ontimeupdate=function(){updateVodProgress();saveProgress(false);};
 window.addEventListener('pagehide',function(){saveProgress(true);},false);
 setInterval(function(){if(screen==='home')tickClock();},60000);
 // Update last_seen_at while TV app runs; only token-authenticated requests are accepted.
 // No re-registration, no pairing code renewal, no changes to playback credentials.
 setInterval(function(){
  if(!authorized||demoMode||!validDevice(device)||busy||document.hidden===true)return;
  var gen=sessionGeneration;deviceCall('check_activation',{device_id:device.device_id,device_token:device.device_token},function(err,d){if(gen!==sessionGeneration||demoMode||busy)return;if((err&&(d.code==='DEVICE_DELETED'||err.indexOf('Cihaz kaydı silinmiş')>=0))||(!err&&d.activation==='pending')){saveProgress(true);playItem=null;clearSession();switchTo('pair');if(err)repairDeleted();else beginPair();}});
 },600000);
}
function showOptions(title,items,preview){if(screen==='play-screen'&&playerHideTimer){clearTimeout(playerHideTimer);playerHideTimer=null;}modalOpen=true;modalReturn=document.activeElement;el('options44').className='';say('options-title',title);var root=el('options-items');root.innerHTML='';for(var i=0;i<items.length;i++){(function(a){var b=document.createElement('button');b.className='action';b.textContent=tr(a[0]);b.onclick=function(){closeOptions();a[1]();};root.appendChild(b);})(items[i]);}el('sub-preview').className=preview?'':'hidden';if(preview)applySubtitleStyle();el('options-close').onclick=closeOptions;var first=root.querySelector('button');if(first)first.focus();else el('options-close').focus();}
function closeOptions(){if(!modalOpen)return;modalOpen=false;el('options44').className='hidden';if(modalReturn&&modalReturn.focus)try{modalReturn.focus();}catch(e){}modalReturn=null;if(screen==='play-screen'){if(vodControlsVisible())scheduleVodHide();}}
function parentSettings(){showOptions('Ebeveyn Kontrolü',[[parentActive()?'Açık':'Kapalı',function(){if(parentActive()){openPinPrompt('Mevcut PIN kodunu girin.',function(){save('kuki_vestel_parental_v1','off');say('parent-label','Kapalı');resetAdultView();});}else{save('kuki_vestel_parental_v1','on');say('parent-label','Açık');resetAdultView();}}],['PIN Değiştir',function(){openPinPrompt('Mevcut PIN kodunu girin.',function(){openPinPrompt('Yeni 4 haneli PIN girin.',function(p){pinDraft=p;openPinPrompt('Yeni PIN kodunu tekrar girin.',function(q){if(pinDraft===q){save('kuki_pin_v44',q);toast('PIN değiştirildi.');}else toast('PIN kodları eşleşmiyor.');pinDraft='';});pinCapture=true;});pinCapture=true;});}]]);}
function languageSettings(){showOptions('Uygulama Dili',[['English',function(){setLanguage('en');}],['Deutsch',function(){setLanguage('de');}],['Français',function(){setLanguage('fr');}],['Türkçe',function(){setLanguage('tr');}]]);}
function setLanguage(l){save('kuki_lang_v44',l);refresh(false);}
function subtitleName(){return ({auto:tr('Otomatik'),en:'English',de:'Deutsch',fr:'Français',tr:'Türkçe',off:tr('Kapalı')})[read('kuki_sub_lang44')||'auto'];}
function subtitleLanguages(){var opts=[['auto','Otomatik'],['en','English'],['de','Deutsch'],['fr','Français'],['tr','Türkçe'],['off','Kapalı']],a=[];for(var i=0;i<opts.length;i++){(function(p){a.push([p[1],function(){save('kuki_sub_lang44',p[0]);say('subtitle-label',subtitleName());applySubtitleLanguage();}]);})(opts[i]);}showOptions('Altyazı Dili',a);}
function applySubtitleLanguage(){var w=read('kuki_sub_lang44')||'auto',v=el('movie-video'),i,t;if(w==='auto')return;try{if(playerHls&&playerHls.subtitleTracks){var list=playerHls.subtitleTracks,index=-1;for(i=0;i<list.length;i++)if(String(list[i].lang||'').toLowerCase().indexOf(w)===0)index=i;playerHls.subtitleTrack=index;playerHls.subtitleDisplay=index>=0;}if(v.textTracks){for(i=0;i<v.textTracks.length;i++){t=v.textTracks[i];if(t.kind==='subtitles'||t.kind==='captions')t.mode=w!=='off'&&String(t.language||'').toLowerCase().indexOf(w)===0?'showing':'disabled';}}}catch(e){}}
function subtitleSettings(){showOptions('Altyazı Ayarları',[['Boyut',function(){subChoice('Boyut','size',[['Küçük','24'],['Normal','34'],['Büyük','46']]);}],['Renk',function(){subChoice('Renk','color',[['Beyaz','#ffffff'],['Sarı','#ffdf00'],['Yeşil','#46ee66'],['Mavi','#45cfff'],['Kırmızı','#ff4545']]);}],['Stil',function(){subChoice('Stil','style',[['Normal','normal'],['Kenarlıklı','outline'],['Gölgeli','shadow'],['Siyah arka plan','background']]);}]],true);}
function subChoice(title,key,values){var a=[];for(var i=0;i<values.length;i++){(function(p){a.push([p[0],function(){save('kuki_sub_'+key+'44',p[1]);applySubtitleStyle();subtitleSettings();}]);})(values[i]);}showOptions(title,a,true);}
function applySubtitleStyle(){var size=read('kuki_sub_size44')||'34',color=read('kuki_sub_color44')||'#ffffff',style=read('kuki_sub_style44')||'normal';if(!/^(24|34|46)$/.test(size))size='34';if(!/^#[a-f0-9]{6}$/i.test(color))color='#ffffff';var shadow=style==='outline'?'1px 1px 2px black,-1px -1px 2px black':style==='shadow'?'2px 2px 4px black':'none',bg=style==='background'?'#000':'transparent';var rule='color:'+color+';font-size:'+size+'px;background:'+bg+';text-shadow:'+shadow+';';el('cue-style').textContent='video::cue{'+rule+'}#sub-preview{'+rule+'}';}
function episodeList46(){var a=[],keys=Object.keys(seriesEpisodes||{}).sort(function(x,y){return Number(x)-Number(y);});for(var i=0;i<keys.length;i++){var eps=seriesEpisodes[keys[i]]||[];for(var k=0;k<eps.length;k++)a.push({item:eps[k],season:keys[i],number:eps[k].episode_num||k+1});}return a;}
function episodeInfo46(x){var a=episodeList46();for(var i=0;i<a.length;i++)if(String(a[i].item.id)===String(x.id))return a[i];return null;}
function playTitle46(type,x){if(type!=='series'||!selected)return titleOf(x);var p=episodeInfo46(x);return titleOf(selected)+(p?' | '+tr('SEZON')+' '+p.season+' • '+tr('Bölüm')+' '+p.number:' | '+titleOf(x).replace(titleOf(selected),'').replace(/^\s*[|–-]\s*/,''));}
function neighborEpisode46(dir){if(!playItem||playKind!=='series')return null;var a=episodeList46();for(var i=0;i<a.length;i++)if(String(a[i].item.id)===String(playItem.id))return a[i+dir]||null;return null;}
function cancelNext(restore){if(nextTimer){clearInterval(nextTimer);nextTimer=null;}nextItem=null;var was=nextOpen;nextOpen=false;if(el('next46'))el('next46').className='hidden';if(restore&&was&&screen==='play-screen'){showVodControls();focusSafe(el('play-toggle'));}}
function launchNext46(){var n=nextItem;cancelNext(false);if(n&&screen==='play-screen'){showVodControls();focusSafe(el('play-toggle'));chosenSeason=n.season;episode=n.item;startVOD('series',n.item);}}
function showNext46(){var n=neighborEpisode46(1);if(!n||nextOpen)return;if(trackPanelOpen)closeVodTrackChoices();if(modalOpen)closeOptions();hideVodControls();nextItem=n;nextOpen=true;el('next46').className='';say('next-name',playTitle46('series',n.item));var left=10;say('next-seconds',left);focusSafe(el('next-now'));nextTimer=setInterval(function(){if(screen!=='play-screen'||!nextOpen){cancelNext(false);return;}left--;say('next-seconds',left);if(left<=0)launchNext46();},1000);}
function changeEpisode(direction){var n=neighborEpisode46(direction);if(n){saveProgress(true);chosenSeason=n.season;episode=n.item;startVOD('series',n.item);}}
function boot(){translateStatic();installHandlers();say('parent-label',parentActive()?'Açık':'Kapalı');applySubtitleStyle();say('subtitle-label',subtitleName());device=loadDevice();var demo=false;try{demo=window.sessionStorage.getItem('kuki_foxxum_demo_v43')==='1';}catch(e){}if(demo){enterDemo();return;}rememberDevice(function(){idChecked=true;if(device){switchTo('pair');say('pair-code','------');beginPair();}else{switchTo('legal');el('legal-text').focus();legalUpdate();}});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})(window,document);
