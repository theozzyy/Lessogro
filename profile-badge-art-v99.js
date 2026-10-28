/* Profile-only original SVG presentation. Conditions, ledgers and rewards stay in profile-learning.js. */
(() => {
 'use strict';
 const shapes={
  star:'<path d="m48 25 7 14 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2Z" fill="url(#G)" stroke="#ffe8a4" stroke-width="1.5"/><path d="m48 29-4 14-13 2 11 2 6 12V29" fill="#fff0ac" opacity=".38"/>',
  trophy:'<path d="M34 28h28v16c0 11-7 17-14 17s-14-6-14-17Z" fill="url(#G)" stroke="#b9eaff" stroke-width="2"/><path d="M33 33H24v8c0 10 7 14 14 14m25-22h9v8c0 10-7 14-14 14M48 61v10m-10 4h20" fill="none" stroke="#a4dfff" stroke-width="4" stroke-linecap="round"/><path d="M40 31v14c0 7 3 10 5 11" fill="none" stroke="#eefcff" stroke-width="3" stroke-linecap="round" opacity=".75"/>',
  target:'<circle cx="48" cy="48" r="25" fill="#153e54" stroke="#a7f4ee" stroke-width="4"/><circle cx="48" cy="48" r="16" fill="none" stroke="url(#G)" stroke-width="7"/><circle cx="48" cy="48" r="5" fill="#b5fff1"/><path d="m53 42 16-16m-7 2 8-3-2 8" stroke="#edfff8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>',
  flame:'<path d="M47 20c3 17 18 18 14 35 6-3 9-7 9-13 10 21-2 35-21 35-18 0-29-15-22-30 2 8 4 9 7 10-3-15 9-22 13-37Z" fill="url(#G)" stroke="#ffe8a4" stroke-width="1.5"/><path d="M48 48c2 9 10 11 8 18-1 6-5 8-9 8s-8-3-8-8c0-7 6-10 9-18Z" fill="#fff0a3"/>'
 };
 const palettes={star:['#ffe388','#f8ad22','#8b5c16'],trophy:['#c0eaff','#3ca7ed','#174b80'],target:['#b6fff1','#35c6ce','#176174'],flame:['#ffe28a','#f2ab25','#845919']};
 function render(icon,key){
  if(!shapes[icon])return '';
  const id='profile-badge-'+String(key).replace(/[^a-zA-Z0-9_-]/g,''),p=palettes[icon];
  const outer=icon==='trophy'?'M48 5 82 22v32c0 22-22 30-34 38C36 84 14 76 14 54V22Z':icon==='flame'?'M48 5 80 24l4 31-14 24-22 13-22-13-14-24 4-31Z':icon==='target'?'M48 4 83 24v48L48 92 13 72V24Z':'M48 4 83 25v46L48 92 13 71V25Z';
  const drawing=shapes[icon].replaceAll('#G','#'+id);
  return '<svg class="profile-badge-art" viewBox="0 0 96 104" aria-hidden="true" focusable="false"><defs><linearGradient id="'+id+'" x2=".7" y2="1"><stop stop-color="'+p[0]+'"/><stop offset="1" stop-color="'+p[1]+'"/></linearGradient></defs><ellipse cx="48" cy="96" rx="37" ry="6" fill="'+p[2]+'" opacity=".3"/><path d="'+outer+'" fill="'+p[2]+'" stroke="'+p[1]+'" stroke-width="3"/><path d="'+outer+'" fill="#0b2032" stroke="'+p[0]+'" stroke-width="1.5" transform="translate(7.2 7.2) scale(.85)"/>'+drawing+'</svg>';
 }
 window.ProfileBadgeArt=Object.freeze({render});
})();
