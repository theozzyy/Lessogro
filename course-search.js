/* Lessogro v37 — ana akış ders araması ve seçili ders baloncuğu.
 * cloze.js sonrasında yüklenir; içerik sırası ve medya için StudyFeed kullanılır.
 * Ses, test ve ekonomi motorlarına müdahale etmez. */
(() => {
    'use strict';
    const feed = window.StudyFeed;
    const page = document.getElementById('reels-page');
    const scroller = document.getElementById('reels-container');
    const row = document.getElementById('category-filter-bar');
    const chip = document.getElementById('selected-course-chip');
    const label = document.getElementById('selected-course-label');
    const music = document.getElementById('focus-music-btn');
    const app = document.querySelector('.app-container');
    if (!feed || !page || !scroller || !row || !chip || !label || !music || !app) return;

    const magnifier = '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg>';
    const search = document.createElement('button');
    search.type = 'button';
    search.id = 'course-search-btn';
    search.className = 'course-search-btn';
    search.innerHTML = magnifier;
    search.setAttribute('aria-label', 'Ders ara ve akışı filtrele');
    search.setAttribute('aria-haspopup', 'dialog');
    search.setAttribute('aria-controls', 'course-search-dialog');
    search.setAttribute('aria-expanded', 'false');
    search.title = 'Ders ara';
    music.after(search);

    const overlay = document.createElement('div');
    overlay.className = 'course-search-overlay';
    overlay.hidden = true;
    overlay.innerHTML = `
        <section id="course-search-dialog" class="course-search-panel" role="dialog" aria-modal="true" aria-labelledby="course-search-title" aria-describedby="course-search-description" tabindex="-1">
            <header class="course-search-heading">
                <h2 id="course-search-title">Hangi derse çalışmak istiyorsun?</h2>
                <button type="button" class="course-search-close" aria-label="Ders aramasını kapat"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
            </header>
            <p id="course-search-description">Bir ders seç; akışta yalnızca o dersin içeriklerini gör.</p>
            <label class="course-search-field" for="course-search-input">
                ${magnifier}
                <span class="course-search-sr-only">Ders veya seviye ara</span>
                <input id="course-search-input" type="search" placeholder="Ders veya seviye ara (ör. B2)" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="search" aria-controls="course-search-options" aria-describedby="course-search-status">
            </label>
            <div class="course-search-favorites" role="group" aria-label="Sık kullanılan dersler"></div>
            <section class="course-level-panel" aria-labelledby="course-level-title" hidden><h3 id="course-level-title"></h3><div class="course-level-options" role="group" aria-label="Alt filtre"></div><p>Yalnız açıkça etiketlenmiş içerikler gösterilir. Sıfır içerikli seçimler boş görünür.</p></section>
            <p id="course-search-status" class="course-search-status" role="status" aria-live="polite" aria-atomic="true"></p>
            <div id="course-search-options" class="course-search-options" role="group" aria-label="Ders seçimi"></div>
            <p class="course-search-empty" hidden>Bu adla eşleşen ders bulunamadı. Aramanı değiştir veya arama kutusunu temizle.</p>
        </section>`;
    document.body.append(overlay);
    const panel = overlay.querySelector('.course-search-panel');
    const input = overlay.querySelector('input');
    const options = overlay.querySelector('.course-search-options');
    const status = overlay.querySelector('.course-search-status');
    const empty = overlay.querySelector('.course-search-empty');
    const closeButton = overlay.querySelector('.course-search-close');
    const favorites = overlay.querySelector('.course-search-favorites');
    const levelPanel = overlay.querySelector('.course-level-panel');
    const levelOptions = overlay.querySelector('.course-level-options');
    const key = value => window.StudyBank.normalize(value);
    // Arama Türkçe harfleri ve aksansız klavye girişini de kabul eder.
    const searchKey = value => key(value).normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i');
    const homeActive = () => page.classList.contains('active');
    let opened = false, opener = null, previousInert = false;

    function syncSelection() {
        const scope = StudyScope.get();
        const name = scope.course === 'all' ? 'Tümü' : StudyScope.label(scope);
        label.textContent = name;
        chip.dataset.course = scope.course;
        chip.dataset.level = scope.level;
        chip.setAttribute('aria-label', name + ' seçili. Ders ve seviye seçimini değiştir');
        chip.title = 'Seçili filtre: ' + name;
        measureChip();
    }
    function courseButton(course, selected) {
        const button = document.createElement('button'); button.type = 'button';
        button.className = 'course-search-option'; button.dataset.course = course;
        button.setAttribute('aria-pressed', String(selected === course));
        button.textContent = (selected === course ? '✓ ' : '') + (course === 'all' ? 'Tümü / temizle' : course);
        return button;
    }
    function renderOptions() {
        const scope = StudyScope.get(), query = searchKey(input.value.trim());
        const courses = ['all', ...feed.getCourses()];
        const matches = courses.filter(course => searchKey(course === 'all' ? 'Tümü temizle' : course).includes(query));
        options.replaceChildren(...matches.map(course => courseButton(course,scope.course)));
        favorites.replaceChildren(...['all','Matematik','İngilizce','Tarih'].filter(c => courses.includes(c)).map(c => courseButton(c,scope.course)));
        // A CEFR search can select English directly, even before a course is chosen.
        let levelCourse = scope.course;
        if (query && StudyScope.CEFR.some(level => searchKey('İngilizce '+level).includes(query))) levelCourse = 'İngilizce';
        const levels = StudyScope.levels(levelCourse);
        const visible = levels.filter(level => !query || searchKey(levelCourse+' '+level).includes(query) || searchKey(levelCourse).includes(query));
        levelPanel.hidden = !levels.length || (!!query && !visible.length);
        overlay.querySelector('#course-level-title').textContent = levelCourse === 'Matematik' ? 'Matematik · Sınıf seçimi' : 'İngilizce · CEFR seviyesi';
        levelOptions.replaceChildren();
        if (!levelPanel.hidden) {
            const list = [{value:'',title:levelCourse === 'Matematik' ? 'Tüm sınıflar / eski havuz' : 'Tüm seviyeler'},...visible.map(level => ({value:level,title:level}))];
            for (const item of list) {
                const scopeOption = {course:levelCourse,level:item.value};
                const active = scope.course === levelCourse && scope.level === item.value;
                const button = document.createElement('button'); button.type = 'button'; button.dataset.level = item.value; button.dataset.levelCourse = levelCourse;
                button.setAttribute('aria-pressed',String(active));
                const title = document.createElement('strong'); title.textContent = (active ? '✓ ' : '') + item.title;
                const count = document.createElement('small');
                const cards = StudyBank.facts.filter(f => f.feedHidden !== true && StudyScope.matchesFact(f,scopeOption)).length;
                const tests = StudyLessons.unitsFor(levelCourse).flatMap(u => u.lessons).filter(l => StudyScope.matchesLesson(l,scopeOption)).length;
                count.textContent = cards+' kart · '+tests+' test'+(!cards && !tests ? ' · İçerik yok' : '');
                button.append(title,count); levelOptions.append(button);
            }
        }
        const total = matches.length + (levelPanel.hidden ? 0 : visible.length);
        empty.hidden = total > 0;
        empty.textContent = 'Bu aramayla eşleşen ders veya seviye bulunamadı. Aramanı değiştir veya temizle.';
        status.textContent = total ? matches.length + ' ders · Seçili: ' + StudyScope.label(scope) : 'Eşleşen ders veya seviye yok';
    }

    function open() {
        if (opened || !homeActive()) return;
        opener = document.activeElement;
        previousInert = app.inert;
        input.value = '';
        renderOptions();
        setBubbleHidden(false);
        opened = true;
        overlay.hidden = false;
        panel.scrollTop = 0;
        app.inert = true;
        search.setAttribute('aria-expanded', 'true');
        chip.setAttribute('aria-expanded', 'true');
        input.focus({preventScroll:true});
    }

    function close({restoreFocus = true} = {}) {
        if (!opened) return;
        opened = false;
        overlay.hidden = true;
        app.inert = previousInert;
        search.setAttribute('aria-expanded', 'false');
        chip.setAttribute('aria-expanded', 'false');
        if (restoreFocus && homeActive()) {
            const target = opener?.isConnected && opener !== document.body && !opener.closest('[inert]') ? opener : search;
            target.focus({preventScroll:true});
        }
        resetScrollBaseline();
    }

    search.addEventListener('click', open);
    chip.addEventListener('click', open);
    input.addEventListener('input', renderOptions);
    closeButton.addEventListener('click', () => close());
    overlay.addEventListener('click', event => { if (event.target === overlay) close(); });
    function selectCourse(event) {
        const button = event.target.closest('button[data-course]'); if (!button) return;
        const course = button.dataset.course;
        feed.select(course,''); syncSelection(); setBubbleHidden(false);
        if (StudyScope.levels(course).length) {
            input.value = ''; renderOptions(); panel.scrollTop = 0;
            levelPanel.querySelector('button')?.focus({preventScroll:true});
        } else {close({restoreFocus:false});chip.focus({preventScroll:true});}
    }
    options.addEventListener('click',selectCourse);
    favorites.addEventListener('click',selectCourse);
    levelOptions.addEventListener('click',event => {
        const button = event.target.closest('button[data-level]'); if (!button) return;
        feed.select(button.dataset.levelCourse,button.dataset.level);
        close({restoreFocus:false});syncSelection();setBubbleHidden(false);chip.focus({preventScroll:true});
    });
    overlay.addEventListener('keydown', event => {
        // Arama açıkken ana akışın ok/PageUp/PageDown dinleyicisine ulaşmasın.
        event.stopPropagation();
        if (event.key === 'Escape') { event.preventDefault(); close(); return; }
        if (event.key !== 'Tab') return;
        const focusable = [...panel.querySelectorAll('button:not(:disabled), input:not(:disabled)')];
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
            event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault(); first.focus();
        }
    });

    // Yalnız seçili ders satırı kapanır; başlık, müzik ve arama görünür kalır.
    let bubbleHidden = false, lastPosition = 0, direction = 0, distance = 0, scrollFrame = 0;
    function setBubbleHidden(hidden) {
        if (hidden === bubbleHidden) return;
        bubbleHidden = hidden;
        if (hidden && row.contains(document.activeElement)) document.activeElement.blur();
        row.classList.toggle('course-bubble-hidden', hidden);
        row.setAttribute('aria-hidden', String(hidden));
        row.inert = hidden;
        chip.tabIndex = hidden ? -1 : 0;
    }
    function measureChip() {
        // Uzun adlar ve büyük yazı ayarlarında satır yüksekliği içerikten hesaplanır.
        const height = chip.getBoundingClientRect().height;
        if (height > 0) row.style.setProperty('--course-row-height', Math.ceil(height * 1.04 + 12) + 'px');
    }
    function position() {
        const height = scroller.clientHeight;
        const max = Math.max(0, scroller.scrollHeight - height);
        const offset = Math.max(0, Math.min(scroller.scrollTop, max));
        // Eski kartların bellekten kaldırılması sahte bir yukarı hareket yaratmasın.
        const removed = typeof feed.getRemovedDistance === 'function'
            ? feed.getRemovedDistance() : feed.getRemovedCount() * height;
        return offset + removed;
    }
    function resetScrollBaseline() {
        lastPosition = position();
        direction = 0;
        distance = 0;
        if (feed.getRemovedCount() === 0 && scroller.scrollTop <= 4) setBubbleHidden(false);
    }
    function observeScroll() {
        scrollFrame = 0;
        if (!homeActive() || opened) { resetScrollBaseline(); return; }
        const next = position(), delta = next - lastPosition;
        // Çok küçük hareketler birikir; ters yöndeki küçük titreşim görünümü değiştirmez.
        if (Math.abs(delta) < 2) return;
        lastPosition = next;
        if (feed.getRemovedCount() === 0 && scroller.scrollTop <= 4) {
            setBubbleHidden(false); direction = 0; distance = 0; return;
        }
        const nextDirection = Math.sign(delta);
        if (nextDirection !== direction) { direction = nextDirection; distance = 0; }
        distance += Math.abs(delta);
        if (direction > 0 && distance >= 32) setBubbleHidden(true);
        else if (direction < 0 && distance >= 20) setBubbleHidden(false);
    }
    // app.js'in görünür kart/bellek penceresi işlemi önce çalışır.
    scroller.addEventListener('scroll', () => {
        if (!scrollFrame) scrollFrame = requestAnimationFrame(observeScroll);
    }, {passive:true});
    window.addEventListener('lessogro:feed-category', () => { syncSelection(); setBubbleHidden(false); if(opened)renderOptions(); });
    window.addEventListener('lessogro:feed-reset', () => { setBubbleHidden(false); resetScrollBaseline(); });
    // Dolu/boş reklamın kaldırılması kullanıcı tarafından yukarı kaydırma sayılmaz.
    window.addEventListener('lessogro:feed-layout', resetScrollBaseline);
    window.addEventListener('lessogro:page-changed', event => {
        if (event.detail?.page !== 'reels') close({restoreFocus:false});
        else { syncSelection(); setBubbleHidden(false); measureChip(); resetScrollBaseline(); }
    });
    window.addEventListener('lessogro:preferences-changed', () => {
        const selected = window.StudyPreferences.get().feedCourse;
        if (selected !== feed.getSelected()) feed.select(selected);
        syncSelection();
        if (opened) renderOptions();
    });
    function viewportChanged() {
        measureChip();
        // viewport.js'in adres çubuğu/klavye uyarlamasından sonra başlangıcı yenile.
        requestAnimationFrame(() => requestAnimationFrame(resetScrollBaseline));
    }
    window.addEventListener('resize', viewportChanged, {passive:true});
    window.addEventListener('orientationchange', viewportChanged, {passive:true});
    window.addEventListener('pageshow', viewportChanged, {passive:true});
    window.visualViewport?.addEventListener('resize', viewportChanged, {passive:true});
    if (window.ResizeObserver) {
        new ResizeObserver(measureChip).observe(chip);
        new ResizeObserver(resetScrollBaseline).observe(scroller);
    }
    window.StudyCourseSearch = Object.freeze({open, close});
    syncSelection();
    resetScrollBaseline();
})();
