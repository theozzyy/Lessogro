/* Adres çubuğu / klavye değişince uygulama görünen alanı kullanır. */
(() => {
    const root = document.documentElement, viewport = window.visualViewport;
    const topControls = document.getElementById('top-controls');
    let pending = 0, previousHeight = 0;
    const editable = () => {
        const el = document.activeElement;
        return !!el && (el.matches('textarea,select,[contenteditable="true"]') ||
            el.matches('input:not([type="file"]):not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"])'));
    };
    function update() {
        pending = 0;
        root.classList.toggle('input-focused',editable());
        // Yakınlaştırmada sayfayı küçültmeyerek kullanıcıya büyütme/pan olanağı bırak.
        if (viewport && Math.abs(viewport.scale - 1) > .02) return;
        const height = Math.round(viewport ? viewport.height : window.innerHeight);
        if (height <= 0) return;
        const offset = viewport ? Math.max(0,viewport.offsetTop) : 0;
        const feed = document.getElementById('reels-container');
        const oldFeedHeight = feed ? feed.clientHeight : 0;
        const index = oldFeedHeight > 0 ? Math.round(feed.scrollTop / oldFeedHeight) : 0;
        const changed = height !== previousHeight;
        if (changed) root.style.setProperty('--app-height',height + 'px');
        root.style.setProperty('--viewport-top',offset + 'px');
        root.classList.toggle('keyboard-open',editable() && window.innerHeight - height > 120);
        if (topControls) {
            const headerHeight = Math.ceil(topControls.getBoundingClientRect().height);
            if (headerHeight > 0) root.style.setProperty('--feed-top',headerHeight + 'px');
        }
        previousHeight = height;
        if (changed && oldFeedHeight > 0 && feed.children.length > 0) {
            requestAnimationFrame(() => {
                if (feed.clientHeight > 0 && feed.clientHeight !== oldFeedHeight) {
                    const behavior = feed.style.scrollBehavior;
                    feed.style.scrollBehavior = 'auto';
                    feed.scrollTop = Math.min(index,feed.children.length - 1) * feed.clientHeight;
                    feed.style.scrollBehavior = behavior;
                }
            });
        }
    }
    function schedule() { if (!pending) pending = requestAnimationFrame(update); }
    window.addEventListener('resize',schedule,{passive:true});
    window.addEventListener('orientationchange',schedule,{passive:true});
    window.addEventListener('pageshow',schedule,{passive:true});
    document.addEventListener('focusin',schedule);
    document.addEventListener('focusout',schedule);
    if (viewport) {
        viewport.addEventListener('resize',schedule,{passive:true});
        viewport.addEventListener('scroll',schedule,{passive:true});
    }
    if (window.ResizeObserver && topControls) new ResizeObserver(schedule).observe(topControls);
    update();
})();
