# Lessogro v42 — Eksiksiz değişen dosyalar

v41 dosyalarının üzerine aşağıdaki dosyaları bütünüyle aktarın. İki yeni CSS dosyası eklenir. **mascot-owl.png** ZIP içindeki yeni görselle değiştirilmelidir; PNG kod bloğu değildir. Kaynak/economy ve puan backend dosyaları değişmez.

## index.html

```html
<!DOCTYPE html>
<html lang="tr" data-theme="dark" data-effects="off">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, interactive-widget=resizes-content">
    <title>Lessogro</title>

    <!-- PWA: ana ekrana ekle → adres çubuğu olmadan tam ekran uygulama -->
    <link rel="manifest" href="manifest.json">
    <meta name="theme-color" content="#000000">
    <script src="storage.js"></script>
    <script src="preferences.js"></script>
    <meta name="application-name" content="Lessogro">
    <meta name="mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-capable" content="yes">
    <meta name="apple-mobile-web-app-title" content="Lessogro">
    <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
    <meta name="format-detection" content="telephone=no">
    <link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
    <link rel="apple-touch-icon" href="apple-touch-icon.png">
    <link rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png">
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="cloze.css">
    <link rel="stylesheet" href="league.css">
    <link rel="stylesheet" href="responsive.css">
    <link rel="stylesheet" href="media.css">
    <link rel="stylesheet" href="password-reset.css">
    <link rel="stylesheet" href="preferences.css">
    <link rel="stylesheet" href="learning-path.css">
    <link rel="stylesheet" href="ink.css">
    <link rel="stylesheet" href="test-layout.css">
    <link rel="stylesheet" href="course-search.css">
    <link rel="stylesheet" href="path-screen.css">
    <link rel="stylesheet" href="learning-screen-v42.css">
    <link rel="stylesheet" href="mobile-ui-v42.css">
    <link rel="modulepreload" href="image-loader.js">
    <link rel="preconnect" href="https://upload.wikimedia.org">
    <link rel="preconnect" href="https://thumb.wikimedia.org">
    <link rel="preconnect" href="https://commons.wikimedia.org" crossorigin>
    <link rel="preconnect" href="https://images.unsplash.com">
</head>
<body>

    <div id="setup-page" class="setup-overlay">
        <div class="setup-box">
            <div class="setup-logo">Lessogro</div>
            <h2 id="auth-title">Kayıt Ol</h2>
            <p id="auth-desc">Öğrenme serüvenine katılmak için bir hesap oluştur.</p>
            
            <div class="input-wrapper" id="auth-username-field">
                <span class="at-symbol">@</span>
                <input type="text" id="setup-username" placeholder="kullanici_adi" autocomplete="off">
            </div>
            <div class="input-wrapper">
                <span class="at-symbol">✉</span>
                <input type="email" id="setup-email" placeholder="E-posta adresin" autocomplete="email" aria-label="E-posta adresin">
            </div>
            
            <div class="input-wrapper">
                <span class="at-symbol" data-ico="lock" data-size="16"></span>
                <input type="password" id="setup-password" placeholder="Şifreniz (en az 8 karakter)" autocomplete="new-password">
            </div>
            
            <button onclick="handleAuth()" class="setup-btn" id="auth-btn">Kayıt Ol</button>
            <button type="button" id="auth-forgot" class="pw-forgot text-sm text-amber-500 hover:text-amber-400" aria-haspopup="dialog" aria-controls="forgot-password-modal" hidden>Şifremi Unuttum?</button>
            <button type="button" id="auth-guest" class="auth-guest" onclick="continueAsGuest()">Misafir olarak devam et</button>
            <p class="auth-switch" onclick="toggleAuthMode()">Zaten hesabın var mı? <b>Giriş Yap</b></p>
        </div>
    </div>

    <!-- Toast Bildirimi (Paylaşım vb. için) -->
    <div id="toast" class="toast"></div>

    <!-- v29: Tailwind sınıfları + mevcut projeye özel password-reset.css. -->
    <dialog id="forgot-password-modal" class="pw-dialog rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-100 shadow-2xl" aria-labelledby="forgot-password-title" aria-describedby="forgot-password-desc">
        <form id="forgot-password-form" class="pw-panel p-6 sm:p-8">
            <div class="pw-heading flex items-start justify-between gap-4">
                <div>
                    <span class="pw-eyebrow text-xs font-semibold uppercase tracking-widest text-amber-500">LESSOGRO</span>
                    <h2 id="forgot-password-title" class="pw-title mt-2 text-xl font-semibold">Şifremi Unuttum</h2>
                </div>
                <button type="button" class="pw-close rounded-xl text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="request" aria-label="Şifre sıfırlama penceresini kapat">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
                </button>
            </div>
            <p id="forgot-password-desc" class="pw-description mt-3 text-sm leading-relaxed text-zinc-400">Hesabına bağlı e-posta adresini yaz. Yeni şifreni belirlemek için sana bir bağlantı gönderelim.</p>
            <label for="forgot-password-email" class="pw-label mt-6 block text-sm font-medium">E-posta adresi</label>
            <input id="forgot-password-email" name="email" type="email" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="ornek@eposta.com" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" required aria-describedby="forgot-password-status">
            <p id="forgot-password-status" class="pw-status mt-4 text-sm" role="status" aria-live="polite" aria-atomic="true"></p>
            <button id="forgot-password-submit" type="submit" class="pw-primary mt-5 w-full rounded-xl bg-amber-500 px-4 py-3 font-semibold text-zinc-950 hover:bg-amber-600 disabled:cursor-wait disabled:opacity-60">Bağlantıyı Gönder</button>
            <button type="button" class="pw-secondary mt-3 w-full rounded-xl px-4 py-3 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="request">Girişe Dön</button>
        </form>
    </dialog>

    <dialog id="new-password-modal" class="pw-dialog rounded-2xl border border-zinc-800 bg-zinc-900 text-zinc-100 shadow-2xl" aria-labelledby="new-password-title" aria-describedby="new-password-desc">
        <form id="new-password-form" class="pw-panel p-6 sm:p-8">
            <div class="pw-heading flex items-start justify-between gap-4">
                <div>
                    <span class="pw-eyebrow text-xs font-semibold uppercase tracking-widest text-amber-500">HESAP GÜVENLİĞİ</span>
                    <h2 id="new-password-title" class="pw-title mt-2 text-xl font-semibold">Yeni Şifre Belirle</h2>
                </div>
                <button type="button" class="pw-close rounded-xl text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="recovery" aria-label="Yeni şifre penceresini kapat">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>
                </button>
            </div>
            <p id="new-password-desc" class="pw-description mt-3 text-sm leading-relaxed text-zinc-400">Hesabın için yeni bir şifre seç. En az 6 karakter kullanmalısın.</p>
            <label for="new-password-input" class="pw-label mt-6 block text-sm font-medium">Yeni şifre</label>
            <input id="new-password-input" name="password" type="password" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="En az 6 karakter" autocomplete="new-password" minlength="6" required aria-describedby="new-password-status">
            <label for="new-password-confirm" class="pw-label mt-4 block text-sm font-medium">Yeni şifre (tekrar)</label>
            <input id="new-password-confirm" name="passwordConfirm" type="password" class="pw-input mt-2 w-full rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-3 text-base text-white outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20" placeholder="Yeni şifreni tekrar yaz" autocomplete="new-password" minlength="6" required aria-describedby="new-password-status">
            <p id="new-password-status" class="pw-status mt-4 text-sm" role="status" aria-live="polite" aria-atomic="true"></p>
            <button id="new-password-submit" type="submit" class="pw-primary mt-5 w-full rounded-xl bg-amber-500 px-4 py-3 font-semibold text-zinc-950 hover:bg-amber-600 disabled:cursor-wait disabled:opacity-60">Şifreyi Güncelle</button>
            <button type="button" class="pw-secondary mt-3 w-full rounded-xl px-4 py-3 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-white" data-pw-close="recovery">Şimdi değil</button>
        </form>
    </dialog>
    <div id="password-reset-toast" class="pw-toast rounded-2xl border border-amber-500/30 bg-zinc-900 text-zinc-100" role="status" aria-live="polite" aria-atomic="true" hidden></div>

    <div class="app-container">
        
        <div id="top-controls" class="top-controls">
            <div class="top-header-row">
                <div class="brand-group">
                    <div class="logo">Lessogro</div>
                    <!-- AŞAMA 2: Günlük Seri Rozeti -->
                    <div class="streak-badge" id="streak-badge" onclick="showStreakInfo()">
                        <span class="streak-ico" data-ico="flame" data-size="16"></span><span id="streak-count">1</span>
                    </div>
                </div>
            </div>

            <!-- v37: yalnız seçili ders; diğer dersler arama alanında. -->
            <div class="category-filter-bar" id="category-filter-bar">
                <button type="button" id="selected-course-chip" class="filter-chip active" data-course="all" aria-haspopup="dialog" aria-controls="course-search-dialog" aria-expanded="false">
                    <span id="selected-course-label">Tümü</span>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                </button>
            </div>
        </div>

        <!-- Ana sayfa yenileme göstergesi -->
        <div id="refresh-indicator" class="refresh-indicator" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22" stroke="white" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a9 9 0 1 1-6.2-8.56"></path><polyline points="21 3 21 9 15 9"></polyline></svg>
        </div>

        <div id="reels-page" class="page active">
            <div class="reels-container" id="reels-container"></div>
        </div>

        <div id="add-page" class="page">
            <div class="page-title">İçerik Stüdyosu</div>
            <div class="locked-state">
                <div class="lock-icon-wrapper">
                    <svg viewBox="0 0 24 24" width="32" height="32" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
                </div>
                <h3>Onaylı İçerik Üreticisi Değilsiniz</h3>
                <p>Platformdaki eğitim ve içerik kalitesini korumak adına, şu an sadece onaylı hesaplar gönderi paylaşabilir.</p>
                <p id="studio-access-status" role="status" aria-live="polite" hidden></p>
                <button id="studio-retry" type="button" class="apply-btn" onclick="applyStudioAccess()" hidden>Yeniden dene</button>
                <button class="apply-btn" onclick="alert('İçerik üreticisi başvuru sistemi çok yakında aktif edilecektir. Anlayışınız için teşekkürler!')">Üretici Başvurusu Yap</button>
            </div>

            <form id="add-note-form" class="add-form" style="display: none;">
                <div class="input-group">
                    <label>Dersin Adı</label>
                    <input type="text" id="add-course" placeholder="Örn: Coğrafya" required autocomplete="off">
                </div>
                <div class="input-group">
                    <label>Not İçeriği</label>
                    <textarea id="add-text" placeholder="Bilinmesi gereken önemli detay..." required></textarea>
                </div>
                <div class="input-group">
                    <label>Arka Plan Görseli</label>
                    <button type="button" class="upload-btn" onclick="document.getElementById('upload-bg').click()">Galeriden Seç</button>
                    <input type="file" id="upload-bg" accept="image/*" style="display: none;">
                    <div id="bg-preview" class="file-preview"></div>
                </div>
                <div class="input-group">
                    <label>Müzik (İsteğe Bağlı)</label>
                    <button type="button" class="upload-btn" onclick="document.getElementById('upload-audio').click()">Ses Dosyası Yükle</button>
                    <input type="file" id="upload-audio" accept="audio/*" style="display: none;">
                    <div id="audio-preview" class="file-preview"></div>
                </div>
                <button type="submit" class="submit-btn">Paylaş</button>
            </form>
        </div>

        <div id="profile-page" class="page">
            <div class="profile-header">
                <button type="button" class="settings-btn" onclick="openSettings()" aria-label="Ayarları aç" aria-haspopup="dialog" aria-controls="settings-modal">
                    <svg viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </button>

                <div class="profile-pic-wrapper" onclick="document.getElementById('pp-upload').click()">
                    <img id="profile-image" src="" alt="PP" style="display: none;">
                    <div id="profile-placeholder" class="profile-pic">
                        <svg viewBox="0 0 24 24" width="40" height="40" stroke="#666" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
                    </div>
                    <div class="edit-badge">
                        <svg viewBox="0 0 24 24" width="14" height="14" stroke="white" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                    </div>
                </div>
                <input type="file" id="pp-upload" accept="image/*" style="display: none;">
                
                <h2 id="display-username">@kullanici</h2>
                <div class="profile-stats">
                    <div class="stat"><strong id="stat-posts">0</strong><span>Gönderi</span></div>
                    <div class="stat"><strong id="stat-likes">0</strong><span>Beğeni</span></div>
                    <div class="stat"><strong id="stat-saves">0</strong><span>Kaydedilen</span></div>
                    <!-- AŞAMA 2: Profil Seri Göstergesi -->
                    <div class="stat"><strong id="stat-streak"><span data-ico="flame" data-size="20"></span><span>1</span></strong><span>Seri</span></div>
                    <div class="stat"><strong id="stat-quiz">—</strong><span>Test</span></div>
                </div>
            </div>
            
            <div class="profile-tabs" role="tablist" aria-label="Profil içerikleri">
                <button type="button" id="profile-my-posts-tab" class="tab-btn active" role="tab" aria-label="Gönderiler" aria-controls="my-posts-tab" aria-selected="true" onclick="switchProfileTab('my-posts-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><rect x="3" y="3" width="7" height="7"></rect><rect x="14" y="3" width="7" height="7"></rect><rect x="14" y="14" width="7" height="7"></rect><rect x="3" y="14" width="7" height="7"></rect></svg></button>
                <button type="button" id="profile-liked-tab" class="tab-btn" role="tab" aria-label="Beğenilenler" aria-controls="liked-tab" aria-selected="false" onclick="switchProfileTab('liked-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></button>
                <button type="button" id="profile-saved-tab" class="tab-btn" role="tab" aria-label="Kaydedilenler" aria-controls="saved-tab" aria-selected="false" onclick="switchProfileTab('saved-tab', this)"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg></button>
            </div>

            <div id="my-posts-tab" role="tabpanel" aria-labelledby="profile-my-posts-tab" class="profile-content active"></div>
            <div id="liked-tab" role="tabpanel" aria-labelledby="profile-liked-tab" class="profile-content"></div>
            <div id="saved-tab" role="tabpanel" aria-labelledby="profile-saved-tab" class="profile-content"></div>
        </div>

        <div id="single-note-modal" class="full-screen-modal">
            <div class="modal-header-controls">
                <button class="back-btn" onclick="closeSingleNote()"><svg viewBox="0 0 24 24" width="24" height="24" stroke="white" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg></button>
                <div id="modal-delete-container"></div>
            </div>
            <div id="single-note-container" class="reel-item" style="padding-bottom:0;"></div>
        </div>

        <div id="comments-modal" class="comments-modal">
            <div class="comments-header">
                <h3>Yorumlar</h3>
                <button onclick="closeComments()" aria-label="Kapat"><span data-ico="close" data-size="22"></span></button>
            </div>
            <div id="comments-list" class="comments-list"></div>
            <div class="comment-input-area">
                <input type="text" id="comment-input" placeholder="Bir yorum ekle..." autocomplete="off">
                <button onclick="postComment()">Paylaş</button>
            </div>
        </div>

        <div id="settings-modal" class="settings-modal" role="dialog" aria-modal="true" aria-labelledby="settings-title" tabindex="-1">
            <div class="settings-header">
                <h3 id="settings-title">Ayarlar</h3>
                <button onclick="closeSettings()" aria-label="Kapat"><span data-ico="close" data-size="22"></span></button>
            </div>
            <div class="settings-content">
                <section class="preferences-panel rounded-2xl border border-zinc-800 bg-zinc-950 p-5" aria-labelledby="preferences-title">
                    <h4 id="preferences-title" class="preferences-heading text-base font-semibold">Görünüm ve performans</h4>
                    <p class="preferences-description mt-2 text-sm text-zinc-400">Lessogro’yu sana uygun şekilde kullan.</p>
                    <fieldset class="preference-group mt-5">
                        <legend class="preference-label text-sm font-medium">Tema</legend>
                        <div class="theme-options mt-2 grid grid-cols-2 gap-3">
                            <button type="button" id="pref-theme-dark" class="theme-option rounded-xl border px-4 py-3" aria-pressed="true">
                                <span class="theme-swatch theme-swatch-dark" aria-hidden="true"></span><span>Siyah</span>
                            </button>
                            <button type="button" id="pref-theme-light" class="theme-option rounded-xl border px-4 py-3" aria-pressed="false">
                                <span class="theme-swatch theme-swatch-light" aria-hidden="true"></span><span>Açık</span>
                            </button>
                        </div>
                    </fieldset>
                    <div class="preference-effects-row mt-5 flex items-center justify-between gap-4">
                        <div>
                            <span id="pref-effects-label" class="preference-label text-sm font-medium">Performans modu</span>
                            <p id="pref-effects-description" class="preferences-description mt-2 text-sm text-zinc-400">Ses efektleri kapalı. Müzik tercihin ayrı tutulur.</p>
                        </div>
                        <button type="button" id="pref-effects-toggle" class="preference-switch rounded-full" role="switch" aria-checked="true" aria-labelledby="pref-effects-label" aria-describedby="pref-effects-description">
                            <span class="preference-switch-thumb" aria-hidden="true"></span>
                        </button>
                    </div>
                    <p id="preferences-status" class="preference-status mt-4 text-xs text-zinc-400" role="status" aria-live="polite" aria-atomic="true"></p>
                </section>
                <button class="settings-option" id="install-option" onclick="installApp()" style="display:none;">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"></path><polyline points="7 10 12 15 17 10"></polyline><path d="M5 21h14"></path></svg>
                    Ana Ekrana Ekle (Uygulamayı Yükle)
                </button>
                <button class="settings-option text-danger" onclick="logout()">
                    <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
                    Hesaptan Çıkış Yap
                </button>
            </div>
        </div>

        <div id="install-banner" class="install-banner" role="region" aria-label="Uygulamayı yükle">
            <img src="icon-192.png" alt="" width="40" height="40">
            <span id="install-banner-text">Ana ekrana ekle, tam ekran kullan</span>
            <button id="install-banner-btn" onclick="installApp()">Yükle</button>
            <button class="install-x" aria-label="Kapat" onclick="dismissInstallBanner()"><span data-ico="close" data-size="16"></span></button>
        </div>

        <nav class="bottom-nav" aria-label="Ana gezinme">
            <button type="button" class="nav-btn active" id="nav-reels" aria-current="page" aria-label="Ana sayfa (yenile)" onclick="onHomeTap()"><span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg></span><span class="nav-label">Ana sayfa</span></button>
            <button type="button" class="nav-btn" id="nav-add" aria-label="İçerik ekle" onclick="switchTab('add')"><span class="nav-icon" aria-hidden="true"><div class="add-icon-wrapper"><svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg></div></span><span class="nav-label">Ekle</span></button>
            <button type="button" class="nav-btn" id="nav-profile" aria-label="Profil" onclick="switchTab('profile')"><span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></span><span class="nav-label">Profil</span></button>
        </nav>

    </div>

    <script src="viewport.js"></script>
    <script src="icons.js"></script>
    <script src="config.js"></script>
    <script id="supabase-sdk" async src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script src="leaderboard-reader.js"></script>
    <script src="supabase.js"></script>
    <script src="studio-service.js"></script>
    <script src="backend-league.js"></script>
    <script src="facts.js"></script>
    <script src="extra-facts-science.js"></script>
    <script src="extra-facts-social.js"></script>
    <script src="extra-facts-humanities.js"></script>
    <script src="extra-facts-english.js"></script>
    <script src="content-engine.js"></script>
    <script src="practice-engine.js"></script>
    <script src="learning-path.js"></script>
    <script src="test-scores.js"></script>
    <script src="ink-engine.js"></script>
    <script src="media-catalog.js"></script>
    <script src="media-sources.js"></script>
    <script src="fallback-scenes.js"></script>
    <script src="fallback-visuals.js"></script>
    <script src="media-engine.js"></script>
    <script src="photos.js"></script>
    <script src="audio-dna.js"></script>
    <script src="app.js"></script>
    <script src="league.js"></script>
    <script src="cloze.js"></script>
    <script src="course-search.js"></script>
    <script type="module" src="password-reset.js"></script>
</body>
</html>
```

## app.js

```javascript
/* Lessogro v40 — Supabase onaylı İçerik Stüdyosu; mevcut akış ve testler korunur.
   HTML'deki mevcut onclick isimleri korunmuştur. */

// ---------- Yardımcılar ----------
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (k, fb) => { try { const v = JSON.parse(StudyStorage.getItem(k)); return v == null ? fb : v; } catch { return fb; } };
// Açılış, seri ve arka plan kayıtları kullanıcıya depolama hatası yağdırmaz.
const store = (k, v) => StudyStorage.setItem(k, JSON.stringify(v));
const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };

function showToast(msg, icon) {
    const t = $('toast');
    if (!t) return;
    t.textContent = '';
    if (icon && window.Ico) { const w = document.createElement('span'); w.className = 'toast-ico'; w.innerHTML = Ico.html(icon, 16); t.appendChild(w); }
    t.appendChild(document.createTextNode(msg));
    t.setAttribute('aria-live', 'polite');
    t.classList.add('active');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => t.classList.remove('active'), 2600);
}

// Basit onay penceresi (alert/confirm yerine)
function askConfirm(title, msg, onYes) {
    const wrap = document.createElement('div');
    wrap.className = 'ask-overlay';
    wrap.innerHTML = `<div class="ask-box" role="dialog" aria-modal="true">
        <h4>${esc(title)}</h4><p>${esc(msg)}</p>
        <div class="ask-actions">
            <button class="ask-no">Vazgeç</button>
            <button class="ask-yes">Evet</button>
        </div></div>`;
    document.body.appendChild(wrap);
    requestAnimationFrame(() => wrap.classList.add('active'));
    const close = () => { wrap.classList.remove('active'); setTimeout(() => wrap.remove(), 200); };
    wrap.querySelector('.ask-no').onclick = close;
    wrap.querySelector('.ask-yes').onclick = () => { close(); onYes(); };
    wrap.addEventListener('click', e => { if (e.target === wrap) close(); });
}

// ---------- GÖRSEL MOTORU ----------
// Konuya özel Wikimedia/Unsplash kaynakları; kullanıcı fotoğrafları da korunur.
const POOL_ALIAS = { "Uzay": "Astronomi" };
const GRADIENTS = {
    "Tarih":      "linear-gradient(135deg, #2a1b14 0%, #0a0503 100%)",
    "Coğrafya":   "linear-gradient(135deg, #10252b 0%, #030a0d 100%)",
    "Astronomi":  "linear-gradient(135deg, #0d0826 0%, #010008 100%)",
    "Uzay":       "linear-gradient(135deg, #0d0826 0%, #010008 100%)",
    "Biyoloji":   "linear-gradient(135deg, #082415 0%, #010d06 100%)",
    "Sanat":      "linear-gradient(135deg, #2b1124 0%, #0c0209 100%)",
    "Edebiyat":   "linear-gradient(135deg, #241c14 0%, #0a0704 100%)",
    "İngilizce":  "linear-gradient(135deg, #183c4d 0%, #061420 100%)",
    "Psikoloji":  "linear-gradient(135deg, #181928 0%, #05060d 100%)",
    "Felsefe":    "linear-gradient(135deg, #1a1420 0%, #060309 100%)",
    "Fizik":      "linear-gradient(135deg, #0a1a2b 0%, #02060d 100%)",
    "Kimya":      "linear-gradient(135deg, #0a2420 0%, #020d0b 100%)",
    "Matematik":  "linear-gradient(135deg, #141a2b 0%, #04060d 100%)",
    "Tıp":        "linear-gradient(135deg, #0d2233 0%, #02080d 100%)",
    "Müzik":      "linear-gradient(135deg, #22132b 0%, #08030c 100%)",
    "Vatandaşlık":"linear-gradient(135deg, #1d1410 0%, #070403 100%)",
    "Müzecilik":  "linear-gradient(135deg, #1f1a10 0%, #080603 100%)",
    "Teknoloji":  "linear-gradient(135deg, #101c26 0%, #03070a 100%)",
    "Mimari":     "linear-gradient(135deg, #1b1b1b 0%, #060606 100%)",
    "Genel":      "linear-gradient(135deg, #161616 0%, #080808 100%)"
};
const gradientFor = course => GRADIENTS[course] || GRADIENTS[POOL_ALIAS[course]] || GRADIENTS["Genel"];
function attachImageFallback(imgEl, note) {
    StudyPhotos.mount(imgEl,note,{
        lazy:imgEl.loading!=='eager',quiz:!!note.isQuiz,
        credit:imgEl.closest('.reel-item').querySelector('.photo-credit')
    });
}

// ---------- MÜZİK ----------
// Parçalar tarayıcıda (Web Audio) üretilir: internet adresi yok, telif sorunu yok, çevrimdışı çalışır.
// İlk 15 parça eski sürümle AYNI SIRADA kalır (kullanıcı gönderilerindeki musicIndex bozulmasın);
// yeni parçalar sona eklenir. Toplam 55 parça.
const SCALES = {
    major:  [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10],
    lydian: [0, 2, 4, 6, 7, 9, 11], mixo:  [0, 2, 4, 5, 7, 9, 10], phryg:  [0, 1, 3, 5, 7, 8, 10]
};
const SYNTH_ARTIST = 'Lessogro Stüdyo', SYNTH_LICENSE = 'Özgün (üretken)';
const MUSIC_LIBRARY = [
    { mood: 'calm',    style: 'pad',   title: 'Sabah Işığı',      root: 48, scale: 'major',  bpm: 68, prog: [0, 4, 5, 3], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Eski Kütüphane',   root: 50, scale: 'dorian', bpm: 62, prog: [0, 3, 0, 4], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Yağmurlu Pencere', root: 45, scale: 'minor',  bpm: 58, prog: [0, 5, 3, 4], crackle: true },
    { mood: 'calm',    style: 'pad',   title: 'Müze Salonu',      root: 53, scale: 'lydian', bpm: 66, prog: [0, 1, 0, 4], crackle: true },
    { mood: 'ambient', style: 'drone', title: 'Yıldız Tozu',      root: 43, scale: 'lydian', bpm: 50, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Derin Uzay',       root: 38, scale: 'minor',  bpm: 46, prog: [0, 5, 2, 6] },
    { mood: 'ambient', style: 'drone', title: 'Kutup Işıkları',   root: 40, scale: 'dorian', bpm: 54, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Kristal Mağara',   root: 47, scale: 'mixo',   bpm: 52, prog: [0, 6, 3, 4] },
    { mood: 'lofi',    style: 'lofi',  title: 'Gece Çalışması',   root: 48, scale: 'minor',  bpm: 78, prog: [0, 5, 2, 6], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Kahve Molası',     root: 50, scale: 'dorian', bpm: 84, prog: [0, 3, 6, 3], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Ders Arası',       root: 53, scale: 'major',  bpm: 88, prog: [0, 5, 3, 4], crackle: true },
    { mood: 'lofi',    style: 'lofi',  title: 'Son Tekrar',       root: 46, scale: 'minor',  bpm: 72, prog: [0, 3, 5, 4], crackle: true },
    { mood: 'chill',   style: 'arp',   title: 'Odak Akışı',       root: 52, scale: 'major',  bpm: 96, prog: [0, 4, 5, 3] },
    { mood: 'chill',   style: 'arp',   title: 'Sınav Öncesi',     root: 55, scale: 'mixo',   bpm: 100, prog: [0, 3, 4, 0] },
    { mood: 'chill',   style: 'arp',   title: 'Mola Zamanı',      root: 48, scale: 'lydian', bpm: 92, prog: [0, 1, 4, 3] },
    // ---- yeni parçalar ----
    { mood: 'calm', style: 'pad', title: 'Gün Batımı Pianosu', root: 53, scale: 'lydian', bpm: 70, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Çay Saati', root: 48, scale: 'mixo', bpm: 62, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Kitap Kokusu', root: 45, scale: 'mixo', bpm: 61, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Sessiz Sokak', root: 45, scale: 'lydian', bpm: 60, prog: [0, 5, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Pencere Kenarı', root: 55, scale: 'mixo', bpm: 57, prog: [0, 5, 1, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Eski Plak', root: 55, scale: 'lydian', bpm: 61, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Bahçe Sabahı', root: 45, scale: 'major', bpm: 58, prog: [0, 2, 3, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Mum Işığı', root: 55, scale: 'major', bpm: 63, prog: [0, 3, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Kar Yağarken', root: 53, scale: 'major', bpm: 66, prog: [0, 1, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'calm', style: 'pad', title: 'Akşam Çayı', root: 48, scale: 'mixo', bpm: 72, prog: [0, 3, 0, 4], wave: 'triangle', crackle: true },
    { mood: 'ambient', style: 'drone', title: 'Gece Gökyüzü', root: 38, scale: 'dorian', bpm: 44, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Nebula', root: 47, scale: 'mixo', bpm: 50, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Sonsuzluk', root: 40, scale: 'lydian', bpm: 49, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Okyanus Dibi', root: 38, scale: 'phryg', bpm: 44, prog: [0, 4, 3, 5] },
    { mood: 'ambient', style: 'drone', title: 'Uzay İstasyonu', root: 38, scale: 'phryg', bpm: 50, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Aurora', root: 38, scale: 'dorian', bpm: 45, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Zaman Akışı', root: 38, scale: 'lydian', bpm: 47, prog: [0, 5, 2, 6] },
    { mood: 'ambient', style: 'drone', title: 'Işık Yılı', root: 45, scale: 'mixo', bpm: 55, prog: [0, 6, 3, 4] },
    { mood: 'ambient', style: 'drone', title: 'Kozmik Rüzgâr', root: 40, scale: 'mixo', bpm: 53, prog: [0, 3, 4, 0] },
    { mood: 'ambient', style: 'drone', title: 'Derin Mavi', root: 43, scale: 'dorian', bpm: 45, prog: [0, 4, 3, 5] },
    { mood: 'lofi', style: 'lofi', title: 'Sabaha Karşı', root: 46, scale: 'major', bpm: 85, prog: [0, 5, 2, 6], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Tramvay Sesi', root: 46, scale: 'dorian', bpm: 75, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Yağmur ve Kahve', root: 48, scale: 'minor', bpm: 87, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Kütüphane Köşesi', root: 48, scale: 'dorian', bpm: 88, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Gece Otobüsü', root: 46, scale: 'dorian', bpm: 84, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Neon Sokak', root: 46, scale: 'mixo', bpm: 78, prog: [0, 3, 5, 4], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Pazar Tembelliği', root: 46, scale: 'major', bpm: 81, prog: [1, 4, 0, 0], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Rafta Kalan', root: 46, scale: 'dorian', bpm: 84, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Soğuk Çay', root: 53, scale: 'minor', bpm: 78, prog: [0, 3, 6, 3], wave: 'triangle', crackle: true },
    { mood: 'lofi', style: 'lofi', title: 'Metro Hattı', root: 50, scale: 'major', bpm: 82, prog: [0, 5, 2, 6], wave: 'triangle', crackle: true },
    { mood: 'chill', style: 'arp', title: 'Yeni Sayfa', root: 48, scale: 'dorian', bpm: 92, prog: [0, 4, 5, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Odak Modu', root: 48, scale: 'mixo', bpm: 97, prog: [0, 2, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Güne Başla', root: 52, scale: 'lydian', bpm: 104, prog: [0, 1, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Hafif Rüzgâr', root: 57, scale: 'dorian', bpm: 94, prog: [0, 2, 4, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Mavi Saat', root: 52, scale: 'mixo', bpm: 99, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Parlak Fikir', root: 52, scale: 'mixo', bpm: 95, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Son Düzlük', root: 57, scale: 'dorian', bpm: 92, prog: [0, 5, 3, 4], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Akış Hali', root: 48, scale: 'major', bpm: 93, prog: [0, 4, 5, 3], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Temiz Zihin', root: 55, scale: 'lydian', bpm: 102, prog: [0, 3, 4, 0], wave: 'triangle' },
    { mood: 'chill', style: 'arp', title: 'Berrak Gün', root: 55, scale: 'dorian', bpm: 105, prog: [0, 2, 4, 3], wave: 'triangle' }
].map((m, i) => Object.assign(m, { synth: true, key: 'syn' + i, seed: 7001 + i * 131, artist: SYNTH_ARTIST, license: SYNTH_LICENSE }));

// Dersin ruh hali: ana mood + yan moodlar (çeşitlilik için karışık çalınır)
const COURSE_MOOD = {
    'Tarih': ['calm', 'ambient'], 'Edebiyat': ['calm', 'lofi'], 'Felsefe': ['calm', 'ambient'], 'Sanat': ['calm', 'chill'], 'Müzecilik': ['calm', 'ambient'],
    'Astronomi': ['ambient', 'chill'], 'Uzay': ['ambient', 'chill'], 'Fizik': ['ambient', 'chill'], 'Matematik': ['chill', 'ambient'],
    'Coğrafya': ['chill', 'ambient'], 'Teknoloji': ['chill', 'lofi'], 'Mimari': ['calm', 'chill'], 'Müzik': ['calm', 'chill'],
    'Biyoloji': ['lofi', 'chill'], 'Kimya': ['lofi', 'chill'], 'Tıp': ['lofi', 'calm'], 'Psikoloji': ['lofi', 'calm'], 'Vatandaşlık': ['lofi', 'chill'],
    'İngilizce': ['chill', 'lofi']
};

// Son çalınan parçalar: aynı parça (veya son 6 parçadan biri) tekrar gelmesin.
const recentTracks = [];
const RECENT_MAX = 6;
let trackCounter = 0;
function rememberTrack(t) {
    recentTracks.push(t.key);
    while (recentTracks.length > RECENT_MAX) recentTracks.shift();
}
// Her KART için bir kez seçilir ve karta yazılır (note.trackKey). Böylece kart geri gelince aynı parça çalar,
// ama yeni bir karta geçince HER ZAMAN farklı parça seçilir.
function pickTrack(course, seed) {
    const moods = COURSE_MOOD[course] || ['chill', 'lofi'];
    // %70 ana mood, %30 yan mood
    const n = Math.abs(Number(seed) || 0) + (++trackCounter) * 7919;
    let h = Math.imul(n ^ (n >>> 5), 2654435761) >>> 0;
    h = Math.imul(h ^ (h >>> 15), 2246822519) >>> 0;
    const mood = ((h & 0xff) / 255 < 0.7) ? moods[0] : (moods[1] || moods[0]);
    let list = MUSIC_LIBRARY.filter(m => m.mood === mood && !recentTracks.includes(m.key));
    if (!list.length) list = MUSIC_LIBRARY.filter(m => !recentTracks.includes(m.key));
    if (!list.length) list = MUSIC_LIBRARY;
    const t = list[(h >>> 8) % list.length];
    rememberTrack(t);
    return t;
}

// ---------- Veri & Durum ----------
const DB_KEY = 'Lessogro_DB_v3', LIKES_KEY = 'Lessogro_Likes_v3', SAVES_KEY = 'Lessogro_Saves_v3';
const USERS_KEY = 'Lessogro_Users_v3', STREAK_KEY = 'Lessogro_Streak_v3', SESSION_KEY = 'lessogroSession';
const QUIZ_KEY = 'Lessogro_Quiz_v3';
const DATA_VERSION = (typeof FACTS_VERSION !== 'undefined' ? FACTS_VERSION : 3);
const MAX_REELS = 12;
const STREAK_GOAL = 5;

let registeredUsers = load(USERS_KEY, []);
let currentUser = StudyStorage.getItem(SESSION_KEY);
// Her hesabın beğeni / kayıt / seri / test verisi KENDİ anahtarında tutulur (anahtar::kullanici)
const userKey = k => k + '::' + currentUser;
const loadUser = (k, fb) => currentUser ? load(userKey(k), fb) : fb;
const saveUser = (k, v) => currentUser ? store(userKey(k), v) : true;
let likedNoteIds = [];
let savedNoteIds = [];
let isLoginMode = false;
let cloudNeedsUsername = false;
let currentCommentNoteId = null;
let currentCategory = window.StudyPreferences?.get().feedCourse || 'all';
let renderedNotes = {};
let uidCounter = 0;
let modalUid = null;
let cardCounter = 0;
let activeUid = null;

// ---------- Veritabanı: sürümleme + kalıcı kimlikler ----------
let defaultComments = new Map();
function buildDatabase() {
    const source = StudyBank.facts;
    const compliments = [
        "Sınavda kesin çıkar, kaydettim.", "Gerçekten harika bir bilgi.", "Bunu bilmiyordum, aydınlandım!",
        "Daha fazla içerik gelsin lütfen.", "Kpss için çok iyi not.", "Efsane bir detaymış.",
        "Hemen favorilere ekledim.", "Bugün de yeni bir şey öğrendik."
    ];
    return source.map((base, i) => ({
        id: base.id,                       // KALICI kimlik: beğeni/kayıt verisi güncellemede kaybolmaz
        contentKey: base.key, topic: base.topic, visual: base.visual, source: base.source || null,
        ...(base.language === 'en' ? { language:base.language, level:base.level, unit:base.unit,
            unitTitle:base.unitTitle, example:base.example, translation:base.translation,
            explanation:base.explanation } : {}),
        bg: base.bg, originalUrl: base.originalUrl || null, videoUrl: base.videoUrl || null,
        course: base.course,
        text: base.text,
        author: base.author,
        img: base.img || null,
        gradient: gradientFor(base.course),
        audioSeed: base.id,
        fakeLikes: ((10000 + i) * 2654435761) % 9500 + 50,   // sabit (her açılışta değişmez)
        comments: (i % 5 === 3) ? [{ user: 'user_' + ((i * 7919) % 9999), text: compliments[i % compliments.length] }] : []
    }));
}

// Hazır ders metinleri, URL'ler ve şemalar JS dosyalarında durur; localStorage'a kopyalanmaz.
// Aynı anahtardaki eski büyük kayıt küçük kayıtla değiştirilir: çift kopya/quota gerektirmez.
function compactDatabase(items) {
    const posts=items.filter(n=>n && n.id>1e11 && !n.cloudBacked);
    const comments={};
    for(const note of items) {
        // Bulut medyasını cihaz kaydında çoğaltma; cihazdaki mevcut yorumları koru.
        if(note.cloudBacked && Array.isArray(note.comments) && note.comments.length) {
            comments[note.id]=note.comments;continue;
        }
        if(!defaultComments.has(note.id) || !Array.isArray(note.comments))continue;
        if(JSON.stringify(note.comments)!==defaultComments.get(note.id))comments[note.id]=note.comments;
    }
    return {format:'user-data-v1',v:DATA_VERSION,posts,comments};
}
function loadDatabase() {
    const raw=load(DB_KEY,null),fresh=buildDatabase();
    defaultComments=new Map(fresh.map(n=>[n.id,JSON.stringify(n.comments)]));
    const old=Array.isArray(raw?.items)?raw.items:Array.isArray(raw)?raw:[];
    const compact=raw?.format==='user-data-v1';
    const posts=(compact && Array.isArray(raw.posts)?raw.posts:old.filter(n=>n && n.id>1e11));
    const comments=compact && raw.comments && typeof raw.comments==='object'?raw.comments:{};
    if(!compact)for(const note of old)if(note && Array.isArray(note.comments))comments[note.id]=note.comments;
    for(const note of fresh)if(Array.isArray(comments[note.id]))note.comments=comments[note.id];
    const merged=fresh.concat(posts);
    if(raw && !compact)store(DB_KEY,compactDatabase(merged));
    return merged;
}
let notesDatabase = loadDatabase();
const saveDB = (notify=true) => {
    const saved=store(DB_KEY,compactDatabase(notesDatabase));
    if(!saved && notify)showToast(StudyStorage.issue==='quota'
        ? 'Tarayıcının site kayıt sınırına ulaşıldı. Bu değişiklik yalnız bu oturumda tutuluyor.'
        : 'Tarayıcı kalıcı kayda izin vermiyor. Bu değişiklik yalnız bu oturumda tutuluyor.');
    return saved;
};

// ---------- Günlük seri (yerel saat dilimine göre) ----------
const dateStr = (d = new Date()) => {
    const p = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;   // UTC değil, YEREL gün
};
const newStreak = () => ({ count: 1, lastDate: '', viewed: [], day: dateStr() });
function normStreak(x) {
    const st = (x && typeof x === 'object') ? x : {};
    if (typeof st.count !== 'number') st.count = 1;
    if (typeof st.lastDate !== 'string') st.lastDate = '';
    if (!Array.isArray(st.viewed)) st.viewed = [];
    st.day = st.day || dateStr();
    return st;
}
let streak = newStreak();

function refreshStreakUI() {
    if ($('streak-count')) $('streak-count').textContent = streak.count;
    if ($('stat-streak')) $('stat-streak').innerHTML = Ico.html('flame', 20, 'ico-flame') + '<span>' + streak.count + '</span>';
}

// Sadece GERÇEKTEN görüntülenen kart sayılır (sekme/filtre değişimi saymaz)
function markCardViewed(noteId) {
    const today = dateStr();
    const yesterday = dateStr(new Date(Date.now() - 86400000));
    if (streak.day !== today) {
        streak.day = today;
        streak.viewed = [];
        if (streak.lastDate && streak.lastDate !== yesterday) streak.count = 0;  // araya gün girdi
    }
    if (streak.viewed.includes(noteId)) return;
    streak.viewed.push(noteId);

    if (streak.viewed.length >= STREAK_GOAL && streak.lastDate !== today) {
        streak.count = (streak.lastDate === yesterday) ? streak.count + 1 : 1;
        streak.lastDate = today;
        showToast(`Günlük serin arttı: ${streak.count} gün!`, 'flame');
    }
    saveUser(STREAK_KEY, streak);
    refreshStreakUI();
}

// ---------- Filtreleme / akış ----------
// Konu geçmişi StudyBank tarafından hesap bazında, yenilemeler arasında tutulur.

const matchesFeedCourse = course => currentCategory === 'all'
    || StudyBank.normalize(course) === StudyBank.normalize(currentCategory);
function getFilteredPool() {
    if (currentCategory === 'all') return notesDatabase;
    // Yalnız gerçek ders etiketi; başlık/metin üzerinden tahmin yapılmaz.
    return notesDatabase.filter(n => matchesFeedCourse(n.course || ''));
}

function nextOrderedNote(pool) {
    return StudyBank.take('feed', pool, 1, currentUser)[0];
}

function getNextNote() {
    cardCounter++;
    if (cardCounter % 6 === 0) {
        const q = nextQuizNote();
        if (q) return q;                       // seçili derse ait test yoksa normal karta devam
    }
    const pool = getFilteredPool();
    if (!pool.length) return { id: -1, isEmpty: true, course: currentCategory, gradient: gradientFor(currentCategory) };
    const note = nextOrderedNote(pool);
    note.gradient = note.gradient || gradientFor(note.course);
    return note;
}

// ---------- Quiz ----------
// Bilgi havuzundaki her konu, hızlı testte aynı kimliği taşır.
const quizPool = StudyBank.facts.filter(StudyBank.valid);
let quizQueue = [];
const newQuizStats = () => ({ correct:0, wrong:0, answered:[] });
let quizStats = newQuizStats();
let lastQuizAns = null, lastQuizCourse = null, quizTruthRun = 0;
function nextQuizNote() {
    const eligible = quizPool.filter(f => matchesFeedCourse(f.course));
    const f = StudyBank.take('feed', eligible, 1, currentUser)[0];
    if (!f) return null;
    let correct = Math.random() < .5;
    if (quizTruthRun >= 3 && correct === lastQuizAns) correct = !correct;
    const at = StudyBank.locate(f.text, f.blank);
    const wrong = f.wrong[Math.floor(Math.random() * 3)];
    const question = correct ? f.text : f.text.slice(0,at) + wrong + f.text.slice(at + f.blank.length);
    quizTruthRun = correct === lastQuizAns ? quizTruthRun + 1 : 1;
    lastQuizAns = correct; lastQuizCourse = f.course;
    return {
        id:99000 + (++uidCounter), isQuiz:true, contentKey:f.key, visual:f.visual,
        originalUrl:f.originalUrl || null, source:f.source || null,
        course:f.course, question, correct, explanation:f.text,
        gradient:gradientFor(f.course), img:null
    };
}

// ---------- Ses motoru ----------
// Üretken müzik motoru (Web Audio): FM elektrik piyano, detune'lu pad, sentetik reverb (konvolüsyon),
// kaset doygunluğu, gerçekçi lo-fi davul ve motif tabanlı melodi. Her parça 8 ölçülük bir "form" döngüsüdür.
const Synth = (function () {
    let ctx = null, master = null, fxIn = null, revSend = null, noiseBuf = null;
    let timer = null, cur = null, tb = null, step = 0, nextT = 0, rnd = null, motif = null;
    const hz = m => 440 * Math.pow(2, (m - 69) / 12);
    const mulberry = a => () => {
        a |= 0; a = a + 0x6D2B79F5 | 0;
        let t = Math.imul(a ^ a >>> 15, 1 | a);
        t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
        return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };

    // Tanh tabanlı yumuşak doygunluk (kaset sıcaklığı)
    function satCurve(amount) {
        const n = 1024, c = new Float32Array(n);
        for (let i = 0; i < n; i++) { const x = i * 2 / n - 1; c[i] = Math.tanh(x * amount) / Math.tanh(amount); }
        return c;
    }
    // Üretilmiş oda yankısı: üstel sönümlü, yüksek frekansı zamanla kararan stereo gürültü
    function makeImpulse(seconds, decay) {
        const len = Math.floor(ctx.sampleRate * seconds);
        const buf = ctx.createBuffer(2, len, ctx.sampleRate);
        for (let ch = 0; ch < 2; ch++) {
            const d = buf.getChannelData(ch);
            let lp = 0;
            for (let i = 0; i < len; i++) {
                const t = i / len;
                const env = Math.pow(1 - t, decay);
                const k = 0.15 + 0.8 * (1 - t);            // zamanla kararan ton
                lp += (Math.random() * 2 - 1 - lp) * k;
                d[i] = lp * env;
            }
        }
        return buf;
    }

    function ensure() {
        if (ctx) { if (ctx.state === 'suspended') ctx.resume().catch(() => { }); return true; }
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return false;
        try { ctx = new AC(); } catch (e) { return false; }

        master = ctx.createGain(); master.gain.value = 0.72;
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -18; comp.knee.value = 24; comp.ratio.value = 3; comp.attack.value = 0.01; comp.release.value = 0.25;
        const sat = ctx.createWaveShaper(); sat.curve = satCurve(1.6); sat.oversample = '2x';
        const tone = ctx.createBiquadFilter(); tone.type = 'highshelf'; tone.frequency.value = 6500; tone.gain.value = -5;   // kaset: tizliği yumuşat
        const lowcut = ctx.createBiquadFilter(); lowcut.type = 'highpass'; lowcut.frequency.value = 28;

        fxIn = ctx.createGain();                                   // kuru sinyal girişi
        revSend = ctx.createGain(); revSend.gain.value = 0.34;    // yankı gönderimi
        const conv = ctx.createConvolver(); conv.buffer = makeImpulse(2.6, 2.4);
        const revRet = ctx.createGain(); revRet.gain.value = 0.9;
        const dly = ctx.createDelay(1.0); dly.delayTime.value = 0.375;
        const dfb = ctx.createGain(); dfb.gain.value = 0.28;
        const dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 2200;
        const dwet = ctx.createGain(); dwet.gain.value = 0.18;

        fxIn.connect(master);
        fxIn.connect(revSend); revSend.connect(conv); conv.connect(revRet); revRet.connect(master);
        fxIn.connect(dly); dly.connect(dlp); dlp.connect(dfb); dfb.connect(dly); dlp.connect(dwet); dwet.connect(master);
        master.connect(sat); sat.connect(tone); tone.connect(lowcut); lowcut.connect(comp); comp.connect(ctx.destination);

        noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const d = noiseBuf.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        if (ctx.state === 'suspended') ctx.resume().catch(() => { });
        return true;
    }

    // --- enstrümanlar ---
    function env(g, t, a, peak, dur, floor) {
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(peak, t + a);
        g.gain.exponentialRampToValueAtTime(floor || 0.0001, t + dur);
    }
    // FM elektrik piyano (Rhodes benzeri): taşıyıcı + 14x modülatör çan sesi + hafif tremolo
    function epiano(f, t, dur, vol, bright) {
        const car = ctx.createOscillator(), mod = ctx.createOscillator();
        const mg = ctx.createGain(), g = ctx.createGain(), bell = ctx.createOscillator(), bg = ctx.createGain();
        car.type = 'sine'; car.frequency.value = f;
        mod.type = 'sine'; mod.frequency.value = f * (bright > 0.5 ? 14 : 1);
        const idx = f * (bright > 0.5 ? 0.55 : 1.4);
        mg.gain.setValueAtTime(idx, t); mg.gain.exponentialRampToValueAtTime(Math.max(1, idx * 0.04), t + dur * 0.5);
        mod.connect(mg); mg.connect(car.frequency);
        bell.type = 'sine'; bell.frequency.value = f * 4;     // tını: ince "tine"
        bg.gain.setValueAtTime(vol * 0.18, t); bg.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
        bell.connect(bg); bg.connect(g);
        env(g, t, 0.006, vol, dur);
        car.connect(g); g.connect(tb);
        car.start(t); mod.start(t); bell.start(t);
        car.stop(t + dur + 0.05); mod.stop(t + dur + 0.05); bell.stop(t + 0.4);
    }
    // Yumuşak "koro" pad: 3 detune'lu testere → LFO'lu alçak geçiren filtre
    function lushPad(f, t, dur, vol, cutoff) {
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.6;
        lp.frequency.setValueAtTime(cutoff * 0.5, t);
        lp.frequency.linearRampToValueAtTime(cutoff, t + dur * 0.5);
        lp.frequency.linearRampToValueAtTime(cutoff * 0.6, t + dur);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + Math.min(2.2, dur * 0.45));
        g.gain.linearRampToValueAtTime(0.0001, t + dur);
        lp.connect(g); g.connect(tb);
        [-9, 0, 9].forEach((dt, i) => {
            const o = ctx.createOscillator();
            o.type = i === 1 ? 'triangle' : 'sawtooth'; o.frequency.value = f; o.detune.value = dt;
            o.connect(lp); o.start(t); o.stop(t + dur + 0.05);
        });
    }
    // Yuvarlak bas (sinüs + hafif ikinci harmonik)
    function bass(f, t, dur, vol) {
        const o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
        o.type = 'sine'; o.frequency.value = f; o2.type = 'triangle'; o2.frequency.value = f * 2;
        lp.type = 'lowpass'; lp.frequency.value = 420;
        env(g, t, 0.012, vol, dur);
        o.connect(g); o2.connect(lp); lp.connect(g); g.connect(tb);
        o.start(t); o2.start(t); o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05);
    }
    // Yumuşak çalgı (flüt/celesta benzeri) melodi sesi
    function lead(f, t, dur, vol, type) {
        const o = ctx.createOscillator(), g = ctx.createGain(), lp = ctx.createBiquadFilter();
        o.type = type || 'triangle'; o.frequency.value = f;
        const vib = ctx.createOscillator(), vg = ctx.createGain();
        vib.frequency.value = 5.2; vg.gain.value = f * 0.004; vib.connect(vg); vg.connect(o.frequency);
        lp.type = 'lowpass'; lp.frequency.value = 3200;
        env(g, t, 0.03, vol, dur);
        o.connect(lp); lp.connect(g); g.connect(tb);
        o.start(t); vib.start(t); o.stop(t + dur + 0.05); vib.stop(t + dur + 0.05);
    }
    function kick(t, vol) {
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sine';
        o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.36);
        o.connect(g); g.connect(tb); o.start(t); o.stop(t + 0.4);
    }
    function snare(t, vol) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 0.8;
        const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
        src.connect(bp); bp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.2); src.stop(t + 0.22);
        const o = ctx.createOscillator(), og = ctx.createGain();       // gövde
        o.type = 'triangle'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.08);
        og.gain.setValueAtTime(vol * 0.5, t); og.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
        o.connect(og); og.connect(tb); o.start(t); o.stop(t + 0.14);
    }
    function hat(t, vol, open) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7200;
        const g = ctx.createGain(); const d = open ? 0.22 : 0.045;
        g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
        src.connect(hp); hp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.5); src.stop(t + d + 0.02);
    }
    // Kaset/vinil çıtırtısı (çok kısık, sürekli değil → doğal his)
    function crackle(t) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuf;
        const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3500;
        const g = ctx.createGain(); g.gain.setValueAtTime(0.012 + rnd() * 0.012, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.012);
        src.connect(hp); hp.connect(g); g.connect(tb); src.start(t, Math.random() * 1.8); src.stop(t + 0.02);
    }

    // --- müzik teorisi ---
    function noteOf(tr, deg) {
        const sc = SCALES[tr.scale], n = sc.length;
        return tr.root + sc[((deg % n) + n) % n] + 12 * Math.floor(deg / n);
    }
    // Çekici (tekrar eden) melodi motifi: parça başına bir kez üretilir, 4 ölçüde varyasyonla döner
    function makeMotif() {
        const len = 8, m = [];
        let d = [0, 2, 4, 1][Math.floor(rnd() * 4)];
        for (let i = 0; i < len; i++) {
            if (rnd() < 0.45) { m.push(null); continue; }       // nefes payı
            d += [-2, -1, -1, 0, 1, 1, 2][Math.floor(rnd() * 7)];
            d = Math.max(-2, Math.min(7, d));
            m.push(d);
        }
        return m;
    }

    const STEPS_PER_BAR = 16;                                   // 16'lık nota ızgarası (daha doğal ritim)
    function playStep(tr, s, t) {
        const sd = 60 / tr.bpm / 4;                              // 16'lık nota süresi
        const barDur = sd * STEPS_PER_BAR;
        const bar = Math.floor(s / STEPS_PER_BAR), bs = s % STEPS_PER_BAR;
        const ci = bar % tr.prog.length, deg = tr.prog[ci];
        const section = Math.floor(bar / tr.prog.length) % 2;    // 0: ana bölüm, 1: açılım (daha dolgun)
        const chord = [0, 2, 4, 6].map(k => noteOf(tr, deg + k));
        const r = rnd();

        // Kaset çıtırtısı + rastgele hafif zamanlama sapması (insan hissi)
        if (tr.crackle && r < 0.07) crackle(t + rnd() * sd);
        const human = (rnd() - 0.5) * sd * 0.18;

        if (tr.style === 'pad') {
            if (bs === 0) {
                chord.slice(0, 4).forEach((m, i) => lushPad(hz(m), t + i * 0.04, barDur * 1.15, 0.05, 1500));
                bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.95, 0.20);
            }
            // sakin piyano arpeji
            const pat = [0, 2, 1, 3, 2, 1, 3, 2];
            if (bs % 2 === 0 && (bs % 4 === 0 || r < 0.55)) {
                epiano(hz(chord[pat[(bs / 2) % 8]] + 12), t + human, sd * 6, 0.075, 0);
            }
            if (section === 1 && bs % 8 === 4 && motif[(bs >> 1) % 8] != null) lead(hz(noteOf(tr, deg + motif[(bs >> 1) % 8] + 7)), t, sd * 5, 0.045, 'sine');
        } else if (tr.style === 'drone') {
            if (bs === 0) {
                [noteOf(tr, deg), noteOf(tr, deg + 4), noteOf(tr, deg + 7)].forEach((m, i) => lushPad(hz(m - (i === 0 ? 12 : 0)), t + i * 0.1, barDur * 1.5, 0.045, 900 + i * 400));
                lushPad(hz(noteOf(tr, deg + 2) + 12), t + 0.3, barDur * 1.5, 0.018, 2200);
            }
            // seyrek, uzun yankılı "çan" notaları
            if (bs % 4 === 2 && r < 0.3) epiano(hz(noteOf(tr, deg + [0, 2, 4, 6, 7, 9][Math.floor(rnd() * 6)] + 14)), t, 3.4, 0.06, 1);
            if (bs === 8 && section === 1) bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.5, 0.12);
        } else if (tr.style === 'lofi') {
            const sw = (bs % 2 === 1) ? sd * 0.28 : 0;           // swing
            const tt = t + sw + human;
            // akor vuruşları: sinkoplu "Rhodes" komp
            if (bs === 0 || bs === 6 || (bs === 10 && r < 0.7) || (bs === 14 && r < 0.25)) {
                chord.forEach((m, i) => epiano(hz(m), tt + i * 0.014, sd * (bs === 0 ? 7 : 3.4), 0.062, 0));
            }
            // bas hattı
            if (bs === 0 || bs === 10 || (bs === 7 && r < 0.4)) bass(hz(noteOf(tr, deg) - 12 + (bs === 7 ? 7 : 0)), tt, sd * 4, 0.24);
            // davul: kick - snare - hat
            if (bs === 0 || bs === 10 || (bs === 7 && r < 0.3) || (bs === 14 && r < 0.2)) kick(tt, 0.3);
            if (bs === 4 || bs === 12) snare(tt, 0.15);
            if (bs % 2 === 0) hat(tt, bs % 4 === 0 ? 0.05 : 0.028, false);
            if (bs === 14 && r < 0.4) hat(tt, 0.04, true);
            // melodi motifi (2. bölümde)
            const mv = motif[(bs >> 1) % 8];
            if (bs % 2 === 0 && mv != null && (section === 1 || bar % 4 >= 2)) lead(hz(noteOf(tr, deg + mv + 7)), tt, sd * 3.2, 0.05, 'triangle');
        } else {   // arp — canlı, parlak
            const pat = [0, 1, 2, 3, 2, 1, 2, 3];
            const m = chord[pat[(bs >> 1) % 8]] + ((bs >> 1) % 8 === 4 ? 12 : 0);
            if (bs % 2 === 0) epiano(hz(m + 12), t + human, sd * 4, 0.07, 1);
            if (bs === 0) { bass(hz(noteOf(tr, deg) - 12), t, barDur * 0.45, 0.22); lushPad(hz(chord[1]), t, barDur * 1.1, 0.03, 1800); }
            if (bs === 8) bass(hz(noteOf(tr, deg + 4) - 12), t, barDur * 0.4, 0.16);
            if (bs % 8 === 0) kick(t, 0.2);
            if (bs % 4 === 2) hat(t, 0.026, false);
            if (bs === 12 && section === 1) snare(t, 0.12);
            const mv = motif[(bs >> 1) % 8];
            if (bs % 2 === 0 && mv != null && section === 1) lead(hz(noteOf(tr, deg + mv + 14)), t, sd * 3, 0.04, 'sine');
        }
    }

    function schedule() {
        if (!cur || !ctx) return;
        if (nextT < ctx.currentTime - 0.3) nextT = ctx.currentTime + 0.05;
        while (nextT < ctx.currentTime + 0.4) {
            playStep(cur, step, nextT);
            nextT += 60 / cur.bpm / 4;
            step++;
        }
    }

    function killBus(bus, fade) {
        if (!bus) return;
        const f = fade || 0.35;
        try { bus.gain.cancelScheduledValues(ctx.currentTime); bus.gain.setValueAtTime(bus.gain.value, ctx.currentTime); bus.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + f); } catch (e) { }
        setTimeout(() => { try { bus.disconnect(); } catch (e) { } }, f * 1000 + 900);
    }

    return {
        // Yeni parça: eskisi yumuşakça kaybolur (crossfade), yenisi hemen girer → her kartta müzik yenilenir.
        play(track) {
            if (!ensure()) return false;
            if (timer) { clearInterval(timer); timer = null; }
            if (tb) killBus(tb, 0.45);
            cur = track; step = 0;
            rnd = mulberry((track.seed || 1) + (track.variant || 0));
            motif = makeMotif();
            tb = ctx.createGain(); tb.gain.setValueAtTime(0.0001, ctx.currentTime);
            tb.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.9);
            tb.connect(fxIn);
            nextT = ctx.currentTime + 0.08;
            schedule();
            timer = setInterval(schedule, 40);
            return true;
        },
        stop() {
            if (timer) { clearInterval(timer); timer = null; }
            if (tb && ctx) killBus(tb, 0.25);
            tb = null; cur = null;
        },
        playing() { return !!timer; },
        _tick() { schedule(); }      // test/ön-izleme için
    };
})();

const player = new Audio();      // sadece kullanıcının yüklediği kendi ses dosyaları için
player.loop = true;
player.volume = 0.5;
player.preload = 'none';
let isMuted = !(window.StudyPreferences?.get().effects ?? false);
let currentAudioKey = '';
// Efekt tercihi yalnız ses efektlerine aittir; animasyonlar ve müzik ayrı çalışır.
window.addEventListener('lessogro:preferences-changed', event => {
    const effects = event.detail?.effects;
    if (typeof effects !== 'boolean' || isMuted === !effects) return;
    isMuted = !effects;
    window.dispatchEvent(new Event('lessogro:effects-changed'));
});

const audioIsPlaying = () => Synth.playing() || !player.paused;
function pauseAudio() { player.pause(); Synth.stop(); }
const legacyMusicEnabled = () => load('Lessogro_AudioPrefs_v1', { music:true }).music !== false;
function mainFlowAudioAllowed() {
    return !!$('reels-page')?.classList.contains('active') && !$('single-note-modal')?.classList.contains('active')
        && !window.LessogroPasswordReset?.isOpen() && !window.SupabaseLeague?.passwordRecoveryState?.()?.pending
        && (!$('setup-page') || $('setup-page').style.display === 'none');
}
function startAudio(track) {
    if (!mainFlowAudioAllowed() || !legacyMusicEnabled()) { pauseAudio(); return; }
    // v24: müzik tercihi efektlerden bağımsızdır; iki müzik motoru üst üste çalmaz.
    if (window.LessogroAudio?.managesMusic) { pauseAudio(); return; }
    if (track.synth) {
        player.pause();
        Synth.play(track);
    } else {
        Synth.stop();
        if (player.dataset.k !== track.key) { player.src = track.url; player.dataset.k = track.key; player.load(); }
        player.play().catch(() => { });
    }
}
function setAudio(track) {
    if (!track) return;
    if (track.key !== currentAudioKey) {
        currentAudioKey = track.key;
        startAudio(track);
    } else if (!audioIsPlaying()) {
        startAudio(track);
    }
}
// Kullanıcının kendi dosyası çalmazsa kartın ders parçasına dön (hata olursa hepsi aynı parçaya düşmez)
player.addEventListener('error', () => {
    if (!mainFlowAudioAllowed()) { pauseAudio(); return; }
    if (!player.dataset.k) return;
    const n = activeUid ? renderedNotes[activeUid] : null;
    if (n && !n.isQuiz) { n.customAudio = null; const t = currentTrack(n); player.dataset.k = ''; currentAudioKey = t.key; startAudio(t); }
    if (legacyMusicEnabled()) showToast('Ses dosyası çalınamadı, ders müziği açıldı.');
});

function currentTrack(note) {
    if (!note || note.isQuiz || note.isEmpty) return null;
    if (note.customAudio) return { key: 'custom:' + note.id, title: 'Kendi parçan', artist: 'Yüklenen dosya', license: 'Sana ait', url: note.customAudio };
    if (typeof note.musicIndex === 'number' && MUSIC_LIBRARY[note.musicIndex]) return MUSIC_LIBRARY[note.musicIndex];
    // Her kartın parçası ilk görüntülenişte seçilir ve o kartta saklanır (geri dönünce aynı parça);
    // yeni karta geçince daima farklı bir parça seçilir.
    if (!note._track || !MUSIC_LIBRARY.find(m => m.key === note._track.key)) note._track = pickTrack(note.course, note.audioSeed);
    return note._track;
}

function playActive() {
    if (!mainFlowAudioAllowed()) { pauseAudio(); return; }
    const note = activeUid ? renderedNotes[activeUid] : null;
    if (!note || note.isQuiz) return;
    const el = reelsContainer.querySelector('[data-id="' + activeUid + '"]');
    if (el && el.classList.contains('paused')) return;      // kullanıcı duraklattıysa çalma
    const t = currentTrack(note);
    if (t) setAudio(t);
}

function toggleMute() {
    // Eski çağıranlar korunur; efekt tercihi yalnız ayarlardan gösterilir.
    if (window.StudyPreferences) return window.StudyPreferences.setEffects(isMuted);
    isMuted = !isMuted;
    window.dispatchEvent(new Event('lessogro:effects-changed'));
}

// Ana akıştaki kartın orijinal fact kimliği ve ziyaret varyasyonu birlikte seslenir.
const soundFactsByKey = new Map(StudyBank.facts.map(fact => [fact.key, fact]));
let lastSelectedReelUid = null;
function stopFlowAudio() {
    window.LessogroAudio?.setFlowActive(false);
    pauseAudio(); currentAudioKey = ''; lastSelectedReelUid = null;
}
function selectNoteAudio(note, element, restart = false) {
    if (!mainFlowAudioAllowed()) { stopFlowAudio(); return; }
    if (!window.LessogroAudio) return;
    const fact = note?.isEmpty ? null : soundFactsByKey.get(note?.contentKey) || note;
    window.LessogroAudio.setFact(fact, { restart });
    window.LessogroAudio.setMediaPaused(!!element?.classList.contains('paused'));
    window.LessogroAudio.setFlowActive(true);
}
function selectVisibleReel() {
    if (!mainFlowAudioAllowed()) { stopFlowAudio(); return; }
    if (document.hidden) return;
    const bounds = reelsContainer.getBoundingClientRect();
    const top = Math.max(0, bounds.top), bottom = Math.min(window.innerHeight, bounds.bottom);
    if (bottom <= top) { stopFlowAudio(); return; }
    let winner = null, largest = 0, nearest = Infinity;
    const centre = (top + bottom) / 2;
    for (const element of reelsContainer.children) {
        const rect = element.getBoundingClientRect();
        const pixels = Math.max(0, Math.min(bottom, rect.bottom) - Math.max(top, rect.top));
        const distance = Math.abs((rect.top + rect.bottom) / 2 - centre);
        if (!pixels) element.classList.remove('paused');
        const tied = Math.abs(pixels - largest) < .5;
        if (pixels > largest + .5 || (pixels > 0 && tied && (distance < nearest - .5 || element.dataset.id === activeUid))) {
            winner = element; largest = pixels; nearest = distance;
        }
    }
    if (!winner) { stopFlowAudio(); return; }
    for (const element of reelsContainer.children) element.classList.toggle('active-reel', element === winner);
    const uid = winner.dataset.id, changed = uid !== lastSelectedReelUid;
    lastSelectedReelUid = uid;
    activeUid = uid;
    const note = renderedNotes[uid]; if (!note) { stopFlowAudio(); return; }
    selectNoteAudio(note, winner, changed); // Aynı kartın IO tekrarları yeni parça başlatmaz.
    if (changed) {
        if (!note.isQuiz && !note.isEmpty) markCardViewed(note.id);
        if (note.isQuiz || note.isEmpty) { pauseAudio(); currentAudioKey = ''; } else playActive();
        ensureUpcomingReels(winner);
        preloadNextImage(winner);
    }
}
function syncVisibleAudio() {
    if (mainFlowAudioAllowed()) selectVisibleReel();
    else stopFlowAudio();
}
// IO çıktısı sırasına göre birden fazla kart seçmek yerine tek görünür kazanan kullanılır.
const reelObserver = new IntersectionObserver(() => selectVisibleReel(), { threshold:[0, .25, .5, .6, .75, 1] });

// ---------- Reels ----------
const reelsContainer = $('reels-container');
reelsContainer.style.overflowAnchor = 'none';
let removedFeedReels = 0; // Sanal pencere daraltmaları yukarı kaydırma sayılmaz.

const svgHeart = filled => `<svg viewBox="0 0 24 24" width="28" height="28" fill="${filled ? '#E1306C' : 'none'}" stroke="${filled ? '#E1306C' : 'white'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
const svgBookmark = filled => `<svg viewBox="0 0 24 24" width="28" height="28" fill="${filled ? 'white' : 'none'}" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>`;
const svgComment = `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`;
const svgShare = `<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>`;

function preloadNextImage(el) {
    if(!el || document.hidden || navigator.connection?.saveData)return;
    if(window.StudyMedia?.prefetchNext) { window.StudyMedia.prefetchNext(el); return; }
    // Gelecek beş kartın hem kaynak adresi hem gerçek resmi önceden hazırlanır.
    let next=el.nextElementSibling;
    for(let count=0;next && count<5;count++,next=next.nextElementSibling)StudyPhotos.warm(next);
}

function createReelElement(note, targetContainer = reelsContainer, isModal = false) {
    if (!note) return;
    const uid = (isModal ? 'modal_' : 'id_') + (++uidCounter);
    renderedNotes[uid] = note;
    if (isModal) modalUid = uid;

    const reel = document.createElement('div');
    reel.className = 'reel-item' + (note.isQuiz ? ' quiz-reel' : '') + (note.isEmpty ? ' empty-reel' : '');
    reel.dataset.id = uid;
    reel.dataset.dbId = note.id;
    reel.style.background = note.gradient || gradientFor(note.course);
    if (isModal) reel.classList.add('active-reel');

    // --- BOŞ DERS KARTI (filtrede içerik yoksa: alakasız içerik göstermek yerine bilgilendir) ---
    if (note.isEmpty) {
        reel.innerHTML = `
            <div class="reel-overlay"></div>
            <div class="quiz-card">
                <span class="quiz-badge">${esc(note.course)}</span>
                <div class="quiz-question">Bu derste henüz içerik yok.</div>
                <p class="empty-note">Seçtiğin dersle ilişkili içerik bulunamadı. Başka bir ders veya Tümü seçeneğini seçebilirsin.</p>
                <button type="button" class="feed-empty-change">Ders Seçimini Değiştir</button>
            </div>`;
        reel.querySelector('.feed-empty-change').onclick = () => window.StudyCourseSearch?.open();
        targetContainer.appendChild(reel);
        if (!isModal) reelObserver.observe(reel);
        return;
    }

    // --- QUIZ KARTI ---
    if (note.isQuiz) {
        reel.innerHTML = `
            <img class="bg-media" alt="" loading="lazy" decoding="async" hidden>
            <div class="reel-overlay"></div>
            <div class="quiz-card">
                <span class="quiz-badge">${Ico.html('bolt', 13, 'ico-inline')} Hızlı Test · ${esc(note.course)}</span>
                <div class="quiz-question">${esc(note.question)}</div>
                <div class="quiz-options">
                    <button class="quiz-opt-btn" onclick="answerQuiz(this, '${uid}', true)">${Ico.html('checkc', 20)} Doğru</button>
                    <button class="quiz-opt-btn" onclick="answerQuiz(this, '${uid}', false)">${Ico.html('xc', 20)} Yanlış</button>
                </div>
                <div class="quiz-feedback" id="feedback_${uid}" style="display:none;"></div>
                <div class="photo-credit quiz-photo-credit"></div>
            </div>`;
        attachImageFallback(reel.querySelector('.bg-media'), note);
        targetContainer.appendChild(reel);
        if (!isModal) reelObserver.observe(reel);
        return;
    }

    // --- NORMAL BİLGİ KARTI ---
    const isLiked = likedNoteIds.includes(note.id);
    const isSaved = savedNoteIds.includes(note.id);
    const commentCount = note.comments ? note.comments.length : 0;
    const likeFn = isModal ? 'toggleModalLike' : 'toggleLike';
    const saveFn = isModal ? 'toggleModalSave' : 'toggleSave';
    const track = currentTrack(note);
    const isFirst = targetContainer === reelsContainer && targetContainer.children.length < 2;

    // Dokunma: tek dokunuş = duraklat/devam et, çift dokunuş = beğen (Instagram gibi)
    let lastTap = 0, tapTimer = null, downX = 0, downY = 0;
    reel.addEventListener('pointerdown', e => { downX = e.clientX; downY = e.clientY; });
    reel.addEventListener('pointerup', e => {
        if (e.target.closest('.actions, button, a, .media-attribution')) return;
        if (Math.hypot(e.clientX - downX, e.clientY - downY) > 12) return;   // sürükleme dokunuş sayılmaz
        const now = Date.now();
        if (now - lastTap < 300) {
            clearTimeout(tapTimer); tapTimer = null; lastTap = 0;
            if (!likedNoteIds.includes(note.id)) (isModal ? toggleModalLike : toggleLike)(null, uid);
            showBigHeart(reel);
        } else {
            lastTap = now;
            clearTimeout(tapTimer);
            tapTimer = setTimeout(() => { tapTimer = null; lastTap = 0; togglePlayback(reel, uid, isModal); }, 280);
        }
    });

    reel.innerHTML = `
        <img class="bg-media" alt="" ${isFirst || isModal ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" hidden>
        <div class="reel-overlay"></div>
        <div class="content-area">
            <div class="course-tag">${esc(note.course)}</div>
            <div class="note-content">${esc(note.text)}</div>
            <div class="music-info">${window.LessogroAudio?.managesMusic ? `${Ico.html('music', 13, 'ico-inline')} Lessogro Stüdyo – Piyano &amp; Yaylılar <span class="lic">ÖZGÜN</span>` : track ? `${Ico.html('music', 13, 'ico-inline')} ${esc(track.artist)} – ${esc(track.title)} <span class="lic">${esc(track.license)}</span>` : 'Orijinal İçerik'} · @${esc(note.author || 'lessogro')}</div>
            <div class="img-credit"><span class="photo-credit"></span>${note.source ? ` · <a href="${esc(note.source)}" target="_blank" rel="noopener noreferrer">Bilginin kaynağı</a>` : ''}</div>
        </div>
        <svg class="big-heart-animation" viewBox="0 0 24 24" width="100" height="100"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        <div class="play-indicator" aria-hidden="true">
            <svg class="ico-play" viewBox="0 0 24 24" width="40" height="40" fill="white"><path d="M8 5.14v13.72a1 1 0 0 0 1.52.85l11-6.86a1 1 0 0 0 0-1.7l-11-6.86A1 1 0 0 0 8 5.14z"></path></svg>
            <svg class="ico-pause" viewBox="0 0 24 24" width="40" height="40" fill="white"><rect x="6" y="4" width="4.5" height="16" rx="1.2"></rect><rect x="13.5" y="4" width="4.5" height="16" rx="1.2"></rect></svg>
        </div>
        <div class="actions">
            <div class="action-group">
                <button class="action-btn like-btn" aria-label="Beğen" onclick="${likeFn}(this, '${uid}')">${svgHeart(isLiked)}</button>
                <span class="action-label like-count-label">${(note.fakeLikes || 0) + (isLiked ? 1 : 0)}</span>
            </div>
            <div class="action-group">
                <button class="action-btn" aria-label="Yorumlar" onclick="openComments(${note.id})">${svgComment}</button>
                <span class="action-label comment-count-label">${commentCount}</span>
            </div>
            <div class="action-group">
                <button class="action-btn save-btn" aria-label="Kaydet" onclick="${saveFn}(this, '${uid}')">${svgBookmark(isSaved)}</button>
                <span class="action-label">Kaydet</span>
            </div>
            <div class="action-group">
                <button class="action-btn" aria-label="Paylaş" onclick="shareNote(${note.id})">${svgShare}</button>
                <span class="action-label">Paylaş</span>
            </div>
        </div>`;

    const imgEl = reel.querySelector('.bg-media');
    if (imgEl) attachImageFallback(imgEl, note);

    targetContainer.appendChild(reel);
    if (!isModal) reelObserver.observe(reel);
}

// Videoya dokununca duraklat / devam et (müzik + hareket animasyonu)
function togglePlayback(reel, uid, isModal) {
    const ind = reel.querySelector('.play-indicator');
    if (!ind) return;
    const pausing = !reel.classList.contains('paused');
    reel.classList.toggle('paused', pausing);
    if (!isModal && mainFlowAudioAllowed() && uid === activeUid) window.LessogroAudio?.setMediaPaused(pausing);
    ind.classList.remove('flash');
    if (!pausing) {                              // devam: kısa süre "duraklat" simgesi parlar
        void ind.offsetWidth;
        ind.classList.add('flash');
        setTimeout(() => ind.classList.remove('flash'), 650);
    }
    if (!isModal && uid === activeUid) {
        if (pausing) pauseAudio(); else playActive();
    }
}

let quizCombo = 0;
function quizFx(reel, ok) {
    if (!reel) return;
    const fx = document.createElement('div');
    fx.className = 'quiz-fx ' + (ok ? 'fx-ok' : 'fx-bad');
    reel.appendChild(fx);
    setTimeout(() => fx.remove(), 1100);
    reel.classList.remove('quiz-shake-ok', 'quiz-shake-bad');
    void reel.offsetWidth;
    reel.classList.add(ok ? 'quiz-shake-ok' : 'quiz-shake-bad');
    setTimeout(() => reel.classList.remove('quiz-shake-ok', 'quiz-shake-bad'), 600);
    if (ok) {                                   // konfeti
        const colors = ['#34d399', '#fbbf24', '#60a5fa', '#f472b6', '#a78bfa'];
        for (let i = 0; i < 18; i++) {
            const c = document.createElement('i');
            c.className = 'confetti';
            c.style.background = colors[i % colors.length];
            c.style.left = (50 + (Math.random() - 0.5) * 20) + '%';
            c.style.setProperty('--dx', ((Math.random() - 0.5) * 260) + 'px');
            c.style.setProperty('--dy', (-80 - Math.random() * 200) + 'px');
            c.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
            fx.appendChild(c);
        }
    }
    try { if (navigator.vibrate) navigator.vibrate(ok ? [30, 40, 30] : 120); } catch (e) { }
}

const quickScoreViews = new Map();
function renderQuickScore(result) {
    quickScoreViews.forEach((view,id)=>{if(!view.line.isConnected)quickScoreViews.delete(id);});
    const view=quickScoreViews.get(result?.clientId);
    if(!view || (result.testId && result.testId!==view.testId) || view.username!==backendLeague.getUsername())return;
    const owner=SupabaseLeague.identity()?.ownerId;
    if(result.ownerId && ((owner && owner!==result.ownerId) || (view.ownerId && view.ownerId!==result.ownerId)))return;
    if(result.saved && !result.legacy)view.line.textContent='Lig katkısı: +' + (Number(result.delta ?? result.points) || 0)
        + ' · Bu sorunun en iyi puanı: ' + Number(result.bestPoints) + '/10';
    else if(result.saved)view.line.textContent='Bu gönderim önceden kaydedilmiş; tekrar puan eklenmedi.';
    else view.line.textContent='Lig katkısı bekliyor; aynı sorudan yalnız en iyi puanındaki artış eklenir.';
}
window.addEventListener('lessogro:score-saved',event=>renderQuickScore(event.detail));
function answerQuiz(btn, uid, userChoice) {
    const note = renderedNotes[uid];
    if (!note || note.answered) return;
    note.answered = true;

    const card = btn.closest('.quiz-card');
    const reel = btn.closest('.reel-item');
    StudyPhotos.reveal(reel.querySelector('.bg-media'));
    const buttons = card.querySelectorAll('.quiz-opt-btn');
    const feedback = card.querySelector('#feedback_' + uid);
    buttons.forEach(b => { b.style.pointerEvents = 'none'; b.disabled = true; });

    const isCorrect = (userChoice === note.correct);
    if (isCorrect) {
        quizCombo++;
        btn.classList.add('correct');
        feedback.className = 'quiz-feedback success';
        feedback.innerHTML = `<b class="fb-head">${Ico.html('checkc', 18)} Tebrikler, doğru!${quizCombo >= 3 ? ' <span class="fb-combo">' + Ico.html('flame', 15) + quizCombo + ' seri</span>' : ''}</b><br>${esc(note.explanation)}`;
        quizStats.correct++;
    } else {
        quizCombo = 0;
        btn.classList.add('wrong');
        // Doğru şıkkı da göster
        buttons.forEach(b => { if (b !== btn) b.classList.add('correct-hint'); });
        feedback.className = 'quiz-feedback error';
        feedback.innerHTML = `<b class="fb-head">${Ico.html('xc', 18)} Maalesef yanlış!</b><br>${esc(note.explanation)}`;
        quizStats.wrong++;
    }
    quizFx(reel, isCorrect);
    if (typeof note.quizIndex === 'number' && !quizStats.answered.includes(note.quizIndex)) {
        quizStats.answered.push(note.quizIndex);
    }
    saveUser(QUIZ_KEY, quizStats);    // quiz sonucu hesaba özel saklanır
    feedback.style.display = 'block';
    updateQuizStatUI();
    // Aynı bilgi kartı yeniden oluşturulsa da test kimliği değişmez. Ham +10
    // formülü korunur; yalnız önceki en iyi puanı aşan katkıyı sunucu ekler.
    if(isCorrect) {
        const username=backendLeague.getUsername(), testId=StudyTestScores.forQuick(note.contentKey);
        const clientId=note.scoreClientId || (note.scoreClientId=crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2));
        const scoreLine=document.createElement('small'); scoreLine.style.display='block';
        scoreLine.textContent='Lig katkısı: sunucu onayı bekleniyor.'; feedback.append(scoreLine);
        quickScoreViews.set(clientId,{line:scoreLine,username,testId,ownerId:SupabaseLeague.identity()?.ownerId || null});
        backendLeague.saveScore(10,{username,clientId,testId}).then(renderQuickScore)
            .catch(()=>{if(scoreLine.isConnected)scoreLine.textContent='Lig katkısı bağlantı gelince hesaplanacak.';});
    }
}

async function shareNote(id) {
    const note = notesDatabase.find(n => n.id === id);
    if (!note) return;
    const text = `Bunu biliyor muydun?\n\n"${note.text}"\n\nLessogro ile keşfet:`;
    const url = (location.protocol.startsWith('http')) ? location.origin + location.pathname : '';
    const full = url ? `${text} ${url}` : text;

    if (navigator.share) {
        try { await navigator.share({ title: 'Lessogro - ' + note.course, text, url }); return; }
        catch (e) { if (e && e.name === 'AbortError') return; }
    }
    try {
        if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(full);
        else throw new Error('no clipboard');
        showToast('Özet ve bağlantı panoya kopyalandı!', 'share');
    } catch (e) {
        // pano izni olmayan ortamlarda da çalışan yedek yol
        const ta = document.createElement('textarea');
        ta.value = full; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (err) { }
        ta.remove();
        showToast(ok ? 'Özet panoya kopyalandı!' : 'Paylaşım bu tarayıcıda desteklenmiyor.', ok ? 'share' : 'info');
    }
}

// Bellek penceresi
function ensureUpcomingReels(element) {
    if (!element || element.parentNode !== reelsContainer || renderedNotes[element.dataset.id]?.isEmpty) return;
    let upcoming = 0;
    for (let next = element.nextElementSibling; next; next = next.nextElementSibling) upcoming++;
    while (upcoming < 5) { addNextReel(); upcoming++; }
}
function addNextReel() {
    createReelElement(getNextNote());
    while (reelsContainer.children.length > MAX_REELS) {
        const first = reelsContainer.firstElementChild;
        const h = first.offsetHeight;
        reelObserver.unobserve(first);
        delete renderedNotes[first.dataset.id];
        first.remove();
        removedFeedReels++;
        reelsContainer.style.scrollBehavior = 'auto';
        reelsContainer.scrollTop -= h;
        reelsContainer.style.scrollBehavior = '';
    }
}

function loadInitialReels(reshuffle = false) {
    stopFlowAudio();
    Array.from(reelsContainer.children).forEach(el => reelObserver.unobserve(el));
    Object.keys(renderedNotes).forEach(k => { if (k.startsWith('id_')) delete renderedNotes[k]; });
    reelsContainer.innerHTML = '';
    reelsContainer.style.scrollBehavior = 'auto';
    reelsContainer.scrollTop = 0;
    reelsContainer.style.scrollBehavior = '';
    removedFeedReels = 0;
    window.dispatchEvent(new Event('lessogro:feed-reset'));
    cardCounter = 0;
    quizQueue = []; lastQuizAns = null; lastQuizCourse = null; quizTruthRun = 0;
    activeUid = null;
    const initialCount = getFilteredPool().length ? 6 : 1;
    for (let i = 0; i < initialCount; i++) createReelElement(getNextNote());
    if (reelsContainer.firstElementChild) activeUid = reelsContainer.firstElementChild.dataset.id;
    playActive();
    selectVisibleReel();
}

let scrollTicking = false;
reelsContainer.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
        scrollTicking = false;
        selectVisibleReel();
    });
});

// Klavye ile gezinme (masaüstü)
document.addEventListener('keydown', e => {
    if (!document.getElementById('reels-page').classList.contains('active')) return;
    if (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
    const h = reelsContainer.clientHeight;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') { reelsContainer.scrollBy({ top: h, behavior: 'smooth' }); e.preventDefault(); }
    if (e.key === 'ArrowUp' || e.key === 'PageUp') { reelsContainer.scrollBy({ top: -h, behavior: 'smooth' }); e.preventDefault(); }
});

// ---------- Sekmeler ----------
function switchTab(tabName) {
    if (tabName !== 'reels') stopFlowAudio(); // Sayfa değişiminin aynı çağrısında sesi/yankıyı kes.
    const targetPage = $(tabName + '-page');
    $('top-controls').style.display = (tabName === 'reels') ? 'flex' : 'none';
    $('install-banner').classList.toggle('off-page',tabName !== 'reels');
    document.querySelectorAll('.nav-btn').forEach(btn => { btn.classList.remove('active'); btn.removeAttribute('aria-current'); });
    $('nav-' + tabName).classList.add('active');
    $('nav-' + tabName).setAttribute('aria-current', 'page');

    if (tabName !== 'reels') pauseAudio();

    // DÜZELTME: zaten reels'teyse akışı baştan yükleme
    if (tabName === 'reels' && targetPage.classList.contains('active')) { syncVisibleAudio(); return; }

    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    targetPage.classList.add('active');
    window.dispatchEvent(new CustomEvent('lessogro:page-changed', {detail:{page:tabName}}));

    if (tabName === 'profile') updateProfileUI();
    if (tabName === 'add') applyStudioAccess();
    if (tabName === 'profile') syncStudioPosts();
    syncVisibleAudio();
    if (tabName === 'reels') playActive();
}

// Ana sayfa simgesi: başka sekmedeysen akışa döner, zaten akıştaysan animasyonlu YENİLER
let refreshing = false;
function onHomeTap() {
    if ($('reels-page').classList.contains('active')) refreshFeed();
    else switchTab('reels');
}

function refreshFeed() {
    if (refreshing) return;
    refreshing = true;
    const ind = $('refresh-indicator'), home = $('nav-reels');
    home.classList.remove('spin'); void home.offsetWidth; home.classList.add('spin');
    if (ind) ind.classList.add('active');
    reelsContainer.classList.remove('refresh-in');
    reelsContainer.classList.add('refreshing');
    setTimeout(() => {
        loadInitialReels(true);                  // yeni karışık sıra + en üste dön
        reelsContainer.classList.remove('refreshing');
        void reelsContainer.offsetWidth;
        reelsContainer.classList.add('refresh-in');
        setTimeout(() => {
            if (ind) ind.classList.remove('active');
            reelsContainer.classList.remove('refresh-in');
            home.classList.remove('spin');
            refreshing = false;
        }, 600);
    }, 650);
}

function showStreakInfo() {
    showToast('Her gün en az ' + STREAK_GOAL + ' kart inceleyerek serini koru!', 'flame');
}

function switchProfileTab(tabId, btnElement) {
    document.querySelectorAll('.profile-tabs .tab-btn').forEach(btn => { btn.classList.remove('active'); btn.setAttribute('aria-selected','false'); });
    document.querySelectorAll('.profile-content').forEach(content => content.classList.remove('active'));
    btnElement.classList.add('active');
    btnElement.setAttribute('aria-selected','true');
    $(tabId).classList.add('active');
}

function setCategory(course, chipElement) {
    if (typeof course !== 'string' || !course.trim() || course.trim().length > 80) return;
    course = course.trim();
    if (currentCategory === course) return;
    currentCategory = course;
    if (window.StudyPreferences?.get().feedCourse !== course) StudyPreferences.setFeedCourse(course);
    window.dispatchEvent(new CustomEvent('lessogro:feed-category', {detail:{course}}));
    cardCounter = 0;
    loadInitialReels(true);
}

// Küçük arayüz köprüsü: yeni seçim alanı mevcut akış motorunu kullanır.
window.StudyFeed = Object.freeze({
    getSelected:() => currentCategory,
    select:setCategory,
    getRemovedCount:() => removedFeedReels,
    getCourses:() => {
        const names = new Map();
        [...StudyBank.facts, ...notesDatabase].forEach(note => {
            const name = String(note.course || '').trim(), key = StudyBank.normalize(name);
            if (name && key !== 'all' && !names.has(key)) names.set(key,name);
        });
        return [...names.values()];
    }
});

// ---------- Hesap verisi (hesap değişince tamamen yeniden yüklenir) ----------
// Eski sürümde tüm hesaplar aynı anahtarları paylaşıyordu: bu eski veri bir kez, mevcut/ilk hesaba taşınır
// ve paylaşılan anahtarlar silinir; böylece yeni açılan hesaplar sıfırdan başlar.
function migrateLegacyData() {
    const legacy=[LIKES_KEY,SAVES_KEY,STREAK_KEY,QUIZ_KEY];
    const owner=(registeredUsers[0] && registeredUsers[0].username) || currentUser;
    if(!owner)return;
    for(const key of legacy) {
        const value=StudyStorage.getItem(key),target=key+'::'+owner;
        if(value===null)continue;
        // Kaynak ancak aynı veri hedefte kalıcı olarak kaydedilebilirse silinir.
        const targetValue=StudyStorage.getItem(target);
        if(targetValue===value && StudyStorage.isPersistent(target) || targetValue===null && StudyStorage.setItem(target,value))StudyStorage.removeItem(key);
    }
}

function loadUserState() {
    likedNoteIds = loadUser(LIKES_KEY, []);
    savedNoteIds = loadUser(SAVES_KEY, []);
    streak = currentUser ? normStreak(loadUser(STREAK_KEY, null)) : newStreak();
    quizStats = currentUser ? Object.assign(newQuizStats(), loadUser(QUIZ_KEY, null) || {}) : newQuizStats();
    if (!Array.isArray(likedNoteIds)) likedNoteIds = [];
    if (!Array.isArray(savedNoteIds)) savedNoteIds = [];
    if (!Array.isArray(quizStats.answered)) quizStats.answered = [];
    quizQueue = [];
}

// ---------- Giriş / Kayıt ----------
function checkUserSetup() {
    if (!currentUser || window.SupabaseLeague?.passwordRecoveryState?.()?.pending) $('setup-page').style.display = 'flex';
    else { $('setup-page').style.display = 'none'; $('display-username').textContent = '@' + currentUser; }
    syncVisibleAudio();
}

function toggleAuthMode() {
    isLoginMode = !isLoginMode;
    $('auth-title').textContent = isLoginMode ? "Giriş Yap" : "Kayıt Ol";
    $('auth-desc').textContent = isLoginMode ? "Kaldığın yerden devam et." : "Öğrenme serüvenine katılmak için hesap oluştur.";
    $('auth-btn').textContent = isLoginMode ? "Giriş Yap" : "Kayıt Ol";
    document.querySelector('.auth-switch').innerHTML = isLoginMode ? "Hesabın yok mu? <b>Kayıt Ol</b>" : "Zaten hesabın var mı? <b>Giriş Yap</b>";
    $('auth-username-field').hidden = isLoginMode && !cloudNeedsUsername;
    $('setup-password').autocomplete = isLoginMode ? 'current-password' : 'new-password';
    if ($('auth-forgot')) $('auth-forgot').hidden = !isLoginMode;
}

async function handleAuth() {
    const userVal = $('setup-username').value.trim().toLowerCase();
    const emailVal = $('setup-email').value.trim();
    const passVal = $('setup-password').value;
    if ($('auth-btn').disabled) return;
    if ((!isLoginMode || cloudNeedsUsername) && !/^[a-z0-9_]{3,20}$/.test(userVal)) { showToast("Kullanıcı adı 3-20 karakter; sadece a-z, 0-9 ve _ olabilir."); return; }
    if (!$('setup-email').checkValidity() || !emailVal) { showToast('Geçerli bir e-posta adresi yaz.'); return; }
    if (passVal.length < (isLoginMode ? 1 : 8)) { showToast('Şifre en az 8 karakter olmalıdır.'); return; }
    const button = $('auth-btn'); button.disabled = true; button.textContent = 'Bağlanıyor…';
    $('auth-desc').textContent = isLoginMode ? 'Kaldığın yerden devam et.' : 'Öğrenme serüvenine katılmak için hesap oluştur.';
    $('auth-desc').setAttribute('aria-live', 'polite');
    try {
        const result = isLoginMode ? await SupabaseLeague.signIn(emailVal,passVal,cloudNeedsUsername?userVal:null) : await SupabaseLeague.signUp(userVal,emailVal,passVal);
        if (result.confirmationRequired) {
            $('setup-password').value = '';
            if (!isLoginMode) toggleAuthMode();
            $('auth-desc').textContent = 'E-postandaki doğrulama bağlantısını aç, ardından giriş yap.';
            showToast('Doğrulama bağlantısı için e-postanı kontrol et.');
        } else loginSuccess(result.profile.username);
    } catch (e) {
        if (/USERNAME_TAKEN|INVALID_USERNAME|duplicate key|PROFILE_REQUIRED/.test(String(e.message))) {
            cloudNeedsUsername=true;
            if(!isLoginMode)toggleAuthMode();
            $('auth-username-field').hidden=false;
            $('auth-desc').textContent='Bu e-posta hesabı için kullanılmayan bir kullanıcı adı seçip yeniden giriş yap.';
        }
        const feedback = SupabaseLeague.authMessage(e);
        if (!/USERNAME_TAKEN|INVALID_USERNAME|duplicate key|PROFILE_REQUIRED/.test(String(e.message))) $('auth-desc').textContent = feedback;
        showToast(feedback);
    }
    finally { button.disabled = false; button.textContent = isLoginMode ? 'Giriş Yap' : 'Kayıt Ol'; }
}

function loginSuccess(username, { notify = true } = {}) {
    cloudNeedsUsername=false;
    currentUser = username;
    StudyStorage.setItem(SESSION_KEY, currentUser);
    $('setup-page').style.display = 'none';
    $('display-username').textContent = '@' + currentUser;
    $('setup-password').value = ''; $('setup-username').value = ''; $('setup-email').value = '';
    loadUserState();                 // bu hesabın kendi beğeni/kayıt/seri/test verisi
    loadProfilePic();
    updateProfileUI();
    syncFeedButtons();
    if (notify) showToast('Hoş geldin @' + username);
    window.dispatchEvent(new Event('lessogro:account-ready'));
    syncVisibleAudio();
    setTimeout(maybeShowInstallBanner, 4000);
}

function logout() {
    askConfirm('Çıkış yap', 'Hesabınızdan çıkış yapmak istediğinize emin misiniz?', () => {
        StudyStorage.removeItem(SESSION_KEY);
        currentUser = null;
        window.LessogroStudio?.clear();
        resetStudioDraft();
        SupabaseLeague.signOut().catch(() => {});
        window.dispatchEvent(new Event('lessogro:account-ready'));
        loadUserState();             // önceki hesabın verisi bellekte kalmasın
        stopFlowAudio();
        closeSettings();
        checkUserSetup();
        loadProfilePic();
        updateProfileUI();
        syncFeedButtons();
    });
}

let settingsReturnFocus = null;
function openSettings() {
    refreshInstallUI();
    window.StudyPreferences?.sync();
    settingsReturnFocus = document.activeElement;
    const modal = $('settings-modal');
    modal.classList.add('active');
    modal.focus({ preventScroll:true });
}
function closeSettings() {
    const modal = $('settings-modal'), wasOpen = modal.classList.contains('active');
    modal.classList.remove('active');
    if (wasOpen && settingsReturnFocus?.isConnected) settingsReturnFocus.focus({ preventScroll:true });
    settingsReturnFocus = null;
}
document.addEventListener('keydown', event => {
    const modal = $('settings-modal');
    if (!modal.classList.contains('active')) return;
    // Üstteki çıkış onayı/şifre dialogu kendi klavye akışını kullanır.
    if (event.defaultPrevented || document.querySelector('.ask-overlay') || document.querySelector('dialog[open]')) return;
    if (event.key === 'Escape') { event.preventDefault(); closeSettings(); return; }
    if (event.key !== 'Tab') return;
    const controls = [...modal.querySelectorAll('button:not(:disabled), [tabindex="0"]')].filter(element => element.getClientRects().length);
    const first = controls[0], last = controls[controls.length - 1];
    if (!first) { event.preventDefault(); return; }
    if (event.shiftKey && (document.activeElement === first || document.activeElement === modal)) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && (document.activeElement === last || document.activeElement === modal)) { event.preventDefault(); first.focus(); }
});

// ---------- Beğeni / Kaydet ----------
function showBigHeart(reelElement) {
    const heart = reelElement.querySelector('.big-heart-animation');
    if (!heart) return;
    heart.classList.remove('animate-big-heart');
    void heart.offsetWidth;
    heart.classList.add('animate-big-heart');
}

function syncFeedButtons() {
    document.querySelectorAll('#reels-container .reel-item, #single-note-container .reel-item').forEach(reel => {
        const noteId = Number(reel.dataset.dbId);
        const note = notesDatabase.find(n => n.id === noteId);
        if (!note) return;
        const liked = likedNoteIds.includes(noteId);
        const likeBtn = reel.querySelector('.like-btn');
        const saveBtn = reel.querySelector('.save-btn');
        const likeLabel = reel.querySelector('.like-count-label');
        const commentLabel = reel.querySelector('.comment-count-label');
        if (likeBtn) likeBtn.innerHTML = svgHeart(liked);
        if (likeLabel) likeLabel.textContent = (note.fakeLikes || 0) + (liked ? 1 : 0);
        if (saveBtn) saveBtn.innerHTML = svgBookmark(savedNoteIds.includes(noteId));
        if (commentLabel) commentLabel.textContent = note.comments ? note.comments.length : 0;
    });
}

function toggleLike(btn, uid) {
    const note = renderedNotes[uid];
    if (!note || note.isQuiz) return;
    likedNoteIds = likedNoteIds.includes(note.id) ? likedNoteIds.filter(id => id !== note.id) : [...likedNoteIds, note.id];
    saveUser(LIKES_KEY, likedNoteIds);
    syncFeedButtons();
}
function toggleSave(btn, uid) {
    const note = renderedNotes[uid];
    if (!note || note.isQuiz) return;
    savedNoteIds = savedNoteIds.includes(note.id) ? savedNoteIds.filter(id => id !== note.id) : [...savedNoteIds, note.id];
    saveUser(SAVES_KEY, savedNoteIds);
    syncFeedButtons();
}
function toggleModalLike(btn, uid) { toggleLike(btn, uid); updateProfileUI(); }
function toggleModalSave(btn, uid) { toggleSave(btn, uid); updateProfileUI(); }

// ---------- Yorumlar ----------
function openComments(noteId) {
    currentCommentNoteId = noteId;
    const note = notesDatabase.find(n => n.id === noteId);
    if (!note) return;
    const list = $('comments-list');
    if (!note.comments || note.comments.length === 0) {
        list.innerHTML = '<div class="comments-empty">Henüz yorum yok. İlk yorumu sen yap!</div>';
    } else {
        list.innerHTML = note.comments.map(c => `<div class="comment-item"><strong>@${esc(c.user)}</strong><p>${esc(c.text)}</p></div>`).join('');
    }
    $('comments-modal').classList.add('active');
}
function closeComments() { $('comments-modal').classList.remove('active'); $('comment-input').value = ''; }
function postComment() {
    const input = $('comment-input');
    const text = input.value.trim().slice(0, 300);
    if (!text) return;
    if (!currentUser) { showToast('Yorum yapmak için giriş yapmalısın.'); return; }
    const note = notesDatabase.find(n => n.id === currentCommentNoteId);
    if (!note) return;
    (note.comments = note.comments || []).push({ user: currentUser, text });
    saveDB();
    input.value = '';
    openComments(currentCommentNoteId);
    syncFeedButtons();
}
$('comment-input').addEventListener('keydown', e => { if (e.key === 'Enter') postComment(); });

// ---------- Profil ----------
const likeIcon = `<svg viewBox="0 0 24 24" width="12" height="12" fill="white" stroke="white"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>`;
const emptyIcon = `<svg viewBox="0 0 24 24" width="40" height="40" stroke="currentColor" stroke-width="1.5" fill="none"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>`;
const gridItem = (type, note, showLikes) =>
    `<div class="grid-note" data-note-id="${note.id}" onclick="if(!event.target.closest('a,button,.media-attribution')) openSingleNote('${type}', ${note.id})"><img class="grid-photo" alt="" loading="lazy" decoding="async" hidden><div class="grid-photo-credit photo-credit"></div>` +
    (showLikes ? `<div class="like-count">${likeIcon} ${(note.fakeLikes || 0) + (likedNoteIds.includes(note.id) ? 1 : 0)}</div>` : '') + `</div>`;

function fillGrid(containerId, type, notes, emptyMsg, showLikes) {
    $(containerId).innerHTML = notes.length
        ? notes.map(n => gridItem(type, n, showLikes)).join('')
        : `<div class="empty-state">${emptyIcon}<p>${emptyMsg}</p></div>`;
    const byId=new Map(notes.map(n=>[String(n.id),n]));
    $(containerId).querySelectorAll('.grid-note').forEach(item=>{
        const note=byId.get(item.dataset.noteId);
        StudyPhotos.mount(item.querySelector('.grid-photo'),note,{credit:item.querySelector('.photo-credit')});
    });
}

function updateQuizStatUI() {
    let el = $('stat-quiz');
    if (!el) {
        const stats = document.querySelector('.profile-stats');
        if (!stats) return;
        const wrap = document.createElement('div');
        wrap.className = 'stat';
        wrap.innerHTML = `<strong id="stat-quiz">0/0</strong><span>Test</span>`;
        stats.appendChild(wrap);
        el = $('stat-quiz');
    }
    const t = quizStats.correct + quizStats.wrong;
    el.textContent = t ? `${quizStats.correct}/${t}` : '0/0';
    el.title = 'Doğru cevap / toplam test';
}

function updateProfileUI() {
    const myPosts = notesDatabase.filter(n => n.author === currentUser);
    const byIds = ids => ids.map(id => notesDatabase.find(n => n.id === id)).filter(Boolean);
    if ($('stat-posts')) $('stat-posts').textContent = myPosts.length;
    if ($('stat-likes')) $('stat-likes').textContent = likedNoteIds.length;
    if ($('stat-saves')) $('stat-saves').textContent = savedNoteIds.length;
    refreshStreakUI();
    updateQuizStatUI();
    fillGrid('my-posts-tab', 'mine', myPosts, 'Henüz bir not paylaşmadın.', true);
    fillGrid('liked-tab', 'liked', byIds(likedNoteIds), 'Beğendiğin notlar burada görünür.', false);
    fillGrid('saved-tab', 'saved', byIds(savedNoteIds), 'Kaydettiğin notlar burada görünür.', false);
}

function openSingleNote(type, noteId) {
    const note = notesDatabase.find(n => n.id === noteId);
    if (!note) return;
    stopFlowAudio();
    $('single-note-modal').classList.add('active');
    if (modalUid) delete renderedNotes[modalUid];
    const container = $('single-note-container');
    container.innerHTML = '';
    const canDelete = note.cloudBacked ? window.LessogroStudio?.canOwn(note)
        : note.id > 1e11 && note.author === currentUser;
    $('modal-delete-container').innerHTML = canDelete
        ? `<button class="delete-btn" aria-label="Sil" onclick="deleteMyNote(${note.id})"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg></button>`
        : '';
    createReelElement(note, container, true);
    selectNoteAudio(note, container.querySelector('.reel-item'));
}

function closeSingleNote() {
    $('single-note-modal').classList.remove('active');
    pauseAudio();
    syncVisibleAudio();
}

const deletingStudioPosts = new Set();
function deleteMyNote(id) {
    const note = notesDatabase.find(n => n.id === id), owner = currentUser;
    if (!note || deletingStudioPosts.has(id)) return;
    const owns = () => currentUser === owner && (note.cloudBacked
        ? window.LessogroStudio?.canOwn(note) : note.id > 1e11 && note.author === owner);
    if (!owns()) { showToast('Yalnız kendi gönderini silebilirsin.'); return; }
    askConfirm('Gönderiyi sil', 'Bu gönderi kalıcı olarak silinecek. Emin misiniz?', async () => {
        if (deletingStudioPosts.has(id) || !owns()) return;
        deletingStudioPosts.add(id);
        try {
            // Sahiplik ve güncel üretici izni sunucuda tekrar denetlenir.
            if (note.cloudBacked) await LessogroStudio.remove(id);
            if (note.cloudBacked) ++studioPostsMutation;
            notesDatabase = notesDatabase.filter(n => n.id !== id);
            saveDB();
            if (currentUser === owner) {
                likedNoteIds = likedNoteIds.filter(x => x !== id);
                savedNoteIds = savedNoteIds.filter(x => x !== id);
                saveUser(LIKES_KEY, likedNoteIds);
                saveUser(SAVES_KEY, savedNoteIds);
            }
            closeSingleNote(); updateProfileUI(); loadInitialReels();
        } catch (error) { showToast(error.message || 'Gönderi silinemedi. Yeniden deneyebilirsin.'); }
        finally { deletingStudioPosts.delete(id); }
    });
}

// ---------- Profil resmi ----------
const profileImage = $('profile-image');
const profilePlaceholder = $('profile-placeholder');

function showProfilePic(src) {
    profileImage.src = src;
    profileImage.style.display = 'block';
    profilePlaceholder.style.display = 'none';
}
function loadProfilePic() {
    const saved = currentUser ? StudyStorage.getItem('LessogroPP_' + currentUser) : null;
    if (saved) showProfilePic(saved);
    else if (profileImage) { profileImage.style.display = 'none'; profilePlaceholder.style.display = 'flex'; }
}

$('pp-upload').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file || !currentUser) return;
    const reader = new FileReader();
    reader.onload = ev => {
        const img = new Image();
        img.onload = () => {
            const size = 256, s = Math.min(img.width, img.height);
            const canvas = document.createElement('canvas');
            canvas.width = canvas.height = size;
            canvas.getContext('2d').drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
            const data = canvas.toDataURL('image/jpeg', 0.8);
            // DİKKAT: burada store() kullanılmaz — JSON sarmalaması data URL'yi bozar
            const saved=StudyStorage.setItem('LessogroPP_' + currentUser,data);
            if(!saved){showProfilePic(data);showToast('Fotoğraf bu oturumda gösteriliyor; tarayıcı kalıcı kayda izin vermedi.');return;}
            showProfilePic(data);
            showToast('Profil fotoğrafı güncellendi.');
        };
        img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
});

// ---------- İÇERİK STÜDYOSU — mevcut Supabase Auth onayı ----------
const COURSES = ["Tarih", "Coğrafya", "Vatandaşlık", "Müzecilik", "Edebiyat", "Psikoloji", "Astronomi", "Biyoloji",
    "Sanat", "Felsefe", "Fizik", "Kimya", "Matematik", "Müzik", "Tıp", "Teknoloji", "Mimari", "İngilizce"];

let studioImage = null, studioAudio = null;
let studioAccessVersion = 0, studioDraftVersion = 0, studioOwner = null, studioAuthId = null;
let studioBusy = false, studioSubmission = null, studioImageLoading = false, studioAudioLoading = false;
try { StudyStorage.removeItem('Lessogro_CreatorMode'); } catch (e) { }   // eski ayarı temizle

function showStudioAccess(approved, message = '') {
    const form = $('add-note-form');
    const locked = document.querySelector('#add-page .locked-state');
    if (!form || !locked) return;
    form.style.display = approved ? 'flex' : 'none';
    locked.style.display = approved ? 'none' : 'flex';
    if ($('studio-access-status')) {
        $('studio-access-status').textContent = message;
        $('studio-access-status').hidden = !message;
    }
    if ($('studio-retry')) $('studio-retry').hidden = approved || !message
        || !currentUser || message === 'Üretici erişimi doğrulanıyor…';
    if (approved) buildStudioForm();
}
function resetStudioDraft() {
    ++studioDraftVersion;
    studioOwner = currentUser; studioImage = null; studioAudio = null; studioSubmission = null;
    studioImageLoading = false; studioAudioLoading = false;
    $('add-note-form')?.reset();
    if ($('bg-preview')) $('bg-preview').textContent = '';
    if ($('audio-preview')) $('audio-preview').textContent = '';
}
async function applyStudioAccess() {
    const version = ++studioAccessVersion, owner = currentUser;
    if (studioOwner !== owner) resetStudioDraft();
    // Ekran kilidi izin sonucu gelmeden kaldırılmaz. Bu sonuç paylaşım yetkisi değildir.
    showStudioAccess(false, owner ? 'Üretici erişimi doğrulanıyor…' : 'Paylaşmak için hesabına giriş yap.');
    if (!owner || !window.LessogroStudio) return;
    try {
        const access = await LessogroStudio.access({force:true});
        if (version !== studioAccessVersion || owner !== currentUser) return;
        showStudioAccess(access.approved && access.username === owner);
    } catch (error) {
        if (version === studioAccessVersion && owner === currentUser)
            showStudioAccess(false, error.message || 'Üretici erişimi doğrulanamadı. Yeniden deneyebilirsin.');
    }
}
let studioPostsJob = null, studioPostsMutation = 0;
async function syncStudioPosts() {
    if (studioPostsJob || !window.LessogroStudio || !navigator.onLine) return studioPostsJob;
    const version = studioPostsMutation;
    studioPostsJob = (async () => {
        try {
            const posts = await LessogroStudio.list();
            // Eski bir liste yanıtı yeni yayınlanan/silinen gönderiyi geri alamaz.
            if (version !== studioPostsMutation) return;
            const previous = new Map(notesDatabase.map(n => [n.id,n]));
            const savedComments = load(DB_KEY,null)?.comments || {};
            const incoming = new Map(posts.map(n => {
                n.gradient = gradientFor(n.course);
                n.comments = previous.get(n.id)?.comments || savedComments[n.id] || [];
                return [n.id,n];
            }));
            const merged = notesDatabase.filter(n => !n.cloudBacked || incoming.has(n.id))
                .map(n => incoming.get(n.id) || n);
            const newPosts = posts.filter(n => !previous.has(n.id));
            notesDatabase = newPosts.concat(merged);
            updateProfileUI(); // Mevcut akışı/sesleri yeniden başlatma veya kaydırma konumunu sıfırlama.
        } catch { /* Ağ/kurulum hatası içerikleri ve diğer ekranları kilitlemez. */ }
        finally {
            studioPostsJob = null;
            if (version !== studioPostsMutation) setTimeout(syncStudioPosts,0);
        }
    })();
    return studioPostsJob;
}

function buildStudioForm() {
    const form = $('add-note-form');
    if (!form || form.dataset.ready) return;
    form.dataset.ready = '1';

    // Ders adını serbest metin yerine listeden seçtir (alakasız filtre sorununu önler)
    const courseInput = $('add-course');
    if (courseInput && courseInput.tagName === 'INPUT') {
        const sel = document.createElement('select');
        sel.id = 'add-course';
        sel.className = 'studio-select';
        sel.innerHTML = COURSES.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
        courseInput.replaceWith(sel);
    }
    // Müzik seçimi (telifsiz kütüphane) — kullanıcı cihazından da yükleyebilir
    const audioGroup = $('upload-audio') ? $('upload-audio').closest('.input-group') : null;
    if (audioGroup && !$('add-music')) {
        const box = document.createElement('div');
        box.className = 'input-group';
        box.innerHTML = `<label>Müzik (telifsiz kütüphane)</label>
            <select id="add-music" class="studio-select">
                <option value="auto">Otomatik (derse göre)</option>
                ${MUSIC_LIBRARY.map((m, i) => `<option value="${i}">${esc(m.artist)} – ${esc(m.title)} (${esc(m.license)})</option>`).join('')}
            </select>`;
        audioGroup.parentNode.insertBefore(box, audioGroup);
    }
    const label = audioGroup ? audioGroup.querySelector('label') : null;
    if (label) label.textContent = 'Müzik — kendi dosyan (isteğe bağlı, en fazla 1.5 MB)';

    $('upload-bg').addEventListener('change', onStudioImage);
    $('upload-audio').addEventListener('change', onStudioAudio);
    form.addEventListener('submit', onStudioSubmit);
}

function compressImage(file, maxW, quality) {
    return new Promise(resolve => {
        const fr = new FileReader();
        fr.onload = () => {
            const img = new Image();
            img.onload = () => {
                const scale = Math.min(1, maxW / img.width);
                const cv = document.createElement('canvas');
                cv.width = Math.round(img.width * scale);
                cv.height = Math.round(img.height * scale);
                cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
                resolve(cv.toDataURL('image/jpeg', quality));
            };
            img.onerror = () => resolve(null);
            img.src = fr.result;
        };
        fr.onerror = () => resolve(null);
        fr.readAsDataURL(file);
    });
}

async function onStudioImage(e) {
    const file = e.target.files[0];
    if (!file) return;
    const version = studioDraftVersion;
    studioImageLoading = true;
    try {
        let data = await compressImage(file, 1080, 0.78);
        if (data && data.length > 900000) data = await compressImage(file, 800, 0.6);
        if (version !== studioDraftVersion) return;
        if (data?.length > 900000) { showToast('Görsel çok büyük. Daha küçük bir görsel seçebilirsin.'); data = null; }
        studioImage = data;
        $('bg-preview').innerHTML = data
            ? `<img src="${data}" alt="" class="thumb-preview"> Görsel hazır`
            : 'Görsel okunamadı.';
    } finally {
        if (version === studioDraftVersion) studioImageLoading = false;
        e.target.value = '';
    }
}

function onStudioAudio(e) {
    const file = e.target.files[0];
    if (!file) return;
    const version = studioDraftVersion;
    if (file.size > 1.5 * 1024 * 1024) {
        studioAudio = null;
        $('audio-preview').textContent = 'Dosya çok büyük (en fazla 1.5 MB). Kütüphaneden bir parça seçebilirsin.';
        e.target.value = '';
        return;
    }
    const extension = file.name.split('.').pop().toLowerCase();
    const fallbackMime = {mp3:'audio/mpeg',m4a:'audio/mp4',mp4:'audio/mp4',ogg:'audio/ogg',
        wav:'audio/wav',webm:'audio/webm',aac:'audio/aac',flac:'audio/flac'};
    const mime = /^audio\/(mpeg|mp3|mp4|ogg|wav|x-wav|webm|aac|x-m4a|m4a|flac)$/.test(file.type)
        ? file.type : fallbackMime[extension];
    if (!mime) {
        studioAudio = null;
        $('audio-preview').textContent = 'Ses biçimi desteklenmiyor. MP3, M4A, WAV, OGG veya WebM seçebilirsin.';
        e.target.value = ''; return;
    }
    studioAudioLoading = true;
    const fr = new FileReader();
    fr.onload = () => {
        if (version !== studioDraftVersion) return;
        studioAudioLoading = false;
        studioAudio = String(fr.result).replace(/^data:[^,]*,/,`data:${mime};base64,`);
        $('audio-preview').textContent = 'Ses dosyası hazır';
    };
    fr.onerror = () => {
        if (version !== studioDraftVersion) return;
        studioAudioLoading = false; $('audio-preview').textContent = 'Ses dosyası okunamadı.';
    };
    fr.readAsDataURL(file);
    e.target.value = '';
}

async function onStudioSubmit(e) {
    e.preventDefault();
    if (studioBusy) return;
    if (!currentUser) { showToast('Paylaşmak için önce giriş yapmalısın.'); return; }
    if (studioImageLoading || studioAudioLoading) { showToast('Dosyanın hazırlanması bitince paylaşabilirsin.'); return; }
    const courseEl = $('add-course');
    const course = (courseEl.value || '').trim();
    const text = ($('add-text').value || '').trim().slice(0, 400);
    if (!course || text.length < 10) { showToast('Ders seçin ve en az 10 karakterlik bir not yazın.'); return; }

    const musicIdx = $('add-music') ? $('add-music').value : 'auto';
    const owner = currentUser, version = studioDraftVersion;
    const payload = {course,text,img:studioImage || null,customAudio:studioAudio || null,
        musicIndex:musicIdx === 'auto' ? null : Number(musicIdx)};
    const signature = JSON.stringify(payload);
    const button = e.target.querySelector('[type="submit"]');
    const controls = [...e.target.querySelectorAll('input,select,textarea,button')]
        .map(el => ({el,disabled:el.disabled}));
    controls.forEach(({el}) => { el.disabled = true; });
    studioBusy = true; button.disabled = true; button.textContent = 'Paylaşılıyor…';
    try {
        if (!studioSubmission || studioSubmission.owner !== owner || studioSubmission.signature !== signature)
            studioSubmission = {owner,signature,clientId:LessogroStudio.newClientId()};
        // Yazma izni ve author/owner sunucudan gelir; yerel kayıtla izin atlanamaz.
        const note = await LessogroStudio.publish({...payload,clientId:studioSubmission.clientId});
        ++studioPostsMutation;
        if (version !== studioDraftVersion || owner !== currentUser) return;
        if (!notesDatabase.some(n => n.id === note.id)) {
            note.gradient = gradientFor(note.course); notesDatabase.unshift(note);
        }
        resetStudioDraft(); updateProfileUI();
        showToast('Gönderiniz yayınlandı!', 'party'); switchTab('profile');
    } catch (error) {
        if (version === studioDraftVersion && owner === currentUser) {
            showToast(error.message || 'Gönderi kaydedilemedi. Formdaki içeriğin korunuyor.');
            applyStudioAccess();
        }
    } finally {
        studioBusy = false; button.disabled = false; button.textContent = 'Paylaş';
        controls.forEach(({el,disabled}) => { el.disabled = disabled; });
    }
}

window.addEventListener('lessogro:studio-access', e => {
    if (!e.detail?.approved) {
        if (e.detail?.reason === 'clear') ++studioAccessVersion;
        showStudioAccess(false);
    }
});
window.addEventListener('lessogro:account-ready', () => { applyStudioAccess(); });
window.addEventListener('lessogro:cloud-auth', e => {
    if (studioAuthId !== (e.detail?.userId || null)) {
        studioAuthId = e.detail?.userId || null; resetStudioDraft();
    }
    if (e.detail?.event === 'SIGNED_OUT' || e.detail?.recovering) {
        ++studioAccessVersion; showStudioAccess(false); resetStudioDraft(); return;
    }
    // Auth callback tamamlandıktan sonra; içinde tekrar Auth çağrısı yapılmaz.
    if (currentUser) applyStudioAccess();
});
window.addEventListener('online', () => { applyStudioAccess(); syncStudioPosts(); });

// ---------- PWA: ana ekrana ekleme ----------
// Meta etiketler, manifest ve ikonlar index.html içinde sabit durur (iOS Safari bunları baştan görmek zorunda).
const isStandalone = () => (window.matchMedia && matchMedia('(display-mode: standalone)').matches) ||
    (window.matchMedia && matchMedia('(display-mode: fullscreen)').matches) || window.navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const INSTALL_DISMISS_KEY = 'Lessogro_InstallDismissed';
let deferredInstall = null;

window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();               // tarayıcının kendi küçük çubuğunu bastır, kendi butonumuzu göster
    deferredInstall = e;
    refreshInstallUI();
    maybeShowInstallBanner();
});
window.addEventListener('appinstalled', () => {
    deferredInstall = null;
    hideInstallBanner();
    refreshInstallUI();
    showToast('Lessogro ana ekrana eklendi', 'party');
});

function refreshInstallUI() {
    const btn = $('install-option');
    if (btn) btn.style.display = isStandalone() ? 'none' : 'flex';
}

function showIosInstallHelp() {
    askConfirm('Ana Ekrana Ekle', 'Safari\'de alttaki Paylaş (yukarı oklu kare) simgesine dokun, ardından "Ana Ekrana Ekle"yi seç. Lessogro adres çubuğu olmadan tam ekran açılır.', () => { });
}

async function installApp() {
    hideInstallBanner();
    if (deferredInstall) {
        const ev = deferredInstall;
        deferredInstall = null;
        try {
            ev.prompt();
            const choice = await ev.userChoice;
            if (choice && choice.outcome === 'accepted') showToast('Yükleniyor…');
        } catch (e) { }
        return;
    }
    if (isIOS()) { showIosInstallHelp(); return; }
    askConfirm('Ana Ekrana Ekle', 'Tarayıcı menüsünü (⋮) aç ve "Uygulamayı yükle" veya "Ana ekrana ekle" seçeneğine dokun.', () => { });
}

function hideInstallBanner() {
    const b = $('install-banner');
    if (b) b.classList.remove('active');
}
function dismissInstallBanner() {
    hideInstallBanner();
    try { StudyStorage.setItem(INSTALL_DISMISS_KEY, String(Date.now())); } catch (e) { }
}
function maybeShowInstallBanner() {
    const b = $('install-banner');
    if (!b || isStandalone()) return;
    let last = 0;
    try { last = Number(StudyStorage.getItem(INSTALL_DISMISS_KEY)) || 0; } catch (e) { }
    if (Date.now() - last < 7 * 86400000) return;              // kapatılınca 7 gün sorma
    if (!deferredInstall && !isIOS()) return;                  // Android/PC: tarayıcı hazır olunca; iOS: her zaman
    if ($('setup-page').style.display === 'flex') return;      // giriş ekranındayken rahatsız etme
    $('install-banner-text').textContent = isIOS() ? 'Ana ekrana ekle, tam ekran kullan' : 'Uygulamayı yükle, tam ekran kullan';
    $('install-banner-btn').textContent = isIOS() ? 'Nasıl?' : 'Yükle';
    b.classList.add('active');
}

// Uygulama arka plana gidince müzik dursun, dönünce kaldığı kartın müziği devam etsin
document.addEventListener('visibilitychange', () => {
    if (document.hidden) pauseAudio();
    else {
        syncVisibleAudio();
        if ($('reels-page').classList.contains('active')) playActive();
    }
});

function setupPWA() {
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
        navigator.serviceWorker.register('sw.js').catch(() => { });
    }
    refreshInstallUI();
    setTimeout(maybeShowInstallBanner, 6000);
}

// ---------- Başlat ----------
// Dış CDN beklenirken de içerik/PWA açılabilsin.
document.addEventListener('DOMContentLoaded', () => {
    migrateLegacyData();
    loadUserState();
    checkUserSetup();
    applyStudioAccess();
    if (currentUser) { loadProfilePic(); updateProfileUI(); }
    refreshStreakUI();
    loadInitialReels();
    setupPWA();
    syncCloudAccount();
    syncStudioPosts();
});

let cloudAccountVersion = 0;
async function syncCloudAccount({ notify = true } = {}) {
    const version = ++cloudAccountVersion;
    if (SupabaseLeague.passwordRecoveryState?.()?.pending) return;
    try {
        const account = await SupabaseLeague.restore();
        if (version !== cloudAccountVersion || SupabaseLeague.passwordRecoveryState?.()?.pending) return;
        if (account && account.username !== currentUser) loginSuccess(account.username, { notify });
        else if (account) { checkUserSetup(); window.dispatchEvent(new Event('lessogro:account-ready')); }
        else if (!account && currentUser) {
            currentUser = null; StudyStorage.removeItem(SESSION_KEY);
            loadUserState(); checkUserSetup(); updateProfileUI(); syncFeedButtons();
            window.dispatchEvent(new Event('lessogro:account-ready'));
        }
        SupabaseLeague.flushScores();
    } catch { checkUserSetup(); /* Çevrimdışında son hesabın cihazdaki dersleri erişilebilir kalır. */ }
}
window.addEventListener('lessogro:cloud-auth', e => {
    if (e.detail.event === 'PASSWORD_RECOVERY') { ++cloudAccountVersion; stopFlowAudio(); checkUserSetup(); return; }
    if (e.detail.recovering || SupabaseLeague.passwordRecoveryState?.()?.pending) return;
    if (['INITIAL_SESSION','SIGNED_IN','SIGNED_OUT','USER_UPDATED'].includes(e.detail.event)) syncCloudAccount();
});
window.addEventListener('lessogro:auth-dialog', syncVisibleAudio);
window.addEventListener('lessogro:recovery-finished', () => {
    syncCloudAccount({ notify: false });
    syncVisibleAudio();
});





// Lig kurulumu/ağ hatası ders akışının girişini engellemez.
async function continueAsGuest() {
    const b=$('auth-guest');b.disabled=true;
    try {
        const p=await SupabaseLeague.enterGuest();loginSuccess(p.username);
        if(p.localGuest && p.reason==='anonymous_provider_disabled')showToast('Misafir ilerlemen bu cihazda saklanır. Bulut ligi için hesabına giriş yap.');
    } finally {b.disabled=false;}
}
window.addEventListener('lessogro:guest-ready',e=>{if(currentUser===e.detail.username)window.dispatchEvent(new Event('lessogro:account-ready'));});
```

## cloze.js

```javascript
/* Lessogro v42 — Mobil ekran ve konuya bağlı tek yarım test.
   StudyBank'teki konu havuzunu kullanır; app.js ve league.js'ten sonra yüklenir. */
(() => {
const TOTAL = 5, TR = 'abcçdefgğhıijklmnoöprsştuüvyz', EN = 'abcdefghijklmnopqrstuvwxyz', DIG = '0123456789', KEY = 'Lessogro_ClozeProg_v1';
const PRAISE = ['Harika gidiyorsun!', 'Tam isabet!', 'Süpersin!', 'Muhteşem!'];
const POINTS_FULL = 100;                       // tur = 100 puan
const g = id => document.getElementById(id);
const lang = f => f?.language === 'en' ? 'en' : 'tr';
const lc = (s, f = S?.q?.f) => String(s).toLocaleLowerCase(lang(f));
const uc = (s, f = S?.q?.f) => String(s).toLocaleUpperCase(lang(f));
const isCh = c => /^[\p{L}\p{N}]$/u.test(c);
const prog = () => {
    try {
        const u = me() || '_guest', scoped = KEY + '::' + u;
        const saved = StudyStorage.getItem(scoped);
        if (saved) return JSON.parse(saved) || {};
        if (u !== '_guest' && !StudyStorage.getItem(KEY + '::migrated')) {
            const old = JSON.parse(StudyStorage.getItem(KEY)) || {};
            StudyStorage.setItem(scoped, JSON.stringify(old));
            StudyStorage.setItem(KEY + '::migrated', u);
            return old;
        }
    } catch (e) { }
    return {};
};
const saveProg = p => { try { StudyStorage.setItem(KEY + '::' + (me() || '_guest'), JSON.stringify(p)); } catch (e) { } };
let S = null;
let selection = { course:null, unit:'', topic:'', level:'' }, selectionChosen = false;
let viewMode = 'path', scoredRound = null, inkOfferLessonId = '';
let pathOpening = false, inkStartIntent = null;
let inkTimer = 0, inkSyncJob = null, inkBuyBusy = false, inkBuyConfirmation = null;
let lastInkOwner = '', lastInkLevel = null;
let resourcePanel = null;
const PRACTICE_DRAFT_KEY = 'Lessogro_PracticeDraft_v1::', PRACTICE_HISTORY_KEY = 'Lessogro_PracticeHistory_v1::';
const DRAFT_KEY = 'Lessogro_LessonDraft_v1::';
const SELECTION_KEY = 'Lessogro_LessonSelection_v1::';
let selectionOwner = '';
function restoreSelection() {
    selectionOwner = economyOwner();
    let saved = null;
    try { saved = JSON.parse(StudyStorage.getItem(SELECTION_KEY + selectionOwner) || 'null'); } catch (_) {}
    const valid = saved && (saved.course === null || StudyLessons.courses.includes(saved.course));
    selection = valid ? {course:saved.course,unit:typeof saved.unit === 'string' ? saved.unit : '',topic:typeof saved.topic === 'string' ? saved.topic : '',level:typeof saved.level === 'string' ? saved.level : ''}
        : {course:feedCourse() || StudyLessons.courses[0] || null,unit:'',topic:'',level:''};
    selectionChosen = !!valid;
}
function saveSelection() {
    selectionOwner = economyOwner();
    try { StudyStorage.setItem(SELECTION_KEY + selectionOwner,JSON.stringify(selection)); } catch (_) {}
}

const SIKKE = Object.freeze({ prefix:'Lessogro_Sikke_v1::', initial:50, hint:10, reward:10, adMs:2500 });
const DAILY_COINS = Object.freeze({ prefix:'Lessogro_Streak_v1::', testCap:10, login:3, receipts:64 });
let walletOwner = '', walletBalance = 0, walletQueue = Promise.resolve(), hintBusy = false;
const walletInitialising = new Set();
const loginRewardJobs = new Map();
let dailyBoundaryTimer = 0, loginNoticeTimer = 0;
let adJob = null, economyTimer = 0;
// COIN_SVG_INLINE: Özgün Lidya aslan/boğa sikkesi; ağ isteği gerektirmez.
const COIN_SVG = "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 112 96\" fill=\"none\" role=\"img\" aria-labelledby=\"lydia-coin-title lydia-coin-desc\">\n  <title id=\"lydia-coin-title\">Lidya altın sikkesi</title>\n  <desc id=\"lydia-coin-desc\">Antik bir altın sikkenin üzerinde karşılıklı aslan ve boğa başlarını temsil eden özgün stilize kabartma.</desc>\n  <defs>\n    <linearGradient id=\"coin-gold\" x1=\"20\" y1=\"9\" x2=\"88\" y2=\"91\" gradientUnits=\"userSpaceOnUse\">\n      <stop stop-color=\"#fff0ad\"/><stop offset=\".23\" stop-color=\"#dfb855\"/><stop offset=\".5\" stop-color=\"#f3d582\"/><stop offset=\".78\" stop-color=\"#b7842e\"/><stop offset=\"1\" stop-color=\"#74501c\"/>\n    </linearGradient>\n    <linearGradient id=\"coin-field\" x1=\"35\" y1=\"14\" x2=\"75\" y2=\"80\" gradientUnits=\"userSpaceOnUse\">\n      <stop stop-color=\"#f7dea1\"/><stop offset=\".45\" stop-color=\"#d0a64e\"/><stop offset=\"1\" stop-color=\"#be8c35\"/>\n    </linearGradient>\n    <linearGradient id=\"coin-relief\" x1=\"37\" y1=\"24\" x2=\"74\" y2=\"68\" gradientUnits=\"userSpaceOnUse\">\n      <stop stop-color=\"#fff0b6\"/><stop offset=\".55\" stop-color=\"#e7bf6a\"/><stop offset=\"1\" stop-color=\"#bd8837\"/>\n    </linearGradient>\n  </defs>\n  <path d=\"M55 3C77 1 96 10 104 30c9 21 5 40-10 52C82 93 62 95 42 92 20 90 7 78 4 60 1 43 7 26 19 15 29 6 42 4 55 3Z\" fill=\"#503816\" opacity=\".25\" transform=\"translate(0 2)\"/>\n  <path d=\"M55 3C77 1 96 10 104 30c9 21 5 40-10 52C82 93 62 95 42 92 20 90 7 78 4 60 1 43 7 26 19 15 29 6 42 4 55 3Z\" fill=\"url(#coin-gold)\" stroke=\"#9a7129\" stroke-width=\"1.5\"/>\n  <path d=\"M54 9C75 7 92 15 99 33c7 17 4 34-9 45C77 88 59 89 43 86 24 84 13 75 10 58 7 42 15 27 25 18 33 12 43 10 54 9Z\" fill=\"url(#coin-field)\" stroke=\"#fff0b0\" stroke-opacity=\".65\" stroke-width=\"2\"/>\n  <path d=\"M20 29C30 13 49 10 68 11M15 64c5 15 17 22 34 23\" stroke=\"#fff5c8\" stroke-opacity=\".52\" stroke-width=\"2.2\" stroke-linecap=\"round\"/>\n  <g fill=\"none\" stroke=\"#8d6021\" stroke-opacity=\".34\" stroke-linecap=\"round\">\n    <path d=\"m22 17 2 3m10-8 1 3m49 1-1 3m15 10-3 1m5 33-3-1m-15 21-2-3m-36 10 1-3m-30-16 3-1m-7-23 3 1\"/>\n    <path d=\"m21 75 6 1m61-8 4 2m-9-44 4-1m-61 5 4-3\" stroke-opacity=\".22\"/>\n  </g>\n  <!-- Aslan: sağa bakan baş, kıvrımlı yele, kabartma kaş ve ağız. -->\n  <path d=\"M30 30c-6 1-11 7-13 14-3 10 1 22 10 26l13-2 8-7-2-8 9-7-2-6-9-3-4-8-10 1Z\" fill=\"#916224\" opacity=\".6\" transform=\"translate(1.4 1.7)\"/>\n  <path d=\"M30 30c-6 1-11 7-13 14-3 10 1 22 10 26l13-2 8-7-2-8 9-7-2-6-9-3-4-8-10 1Z\" fill=\"url(#coin-relief)\" stroke=\"#a4762d\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>\n  <g stroke=\"#916323\" stroke-width=\"2.3\" stroke-linecap=\"round\" stroke-linejoin=\"round\">\n    <path d=\"M32 34c-6 2-9 6-10 11m7-8-4 10m2-1-5 8m7-2-5 9m8-5-4 10m8-7-2 7\"/>\n    <path d=\"m36 37 7 1 5 4-8 2-3 8 4 8 7-1M43 47l7-1m-10 9 6-2M32 30l1-7 7 6\" fill=\"none\"/>\n  </g>\n  <path d=\"m36 35 7 1m-3 4 3 1m-15 7-5 9m8-4-3 9\" stroke=\"#fff1b9\" stroke-width=\"1.6\" stroke-linecap=\"round\"/>\n  <circle cx=\"43\" cy=\"41\" r=\"1.6\" fill=\"#71501f\"/>\n  <path d=\"m52 41 2 4-4 2m-7 12 5-1\" stroke=\"#72501c\" stroke-width=\"1.8\" stroke-linecap=\"round\"/>\n  <!-- Boğa: sola bakan baş, kıvrık boynuzlar, kulak ve boyun çizgileri. -->\n  <path d=\"m70 35 9-5 10 7 4 24-9 8-14-5-1-10-12-5 1-8 10-3 2-3Z\" fill=\"#916224\" opacity=\".6\" transform=\"translate(1.4 1.7)\"/>\n  <path d=\"m70 35 9-5 10 7 4 24-9 8-14-5-1-10-12-5 1-8 10-3 2-3Z\" fill=\"url(#coin-relief)\" stroke=\"#a4762d\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/>\n  <path d=\"M71 36c-5-1-8-5-6-11 3 5 6 6 10 5m3 2c-1-6 2-10 7-11-2 6-2 10 1 15m-5 2 9-1-5 8\" fill=\"url(#coin-relief)\" stroke=\"#956927\" stroke-width=\"1.9\" stroke-linejoin=\"round\"/>\n  <path d=\"m69 41-7 2-2 5 9 2 5 9m4-12 3 16m3-18 3 17m-14-3 2 9\" stroke=\"#946625\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n  <path d=\"m74 38-6 3m11 7 2 12m5-12 1 9\" stroke=\"#fff0b6\" stroke-width=\"1.5\" stroke-linecap=\"round\"/>\n  <circle cx=\"69\" cy=\"44\" r=\"1.6\" fill=\"#71501f\"/>\n  <path d=\"m59 44-1 4 6 2m-1-7h2\" stroke=\"#72501c\" stroke-width=\"1.7\" stroke-linecap=\"round\"/>\n  <path d=\"M28 75c15 3 39 3 57-1\" stroke=\"#9d702b\" stroke-width=\"4.8\" stroke-linecap=\"round\"/>\n  <path d=\"M29 73c17 2 38 2 55-1\" stroke=\"#f7dda0\" stroke-width=\"2.8\" stroke-linecap=\"round\"/>\n</svg>";
function coinIcon(prefix) {
    return COIN_SVG.replace(/\b(lydia-coin-title|lydia-coin-desc|coin-gold|coin-field|coin-relief)\b/g, id => prefix + '-' + id)
        .replace('<svg ', '<svg class="cz-coin" ');
}

const SVG = (p) => `<svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const ICON_MUSIC = SVG('<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>');
const MUSIC_BUTTON_CONTENT = ICON_MUSIC.replace('<svg ', '<svg class="focus-music-icon" aria-hidden="true" ') + '<span class="focus-music-dot" aria-hidden="true"></span>';

const MASCOT = `<div id="cz-mascot" class="cz-mascot"><div class="cz-owl-breathe"><img class="cz-owl-image" src="mascot-owl.png" alt="Lessogro baykuş maskotu" decoding="async"></div></div>`;

const INK_DROP = '<svg viewBox="0 0 24 28" aria-hidden="true"><path d="M12 2C9 7 4 12 4 18a8 8 0 0 0 16 0c0-6-5-11-8-16Z"/></svg>';
function inkPanel(id, compact = false) {
    const drops = `<span class="cz-ink-drops" aria-hidden="true">${Array.from({length:5},() => '<span class="cz-ink-drop">' + INK_DROP + '</span>').join('')}</span>`;
    const count = '<strong class="cz-ink-count">—</strong>';
    const level = compact ? count + drops : '<div class="cz-ink-level">' + count + drops + '</div>';
    const tools = compact ? '' : `<div class="cz-ink-tools"><button type="button" id="cz-ink-buy-path" class="cz-ink-buy"><span class="cz-ink-buy-title">+1 Mürekkep</span><span class="cz-ink-buy-price"><span aria-hidden="true">${coinIcon('ink-buy')}</span><span>· 30 Sikke</span></span></button><button type="button" id="cz-practice-path" class="cz-practice-btn"><span>Ücretsiz</span> <span>Alıştırma</span></button></div>`;
    return `<section id="${id}" class="cz-ink-panel${compact ? ' is-compact' : ''}" aria-label="Mürekkep durumu"><span class="cz-inkwell" aria-hidden="true"></span><div class="cz-ink-copy"><span class="cz-ink-label">Mürekkep</span>${level}<p class="cz-ink-timer"></p></div>${tools}</section>`;
}
const MARKUP = `<div class="cz-wrap">
<div class="cz-brand-row"><div class="cz-brand">Lesso<span>gro</span></div><button type="button" id="cz-resource-pill" class="cz-resource-pill" aria-label="Sikke ve Mürekkep kaynaklarını göster" aria-haspopup="dialog" aria-controls="cz-resource-dialog" aria-expanded="false"><span class="cz-resource-coins"><span aria-hidden="true">${coinIcon('capsule')}</span><strong id="cz-resource-coins">—</strong></span><span class="cz-resource-divider" aria-hidden="true"></span><span class="cz-resource-ink"><span class="cz-inkwell" aria-hidden="true"></span><strong id="cz-resource-ink">—</strong></span><span class="cz-resource-chevron" aria-hidden="true">${SVG('<path d="m9 5 7 7-7 7"/>')}</span></button></div>
<div class="cz-heading" data-path-header="true"><div class="cz-tabs" role="tablist" aria-label="Test ve lig"><button type="button" id="cz-tab-quiz" class="cz-tabbtn on" role="tab" aria-controls="cz-quizview" aria-selected="true" tabindex="0"><span data-ico="pencil" data-size="16"></span>Test</button><button type="button" id="cz-tab-board" class="cz-tabbtn" role="tab" aria-controls="cz-boardview" aria-selected="false" tabindex="-1"><span data-ico="trophy" data-size="16"></span>Lig</button></div></div>
<div id="cz-quizview" class="cz-view" role="tabpanel" aria-labelledby="cz-tab-quiz">
<div id="cz-test-top" class="cz-top" hidden><button id="cz-close" class="cz-close" aria-label="Turdan çık"><span data-ico="close" data-size="22"></span></button><div class="cz-top-stepwrap"><div class="cz-bar"><div id="cz-fill" class="cz-fill"></div></div><span id="cz-step" aria-live="polite">1 / 5</span></div>${inkPanel('cz-ink-header',true)}</div>
<div id="cz-economy-home" hidden></div><div id="cz-economy" class="cz-economy"><div class="cz-wallet">${coinIcon('wallet')}<span class="cz-balance-label">Sikke<span id="cz-balance" aria-live="polite" aria-atomic="true">—</span></span></div><button type="button" id="cz-watch-ad" class="cz-ad-btn" aria-haspopup="dialog" aria-controls="cz-ad-modal"><span aria-hidden="true">🎬</span><span>Reklam İzle<small>+10 Sikke</small></span></button><p id="cz-economy-status" class="cz-economy-status" role="status" hidden></p></div>
<p id="cz-path-notice" class="cz-path-notice" role="status" aria-live="polite" hidden></p><details id="cz-selection" class="cz-selection"><summary aria-label="Ders ve konu seçimi"><span class="cz-selection-caption">Ders</span><strong id="cz-selection-label">Tüm dersler</strong></summary><div class="cz-selection-fields"><label>Ders<select id="cz-course-select" aria-label="Test dersi"></select></label><label id="cz-unit-field" hidden>Ünite<select id="cz-unit-select" aria-label="Test ünitesi"></select></label><label>Konu<select id="cz-topic-select" aria-label="Test konusu"></select></label><label id="cz-level-field" hidden>Seviye<select id="cz-level-select" aria-label="İngilizce seviyesi"></select></label><button type="button" id="cz-start-selection" class="cz-selection-start">Ders Yolunu Göster</button></div><p id="cz-selection-progress" class="cz-selection-progress"></p></details><div id="cz-path"></div><div id="cz-stage" class="cz-stage" hidden>${MASCOT}
<div id="cz-play"><p id="cz-practice-badge" class="cz-practice-badge" hidden>ÜCRETSİZ ALIŞTIRMA · Puan ve ödül yok</p><h2 id="cz-lesson-title" class="cz-lesson-title"></h2><div id="cz-course" class="cz-course"></div><div id="cz-poolmeta" class="cz-poolmeta"></div><figure class="cz-visual"><img id="cz-art" alt="" decoding="async" hidden><figcaption><span id="cz-artcap">Konu görseli</span><span id="cz-artcredit" class="photo-credit"></span></figcaption></figure><div id="cz-prompt" class="cz-prompt"></div><p id="cz-sentence" class="cz-sentence"></p>
<div id="cz-cloze"><input id="cz-input" class="cz-hid" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Cevabı yaz">
<label class="cz-text-answer" for="cz-answer-text">Cevabın<input id="cz-answer-text" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="160" placeholder="Cevabı yaz" aria-describedby="cz-hint-letters"></label><p id="cz-hint-letters" class="cz-hint-letters" aria-live="polite" hidden></p><div id="cz-bank" class="cz-bank"></div>
<div class="cz-actions"><button id="cz-del" class="cz-del" aria-label="Sil"><span data-ico="backsp" data-size="22"></span></button><button id="cz-check" class="cz-check" disabled>Kontrol Et</button></div></div>
<div id="cz-mc" role="group" aria-label="Seçenekler"></div><div class="cz-tools"><button type="button" id="cz-hint-btn" class="cz-hint-btn" aria-describedby="cz-economy-status"><span aria-hidden="true">💡</span><span id="cz-hint-label">İpucu Kullan</span><span class="cz-hint-cost">10 Sikke</span></button></div></div>
<div id="cz-end" class="cz-end" hidden></div></div>
<section id="cz-ink-pause" class="cz-ink-pause" role="region" aria-labelledby="cz-ink-pause-title" hidden><h2 id="cz-ink-pause-title" class="cz-ink-pause-title" tabindex="-1">Mürekkep bitti</h2><div class="cz-ink-pause-art"><span class="cz-inkwell is-empty" aria-hidden="true"></span></div><p id="cz-ink-pause-description" class="cz-ink-pause-description"></p><p id="cz-ink-pause-timer" class="cz-ink-timer" aria-live="off"></p><p id="cz-ink-checkpoint" class="cz-ink-pause-description" hidden></p><div id="cz-ink-answerfeedback" class="cz-ink-answerfeedback" hidden></div><div class="cz-ink-pause-actions"><button type="button" id="cz-ink-resume" class="cz-ghost2" disabled>Teste Devam Et</button><button type="button" id="cz-ink-buy" class="cz-ink-buy">+1 Mürekkep · 30 Sikke</button><button type="button" id="cz-ink-practice" class="cz-practice-btn">Ücretsiz Alıştırma</button><button type="button" id="cz-ink-path-btn" class="cz-ghost2">Ders Yoluna Dön</button><button type="button" id="cz-ink-league" class="cz-ghost2">Ligi Gör</button></div></section><div id="cz-drawer" class="cz-drawer" aria-live="polite"></div></div>
<div id="cz-boardview" class="cz-view" role="tabpanel" aria-labelledby="cz-tab-board" hidden><div id="cz-board" class="cz-board"></div></div></div>
<div id="cz-resource-overlay" class="cz-resource-overlay" hidden><section id="cz-resource-dialog" class="cz-resource-sheet" role="dialog" aria-modal="true" aria-labelledby="cz-resource-title" aria-describedby="cz-resource-description" tabindex="-1"><div class="cz-resource-heading"><h2 id="cz-resource-title">Kaynaklar</h2><button type="button" id="cz-resource-close" aria-label="Kaynak panelini kapat">${SVG('<path d="m6 6 12 12M18 6 6 18"/>')}</button></div><p id="cz-resource-description">Test girişleri ücretsiz. Mürekkebini bekleyerek veya isteğe bağlı bir kademe satın alarak yenileyebilirsin.</p><div id="cz-resource-wallet-slot"></div>${inkPanel('cz-ink-path')}</section></div>
<div id="cz-ad-modal" class="cz-ad-modal" role="dialog" aria-modal="true" aria-labelledby="cz-ad-title" aria-describedby="cz-ad-description" hidden><div class="cz-ad-dialog" tabindex="-1"><div class="cz-ad-heading">${coinIcon('ad')}<h2 id="cz-ad-title">Reklam simülasyonu</h2><button type="button" id="cz-ad-close" class="cz-ad-close" aria-label="Simülasyonu kapat">✕</button></div><p id="cz-ad-description">Bu bir reklam demosudur. 2,5 saniyelik simülasyonu tamamlayarak 10 Sikke kazanabilirsin. Kapatırsan veya uygulamadan ayrılırsan ödül verilmez.</p><div id="cz-ad-stage" class="cz-ad-stage"><div class="cz-ad-loader" aria-hidden="true"></div><strong id="cz-ad-countdown" role="status">+10 Sikke</strong><progress id="cz-ad-progress" max="100" value="0" aria-label="Reklam simülasyonu ilerlemesi"></progress></div><button type="button" id="cz-ad-start" class="cz-ad-start">Simülasyonu Başlat (+10 Sikke)</button></div></div>`;

// ---------- Yerel Sikke cüzdanı: lig puanından bağımsız ----------
function economyOwner() {
    try { return me() || 'guest'; } catch { return 'guest'; }
}
const walletKey = owner => SIKKE.prefix + owner;
const dailyKey = owner => DAILY_COINS.prefix + owner;
function localRewardDay(date = new Date()) {
    return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0')
        + '-' + String(date.getDate()).padStart(2, '0'); // UTC/toISOString kullanılmaz.
}
const validRewardDay = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value);
function legacyBalance(owner) {
    const raw = StudyStorage.getItem(walletKey(owner));
    const value = raw !== null && /^\d+$/.test(raw) ? Number(raw) : NaN;
    return Number.isSafeInteger(value) && value >= 0 ? value : null;
}
function rawDailyRecord(owner) {
    const raw = StudyStorage.getItem(dailyKey(owner));
    if (raw === null) return {};
    try {
        const record = JSON.parse(raw);
        if (record && typeof record === 'object' && !Array.isArray(record)) return record;
    } catch { }
    // Bozuk günlük kayıt yeniden ücretsiz ödül üretmesin; cüzdanın eski bakiyesi korunur.
    return { rewardDay:localRewardDay(), dailyTestCoinsEarned:DAILY_COINS.testCap,
        lastLoginDate:localRewardDay(), ink:null };
}
function storedBalance(owner) {
    const value = rawDailyRecord(owner).walletBalance;
    return Number.isSafeInteger(value) && value >= 0 ? value : legacyBalance(owner);
}
const readBalance = owner => storedBalance(owner) ?? SIKKE.initial; // 0 bakiye yeniden 50 olmaz.
function readDailyRecord(owner) {
    const record = rawDailyRecord(owner), today = localRewardDay();
    const savedDay = validRewardDay(record.rewardDay) ? record.rewardDay : today;
    const earned = record.dailyTestCoinsEarned === undefined ? 0 : record.dailyTestCoinsEarned;
    const safeEarned = Number.isInteger(earned) && earned >= 0 && earned <= DAILY_COINS.testCap
        ? earned : DAILY_COINS.testCap;
    const lastLoginDate = record.lastLoginDate === undefined || record.lastLoginDate === '' ? ''
        : validRewardDay(record.lastLoginDate) ? record.lastLoginDate : today;
    return { ...record, economyVersion:1, walletBalance:readBalance(owner),
        rewardDay:savedDay < today ? today : savedDay,
        dailyTestCoinsEarned:savedDay < today ? 0 : safeEarned,
        lastLoginDate,
        rewardedTestRounds:Array.isArray(record.rewardedTestRounds)
            ? record.rewardedTestRounds.filter(id => typeof id === 'string' && id.length > 0 && id.length <= 160)
                .slice(-DAILY_COINS.receipts) : [] };
}
function economyNotice(text = '', ms = 0) {
    clearTimeout(economyTimer);
    const line = g('cz-economy-status'); if (!line) return;
    line.textContent = text; line.hidden = !text;
    const pathLine = g('cz-path-notice');
    if (pathLine) { pathLine.textContent = text; pathLine.hidden = !text || viewMode !== 'path' || g('cz-quizview').hidden || !!resourcePanel; }
    if (text && ms) economyTimer = setTimeout(() => { economyNotice(); updateHint(); }, ms);
}
function refreshWallet() {
    walletOwner = economyOwner(); walletBalance = readBalance(walletOwner);
    // Başlangıç kaydı da harcamalarla aynı kilitte yapılır; diğer sekmenin yeni bakiyesini ezmez.
    if (storedBalance(walletOwner) === null && !walletInitialising.has(walletOwner)) {
        const owner = walletOwner; walletInitialising.add(owner);
        changeWallet(owner, () => ({ delta:0 })).finally(() => walletInitialising.delete(owner));
    }
    if (g('cz-balance')) g('cz-balance').textContent = String(walletBalance);
    if (g('cz-resource-coins')) g('cz-resource-coins').textContent = String(walletBalance);
    if (g('cz-watch-ad')) g('cz-watch-ad').disabled = !!adJob;
    updateHint(); refreshInk();
}

// Yalnız görünüm: mevcut kaynak kontrolleri taşınır, bakiye/işlem mantığı çoğaltılmaz.
function syncResourceVisibility() {
    const path = viewMode === 'path' && !g('cz-quizview').hidden;
    g('cz-resource-pill').hidden = !path;
    g('cloze-page').querySelector('.cz-brand-row').hidden = !path;
    g('cloze-page').querySelector('.cz-heading').dataset.pathHeader = String(path);
    const line = g('cz-path-notice');
    line.hidden = !path || !line.textContent || !!resourcePanel;
}
function closeResources(restoreFocus = true) {
    const job = resourcePanel; if (!job) return;
    resourcePanel = null;
    document.removeEventListener('keydown',job.keyboard,true);
    g('cz-resource-overlay').hidden = true;
    g('cz-resource-pill').setAttribute('aria-expanded','false');
    g('cz-economy-home').after(g('cz-economy'));
    g('cz-ink-path').hidden = true;
    job.inert.forEach(([node,previous]) => { node.inert = previous; });
    syncResourceVisibility();
    if (restoreFocus && viewMode === 'path' && !g('cz-quizview').hidden && g('cloze-page').classList.contains('active'))
        g('cz-resource-pill').focus({preventScroll:true});
}
function openResources() {
    if (resourcePanel || viewMode !== 'path' || g('cz-quizview').hidden || !g('cloze-page').classList.contains('active')
        || document.hidden || adJob || inkBuyConfirmation) return;
    const overlay = g('cz-resource-overlay'), dialog = g('cz-resource-dialog');
    const job = {owner:economyOwner(),inert:[]};
    job.keyboard = event => {
        if (resourcePanel !== job) return;
        if (event.key === 'Escape') {event.preventDefault();event.stopImmediatePropagation();closeResources();return;}
        if (event.key !== 'Tab') return;
        const buttons = [...dialog.querySelectorAll('button:not(:disabled)')].filter(button => button.getClientRects().length && !button.closest('[hidden]'));
        const first = buttons[0], last = buttons[buttons.length-1];
        if (!first) {event.preventDefault();dialog.focus();return;}
        if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {event.preventDefault();last.focus();}
        else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {event.preventDefault();first.focus();}
    };
    resourcePanel = job;
    [g('cloze-page').querySelector('.cz-wrap'),document.querySelector('.bottom-nav')].filter(Boolean).forEach(node => {job.inert.push([node,node.inert]);node.inert = true;});
    g('cz-resource-wallet-slot').append(g('cz-economy'));
    g('cz-ink-path').hidden = false; overlay.hidden = false;
    g('cz-resource-pill').setAttribute('aria-expanded','true');
    document.addEventListener('keydown',job.keyboard,true);
    refreshWallet(); syncResourceVisibility(); g('cz-resource-close').focus({preventScroll:true});
}
// Aynı owner için bütün cüzdan işlemleri aynı Web Lock'u kullanır.
// Bakiye ve günlük makbuz tek StudyStorage kaydına birlikte yazılır; ayrı iki yazımın
// arasında kapanan sayfa çift ödül oluşturamaz. Eski Sikke anahtarı sayısal aynadır.
function changeWallet(owner, operation) {
    const commit = locked => {
        if (owner !== economyOwner()) return { ok:false, reason:'changed' };
        const record = readDailyRecord(owner), balance = record.walletBalance, plan = operation(balance, record);
        if (!plan) return { ok:false, reason:'cancelled' };
        if (!Number.isSafeInteger(plan.delta)) return { ok:false, reason:'balance' };
        // Kilit olmadan pozitif bakiye artışı verilmez; uygulamanın diğer ekranları çalışır.
        if ((plan.delta > 0 || plan.requireLock) && !locked) return { ok:false, reason:'lock' };
        const value = balance + plan.delta;
        if (!Number.isSafeInteger(value) || value < 0) return { ok:false, reason:'balance' };
        const key = dailyKey(owner), previous = StudyStorage.getItem(key);
        const next = { ...record, ...plan.record, walletBalance:value };
        if (!Number.isInteger(next.dailyTestCoinsEarned) || next.dailyTestCoinsEarned < 0
            || next.dailyTestCoinsEarned > DAILY_COINS.testCap || !validRewardDay(next.rewardDay)
            || (next.lastLoginDate !== '' && !validRewardDay(next.lastLoginDate)))
            return { ok:false, reason:'record' };
        const persistent = StudyStorage.setItem(key, JSON.stringify(next));
        if (plan.requirePersistent && !persistent) {
            // StudyStorage belleğe düşmüş olsa da kalıcı makbuz yoksa günlük ödül verilmez.
            if (previous === null) StudyStorage.removeItem(key); else StudyStorage.setItem(key, previous);
            refreshWallet();
            return { ok:false, reason:'storage' };
        }
        StudyStorage.setItem(walletKey(owner), String(value)); // Eski sayısal bakiye ile uyumluluk.
        plan.apply?.(); // Ücret ve soruya ait ipucu aynı senkron işlemde tamamlanır.
        refreshWallet();
        return { ok:true, balance:value, persistent, delta:plan.delta, result:plan.result || null };
    };
    const run = () => navigator.locks?.request
        ? navigator.locks.request('lessogro-sikke:' + walletKey(owner), { mode:'exclusive' }, lock => commit(!!lock))
        : commit(false);
    const task = walletQueue.then(run).catch(() => ({ ok:false, reason:'storage' }));
    walletQueue = task.then(() => {});
    return task;
}

// ---------- Kalıcı Mürekkep: Sikke ile aynı kayıt ve aynı Web Lock ----------
function inkState() { return StudyInk.state(readDailyRecord(economyOwner())); }
function inkCountdown(view) {
    if (view.full) return 'Dolu · En fazla 5 kademe';
    const seconds = Math.max(0,Math.ceil(view.remainingMs / 1000));
    return 'Sonraki +1: ' + Math.floor(seconds / 60).toString().padStart(2,'0') + ':' + (seconds % 60).toString().padStart(2,'0');
}
function refreshInk(allowSync = true) {
    if (!window.StudyInk || !g('cz-ink-header')) return;
    const owner = economyOwner(), view = inkState();
    const lost = lastInkOwner === owner && lastInkLevel !== null && view.level < lastInkLevel;
    const capsule = g('cz-resource-pill');
    g('cz-resource-ink').textContent = view.level + '/5';
    capsule.setAttribute('aria-label',walletBalance + ' Sikke. Mürekkep: ' + view.level + ' / 5. Kaynak seçeneklerini aç');
    capsule.title = inkCountdown(view);
    capsule.querySelector('.cz-inkwell').classList.toggle('is-empty',view.level === 0);
    if (lost) {capsule.classList.remove('is-losing');void capsule.getBoundingClientRect();capsule.classList.add('is-losing');setTimeout(() => capsule.classList.remove('is-losing'),700);}
    [g('cz-ink-header'),g('cz-ink-path')].forEach(panel => {
        panel.classList.toggle('is-empty',view.level === 0);
        panel.setAttribute('aria-label','Mürekkep: ' + view.level + ' / 5. ' + inkCountdown(view));
        panel.querySelector('.cz-ink-count').textContent = view.level + ' / 5';
        panel.querySelector('.cz-ink-timer').textContent = inkCountdown(view);
        const well = panel.querySelector('.cz-inkwell'); well.classList.toggle('is-empty',view.level === 0);
        panel.querySelectorAll('.cz-ink-drop').forEach((drop,index) => {
            drop.classList.toggle('is-filled',index < view.level);
            if (lost && index >= view.level && index < lastInkLevel) {
                drop.classList.remove('is-lost'); void drop.getBoundingClientRect(); drop.classList.add('is-lost');
                setTimeout(() => drop.classList.remove('is-lost'),700);
            }
        });
        if (lost) { panel.classList.remove('is-losing'); void panel.getBoundingClientRect(); panel.classList.add('is-losing'); setTimeout(() => panel.classList.remove('is-losing'),700); }
    });
    lastInkOwner = owner; lastInkLevel = view.level;
    document.querySelectorAll('#cloze-page .cz-ink-buy').forEach(button => {
        button.disabled = inkBuyBusy || view.full || !navigator.locks?.request || !!S?.practice;
        button.title = view.full ? 'Mürekkep zaten 5/5.' : !navigator.locks?.request ? 'Güvenli satın alma bu tarayıcıda desteklenmiyor. Ücretsiz alıştırma yapabilirsin.'
            : readBalance(owner) < StudyInk.COST ? 'Bir kademe için 30 Sikke gerekir. Beklemek veya ücretsiz alıştırma yapmak da mümkün.' : 'Onayından sonra 30 Sikke ile yalnızca bir kademe eklenir.';
    });
    g('cz-ink-pause-timer').textContent = inkCountdown(view);
    const resume = g('cz-ink-resume'); resume.disabled = view.level < 1 || !!S?.q?.inkBusy;
    resume.textContent = S && !S.practice && !S.ended ? 'Aynı Teste Devam Et' : 'Teste Başla';
    g('cz-ink-pause').querySelector('.cz-inkwell').classList.toggle('is-empty',view.level === 0);
    if (view.level === 0 && S && S.economyOwner === owner && S.user === me() && !S.practice && !S.ended && viewMode === 'quiz') pauseScored('empty',S);
    if (allowSync && view.needsCommit && !inkSyncJob && navigator.locks?.request) syncInk();
}
function syncInk() {
    if (inkSyncJob || !window.StudyInk) return inkSyncJob || Promise.resolve(null);
    const owner = economyOwner();
    const job = changeWallet(owner,(_balance,record) => StudyInk.regenerate(record)); inkSyncJob = job;
    job.finally(() => { if (inkSyncJob === job) inkSyncJob = null; refreshInk(false); });
    return job;
}
function startInkClock() {
    clearInterval(inkTimer); syncInk(); refreshInk(false);
    if (!document.hidden) inkTimer = setInterval(() => {
        if (g('cloze-page')?.classList.contains('active')) refreshInk();
    },1000);
}
function scoreReady() {
    if (!S || S.practice) return !!S;
    if (S.paused || S.q?.inkPending || inkState().level < 1) {
        pauseScored(S.q?.inkPending ? 'pending' : 'empty',S); return false;
    }
    return true;
}
function renderInkPause() {
    const offered = inkStartIntent?.owner === economyOwner() && inkStartIntent.user === me()
        ? StudyLessons.getLesson(inkStartIntent.lessonId) : null;
    const round = !offered && S && !S.practice && !S.ended ? S : null, view = inkState();
    const reason = round?.pauseReason || 'empty';
    g('cz-ink-pause-title').textContent = view.level === 0 ? 'Mürekkep bitti' : 'Testin duraklatıldı';
    g('cz-ink-pause-description').textContent = reason === 'storage' || reason === 'lock' || reason === 'pending'
        ? 'Yanlış cevabın kaydı henüz tamamlanmadı. Testin ve kazandığın doğru cevaplar korunuyor. Güvenli kayıt için tekrar deneyebilir veya ücretsiz alıştırmaya geçebilirsin.'
        : 'Her yanlış soru yalnızca bir kademe tüketir. Testin, cevapların ve kazandığın doğru cevaplar korunuyor. Mürekkep 30 dakikada bir yenilenir; satın almak zorunda değilsin.';
    if (!round) g('cz-ink-pause-description').textContent = 'Puanlı bir teste başlamak için en az bir kademe gerekir; başlangıçta Mürekkep harcanmaz. Kayıtlı testin varsa korunur. 30 dakikalık yenilenmeyi bekleyebilir veya ücretsiz alıştırma yapabilirsin.';
    if (offered) g('cz-ink-pause-description').textContent = offered.course + ' · ' + offered.title + ' için Mürekkep bekleniyor. Kayıtlı diğer testin korunur; Mürekkep hazır olduğunda seçtiğin ders açılır. Ücretsiz alıştırma yapabilirsin.';
    else if (view.level > 0 && !round.q?.inkPending) g('cz-ink-pause-description').textContent = 'Mürekkebin hazır. Cevapların ve tur puanın korunuyor; Aynı Teste Devam Et ile kaldığın yerden sürdürebilirsin.';
    const checkpoint = g('cz-ink-checkpoint'); checkpoint.hidden = !round;
    if (round) checkpoint.textContent = 'Yanıtlanan: ' + Math.min(TOTAL,round.done + (round.q?.feedback ? 1 : 0)) + '/5 · Korunan tur puanı: ' + calcPoints(round.first,round.retryOk,round.total) + '/100 (test bitince kaydedilir).';
    const feedback = g('cz-ink-answerfeedback'), q = round?.q;
    feedback.hidden = !q?.feedback;
    if (q?.feedback) feedback.innerHTML = `<strong>Son cevabın: ${esc(q.lastAnswer || '—')}</strong><p>Doğru cevap: <b lang="${lang(q.f)}">${esc(q.word)}</b></p>${authoredExplanation(q.f) ? '<p>' + authoredExplanation(q.f) + '</p>' : ''}`;
    refreshInk(false);
}
function pauseScored(reason = 'empty',round = S) {
    if (round?.practice) return;
    if (round && !round.ended) {
        round.paused = true; round.pauseReason = reason; persistDraft(false,round);
        if (S !== round) return;
    }
    const wasPaused = viewMode === 'paused'; closeDrawer(); closeAd(false); setView('paused'); renderInkPause();
    if (!wasPaused) g('cz-ink-pause-title').focus({preventScroll:true});
}
async function consumeWrongInk(round,q) {
    if (round.practice || q.inkCharged || q.inkBusy) return;
    q.inkPending = true; q.inkBusy = true; persistDraft(false,round);
    let outcome;
    try {
        outcome = await changeWallet(round.economyOwner,(_balance,record) => StudyInk.consume(record,round.clientId,q.f.key));
    } catch (_) { outcome = {ok:false,reason:'storage'}; }
    q.inkBusy = false;
    if (round.economyOwner !== economyOwner() || round.user !== me()) return;
    const reason = outcome.result?.reason;
    if (outcome.ok && (reason === 'consumed' || reason === 'duplicate')) {
        q.inkCharged = true; q.inkPending = false;
    }
    const failed = q.inkPending;
    if (failed || inkState().level === 0) { round.paused = true; round.pauseReason = failed ? (outcome.ok ? 'pending' : outcome.reason || 'storage') : 'empty'; }
    persistDraft(false,round); refreshInk(false);
    if (S === round && !round.ended) {
        if (round.paused) pauseScored(round.pauseReason,round);
        else updateFeedbackControls();
    }
}
function updateFeedbackControls() {
    const blocked = !!S && !S.practice && (!!S.q?.inkPending || !!S.q?.inkBusy || S.paused || inkState().level < 1);
    ['cz-next','cz-retry'].forEach(id => { const button = g(id); if (button) button.disabled = blocked; });
}
async function resumeScored() {
    if (inkState().level < 1) return refreshInk();
    if (inkStartIntent?.owner === economyOwner() && inkStartIntent.user === me()) {
        const offered = StudyLessons.getLesson(inkStartIntent.lessonId);
        if (offered && StudyLessons.state(offered,prog()) !== 'locked') return start(offered);
        inkStartIntent = null;
    }
    if (S?.practice) { persistDraft(); S = scoredRound && scoredRound.economyOwner === economyOwner() ? scoredRound : null; }
    if (!S || S.ended || S.economyOwner !== economyOwner() || S.user !== me()) {
        const saved = readDraft();
        if (saved) return resumeDraft();
        const lesson = StudyLessons.getLesson(inkOfferLessonId) || chooseScoredLesson();
        if (lesson) return start(lesson);
        return showPath();
    }
    const round = S, q = S.q;
    if (q?.inkBusy) return;
    if (q?.inkPending) {
        await consumeWrongInk(round,q);
        if (S !== round || q.inkPending || inkState().level < 1) return;
    }
    round.paused = false; round.pauseReason = ''; persistDraft();
    showTab('quiz',true); setView('quiz');
    if (round.done === TOTAL) return finish();
    drawQuestion(q,true);
}
// Yalnız puanlı oturuma dönüş için: karma alıştırma bu seçiciyi kullanmaz.
function chooseScoredLesson() {
    const eligible = eligibleUnits().flatMap(unit => unit.lessons).filter(lesson => StudyLessons.state(lesson,prog()) !== 'locked');
    const offered = StudyLessons.getLesson(inkOfferLessonId);
    if (offered && StudyLessons.state(offered,prog()) !== 'locked' && (viewMode === 'paused' || eligible.some(lesson => lesson.id === offered.id))) return offered;
    const roundLesson = S?.lessonId && StudyLessons.getLesson(S.lessonId);
    if (roundLesson && (viewMode !== 'path' || eligible.some(lesson => lesson.id === roundLesson.id))) return roundLesson;
    const saved = readDraft(), savedLesson = saved && StudyLessons.getLesson(saved.lessonId);
    if (savedLesson && eligible.some(lesson => lesson.id === savedLesson.id)) return savedLesson;
    return eligible[0] || null;
}
function startPractice() {
    if (S?.finalizing) return economyNotice('Test sonucunun kaydı tamamlanıyor; birazdan alıştırmaya geçebilirsin.',4000);
    const pick = StudyPractice.take(me());
    if (pick.length !== TOTAL) return economyNotice('Karma alıştırma için beş kullanılabilir soru bulunamadı.',5000);
    persistDraft(); closeAd(false); economyNotice();
    if (S && !S.practice && !S.ended) scoredRound = S;
    const flip = Math.random() < .5;
    const questions = pick.map((f,k) => makeQ({f,i:f.key},((k % 2 === 0) === flip) ? 'cloze' : 'mc'));
    S = buildRound(null,questions,{practice:true});
    showTab('quiz',true); setView('quiz'); next();
}
function closeInkPurchase(keepBusy = false) {
    const job = inkBuyConfirmation; if (!job) return;
    inkBuyConfirmation = null; job.wrap.classList.remove('active'); job.wrap.querySelectorAll('button').forEach(button => {button.disabled = true;});
    document.removeEventListener('keydown',job.keyboard,true);
    job.inert.forEach(([node,previous]) => { node.inert = previous; });
    setTimeout(() => job.wrap.remove(),200);
    if (!keepBusy) inkBuyBusy = false;
    refreshInk(false);
    if (job.focus?.isConnected && !job.focus.disabled) job.focus.focus({preventScroll:true});
}
function buyInk() {
    if (inkBuyBusy || inkBuyConfirmation || S?.practice) return;
    const owner = economyOwner(), view = inkState();
    if (view.full) return economyNotice('Mürekkep zaten 5/5.',4000);
    if (readBalance(owner) < StudyInk.COST) return economyNotice('Bir kademe için 30 Sikke gerekir. Bekleyebilir veya ücretsiz alıştırma yapabilirsin.',6000);
    if (!navigator.locks?.request) return economyNotice('Güvenli satın alma bu tarayıcıda desteklenmiyor. Ücretsiz alıştırma yapabilirsin.',6000);
    inkBuyBusy = true;
    const transactionId = crypto.randomUUID?.() || 'ink-' + Date.now() + '-' + Math.random().toString(36).slice(2);
    const wrap = document.createElement('div'); wrap.className = 'ask-overlay';
    wrap.innerHTML = '<div class="ask-box" role="dialog" aria-modal="true" aria-labelledby="cz-ink-buy-title" aria-describedby="cz-ink-buy-description"><h4 id="cz-ink-buy-title">Bir kademe Mürekkep eklensin mi?</h4><p id="cz-ink-buy-description">30 Sikke harcanır ve yalnızca +1 Mürekkep eklenir. Tam dolum yapılmaz. Beklemek veya ücretsiz alıştırma yapmak ücretsizdir.</p><div class="ask-actions"><button type="button" class="ask-no">Vazgeç</button><button type="button" class="ask-yes">30 Sikke · +1 Mürekkep</button></div></div>';
    const job = {wrap,owner,transactionId,confirmed:false,focus:document.activeElement,inert:[]};
    job.keyboard = event => {
        if (inkBuyConfirmation !== job) return;
        if (event.key === 'Escape') {event.preventDefault();event.stopImmediatePropagation();closeInkPurchase();}
        if (event.key === 'Tab') {
            const first = wrap.querySelector('.ask-no'), last = wrap.querySelector('.ask-yes');
            if (event.shiftKey && (document.activeElement === first || !wrap.contains(document.activeElement))) {event.preventDefault();last.focus();}
            else if (!event.shiftKey && (document.activeElement === last || !wrap.contains(document.activeElement))) {event.preventDefault();first.focus();}
        }
    };
    [g('cloze-page').querySelector('.cz-wrap'),document.querySelector('.bottom-nav')].filter(Boolean).forEach(node => {job.inert.push([node,node.inert]);node.inert = true;});
    inkBuyConfirmation = job; document.body.append(wrap); document.addEventListener('keydown',job.keyboard,true);
    wrap.querySelector('.ask-no').onclick = () => {if(inkBuyConfirmation === job)closeInkPurchase();};
    wrap.addEventListener('click',event => {if(inkBuyConfirmation === job && event.target === wrap)closeInkPurchase();});
    wrap.querySelector('.ask-yes').onclick = async () => {
        if (job.confirmed || inkBuyConfirmation !== job || owner !== economyOwner()) return;
        job.confirmed = true; wrap.querySelectorAll('button').forEach(button => {button.disabled = true;}); closeInkPurchase(true);
        try {
            const outcome = await changeWallet(owner,(balance,record) => StudyInk.purchase(balance,record,transactionId));
            if (owner !== economyOwner()) return;
            const reason = outcome.result?.reason;
            if (outcome.ok && (reason === 'purchased' || reason === 'duplicate')) {
                if (reason === 'purchased') sfx('coin');
                economyNotice(reason === 'purchased' ? '+1 Mürekkep eklendi. −30 Sikke.' : 'Bu satın alma daha önce işlendi.',6000);
            } else economyNotice(reason === 'full' ? 'Mürekkep zaten 5/5; Sikke harcanmadı.' : reason === 'insufficient' ? 'Yetersiz Sikke; bakiye değişmedi.' : 'Satın alma kaydedilemedi; bakiye değişmedi. Ücretsiz alıştırma yapabilirsin.',6000);
        } finally {inkBuyBusy = false;refreshWallet();if(viewMode === 'paused')renderInkPause();}
    };
    refreshInk(false); requestAnimationFrame(() => {if(inkBuyConfirmation === job){wrap.classList.add('active');wrap.querySelector('.ask-no').focus();}});
}

// ---------- Sınırlı günlük ödüller: cüzdanla aynı kilit ve aynı atomik kayıt ----------
function dailySessionReady() {
    const setup = g('setup-page');
    return !document.hidden && (!setup || setup.style.display === 'none');
}
function hideLoginRewardNotice() {
    clearTimeout(loginNoticeTimer);
    const notice = g('cz-login-reward-notice'); if (notice) notice.hidden = true;
}
function showLoginRewardNotice() {
    let notice = g('cz-login-reward-notice');
    if (!notice) {
        notice = document.createElement('div'); notice.id = 'cz-login-reward-notice';
        notice.setAttribute('role', 'status'); notice.setAttribute('aria-live', 'polite');
        notice.setAttribute('aria-atomic', 'true');
        notice.style.cssText = 'position:fixed;top:max(14px,env(safe-area-inset-top));left:50%;'
            + 'transform:translateX(-50%);z-index:10001;max-width:calc(100vw - 32px);'
            + 'box-sizing:border-box;padding:11px 16px;border-radius:16px;'
            + 'background:var(--app-accent-bg,#201b11);border:1px solid var(--app-accent-border,#8a642c);'
            + 'color:var(--app-accent-text,#fbbf24);font:600 13px/1.45 system-ui,sans-serif;text-align:center;'
            + 'box-shadow:var(--app-shadow,0 8px 28px rgba(0,0,0,.25));pointer-events:none';
        document.body.append(notice);
    }
    clearTimeout(loginNoticeTimer);
    notice.textContent = 'Günlük Giriş Ödülü: +3 Sikke 🪙'; notice.hidden = false;
    loginNoticeTimer = setTimeout(hideLoginRewardNotice, 2000);
}
function claimDailyLogin() {
    if (!dailySessionReady()) return Promise.resolve({ ok:false, reason:'inactive' });
    const owner = economyOwner();
    if (loginRewardJobs.has(owner)) return loginRewardJobs.get(owner);
    const job = changeWallet(owner, (_balance, record) => {
        if (!dailySessionReady()) return null;
        const today = localRewardDay();
        if (record.rewardDay > today || record.lastLoginDate >= today)
            return { delta:0, result:{ kind:'login', coins:0, reason:'claimed' } };
        return { delta:DAILY_COINS.login, requirePersistent:true,
            record:{ lastLoginDate:today }, result:{ kind:'login', coins:DAILY_COINS.login } };
    }).then(outcome => {
        if (outcome.ok && outcome.result?.coins > 0 && owner === economyOwner() && dailySessionReady()) {
            showLoginRewardNotice(); sfx('coin');
        }
        return outcome;
    }).finally(() => { if (loginRewardJobs.get(owner) === job) loginRewardJobs.delete(owner); });
    loginRewardJobs.set(owner, job);
    return job;
}
function scheduleDailyBoundary() {
    clearTimeout(dailyBoundaryTimer);
    if (document.hidden) return;
    const midnight = new Date(); midnight.setHours(24, 0, 0, 100);
    dailyBoundaryTimer = setTimeout(() => {
        claimDailyLogin(); scheduleDailyBoundary();
    }, Math.max(100, midnight.getTime() - Date.now()));
}
function checkDailyAccess() {
    scheduleDailyBoundary();
    // Giriş/çıkış olayının DOM ve hesap güncellemeleri tamamlansın.
    Promise.resolve().then(() => claimDailyLogin());
}
function awardTestCoins(round, points) {
    if (round.practice) return Promise.resolve({ok:false,reason:'practice'});
    if (round.coinRewardJob) return round.coinRewardJob;
    const owner = round.economyOwner;
    const requested = points >= 80 ? 2 : points >= 50 ? 1 : 0;
    round.coinRewardJob = changeWallet(owner, (_balance, record) => {
        if (!round.ended || !round.total || round.done < round.total) return null;
        const today = localRewardDay();
        if (record.rewardDay > today)
            return { delta:0, result:{ kind:'test', coins:0, reason:'date', dailyEarned:record.dailyTestCoinsEarned } };
        if (record.rewardedTestRounds.includes(round.clientId))
            return { delta:0, result:{ kind:'test', coins:0, reason:'claimed', dailyEarned:record.dailyTestCoinsEarned } };
        const remaining = DAILY_COINS.testCap - record.dailyTestCoinsEarned;
        if (remaining <= 0)
            return { delta:0, result:{ kind:'test', coins:0, reason:'cap', dailyEarned:DAILY_COINS.testCap, capped:true } };
        const coins = Math.min(requested, remaining);
        if (!coins) return { delta:0, result:{ kind:'test', coins:0, reason:'score', dailyEarned:record.dailyTestCoinsEarned } };
        const dailyEarned = record.dailyTestCoinsEarned + coins;
        return { delta:coins, requirePersistent:true,
            record:{ dailyTestCoinsEarned:dailyEarned,
                rewardedTestRounds:[...record.rewardedTestRounds, round.clientId].slice(-DAILY_COINS.receipts) },
            result:{ kind:'test', coins, dailyEarned, capped:dailyEarned === DAILY_COINS.testCap } };
    });
    return round.coinRewardJob;
}
function renderCoinReward(round, outcome, line) {
    if (S !== round || !line?.isConnected || round.economyOwner !== economyOwner()) return;
    if (!outcome.ok) {
        line.textContent = outcome.reason === 'changed' ? '' : 'Sikke ödülü şu anda kaydedilemedi; bakiyen değişmedi.';
        return;
    }
    const reward = outcome.result;
    if (reward?.coins > 0) {
        line.textContent = '+' + reward.coins + ' Sikke kazandın! · Günlük test ödülü: '
            + reward.dailyEarned + '/' + DAILY_COINS.testCap;
        sfx('coin');
    } else if (reward?.reason === 'score') line.textContent = 'Bu testten Sikke kazanılmadı. Ödül için en az %50 puan gerekir.';
    else if (reward?.reason === 'claimed') line.textContent = 'Bu testin Sikke ödülü daha önce işlendi.';
    else if (reward?.reason === 'date') line.textContent = 'Test ödülünün gün kaydı değişti; yeni bir test çözebilirsin.';
    else line.textContent = '';
    if (reward?.capped) {
        const limitText = 'Günlük test ödülü limitine ulaştın';
        line.textContent += (line.textContent ? ' · ' : '') + limitText;
        if (g('cloze-page')?.classList.contains('active')) economyNotice(limitText, 6000);
    }
}
function availableHint(q = S?.q) {
    if (!q || q.hintUsed) return [];
    if (q.kind === 'mc') return q.opts.map((value, index) => ({ value, index }))
        .filter(item => lc(item.value, q.f) !== lc(q.word, q.f)).map(item => item.index);
    return S.chars.map((ch, index) => !ch && index >= S.start && isCh([...q.word][index]) ? index : -1).filter(index => index >= 0);
}
function updateHint() {
    const btn = g('cz-hint-btn'); if (!btn) return;
    const q = S?.q, candidates = availableHint(q);
    const playable = !!S && !S.practice && !S.paused && viewMode === 'quiz' && !S.locked && !S.ended;
    const enoughSlots = q?.kind === 'mc' ? candidates.length >= 2 : candidates.length > 0;
    btn.disabled = !playable || !!adJob || hintBusy || !!q?.hintUsed || !enoughSlots || walletBalance < SIKKE.hint;
    g('cz-hint-label').textContent = q?.hintUsed ? 'İpucu Kullanıldı' : 'İpucu Kullan';
    btn.title = q?.hintUsed ? 'Bu soruda ipucu bir kez kullanıldı.' : walletBalance < SIKKE.hint
        ? 'Yetersiz Sikke! Reklam izleyerek sikke kazanabilirsin.'
        : !enoughSlots ? 'İpucu için boş bir harf kutusu bırak.'
        : q?.kind === 'mc' ? 'İki yanlış seçenek elenir.' : 'En fazla iki boş kutuya doğru harf yerleştirilir.';
    const lowBalance = 'Yetersiz Sikke! Reklam izleyerek sikke kazanabilirsin.';
    if (walletBalance >= SIKKE.hint && g('cz-economy-status').textContent === lowBalance) economyNotice();
    if (playable && walletBalance < SIKKE.hint && !g('cz-economy-status').textContent) economyNotice(lowBalance);
}
function restoreHint(q) {
    if (q.kind === 'cloze') {
        q.hintPositions.forEach(index => { S.chars[index] = lc([...q.word][index], q.f); });
    } else {
        q.eliminatedIndices.forEach(index => {
            const btn = S.optBtns[index]; if (!btn) return;
            btn.disabled = true; btn.hidden = true; btn.classList.add('cz-eliminated');
            btn.setAttribute('aria-hidden', 'true');
        });
    }
}
async function useHint() {
    if (!active() || S.practice || !scoreReady() || S.locked || S.ended || hintBusy || adJob || S.q.hintUsed) return;
    const round = S, q = S.q, owner = economyOwner();
    hintBusy = true; updateHint();
    let lack = false;
    try {
        const outcome = await changeWallet(owner, balance => {
            if (S !== round || S.q !== q || !active() || S.locked || S.ended || q.hintUsed || adJob) return null;
            const candidates = availableHint(q);
            if (!candidates.length || (q.kind === 'mc' && candidates.length < 2)) return null;
            if (balance < SIKKE.hint) { lack = true; return null; }
            const chosen = shuffle(candidates.slice()).slice(0, 2);
            return { delta:-SIKKE.hint, apply:() => {
                q.hintUsed = true;
                if (q.kind === 'mc') q.eliminatedIndices = chosen; else q.hintPositions = chosen;
                restoreHint(q);
                if (q.kind === 'cloze') paint();
                persistDraft();
            } };
        });
        if (S !== round || S.q !== q || owner !== economyOwner()) return;
        if (outcome.ok) {
            sfx('coin'); sfx('hint');
            economyNotice((q.kind === 'mc' ? 'İki yanlış seçenek elendi.' : q.hintPositions.length + ' doğru harf yerleştirildi.')
                + ' −10 Sikke.' + (outcome.persistent ? '' : ' Bakiye bu oturumda korunuyor; kalıcı depolama kullanılamıyor.'), 6000);
        }
        else if (lack) economyNotice('Yetersiz Sikke! Reklam izleyerek sikke kazanabilirsin.');
        else if (outcome.reason === 'storage') economyNotice('İpucu şu anda uygulanamadı; tekrar deneyebilirsin.', 5000);
    } finally { hintBusy = false; refreshWallet(); }
}

// ---------- Mock ödüllü reklam: gerçek reklam SDK'sı çağrılmaz ----------
function closeAd(restoreFocus = true) {
    const job = adJob; if (!job) return;
    adJob = null; clearInterval(job.tick); clearTimeout(job.timer);
    job.inert.forEach(([node, previous]) => { node.inert = previous; });
    g('cz-ad-modal').hidden = true; g('cz-ad-modal').classList.remove('is-running');
    refreshWallet();
    if (restoreFocus && job.focus?.isConnected && !job.focus.disabled) job.focus.focus({ preventScroll:true });
}
function openAd() {
    if (S?.practice || adJob || !g('cloze-page').classList.contains('active') || document.hidden) return;
    g('cz-input').blur();
    adJob = { owner:economyOwner(), running:false, credited:false, focus:document.activeElement, inert:[] };
    [g('cloze-page').querySelector('.cz-wrap'), document.querySelector('.bottom-nav')].filter(Boolean).forEach(node => {
        adJob.inert.push([node, node.inert]); node.inert = true;
    });
    g('cz-ad-modal').hidden = false; g('cz-ad-modal').classList.remove('is-running');
    g('cz-ad-start').disabled = false; g('cz-ad-start').textContent = 'Simülasyonu Başlat (+10 Sikke)';
    g('cz-ad-countdown').textContent = '+10 Sikke'; g('cz-ad-progress').value = 0;
    refreshWallet(); startAd(); g('cz-ad-close').focus({ preventScroll:true });
}
function startAd() {
    const job = adJob;
    if (S?.practice || !job || job.running || job.owner !== economyOwner() || document.hidden) return;
    job.running = true; job.started = performance.now();
    g('cz-ad-start').disabled = true; g('cz-ad-start').textContent = 'Simülasyon oynatılıyor…';
    g('cz-ad-modal').classList.add('is-running');
    const tick = () => {
        if (adJob !== job) return;
        const elapsed = performance.now() - job.started;
        g('cz-ad-progress').value = Math.min(100, elapsed / SIKKE.adMs * 100);
        g('cz-ad-countdown').textContent = Math.max(1, Math.ceil((SIKKE.adMs - elapsed) / 1000)) + ' saniye';
    };
    tick(); job.tick = setInterval(tick, 150);
    job.timer = setTimeout(async () => {
        if (adJob !== job || job.credited || document.hidden) return;
        clearInterval(job.tick); g('cz-ad-progress').value = 100;
        g('cz-ad-countdown').textContent = 'Tamamlandı';
        const outcome = await changeWallet(job.owner, () => {
            if (adJob !== job || job.credited || document.hidden || !g('cloze-page').classList.contains('active')) return null;
            return { delta:SIKKE.reward, apply:() => { job.credited = true; } };
        });
        if (adJob !== job) return;
        closeAd();
        if (outcome.ok) {
            sfx('coin');
            economyNotice('Reklam izlendi! +10 Sikke kazanıldı.'
                + (outcome.persistent ? '' : ' Bakiye bu oturumda korunuyor; kalıcı depolama kullanılamıyor.'), 6000);
        }
        else economyNotice('Simülasyon tamamlanamadı; tekrar deneyebilirsin.', 5000);
    }, SIKKE.adMs);
}
function adKeyboard(event) {
    if (!adJob) return;
    if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); closeAd(); return; }
    if (event.key !== 'Tab') return;
    const buttons = [...g('cz-ad-modal').querySelectorAll('button:not(:disabled)')];
    const first = buttons[0], last = buttons[buttons.length - 1];
    if ((event.shiftKey && (document.activeElement === first || !g('cz-ad-modal').contains(document.activeElement))) ||
        (!event.shiftKey && (document.activeElement === last || !g('cz-ad-modal').contains(document.activeElement)))) {
        event.preventDefault(); (event.shiftKey ? last : first)?.focus();
    }
}
window.addEventListener('storage', event => {
    const owner = economyOwner();
    if (event.key === null || event.key === walletKey(owner) || event.key === dailyKey(owner)) refreshWallet();
});

// ---------- v27: yalnız ana akışta, bağımsız kart parçaları ve ayrı efekt kanalı ----------
const FocusAudio = (() => {
    const PREF_KEY = 'Lessogro_AudioPrefs_v1';
    const Context = window.AudioContext || window.webkitAudioContext;
    const supported = !!Context;
    const FALLBACK_DNA = Object.freeze({ id:'acoustic-fallback', seed:1, root:36, scale:[0,2,4,5,7,9,11],
        mode:'major', bpm:56, stepSeconds:60/56/2, stepsPerBar:8, progression:[0,5,3,4],
        voicing:[0,2,4,6], arp:[0,null,null,null,null,null,2,null], rhythm:[.55,0,0,0,0,0,.45,0],
        wave:'sine', padWave:'sine', cutoff:900, swing:.04, attack:1.7, detune:0, release:2.8,
        timbre:'piano', pianoAttack:.06, pianoRelease:4, stringsAttack:1.7, stringRelease:2.8,
        pianoColor:.45, stringBrightness:.35, padDepth:.24, pan:0, phraseBars:4,
        leadLow:52, leadHigh:76, chordLow:45, chordHigh:72, bassLow:34, bassHigh:52,
        leadOctave:12, leadDensity:.375, stepsPerChord:16, layerStyle:'mixed',
        instrumentPalette:['piano','strings','piano','piano','strings','piano','piano','strings'],
        accentPattern:[1,.7,.8,.7,1,.7,.8,.7] });
    function describeSound(fact, seed) {
        try { return window.LessogroSoundDNA?.describe(fact, seed) || fallbackSound(fact, seed); }
        catch { return fallbackSound(fact, seed); } // DNA modülü olmasa da quiz ve efektler çalışır.
    }
    function fallbackSound(fact, seed) {
        // CDN gerektirmeyen veri modülü eksikse de farklı ziyaretler tek melodiye kilitlenmez.
        const identity = JSON.stringify([fact.key || fact.contentKey || '', fact.text || fact.explanation || '', seed]);
        return { ...FALLBACK_DNA, id:'fallback:' + identity, seed, root:36 + seed % 12,
            stepSeconds:60 / (48 + seed % 30) / 2, cutoff:760 + seed % 650,
            progression:seed & 1 ? [0,4,1,5] : [5,2,4,0] };
    }
    let prefs = {};
    try { prefs = JSON.parse(StudyStorage.getItem(PREF_KEY)) || {}; } catch { }
    let musicEnabled = typeof prefs.music === 'boolean' ? prefs.music : true;
    if (!window.StudyPreferences && typeof prefs.effects === 'boolean' && typeof isMuted !== 'undefined') isMuted = !prefs.effects;
    let ctx = null, musicBus = null, fxBus = null, musicFilter = null, suspendPending = null;
    let roomImpulse = null, roomNodes = null;
    let unlocked = false, frozen = false, mediaPaused = false, flowActive = false, revision = 0, fxEpoch = 0;
    let timer = 0, idleTimer = 0, lastTap = -Infinity;
    let desiredDNA = null, selectedIdentity = '', currentLayer = null, lastDNA = null, visit = 0;
    const fxVoices = new Set();
    const visible = () => !document.hidden && !frozen;
    const effectsEnabled = () => window.StudyPreferences
        ? window.StudyPreferences.get().effects : typeof isMuted === 'undefined' || !isMuted;
    const mainFlowVisible = () => !!g('reels-page')?.classList.contains('active')
        && !g('single-note-modal')?.classList.contains('active')
        && (!g('setup-page') || g('setup-page').style.display === 'none');
    const wantsMusic = () => supported && musicEnabled && flowActive && mainFlowVisible()
        && !!desiredDNA && !mediaPaused && visible() && unlocked;
    const hz = midi => 440 * Math.pow(2, (midi - 69) / 12);
    function persist() {
        StudyStorage.setItem(PREF_KEY, JSON.stringify({ music:musicEnabled }));
    }
    function sync() {
        const playing = wantsMusic() && ctx?.state === 'running' && !!timer;
        [g('focus-music-btn')].filter(Boolean).forEach(button => {
            button.disabled = !supported;
            button.setAttribute('aria-pressed', String(musicEnabled && supported));
            button.classList.toggle('is-paused', !!musicEnabled && !playing);
            button.title = !supported ? 'Bu tarayıcı Web Audio desteklemiyor.' : !musicEnabled ? 'Ana akış müziğini aç'
                : playing ? 'Ana akış müziğini kapat' : !mainFlowVisible() ? 'Müzik yalnız ana akışta çalar.'
                : 'Müzik bekliyor; devam etmek için ekrana dokun.';
            button.setAttribute('aria-label', !musicEnabled ? 'Müziği aç' : 'Müziği kapat');
        });
    }
    function ensure() {
        if (!supported || !unlocked || !visible()) return false;
        if (ctx && ctx.state !== 'closed') return true;
        try {
            if (ctx) { stopMusic(); clearVoices(fxVoices); fxEpoch++; }
            ctx = new Context(); acousticWaves.clear(); roomImpulse = null; roomNodes = null;
            const master = ctx.createGain(), limiter = ctx.createDynamicsCompressor();
            master.gain.value = .65;
            limiter.threshold.value = -16; limiter.knee.value = 12; limiter.ratio.value = 3;
            limiter.attack.value = .008; limiter.release.value = .25;
            musicBus = ctx.createGain(); musicBus.gain.value = 0;
            fxBus = ctx.createGain(); fxBus.gain.value = .5;
            musicFilter = ctx.createBiquadFilter(); musicFilter.type = 'lowpass';
            musicFilter.frequency.value = 1900; musicFilter.Q.value = .45;
            musicFilter.connect(musicBus); musicBus.connect(master); fxBus.connect(master);
            master.connect(limiter); limiter.connect(ctx.destination);
            // Yankı yalnız çalınan kart için kurulur; sonraki karta kuyruğu taşınmaz.
            ctx.onstatechange = () => {
                if (ctx.state !== 'running') stopTimer();
                else if (wantsMusic()) startMusic();
                else { stopMusic(); if (!visible()) suspend(); }
                sync();
            };
            return true;
        } catch { ctx = null; sync(); return false; }
    }
    function voice(frequency, at, duration, volume, type, bus, collection, attack = .02, target, detune = 0) {
        if (collection.size >= (collection === fxVoices ? 40 : 32)) return;
        const oscillator = ctx.createOscillator(), gain = ctx.createGain();
        const item = { oscillator, gain };
        oscillator.type = type; oscillator.frequency.setValueAtTime(frequency, at);
        oscillator.detune.value = detune;
        if (target) oscillator.frequency.exponentialRampToValueAtTime(target, at + duration);
        gain.gain.setValueAtTime(.0001, at);
        gain.gain.exponentialRampToValueAtTime(volume, at + Math.min(attack, duration * .45));
        gain.gain.exponentialRampToValueAtTime(.0001, at + duration);
        oscillator.connect(gain); gain.connect(bus); collection.add(item);
        oscillator.onended = () => {
            oscillator.disconnect(); gain.disconnect(); collection.delete(item);
        };
        oscillator.start(at); oscillator.stop(at + duration + .025);
    }
    function clearVoices(collection) {
        for (const item of collection) {
            item.oscillator.onended = null;
            try { item.oscillator.stop(); } catch { }
            try { item.oscillator.disconnect(); item.gain.disconnect(); } catch { }
            for (const node of item.nodes || []) { try { node.disconnect(); } catch { } }
        }
        collection.clear();
    }
    // ---------- Akustik benzeri tınılar: tek oscillator içinde yumuşak harmonikler ----------
    const acousticWaves = new Map();
    function acousticWave(kind, dna) {
        const colour = kind === 'piano' ? (dna.pianoColor ?? .45) : (dna.stringBrightness ?? .35);
        const bucket = Math.max(0, Math.min(7, Math.round(colour * 12)));
        const key = kind + ':' + bucket;
        if (acousticWaves.has(key)) return acousticWaves.get(key);
        const real = new Float32Array(9), imag = new Float32Array(9), shade = bucket / 7;
        const harmonics = kind === 'piano'
            ? [1, .22 + shade * .17, .11, .055, .026, .012, .005, .002]
            : [1, .28 + shade * .12, .17, .085, .037, .017, .007, .003];
        harmonics.forEach((weight, index) => { imag[index + 1] = weight; });
        // Varsayılan normalizasyon dalganın tepe değerini 1 ile sınırlar.
        const wave = ctx.createPeriodicWave(real, imag);
        acousticWaves.set(key, wave); return wave;
    }
    function createRoomImpulse() {
        const length = Math.ceil(ctx.sampleRate * 1.8), buffer = ctx.createBuffer(2, length, ctx.sampleRate);
        for (let channel = 0; channel < 2; channel++) {
            const data = buffer.getChannelData(channel);
            let state = (0x7134ac19 + channel * 0x9e3779b9) >>> 0, smooth = 0;
            for (let index = 0; index < length; index++) {
                state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
                const noise = state / 2147483648 - 1;
                smooth = smooth * .86 + noise * .14;
                const remaining = 1 - index / length;
                const onset = Math.min(1, index / (ctx.sampleRate * .018));
                data[index] = smooth * remaining * remaining * remaining * onset;
            }
            // İlk yansımalar küçük, yayılmış kümeler; ayrı vuruş/klik sesi oluşturmaz.
            [.027, .049, .078, .119].forEach((seconds, reflection) => {
                const offset = Math.floor((seconds + channel * .002) * ctx.sampleRate);
                for (let tap = 0; tap < 32; tap++) data[offset + tap] +=
                    Math.sin(tap / 31 * Math.PI) * .03 / (reflection + 1);
            });
        }
        return buffer;
    }
    function foldPitch(note, low, high) {
        while (note > high) note -= 12;
        while (note < low) note += 12;
        return note;
    }
    function warmVoice(layer, midi, at, hold, level, kind, role = 'lead') {
        if (layer.voices.size >= 24 || layer.disposed) return;
        const dna = layer.dna, oscillator = ctx.createOscillator(), gain = ctx.createGain();
        const toneFilter = ctx.createBiquadFilter(); toneFilter.type = 'lowpass'; toneFilter.Q.value = .38;
        const item = { oscillator, gain, nodes:[toneFilter] };
        oscillator.setPeriodicWave(acousticWave(kind, dna));
        oscillator.frequency.setValueAtTime(hz(midi), at);
        oscillator.detune.value = dna.detune * .5;
        const attack = kind === 'piano' ? (dna.pianoAttack ?? .06)
            : role === 'lead' ? Math.min(.28, dna.stringsAttack ?? 1.7) : (dna.stringsAttack ?? 1.7);
        const release = kind === 'piano' ? (dna.pianoRelease ?? 4) : (dna.stringRelease ?? 2.8);
        const end = at + attack + (kind === 'piano' ? 0 : hold) + release;
        gain.gain.setValueAtTime(0, at);
        gain.gain.linearRampToValueAtTime(level * .22, at + attack * .35);
        gain.gain.linearRampToValueAtTime(level, at + attack);
        if (kind === 'piano') {
            gain.gain.exponentialRampToValueAtTime(level * .22, at + attack + release * .52);
        } else {
            gain.gain.linearRampToValueAtTime(level * .86, at + attack + hold * .75);
            gain.gain.linearRampToValueAtTime(level * .78, at + attack + hold);
        }
        gain.gain.exponentialRampToValueAtTime(.00001, end - .03);
        gain.gain.linearRampToValueAtTime(0, end);
        const cutoff = dna.cutoff;
        toneFilter.frequency.setValueAtTime(Math.min(2100, cutoff * (kind === 'piano' ? 1.3 : 1.12)), at);
        toneFilter.frequency.exponentialRampToValueAtTime(Math.max(430, cutoff * .72), end);
        oscillator.connect(toneFilter); toneFilter.connect(gain); gain.connect(layer.filter);
        layer.voices.add(item);
        oscillator.onended = () => {
            oscillator.disconnect(); toneFilter.disconnect(); gain.disconnect(); layer.voices.delete(item);
        };
        oscillator.start(at); oscillator.stop(end + .012);
    }
    // ---------- Tek bağımsız kart katmanı: eski notalar ve yankı anında kesilir ----------
    function degreeNote(dna, degree, octave = 12) {
        const count = dna.scale.length, index = ((degree % count) + count) % count;
        return dna.root + dna.scale[index] + 12 * Math.floor(degree / count) + octave;
    }
    function disposeLayer(layer) {
        if (!layer || layer.disposed) return;
        layer.disposed = true;
        try { layer.gain.gain.cancelScheduledValues(ctx.currentTime); layer.gain.gain.setValueAtTime(0, ctx.currentTime); } catch { }
        clearVoices(layer.voices);
        for (const node of layer.nodes) { try { node.disconnect(); } catch { } }
    }
    function clearMusicLayers() {
        disposeLayer(currentLayer); currentLayer = null;
    }
    function destroyRoom() {
        if (!roomNodes) return;
        // Kaynak kesilse bile Convolver kuyruğu sürebilir: ıslak çıkışı ve işlemciyi ayır.
        try { roomNodes.wet.gain.cancelScheduledValues(ctx.currentTime); roomNodes.wet.gain.setValueAtTime(0, ctx.currentTime); } catch { }
        try { musicFilter.disconnect(roomNodes.room); } catch { }
        for (const node of Object.values(roomNodes)) { try { node.disconnect(); } catch { } }
        try { roomNodes.room.buffer = null; } catch { }
        roomNodes = null;
    }
    function createRoom() {
        destroyRoom();
        try {
            const room = ctx.createConvolver(), roomFilter = ctx.createBiquadFilter(), wet = ctx.createGain();
            if (!roomImpulse) roomImpulse = createRoomImpulse();
            room.normalize = true; room.buffer = roomImpulse;
            roomFilter.type = 'lowpass'; roomFilter.frequency.value = 1350; roomFilter.Q.value = .4;
            wet.gain.value = .12;
            roomNodes = { room, roomFilter, wet };
            musicFilter.connect(room); room.connect(roomFilter); roomFilter.connect(wet); wet.connect(musicBus);
        } catch { destroyRoom(); /* Kuru ses yolu çalışmaya devam eder. */ }
    }
    function stopTimer() { clearInterval(timer); timer = 0; }
    function stopMusic() {
        stopTimer();
        if (ctx && musicBus) {
            try { musicBus.gain.cancelScheduledValues(ctx.currentTime); musicBus.gain.setValueAtTime(0, ctx.currentTime); } catch { }
        }
        clearMusicLayers(); destroyRoom();
    }
    function createLayer(dna) {
        const now = ctx.currentTime, gain = ctx.createGain(), filter = ctx.createBiquadFilter();
        filter.type = 'lowpass'; filter.Q.value = .45;
        filter.frequency.setValueAtTime(dna.cutoff, now); gain.gain.value = 1;
        const nodes = [filter, gain];
        if (ctx.createStereoPanner) {
            const pan = ctx.createStereoPanner(); pan.pan.value = dna.pan;
            filter.connect(pan); pan.connect(gain); nodes.push(pan);
        } else filter.connect(gain);
        gain.connect(musicFilter);
        // Her ziyaret sıfırıncı adımla başlar. Önceki kartın fazı/akorları taşınmaz.
        return { dna, gain, filter, nodes, voices:new Set(), disposed:false,
            step:0, nextTime:now + .004, lastChordIndex:-1 };
    }
    function chordSteps(dna) { return dna.stepsPerChord || dna.stepsPerBar * 2; }
    function chordDegree(layer) {
        const chordIndex = Math.floor(layer.step / chordSteps(layer.dna));
        return layer.dna.progression[chordIndex % layer.dna.progression.length];
    }
    function pad(layer, at) {
        const dna = layer.dna, degree = chordDegree(layer), span = dna.stepSeconds * chordSteps(dna);
        const kind = dna.layerStyle === 'piano' ? 'piano' : 'strings';
        const hold = Math.max(.35, span - (dna.stringsAttack ?? 1.7) + .25);
        const notes = dna.voicing.map(offset => foldPitch(degreeNote(dna, degree + offset),
            dna.chordLow ?? 45, dna.chordHigh ?? 72));
        const uniqueNotes = [...new Set(notes)];
        const level = (.017 + (dna.padDepth ?? .24) * .013) / Math.sqrt(uniqueNotes.length);
        const spread = kind === 'piano' ? .025 + variation(dna.seed, layer.step + 71) * .12 : .025;
        uniqueNotes.forEach((note, index) => warmVoice(layer, note, at + index * spread, hold, level, kind, 'chord'));
        const bass = foldPitch(degreeNote(dna, degree, 0), dna.bassLow ?? 34, dna.bassHigh ?? 52);
        warmVoice(layer, bass, at, hold, .012, kind, 'chord');
        layer.lastChordIndex = Math.floor(layer.step / chordSteps(dna));
    }
    function variation(seed, step) {
        let value = Math.imul(seed ^ step, 0x45d9f3b);
        value = Math.imul(value ^ (value >>> 16), 0x45d9f3b);
        return ((value ^ (value >>> 16)) >>> 0) / 4294967296;
    }
    function scheduleLayer(layer, now) {
        if (!layer || layer.disposed) return;
        const dna = layer.dna;
        if (layer.nextTime < now - .25) layer.nextTime = now + .004;
        while (layer.nextTime < now + .25) {
            const beat = layer.step % dna.stepsPerBar;
            const bar = Math.floor(layer.step / dna.stepsPerBar), degree = chordDegree(layer);
            if (Math.floor(layer.step / chordSteps(dna)) !== layer.lastChordIndex) pad(layer, layer.nextTime);
            const arp = dna.arp[beat];
            if (arp !== null && arp !== undefined && dna.rhythm[beat] > 0) {
                const shade = variation(dna.seed, layer.step);
                const phrase = Math.floor(bar / (dna.phraseBars || 4));
                const contour = phrase % 3 === 1 ? -1 : 1;
                const offset = contour * arp + (phrase % 3 === 2 ? 2 : 0);
                const low = dna.leadLow ?? 52, high = Math.min(84, dna.leadHigh ?? 76);
                const note = foldPitch(degreeNote(dna, degree + offset, dna.leadOctave ?? 12), low, high);
                const at = Math.max(now + .003, layer.nextTime + (beat % 2 ? dna.swing * dna.stepSeconds : 0)
                    + (shade - .5) * .024);
                const accent = dna.accentPattern?.[beat] ?? 1;
                const density = dna.leadDensity ?? .375;
                const level = .029 * dna.rhythm[beat] * accent * (.94 + shade * .12)
                    * (density > .6 ? .82 : 1) * (note >= 76 ? .8 : 1);
                const kind = dna.layerStyle === 'piano' ? 'piano' : dna.layerStyle === 'strings' ? 'strings'
                    : dna.instrumentPalette?.[beat] || dna.timbre || 'piano';
                warmVoice(layer, note, at, .55 + shade * .65, level, kind);
            }
            layer.nextTime += dna.stepSeconds; layer.step++;
        }
    }
    function schedule() {
        if (!wantsMusic()) { stopMusic(); sync(); return; }
        if (ctx?.state !== 'running') { stopTimer(); return; }
        scheduleLayer(currentLayer, ctx.currentTime);
    }
    function startMusic() {
        if (!wantsMusic() || ctx?.state !== 'running' || timer) return;
        if (!currentLayer || currentLayer.dna.id !== desiredDNA.id) {
            stopMusic(); createRoom(); currentLayer = createLayer(desiredDNA);
        }
        musicBus.gain.cancelScheduledValues(ctx.currentTime);
        musicBus.gain.setValueAtTime(0, ctx.currentTime);
        // Yalnız yeni sesin 4 ms güvenli başlangıcı; eski kartla karışan crossfade yok.
        musicBus.gain.linearRampToValueAtTime(.52, ctx.currentTime + .004);
        schedule();
        if (wantsMusic() && currentLayer) timer = setInterval(schedule, 80);
        sync();
    }
    function freshSeed() {
        visit++;
        let value;
        try { const words = new Uint32Array(1); window.crypto.getRandomValues(words); value = words[0]; }
        catch { value = Math.floor(Math.random() * 4294967296); }
        return (value ^ Math.imul(visit, 0x9e3779b9)) >>> 0;
    }
    function differenceFromPrevious(dna) {
        if (!lastDNA) return 9;
        // Sadece seed/id değil, kulakta fark oluşturan bağımsız boyutlar karşılaştırılır.
        return [dna.root % 12 !== lastDNA.root % 12, dna.mode !== lastDNA.mode,
            dna.leadLow !== lastDNA.leadLow, dna.layerStyle !== lastDNA.layerStyle,
            dna.texture !== lastDNA.texture, Math.abs(dna.bpm - lastDNA.bpm) >= 8,
            dna.stepsPerChord !== lastDNA.stepsPerChord,
            String(dna.progression) !== String(lastDNA.progression), String(dna.arp) !== String(lastDNA.arp)]
            .reduce((score, changed) => score + Number(changed), 0);
    }
    function setFact(fact, options = {}) {
        const valid = fact && typeof fact === 'object' && [fact.key, fact.contentKey, fact.id,
            fact.text, fact.explanation, fact.question].some(value => String(value ?? '').trim());
        if (!mainFlowVisible() || !valid) {
            selectedIdentity = ''; desiredDNA = null; stopMusic(); reconcile(); return;
        }
        const identity = JSON.stringify([fact.key || fact.contentKey || fact.id || '',
            fact.text || fact.explanation || fact.question || '', fact.course || '', fact.topic || '']);
        if (identity === selectedIdentity && desiredDNA && !options.restart) return;
        // flowActive henüz açılmamışsa gerçek ana akış kartını yalnız hazırlayabiliriz.
        stopMusic();
        let next = null, bestRank = -1;
        for (let attempt = 0; attempt < 8; attempt++) {
            const candidate = describeSound(fact, freshSeed()), score = differenceFromPrevious(candidate);
            const distinctTexture = !lastDNA || (candidate.leadLow !== lastDNA.leadLow
                && (candidate.layerStyle !== lastDNA.layerStyle || candidate.texture !== lastDNA.texture));
            const rank = score + (distinctTexture ? 10 : 0);
            if (rank > bestRank) { next = candidate; bestRank = rank; }
            if (!lastDNA || (score >= 6 && distinctTexture)) break;
        }
        selectedIdentity = identity; desiredDNA = next; lastDNA = next;
        reconcile();
    }
    function setFlowActive(active) {
        const next = !!active && mainFlowVisible();
        if (!next) {
            flowActive = false; selectedIdentity = ''; desiredDNA = null;
            ++revision; clearTimeout(idleTimer); stopMusic(); reconcile(); return;
        }
        if (flowActive) return;
        flowActive = true; reconcile();
    }

    function suspend() {
        stopTimer(); fxEpoch++; clearVoices(fxVoices);
        if (ctx && musicBus) {
            musicBus.gain.cancelScheduledValues(ctx.currentTime);
            musicBus.gain.setValueAtTime(0, ctx.currentTime);
        }
        if (ctx && ctx.state !== 'closed' && !suspendPending) {
            try {
                const pending = ctx.suspend().catch(() => {});
                suspendPending = pending;
                pending.then(() => { if (suspendPending === pending) suspendPending = null; });
            } catch { }
        }
        sync(); // Aynı kartın AudioContext zamanı donabilir; sekme kapısı yine denetlenir.
    }
    function reconcile() {
        clearTimeout(idleTimer);
        const request = ++revision;
        if (!visible()) { suspend(); return; }
        // Hızlı arka plan/ön plan geçişinde eski suspend yeni resume'yi sonradan durdurmasın.
        if (suspendPending) {
            suspendPending.then(() => { if (request === revision && visible()) reconcile(); }).catch(() => sync());
            sync(); return;
        }
        if (!wantsMusic()) stopMusic();
        if (!unlocked || (!wantsMusic() && !effectsEnabled()) || !ensure()) {
            if (ctx?.state === 'running' && !wantsMusic() && !effectsEnabled()) {
                idleTimer = setTimeout(() => {
                    if (request === revision && !wantsMusic() && !effectsEnabled()) suspend();
                }, 150); // İki kanal da kapalıyken context CPU tüketmesin.
            }
            sync(); return;
        }
        try {
            if (ctx.state !== 'running') {
                musicBus.gain.cancelScheduledValues(ctx.currentTime);
                musicBus.gain.setValueAtTime(0, ctx.currentTime);
            }
            const resumed = ctx.state === 'running' ? Promise.resolve() : ctx.resume();
            resumed.then(() => {
                if (request !== revision) return;
                if (!visible()) { suspend(); return; }
                if (wantsMusic()) startMusic(); else stopMusic();
                sync();
            }).catch(() => sync()); // Safari yeniden dokunma isterse sessizce bekler.
        } catch { sync(); }
    }
    function unlock(event) {
        if (!event.isTrusted || !visible()) return;
        if (event.type === 'keydown' && (event.ctrlKey || event.metaKey || event.altKey || event.key === 'Escape')) return;
        unlocked = true;
        // AudioContext/resume güvenilir etkileşimin içinde, await veya timer öncesinde çağrılır.
        if (!ctx || ctx.state !== 'running' || (wantsMusic() && !timer)) reconcile();
    }
    function toggleMusic() {
        if (!supported) return;
        musicEnabled = !musicEnabled; mediaPaused = false;
        if (!musicEnabled) stopMusic();
        persist(); pauseAudio(); reconcile(); sync();
    }
    function effect(kind) {
        if (!supported || !unlocked || !visible() || !effectsEnabled() || !ensure()) return;
        if ((kind === 'tap' || kind === 'key') && performance.now() - lastTap < 35) return;
        if (kind === 'tap' || kind === 'key') lastTap = performance.now();
        const epoch = fxEpoch;
        const play = () => {
            if (epoch !== fxEpoch || !visible() || !effectsEnabled() || ctx?.state !== 'running') return;
            if (fxVoices.size > 36) return; // Hızlı girişte ses ve kaynak sayısı sınırlıdır.
            const start = ctx.currentTime + .005;
            const tone = (frequency, offset, duration, type = 'sine', volume = .16, target) =>
                voice(frequency, start + offset, duration, volume, type, fxBus, fxVoices, .012, target);
            if (kind === 'ok') { tone(784, 0, .16, 'triangle'); tone(1175, .13, .30, 'triangle'); }
            else if (kind === 'bad') tone(190, 0, .28, 'triangle', .18, 130);
            else if (kind === 'tap' || kind === 'key') tone(520, 0, .035, 'sine', .055, 310);
            else if (kind === 'coin') {
                [1319,1760,2093].forEach((frequency, index) => {
                    tone(frequency, index * .045, .20, 'sine', .13);
                    tone(frequency * 1.5, index * .045, .12, 'sine', .035);
                });
            } else if (kind === 'hint') {
                [659,988,1319].forEach((frequency, index) => tone(frequency, .17 + index * .08, .30, 'sine', .11));
            } else if (kind === 'combo') {
                [659,784,988,1319].forEach((frequency, index) => tone(frequency, index * .075, .22, 'triangle', .14));
            } else if (kind === 'win') {
                [523,659,784,1047].forEach((frequency, index) => tone(frequency, index * .12, .26, 'triangle', .16));
                [523,659,784,1047].forEach(frequency => tone(frequency, .55, .65, 'sine', .07));
            }
        };
        try {
            const resumeEffect = () => {
                if (epoch !== fxEpoch || !visible() || !effectsEnabled()) return;
                if (ctx.state === 'running') play(); else ctx.resume().then(play).catch(() => sync());
            };
            if (suspendPending) suspendPending.then(resumeEffect).catch(() => sync()); else resumeEffect();
        } catch { }
    }
    function setMediaPaused(paused) {
        const next = !!paused; if (mediaPaused === next) return;
        mediaPaused = next;
        if (next) stopMusic();
        reconcile();
    }
    window.addEventListener('lessogro:effects-changed', () => {
        if (!effectsEnabled()) { fxEpoch++; clearVoices(fxVoices); }
        reconcile(); sync();
    });
    window.addEventListener('storage', event => {
        if (event.key !== PREF_KEY && event.key !== null) return;
        let value;
        try { value = JSON.parse(StudyStorage.getItem(PREF_KEY)); } catch { return; }
        if (!value) return;
        if (typeof value.music === 'boolean') musicEnabled = value.music;
        if (!window.StudyPreferences && typeof value.effects === 'boolean' && typeof isMuted !== 'undefined') isMuted = !value.effects;
        if (!effectsEnabled()) { fxEpoch++; clearVoices(fxVoices); }
        pauseAudio(); reconcile(); sync();
    });
    document.addEventListener('pointerup', unlock, true);
    document.addEventListener('click', unlock, true);
    document.addEventListener('keydown', unlock, true);
    if (!window.PointerEvent) document.addEventListener('touchend', unlock, { capture:true, passive:true });
    document.addEventListener('visibilitychange', reconcile);
    window.addEventListener('pagehide', () => { frozen = true; reconcile(); });
    window.addEventListener('pageshow', () => { frozen = false; reconcile(); });
    return { toggleMusic, sync, sfx:effect, reconcile, setMediaPaused, setFact, setFlowActive,
        currentDNA:() => desiredDNA,
        get managesMusic() { return supported; },
        playing:() => !!timer && ctx?.state === 'running' && wantsMusic() };
})();
window.LessogroAudio = FocusAudio;
function sfx(kind) { FocusAudio.sfx(kind); }


// ---------- Soru verisi ----------
// Anahtar terimi cümlede tam kelime olarak bulur (harf/rakam komşusu olmamalı).
function locate(text, word, fact) {
    return StudyBank.locate(text, word, lang(fact));
}
function makeQ(x, kind) {
    const f = x.f, i = locate(f.text, f.blank, f), word = f.text.slice(i, i + f.blank.length);
    const aliases = [word, ...(Array.isArray(f.acceptedAnswers) ? f.acceptedAnswers : []),
        ...(Array.isArray(f.answers) ? f.answers : [])].filter(value => typeof value === 'string' && value.trim());
    const excluded = new Set(aliases.map(value => StudyBank.normalize(value,lang(f))));
    const candidates = [...f.wrong, ...StudyBank.facts.filter(item => item.course === f.course).flatMap(item => item.wrong || [])];
    const wrong = [...new Map(candidates.filter(value => typeof value === 'string' && !excluded.has(StudyBank.normalize(value,lang(f))))
        .map(value => [StudyBank.normalize(value,lang(f)),value])).values()].slice(0,3);
    return { f, id:x.i, kind, i, word, accepted:aliases, retried:false, feedback:false,
        hintUsed:false, hintPositions:[], eliminatedIndices:[], attempts:[], draftChars:[], inkCharged:false, inkPending:false, inkBusy:false,
        opts:kind === 'mc' ? shuffle([word, ...wrong]) : null };
}
const answerNorm = (value, fact) => StudyBank.normalize(value, lang(fact));
const correctAnswer = (value, q) => q.accepted.some(answer => answerNorm(value, q.f) === answerNorm(answer, q.f));
const feedCourse = () => (typeof currentCategory === 'string' && currentCategory !== 'all') ? currentCategory : null;
function eligibleUnits() {
    const courses = selection.course ? [selection.course] : StudyLessons.courses;
    return courses.flatMap(course => StudyLessons.unitsFor(course)).map(unit => ({...unit,
        lessons:unit.lessons.filter(lesson => !selection.level || (lesson.levels?.length === 1 && lesson.levels[0] === selection.level))
    })).filter(unit => unit.lessons.length);
}
function selectedFacts() {
    const lessons = eligibleUnits().filter(unit => !selection.unit || unit.id === selection.unit)
        .flatMap(unit => unit.lessons).filter(lesson => !selection.topic || lesson.topics.includes(selection.topic));
    return [...new Map(lessons.flatMap(lesson => lesson.facts).map(f => [f.key,f])).values()];
}
function selectOptions(element, entries, allText, value) {
    element.textContent = '';
    const all = document.createElement('option'); all.value = ''; all.textContent = allText; element.append(all);
    entries.forEach(([key, label]) => {
        const option = document.createElement('option'); option.value = key; option.textContent = label; element.append(option);
    });
    element.value = entries.some(([key]) => key === value) ? value : '';
    return element.value;
}
function refreshSelection() {
    const facts = StudyBank.facts.filter(f => StudyBank.valid(f));
    const courses = StudyLessons.courses;
    selection.course = selectOptions(g('cz-course-select'), courses.map(course => [course, course]), 'Tüm dersler', selection.course || '') || null;
    const courseFacts = facts.filter(f => f.course === selection.course);
    const english = courseFacts.some(f => f.language === 'en');
    g('cz-unit-field').hidden = !selection.course; g('cz-level-field').hidden = !english;
    const levels = english ? ['A1','A2','B1'].filter(level => courseFacts.some(f => f.level === level)) : [];
    selection.level = selectOptions(g('cz-level-select'), levels.map(level => [level, level]), 'Tüm seviyeler', selection.level);
    const units = selection.course ? eligibleUnits() : [];
    selection.unit = selectOptions(g('cz-unit-select'), units.map(unit => [unit.id, unit.title]), 'Tüm üniteler', selection.unit);
    const topicLessons = units.filter(unit => !selection.unit || unit.id === selection.unit).flatMap(unit => unit.lessons);
    const topics = [...new Set(topicLessons.flatMap(lesson => lesson.topics))];
    selection.topic = selectOptions(g('cz-topic-select'), topics.map(topic => [topic, topic]), 'Tüm konular', selection.topic);
    g('cz-topic-select').disabled = !selection.course;
    saveSelection();
    updateSelectionSummary();
    if (viewMode === 'path') renderPath();
}
function updateSelectionSummary() {
    const unit = selection.course && StudyLessons.unitsFor(selection.course).find(item => item.id === selection.unit);
    const context = [selection.level, unit?.title || '', selection.topic].filter(Boolean).join(' · ');
    g('cz-selection-label').textContent = selection.course || 'Tüm dersler';
    g('cz-selection').querySelector('summary').setAttribute('aria-label','Ders seçimi: ' + (selection.course || 'Tüm dersler') + (context ? ' · ' + context : ''));
    const P = prog(), course = selection.course ? P.courses?.[selection.course] : P;
    g('cz-selection-progress').textContent = (context ? context + ' · ' : '') + selectedFacts().length + ' soru'
        + (course?.played ? ' · ' + course.played + ' tur tamamlandı · En iyi: ' + (course.bestPts || 0) + ' puan' : ' · İlk dersine başlayabilirsin');
}
// Ekrandaki filtreler gezinmenin kaynağıdır. Oturum bağlamı ise yalnız gerçek
// ders kimliğinden türetilir; yabancı bir taslak gezinme seçimini değiştirmez.
function lessonContext(lesson, preferred = selection) {
    const sameCourse = preferred?.course === lesson.course;
    return { course:lesson.course,
        unit:sameCourse && (!preferred.unit || preferred.unit === lesson.unitId) ? preferred.unit || '' : lesson.unitId,
        topic:sameCourse && lesson.topics.includes(preferred.topic) ? preferred.topic : '',
        level:sameCourse && lesson.levels.length === 1 && lesson.levels[0] === preferred.level ? preferred.level : '' };
}
function applySelection() { selectionChosen = true; g('cz-selection').open = false; showPath(); }
function draftKey(owner = economyOwner()) { return DRAFT_KEY + owner; }
function clearDraft(round = S) {
    const owner = round?.economyOwner || economyOwner();
    try { StudyStorage.removeItem(round?.practice ? PRACTICE_DRAFT_KEY + owner : draftKey(owner)); } catch (_) { }
}
function persistDraft(force = false, round = S) {
    if (!round || round.superseded || (round.ended && !force) || round.economyOwner !== economyOwner() || round.user !== me()) return;
    // Başka sekmede başlayan yeni oturumu eski sayfanın kaydıyla ezme.
    if (!round.practice) {
        try {
            const stored = JSON.parse(StudyStorage.getItem(draftKey(round.economyOwner)) || 'null');
            if (stored?.clientId && stored.clientId !== round.clientId) { round.superseded = true; return; }
        } catch (_) {}
    }
    if (round.q && round === S) { round.q.draftChars = round.chars.slice(); round.q.answerText = round.answerText || ''; }
    const questions = round.questions.map(q => ({ key:q.f.key, kind:q.kind, retried:q.retried, feedback:q.feedback,
        hintUsed:q.hintUsed, hintPositions:q.hintPositions, eliminatedIndices:q.eliminatedIndices,
        opts:q.opts, attempts:q.attempts, status:q.status || '', lastAnswer:q.lastAnswer || '',
        draftChars:q.draftChars || [], answerText:q.answerText || '', inkCharged:!!q.inkCharged, inkPending:!!q.inkPending }));
    const data = { version:1, clientId:round.clientId, testId:round.testId, legacyClientIds:round.legacyClientIds, scoreOwnerId:round.scoreOwnerId, user:round.user, economyOwner:round.economyOwner,
        selection:round.practice ? null : lessonContext(StudyLessons.getLesson(round.lessonId),round.selection),
        lessonId:round.lessonId, done:round.done, first:round.first, retryOk:round.retryOk, combo:round.combo, completionPending:round.ended || round.done === TOTAL, paused:!!round.paused, pauseReason:round.pauseReason || '', practice:!!round.practice, questions };
    try { StudyStorage.setItem(round.practice ? PRACTICE_DRAFT_KEY + round.economyOwner : draftKey(round.economyOwner), JSON.stringify(data)); } catch (_) { }
}
function readDraft() {
    try {
        const draft = JSON.parse(StudyStorage.getItem(draftKey()) || 'null');
        const lesson = draft && StudyLessons.getLesson(draft.lessonId);
        if (!lesson || draft.practice || draft.version !== 1 || draft.user !== me() || draft.economyOwner !== economyOwner()
            || (draft.testId && draft.testId !== StudyTestScores.forLesson(lesson))
            || typeof draft.clientId !== 'string' || !Array.isArray(draft.questions) || draft.questions.length !== TOTAL
            || new Set(draft.questions.map(q => q.key)).size !== TOTAL
            || !Number.isInteger(draft.done) || draft.done < 0 || (draft.done > TOTAL || (draft.done === TOTAL && !draft.completionPending))
            || !Number.isInteger(draft.first) || !Number.isInteger(draft.retryOk) || draft.first < 0 || draft.retryOk < 0 || draft.first + draft.retryOk > TOTAL
            || draft.questions.some(q => !lesson.factKeys.includes(q.key) || !['cloze','mc'].includes(q.kind)
                || !Array.isArray(q.attempts) || q.attempts.length > 2 || q.attempts.some(a => !a || typeof a.answer !== 'string')
                || !Array.isArray(q.hintPositions) || q.hintPositions.length > 2
                || q.hintPositions.some(index => !Number.isInteger(index) || index < 0 || index >= [...lesson.facts.find(f => f.key === q.key).blank].length)
                || !Array.isArray(q.eliminatedIndices) || q.eliminatedIndices.length > 2
                || q.eliminatedIndices.some(index => !Number.isInteger(index) || index < 0 || index > 3)
                || !Array.isArray(q.draftChars) || typeof q.answerText !== 'string'
                || (q.kind === 'mc' && (!Array.isArray(q.opts) || q.opts.length !== 4 || q.opts.some(v => typeof v !== 'string'))))
            || !draft.questions.some(q => q.kind === 'cloze') || !draft.questions.some(q => q.kind === 'mc')) return null;
        draft.selection = lessonContext(lesson,draft.selection || {course:lesson.course,unit:lesson.unitId,topic:'',level:''});
        return draft;
    } catch (_) { return null; }
}
function renderPath() {
    StudyLessons.render(g('cz-path'), { ...selection, progress:prog(), draft:readDraft(), onOpen:openPathLesson, onResume:resumePathDraft });
}
function pathAction(callback) {
    if (pathOpening || viewMode !== 'path' || document.querySelector('.ask-overlay')) return;
    pathOpening = true;
    try { return callback(); }
    catch (_) { economyNotice('Ders açılamadı. Tekrar deneyebilirsin; kayıtlı testin korunuyor.',5000); }
    finally { pathOpening = false; }
}
function openPathLesson(item) {
    return pathAction(() => {
        const lesson = StudyLessons.getLesson(item?.id);
        if (!lesson || StudyLessons.state(lesson,prog()) === 'locked') return;
        const draft = readDraft();
        const sameFilter = StudyLessons.selectionMatchesDraft(selection,draft);
        return draft?.lessonId === lesson.id && sameFilter ? resumeDraft(lesson.id) : start(lesson);
    });
}
function resumePathDraft(expectedId, expectedClientId) {
    return pathAction(() => {
        const draft = readDraft();
        if (draft && (draft.lessonId !== expectedId || draft.clientId !== expectedClientId)) {
            renderPath(); return economyNotice('Kayıtlı oturum güncellendi. Yarım kalan ders alanından tekrar devam edebilirsin.',5000);
        }
        if (draft && StudyLessons.selectionMatchesDraft(selection,draft)) return resumeDraft(draft.lessonId);
        renderPath();
    });
}
function setView(mode) {
    closeResources(false);
    viewMode = mode; g('cz-quizview').dataset.testView = mode;
    g('cz-path').hidden = mode !== 'path'; g('cz-selection').hidden = mode !== 'path'; g('cz-ink-path').hidden = true;
    syncResourceVisibility();
    g('cz-test-top').hidden = mode === 'path' || (mode === 'paused' && (!S || S.ended));
    g('cz-stage').hidden = mode === 'path' || mode === 'paused'; g('cz-ink-pause').hidden = mode !== 'paused';
    g('cz-play').hidden = mode !== 'quiz'; g('cz-end').hidden = mode !== 'result';
    g('cz-mascot').style.display = mode === 'quiz' ? '' : 'none';
    const practice = !!S?.practice;
    g('cz-practice-badge').hidden = !practice;
    g('cz-watch-ad').hidden = practice; g('cz-watch-ad').disabled = !!adJob;
    g('cz-hint-btn').closest('.cz-tools').hidden = practice;
    updateHint(); refreshInk(false);
}
function showPath() {
    persistDraft();
    inkStartIntent = null;
    if (S?.practice) S = scoredRound && scoredRound.economyOwner === economyOwner() && scoredRound.user === me() ? scoredRound : null;
    closeDrawer(); closeAd(false); setView('path'); refreshSelection();
    StudyPhotos.unmount?.(g('cz-art'));
}
function buildRound(lesson, questions, base = {}) {
    // Karma pratik hiçbir puanlı dersin kimliğini/ilerlemesini devralmaz.
    const courseStats = base.practice ? questions.reduce((stats,q) => {
        const course = stats[q.f.course] ||= {total:0, first:0, retry:0}; course.total++; return stats;
    },{}) : { [lesson.course]:{total:TOTAL, first:base.first || 0, retry:base.retryOk || 0} };
    return { clientId:base.clientId || crypto.randomUUID?.() || Date.now()+'-'+Math.random().toString(36).slice(2),
        user:me(), economyOwner:economyOwner(), category:base.practice ? 'Karma alıştırma' : lesson.course, lessonId:base.practice ? null : lesson.id,
        testId:base.practice ? null : StudyTestScores.forLesson(lesson), scoreOwnerId:base.scoreOwnerId || SupabaseLeague.identity()?.ownerId || null,
        legacyClientIds:Array.isArray(base.legacyClientIds) ? base.legacyClientIds.filter(id => typeof id === 'string' && id.length >= 6 && id.length <= 128).slice(-256) : null,
        selection:base.practice ? null : lessonContext(lesson,base.selection || selection), courseStats, questions, queue:questions.slice(base.done || 0), total:TOTAL,
        done:base.done || 0, first:base.first || 0, retryOk:base.retryOk || 0, combo:base.combo || 0,
        ended:false, practice:!!base.practice, paused:!!base.paused, pauseReason:base.pauseReason || '', ids:questions.map(q => q.f.key), chars:[], boxes:[], optBtns:[] };
}
function start(lesson) {
    if (!lesson?.id) lesson = S?.lessonId ? StudyLessons.getLesson(S.lessonId) : null;
    if (!lesson || StudyLessons.state(lesson, prog()) === 'locked') return;
    const draft = readDraft();
    // İlerleme ve cüzdan kaydı tamamlanmadan tur nesnesi değiştirilmez.
    // Bulut gönderimi kendi kalıcı kuyruğunda sürer; ders seçimi onu beklemez.
    if (S?.finalizing && S.economyOwner === economyOwner() && S.user === me()) {
        if (S.lessonId === lesson.id && StudyLessons.selectionMatchesDraft(selection,S)) { showTab('quiz', true); setView('result'); }
        else economyNotice('Önceki testin sonucu kaydediliyor. Birazdan seçtiğin dersi açabilirsin.',5000);
        return;
    }
    if (draft?.completionPending && !(S?.ended && S.scoreDurable && S.clientId === draft.clientId)) {
        if (draft.lessonId === lesson.id && StudyLessons.selectionMatchesDraft(selection,draft)) return resumeDraft(lesson.id);
        economyNotice('Önceki testin sonucu korunuyor. Sonucunu kaydettikten sonra yeni teste başlayabilirsin.');
        const recovery = document.createElement('button'); recovery.type = 'button'; recovery.className = 'cz-pending-recovery';
        recovery.textContent = draft.selection.course + ' · Sonucu kaydet';
        recovery.onclick = () => {
            const current = readDraft();
            if (!current || current.clientId !== draft.clientId) return renderPath();
            selection = {...current.selection}; selectionChosen = true; refreshSelection(); g('cz-selection').open = false;
            resumePathDraft(current.lessonId,current.clientId);
        };
        g('cz-path-notice').append(recovery); return;
    }
    inkOfferLessonId = lesson.id;
    if (inkState().level < 1) {
        inkStartIntent = {lessonId:lesson.id,owner:economyOwner(),user:me()};
        if (S?.practice) {persistDraft();S=scoredRound && scoredRound.economyOwner === economyOwner() ? scoredRound : null;}
        persistDraft(); return pauseScored('empty',null);
    }
    const owner = economyOwner(), user = me();
    let begun = false;
    const begin = () => {
        if (begun || owner !== economyOwner() || user !== me() || StudyLessons.state(lesson,prog()) === 'locked') return;
        begun = true;
        if (inkState().level < 1) {
            inkStartIntent = {lessonId:lesson.id,owner,user}; persistDraft(); return pauseScored('empty',null);
        }
        const pool = lesson.facts.filter(f => StudyBank.valid(f));
        const pick = StudyBank.take('lesson::' + lesson.id, pool, TOTAL, me());
        if (pick.length !== TOTAL) { economyNotice('Bu dersin beş soruluk havuzu hazır değil.', 5000); return showPath(); }
        closeAd(false); economyNotice(); refreshWallet(); clearDraft({economyOwner:owner});
        selectionChosen = true; inkStartIntent = null;
        const flip = Math.random() < .5;
        const questions = pick.map((f,k) => makeQ({f,i:f.key}, ((k % 2 === 0) === flip) ? 'cloze' : 'mc'));
        S = buildRound(lesson, questions); scoredRound = S;
        g('cz-lesson-title').textContent = lesson.title;
        g('cz-poolmeta').textContent = lesson.unitTitle + ' · 5 soru';
        showTab('quiz', true); setView('quiz'); next();
    };
    if (((draft && !draft.completionPending) || (S && !S.ended && (S.done > 0 || S.q?.attempts.length || S.q?.hintUsed))) && typeof askConfirm === 'function')
        askConfirm('Yeni derse başlansın mı?', 'Yarım kalan test silinir; tamamlanan dersler ve Sikke bakiyen korunur.', begin);
    else begin();
}
function resumeDraft(expectedId) {
    const draft = readDraft(); if (!draft) return showPath();
    if (typeof expectedId === 'string' && expectedId !== draft.lessonId) return;
    selectionChosen = true; inkStartIntent = null; inkOfferLessonId = draft.lessonId;
    if (S?.practice) persistDraft();
    if (S?.ended && S.clientId === draft.clientId && S.economyOwner === economyOwner() && S.user === me()) {
        showTab('quiz',true); setView('result');
        if (!S.scoreDurable && !S.finalizing) retryCompletedScore(S);
        return;
    }
    const lesson = StudyLessons.getLesson(draft.lessonId);
    if (scoredRound && !scoredRound.ended && scoredRound.clientId === draft.clientId && scoredRound.economyOwner === economyOwner() && scoredRound.user === me()) {
        S = scoredRound; S.paused = false; S.pauseReason = '';
        S.selection = lessonContext(lesson,draft.selection);
        g('cz-lesson-title').textContent = lesson.title; g('cz-poolmeta').textContent = lesson.unitTitle + ' · 5 soru';
        showTab('quiz',true); setView('quiz');
        if (S.done === TOTAL) return finish();
        drawQuestion(S.q,true); return;
    }
    const questions = draft.questions.map(saved => {
        const fact = lesson.facts.find(f => f.key === saved.key);
        return Object.assign(makeQ({f:fact,i:fact.key},saved.kind),saved,{f:fact,inkBusy:false});
    });
    S = buildRound(lesson,questions,draft); S.paused = false; S.pauseReason = ''; scoredRound = S;
    g('cz-lesson-title').textContent = lesson.title; g('cz-poolmeta').textContent = lesson.unitTitle + ' · 5 soru';
    showTab('quiz',true); setView('quiz'); next(true);
}

function hideOtherAnswers(text, word, fact) {
    let remaining = String(text), hidden = '', index;
    while ((index = locate(remaining,word,fact)) >= 0) {
        hidden += remaining.slice(0,index) + '…'; remaining = remaining.slice(index+word.length);
    }
    return hidden + remaining;
}
// ---------- Soru çizimi: her adım yalnızca bir konu sorusudur ----------
function next(restoring = false) {
    closeDrawer(); mood(null); economyNotice();
    g('cz-fill').style.width = (S.done / TOTAL * 100) + '%'; g('cz-fill').classList.remove('full');
    if (!S.queue.length) return finish();
    S.q = S.queue.shift(); drawQuestion(S.q, restoring);
}
function drawQuestion(q, restoring = false) {
    const n = [...q.word].length, cloze = q.kind === 'cloze';
    S.locked = false; S.chars = []; S.boxes = []; S.optBtns = []; S.answerText = '';
    g('cz-step').textContent = (S.done + 1) + ' / 5';
    g('cz-course').textContent = q.f.course;
    if (S.practice) {
        StudyPractice.remember(q.f,me());
        g('cz-lesson-title').textContent = q.f.topic || q.f.unitTitle || q.f.course;
        g('cz-poolmeta').textContent = [q.f.unitTitle,q.f.level,'Karma havuz',TOTAL + ' soru','Puan ve ödül yok'].filter(Boolean).join(' · ');
    }
    g('cz-input').lang = g('cz-answer-text').lang = g('cz-bank').lang = g('cz-mc').lang = lang(q.f);
    const answerInput = g('cz-answer-text'); answerInput.value = ''; answerInput.disabled = false;
    answerInput.classList.remove('is-correct','is-incorrect'); answerInput.removeAttribute('aria-invalid');
    StudyPhotos.mount(g('cz-art'), q.f, {lazy:false,quiz:true,credit:g('cz-artcredit')});
    g('cz-artcap').textContent = q.f.unitTitle || q.f.topic || 'Konu görseli';
    g('cz-prompt').textContent = cloze ? 'Boşluğu doldur' : 'Doğru seçeneği işaretle';
    g('cz-cloze').hidden = !cloze; g('cz-mc').hidden = cloze;
    const el = g('cz-sentence'); el.textContent = ''; el.lang = 'tr';
    const w = document.createElement('span'); w.lang = lang(q.f);
    if (cloze) {
        const short = /^[\p{L}\p{N}]{1,12}$/u.test(q.word);
        S.start = short && n >= 8 && !/\d/.test(q.word) ? 1 : 0;
        S.chars = [...q.word].map((ch, index) => !isCh(ch) || index < S.start ? lc(ch, q.f) : '');
        if (short) {
            w.className = 'cz-word' + (n > 7 ? ' sm' : '');
            w.onclick = () => answerInput.focus({ preventScroll:true });
            S.boxes = [...q.word].map(() => { const b = document.createElement('span'); b.className = 'cz-box'; w.append(b); return b; });
        } else { w.className = 'cz-blank'; w.textContent = '_____'; S.blank = w; }
        const set = new Set([...lc(q.word,q.f)].filter(isCh)), pool = /\d/.test(q.word) ? DIG : q.f.language === 'en' ? EN : TR;
        const keys = shuffle([...set, ...shuffle([...pool].filter(c => !set.has(c))).slice(0, 3)]);
        g('cz-bank').textContent = ''; g('cz-bank').hidden = !short; g('cz-del').hidden = !short;
        keys.forEach(ch => { const b = document.createElement('button'); b.type = 'button'; b.className = 'cz-key'; b.textContent = uc(ch,q.f); b.onclick = () => put(ch); g('cz-bank').append(b); });
        if (restoring && q.draftChars.length === n) S.chars = q.draftChars.slice();
        restoreHint(q);
        S.answerText = restoring ? q.answerText || '' : S.start ? S.chars[0] : '';
        answerInput.value = S.answerText;
    } else {
        w.className = 'cz-blank'; w.textContent = '_____'; S.blank = w;
        const box = g('cz-mc'); box.textContent = '';
        S.optBtns = q.opts.map((o,k) => {
            const b = document.createElement('button'), l = document.createElement('span'), t = document.createElement('span');
            b.type = 'button'; b.className = 'cz-opt'; l.className = 'cz-ltr'; l.textContent = 'ABCD'[k]; t.textContent = o;
            b.append(l,t); b.onclick = () => answerMC(b,o); box.append(b); return b;
        });
        restoreHint(q);
    }
    el.append(hideOtherAnswers(q.f.text.slice(0,q.i),q.word,q.f), w, hideOtherAnswers(q.f.text.slice(q.i+q.word.length),q.word,q.f));
    if (cloze) paint(false); else updateHint();
    if (restoring && q.feedback) {
        S.locked = true;
        if (cloze) markCloze(q.status !== 'wrong');
        else {
            S.optBtns.forEach(b => { b.disabled = true; if (correctAnswer(b.lastChild.textContent,q)) b.classList.add('ok'); });
            S.blank.textContent = q.word;
        }
        result(q.status !== 'wrong', false);
    }
    persistDraft();
    if (!S.practice && (inkState().level < 1 || S.q.inkPending)) pauseScored(S.q.inkPending ? 'pending' : 'empty',S);
}

// ---------- Boşluk doldurma: metin alanı + mevcut kısa kelime kutuları ----------
function paint(syncText = true) {
    if (!S?.q || S.q.kind !== 'cloze') return;
    const cur = S.chars.findIndex((c,k) => k >= S.start && !c && isCh([...S.q.word][k]));
    S.boxes.forEach((b,k) => {
        b.textContent = uc(S.chars[k] || '', S.q.f);
        b.classList.toggle('cur', !S.locked && k === cur);
        b.classList.toggle('hint', k < S.start || S.q.hintPositions.includes(k));
        b.classList.toggle('hint-fixed', S.q.hintPositions.includes(k));
    });
    if (syncText) {
        S.answerText = S.chars.map((c,k) => c || (isCh([...S.q.word][k]) ? ' ' : [...S.q.word][k])).join('');
        g('cz-answer-text').value = S.answerText;
    }
    const hints = g('cz-hint-letters'), revealed = S.q.hintPositions.length || S.start;
    hints.hidden = !revealed;
    hints.textContent = revealed ? 'Açılan harfler: ' + [...S.q.word].map((ch,k) => !isCh(ch) || k < S.start || S.q.hintPositions.includes(k) ? uc(ch,S.q.f) : '·').join('') : '';
    g('cz-check').disabled = S.locked || !String(S.answerText).trim();
    updateHint(); persistDraft();
}
function editAnswer(value) {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'cloze') return;
    S.answerText = value;
    const entered = [...lc(String(value).trim(), S.q.f)];
    S.chars = [...S.q.word].map((ch,k) => !isCh(ch) || k < S.start || S.q.hintPositions.includes(k) ? lc(ch,S.q.f) : entered[k] || '');
    paint(false);
}
function put(ch) {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'cloze') return;
    const k = S.chars.findIndex((c,i) => i >= S.start && !c && isCh([...S.q.word][i]));
    if (k < 0) return;
    S.chars[k] = lc(ch); sfx('tap'); paint();
}
function del() {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'cloze') return;
    for (let k = S.chars.length-1; k >= S.start; k--) if (S.chars[k] && isCh([...S.q.word][k]) && !S.q.hintPositions.includes(k)) { S.chars[k] = ''; sfx('tap'); break; }
    paint();
}
function markCloze(ok) {
    S.boxes.forEach(b => { b.classList.remove('cur'); b.classList.add(ok ? 'ok' : 'bad'); });
    const input = g('cz-answer-text'); input.disabled = true; input.classList.add(ok ? 'is-correct' : 'is-incorrect');
    input.setAttribute('aria-invalid',String(!ok)); g('cz-check').disabled = true;
}
function check() {
    if (!active() || !scoreReady() || S.locked || adJob || S.q.kind !== 'cloze' || !String(S.answerText).trim()) return;
    sfx('tap'); S.locked = true; g('cz-input').blur(); g('cz-answer-text').blur();
    S.q.lastAnswer = String(S.answerText).trim();
    const ok = correctAnswer(S.q.lastAnswer, S.q); markCloze(ok); result(ok);
}

// ---------- 4 şıklı giriş ----------
function answerMC(btn,val) {
    if (!active() || !scoreReady() || S.locked || adJob || btn.disabled || btn.hidden || S.q.kind !== 'mc') return;
    sfx('tap'); S.locked = true;
    const q = S.q, ok = correctAnswer(val,q); q.lastAnswer = val;
    S.optBtns.forEach(b => { b.disabled = true; if (correctAnswer(b.lastChild.textContent,q)) b.classList.add('ok'); });
    btn.classList.add(ok ? 'glow' : 'bad', ...(ok ? [] : ['shake']));
    S.blank.textContent = q.word; S.blank.classList.add(ok ? 'ok' : 'bad'); result(ok);
}

// ---------- Ortak: maskot + ses + alt çekmece ----------
function mood(c) {
    const m = g('cz-mascot'); m.classList.remove('happy', 'sad'); void m.getBoundingClientRect();
    if (c) m.classList.add(c);
}
function authoredExplanation(fact) {
    const text = String(fact.explanation || '').trim();
    if (!text) return '';
    const model = String(fact.example || '').trim(), html = esc(text);
    return fact.language === 'en' && model && text.includes(model)
        ? html.replace(esc(model), () => `<span lang="en">${esc(model)}</span>`) : html;
}
async function result(ok, count = true) {
    const round = S, q = S.q; S.ok = ok; q.feedback = true;
    if (count) {
        q.attempts.push({ answer:q.lastAnswer, correct:ok, retry:q.retried });
        q.status = ok ? (q.retried ? 'retry' : 'first') : 'wrong';
        if (!ok && !S.practice && !q.inkCharged) q.inkPending = true;
    }
    updateHint();
    StudyPhotos.reveal(g('cz-art'));
    g('cz-art').alt = q.f.topic + ' ile ilgili görsel';
    g('cz-artcap').textContent = q.f.topic;
    if (count && ok) {
        if (!q.retried) { S.first++; S.courseStats[q.f.course].first++; }
        else { S.retryOk++; S.courseStats[q.f.course].retry++; }
        S.combo++;
    } else if (count) S.combo = 0;
    mood(ok ? 'happy' : 'sad'); sfx(ok ? (S.combo >= 3 ? 'combo' : 'ok') : 'bad');
    const t = q.f.text, d = g('cz-drawer');
    const sent = `${esc(t.slice(0, q.i))}<mark lang="${lang(q.f)}">${esc(q.word)}</mark>${esc(t.slice(q.i + q.word.length))}`;
    const head = ok ? (S.combo >= 3 ? `${Ico.html('flame', 20)} ${S.combo} üst üste doğru!` : `${Ico.html('checkc', 20)} ${PRAISE[S.done % PRAISE.length]}`) : `${Ico.html('xc', 20)} Doğru cevap: <span lang="${lang(q.f)}">${esc(uc(q.word, q.f))}</span>`;
    d.className = 'cz-drawer ' + (ok ? 'ok' : 'bad');
    const explanation = authoredExplanation(q.f);
    d.innerHTML = `<h3>${head}</h3><p lang="tr">${sent}</p>${explanation ? `<p class="cz-explanation" lang="tr">${explanation}</p>` : ''}${q.f.source ? `<a class="cz-source" href="${esc(q.f.source)}" target="_blank" rel="noopener noreferrer">Bilginin kaynağı</a>` : ''}<div class="cz-feedback-actions">${!ok && !q.retried ? '<button type="button" id="cz-retry" class="cz-retry">Tekrar Dene</button>' : ''}<button type="button" id="cz-next">Devam Et</button></div>`;
    g('cz-next').onclick = onNext;
    if (g('cz-retry')) g('cz-retry').onclick = retryQuestion;
    persistDraft(); updateFeedbackControls();
    requestAnimationFrame(() => {if (S === round && round.q === q && viewMode === 'quiz') d.classList.add('show');});
    if (!round.practice && q.inkPending) await consumeWrongInk(round,q);
    else if (!round.practice && inkState().level < 1) pauseScored('empty',round);
}
function closeDrawer() { g('cz-drawer').classList.remove('show'); }
function retryQuestion() {
    if (!active() || !scoreReady() || !S.locked || S.ok || S.q.retried || !g('cz-drawer').classList.contains('show')) return;
    const q = S.q; q.retried = true; q.feedback = false; q.answerText = ''; q.draftChars = [];
    closeDrawer(); mood(null); drawQuestion(q); // Aynı adım, aynı ipucu makbuzu; kuyruk uzamaz.
}
function onNext() {
    if (!active() || !scoreReady() || !S.locked || !g('cz-drawer').classList.contains('show')) return;
    S.q.feedback = false; S.done++; persistDraft(); next();
}
// ---------- Puan sistemi ----------
// Tur = 100 puan (5 soru; ilk denemede soru başına 20 puan). İlk denemede doğru = tam puan, tekrar sorusunda doğru = yaklaşık yarısı, yanlış = 0.
// Sunucudaki formülle birebir aynıdır; kesin değeri sunucu döndürür.
function calcPoints(first, retry, total) {
    const per = POINTS_FULL / total;
    return Math.min(POINTS_FULL, Math.round(first * per + retry * per * 0.48));
}
const gradeOf = p => p >= 95 ? ['Kusursuz', 'crown'] : p >= 80 ? ['Harika', 'trophy'] : p >= 60 ? ['Çok iyi', 'medal'] : p >= 35 ? ['İyi gidiyor', 'target'] : ['Devam et', 'refresh'];
const me = () => backendLeague.getUsername();
const flushPending = () => backendLeague.flush();
async function api(fn,body) {
    if(fn==='getLeague')return backendLeague.getView(body.username,'league');
    if(fn==='getLeaderboard')return backendLeague.getView(body.username,'global');
    if(fn==='submitScore')return backendLeague.submitRound(body);
    throw new Error('Bilinmeyen bulut işlemi');
}

function scoreResultMatches(round,result) {
    const identity = SupabaseLeague.identity();
    return round && !round.practice && round.user === me() && round.economyOwner === economyOwner()
        && (!result.clientId || result.clientId === round.clientId)
        && (!result.testId || result.testId === round.testId)
        && (!result.ownerId || ((!identity?.ownerId || identity.ownerId === result.ownerId) && (!round.scoreOwnerId || round.scoreOwnerId === result.ownerId)));
}
function renderScoreResult(result,line=g('cz-rank'),round=S) {
    if(!line?.isConnected || !result || !scoreResultMatches(round,result))return;
    const rewardLine = g('cz-score-award'), bestLine = g('cz-test-best');
    if(result.saved) {
        const delta = Math.max(0,Number(result.delta ?? result.points) || 0);
        const best = result.bestPoints == null ? null : Number(result.bestPoints);
        if(bestLine && Number.isFinite(best))bestLine.textContent='Bu testin en iyi puanı: ' + best + '/100';
        if(rewardLine)rewardLine.textContent=result.legacy
            ? 'Yeni lig kazanımı: +0 · Bu eski gönderim zaten kaydedilmiş; tekrar puan eklenmedi.'
            : 'Bu denemenin lig katkısı: +' + delta + ' puan'
                + (result.duplicate ? ' · Daha önce kaydedildi; tekrar puan eklenmedi.' : delta === 0 ? ' · Önceki en iyi puanı aşmadın.' : '');
        line.innerHTML=`${Ico.html('medal',16)} Lig sıran: <b>#${Number(result.rank)}</b> <span class="mut">· ${Number(result.totalPoints ?? result.score)} haftalık puan</span>`;
    }
    else if(result.code==='SETUP_REQUIRED')line.textContent='Turun cihazda bekliyor. Bulut skor kurulumu tamamlanınca otomatik gönderilecek.';
    else if(result.code==='ANONYMOUS_DISABLED')line.textContent='Turun cihazda bekliyor. Buluta göndermek için hesabına giriş yap.';
    else if(result.code==='ACCOUNT_REQUIRED')line.textContent='Turun korunuyor. Bu rumuzun kendi hesabına giriş yaparak puanı gönderebilirsin.';
    else if(result.code==='EXPIRED_SCORE')line.textContent='Tur önceki haftaya ait; yeni haftanın puanına eklenmedi.';
    else if(result.code==='LEGACY_TEST_ID_REQUIRED')line.textContent='Eski turun test kimliği belirlenemedi; kayıt korunuyor ve tahmini puan eklenmiyor.';
    else if(['TEST_ID_REQUIRED','UNKNOWN_TEST','INVALID_TEST_ID','REQUEST_CONFLICT','INVALID_SCORE','INVALID_ROUND'].includes(result.code))line.textContent='Skor kaydı doğrulanamadı; test sonucun korunuyor.';
    else if(result.storageFull)line.textContent='Turun bu oturumda bekliyor; tarayıcı kalıcı kayda izin vermedi.';
    else if(result.pending)line.textContent='Turun cihazda kaydedildi; bağlantı gelince yalnız en iyi puanındaki artış gönderilecek.';
    else line.textContent='Skor verisi gönderilemedi; yeni bir tur başlatabilirsin.';
    if(!result.saved && rewardLine)rewardLine.textContent='Yeni lig kazanımı: sunucu onayı bekleniyor; test puanın ' + round.pts + '/100.';
    if(!result.saved && !(result.queued && result.persistent)) {
        const retry = document.createElement('button'); retry.type='button'; retry.className='cz-ghost2';
        retry.textContent='Puan kaydını yeniden dene'; retry.onclick=()=>retryCompletedScore(round); line.append(retry);
    }
}
function clearCompletedScoreDraft(round) {
    try {
        const saved=JSON.parse(StudyStorage.getItem(draftKey(round.economyOwner)) || 'null');
        if(saved?.clientId===round.clientId && !saved.practice)clearDraft(round);
    } catch (_) { }
}
function markScoreDurable(round,outcome) {
    if(!outcome || outcome.clientId!==round.clientId || outcome.testId!==round.testId) return;
    if(outcome.saved || (outcome.queued && outcome.persistent))round.scoreDurable=true;
    if(round.scoreDurable && round.coinsSettled) {
        round.finalizing=false; clearCompletedScoreDraft(round);
    }
}
function sendCompletedScore(round,line=g('cz-rank')) {
    if(round.scoreSending)return round.scoreSending;
    round.scoreSending=backendLeague.saveScore(round.pts,{username:round.user,clientId:round.clientId,testId:round.testId,
        legacyClientIds:round.legacyClientIds,ownerId:round.scoreOwnerId || undefined,
        round:{first:round.first,retry:round.retryOk,total:TOTAL},onQueued:outcome=>markScoreDurable(round,outcome)
    }).then(result=>{
        markScoreDurable(round,result);
        if(S?.clientId===round.clientId && line?.isConnected && scoreResultMatches(round,result))renderScoreResult(result,line,round);
        return result;
    }).catch(()=>{
        if(S?.clientId===round.clientId && line?.isConnected) {
            line.textContent='Puan kaydı bekliyor; tamamlanan testin korunuyor.';
            const retry=document.createElement('button');retry.type='button';retry.className='cz-ghost2';
            retry.textContent='Puan kaydını yeniden dene';retry.onclick=()=>retryCompletedScore(round);line.append(retry);
        }
        return null;
    }).finally(()=>{round.scoreSending=null;});
    return round.scoreSending;
}
function retryCompletedScore(round) {
    if(S!==round || !round.ended || round.practice || !round.coinsSettled || round.scoreSending
        || round.user!==me() || round.economyOwner!==economyOwner())return;
    round.finalizing=true;
    sendCompletedScore(round).finally(()=>{if(!round.scoreDurable)round.finalizing=false;});
}

function ring(p) {
    const R = 54, C = 2 * Math.PI * R, off = C * (1 - p / 100);
    return `<div class="cz-ring" role="img" aria-label="${p} puan"><svg viewBox="0 0 128 128" width="150" height="150"><circle cx="64" cy="64" r="${R}" class="rg-bg"/><circle cx="64" cy="64" r="${R}" class="rg-fg" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" data-off="${off.toFixed(1)}"/></svg><div class="rg-num"><b id="cz-pts">0</b><span>/ ${POINTS_FULL}</span></div></div>`;
}
function animateRing(e, p) {
    const fg = e.querySelector('.rg-fg'), num = e.querySelector('#cz-pts'); if (!fg || !num) return;
    requestAnimationFrame(() => { fg.style.strokeDashoffset = fg.dataset.off; });
    const t0 = performance.now(), D = 900;
    (function tick(t) {
        const k = Math.min(1, (t - t0) / D); num.textContent = Math.round(p * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(tick);
    })(t0);
}

function reviewAnswers(round) {
    return `<details id="cz-review" class="cz-round-review"><summary>Doğru ve yanlış cevapları gözden geçir (${round.total})</summary>${round.questions.map((q,index) => {
        const right = q.status === 'first' || q.status === 'retry';
        const status = q.status === 'first' ? 'İlk denemede doğru' : q.status === 'retry' ? 'Tekrar denemede doğru' : 'Yanlış';
        const attempts = q.attempts.map(attempt => `<span>${attempt.retry ? 'Tekrar: ' : 'Cevabın: '}${esc(attempt.answer || '—')}</span>`).join('<br>');
        return `<article class="cz-review-item ${right ? 'is-correct' : 'is-incorrect'}"><strong class="cz-review-status">${index+1}. ${status} · ${q.kind === 'mc' ? 'Çoktan seçmeli' : 'Boşluk doldurma'}</strong><p class="cz-review-prompt">${esc(q.f.text)}</p><p class="cz-review-answer">${attempts}<br>Doğru cevap: <b lang="${lang(q.f)}">${esc(q.word)}</b></p>${authoredExplanation(q.f) ? `<p class="cz-review-explanation">${authoredExplanation(q.f)}</p>` : ''}</article>`;
    }).join('')}</details>`;
}
function finishPractice() {
    if (!S?.practice || S.ended || S.done !== TOTAL) return;
    const round = S; round.ended = true; clearDraft(round); setView('result');
    g('cz-fill').style.width = '100%'; g('cz-fill').classList.add('full'); g('cz-step').textContent = '5 / 5';
    const correct = round.first + round.retryOk;
    try {
        const key = PRACTICE_HISTORY_KEY + round.economyOwner, raw = JSON.parse(StudyStorage.getItem(key) || '[]');
        const history = Array.isArray(raw) ? raw : [];
        if (!history.some(item => item.clientId === round.clientId)) StudyStorage.setItem(key,JSON.stringify([...history,{clientId:round.clientId,mode:'mixed',correct,total:TOTAL,at:Date.now(),questions:round.questions.map(q => ({key:q.f.key,course:q.f.course,topic:q.f.topic,kind:q.kind,status:q.status}))}].slice(-32)));
    } catch (_) { }
    const e = g('cz-end');
    e.innerHTML = `<h2 class="cz-endh">Alıştırma tamamlandı</h2><p class="cz-practice-badge">ÜCRETSİZ ALIŞTIRMA</p><div class="cz-practice-result">${correct}/5 doğru · ${5-correct}/5 yanlış<br>${round.first} ilk denemede, ${round.retryOk} tekrar denemede doğru.</div><p class="cz-ink-endnote">Bu alıştırma Mürekkep tüketmez. Puan, lig, Sikke ödülü ve gerçek ders ilerlemesi değişmedi. Kayıtlı puanlı testin korunuyor.</p>${reviewAnswers(round)}<div class="cz-result-actions"><button type="button" id="cz-practice-again" class="cz-practice-btn">Alıştırmayı Yeniden Çöz</button><button type="button" id="cz-practice-resume" class="cz-ghost2">Puanlı Teste Dön</button><button type="button" id="cz-practice-backpath" class="cz-ghost2">Ders Yoluna Dön</button></div>`;
    g('cz-practice-again').textContent = 'Yeni Karma Alıştırma';
    g('cz-practice-again').onclick = startPractice;
    g('cz-practice-resume').onclick = () => {if(inkState().level > 0)resumeScored();else {S=scoredRound && scoredRound.economyOwner === economyOwner() ? scoredRound : null;pauseScored('empty',S);}};
    g('cz-practice-backpath').onclick = showPath; mood('happy'); sfx('win');
}
async function finish() {
    if (!S || S.ended || S.done !== TOTAL || S.total !== TOTAL || S.economyOwner !== economyOwner() || S.user !== me()) return;
    if (S.practice) return finishPractice();
    if (inkState().level < 1 || S.q?.inkPending) return pauseScored(S.q?.inkPending ? 'pending' : 'empty',S);
    const completedRound = S, lesson = StudyLessons.getLesson(S.lessonId);
    if (!lesson || S.testId !== StudyTestScores.forLesson(lesson)) return;
    // İsteğin yardımcı eski makbuz listesi, yeniden açılan aynı taslakta değişmez.
    if (!Array.isArray(S.legacyClientIds)) S.legacyClientIds = StudyTestScores.legacyReceipts(lesson.id,S.user,S.clientId);
    S.ended = true; S.finalizing = true; persistDraft(true); updateHint(); setView('result');
    g('cz-fill').style.width = '100%'; g('cz-fill').classList.add('full'); g('cz-step').textContent = '5 / 5';
    const e = g('cz-end'); e.innerHTML = '<p>Test sonucun kaydediliyor…</p>';
    const pts = calcPoints(S.first,S.retryOk,S.total), [label,icon] = gradeOf(pts); S.pts = pts;
    // Yerel en iyi sonuç bulut ödülünün kanıtı değildir. Yalnız eski makbuz kimlikleri
    // gönderilir; sunucu aynı kullanıcının gerçek eski makbuzlarını doğrular.
    let inkStopped = false;
    const commit = () => {
        if (S !== completedRound || S.economyOwner !== economyOwner() || S.user !== me()) return null;
        // İlerleme kilidi beklenirken başka sekme son mürekkebi tüketmiş olabilir.
        if (inkState().level < 1 || S.q?.inkPending) { inkStopped = true; return null; }
        const P = prog(), receipts = Array.isArray(P.roundReceipts) ? P.roundReceipts : [];
        if (!receipts.includes(S.clientId)) {
            P.best = Math.max(P.best || 0,S.first); P.bestPts = Math.max(P.bestPts || 0,pts); P.played = (P.played || 0)+1;
            P.courses = P.courses && typeof P.courses === 'object' ? P.courses : {};
            Object.entries(S.courseStats).forEach(([course,stats]) => {
                const old = P.courses[course] || {}, coursePts = calcPoints(stats.first,stats.retry,stats.total);
                P.courses[course] = { ...old, played:(old.played || 0)+1, bestPts:Math.max(old.bestPts || 0,coursePts),
                    answered:(old.answered || 0)+stats.total, first:(old.first || 0)+stats.first, retry:(old.retry || 0)+stats.retry };
            });
            StudyLessons.complete(P,lesson,S); P.roundReceipts = [...receipts,S.clientId].slice(-256); saveProg(P);
        }
        return P;
    };
    let P;
    try { P = navigator.locks?.request ? await navigator.locks.request('lessogro-progress:' + KEY + '::' + completedRound.economyOwner, commit) : commit(); }
    catch (_) { P = commit(); }
    if (!P || S !== completedRound || completedRound.economyOwner !== economyOwner() || completedRound.user !== me()) {
        completedRound.finalizing = false;
        if (inkStopped && S === completedRound && completedRound.economyOwner === economyOwner() && completedRound.user === me()) {
            completedRound.ended = false; pauseScored('empty',completedRound);
        }
        return;
    }
    updateSelectionSummary();
    const stars = pts >= 85 ? 3 : pts >= 55 ? 2 : 1, correct = S.first + S.retryOk;
    const following = StudyLessons.nextLesson(lesson,P);
    e.innerHTML = `<h2 class="cz-endh">${Ico.html(icon,24)} ${label}</h2><p>${esc(lesson.title)}</p>
${ring(pts)}<div class="cz-stars" aria-label="${stars} yıldız">${[1,2,3].map(n => `<span class="${n <= stars ? 'on' : ''}">${Ico.html('star',30)}</span>`).join('')}</div>
<p class="cz-sum">${correct}/5 doğru · ${5-correct}/5 yanlış<br>${S.first}/5 ilk denemede doğru · ${S.retryOk} tekrar denemede doğru<br><span id="cz-test-best">Bu testin cihazdaki en iyi sonucu: ${Number(P.lessons?.[lesson.id]?.bestPts) || pts}/100</span></p>
<p id="cz-score-award" class="cz-rankline" role="status" aria-live="polite">Yeni lig kazanımı: sunucu onayı bekleniyor.</p>
<p id="cz-coin-reward" class="cz-rankline" role="status" aria-live="polite">Test ödülü hesaplanıyor…</p>
<div id="cz-rank" class="cz-rankline"><span class="cz-dots"><i></i><i></i><i></i></span> Sıralaman hesaplanıyor</div>
${reviewAnswers(S)}<div class="cz-result-actions">${following ? '<button type="button" class="cz-again" id="cz-nextlesson">Sıradaki Derse Geç</button>' : ''}
<button type="button" class="cz-again" id="cz-again">Bu Dersi Yeniden Çöz</button><button type="button" class="cz-ghost2" id="cz-backpath">Ders Yoluna Dön</button>
<button type="button" class="cz-ghost2" id="cz-showboard"><span data-ico="trophy" data-size="18"></span> Ligi Gör</button><button type="button" class="cz-ghost" id="cz-home">Ana Sayfa</button></div>`;
    Ico.fill(e); animateRing(e,pts);
    g('cz-again').onclick = () => start(lesson);
    if (g('cz-nextlesson')) g('cz-nextlesson').onclick = () => start(following);
    g('cz-backpath').onclick = showPath; g('cz-showboard').onclick = () => showTab('board'); g('cz-home').onclick = () => switchTab('reels');
    mood('happy'); sfx('win');
    const coinLine = g('cz-coin-reward');
    const coinJob = awardTestCoins(completedRound,pts).then(outcome => renderCoinReward(completedRound,outcome,coinLine))
        .catch(() => renderCoinReward(completedRound,{ok:false,reason:'storage'},coinLine));
    const scoreJob = sendCompletedScore(completedRound);
    const settleCoins = () => {
        completedRound.coinsSettled=true;
        if(completedRound.scoreDurable) {completedRound.finalizing=false;clearCompletedScoreDraft(completedRound);}
    };
    coinJob.then(settleCoins,settleCoins);
    // Web Lock beklenirken tamamlanma taslağı korunur. Yeni tur, cüzdan ve
    // kalıcı skor kuyruğu işlemleri sonuçlandıktan sonra açılabilir; ağ beklenmez.
    Promise.allSettled([coinJob,scoreJob]).then(() => {
        completedRound.finalizing = false;
        if(completedRound.scoreDurable)clearCompletedScoreDraft(completedRound);
    });
}

// ---------- Supabase lig ve genel sıralama ----------
let boardBusy=false,boardAgain=false,boardScope='league',liveStop=null,liveState='CLOSED',refreshTimer=0,pollTimer=0;
window.addEventListener('lessogro:score-saved',event=>{
    if(S?.ended && !S.practice && event.detail && S.clientId===event.detail.clientId && scoreResultMatches(S,event.detail)) {
        renderScoreResult(event.detail);
        markScoreDurable(S,event.detail);
    }
});
window.addEventListener('lessogro:leaderboard-refreshed',()=>{if(boardVisible())loadBoard(true);});
const boardVisible=()=>g('cloze-page')?.classList.contains('active') && !g('cz-boardview').hidden && !document.hidden;
function scheduleBoard() {
    if(!boardVisible())return;
    clearTimeout(refreshTimer);refreshTimer=setTimeout(()=>loadBoard(true),300);
}
function stopLiveBoard() {
    liveStop?.();liveStop=null;clearTimeout(refreshTimer);clearInterval(pollTimer);
    refreshTimer=0;pollTimer=0;
}
function startLiveBoard() {
    if(liveStop || !boardVisible())return;
    liveStop=SupabaseLeague.subscribeLeaderboard(scheduleBoard,state=>{
        liveState=state;League.status(g('cz-board'),state);
    });
    // Yayına tablo eklenmemiş olsa bile WebSocket SUBSCRIBED dönebilir.
    // Açık tablo 20 saniyede bir doğrulanır; Realtime olayları ayrıca hemen yeniler.
    pollTimer=setInterval(scheduleBoard,20000);
}
async function loadBoard(force) {
    if(!boardVisible())return;
    startLiveBoard();
    if(boardBusy){boardAgain=true;return;}
    boardBusy=true;
    const u=me(),scope=boardScope;
    try {
        // Puan kuyruğu arka planda gönderilir; listeyi açmak yazma/RPC yanıtını beklemez.
        flushPending().catch(()=>{});
        if(!boardVisible() || u!==me() || scope!==boardScope)return;
        await League.render(g('cz-board'),u,api,{scope,liveState,
            onRefresh:()=>loadBoard(true),
            onScopeChange:next=>{if(next===boardScope)return;boardScope=next;League.invalidate(g('cz-board'));loadBoard(true);}
        });
    } catch { /* Ağ/Realtime kopması quiz arayüzünü kilitlemez. */ }
    finally {boardBusy=false;if(boardAgain){boardAgain=false;scheduleBoard();}}
}
function showTab(which, preserveQuiz = false) {
    closeResources(false);
    if (which === 'board') closeAd(false);
    const board=which==='board';
    g('cz-quizview').hidden=board;g('cz-boardview').hidden=!board;
    g('cz-tab-quiz').classList.toggle('on',!board);g('cz-tab-board').classList.toggle('on',board);
    g('cz-tab-quiz').setAttribute('aria-selected',String(!board));g('cz-tab-board').setAttribute('aria-selected',String(board));
    g('cz-tab-quiz').tabIndex=board?-1:0;g('cz-tab-board').tabIndex=board?0:-1;
    syncResourceVisibility();
    if(board){persistDraft();g('cz-input').blur();g('cz-answer-text').blur();closeDrawer();loadBoard(true);}else {stopLiveBoard();League.invalidate(g('cz-board'));if(!preserveQuiz)showPath();}
}
window.addEventListener('online',()=>{flushPending();if(boardVisible()){startLiveBoard();loadBoard(true);}});
window.addEventListener('lessogro:account-ready',()=>{
    if(resourcePanel && resourcePanel.owner!==economyOwner())closeResources(false);
    if(adJob && adJob.owner!==economyOwner())closeAd(false);
    if(inkBuyConfirmation && inkBuyConfirmation.owner!==economyOwner())closeInkPurchase();
    if(scoredRound && (scoredRound.user!==me() || scoredRound.economyOwner!==economyOwner()))scoredRound=null;
    if(walletOwner!==economyOwner()){economyNotice();hideLoginRewardNotice();}
    refreshWallet();
    checkDailyAccess();
    SupabaseLeague.flushScores();
    stopLiveBoard();League.invalidate(g('cz-board'));
    if (selectionOwner !== economyOwner()) {restoreSelection();refreshSelection();}
    if(S && (S.user!==me() || S.economyOwner!==economyOwner())) {S=null;closeDrawer();showPath();}
    syncInk();refreshInk(false);flushPending();if(boardVisible())loadBoard(true);
    if(viewMode === 'path') {updateSelectionSummary();renderPath();}
});
document.addEventListener('visibilitychange',()=>{
    if(document.hidden){persistDraft();closeResources(false);closeAd(false);closeInkPurchase();clearInterval(inkTimer);stopLiveBoard();clearTimeout(dailyBoundaryTimer);hideLoginRewardNotice();}
    else {refreshWallet();syncInk();if(g('cloze-page')?.classList.contains('active'))startInkClock();checkDailyAccess();if(boardVisible())loadBoard(true);}
});
window.addEventListener('pagehide',()=>{persistDraft();closeResources(false);closeAd(false);closeInkPurchase();clearInterval(inkTimer);clearTimeout(dailyBoundaryTimer);hideLoginRewardNotice();});
window.addEventListener('pageshow',()=>{syncInk();if(g('cloze-page')?.classList.contains('active'))startInkClock();checkDailyAccess();});
window.addEventListener('storage',event=>{
    if (event.key === SELECTION_KEY + economyOwner() || event.key === null) {restoreSelection();refreshSelection();}
    if (event.key === draftKey() && S && !S.practice && S.economyOwner === economyOwner()) {
        let incoming = null; try {incoming = JSON.parse(StudyStorage.getItem(draftKey()) || 'null');} catch (_) {}
        if (incoming?.clientId !== S.clientId) {
            S.superseded = true;
            if (!S.ended && !S.finalizing) {S = null;scoredRound = null;closeDrawer();showPath();}
        }
    }
    if ((event.key === null || event.key === KEY + '::' + (me() || '_guest') || event.key === draftKey()) && viewMode === 'path') {
        updateSelectionSummary(); renderPath();
    }
});
document.addEventListener('DOMContentLoaded', checkDailyAccess, { once:true });

// ---------- Kurulum ----------
const syncAudioControls = () => FocusAudio.sync();
const active = () => S && !S.superseded && !S.ended && (S.practice || !S.paused) && viewMode === 'quiz' && g('cloze-page').classList.contains('active') && !g('cz-quizview').hidden;

function init() {
    const nav = document.querySelector('.bottom-nav');
    if (!nav || g('cloze-page')) return;
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'nav-btn'; btn.id = 'nav-cloze'; btn.setAttribute('aria-label', 'Öğren');
    btn.onclick = () => switchTab('cloze');
    btn.innerHTML = '<span class="nav-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5c-3-2-7-2-10-1v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Z"/><path d="M12 5v15"/></svg></span><span class="nav-label">Öğren</span>';
    nav.insertBefore(btn, g('nav-profile'));
    const page = document.createElement('div');
    page.id = 'cloze-page'; page.className = 'page'; page.innerHTML = MARKUP;
    nav.parentNode.insertBefore(page, nav);

    // Müzik düğmesi efekt ayarlarından bağımsız olarak ana akışta kurulur.
    const header = document.querySelector('.top-header-row');
    if (header && !g('focus-music-btn')) {
        const controls = document.createElement('div'); controls.className = 'top-right';
        header.append(controls);
        const music = document.createElement('button');
        music.type = 'button'; music.id = 'focus-music-btn'; music.className = 'focus-music-btn';
        music.innerHTML = MUSIC_BUTTON_CONTENT; music.onclick = () => FocusAudio.toggleMusic();
        controls.append(music);
    }

    Ico.fill(page);
    g('cz-resource-pill').onclick = openResources;
    g('cz-resource-close').onclick = () => closeResources();
    g('cz-resource-overlay').onclick = event => {if(event.target === g('cz-resource-overlay'))closeResources();};
    g('cz-course-select').onchange = event => {
        selectionChosen = true; selection.course = event.target.value || null; selection.unit = selection.topic = selection.level = ''; refreshSelection();
    };
    g('cz-unit-select').onchange = event => { selectionChosen = true; selection.unit = event.target.value; selection.topic = ''; refreshSelection(); };
    g('cz-topic-select').onchange = event => { selectionChosen = true; selection.topic = event.target.value; saveSelection(); updateSelectionSummary(); renderPath(); };
    g('cz-level-select').onchange = event => { selectionChosen = true; selection.level = event.target.value; selection.unit = selection.topic = ''; refreshSelection(); };
    g('cz-start-selection').onclick = applySelection;
    restoreSelection(); refreshSelection();
    g('cz-tab-quiz').onclick = () => showTab('quiz');
    g('cz-tab-board').onclick = () => showTab('board');
    page.querySelector('.cz-tabs').addEventListener('keydown', e => {
        if (!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
        e.preventDefault();
        const board = e.key === 'End' || (e.key !== 'Home' && e.target.id === 'cz-tab-quiz');
        showTab(board ? 'board' : 'quiz');
        g(board ? 'cz-tab-board' : 'cz-tab-quiz').focus();
    });
    g('cz-del').onclick = del;
    g('cz-check').onclick = check;
    g('cz-hint-btn').onclick = useHint;
    g('cz-watch-ad').onclick = () => {closeResources();openAd();};
    g('cz-ink-buy-path').onclick = () => {closeResources();buyInk();}; g('cz-ink-buy').onclick = buyInk;
    g('cz-practice-path').onclick = () => {closeResources();startPractice();}; g('cz-ink-practice').onclick = () => startPractice();
    g('cz-ink-resume').onclick = resumeScored; g('cz-ink-path-btn').onclick = showPath;
    g('cz-ink-league').onclick = () => showTab('board');
    g('cz-ad-start').onclick = startAd;
    g('cz-ad-close').onclick = () => closeAd();
    g('cz-ad-modal').onclick = event => { if (event.target === g('cz-ad-modal')) closeAd(); };
    document.addEventListener('keydown', adKeyboard, true);
    refreshWallet();
    // Test/Lig yalnız ayarlarda seçilen efekt kanalını kullanır.
    syncAudioControls();
    g('cz-close').onclick = () => {
        const leave = () => { persistDraft(); showPath(); };
        if (S && !S.practice && !S.ended && (S.done > 0 || S.q?.attempts.length || S.q?.hintUsed) && typeof askConfirm === 'function')
            askConfirm('Ders yoluna dönülsün mü?', 'Testin kaydedilir. Ders yolundaki Devam Et düğmesinden aynı soruya dönebilirsin; bitirmeden puan veya ödül verilmez.', leave);
        else leave();
    };
    const textInput = g('cz-answer-text');
    textInput.addEventListener('input', () => editAnswer(textInput.value));
    textInput.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); check(); } });
    const inp = g('cz-input'); inp.value = ' ';
    inp.addEventListener('input', () => {                                      // mobil klavye; ' ' nöbetçi karakteri Backspace'i yakalar
        const v = inp.value; inp.value = ' ';
        if (v === '') del(); else [...v.replace(' ', '')].forEach(c => isCh(c) && put(c));
    });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    document.addEventListener('keydown', e => {                                // fiziksel klavye
        if (!active() || adJob || e.target === inp || e.target === textInput || e.ctrlKey || e.metaKey || e.altKey) return;
        // Odaktaki düğmenin Enter/Space davranışını test kısayolları engellemesin.
        if (e.target.closest('button,a,input,textarea,select,[contenteditable]')) return;
        const open = g('cz-drawer').classList.contains('show');
        if (e.key === 'Enter') { e.preventDefault(); if (open) onNext(); else if (S.ended) start(); else check(); return; }
        if (open || S.ended) return;
        if (S.q.kind === 'mc') {                                               // A-D veya 1-4 ile seç
            const k = 'abcd'.indexOf(lc(e.key)) >= 0 ? 'abcd'.indexOf(lc(e.key)) : (+e.key - 1);
            if (k >= 0 && k < 4 && S.optBtns[k]) S.optBtns[k].click();
        } else if (e.key === 'Backspace') { e.preventDefault(); del(); }
        else if (e.key.length === 1 && isCh(e.key)) put(e.key);
    });
    document.addEventListener('click', event => {
        const button = event.target.closest?.('button');
        if (!button || button.disabled || button.closest('[inert]')) return;
        // Harf/şık girişleri fiziksel klavye için kendi tap sesini de üretir.
        if (!button.matches('.cz-key,.cz-opt,#cz-del')) sfx('tap');
    });
    window.addEventListener('lessogro:audio-source-request', () => {
        if (g('reels-page').classList.contains('active')) window.syncVisibleAudio?.();
        else FocusAudio.setFlowActive(false);
    });

    const orig = window.switchTab;                                              // app.js'i değiştirmeden sekmeye bağlan
    window.switchTab = function (t) {
        if (t !== 'reels') FocusAudio.setFlowActive(false);
        orig(t);
        if (t === 'cloze') {
            syncAudioControls(); refreshWallet(); startInkClock();
            if (S && (S.user !== me() || S.economyOwner !== economyOwner())) S = null;
            if (scoredRound && (scoredRound.user !== me() || scoredRound.economyOwner !== economyOwner())) scoredRound = null;
            if (selectionOwner !== economyOwner()) { restoreSelection(); refreshSelection(); }
            showTab('quiz'); flushPending();
        } else {persistDraft();closeResources(false);closeAd(false);closeInkPurchase();clearInterval(inkTimer);inp.blur();textInput.blur();stopLiveBoard();League.invalidate(g('cz-board'));window.syncVisibleAudio?.();}
    };
    setView('path'); renderPath(); syncInk();
}
init();
checkDailyAccess();
window.syncVisibleAudio?.(); // app.js'in ilk görünür kartı ortak motor hazır olduktan sonra seçilir.
flushPending();
})();
```

## learning-path.js

```javascript
/* Lessogro v33 · Mevcut StudyBank içeriğinden ders yolu.
   Bu modül puan, Sikke veya lig hesabı yapmaz; yalnızca gerçek ders bitişini kaydeder. */
(() => {
    'use strict';
    const bank = window.StudyBank;
    if (!bank) return;
    const courseCodes = {
        Tarih:'tarih', Coğrafya:'cografya', Vatandaşlık:'vatandaslik', Müzecilik:'muzecilik',
        Edebiyat:'edebiyat', Psikoloji:'psikoloji', Astronomi:'astronomi', Biyoloji:'biyoloji',
        Sanat:'sanat', Felsefe:'felsefe', Fizik:'fizik', Kimya:'kimya', Matematik:'matematik',
        Tıp:'tip', Müzik:'muzik', Mimari:'mimari', Teknoloji:'teknoloji', İngilizce:'english'
    };
    const normalize = value => bank.normalize(value);
    const keyOf = fact => bank.keyOf(fact);
    const courses = Object.keys(bank.counts).filter(course => bank.facts.some(f => f.course === course && bank.valid(f)));
    const byId = new Map(), byCourse = new Map();

    // Kurallar konu/anahtar metnini sınıflandırır; içerik üretmez veya soruları değiştirmez.
    // Küçük bir konu kümesi, beş farklı soru verebilmesi için komşu üniteyle birleştirilir.
    const unitRules = {
        Tarih:[
            ['sources','Tarih araştırması ve ilk uygarlıklar', /kronoloji|arkeoloji|kaynak|katman|neolitik|göbekli|piramit|kadeş|hattuş|rosetta|fenike|polis|roma|olimpia|iskenderiye|çivi|paleografi|takvim/],
            ['ottoman','Osmanlı ve tarihî kurumlar', /osman|kaime|tahrir|vakanüvis|vakanuvis|medrese|tımar|timar|vakıf|vakif|lonca|narh|tanzimat|kanuniesasi|kervansaray|ipek yolu|malazgirt|1071|1453/],
            ['modern','Değişen dünya ve Cumhuriyet', /samsun|sakarya|lozan|çanakkale|tbmm|amasya|sivas|mudanya|tevhid|harf|sanayi|feodal|reform|gutenberg|diplomasi|1789|magna/]
        ],
        Coğrafya:[
            ['maps','Harita, konum ve yeryüzü', /harita|izohips|lejanti|meridyen|yerel saat|enlem|projeksiyon|ekvator|ağrı|and dağ|levha|deprem|ayrışma|erozyon|karst|dolin|sarkıt|sarkit|buzul|moren|kumul/],
            ['water','Su, deniz ve havzalar', /mariana|akarsu|amazon|kızılırmak|kizilirmak|delta|menderes|havza|akifer|su bölümü|su-bolumu|okyanus|pasifik|kıta sahan|tuzlu|van gölü|göl/],
            ['climate','İklim, canlı çevre ve nüfus', /yağış|yagis|muson|meltem|fön|fon|troposfer|iklim|hava|nem|çiy|ciy|mangrov|tundra|savan|nüfus|nufus|göç|goc|kent|atacama/]
        ],
        Vatandaşlık:[
            ['state','Anayasa, devlet ve hukuk', /anayasa|egemen|yasama|yargı|yargi|mahkeme|kanun|ceza|masum|danıştay|kuvvet|hukuk devleti|cumhuriyet|1923/],
            ['participation','Demokrasi ve katılım', /demokrasi|temsil|referandum|oy|seçim|secil|600|18|çoğul|cogul|azınlık|azinlik|sivil|katıl|katil|örgüt|muzakere/],
            ['rights','Haklar ve kamusal sorumluluk', /hak|onur|ayrım|ayrim|özgür|ozgur|sorumlu|hoşgörü|hosgoru|ifade|toplanma|hesap|şeffaf|seffaf|kamu|yerel|vergi|dilekçe|dilekce|arabulucu|erişile|erisile/]
        ],
        Müzecilik:[
            ['collections','Koleksiyon, kayıt ve koruma', /provenans|envanter|depo|ödünç|odunc|durum raporu|dijital|metadata|üstveri|uv|ışık|isik|zararlı|zararli|destek|önleyici|koru/],
            ['display','Sergileme ve ziyaretçi deneyimi', /küratör|kurator|müzeografi|muzeografi|sergi|replika|diorama|dokunsal|betimleme|etiket|etkileşim/],
            ['heritage','Müzeler ve kültürel miras', /müze|muze|ashmolean|louvre|hümayun|icom|arkeolojik|in situ|ekomüze|etnograf|numizmatik|epigraf|paleont|miras/]
        ],
        Edebiyat:[
            ['poetry','Şiir biçimleri ve ses', /şiir|siir|nazım|nazim|gazel|ilahi|sone|haiku|akrostiş|akrostis|aliterasyon|asonans/],
            ['narrative','Anlatım ve söz sanatları', /alegori|ironi|teşbih|tesbih|teşhis|teshis|mübalağa|mubalaga|bilinç akışı|bilinc-akisi|monolog|anlatıcı|anlatici|çerçeve|cerceve|geriye dönüş|geriye-donus|sezdirme/],
            ['genres','Türler, eserler ve yazarlar', /roman|hikâye|hikaye|fabl|anı|ani-turu|biyograf|gezi|günlük|gunluk|deneme|tragedya|şemsettin|cervantes|eylül|prens|shakespeare|karabibik|göktürk|silistre|hugo|feride/]
        ],
        Psikoloji:[
            ['memory','Bellek, dikkat ve biliş', /bellek|mandela|zeigarnik|aralıklı|stroop|geri getirme|geri-getirme|gruplama|ket vurma|girisim|dikkat|körlük|korlugu|üstbiliş|ustbilis|bilişsel yük|bilissel-yuk|yanlı|yanli|kestirme|çapa|capalama|dunning/],
            ['learning','Öğrenme ve güdülenme', /koşul|kosul|pekiştirme|pekistirme|skinner|habituasyon|sönme|sonme|gözlemsel|gozlemsel|yeterlik|güdü|gudu|maslow|fizyolojik|piaget|psikanaliz|melatonin/],
            ['research','Psikolojik araştırma ve ölçme', /korelasyon|rastgele atama|rastgele-atama|kontrol grubu|kontrol-grubu|güvenirlik|guvenirlik|geçerlik|gecerlik|işlemsel|operasyonel|onam|bağımsız değişken|bagimsiz-degisken|milgram/]
        ],
        Astronomi:[
            ['solar','Güneş Sistemi ve yörüngeler', /ay|tutulma|gelgit|kilidi|kuyruk|asteroit|kuiper|oort|ceres|ganymede|titan|europa|io|ekliptik|kepler|uranüs|uranu|venüs|venu|jüpiter|jupiter|olympus|8|buz|düşüş|dusus/],
            ['stars','Yıldızlar ve evren', /delik|sarmal|demir|kozmolojik|tayf|spektrum|yıldız rengi|yildiz-renk|füzyon|fuzyon|beyaz cüce|beyaz-cuce|nötron|notron|pulsar|süpernova|supernova|bulutsu|çift yıldız|cift-yildiz|mikrodalga|foton/],
            ['observations','Uzaklıklar ve gökbilim gözlemleri', /astronomik|ışık yılı|isik-yili|paralaks|ötegezegen|otegezegen|teleskop|optik|santimetre/]
        ],
        Biyoloji:[
            ['cells','Hücre ve yaşamsal süreçler', /ribozom|lizozom|golgi|retikulum|hücre|hucre|osmoz|taşıma|tasima|enzim|protein|denatür|denatur|homeost|mitokond|watt|deridir|206|bakır/],
            ['genetics','Kalıtım ve hücre bölünmesi', /dna|genetik|mitoz|mayoz|krossing|alel|kodon|transkripsiyon|haplodiplo|bağımsız|bezelye|1953|darwin/],
            ['living','Canlılar, bitkiler ve ekosistem', /mutual|ayrıştır|ayristir|besin|üretici|uretic|ekosistem|enerji akışı|enerji-akisi|biyoçeşit|biyocesit|virüs|virus|bakteri|mantar|liken|ksilem|floem|stoma|oksin|tozlaş|tozlas|kurbağa|kurbaga|eklem bacak|eklembacak|knidosit|evrensel|karbondioksit/]
        ],
        Sanat:[
            ['materials','Teknikler, malzemeler ve yüzey', /fresk|mozaik|vitray|suluboya|tempera|lazur|impasto|kolaj|asamblaj|rölyef|rolyef|kazıma|kazima|oyma|baskı|baski|litografi|serigrafi|kaligrafi|ebru/],
            ['visual','Kompozisyon, ışık ve renk', /negatif alan|negatif-alan|perspektif|chiaroscuro|sfumato|pointilizm|renk|doygunluk|natürmort|peyzaj|otoportre|kontrapposto/],
            ['history','Sanat akımları ve eserler', /mona lisa|kaşlar|ölümünden|davut|munch|milano|kübizm|empresyonizm|italya|sürrealizm|enstalasyon/]
        ],
        Felsefe:[
            ['argument','Mantık ve akıl yürütme', /mantık|mantik|tümdengelim|tumdengelim|tümevarım|tumevarim|argüman|arguman|ad-hominem|kişiye saldırı|saman|ikilem|döngü|dairesel|kanıt|kanit|ockham/],
            ['knowledge','Bilgi, varlık ve felsefî düşünce', /epistemoloji|ontoloji|empirizm|rasyonalizm|şüphe|suphe|pragmatizm|determinizm|özgür irade|ozgur-irade|dualizm|monizm|fenomenoloji|varoluş|varolus|düşünce deneyi|dusunce-deneyi|descartes|mağara|thales|platon|iskender|ebelik|eleştiricilik|nietzsche/],
            ['ethics','Etik ve değerler', /etik|estetik|faydacılık|faydacilik|ödev|odev|erdem|kategorik/]
        ],
        Fizik:[
            ['mechanics','Hareket, kuvvet ve enerji', /newton|eylemsiz|vektör|vektor|mekanik|kinetik|potansiyel|hooke|enerji|momentum|tork|basınç|basinc|pascal|arşimet|kaldirma|bernoulli|ısı|isi|ısıl|isil|hâl|kelvin/],
            ['waves','Dalgalar, ses ve ışık', /ışık|isik|ses|suda|boşlukta|doppler|dalga|girişim|girisim|kırınım|kirinim|polarizasyon|yansıma|yansima|kırılma|kirilma|mercek/],
            ['electric','Elektrik ve modern fizik', /amper|ohm|devre|manyetik|indüksiyon|induksiyon|kondansatör|kondansator|transformatör|transformator|fotoelektrik|yarı ömür|yari-omur|dolanıklık|einstein/]
        ],
        Kimya:[
            ['atoms','Atomlar, periyodik tablo ve bağlar', /atom|izotop|iyon|orbital|periyot|grup|bağ|bag|mendeleyev|hidrojen|sodyum|oksijen|au|karbondan/],
            ['reactions','Tepkimeler, enerji ve denge', /mol|kütle|kutle|tepkime|denkleş|denkles|ekzotermik|endotermik|denge|chatelier|redoks|yükseltgen|elektrol|galvanik/],
            ['materials','Çözeltiler, karışımlar ve organik kimya', /yoğun|7|süblim|cozelti|çözelti|damıtma|damitma|kromatografi|süzme|suzme|alaşım|alasim|polimer|hidrokarbon|alkol|izomer|tampon|gaz/]
        ],
        Matematik:[
            ['numbers','Sayılar, işlemler ve cebir', /hintli|irrasyonel|fibonacci|sıfırıncı|rasyonel|modüler|moduler|mutlak|çarpma|carpma|kesir|yüzde|yuzde|orantı|oranti|kuvvet|üs-|logaritma|kümelerin|kume-|fonksiyon|birebir|diskriminant|asal|sanal|faktöriyel|faktoriyel/],
            ['geometry','Geometri ve değişim', /pisagor|çapına|180|eğim|egim|koordinat|uzaklık|uzaklik|üçgen|ucgen|şekil|sekil|benzerlik|daire|radyan|türev|turev|integral|limit|graf/],
            ['probability','Olasılık ve istatistik', /tümleyen|tumleyen|olay|olasılık|olasilik|ortalama|medyan|mod|varyans|permütasyon|permutasyon|kombinasyon/]
        ],
        Tıp:[
            ['circulation','Solunum, kan ve dolaşım', /alveol|diyafram|hemoglobin|alyuvar|akyuvar|kalp|kulakçık|sinoatriyal|atardamar|dolaşım|dolasim|kılcal|kilcal|trombosit|lenf|dalak/],
            ['organs','Organlar, sindirim ve iç denge', /nefron|glomer|safra|bağırsak|villus|peristaltizm|pepsin|tiroid|adh|hipotalamus|pankreas|fleming|jenner|plasebo/],
            ['nerves','Sinir, duyu ve hareket', /masseter|femur|milyar|beyincik|refleks|miyelin|sinaps|retina|çubuk|cubuk|koni|koklea|vestibüler|vestibuler|kemik|kıkırdak|kikirdak|tendon|ligament|kasıl|kayan/]
        ],
        Müzik:[
            ['sound','Ritim, melodi ve ses yapısı', /tempo|ritim|ölçü|olcu|melodi|armoni|tını|tini|oktav|yarım ses|yarim-ses|majör|major|pentatonik|kromatik|monofoni|polifoni|homofoni|kanon|füg|fug/],
            ['expression','Nota, ifade ve icra', /senkop|staccato|legato|crescendo|diminuendo|fermata|sus|anahtar|transpozisyon|tremolo|forte|makam|usul/],
            ['instruments','Çalgılar ve müzik tarihi', /işitme|çelik|mozart|vivaldi|yaylı|bağlama|klavsen|klarnet/]
        ],
        Mimari:[
            ['structure','Çizim ve taşıyıcı yapılar', /plan|cephe|kesit|ölçek|olcek|konsol|taşıyıcı|tasiyici|kubbe|tonoz|pandantif|kilit taşı|kilit-tasi|lento|genleş/],
            ['spaces','Mekânlar ve tarihî mimari', /oculus|atrium|avlu|eyvan|revak|pilaster|sütun|sutun|sivri|selimiye|537|pisa|savunma|süslü|bauhaus|brütalizm|brutalizm|yerel/],
            ['sustainability','Erişilebilir ve sürdürülebilir tasarım', /rampa|havalandırma|havalandirma|güneş|gunes|yeşil çatı|yesil-cati|pasif|işlev|islev|modüler|moduler/]
        ],
        Teknoloji:[
            ['software','Programlama ve bilgisayar', /lovelace|işlemci|algoritma|akış|akis|değişken|degisken|döngü|dongu|koşul|kosul|ikili|mantık|mantik|ram|rom|ssd|işletim|isletim|derleyici|hata|api|öğrenmesi|bayt|açık kaynak|acik-kaynak|sürüm|surum|veritabani/],
            ['networks','Ağlar ve bağlantılar', /1969|1989|paket|dns|ip-adresi|router|lan|gecikme|bant|wifi|fiber|usb|bluetooth|gps/],
            ['data','Dijital medya ve güvenlik', /şifre|sifre|qr|piksel|vektör|vektor|rgb|sıkıştır|sikistir|yedek|oltalama|mfa|hash|baskı|baski/]
        ]
    };
    const englishTitles = {
        1:['Selamlaşma ve kibar ifadeler','Özne zamirleri'],
        2:['To be: olumlu, olumsuz ve soru','İyelik sıfatları'],
        3:['Artikeller ve çoğula giriş','Çoğullar ve miktar'],
        4:['Present simple: fiil ve soru','Olumsuzluk ve sıklık'],
        5:['Şimdiki zaman biçimleri','Şimdiki zaman kullanımı'],
        6:['Geçmiş zaman fiilleri','Geçmiş zaman: soru ve olumsuz'],
        7:['Gelecek: teklif, söz ve soru','Gelecek planları ve zaman'],
        8:['Beceri ve tavsiye','Zorunluluk, izin ve ihtimal'],
        9:['Yer edatları','Konum ve zaman edatları'],
        10:['Karşılaştırma biçimleri','Üstünlük ve eşitlik'],
        11:['Günlük yaşam kelimeleri','Yolculuk ve yön tarifleri'],
        12:['Present perfect ve koşula giriş','Koşullar ve cümle bağlantıları']
    };

    function score(rule, fact) {
        const matches = value => rule.test(normalize(value));
        return (matches(fact.key) ? 6 : 0) + (matches(fact.topic) ? 4 : 0)
            + (matches(fact.visual?.title) ? 2 : 0) + (matches(fact.text) ? 1 : 0);
    }
    function poolsFor(facts) {
        const pools = [];
        for (let start = 0; start < facts.length; start += 5) pools.push(facts.slice(start, start + 5));
        if (pools.length > 1 && pools.at(-1).length < 5) pools.at(-2).push(...pools.pop());
        return pools;
    }
    function makeUnit(course, group) {
        const unit = {id:courseCodes[course] + '-' + group.id, title:group.title,
            level:group.level || '', number:group.number || null, lessons:[]};
        poolsFor(group.facts).forEach((facts, index) => {
            const topics = [...new Set(facts.map(f => f.topic))];
            // Eski kartlarda topic bazen yalnızca cevap ("5", "yoğun" vb.) idi.
            // Ders başlığında bu cevapları kullanmak yerine gerçek konu kümesini göster.
            const authoredTopics = [...new Set(facts.filter(f => !f.key.startsWith('legacy-')).map(f => f.topic))];
            const title = group.lessonTitles?.[index]
                || (authoredTopics.length ? authoredTopics.slice(0,2).join(' ve ') : group.title + ' · Temel bilgiler');
            const levels = [...new Set(facts.map(f => f.level).filter(Boolean))].sort();
            const id = course === 'İngilizce' ? unit.id + '-l' + (index + 1)
                : unit.id + '-' + keyOf(facts[0]);
            const lesson = {id,course,unitId:unit.id,unitTitle:unit.title,title,topics,
                level:levels.join(' / '),levels,factKeys:facts.map(keyOf),facts:[...facts],
                index:index + 1};
            unit.lessons.push(lesson); byId.set(id,lesson);
        });
        unit.levels = [...new Set(unit.lessons.flatMap(lesson => lesson.levels))];
        unit.level = unit.levels.join(' / ');
        return unit;
    }
    function build(course) {
        const facts = bank.facts.filter(f => f.course === course && bank.valid(f));
        if (course === 'İngilizce') {
            const groups = new Map();
            facts.forEach(f => {
                const number = Number(f.unit) || 1;
                if (!groups.has(number)) groups.set(number,{id:'u' + number,number,
                    title:f.unitTitle || 'İngilizce',level:f.level || '',
                    lessonTitles:englishTitles[number],facts:[]});
                groups.get(number).facts.push(f);
            });
            return [...groups.values()].sort((a,b) => a.number - b.number).map(g => makeUnit(course,g));
        }
        const rules = unitRules[course] || [['fundamentals',course + ' konuları',/.*/]];
        const groups = rules.map(([id,title]) => ({id,title,facts:[]}));
        facts.forEach(f => {
            let best = 0, bestScore = -1;
            rules.forEach((rule,index) => {
                const weight = score(rule[2],f);
                if (weight > bestScore) { best = index; bestScore = weight; }
            });
            groups[best].facts.push(f);
        });
        // Beşten az soruluk bir ünite test açamaz; komşu başlığı koruyarak birleştir.
        for (let i = groups.length - 1; i >= 0; i--) {
            if (!groups[i].facts.length) { groups.splice(i,1); continue; }
            if (groups[i].facts.length >= 5 || groups.length === 1) continue;
            const target = i > 0 ? i - 1 : 1;
            groups[target].facts.push(...groups[i].facts);
            groups[target].title += ' · ' + groups[i].title;
            groups.splice(i,1);
        }
        return groups.map(g => makeUnit(course,g));
    }
    courses.forEach(course => byCourse.set(course,build(course)));
    const unitsFor = course => byCourse.get(course) || [];
    const getLesson = id => byId.get(String(id)) || null;
    const lessonsFor = course => unitsFor(course).flatMap(unit => unit.lessons);
    const completed = (lesson,progress) => {
        const record = progress?.lessons?.[lesson.id];
        return !!record && record.completed === true && record.total === 5 && record.done === 5;
    };
    function state(lesson,progress) {
        if (!lesson || !byId.has(lesson.id)) return 'locked';
        if (completed(lesson,progress)) return 'completed';
        const lessons = lessonsFor(lesson.course), index = lessons.findIndex(l => l.id === lesson.id);
        return index >= 0 && lessons.slice(0,index).every(l => completed(l,progress)) ? 'next' : 'locked';
    }
    function nextLesson(lesson,progress) {
        if (!lesson) return null;
        const lessons = lessonsFor(lesson.course), index = lessons.findIndex(l => l.id === lesson.id);
        return lessons.slice(index + 1).find(l => state(l,progress) === 'next') || null;
    }
    function complete(progress,lesson,round) {
        if (!progress || !lesson || !byId.has(lesson.id) || round?.ended !== true
            || round.total !== 5 || round.done !== 5 || round.lessonId !== lesson.id
            || typeof round.clientId !== 'string' || !round.clientId) return false;
        if (state(lesson,progress) === 'locked') return false;
        if (!progress.lessons || typeof progress.lessons !== 'object' || Array.isArray(progress.lessons)) progress.lessons = {};
        const previous = progress.lessons[lesson.id];
        if ((Array.isArray(previous?.receipts) && previous.receipts.includes(round.clientId)) || previous?.clientId === round.clientId) return false;
        const first = Math.max(0,Math.min(5,Number(round.first) || 0));
        const pts = Math.max(0,Number(round.pts) || 0);
        progress.lessons[lesson.id] = {
            completed:true,total:5,done:5,course:lesson.course,unitId:lesson.unitId,
            completedAt:previous?.completedAt || new Date().toISOString(),
            lastCompletedAt:new Date().toISOString(), clientId:round.clientId,
            first,bestFirst:Math.max(Number(previous?.bestFirst) || 0,first),
            pts,bestPts:Math.max(Number(previous?.bestPts) || 0,pts),
            rounds:(Number(previous?.rounds) || 0) + 1,
            receipts:[...(Array.isArray(previous?.receipts) ? previous.receipts : []),round.clientId].slice(-256)
        };
        return true;
    }

    const svg = {
        completed:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4 10-10"/></svg>',
        next:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7M9 16h7"/></svg>',
        locked:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
        chevron:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>'
    };
    function element(tag,className,text) {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    }

    // Bir oturum yalnız onu başlatan ders/ünite/konu/düzey seçiminde görünür.
    // Boş seçim (Tümü), belirli bir seçime denk sayılmaz; oturum silinmez.
    function canonicalSelection(lesson,selection) {
        if (!lesson || !selection || selection.course !== lesson.course) return null;
        const unit = unitsFor(lesson.course).find(item => item.id === lesson.unitId);
        const selectedUnit = String(selection.unit || '');
        if (selectedUnit && selectedUnit !== unit?.id
            && (!unit?.number || selectedUnit !== String(unit.number))) return null;
        const topic = String(selection.topic || '');
        if (topic && !lesson.topics.includes(topic)) return null;
        const level = String(selection.level || '');
        if (level && (lesson.levels.length !== 1 || lesson.levels[0] !== level)) return null;
        return {course:lesson.course,unit:selectedUnit ? unit.id : '',topic,level};
    }
    function selectionMatchesDraft(selection,draft) {
        if (!draft || draft.practice) return false;
        const lesson = getLesson(draft.lessonId);
        const selected = canonicalSelection(lesson,selection);
        const saved = canonicalSelection(lesson,draft.selection);
        return !!selected && !!saved
            && ['course','unit','topic','level'].every(key => selected[key] === saved[key]);
    }

    function render(container,{course=null,unit='',topic='',level='',progress={},onOpen=()=>{},draft=null,onResume=()=>{}}={}) {
        if (!container) return;
        container.replaceChildren();
        container.classList.add('lp-path');
        const selectedUnit = String(unit || '');
        const selection = {course,unit:selectedUnit,topic,level};
        const matchesLesson = lesson => {
            const lessonUnit = unitsFor(lesson.course).find(item => item.id === lesson.unitId);
            return (!selectedUnit || selectedUnit === lesson.unitId
                    || (lessonUnit?.number && selectedUnit === String(lessonUnit.number)))
                && (!topic || lesson.topics.includes(topic))
                && (!level || (lesson.levels.length === 1 && lesson.levels[0] === level));
        };

        // Tüm dersler görünümü mevcut derslerden oluşur. Başka konuya ait
        // yarım oturum bu genel görünümde seçili bir konunun yerine geçmez.
        if (course === null || course === '') {
            const visibleCourses = courses.filter(name => lessonsFor(name).some(matchesLesson));
            visibleCourses.forEach(name => {
                const group = element('section','lp-course-group');
                group.dataset.course = name;
                render(group,{course:name,unit,topic,level,progress,onOpen,onResume,draft:null});
                container.append(group);
            });
            if (!visibleCourses.length) container.append(element('p','lp-empty',
                'Bu seçime uygun test bulunamadı. Ders veya konu seçimini değiştirebilirsin.'));
            return;
        }
        if (!byCourse.has(course)) {
            container.append(element('p','lp-empty','Seçilen derse ait kullanılabilir test bulunamadı. Ders seçimini değiştirebilirsin.'));
            return;
        }

        const all = lessonsFor(course);
        const visibleLessons = all.filter(matchesLesson);
        const draftLesson = getLesson(draft?.lessonId);
        const sameSelectionDraft = selectionMatchesDraft(selection,draft)
            && visibleLessons.some(lesson => lesson.id === draftLesson?.id);
        const current = sameSelectionDraft ? draftLesson
            : visibleLessons.find(lesson => state(lesson,progress) === 'next')
                || visibleLessons.find(lesson => state(lesson,progress) !== 'locked')
                || visibleLessons[0];
        const done = visibleLessons.filter(lesson => completed(lesson,progress)).length;
        const percent = visibleLessons.length ? Math.round(done / visibleLessons.length * 100) : 0;
        const selected = selectedUnit && unitsFor(course).find(item => item.id === selectedUnit
            || (item.number && String(item.number) === selectedUnit));
        const context = [...new Set([selected?.title || current?.unitTitle,topic,
            level || selected?.level || current?.level].filter(Boolean))];

        const hero = element('header','lp-hero');
        const title = element('h2');
        title.append(element('span','lp-course-title',course),document.createTextNode(' '),
            element('span','lp-journey-title','Yolculuğu'));
        hero.append(title,element('p','lp-description',visibleLessons.length ? context.join(' · ')
            : 'Bu seçime uygun kullanılabilir test bulunmuyor.'));
        container.append(hero);
        const summary = element('section','lp-summary');
        const summaryCopy = element('div','lp-summary-copy');
        summaryCopy.append(element('strong','',done + ' / ' + visibleLessons.length),
            element('span','','ders tamamlandı'));
        const bar = element('div','lp-progressbar');
        bar.setAttribute('role','progressbar');
        bar.setAttribute('aria-label',[course,selected?.title,topic,level].filter(Boolean).join(' · ') + ' ders ilerlemesi');
        bar.setAttribute('aria-valuemin','0');
        bar.setAttribute('aria-valuemax',String(visibleLessons.length));
        bar.setAttribute('aria-valuenow',String(done));
        const fill = element('span'); fill.style.width = percent + '%'; bar.append(fill);
        summary.append(summaryCopy,bar); container.append(summary);

        function unitContext(lesson) {
            const units = unitsFor(lesson.course);
            const info = units.find(item => item.id === lesson.unitId);
            return 'Ünite ' + (info?.number || units.findIndex(item => item.id === lesson.unitId) + 1)
                + ' · ' + lesson.unitTitle;
        }
        function requirement(lesson) {
            const previous = all[all.findIndex(item => item.id === lesson.id) - 1];
            return previous ? 'Ön koşul: ' + previous.title : 'Önce önceki dersleri tamamla.';
        }
        function lessonMeta(lesson) {
            return 'Ders ' + lesson.index + ' · 5 soru' + (lesson.level ? ' · ' + lesson.level : '');
        }
        function openAction(lesson,isDraft) {
            return () => {
                if (state(lesson,progress) === 'locked') return;
                if (isDraft) onResume(lesson.id,draft.clientId);
                else onOpen(lesson);
            };
        }
        function lessonCopy(lesson,isPrimary=false) {
            const copy = element('div','lp-test-copy');
            copy.append(element('p','lp-test-unit',unitContext(lesson)),
                element('p','lp-test-meta',lessonMeta(lesson)),
                element(isPrimary ? 'h3' : 'strong','lp-test-title',lesson.title));
            // Konular tam metin halinde korunur; etiket veya kırpılmış özet değildir.
            const topics = element('p','lp-test-description',lesson.topics.join(' · '));
            if (topics.textContent) copy.append(topics);
            return copy;
        }

        if (current) {
            const status = state(current,progress);
            const activeSection = element('section','lp-current-section');
            activeSection.setAttribute('aria-label',sameSelectionDraft ? 'Kaldığın yer' : 'Sıradaki test');
            const heading = element('div','lp-current-heading');
            heading.append(element('h3','lp-section-title',sameSelectionDraft ? 'Kaldığın yer'
                : status === 'completed' ? 'Bilgini tazele' : 'Sıradaki test'));
            const owl = element('img','lp-current-owl');
            owl.src = 'mascot-owl.png'; owl.alt = ''; owl.width = 1117; owl.height = 1368;
            owl.setAttribute('aria-hidden','true');
            heading.append(owl); activeSection.append(heading);
            const card = element('article','lp-test-card lp-test-' + status
                + (sameSelectionDraft ? ' lp-test-draft' : ''));
            card.dataset.lessonId = current.id; card.dataset.course = current.course;
            card.dataset.unitId = current.unitId; card.setAttribute('aria-current','step');
            card.append(lessonCopy(current,true));
            if (sameSelectionDraft) {
                const step = Math.max(1,Math.min(5,(Number(draft.done) || 0) + 1));
                card.append(element('p','lp-test-session',draft.completionPending
                    ? 'Test tamamlandı · Sonuç bekliyor · 5/5'
                    : (draft.paused ? 'Mürekkep bekleniyor · ' : 'Soru ') + step + '/5'));
            }
            if (status === 'locked') card.append(element('p','lp-test-requirement',requirement(current)));
            else {
                const actionText = sameSelectionDraft ? 'Teste devam et'
                    : status === 'completed' ? 'Testi tekrar çöz' : 'Teste başla';
                const action = element('button','lp-test-action',actionText); action.type = 'button';
                action.dataset.lessonOpen = current.id;
                action.setAttribute('aria-label',actionText + ' · ' + current.title);
                action.insertAdjacentHTML('beforeend',svg.chevron);
                action.addEventListener('click',openAction(current,sameSelectionDraft));
                card.append(action);
            }
            activeSection.append(card); container.append(activeSection);
        }

        const remaining = visibleLessons.filter(lesson => lesson.id !== current?.id);
        const lists = [
            {title:'Sıradaki testler',lessons:remaining.filter(lesson => !completed(lesson,progress))},
            {title:'Tamamlanan testler',lessons:remaining.filter(lesson => completed(lesson,progress))}
        ];
        lists.forEach(group => {
            if (!group.lessons.length) return;
            const listSection = element('section','lp-list-section');
            listSection.append(element('h3','lp-section-title',group.title));
            const list = element('ol','lp-test-list');
            group.lessons.forEach(lesson => {
                const status = state(lesson,progress);
                const row = element('li','lp-test-row lp-test-' + status);
                row.dataset.lessonId = lesson.id; row.dataset.course = lesson.course;
                row.dataset.unitId = lesson.unitId;
                const icon = element('span','lp-test-icon'); icon.innerHTML = svg[status];
                icon.setAttribute('aria-hidden','true');
                const copy = lessonCopy(lesson);
                const stateLabel = status === 'completed' ? 'Tamamlandı' : status === 'locked' ? 'Kilitli' : 'Sıradaki';
                copy.append(element('span','lp-test-status',stateLabel));
                if (status === 'locked') copy.append(element('p','lp-test-requirement',requirement(lesson)));
                row.append(icon,copy);
                if (status !== 'locked') {
                    const actionText = status === 'completed' ? 'Yeniden çöz' : 'Başla';
                    const action = element('button','lp-test-row-action',actionText);
                    action.type = 'button'; action.dataset.lessonOpen = lesson.id;
                    action.setAttribute('aria-label',actionText + ' · ' + lesson.title);
                    action.insertAdjacentHTML('beforeend',svg.chevron);
                    action.addEventListener('click',openAction(lesson,false)); row.append(action);
                }
                list.append(row);
            });
            listSection.append(list); container.append(listSection);
        });
        if (!visibleLessons.length) container.append(element('p','lp-empty',
            'Bu seçime uygun test bulunamadı. Ders, ünite, konu veya düzey filtresini değiştirebilirsin.'));
        if (level && unitsFor(course).some(info => (!selectedUnit || selectedUnit === info.id
            || (info.number && selectedUnit === String(info.number)))
            && info.lessons.some(lesson => lesson.levels.length > 1 && lesson.levels.includes(level)))) {
            container.append(element('p','lp-next-hint','Birden fazla düzey içeren dersleri görmek için seviye filtresinde Tüm seviyeleri seç.'));
        }
        const available = all.find(lesson => state(lesson,progress) === 'next');
        if (available && !visibleLessons.some(lesson => lesson.id === available.id)) {
            container.append(element('p','lp-next-hint','Sıradaki ders: ' + available.title
                + '. Bu ders seçili filtrelerin dışında; kilit açmak için önce onu tamamla. Filtreleri değiştirerek görebilirsin.'));
        }
    }
    window.StudyLessons = {courses,unitsFor,getLesson,state,nextLesson,complete,render,selectionMatchesDraft};
})();
```

## learning-screen-v42.css

```css
/* v42: gerçek ders verileriyle tek aktif test kartı ve sade test sırası.
   Ses/performance tercihleri bu yerleşimi veya animasyonları değiştirmez. */
#cloze-page #cz-quizview[data-test-view="path"] > #cz-path {
    padding: 4px 14px 28px;
    background: transparent;
}
#cloze-page #cz-path .lp-hero {
    display: block;
    min-width: 0;
    padding: 16px 0 18px;
}
#cloze-page #cz-path .lp-hero h2 {
    margin: 0;
    color: var(--app-text);
    font-size: clamp(27px, 7.2vw, 34px);
    line-height: 1.2;
    font-weight: 850;
    letter-spacing: -.025em;
}
#cloze-page #cz-path :is(.lp-course-title, .lp-journey-title) { display: inline; }
#cloze-page #cz-path .lp-description {
    margin: 9px 0 0;
    color: var(--app-secondary);
    font-size: 15px;
    line-height: 1.55;
}
#cloze-page #cz-path .lp-summary {
    display: block;
    margin: 0 0 20px;
    padding: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
    box-shadow: none;
}
#cloze-page #cz-path .lp-summary-copy {
    display: flex;
    align-items: baseline;
    flex-wrap: wrap;
    gap: 6px 9px;
}
#cloze-page #cz-path .lp-summary-copy strong {
    color: var(--lp-green-ink);
    font-size: 25px;
    line-height: 1.25;
    font-weight: 850;
    font-variant-numeric: tabular-nums;
}
#cloze-page #cz-path .lp-summary-copy span {
    color: var(--app-secondary);
    font-size: 14px;
    line-height: 1.5;
}
#cloze-page #cz-path .lp-progressbar {
    width: 100%;
    height: 7px;
    margin-top: 10px;
    background: var(--app-hover);
}
#cloze-page #cz-path .lp-progressbar > span {
    background: linear-gradient(90deg, #77e94d, #99ef62);
    box-shadow: none;
    transition: width .4s ease;
}
#cloze-page #cz-path .lp-current-section { min-width: 0; margin-bottom: 25px; }
#cloze-page #cz-path .lp-current-heading {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 76px;
    align-items: center;
    gap: 12px;
    min-width: 0;
    min-height: 90px;
    margin-bottom: 8px;
}
#cloze-page #cz-path .lp-section-title {
    margin: 0;
    color: var(--app-text);
    font-size: 21px;
    line-height: 1.35;
    font-weight: 800;
    letter-spacing: -.015em;
}
#cloze-page #cz-path .lp-current-owl {
    display: block;
    width: 76px;
    height: 90px;
    object-fit: contain;
    object-position: center bottom;
    justify-self: end;
    background: transparent;
    transform-origin: center bottom;
    animation: czBreathe 3s ease-in-out infinite;
}
#cloze-page #cz-path .lp-test-card {
    width: 100%;
    min-width: 0;
    height: auto;
    padding: 18px 16px;
    border: 1px solid var(--lp-green-border);
    border-radius: 19px;
    color: var(--app-text);
    background: linear-gradient(125deg, rgba(52, 107, 33, .18), transparent 78%), var(--lp-green-soft);
}
#cloze-page #cz-path .lp-test-card.lp-test-locked {
    border-color: var(--app-border);
    background: var(--surface-light);
}
#cloze-page #cz-path .lp-test-copy { min-width: 0; }
#cloze-page #cz-path .lp-test-unit {
    margin: 0 0 8px;
    color: var(--app-secondary);
    font-size: 14px;
    line-height: 1.55;
}
#cloze-page #cz-path .lp-test-meta {
    margin: 0 0 7px;
    color: var(--app-secondary);
    font-size: 13px;
    line-height: 1.55;
}
#cloze-page #cz-path .lp-test-title {
    display: block;
    margin: 0;
    color: var(--app-text);
    font-size: 23px;
    line-height: 1.4;
    font-weight: 800;
    letter-spacing: -.015em;
}
#cloze-page #cz-path .lp-test-description {
    margin: 9px 0 0;
    color: var(--app-secondary);
    font-size: 14px;
    line-height: 1.6;
}
#cloze-page #cz-path :is(.lp-test-session, .lp-test-requirement) {
    margin: 12px 0 0;
    color: var(--app-secondary);
    font-size: 14px;
    line-height: 1.55;
}
#cloze-page #cz-path .lp-test-session { font-variant-numeric: tabular-nums; }
#cloze-page #cz-path .lp-test-action {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    min-width: 0;
    min-height: 50px;
    margin-top: 18px;
    padding: 12px 16px;
    border: 1px solid #84e34f;
    border-radius: 14px;
    color: #11210a;
    background: linear-gradient(115deg, #96ed62, #78e748);
    font-family: inherit;
    font-size: 16px;
    line-height: 1.4;
    font-weight: 800;
    cursor: pointer;
    touch-action: manipulation;
    transition: transform .18s ease, background .18s ease, border-color .18s ease;
}
#cloze-page #cz-path :is(.lp-test-action, .lp-test-row-action) svg {
    flex: 0 0 20px;
    width: 20px;
    height: 20px;
    fill: none;
    stroke: currentColor;
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;
}
#cloze-page #cz-path :is(.lp-test-action, .lp-test-row-action):active { transform: translateY(2px); }
#cloze-page #cz-path :is(.lp-test-action, .lp-test-row-action):focus-visible {
    outline: 2px solid var(--app-focus);
    outline-offset: 3px;
}
#cloze-page #cz-path :is(.lp-test-action, .lp-test-row-action):disabled { cursor: wait; }
#cloze-page #cz-path .lp-list-section > .lp-section-title { margin: 0 0 13px; }
#cloze-page #cz-path .lp-test-list {
    display: flex;
    flex-direction: column;
    gap: 11px;
    min-width: 0;
    margin: 0;
    padding: 0;
    list-style: none;
}
#cloze-page #cz-path .lp-test-row {
    display: grid;
    grid-template-columns: 36px minmax(0, 1fr);
    align-items: start;
    gap: 12px;
    min-width: 0;
    padding: 15px 13px;
    border: 1px solid var(--app-border);
    border-radius: 16px;
    background: var(--surface-light);
}
#cloze-page #cz-path .lp-test-icon {
    display: grid;
    place-items: center;
    width: 36px;
    height: 42px;
    border-radius: 12px;
    background: var(--app-hover);
    color: var(--app-secondary);
}
#cloze-page #cz-path .lp-test-icon svg {
    display: block;
    width: 21px;
    height: 21px;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.8;
    stroke-linecap: round;
    stroke-linejoin: round;
}
#cloze-page #cz-path .lp-test-row .lp-test-unit { margin: 0 0 4px; font-size: 12px; }
#cloze-page #cz-path .lp-test-row .lp-test-meta { margin: 0 0 5px; font-size: 12px; }
#cloze-page #cz-path .lp-test-row .lp-test-title { font-size: 16px; line-height: 1.45; }
#cloze-page #cz-path .lp-test-row .lp-test-description { margin-top: 7px; font-size: 13px; }
#cloze-page #cz-path .lp-test-row .lp-test-requirement { margin-top: 7px; font-size: 13px; }
#cloze-page #cz-path .lp-test-status {
    display: inline-block;
    margin-top: 9px;
    color: var(--app-secondary);
    font-size: 12px;
    font-weight: 700;
    line-height: 1.5;
}
#cloze-page #cz-path .lp-test-row.lp-test-next .lp-test-status { color: var(--app-accent-text); }
#cloze-page #cz-path .lp-test-row-action {
    grid-column: 2;
    display: inline-flex;
    justify-self: start;
    align-items: center;
    justify-content: flex-start;
    gap: 8px;
    min-width: 44px;
    min-height: 44px;
    margin: 0;
    padding: 8px 0;
    border: 0;
    border-radius: 9px;
    color: var(--app-accent-text);
    background: transparent;
    font-family: inherit;
    font-size: 14px;
    font-weight: 750;
    line-height: 1.5;
    cursor: pointer;
    touch-action: manipulation;
    transition: transform .18s ease, background .18s ease, border-color .18s ease;
}
#cloze-page #cz-path :is(.lp-hero h2, .lp-description, .lp-section-title, .lp-test-unit,
    .lp-test-meta, .lp-test-title, .lp-test-description, .lp-test-session,
    .lp-test-requirement, .lp-test-action, .lp-test-row-action, .lp-next-hint, .lp-empty) {
    min-width: 0;
    white-space: normal;
    overflow-wrap: normal;
    word-break: normal;
    hyphens: none;
}
#cloze-page #cz-path .lp-next-hint {
    margin: 15px 0 0;
    padding: 0;
    border: 0;
    border-radius: 0;
    color: var(--app-secondary);
    background: transparent;
    font-size: 14px;
    line-height: 1.6;
}
#cloze-page #cz-path .lp-course-group + .lp-course-group { margin-top: 30px; padding-top: 22px; }
@media (min-width: 560px) {
    #cloze-page #cz-path .lp-test-row {
        grid-template-columns: 42px minmax(0, 1fr) auto;
        align-items: center;
        gap: 14px;
    }
    #cloze-page #cz-path .lp-test-row-action { grid-column: 3; grid-row: 1; padding: 8px 5px; }
}
```

## mobile-ui-v42.css

```css
/* Lessogro v42 — shared mobile chrome, feed and profile.
   Loaded last, after the existing component and theme styles.
   Data, media loading, scroll snapping, motion and audio remain component owned. */
:root {
    --nav-height: 66px;
    --nav-total: calc(var(--nav-height) + var(--safe-bottom, env(safe-area-inset-bottom, 0px)));
    --ui-gold: #f5cf46;
    --ui-gold-edge: #806d2e;
    --ui-canvas: #090b0c;
    --ui-surface: #171a1e;
    --ui-edge: #2b3036;
    --ui-secondary: #b2b7c1;
}
:root[data-theme="light"] {
    --ui-gold: #9a6504;
    --ui-gold-edge: #bd881d;
    --ui-canvas: #ffffff;
    --ui-surface: #f4f4f5;
    --ui-edge: #d4d4d8;
    --ui-secondary: #52525b;
}

/* One shared four-item navigation stays in its existing grid row. Its safe-area
   space is included in --nav-total, so no page is covered by a fixed footer. */
.app-container > .bottom-nav {
    height: var(--nav-total);
    min-height: var(--nav-total);
    padding: 0 4px var(--safe-bottom, env(safe-area-inset-bottom, 0px));
    background: var(--ui-canvas);
    border-top: 1px solid var(--ui-edge);
    align-items: stretch;
    gap: 0;
}
.bottom-nav .nav-btn {
    flex: 1 1 0;
    min-width: 0;
    min-height: 44px;
    padding: 7px 3px 6px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    color: var(--ui-secondary);
    line-height: 1.2;
    text-align: center;
    touch-action: manipulation;
}
.bottom-nav .nav-btn.active {
    color: var(--ui-gold);
}
.bottom-nav .nav-icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    width: 28px;
    height: 28px;
}
.bottom-nav .nav-btn > svg,
.bottom-nav .nav-icon > svg {
    width: 26px;
    height: 26px;
    flex: 0 0 auto;
}
.bottom-nav .add-icon-wrapper {
    width: 26px;
    height: 26px;
    border-width: 1.7px;
    border-radius: 7px;
}
.bottom-nav .add-icon-wrapper > svg {
    width: 19px;
    height: 19px;
}
.bottom-nav .nav-label {
    max-width: 100%;
    color: inherit;
    font-size: 11px;
    font-weight: 500;
    line-height: 1.3;
    white-space: normal;
    overflow-wrap: normal;
    word-break: normal;
    hyphens: none;
}
.bottom-nav .nav-btn.active .nav-label { font-weight: 700; }
.bottom-nav .nav-btn:focus-visible {
    outline: 2px solid var(--ui-gold);
    outline-offset: -4px;
    border-radius: 12px;
}

/* Feed controls retain their overlay and independent music/search actions. */
#top-controls {
    padding-left: 14px;
    padding-right: 14px;
    gap: 0;
}
#top-controls .top-header-row {
    align-items: center;
    gap: 8px;
}
#top-controls .brand-group { gap: 7px; }
#top-controls .logo {
    font-size: 22px;
    font-weight: 800;
    letter-spacing: -.65px;
}
#top-controls .streak-badge {
    padding: 5px 8px;
    min-height: 29px;
    border-color: rgba(224, 167, 49, .5);
    background: rgba(34, 28, 13, .68);
    color: #f5cf46;
    box-shadow: inset 0 1px 0 rgba(255, 229, 164, .08);
    font-size: 12px;
}
#top-controls .streak-ico .ico { color: #f5bd3b; }
#top-controls .top-right { gap: 5px; }
#top-controls :is(#focus-music-btn.focus-music-btn, .course-search-btn) {
    width: 44px;
    height: 44px;
    min-width: 44px;
    min-height: 44px;
    flex-basis: 44px;
    background: rgba(8, 10, 11, .48);
    border-color: rgba(231, 234, 241, .3);
    color: #f4f4f5;
}
#top-controls #focus-music-btn.focus-music-btn[aria-pressed="true"] {
    color: #f5cf46;
    border-color: rgba(245, 207, 70, .65);
    background: rgba(41, 33, 13, .74);
}
#top-controls #category-filter-bar {
    margin-top: 7px;
    padding-left: 0;
    padding-right: 0;
}
#top-controls #category-filter-bar.course-bubble-hidden {
    margin-top: 0;
    padding-top: 0;
    padding-bottom: 0;
}
#top-controls #selected-course-chip {
    padding: 9px 14px;
    border-radius: 15px;
    border-color: #f4f4f5;
    background: #f4f4f5;
    color: #101113;
    font-size: 14px;
    font-weight: 700;
    line-height: 1.35;
    overflow-wrap: normal;
    word-break: normal;
    hyphens: none;
    box-shadow: 0 2px 8px rgba(0, 0, 0, .16);
}

/* A fixed action gutter is shared by the photo, text and long-scroll states.
   Long text gets its existing internal scroll area, not a line clamp. */
#reels-page .reel-item:not(.quiz-reel) { padding-bottom: 13px; }
#reels-page .reel-item:not(.quiz-reel) .content-area {
    width: calc(100% - 62px);
    min-width: 0;
    padding-left: 14px;
    padding-right: 8px;
    padding-bottom: 8px;
    max-height: calc(100% - var(--feed-top, 116px) - 20px);
    overflow-y: auto;
    overflow-wrap: break-word;
    word-break: normal;
    hyphens: none;
}
#reels-page .course-tag {
    max-width: 100%;
    margin-bottom: 9px;
    padding: 4px 9px;
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: 6px;
    background: rgba(255, 255, 255, .15);
    font-size: 12px;
    line-height: 1.4;
}
#reels-page .note-content {
    font-size: clamp(18px, 4.8vw, 21px);
    line-height: 1.38;
    font-weight: 700;
    overflow-wrap: break-word;
    word-break: normal;
}
#reels-page .music-info {
    margin-top: 10px;
    gap: 5px;
    font-size: 11px;
    font-weight: 450;
    line-height: 1.6;
    color: #d4d7df;
}
#reels-page .music-info .lic {
    font-size: 9px;
    padding: 1px 5px;
    border: 0;
    border-radius: 4px;
    background: rgba(255, 255, 255, .13);
}
#reels-page .img-credit { margin-top: 8px; line-height: 1.5; }
#reels-page .actions {
    right: 8px;
    bottom: 21px;
    width: 48px;
    gap: clamp(8px, 2vh, 15px);
}
#reels-page .action-group { width: 100%; gap: 2px; }
#reels-page .action-btn { width: 44px; height: 44px; }
#reels-page .action-btn svg { max-width: 28px; max-height: 28px; }
#reels-page .action-label { font-size: 11px; line-height: 1.3; }

/* Profile reflects the existing account and all five live statistics. */
#profile-page { background: var(--ui-canvas); }
#profile-page .profile-header {
    padding: 28px 14px 18px;
    min-width: 0;
}
#profile-page .settings-btn { top: 13px; right: 10px; }
#profile-page .settings-btn > svg { width: 23px; height: 23px; }
#profile-page .profile-pic-wrapper {
    width: 84px;
    height: 84px;
    margin-bottom: 12px;
}
#profile-page .profile-pic {
    background: var(--ui-surface);
    border-color: var(--ui-edge);
}
#profile-page .edit-badge {
    width: 25px;
    height: 25px;
    border-color: var(--ui-canvas);
    background: var(--ui-surface);
}
#profile-page #display-username {
    margin-bottom: 22px;
    font-size: 18px;
    font-weight: 750;
    line-height: 1.35;
}
#profile-page .profile-stats {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 5px;
    width: 100%;
    align-items: start;
}
#profile-page .stat { min-width: 0; text-align: center; }
#profile-page .stat strong {
    max-width: 100%;
    font-size: 16px;
    line-height: 1.35;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
}
#profile-page .stat span {
    max-width: 100%;
    margin-top: 4px;
    font-size: 11px;
    line-height: 1.4;
    color: var(--ui-secondary);
    overflow-wrap: normal;
    word-break: normal;
    hyphens: none;
}
#profile-page #stat-streak { justify-content: center; flex-wrap: wrap; gap: 4px; }
#profile-page .profile-tabs { border-color: var(--ui-edge); }
#profile-page .tab-btn {
    min-height: 48px;
    padding: 11px;
    color: var(--ui-secondary);
    border-bottom-width: 2px;
    border-top: 0;
    border-left: 0;
    border-right: 0;
    background: transparent;
    font-family: inherit;
}
#profile-page .tab-btn.active {
    color: var(--app-text);
    border-bottom-color: var(--ui-gold);
}
#profile-page .tab-btn > svg { width: 23px; height: 23px; }
#profile-page .profile-content { padding-top: 3px; }
#profile-page .empty-state {
    height: auto;
    min-height: max(210px, calc(var(--app-height, 100dvh) - var(--nav-total) - 286px));
    padding: 24px 20px;
    gap: 18px;
    font-size: 14px;
    line-height: 1.5;
    color: var(--ui-secondary);
}
#profile-page .empty-state > svg,
#profile-page .empty-state > .ico { width: 42px; height: 42px; }

/* Learning header: resource counts above the Test/Lig switch. Lesson cards and
   their layout are owned by learning-screen-v42.css. */
#cloze-page .cz-wrap { background: var(--ui-canvas); }
#cloze-page .cz-stage .cz-mascot { width: 64px; height: 78px; }
#cloze-page .cz-pending-recovery {
    display: block;
    max-width: 100%;
    min-height: 44px;
    margin-top: 8px;
    padding: 8px 12px;
    border: 1px solid var(--ui-gold-edge);
    border-radius: 10px;
    background: var(--app-accent-bg);
    color: var(--app-accent-text);
    font: inherit;
    font-weight: 700;
    white-space: normal;
    overflow-wrap: normal;
    cursor: pointer;
}
#cloze-page .cz-brand-row {
    display: flex;
    flex: 0 0 auto;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    min-width: 0;
    gap: 8px 12px;
    padding: 16px 14px 15px;
}
#cloze-page .cz-brand-row[hidden] { display: none; }
#cloze-page .cz-brand {
    max-width: 100%;
    color: var(--app-text);
    font-size: clamp(26px, 8vw, 32px);
    font-weight: 800;
    letter-spacing: -.9px;
    line-height: 1.15;
}
#cloze-page .cz-brand > span { color: var(--ui-gold); }
#cloze-page .cz-brand-row #cz-resource-pill {
    margin-left: auto;
    min-height: 44px;
    padding: 7px 10px;
    gap: 7px;
    border-color: var(--ui-gold-edge);
    background: var(--ui-canvas);
    box-shadow: inset 0 1px 0 rgba(250, 220, 114, .05);
    font-size: 16px;
    line-height: 1.3;
}
#cloze-page .cz-brand-row #cz-resource-pill strong { white-space: nowrap; overflow-wrap: normal; }
#cloze-page .cz-brand-row #cz-resource-pill .cz-resource-coins { color: var(--ui-gold); }
#cloze-page .cz-brand-row #cz-resource-pill .cz-coin { width: 25px; height: 24px; }
#cloze-page .cz-brand-row #cz-resource-pill .cz-inkwell { flex-basis: 28px; width: 28px; height: 28px; }
#cloze-page .cz-brand-row #cz-resource-pill .cz-resource-chevron { flex-basis: 12px; }
#cloze-page .cz-brand-row #cz-resource-pill .cz-resource-chevron svg { width: 12px; height: 14px; }
#cloze-page .cz-brand-row #cz-resource-pill .cz-resource-divider { background: var(--ui-edge); }
#cloze-page .cz-heading[data-path-header] {
    display: block;
    flex: 0 0 auto;
    min-width: 0;
    padding: 0 14px 12px;
}
#cloze-page .cz-heading[data-path-header] .cz-tabs {
    display: flex;
    width: 100%;
    max-width: none;
    min-width: 0;
    margin: 0;
    padding: 0;
    gap: 0;
    border: 1px solid var(--ui-edge);
    border-radius: 17px;
    background: var(--ui-canvas);
}
#cloze-page .cz-heading[data-path-header] .cz-tabbtn {
    position: relative;
    flex: 1 1 0;
    min-width: 0;
    min-height: 48px;
    padding: 10px 8px;
    border: 1px solid transparent;
    border-radius: 16px;
    background: transparent;
    color: var(--ui-secondary);
    font-size: 16px;
    line-height: 1.4;
}
#cloze-page .cz-heading[data-path-header] .cz-tabbtn.on {
    background: var(--app-accent-bg);
    border-color: var(--ui-gold-edge);
    color: var(--app-text);
    box-shadow: inset 0 -3px 0 var(--ui-gold);
}
#cloze-page .cz-heading[data-path-header] .cz-tabbtn.on .ico { color: var(--ui-gold); }
#cloze-page .cz-heading[data-path-header] .cz-tabbtn .ico { width: 20px; height: 20px; }

/* Wider type settings and narrower phones can wrap whole controls naturally.
   No animation, transition or effect preference is changed in these rules. */
@media (max-width: 340px) {
    #top-controls { padding-left: 10px; padding-right: 10px; }
    #top-controls .brand-group { gap: 5px; }
    #top-controls .logo { font-size: 21px; }
    #top-controls .streak-badge { padding-left: 7px; padding-right: 7px; }
    #profile-page .profile-header { padding-left: 10px; padding-right: 10px; }
    #cloze-page .cz-brand-row { padding-left: 12px; padding-right: 12px; gap: 8px; }
    #cloze-page .cz-heading[data-path-header] { padding-left: 12px; padding-right: 12px; }
}
```

## sw.js

```javascript
/* Lessogro — Service Worker (v42)
   Uygulama kabuğu: önce ağ, çevrimdışıysa önbellek (eski sürüm app.js/style.css'in takılı kalmasını önler).
   Müzik/görsel isteklerine DOKUNMAZ. */

const CACHE = 'lessogro-v42';
const SHELL = ['./', 'index.html', 'style.css', 'responsive.css', 'viewport.js', 'storage.js', 'fallback-scenes.js', 'fallback-visuals.js', 'media.css', 'media-catalog.js', 'media-sources.js', 'media-engine.js', 'photos.js', 'facts.js', 'config.js', 'leaderboard-reader.js', 'supabase.js', 'backend-league.js', 'extra-facts-science.js', 'extra-facts-social.js', 'extra-facts-humanities.js', 'content-engine.js', 'audio-dna.js', 'app.js', 'cloze.js', 'cloze.css', 'league.js', 'league.css', 'icons.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
SHELL.push('password-reset.js', 'password-reset.css');
SHELL.push('image-loader.js', 'preferences.js', 'preferences.css');
SHELL.push('extra-facts-english.js', 'mascot-owl.png');
SHELL.push('learning-path.js', 'learning-path.css');
SHELL.push('ink-engine.js', 'ink.css', 'inkwell-pair.png');
SHELL.push('practice-engine.js', 'test-layout.css');
SHELL.push('course-search.js', 'course-search.css');
SHELL.push('path-screen.css');
SHELL.push('studio-service.js');
SHELL.push('test-scores.js');
SHELL.push('mobile-ui-v42.css', 'learning-screen-v42.css');

self.addEventListener('install', event => {
    self.skipWaiting();
    event.waitUntil(
        caches.open(CACHE).then(cache =>
            Promise.allSettled(SHELL.map(f => cache.add(new Request(f, { cache: 'reload' }))))
        ).catch(() => { })
    );
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
            .then(() => self.clients.claim())
            .catch(() => { })
    );
});

self.addEventListener('fetch', event => {
    const req = event.request;
    if (req.method !== 'GET') return;

    let url;
    try { url = new URL(req.url); } catch (e) { return; }

    if (url.origin !== self.location.origin) return;
    const shellImage = /\/(?:mascot-owl|inkwell-pair|apple-touch-icon|icon-192|icon-512)\.png$/i.test(url.pathname);
    if (/\.(mp3|ogg|m4a|wav|mp4|webm|png|jpe?g|webp|gif|svg)$/i.test(url.pathname) && !shellImage) return;

    event.respondWith(
        fetch(req).then(res => {
            if (res && res.status === 200 && res.type === 'basic') {
                const copy = res.clone();
                caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { });
            }
            return res;
        }).catch(() => caches.match(req).then(r => r || (req.mode === 'navigate' ? caches.match('index.html') : undefined)))
    );
});
```

