/* Lessogro v27 — İçeriğe ve kart ziyaretine özel sıcak akustik ses DNA'sı.
   Saf veri modülü: ses bağlamı, ağ isteği ve kalıcı depolama oluşturmaz.
   Aynı içerik + aynı variationSeed aynı tanımı verir; yeni ziyaret yeni doku seçer. */
(() => {
    'use strict';

    const VERSION = '3', CACHE_LIMIT = 64;
    const cache = new Map();
    const MODES = Object.freeze([
        Object.freeze({ name:'major', scale:Object.freeze([0, 2, 4, 5, 7, 9, 11]) }),
        Object.freeze({ name:'dorian', scale:Object.freeze([0, 2, 3, 5, 7, 9, 10]) }),
        Object.freeze({ name:'lydian', scale:Object.freeze([0, 2, 4, 6, 7, 9, 11]) }),
        Object.freeze({ name:'mixolydian', scale:Object.freeze([0, 2, 4, 5, 7, 9, 10]) }),
        Object.freeze({ name:'major-pentatonic', scale:Object.freeze([0, 2, 4, 7, 9]) }),
        Object.freeze({ name:'minor-pentatonic', scale:Object.freeze([0, 3, 5, 7, 10]) }),
        Object.freeze({ name:'aeolian', scale:Object.freeze([0, 2, 3, 5, 7, 8, 10]) }),
        Object.freeze({ name:'melodic-minor', scale:Object.freeze([0, 2, 3, 5, 7, 9, 11]) }),
        Object.freeze({ name:'harmonic-minor', scale:Object.freeze([0, 2, 3, 5, 7, 8, 11]) }),
        Object.freeze({ name:'lydian-pentatonic', scale:Object.freeze([0, 2, 4, 6, 9]) }),
        Object.freeze({ name:'suspended-pentatonic', scale:Object.freeze([0, 2, 5, 7, 10]) })
    ]);
    const PROGRESSIONS = Object.freeze([
        Object.freeze([0, 5, 3, 4]), Object.freeze([0, 3, 1, 4]),
        Object.freeze([0, 4, 5, 3]), Object.freeze([0, 1, 5, 4]),
        Object.freeze([0, 2, 3, 1]), Object.freeze([0, 3, 5, 4, 1, 0]),
        Object.freeze([0, 5, 1, 3, 4, 0]), Object.freeze([0, 2, 5, 1, 4, 3]),
        Object.freeze([5, 3, 0, 4]), Object.freeze([2, 5, 0, 3]),
        Object.freeze([3, 1, 4, 0]), Object.freeze([4, 2, 0, 5]),
        Object.freeze([0, 6, 4, 2]), Object.freeze([6, 4, 1, 5, 2, 0]),
        Object.freeze([0, 2, 4, 6, 5, 3]), Object.freeze([5, 4, 3, 1, 0]),
        Object.freeze([0, 3, 6, 2, 5, 1, 4]), Object.freeze([4, 1, 5, 2, 6, 3, 0]),
        Object.freeze([1, 4, 0]), Object.freeze([5, 0, 2]),
        Object.freeze([0, 4, 0, 2]), Object.freeze([3, 0, 5, 0])
    ]);
    const VOICINGS = Object.freeze([
        Object.freeze([0, 2, 4]), Object.freeze([0, 4, 9]),
        Object.freeze([0, 2, 4, 6]), Object.freeze([0, 4, 7]),
        Object.freeze([0, 2, 6]), Object.freeze([0, 4, 6, 9]),
        Object.freeze([0, 4]), Object.freeze([0, 2, 7]),
        Object.freeze([0, 3, 7]), Object.freeze([0, 3, 6]),
        Object.freeze([2, 4, 7]), Object.freeze([4, 7, 9]),
        Object.freeze([0, 6, 9]), Object.freeze([2, 6, 9]),
        Object.freeze([0, 2, 9, 11]), Object.freeze([0, 4, 9, 13])
    ]);
    const CONTOURS = Object.freeze([
        Object.freeze([0, 2, 4, 2, 7, 4, 2, 0]),
        Object.freeze([0, 4, 2, 6, 4, 2, 7, 4]),
        Object.freeze([7, 4, 2, 0, 2, 4, 6, 4]),
        Object.freeze([0, 2, 7, 4, 2, 6, 4, 2]),
        Object.freeze([0, 4, 7, 4, 2, 4, 6, 2]),
        Object.freeze([4, 2, 0, 2, 4, 7, 6, 2]),
        Object.freeze([9, 7, 4, 2, 0, -1, 2, 4]),
        Object.freeze([-2, 0, 4, 7, 9, 4, 2, 0]),
        Object.freeze([0, 7, 2, 9, 4, 11, 6, 2]),
        Object.freeze([11, 9, 7, 4, 2, 0, -2, -4]),
        Object.freeze([0, 1, 2, 4, 3, 2, 1, -1]),
        Object.freeze([4, 0, 7, 2, 9, 4, 11, 6]),
        Object.freeze([0, 4, -2, 2, -4, 0, 7, 2]),
        Object.freeze([2, 6, 9, 6, 4, 1, -1, 2])
    ]);
    const STYLES = Object.freeze([
        Object.freeze({ name:'quiet-keys', layer:'piano', events:2, chordSteps:24, tempo:[44, 63], accent:[.8, .4, .55, .35, .65, .4, .5, .35] }),
        Object.freeze({ name:'falling-keys', layer:'piano', events:4, chordSteps:16, tempo:[54, 76], accent:[.7, .45, .6, .35, .8, .45, .6, .4] }),
        Object.freeze({ name:'open-strings', layer:'strings', events:2, chordSteps:24, tempo:[44, 60], accent:[.65, .4, .5, .4, .75, .45, .55, .4] }),
        Object.freeze({ name:'bowed-response', layer:'strings', events:3, chordSteps:16, tempo:[48, 70], accent:[.5, .7, .4, .6, .45, .8, .45, .6] }),
        Object.freeze({ name:'chamber-pattern', layer:'mixed', events:6, chordSteps:8, tempo:[66, 88], accent:[.8, .45, .6, .5, .7, .4, .65, .45] }),
        Object.freeze({ name:'broken-chords', layer:'mixed', events:5, chordSteps:16, tempo:[58, 84], accent:[.65, .5, .75, .4, .55, .7, .45, .6] }),
        Object.freeze({ name:'low-room', layer:'piano', events:3, chordSteps:24, tempo:[44, 68], accent:[.7, .4, .5, .75, .35, .5, .65, .4] }),
        Object.freeze({ name:'floating-duet', layer:'mixed', events:4, chordSteps:24, tempo:[48, 76], accent:[.6, .45, .75, .4, .6, .8, .45, .55] })
    ]);
    const LEAD_REGISTERS = Object.freeze([[45, 62], [50, 67], [55, 72], [60, 77], [65, 82], [67, 84]].map(Object.freeze));
    const CHORD_REGISTERS = Object.freeze([[36, 55], [41, 60], [46, 65], [51, 70], [56, 75], [60, 79]].map(Object.freeze));
    const BASS_REGISTERS = Object.freeze([[28, 43], [32, 47], [36, 51], [40, 55], [44, 59]].map(Object.freeze));
    const STEP_PATTERNS = Object.freeze([
        Object.freeze([0, 5, 2, 7, 4, 1, 6, 3]), Object.freeze([1, 6, 3, 7, 0, 4, 2, 5]),
        Object.freeze([0, 4, 2, 6, 1, 5, 3, 7]), Object.freeze([2, 7, 0, 5, 3, 6, 1, 4]),
        Object.freeze([0, 3, 6, 2, 5, 7, 1, 4]), Object.freeze([4, 7, 1, 5, 0, 3, 6, 2])
    ]);

    function normalise(value) {
        if (typeof value !== 'string' && (typeof value !== 'number' || !Number.isFinite(value))) return '';
        let text = String(value);
        if (typeof text.normalize === 'function') text = text.normalize('NFKC');
        return text.replace(/\s+/gu, ' ').trim().toLocaleLowerCase('tr');
    }

    function firstValue(...values) {
        for (const value of values) {
            const text = normalise(value);
            if (text) return text;
        }
        return '';
    }

    function contentKey(...values) {
        for (const value of values) {
            if (typeof value !== 'string' && (typeof value !== 'number' || !Number.isFinite(value))) continue;
            let key = String(value).trim();
            if (typeof key.normalize === 'function') key = key.normalize('NFKC');
            // Kimlikler opaktır: farklı büyük/küçük harfli anahtarları birleştirme.
            if (key) return key;
        }
        return '';
    }

    // İki bağımsız 32 bit hat ve avalanche adımı. Tam kimlik de cache anahtarında
    // kaldığı için teorik hash çakışması farklı kartları birleştiremez.
    function hashPair(value) {
        const text = String(value);
        let a = 0x811c9dc5, b = 0x9e3779b9;
        for (let i = 0; i < text.length; i++) {
            const c = text.charCodeAt(i);
            a = Math.imul(a ^ c, 0x01000193);
            b = Math.imul(b ^ c, 0x85ebca6b);
            b = (b << 13) | (b >>> 19);
        }
        a = Math.imul(a ^ (a >>> 16), 0x85ebca6b);
        a = Math.imul(a ^ (a >>> 13), 0xc2b2ae35);
        b = Math.imul(b ^ (b >>> 16), 0xc2b2ae35);
        b = Math.imul(b ^ (b >>> 13), 0x85ebca6b);
        return [(a ^ (a >>> 16)) >>> 0, (b ^ (b >>> 16)) >>> 0];
    }

    function generator(seedA, seedB) {
        // SFC32'nin dört hattı her iki hash sözcüğünü ayrı ayrı taşır.
        // 64 bit giriş tek bir 32 bit XOR durumuna sıkıştırılmaz.
        let a = (seedA ^ 0x9e3779b9) >>> 0;
        let b = (seedB ^ 0x243f6a88) >>> 0;
        let c = (seedA + ((seedB << 13) | (seedB >>> 19))) >>> 0;
        let d = (seedB ^ ((seedA << 17) | (seedA >>> 15)) ^ 0xb7e15162) >>> 0;
        const next = () => {
            let value = (a + b) | 0;
            a = (b ^ (b >>> 9)) >>> 0;
            b = (c + (c << 3)) >>> 0;
            c = ((c << 21) | (c >>> 11)) >>> 0;
            d = (d + 1) >>> 0;
            value = (value + d) | 0;
            c = (c + value) >>> 0;
            return (value >>> 0) / 4294967296;
        };
        // İlk çıktılardaki seed yakınlığını dağıt; sonuç hâlâ tamamen belirlenir.
        for (let i = 0; i < 16; i++) next();
        return next;
    }

    const rounded = (value, digits = 4) => Number(value.toFixed(digits));
    const pick = (list, random) => list[Math.floor(random() * list.length)];

    function describe(input, variationSeed = 0) {
        const fact = input && typeof input === 'object' ? input : { text:input };
        const key = contentKey(fact.key, fact.contentKey, fact.id);
        const text = firstValue(fact.text, fact.explanation, fact.question);
        const course = normalise(fact.course), topic = normalise(fact.topic);
        // uid, beğeni, yorum, sıralama ve DOM indeksi müzikal kimliğe dahil edilmez.
        // Sayısal ziyaret seed'i crypto.getRandomValues ile motorda üretilir.
        // Seed verilmediğinde modül eskisi gibi içerik için kararlı bir tanımdır.
        const variation = typeof variationSeed === 'number' && Number.isFinite(variationSeed)
            ? variationSeed >>> 0
            : typeof variationSeed === 'string' ? variationSeed.trim() : 0;
        const identity = JSON.stringify([VERSION, key, course, topic, text, variation]);
        if (cache.has(identity)) {
            const existing = cache.get(identity);
            cache.delete(identity);
            cache.set(identity, existing);
            return existing;
        }

        const pair = hashPair(identity), random = generator(pair[0], pair[1]);
        const hex = n => n.toString(16).padStart(8, '0');
        const fingerprint = hex(pair[0]) + hex(pair[1]);
        const words = text.match(/[\p{L}\p{N}]+/gu) || [];
        const charCount = Array.from(text).length;
        const wordCount = words.length;
        const punctuationCount = (text.match(/[.,;:!?…]/gu) || []).length;
        const numberCount = (text.match(/\p{N}/gu) || []).length;
        const letterCount = words.reduce((sum, word) => sum + Array.from(word).length, 0);
        const averageWordLength = wordCount ? letterCount / wordCount : 0;
        const mode = pick(MODES, random), degreeCount = mode.scale.length;
        const style = pick(STYLES, random);
        const root = 24 + ((Math.floor(random() * 36) + wordCount + numberCount) % 36);
        const bpm = rounded(style.tempo[0] + ((random() + averageWordLength * .017 + punctuationCount * .007) % 1) * (style.tempo[1] - style.tempo[0]), 3);
        const progression = pick(PROGRESSIONS, random).map(degree => degree % degreeCount);
        // Akor sırası tersine çevrilebilir ve çevrim farklı dereceden başlayabilir.
        if (random() < .5) progression.reverse();
        const chordRotation = Math.floor(random() * progression.length);
        progression.push(...progression.splice(0, chordRotation));
        const middle = 1 + Math.floor(random() * (progression.length - 1));
        progression[middle] = (progression[middle] + wordCount + punctuationCount + Math.floor(random() * degreeCount)) % degreeCount;
        const voicing = Array.from(pick(VOICINGS, random));
        if (random() < .5) voicing.reverse();
        const contour = pick(CONTOURS, random);
        const rotation = (wordCount + Math.floor(random() * 8)) % 8;
        const direction = random() < .5 ? -1 : 1;
        const noteOffset = Math.floor(random() * 7) - 2;
        // Üslup 2–6 nota seçer; farklı fazlar ve aksanlar her ziyarette başka
        // enstrümantal dağılım kurar. Mutlaka ilk adımda vuruş zorunluluğu yoktur.
        const eventCount = Math.max(2, Math.min(6, style.events + (random() < .3 ? (random() < .5 ? -1 : 1) : 0)));
        const phase = Math.floor(random() * 8);
        const activeSteps = new Set(pick(STEP_PATTERNS, random).slice(0, eventCount).map(step => (step + phase) % 8));
        const density = rounded(activeSteps.size / 8);
        const arp = [], rhythm = [], accentPattern = [], instrumentPalette = [];
        const instrumentPhase = Math.floor(random() * 8);
        const accentRotation = Math.floor(random() * 8);
        for (let step = 0; step < 8; step++) {
            const contourIndex = (rotation + direction * step + 16) % 8;
            const wordLength = words.length ? Array.from(words[step % words.length]).length : step + 1;
            const sounds = activeSteps.has(step);
            const degree = contour[contourIndex] + noteOffset + (wordLength % 3 === 0 ? 1 : 0);
            arp.push(sounds ? degree : null);
            rhythm.push(sounds ? rounded(.34 + ((random() * .36 + (wordLength % 4) * .025) % .4)) : 0);
            accentPattern.push(rounded(style.accent[(step + accentRotation) % 8] * (.88 + random() * .18)));
            // Karışık üslupta salt sıra yerine ziyaret seed'ine bağlı yay/piyano
            // diyaloğu; saf üsluplar kendi enstrüman karakterini korur.
            instrumentPalette.push(style.layer === 'mixed'
                ? ((step + instrumentPhase) % 3 === 0 || random() < .28 ? 'strings' : 'piano')
                : style.layer);
        }

        const leadRegister = pick(LEAD_REGISTERS, random);
        const chordRegister = pick(CHORD_REGISTERS, random);
        const bassRegister = pick(BASS_REGISTERS, random);
        const timbre = style.layer === 'mixed' ? (random() < .6 ? 'piano' : 'strings') : style.layer;
        const stringsAttack = rounded(.8 + random() * 1.8);
        const stringRelease = rounded(1.8 + random() * 2.7);

        const descriptor = Object.freeze({
            // Tam kimlik soneki, 32/64 bit çakışmaları için eşitlik korumasıdır.
            id:'fact-dna:' + fingerprint + ':' + identity,
            signature:'sound-dna-v' + VERSION + ':' + fingerprint + ':' + identity,
            seed:pair[0],
            variationSeed:variation,
            root,
            mode:mode.name,
            scale:mode.scale,
            bpm,
            stepSeconds:60 / bpm / 2,
            stepsPerBar:8,
            stepsPerChord:style.chordSteps,
            progression:Object.freeze(progression),
            voicing:Object.freeze(voicing),
            arp:Object.freeze(arp),
            rhythm:Object.freeze(rhythm),
            accentPattern:Object.freeze(accentPattern),
            instrumentPalette:Object.freeze(instrumentPalette),
            layerStyle:style.layer,
            texture:style.name,
            leadDensity:density,
            leadLow:leadRegister[0],
            leadHigh:leadRegister[1],
            chordLow:chordRegister[0],
            chordHigh:chordRegister[1],
            bassLow:bassRegister[0],
            bassHigh:bassRegister[1],
            leadOctave:pick([0, 12, 24, 36], random),
            // Motor sine temelinin üzerine önbelleklenmiş akustik harmonikler
            // ekler. Bu tanım sert kare/testere dalgalarına geri dönmez.
            timbre,
            wave:'sine',
            padWave:'sine',
            cutoff:rounded(560 + random() * 990, 2),
            swing:rounded(random() * .11),
            pianoAttack:rounded(.025 + random() * .08),
            pianoRelease:rounded(2.2 + random() * 3.4),
            stringsAttack,
            stringRelease,
            // Kartlar arası morph kapalıdır; bu alan yalnız eski çağrılarla
            // veri uyumluluğu içindir. Motor yeni karta bağımsız parça başlatır.
            morphSeconds:0,
            pianoColor:rounded(.12 + random() * .62),
            stringBrightness:rounded(.12 + random() * .62),
            padDepth:rounded(.12 + random() * .28),
            attack:stringsAttack,
            detune:rounded(random() * 4 - 2),
            release:stringRelease,
            pan:rounded(random() * .6 - .3),
            density,
            phraseBars:random() < .5 ? 2 : 4,
            features:Object.freeze({
                charCount, wordCount, punctuationCount, numberCount,
                averageWordLength:rounded(averageWordLength)
            })
        });
        cache.set(identity, descriptor);
        if (cache.size > CACHE_LIMIT) cache.delete(cache.keys().next().value);
        return descriptor;
    }

    window.LessogroSoundDNA = Object.freeze({
        version:VERSION,
        describe,
        hash:value => hashPair(normalise(value))[0]
    });
})();
