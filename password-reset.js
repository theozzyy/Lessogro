/* DersKaydır v30 — ES module; ortak Auth hata mesajları ve Supabase istemcisi.
   Auth dinleyicisi supabase.js içinde erken kaydedilir. Burada ikinci istemci yok. */
const byId = id => document.getElementById(id);
const authService = () => {
    if (!window.SupabaseLeague?.getClient) {
        throw Object.assign(new Error('Auth servisi hazır değil.'), { code: 'SDK_UNAVAILABLE' });
    }
    return window.SupabaseLeague;
};
const recoveryState = () => window.SupabaseLeague?.passwordRecoveryState?.() || { pending: false, ready: false };
const failure = (code, message) => Object.assign(new Error(message), { code });
let initialized = false, requestBusy = false, updateBusy = false;
let recoveryOwner = null, recoveryRevision = 0, toastTimer = 0;

/** Sıfırlama e-postası: parola veya oturum bilgisi bu modülde saklanmaz. */
export async function requestPasswordReset(email) {
    const address = String(email || '').trim();
    if (!/^[^\s@]+@[^\s@]+$/.test(address)) {
        throw failure('INVALID_EMAIL', 'Geçerli bir e-posta adresi yaz.');
    }
    const supabase = await authService().getClient();
    const { data, error } = await supabase.auth.resetPasswordForEmail(address, {
        redirectTo: window.location.origin
    });
    if (error) throw error;
    return data;
}

/** Yalnız doğrulanmış recovery oturumundaki kullanıcının şifresini değiştir. */
export async function updateRecoveredPassword(newPassword) {
    if (typeof newPassword !== 'string' || newPassword.length < 6) {
        throw failure('SHORT_PASSWORD', 'Şifren en az 6 karakter olmalı.');
    }
    const supabase = await authService().getClient();
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) throw sessionError;
    const state = recoveryState(), user = sessionData.session?.user;
    if (!state.pending || !state.ready || !user || state.userId !== user.id) {
        throw failure('RECOVERY_REQUIRED', 'Bağlantının süresi dolmuş olabilir. Yeni bir bağlantı iste.');
    }
    const { data, error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) throw error;
    if (!data.user || data.user.id !== user.id) {
        throw failure('RECOVERY_REQUIRED', 'Oturum değişti. Yeni bir sıfırlama bağlantısı iste.');
    }
    return data;
}

function expired(error) {
    return ['RECOVERY_REQUIRED', 'session_not_found', 'refresh_token_not_found', 'refresh_token_already_used',
        'otp_expired', 'bad_jwt', 'user_not_found', 'AuthSessionMissingError'].includes(error?.code || error?.name) ||
        /session missing|session.*expired|token.*expired|invalid.*jwt/i.test(String(error?.message || ''));
}

function errorMessage(error) {
    const code = String(error?.code || ''), message = String(error?.message || '');
    if (['INVALID_EMAIL', 'SHORT_PASSWORD'].includes(code)) return error.message;
    if (expired(error)) return 'Bağlantı geçersiz veya süresi dolmuş. Yeni bir şifre sıfırlama bağlantısı iste.';
    if (Number(error?.status) >= 400 && window.SupabaseLeague?.authMessage) return window.SupabaseLeague.authMessage(error);
    if (code === 'same_password') return 'Yeni şifren önceki şifrenden farklı olmalı.';
    if (code === 'weak_password' || /password.*(least|weak|characters|strength)/i.test(message)) {
        const minimum = message.match(/(?:at least|minimum)\s+(\d+)\s+characters/i)?.[1];
        return minimum ? `Supabase en az ${minimum} karakter istiyor. Daha uzun bir şifre seç.`
            : 'Daha güçlü bir şifre seç. Supabase projesindeki şifre kurallarını karşılamalı.';
    }
    if (/rate_limit|over_email_send_rate_limit|over_request_rate_limit/.test(code) || error?.status === 429 || /rate limit|too many/i.test(message)) {
        return 'Çok fazla deneme yapıldı. Biraz bekleyip yeniden dene.';
    }
    if (code === 'email_address_invalid') return 'Geçerli bir e-posta adresi yaz.';
    if (['SDK_UNAVAILABLE', 'CONFIG_REQUIRED', 'UNSAFE_KEY'].includes(code)) {
        return window.SupabaseLeague?.message(error) || 'Bulut bağlantısı hazırlanamadı. Biraz sonra yeniden dene.';
    }
    if (navigator.onLine === false || /fetch|network|timeout|abort/i.test(message) || error?.name === 'AbortError') {
        return 'Bağlantı kurulamadı. İnternetini kontrol edip yeniden dene.';
    }
    return window.SupabaseLeague?.authMessage?.(error) || 'İşlem tamamlanamadı. Biraz sonra yeniden dene.';
}

function status(id, message = '', tone = '') {
    const element = byId(id);
    element.dataset.tone = tone;
    element.textContent = message;
}

function busy(formId, buttonId, value, normalLabel, busyLabel) {
    const form = byId(formId), button = byId(buttonId);
    form.setAttribute('aria-busy', String(value));
    form.querySelectorAll('input, button').forEach(element => { element.disabled = value; });
    button.setAttribute('aria-busy', String(value));
    button.textContent = value ? busyLabel : normalLabel;
}

function announce(message) {
    const toast = byId('password-reset-toast');
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; toast.textContent = ''; }, 3600);
}

function dialogChanged() {
    window.dispatchEvent(new Event('lessogro:auth-dialog'));
}

export function isOpen() {
    return !!(byId('forgot-password-modal')?.open || byId('new-password-modal')?.open);
}

function cleanRecoveryUrl() {
    const url = new URL(window.location.href);
    // Hash'i temizlemek location.hash = '' ile aynı sonucu verir; yeni geçmiş girdisi oluşturmaz.
    url.hash = '';
    if (url.searchParams.get('type') === 'recovery' || url.searchParams.has('error') || url.searchParams.has('error_code')) {
        ['type', 'code', 'error', 'error_code', 'error_description'].forEach(key => url.searchParams.delete(key));
    }
    try { window.history.replaceState(window.history.state, '', url.pathname + url.search); }
    catch { window.location.hash = ''; }
}

function finishRecovery() {
    authService().finishPasswordRecovery();
    cleanRecoveryUrl();
    window.dispatchEvent(new Event('lessogro:recovery-finished'));
}

function closeRequest() {
    if (requestBusy) return;
    byId('forgot-password-modal').close();
    byId('forgot-password-form').reset();
    status('forgot-password-status');
    const state = recoveryState();
    if (state.pending && !state.ready) finishRecovery();
    dialogChanged();
}

function closeRecovery() {
    if (updateBusy) return;
    ++recoveryRevision;
    recoveryOwner = null;
    byId('new-password-modal').close();
    byId('new-password-form').reset();
    status('new-password-status');
    finishRecovery();
    dialogChanged();
}

export function openForgotPassword(email = '') {
    if (!initialized) initPasswordReset();
    const modal = byId('forgot-password-modal');
    if (!modal || requestBusy) return;
    status('forgot-password-status');
    const input = byId('forgot-password-email');
    input.value = String(email || byId('setup-email')?.value || '').trim();
    if (!modal.open) modal.showModal();
    input.focus();
    dialogChanged();
}

function openRecovery() {
    const state = recoveryState(), modal = byId('new-password-modal');
    if (!state.ready || !state.userId || !modal) return;
    if (modal.open && recoveryOwner === state.userId) return;
    ++recoveryRevision;
    recoveryOwner = state.userId;
    byId('forgot-password-modal').close();
    byId('new-password-form').reset();
    byId('new-password-confirm').setCustomValidity('');
    status('new-password-status');
    if (!modal.open) modal.showModal();
    byId('new-password-input').focus();
    dialogChanged();
}

async function submitRequest(event) {
    event.preventDefault();
    if (requestBusy || !event.currentTarget.reportValidity()) return;
    requestBusy = true;
    status('forgot-password-status');
    busy('forgot-password-form', 'forgot-password-submit', true, 'Bağlantıyı Gönder', 'Gönderiliyor...');
    try {
        await requestPasswordReset(byId('forgot-password-email').value);
        status('forgot-password-status', 'Bu adresle bir hesap varsa, şifre sıfırlama bağlantısını gönderdik. Gelen kutunu ve spam klasörünü kontrol et.', 'success');
    } catch (error) {
        status('forgot-password-status', errorMessage(error), 'error');
    } finally {
        requestBusy = false;
        busy('forgot-password-form', 'forgot-password-submit', false, 'Bağlantıyı Gönder', 'Gönderiliyor...');
    }
}

async function submitNewPassword(event) {
    event.preventDefault();
    if (updateBusy) return;
    const input = byId('new-password-input'), confirm = byId('new-password-confirm');
    confirm.setCustomValidity(input.value === confirm.value ? '' : 'Şifreler eşleşmiyor.');
    if (!event.currentTarget.reportValidity()) return;
    const attempt = recoveryRevision;
    updateBusy = true;
    status('new-password-status');
    busy('new-password-form', 'new-password-submit', true, 'Şifreyi Güncelle', 'Güncelleniyor...');
    try {
        await updateRecoveredPassword(input.value);
        if (attempt !== recoveryRevision) return;
        ++recoveryRevision;
        recoveryOwner = null;
        byId('new-password-modal').close();
        byId('new-password-form').reset();
        finishRecovery();
        announce('Şifren güncellendi. DersKaydır kullanmaya devam edebilirsin.');
        dialogChanged();
    } catch (error) {
        if (attempt !== recoveryRevision) return;
        if (expired(error)) {
            ++recoveryRevision;
            recoveryOwner = null;
            authService().invalidatePasswordRecovery();
            byId('new-password-modal').close();
            byId('new-password-form').reset();
            // Geçersiz bağlantı şifre değiştirme izni vermez; kullanıcı yeni bağlantı isteyebilir.
            openForgotPassword();
            status('forgot-password-status', errorMessage(error), 'error');
        } else {
            status('new-password-status', errorMessage(error), 'error');
        }
    } finally {
        updateBusy = false;
        busy('new-password-form', 'new-password-submit', false, 'Şifreyi Güncelle', 'Güncelleniyor...');
    }
}

function handleAuthChange(event) {
    const state = recoveryState();
    if (event.detail.event === 'PASSWORD_RECOVERY' || (state.pending && state.ready)) {
        openRecovery();
    } else if (byId('new-password-modal').open && (!state.ready || event.detail.userId !== recoveryOwner)) {
        ++recoveryRevision;
        recoveryOwner = null;
        byId('new-password-modal').close();
        byId('new-password-form').reset();
        openForgotPassword();
        status('forgot-password-status', 'Oturum değişti veya kapandı. Yeni bir şifre sıfırlama bağlantısı iste.', 'error');
    }
}

async function restoreRecoveryDialog() {
    if (!recoveryState().pending) return;
    try {
        const supabase = await authService().getClient();
        const { error } = await supabase.auth.getSession();
        if (error) throw error;
        // SDK'nin ilk recovery bildirimini kilit dışında tamamlamasına izin ver.
        await new Promise(resolve => setTimeout(resolve, 0));
        const state = recoveryState();
        if (state.ready) openRecovery();
        else if (state.pending) {
            openForgotPassword();
            status('forgot-password-status', 'Bağlantı geçersiz veya süresi dolmuş. Yeni bir şifre sıfırlama bağlantısı iste.', 'error');
        }
    } catch (error) {
        if (!recoveryState().pending) return;
        openForgotPassword();
        status('forgot-password-status', errorMessage(error), 'error');
    }
}

export function initPasswordReset() {
    if (initialized) return;
    if (!byId('forgot-password-modal') || !byId('new-password-modal')) return;
    initialized = true;
    byId('auth-forgot')?.addEventListener('click', () => openForgotPassword());
    byId('forgot-password-form').addEventListener('submit', submitRequest);
    byId('new-password-form').addEventListener('submit', submitNewPassword);
    ['new-password-input', 'new-password-confirm'].forEach(id => {
        byId(id).addEventListener('input', () => byId('new-password-confirm').setCustomValidity(''));
    });
    document.querySelectorAll('[data-pw-close]').forEach(button => {
        button.addEventListener('click', () => button.dataset.pwClose === 'request' ? closeRequest() : closeRecovery());
    });
    [['forgot-password-modal', closeRequest], ['new-password-modal', closeRecovery]].forEach(([id, close]) => {
        const modal = byId(id);
        modal.addEventListener('cancel', event => { event.preventDefault(); close(); });
        modal.addEventListener('close', dialogChanged);
        modal.addEventListener('click', event => {
            if (event.target !== modal) return;
            const rect = modal.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close();
        });
    });
    window.addEventListener('lessogro:cloud-auth', handleAuthChange);
    restoreRecoveryDialog();
}

// app.js yalnız modal durumunu okur; dışarıdan ikinci bir Auth dinleyicisi kurmaz.
window.LessogroPasswordReset = Object.freeze({ openForgotPassword, isOpen });
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPasswordReset, { once: true });
else initPasswordReset();
