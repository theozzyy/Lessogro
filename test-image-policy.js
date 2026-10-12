/* v48 · Yalnız test görseli sunumu: cevap değerlendirmesini/veriyi değiştirmez.
 * Güvenli açıklama mevcut metadata'dan gelir; soru cümlesinden türetilmez.
 * Açıklamada kabul edilen cevabın kendisi veya belirgin bir parçası varsa gizlenir.
 * topic/unitTitle sıradan içerik metadata'sıdır; cevap öncesinde güvenli kabul edilmez. */
(() => {
    'use strict';
    const GENERIC_ALT='Soruya ait görsel';
    const CONNECTORS=new Set(['a','an','the','of','to','in','on','for','and','or','by','at','with',
        've','veya','ile','bir','bu','da','de','la','le']);
    const strings=value=>Array.isArray(value)?value.filter(item=>typeof item==='string'):[];
    function fold(value) {
        return String(value ?? '').normalize('NFKC').toLocaleLowerCase('tr-TR')
            .replace(/ı/g,'i').normalize('NFKD').replace(/\p{M}/gu,'')
            .replace(/[’‘ʼ`´]/g,"'").replace(/[^\p{L}\p{N}]+/gu,' ').trim().replace(/\s+/g,' ');
    }
    function answers(question) {
        const fact=question?.f || question || {};
        const values=[question?.word,fact.blank,...strings(question?.accepted),
            ...strings(fact.acceptedAnswers),...strings(fact.answers),...strings(fact.answerAliases)];
        if(window.StudyAnswers?.aliases)values.push(...StudyAnswers.aliases(fact,question?.word || fact.blank));
        return [...new Set(values.filter(value=>typeof value==='string').map(fold).filter(Boolean))];
    }
    function containsAnswer(text,question) {
        const value=fold(text);if(!value)return false;
        const padded=' '+value+' ',words=value.split(' ');
        for(const answer of answers(question)) {
            if(padded.includes(' '+answer+' '))return true;
            // Özel adın soyadı / bir tarihin yılı gibi cevabın belirgin parçaları
            // tek başına da ipucu olabilir. Fazladan gizlemek puanlamayı etkilemez.
            const parts=answer.split(' ').filter(part=>!CONNECTORS.has(part) && (part.length>=3 || /\p{N}/u.test(part)));
            if(parts.some(part=>words.some(word=>word===part || part.length>=3 && word.startsWith(part))))return true;
            // DON'T / dont gibi noktalama varyantları yalnız sunumda da gizlenir.
            const compact=answer.replaceAll(' ','');
            if(compact.length>=3 && words.includes(compact))return true;
        }
        return false;
    }
    function caption(question,media,{revealed=false}={}) {
        const fact=question?.f || question || {};
        const authored=[fact.testImageCaption,fact.quizImageCaption,media?.testImageCaption,media?.quizImageCaption];
        // Ana sayfa başlığı veya görsel dosya adı test açıklaması sayılmaz.
        // Yalnız test için özellikle yazılmış açıklama cevap öncesinde adaydır.
        const existing=revealed?[fact.imageCaption,media?.caption,fact.visual?.caption,fact.topic,fact.unitTitle]:[];
        for(const candidate of [...authored,...existing]) {
            if(typeof candidate!=='string' || !candidate.trim())continue;
            const value=candidate.trim();
            if(revealed || !containsAnswer(value,question))return value;
        }
        return '';
    }
    window.StudyTestImages=Object.freeze({genericAlt:GENERIC_ALT,containsAnswer,caption,answers});
})();
