/* Lessogro v45: conservative answer equivalence and a single spelling review.
   Keep the correctness rules aligned with the private server matcher. */
(() => {
    const SAFE_CONTRACTIONS = new Set([
        "don't", "doesn't", "didn't", "isn't", "aren't", "wasn't", "weren't",
        "hasn't", "haven't", "hadn't", "can't", "couldn't", "shouldn't", "wouldn't",
        "mustn't", "needn't", "shan't", "mightn't", "won't", "i'm", "i've",
        "you're", "you've", "they'll", "they're", "they've", "we've", "that'll",
        "that's", "what's", "who's", "where's", "when's", "why's", "how's",
        "there's", "here's"
    ]);
    // These are real words as well as apostrophe-less contractions. Only an
    // authored alias may make them equivalent; they must not trigger a review.
    const AMBIGUOUS = new Set([
        'its', "it's", 'were', "we're", 'ill', "i'll", 'well', "we'll",
        'shell', "she'll", 'hell', "he'll", 'shed', "she'd", 'wed', "we'd",
        'id', "i'd", 'lets', "let's", 'whore', "who're", 'whod', "who'd"
    ]);
    const TRAILING_PUNCTUATION = new Set(['.', ',', '!', '?', ';', ':']);
    const languageOf = value => (typeof value === 'object' ? value?.language : value) === 'en' ? 'en' : 'tr';
    const normalize = (value, language = 'tr') => String(value ?? '').normalize('NFKC')
        .toLocaleLowerCase(languageOf(language)).replace(/[\u2018\u2019]/g, "'")
        .replace(/\s+/g, ' ').trim();

    function aliases(fact, canonical = fact?.blank) {
        const values = [canonical, ...(Array.isArray(fact?.acceptedAnswers) ? fact.acceptedAnswers : []),
            ...(Array.isArray(fact?.answers) ? fact.answers : [])];
        const seen = new Set();
        return values.filter(value => {
            if (typeof value !== 'string') return false;
            const key = normalize(value, fact);
            if (!key || seen.has(key)) return false;
            seen.add(key); return true;
        });
    }

    function permittedTrailing(value, fact) {
        const configured = fact?.answerPolicy?.permittedPunctuation;
        const entries = Array.isArray(configured) ? configured : typeof configured === 'string' ? [configured] : [];
        const permitted = new Set(entries.filter(entry => typeof entry === 'string')
            .flatMap(entry => [...entry]).filter(ch => TRAILING_PUNCTUATION.has(ch)));
        // A decimal, a signed number or any numeric expression stays intact.
        if (!permitted.size || !/\p{L}/u.test(value) || /\p{N}/u.test(value)) return value;
        let result = value;
        while (result && permitted.has(result.slice(-1))) result = result.slice(0, -1).trimEnd();
        return result;
    }

    function omitSafeApostrophes(value, fact) {
        if (languageOf(fact) !== 'en' || fact?.answerPolicy?.allowApostropheOmission === false) return value;
        return value.replace(/[a-z]+(?:'[a-z]+)+/g, (token, offset, whole) => {
            // Unicode letter/number neighbours must not turn a token fragment
            // into a contraction (for example within a name or formula).
            const before = [...whole.slice(0, offset)].pop(), after = [...whole.slice(offset + token.length)][0];
            if ((before && /[\p{L}\p{N}']/u.test(before)) || (after && /[\p{L}\p{N}']/u.test(after))) return token;
            return SAFE_CONTRACTIONS.has(token) ? token.replace("'", '') : token;
        });
    }

    function correctMatch(value, fact, accepted, canonical) {
        const normalized = normalize(value, fact), prepared = permittedTrailing(normalized, fact);
        if (!normalized) return null;
        for (const answer of accepted) {
            const target = normalize(answer, fact), targetPrepared = permittedTrailing(target, fact);
            let reason = '';
            if (normalized === target) reason = target === normalize(canonical, fact) ? 'exact' : 'alias';
            else if (prepared === targetPrepared) reason = 'permitted-punctuation';
            // Omission is authorized by an authored contraction target. A plain
            // word such as "cant" or "wont" cannot accept "can't" or "won't".
            else if (omitSafeApostrophes(targetPrepared, fact) !== targetPrepared
                && omitSafeApostrophes(prepared, fact) === omitSafeApostrophes(targetPrepared, fact)) reason = 'apostrophe-omission';
            if (reason) return {status:'correct', normalized, canonical, acceptedAnswer:answer,
                variant:reason === 'alias' || reason === 'permitted-punctuation' || reason === 'apostrophe-omission', reason};
        }
        return null;
    }

    function misplacedApostrophe(value, fact, accepted, canonical, options) {
        if (languageOf(fact) !== 'en' || fact?.answerPolicy?.allowApostropheOmission === false) return false;
        const prepared = permittedTrailing(value, fact);
        // Review only a misplaced single interior apostrophe, with every letter
        // intact. Quotes, repeated apostrophes and changes to letters stay wrong.
        if (!/^[a-z]+'[a-z]+$/.test(prepared)) return false;
        const letters = prepared.replace("'", '');
        const knownCollision = word => options.knownWords?.has?.(word)
            && !correctMatch(word, fact, accepted, canonical);
        if (AMBIGUOUS.has(prepared) || AMBIGUOUS.has(letters)
            || knownCollision(prepared) || knownCollision(letters)) return false;
        // q.opts includes the correct option. Exclude that option from collision
        // checks while retaining the author's actual wrong answers.
        const optionWrong = (Array.isArray(options.wrong) ? options.wrong : [])
            .filter(answer => !correctMatch(answer, fact, accepted, canonical));
        const excluded = [...(Array.isArray(fact?.wrong) ? fact.wrong : []), ...optionWrong];
        if (excluded.some(answer => {
            const target = permittedTrailing(normalize(answer, fact), fact);
            return /^[a-z]+(?:'[a-z]+)*$/.test(target) && target.replace(/'/g, '') === letters;
        })) return false;
        return accepted.some(answer => {
            const target = permittedTrailing(normalize(answer, fact), fact);
            return SAFE_CONTRACTIONS.has(target) && target !== prepared
                && !AMBIGUOUS.has(target) && target.replace("'", '') === letters;
        });
    }

    function oneLetterEdit(left, right) {
        const a = [...left], b = [...right];
        if (Math.abs(a.length - b.length) > 1 || left === right) return false;
        if (a.length === b.length) {
            const differences = a.reduce((indices, ch, i) => { if (ch !== b[i]) indices.push(i); return indices; }, []);
            if (differences.length === 1) return true;
            return differences.length === 2 && differences[1] === differences[0] + 1
                && a[differences[0]] === b[differences[1]] && a[differences[1]] === b[differences[0]];
        }
        const shorter = a.length < b.length ? a : b, longer = a.length < b.length ? b : a;
        let i = 0, j = 0, skipped = false;
        while (i < shorter.length && j < longer.length) {
            if (shorter[i] === longer[j]) { i++; j++; }
            else if (skipped) return false;
            else { skipped = true; j++; }
        }
        return true;
    }

    function candidate(value, fact, options = {}) {
        const canonical = typeof options.canonical === 'string' ? options.canonical : String(fact?.blank ?? '');
        const accepted = Array.isArray(options.accepted) ? options.accepted.filter(answer => typeof answer === 'string' && normalize(answer, fact)) : aliases(fact, canonical);
        const normalized = normalize(value, fact), match = correctMatch(value, fact, accepted, canonical);
        if (match) return match;
        const wrong = {status:'wrong', normalized, canonical, acceptedAnswer:'', variant:false, reason:'different'};
        if (options.allowReview === false || AMBIGUOUS.has(normalized)) return wrong;
        const excluded = [...(Array.isArray(fact?.wrong) ? fact.wrong : []), ...(Array.isArray(options.wrong) ? options.wrong : [])];
        if (excluded.some(answer => normalize(answer, fact) === normalized) || options.knownWords?.has?.(normalized)) return wrong;
        if (misplacedApostrophe(normalized, fact, accepted, canonical, options)) {
            return options.spellingWarningUsed ? {...wrong, reason:'spelling-warning-used'}
                : {...wrong, status:'review', reason:'apostrophe-spelling'};
        }
        if (!/^[\p{L}]{4,}$/u.test(normalized)) return wrong;
        const near = accepted.some(answer => {
            const target = normalize(answer, fact);
            if (!/^[\p{L}]{4,}$/u.test(target) || AMBIGUOUS.has(target)) return false;
            // A singular/plural or present-tense alternative has grammatical
            // meaning, so it does not receive a spelling review.
            if (languageOf(fact) === 'en' && (normalized + 's' === target || target + 's' === normalized)) return false;
            return oneLetterEdit(normalized, target);
        });
        if (!near) return wrong;
        if (options.spellingWarningUsed) return {...wrong, reason:'spelling-warning-used'};
        return {...wrong, status:'review', reason:'spelling'};
    }

    window.StudyAnswers = Object.freeze({version:45, normalize, aliases, candidate});
})();
