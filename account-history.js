/* Mevcut Profil > Test istatistiği doğrulanmış hesabın kalıcı geçmişini açar. */
(() => {
    'use strict';
    let dialog=null,owner=null,returnFocus=null,cursor=null,hasMore=false,busy=false,token=0;
    const rows=new Set();
    const text=(tag,value)=>{const node=document.createElement(tag);node.textContent=value;return node;};
    const find=selector=>dialog.querySelector(selector);
    function create() {
        if(dialog)return;
        dialog=document.createElement('dialog');dialog.className='account-history-dialog';dialog.setAttribute('aria-labelledby','account-history-title');
        const header=document.createElement('header'),title=text('h2','Test geçmişi');title.id='account-history-title';
        const close=text('button','Kapat');close.type='button';close.onclick=()=>dialog.close();header.append(title,close);
        const status=text('p','');status.dataset.historyStatus='';status.setAttribute('role','status');
        const list=document.createElement('div');list.dataset.historyList='';
        const more=text('button','Daha eski sonuçları göster');more.type='button';more.dataset.historyMore='';more.hidden=true;more.onclick=()=>loadMore();
        const retry=text('button','Yeniden dene');retry.type='button';retry.dataset.historyRetry='';retry.hidden=true;retry.onclick=()=>open();
        const summary=text('p','');summary.className='profile-answer-summary';summary.dataset.historySummary='';dialog.append(header,summary,status,list,more,retry);document.body.append(dialog);
        dialog.addEventListener('close',()=>{++token;busy=false;if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true});});
    }
    function row(item) {
        const id=String(item.clientId || item.id);if(rows.has(id))return;rows.add(id);
        const lesson=StudyLessons.getLesson(item.lessonId),question=StudyBank.facts.find(f=>f.key===item.details?.key);
        const title=lesson?.title || item.details?.title || question?.topic || (item.kind==='quick'?'Hızlı test':'Eski test kaydı');
        const article=document.createElement('article');article.append(text('h3',title));
        const course=lesson?.course || item.details?.course || question?.course,at=Number(item.at);
        const date=Number.isFinite(at)?new Intl.DateTimeFormat('tr-TR',{dateStyle:'medium',timeStyle:'short',timeZone:StudyAccount.snapshot()?.timezone || 'Europe/Istanbul'}).format(new Date(at)):'';
        article.append(text('p',[course,date].filter(Boolean).join(' · ')));
        if (item.kind === 'lesson' && item.details?.progressionPolicyVersion === 'v53')
            article.append(text('p',item.details.passed ? 'Başarılı · Ders ilerlemesine işlendi' : 'Başarısız · Ders tamamlanmadı; tekrar dene'));
        if(item.points!=null && Number.isFinite(Number(item.points)))article.append(text('p','Sonuç: '+item.points+'/'+(item.kind==='quick'?10:100)+(item.kind==='lesson'?' · Lig katkısı: +'+(Number(item.delta)||0):'')));
        if(Number.isInteger(item.first) && Number.isInteger(item.total))article.append(text('p',item.first+'/'+item.total+' ilk denemede doğru'+(Number.isInteger(item.retry)?' · '+item.retry+' tekrar denemede doğru':'')));
        const answers=item.details?.questions;
        if(Array.isArray(answers) && answers.length) {
            const details=document.createElement('details');details.append(text('summary','Cevapları gözden geçir'));
            answers.forEach((answer,index)=>{
                const fact=StudyBank.facts.find(f=>f.key===answer.key),section=document.createElement('section');
                section.append(text('p',(index+1)+'. '+(fact?.text || answer.key)));
                section.append(text('p',answer.status==='first'?'İlk denemede doğru':answer.status==='retry'?'Tekrar denemede doğru':'Yanlış'));
                (Array.isArray(answer.attempts)?answer.attempts:[]).forEach(attempt=>section.append(text('p','Cevabın: '+String(attempt.answer || '—'))));
                if(fact?.blank)section.append(text('p','Doğru cevap: '+fact.blank));
                if(fact?.explanation)section.append(text('p',fact.explanation));
                details.append(section);
            });article.append(details);
        } else if(item.source!=='v44')article.append(text('p','Bu eski kayıtta ayrıntılı cevaplar saklanmamış.'));
        find('[data-history-list]').append(article);
    }
    function render(items) {(Array.isArray(items)?items:[]).forEach(row);find('[data-history-more]').hidden=!hasMore || !StudyAccount.isReady();}
    async function open() {
        create();if(busy)return;
        if(!StudyAccount.isCloud()){showToast('Hesap geçmişini eşitlemek için giriş yapmalısın.');return;}
        owner=StudyAccount.owner();returnFocus=document.activeElement;const epoch=++token;
        rows.clear();cursor=null;hasMore=false;find('[data-history-list]').replaceChildren();find('[data-history-summary]').textContent='';
        find('[data-history-status]').textContent='Test geçmişin yükleniyor…';find('[data-history-retry]').hidden=true;find('[data-history-more]').hidden=true;
        if(!dialog.open)dialog.showModal();busy=true;
        try {
            const result=await StudyAccount.sync();
            if(epoch!==token || owner!==StudyAccount.owner() || !dialog.open)return;
            const snapshot=StudyAccount.snapshot();
            if(!snapshot){find('[data-history-status]').textContent='Geçmiş yüklenemedi. Kayıtların silinmedi.';find('[data-history-retry]').hidden=false;return;}
            const q=snapshot.quiz;if(Number.isInteger(q?.correct)&&q.correct>=0&&Number.isInteger(q?.wrong)&&q.wrong>=0)find('[data-history-summary]').textContent=q.correct+' doğru cevap · '+(q.correct+q.wrong)+' yanıt';
            cursor=snapshot.historyCursor;hasMore=!!snapshot.historyHasMore;
            find('[data-history-status]').textContent=!result.ok?'Son eşitlenen geçmiş gösteriliyor. Bağlantı gelince yeniden deneyebilirsin.':snapshot.history?.length?'Hesabına kaydedilen puanlı dersler ve hızlı testler.':'Henüz bu hesaba kaydedilen test sonucu yok.';
            render(snapshot.history);find('[data-history-retry]').hidden=!!result.ok;
        } catch {if(epoch===token){find('[data-history-status]').textContent='Geçmiş yüklenemedi. Yeniden deneyebilirsin.';find('[data-history-retry]').hidden=false;}}
        finally {if(epoch===token)busy=false;}
    }
    async function loadMore() {
        if(busy || !hasMore || !StudyAccount.isReady())return;
        const epoch=token,button=find('[data-history-more]');busy=true;button.disabled=true;
        try {
            const result=await StudyAccount.historyPage(cursor,100);
            if(epoch!==token || owner!==StudyAccount.owner() || !dialog.open)return;
            if(!result.ok){find('[data-history-status]').textContent='Eski sonuçlar yüklenemedi. Gösterilen kayıtların korunuyor.';return;}
            cursor=result.cursor;hasMore=!!result.hasMore;render(result.history);
        } finally {if(epoch===token){busy=false;button.disabled=false;}}
    }
    function bind() {
        const stat=document.getElementById('stat-quiz')?.closest('.stat');if(!stat || stat.dataset.accountHistory)return;
        stat.dataset.accountHistory='1';stat.setAttribute('role','button');stat.tabIndex=0;stat.setAttribute('aria-label','Test geçmişini aç');stat.setAttribute('aria-haspopup','dialog');
        stat.addEventListener('click',open);stat.addEventListener('keydown',event=>{if(['Enter',' '].includes(event.key)){event.preventDefault();stat.click();}});
    }
    window.addEventListener('lessogro:account-ready',bind);
    window.addEventListener('lessogro:account-status',()=>{bind();if(dialog?.open && owner!==StudyAccount.owner())dialog.close();});
    document.addEventListener('DOMContentLoaded',bind,{once:true});
    const target=document.querySelector('.profile-stats');if(target)new MutationObserver(bind).observe(target,{childList:true});
    bind();
})();
