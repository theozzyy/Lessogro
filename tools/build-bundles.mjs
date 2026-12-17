#!/usr/bin/env node
/**
 * V107 DersKaydır Deterministik Paketleyici (Zero-dependency Node.js bundler)
 * - 35+ dağınık CSS dosyasını tek deterministik dist/styles.bundle.css dosyasında toplar
 *   (media="print" yarışını ve <body> içi <link> karmaşasını tamamen bitirir).
 * - 25 extra-facts-*.js dosyasını dist/facts.bundle.js, 19 licensed/unique-media-*.js
 *   dosyasını dist/media.bundle.js olarak birleştirip sıkıştırır (HTTP istek sayısını ~75 azaltır).
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const DIST = path.join(ROOT, 'dist');
fs.mkdirSync(DIST, { recursive: true });

const CSS_ORDER = [
    'style.css',
    'cloze.css',
    'league.css',
    'responsive.css',
    'media.css',
    'password-reset.css',
    'preferences.css',
    'learning-path.css',
    'ink.css',
    'test-layout.css',
    'course-search.css',
    'path-screen.css',
    'learning-screen-v42.css',
    'mobile-ui-v42.css',
    'quiz-screen-v43.css',
    'account-sync.css',
    'profile-frames.css',
    'owl-guide.css',
    'feed-ads.css',
    'feed-reading.css',
    'feed-videos.css',
    'design-system.css',
    'feed-diagrams.css',
    'study-motion.css',
    'learning-profile.css',
    'brand.css',
    'safety.css',
    'quests.css',
    'duels.css',
    'duel-lobby.css',
    'study-ui.css',
    'screen-composition.css',
    'bottom-navigation.css',
    'profile-layout-v100.css',
    'quiz-presentation-v106.css',
    'unified-v107.css'
];

const FACTS_ORDER = [
    'facts.js',
    'extra-facts-science.js',
    'extra-facts-social.js',
    'extra-facts-humanities.js',
    'extra-facts-english.js',
    'extra-facts-v45.js',
    'extra-facts-v53.js',
    'extra-facts-v56.js',
    'extra-facts-v57.js',
    'extra-facts-v61.js',
    'extra-facts-v63.js',
    'extra-facts-v64.js',
    'extra-facts-v67.js',
    'extra-facts-v71.js',
    'extra-facts-v73.js',
    'extra-facts-v73-tests.js',
    'extra-facts-v74.js',
    'extra-facts-v74-tests.js',
    'extra-facts-v81.js',
    'extra-facts-v81-tests.js',
    'extra-facts-v96.js',
    'extra-facts-v97.js',
    'extra-facts-v101.js',
    'extra-facts-v102.js',
    'extra-facts-v103.js'
];

const MEDIA_ORDER = [
    'licensed-media-v56.js',
    'licensed-media-v57.js',
    'licensed-media-v58.js',
    'licensed-media-v59.js',
    'unique-media-v60.js',
    'unique-media-v61.js',
    'unique-media-v62.js',
    'unique-media-v63.js',
    'unique-media-v64.js',
    'unique-media-v67.js',
    'unique-media-v71.js',
    'unique-media-v73.js',
    'unique-media-v74.js',
    'unique-media-v81.js',
    'unique-media-v96.js',
    'unique-media-v97.js',
    'unique-media-v101.js',
    'unique-media-v102.js',
    'unique-media-v103.js'
];

function minifyCSS(css) {
    return css
        .replace(/\/\*[\s\S]*?\*\//g, '')
        .replace(/url\((['"]?)(?!data:|https?:|\/|\.\.\/|#)([^)'"]+)\1\)/gi, 'url($1../$2$1)')
        .replace(/\r?\n+/g, '\n')
        .replace(/^\s+|\s+$/gm, '')
        .replace(/\n{2,}/g, '\n')
        .trim();
}

function compactDataJS(code) {
    return code
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(line => line.length > 0 && !line.startsWith('//'))
        .join('\n');
}

function bundle(files, outName, transform, separator = '\n') {
    let rawBytes = 0;
    const parts = [];
    for (const file of files) {
        const full = path.join(ROOT, file);
        if (!fs.existsSync(full)) {
            console.warn(`[skip] missing ${file}`);
            continue;
        }
        const content = fs.readFileSync(full, 'utf8');
        rawBytes += Buffer.byteLength(content, 'utf8');
        parts.push(transform(content));
    }
    const output = parts.join(separator);
    const outPath = path.join(DIST, outName);
    fs.writeFileSync(outPath, output, 'utf8');
    const outBytes = Buffer.byteLength(output, 'utf8');
    const savedPct = rawBytes ? (((rawBytes - outBytes) / rawBytes) * 100).toFixed(1) : '0.0';
    console.log(`[build] ${outName}: ${files.length} files -> ${(outBytes / 1024).toFixed(1)} KB (was ${(rawBytes / 1024).toFixed(1)} KB, -${savedPct}%)`);
}

bundle(CSS_ORDER, 'styles.bundle.css', minifyCSS, '\n');
bundle(FACTS_ORDER, 'facts.bundle.js', compactDataJS, ';\n');
bundle(MEDIA_ORDER, 'media.bundle.js', compactDataJS, ';\n');
