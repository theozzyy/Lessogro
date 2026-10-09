/* Lessogro: kavrama göre seçilen özgün SVG sahneler.
 * Görsel gövdelerinde cevap, etiket, harf veya formül bulunmaz.
 * Aynı sahne seed ile rastgele değiştirilmez; seçim ders ve konuya dayanır.
 */
(() => {
    const pale = '#e2eef6', dim = '#8096aa', dark = '#081524';
    const norm = value => String(value || '').toLocaleLowerCase('tr')
        .replace(/ı/g, 'i').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    const line = (x1,y1,x2,y2,color,width=5,extra='') =>
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" ${extra}/>`;
    const path = (d,color,width=5,fill='none',extra='') =>
        `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
    const rect = (x,y,w,h,color,rx=0,extra='') =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${color}" ${extra}/>`;
    const circle = (x,y,r,color,extra='') =>
        `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" ${extra}/>`;
    const ellipse = (x,y,rx,ry,color,extra='') =>
        `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" ${extra}/>`;

    const scenes = {
        // Edimsel koşullanma: deney kutusu, kol ve yemlik. Portre taklidi kullanılmaz.
        conditioning: c =>
            rect(210,308,480,393,c,27,'fill-opacity=".07" stroke="'+c+'" stroke-width="6"')+
            path('M244 654H656M582 397V553H625',pale,7)+
            rect(586,520,50,14,c,6)+rect(582,594,68,35,c,9,'fill-opacity=".4"')+
            circle(610,610,6,pale)+circle(627,610,6,c)+
            ellipse(393,608,71,39,c)+circle(470,588,36,c)+circle(463,558,22,pale)+
            circle(482,582,5,dark)+path('M330 615C282 636 280 585 248 600',c,8)+
            path('M449 638L462 653M383 638L373 653M500 589L567 531',pale,5)+
            path('M376 396C417 352 493 353 538 394',c,5)+
            path('M526 377L538 394L516 397',c,5),
        classical: c =>
            path('M275 374C274 335 358 335 358 374L375 477H260Z',c,7,c,'fill-opacity=".2"')+
            circle(318,499,13,pale)+path('M231 396L207 384M395 396L419 384',pale,5)+
            path('M417 429H476L461 415M461 443L476 429',pale,6)+
            rect(507,400,176,151,c,22,'fill-opacity=".08" stroke="'+c+'" stroke-width="5"')+
            ellipse(590,594,76,23,c,'opacity=".8"')+circle(570,584,7,pale)+circle(601,579,8,pale)+
            path('M311 614C377 664 440 661 491 616',c,6),
        // Astronomi: ışık yörüngesi ve olayın geometrisi.
        blackhole: c =>
            ellipse(450,520,278,88,'none',`stroke="${c}" stroke-width="28" opacity=".3" transform="rotate(-16 450 520)"`)+
            ellipse(450,520,225,64,'none',`stroke="${pale}" stroke-width="10" opacity=".75" transform="rotate(-16 450 520)"`)+
            circle(450,510,112,dark,`stroke="${c}" stroke-width="9"`)+
            path('M338 500C351 366 529 335 582 441',pale,10)+
            path('M200 572C293 608 377 609 478 581C595 553 661 508 710 465',c,20)+
            circle(229,338,4,pale)+circle(665,673,4,pale)+circle(620,346,3,c)+circle(295,710,3,c),
        eclipse: (c,lunar=false) =>
            path('M306 431L652 507L652 544L306 612',c,2,c,'opacity=".16"')+
            path(lunar ? 'M450 466L718 492L718 554L450 580' : 'M451 507L702 470L702 575L451 541',dim,2,dim,'opacity=".22"')+
            circle(252,520,84,c)+
            (lunar ? circle(445,523,57,c,`stroke="${pale}" stroke-width="4"`)+circle(673,523,28,dim)+path('M673 498C650 504 650 542 673 549',dark,10) :
                circle(445,523,37,dark,`stroke="${pale}" stroke-width="4"`)+circle(673,523,57,c,'opacity=".6"')+path('M657 473C621 507 626 550 659 571',dark,19))+
            [0,1,2,3,4,5,6,7].map(i => {
                const a=i*Math.PI/4;
                return line(252+Math.cos(a)*99,520+Math.sin(a)*99,252+Math.cos(a)*115,520+Math.sin(a)*115,c,5);
            }).join(''),
        telescope: c =>
            path('M292 464L598 308L653 415L344 571Z',c,6,c,'fill-opacity=".15"')+
            ellipse(622,361,31,62,pale,'transform="rotate(-28 622 361)" opacity=".7"')+
            path('M330 558L289 576L268 534L308 513',pale,9)+
            circle(450,505,26,c)+line(450,526,450,727,c,9)+
            line(450,611,302,746,c,9)+line(450,611,598,746,c,9)+
            path('M580 659L650 659M615 624L615 694',pale,3)+
            circle(699,324,5,pale)+circle(194,385,4,c),
        comet: c =>
            path('M378 593C458 500 568 371 719 287C605 403 561 514 426 656Z',c,0,c,'opacity=".17"')+
            path('M378 593C513 500 628 474 738 420C646 546 548 612 426 656Z',pale,0,pale,'opacity=".1"')+
            path('M405 612C492 474 580 380 697 307',c,12)+
            path('M415 628C524 562 644 515 723 453',pale,7)+
            ellipse(383,625,64,48,c,'transform="rotate(-38 383 625)" opacity=".2"')+
            circle(385,625,32,pale)+circle(373,618,9,c)+circle(396,636,5,dim)+
            circle(195,330,4,pale)+circle(632,724,4,c),
        galaxy: c =>
            ellipse(450,518,270,154,c,'opacity=".08" transform="rotate(-22 450 518)"')+
            path('M460 511C528 433 638 441 661 518C693 623 482 715 293 636C204 599 175 506 232 441',c,26,'none','opacity=".45"')+
            path('M440 528C374 606 264 598 241 521C209 416 420 324 609 403C698 440 727 533 670 598',pale,16,'none','opacity=".4"')+
            ellipse(450,520,70,39,pale,'transform="rotate(-22 450 520)" opacity=".65"')+
            [[236,428],[290,624],[632,436],[681,551],[516,665],[380,370]].map(p=>circle(p[0],p[1],4,c)).join(''),
        nebula: c =>
            [[360,450,93],[510,445,112],[455,576,129],[614,551,78],[285,568,81]].map(p=>circle(p[0],p[1],p[2],c,'opacity=".12"')).join('')+
            path('M284 561C346 496 355 439 449 428C570 415 598 501 635 576',pale,13,'none','opacity=".28"')+
            path('M320 612C409 581 470 634 536 567C570 532 586 489 614 472',c,18,'none','opacity=".45"')+
            [[388,436],[456,517],[530,588],[315,589],[601,529]].map(p=>circle(p[0],p[1],6,pale)).join(''),

        // Canlı bilimi ve tıp: organların birbirinden ayrılan biçimleri.
        kidney: c =>
            path('M330 327C239 337 183 444 222 569C259 689 341 706 385 636C414 590 361 570 349 521C334 467 402 464 396 413C390 359 369 324 330 327Z',c,7,c,'fill-opacity=".25"')+
            path('M570 327C661 337 717 444 678 569C641 689 559 706 515 636C486 590 539 570 551 521C566 467 498 464 504 413C510 359 531 324 570 327Z',c,7,c,'fill-opacity=".25"')+
            path('M349 505L431 478L450 431L469 478L551 505',pale,9)+
            path('M363 540L427 548L450 583L473 548L537 540',dim,9)+
            path('M358 554C402 592 403 666 423 716M542 554C498 592 497 666 477 716',c,8)+
            ellipse(450,724,48,27,c,'opacity=".65"'),
        lungs: c =>
            path('M438 306V446M462 306V446',pale,10)+
            path('M450 444L358 497M450 444L542 497',pale,11)+
            path('M370 389C309 402 221 470 216 616C211 715 331 735 416 693V490C398 452 389 411 370 389Z',c,7,c,'fill-opacity=".2"')+
            path('M530 389C591 402 679 470 684 616C689 715 569 735 484 693V490C502 452 511 411 530 389Z',c,7,c,'fill-opacity=".2"')+
            path('M359 498L316 562L338 616M316 562L281 586M540 498L584 562L561 616M584 562L620 585',pale,8)+
            path('M338 616L299 651M338 616L361 669M561 616L599 651M561 616L539 669',c,6),
        neuron: c =>
            path('M334 471L275 422L241 376M275 422L204 438M327 521L246 559L205 607M246 559L207 532M363 433L346 358L307 316M346 358L402 322',c,7)+
            path('M346 586L301 639L268 706M301 639L218 659M417 456L484 418L543 423M396 579L445 638L426 697',c,7)+
            path('M377 437C413 444 444 478 427 530C414 581 372 602 330 565C286 527 294 489 322 456C337 435 355 428 377 437Z',c,6,c,'fill-opacity=".23"')+
            circle(362,515,29,pale,'opacity=".6"')+
            path('M427 514C503 487 553 527 619 515L672 486M619 515L674 535M619 515L661 576',pale,8)+
            [482,532,579].map(x=>rect(x,487,32,46,c,16,'opacity=".55"')).join(''),
        microscope: c =>
            path('M357 300L453 333L417 438L322 405Z',c,6,c,'fill-opacity=".15"')+
            path('M389 430L425 445L411 484L375 469Z',pale,4,pale,'fill-opacity=".35"')+
            path('M479 349C581 405 625 480 603 577C585 641 535 677 472 690',c,22)+
            line(300,530,493,530,pale,12)+rect(326,508,75,12,c,4)+
            circle(535,493,27,c)+circle(535,493,11,pale)+
            line(370,543,357,679,c,14)+
            path('M291 690H579L641 735H244Z',c,6,c,'fill-opacity=".2"'),
        plant: c =>
            path('M450 681V339',c,10)+
            path('M445 521C326 504 295 424 280 371C378 373 432 419 445 521Z',c,5,c,'fill-opacity=".27"')+
            path('M455 581C570 572 612 500 625 446C529 443 477 492 455 581Z',c,5,c,'fill-opacity=".32"')+
            path('M450 647C369 647 332 604 310 557C383 550 429 590 450 647Z',c,5,c,'fill-opacity=".2"')+
            path('M285 377L438 514M617 453L463 574M317 563L442 639',pale,3,'none','opacity=".55"')+
            path('M450 686L416 727L385 745M450 685L483 727L526 744M450 689V752M416 727L410 752M483 727L491 749',c,6)+
            circle(450,335,35,c)+[0,1,2,3,4].map(i=>{const a=i*Math.PI*2/5;return ellipse(450+Math.cos(a)*32,335+Math.sin(a)*32,20,16,pale,'opacity=".45"');}).join(''),
        heart: c =>
            path('M413 393L392 312M448 386L448 298M487 405L520 317',pale,17)+
            path('M394 396C340 366 293 399 284 457C277 511 314 597 387 675C414 705 440 723 453 734C521 681 593 593 615 508C640 414 568 356 510 402C474 364 429 366 394 396Z',c,7,c,'fill-opacity=".27"')+
            path('M429 420C391 484 416 589 454 709M452 507L558 461M449 550L527 588M422 469L338 463M427 578L361 597',pale,7)+
            path('M534 390C598 310 657 357 647 441',c,21)+
            path('M339 420L316 350M307 439L271 426',dim,16),
        chloroplast: c =>
            ellipse(450,514,239,150,c,`fill-opacity=".13" stroke="${c}" stroke-width="8"`)+
            ellipse(450,514,221,132,'none',`stroke="${pale}" stroke-width="2" opacity=".4"`)+
            [298,397,496,595].map((x,i)=>[0,1,2].map(j=>ellipse(x,470+(i%2)*38+j*20,36,10,c,`stroke="${pale}" stroke-width="2" opacity=".65"`)).join('')).join('')+
            path('M333 512L365 542L432 530L461 562L532 550L563 513',pale,4)+
            path('M390 611C419 580 466 613 480 580',c,4)+circle(546,609,8,c)+circle(270,551,6,c),

        // Fizik: deney düzenekleri ve mekanik hareket.
        circuit: c =>
            path('M235 360H677V683H235V566M235 493V360',c,7)+
            line(210,493,260,493,pale,8)+line(220,514,250,514,pale,6)+
            line(210,539,260,539,pale,8)+line(220,560,250,560,pale,6)+
            circle(450,360,50,dark,`stroke="${c}" stroke-width="7"`)+
            path('M421 388L450 348L478 388M434 339L452 324L465 339',pale,5)+
            path('M400 683L415 664L434 702L454 664L474 702L494 664L510 683',pale,7)+
            line(676,441,676,483,c,7)+line(676,541,676,581,c,7)+
            line(676,483,723,524,pale,6)+circle(676,540,6,pale),
        prism: c =>
            path('M450 332L294 665H611Z',c,6,c,'fill-opacity=".1"')+
            line(162,506,379,506,pale,10)+
            path('M379 506L523 516L741 428','#ffbe74',6)+
            path('M379 506L529 528L741 490','#e6d97b',6)+
            path('M379 506L536 541L741 553','#81dfc3',6)+
            path('M379 506L542 554L741 613','#91bcf3',6)+
            path('M379 506L548 565L741 674','#c4a4ef',6),
        magnet: c =>
            path('M310 622V458C310 311 590 311 590 458V622H513V458C513 412 387 412 387 458V622Z',c,6,c,'fill-opacity=".23"')+
            rect(310,570,77,75,c,3)+rect(513,570,77,75,pale,3,'opacity=".75"')+
            path('M295 643C245 701 293 744 449 744C604 744 655 701 606 643M319 655C283 695 321 715 450 715C580 715 618 695 582 655M344 662C331 685 361 696 450 696C539 696 571 685 556 662',c,3,'none','opacity=".7"')+
            path('M284 572C162 365 268 292 449 290C633 288 735 365 616 572',pale,3,'none','opacity=".4"'),
        pendulum: c =>
            line(246,318,654,318,pale,12)+circle(450,327,11,c)+
            line(450,327,600,619,c,7)+circle(600,619,46,c)+
            line(450,327,450,662,dim,3,'stroke-dasharray="10 12"')+
            circle(450,663,40,'none',`stroke="${dim}" stroke-width="3" stroke-dasharray="8 10"`)+
            path('M248 617C316 731 582 731 652 617',pale,4,'none','stroke-dasharray="8 11" opacity=".6"')+
            path('M634 615L654 615L651 637',pale,5),

        // Matematik: işaretlenmemiş, sorunun cevabını göstermeyen düzenler.
        venn: c =>
            rect(191,326,518,381,'none',19,`stroke="${dim}" stroke-width="4"`)+
            circle(371,510,136,c,'opacity=".22"')+circle(529,510,136,pale,'opacity=".13"')+
            circle(371,510,136,'none',`stroke="${c}" stroke-width="6"`)+
            circle(529,510,136,'none',`stroke="${pale}" stroke-width="6"`),
        coordinates: c =>
            [278,342,406,470,534,598,662].map(x=>line(x,318,x,710,dim,2,'opacity=".23"')).join('')+
            [326,390,454,518,582,646,710].map(y=>line(218,y,701,y,dim,2,'opacity=".23"')).join('')+
            line(215,582,719,582,pale,5)+line(406,728,406,301,pale,5)+
            path('M705 569L719 582L705 595M393 316L406 301L419 316',pale,4)+
            path('M270 677C323 635 354 548 406 518C453 492 513 503 549 453C581 409 620 380 668 359',c,8)+
            circle(549,453,11,c)+line(549,453,549,580,c,2,'stroke-dasharray="7 8"')+
            line(549,453,409,453,c,2,'stroke-dasharray="7 8"'),
        rectangle: c =>
            rect(229,366,442,288,c,6,`fill-opacity=".1" stroke="${c}" stroke-width="8"`)+
            line(244,350,655,350,pale,3)+line(688,382,688,637,pale,3)+
            path('M229 393H256V366M644 654V627H671',pale,4)+
            path('M242 340L229 350L242 360M658 340L671 350L658 360M678 379L688 366L698 379M678 641L688 654L698 641',pale,3)+
            line(235,701,665,701,dim,3),
        numberline: c =>
            line(171,524,729,524,pale,5)+
            path('M185 511L171 524L185 537M715 511L729 524L715 537',pale,5)+
            [226,300,374,448,522,596,670].map((x,i)=>line(x,512,x,i===3?548:536,c,i===3?6:4)).join('')+
            path('M300 483C333 400 412 400 448 483',c,5)+
            path('M431 470L448 483L452 461',c,5)+
            circle(300,524,11,c)+circle(448,524,11,pale),
        factorgroups: c =>
            rect(306,306,288,106,c,17,`fill-opacity=".12" stroke="${c}" stroke-width="4"`)+
            [336,378,420,462,504,546].map(x=>circle(x,359,13,pale)).join('')+
            path('M450 415V470M257 470H643M257 470V526M450 470V526M643 470V526',c,5)+
            [196,389,582].map(x=>rect(x,528,122,115,c,15,`fill-opacity=".13" stroke="${c}" stroke-width="4"`)+circle(x+39,585,15,pale)+circle(x+83,585,15,pale)).join('')+
            path('M231 689H668',dim,3),
        fibonacci: c =>
            rect(200,340,250,250,c,0,`fill-opacity=".11" stroke="${c}" stroke-width="5"`)+
            rect(450,340,150,150,c,0,`fill-opacity=".17" stroke="${c}" stroke-width="5"`)+
            rect(500,490,100,100,c,0,`fill-opacity=".24" stroke="${c}" stroke-width="5"`)+
            rect(450,490,50,50,c,0,`fill-opacity=".3" stroke="${c}" stroke-width="5"`)+
            rect(450,540,50,50,pale,0,`fill-opacity=".2" stroke="${c}" stroke-width="5"`)+
            path('M450 540A50 50 0 0 1 500 590A100 100 0 0 1 600 490A150 150 0 0 1 450 340A250 250 0 0 1 200 590',pale,7)+
            line(200,671,600,671,dim,3),
        fractionparts: c =>
            circle(352,465,129,c,`fill-opacity=".08" stroke="${c}" stroke-width="5"`)+
            path('M352 336A129 129 0 0 1 352 594Z',c,0,c,'opacity=".35"')+
            [0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return line(352,465,352+Math.cos(a)*129,465+Math.sin(a)*129,pale,3,'opacity=".5"');}).join('')+
            [0,1,2,3,4,5].map(i=>rect(224+i*67,663,65,64,i<3?c:dark,3,`stroke="${c}" stroke-width="3" fill-opacity="${i<3?.5:.6}"`)).join('')+
            path('M560 371V583M607 394V559M649 419V533',c,8,'none','opacity=".4"'),
        probability: c =>
            path('M211 373L234 665C250 719 473 719 490 665L513 373',c,6,c,'fill-opacity=".1"')+
            ellipse(362,373,151,40,'none',`stroke="${pale}" stroke-width="5"`)+
            [[275,619],[335,637],[395,628],[450,617],[305,558],[368,563],[431,550],[335,498],[399,495]].map((p,i)=>circle(p[0],p[1],20,i%3===0?pale:c,`opacity="${i%3===0?.8:.45}"`)).join('')+
            path('M443 331C488 299 596 300 638 362',pale,5,'none','stroke-dasharray="8 10"')+
            path('M621 351L638 365L643 343',pale,4)+
            rect(575,414,137,234,c,18,`fill-opacity=".09" stroke="${c}" stroke-width="3"`)+
            circle(643,463,20,c)+circle(643,531,20,pale)+circle(643,599,20,c),
        arrangements: (c,selection=false) => {
            const token=(x,y,type)=>type===0?circle(x,y,17,c):type===1?rect(x-17,y-17,34,34,pale,4):path(`M${x} ${y-22}L${x+22} ${y+19}H${x-22}Z`,c,3,c,'fill-opacity=".5"');
            const rows=selection?[[0,1],[0,2],[1,2]]:[[0,1,2],[1,2,0],[2,0,1]];
            return [0,1,2].map((type,i)=>token(360+i*90,338,type)).join('')+
                path('M450 377V422M284 422H616M284 422V463M450 422V463M616 422V463',dim,4)+
                rows.map((row,i)=>{
                    const x=213+i*171;
                    return rect(x,466,132,194,c,14,`fill-opacity=".09" stroke="${c}" stroke-width="3"`)+
                        row.map((type,j)=>token(x+66,505+j*57,type)).join('');
                }).join('');
        },
        powerblocks: c => {
            const grid=(x,y,n,size)=>Array.from({length:n},(_,r)=>Array.from({length:n},(_,col)=>rect(x+col*size,y+r*size,size-4,size-4,c,3,`fill-opacity="${.23+r*.08}" stroke="${pale}" stroke-width="1"`)).join('')).join('');
            return grid(208,463,1,65)+grid(358,427,2,64)+grid(541,359,4,43)+
                line(281,496,341,496,pale,4)+path('M329 484L343 496L329 508',pale,4)+
                line(493,496,528,496,pale,4)+path('M516 484L530 496L516 508',pale,4)+
                path('M620 579C528 698 336 698 245 579',c,4,'none','stroke-dasharray="7 10" opacity=".6"')+
                path('M245 596L245 579L263 582',c,4);
        },
        modularwheel: c =>
            circle(450,519,174,c,`fill-opacity=".05" stroke="${c}" stroke-width="4"`)+
            [0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{
                const a=i*Math.PI/6-Math.PI/2;
                return circle(450+Math.cos(a)*174,519+Math.sin(a)*174,12,i===0?pale:c,`opacity="${i===0?1:.55}"`);
            }).join('')+
            path('M450 303C576 305 677 401 672 525C667 642 572 735 454 735C330 735 230 639 230 515C230 402 316 310 416 305',pale,5)+
            path('M406 292L422 304L409 320',pale,5)+
            line(450,519,573,642,c,5)+circle(450,519,13,pale),
        commonmultiples: c => {
            const blocks=(y,group)=>Array.from({length:12},(_,i)=>rect(210+i*39,y,34,54,Math.floor(i/group)%2?c:pale,3,'opacity=".5"')).join('')+
                Array.from({length:12/group},(_,i)=>rect(205+i*group*39,y-13,group*39-1,80,'none',9,`stroke="${c}" stroke-width="3"`)).join('');
            return blocks(405,2)+blocks(568,3)+
                [210,444,678].map(x=>line(x,365,x,691,dim,3,'stroke-dasharray="7 9" opacity=".5"')).join('')+
                line(214,715,672,715,c,4);
        },

        // Coğrafya: yeryüzü şekilleri ve atmosfer kesitleri.
        mountain: c =>
            path('M163 712L367 312L527 579L597 451L745 712Z',c,6,c,'fill-opacity=".2"')+
            path('M297 449L367 312L437 430L405 414L368 443L340 417Z',pale,3,pale,'fill-opacity=".5"')+
            path('M367 447L322 704M438 495L493 706M597 478L572 705',dim,4)+
            path('M171 730H735',pale,4),
        volcano: c =>
            path('M180 718L367 435L399 450L430 422L465 446L501 426L715 718Z',c,6,c,'fill-opacity=".18"')+
            path('M430 436L448 552L433 590L470 645L451 717',c,18)+
            path('M399 447L375 528L348 561L340 614',pale,8,'none','opacity=".7"')+
            path('M402 405C348 347 398 301 450 326C492 280 557 330 524 385C572 407 507 434 469 414',dim,4,dim,'fill-opacity=".32"')+
            path('M431 384L411 345M472 395L496 348',pale,5)+
            circle(354,375,6,c)+circle(559,404,7,c)+circle(519,297,5,c),
        river: c =>
            path('M190 718L246 447L303 351L356 430L397 320L479 436L533 354L612 424L709 718',dim,4,'none','opacity=".7"')+
            path('M423 433C378 486 515 504 472 548C429 592 344 577 378 624C412 670 537 659 510 725',c,27)+
            path('M423 433C378 486 515 504 472 548C429 592 344 577 378 624C412 670 537 659 510 725',pale,3,'none','opacity=".6"')+
            path('M250 730H690',dim,3),
        delta: c =>
            path('M195 398H701V577L653 565L610 601L552 582L501 625L450 599L395 635L339 600L275 625L195 591Z',dim,2,dim,'fill-opacity=".16"')+
            path('M450 307V468L409 528L358 620M450 467L492 526L559 617M448 485L451 643M410 530L303 577M488 522L627 574',c,16)+
            path('M195 699Q226 681 259 699T323 699T387 699T451 699T515 699T579 699T643 699T707 699',pale,4,'none','opacity=".55"')+
            path('M218 736Q250 718 282 736T346 736T410 736T474 736T538 736T602 736T666 736',c,4,'none','opacity=".4"'),
        glacier: c =>
            path('M176 711L279 347L354 466L447 306L551 470L628 354L735 711',dim,5,dim,'fill-opacity=".1"')+
            path('M447 318L373 457L390 516L360 607L404 726H516L552 608L514 514L525 455Z',pale,5,pale,'fill-opacity=".3"')+
            path('M398 511L497 528M389 559L525 581M388 606L530 629M400 662L513 681',c,5)+
            [[386,728],[404,744],[530,730],[558,735],[583,712]].map(p=>circle(p[0],p[1],6,dim)).join(''),
        atmosphere: c =>
            path('M166 722Q450 620 734 722',c,7)+
            path('M170 648Q450 518 730 648M174 573Q450 414 726 573M184 498Q450 311 716 498',c,4,'none','opacity=".45"')+
            path('M256 625C249 599 279 581 300 596C312 560 352 565 361 593C393 586 410 616 390 636H278C267 636 259 634 256 625Z',pale,3,pale,'fill-opacity=".25"')+
            path('M286 654L279 670M326 656L319 673M366 654L359 670',c,4)+
            circle(598,402,23,pale,'opacity=".55"')+
            line(592,373,590,357,c,3)+line(626,399,643,398,c,3),

        // Mimari ve tarih: farklı taşıyıcı sistemler ve mekânlar.
        arch: c =>
            path('M236 713V499C236 352 664 352 664 499V713H599V502C599 411 301 411 301 502V713Z',c,7,c,'fill-opacity=".2"')+
            [0,1,2,3,4,5,6].map(i=>{const a=Math.PI+i*Math.PI/6;return line(450+Math.cos(a)*149,499+Math.sin(a)*96,450+Math.cos(a)*214,499+Math.sin(a)*149,pale,3);}).join('')+
            path('M419 356L428 412H472L482 356',pale,5,pale,'fill-opacity=".28"')+
            path('M225 728H675',c,6),
        dome: c =>
            path('M209 549C225 391 347 303 450 290C553 303 675 391 691 549Z',c,7,c,'fill-opacity=".17"')+
            path('M450 301C371 370 335 459 330 545M450 301C529 370 565 459 570 545M450 301V545',pale,3,'none','opacity=".5"')+
            rect(235,553,430,154,c,2,'fill-opacity=".12"')+
            [278,370,462,554].map(x=>path(`M${x} 675V610Q${x+24} 579 ${x+48} 610V675`,pale,4)).join('')+
            line(211,715,690,715,c,7),
        bridge: c =>
            path('M177 407H723V441H177Z',c,6,c,'fill-opacity=".23"')+
            path('M199 442V623H238V519C238 461 345 461 345 519V623H385V519C385 461 492 461 492 519V623H532V519C532 461 639 461 639 519V623H678V442',c,6,c,'fill-opacity=".15"')+
            path('M170 677Q198 659 226 677T282 677T338 677T394 677T450 677T506 677T562 677T618 677T674 677T730 677',pale,4)+
            path('M192 720Q220 702 248 720T304 720T360 720T416 720T472 720T528 720T584 720T640 720T696 720',c,3),
        courtyard: c =>
            path('M238 364H662V689H238Z',c,7,c,'fill-opacity=".08"')+
            path('M303 429H597V624H303Z',pale,4,'none','opacity=".7"')+
            [279,362,445,528,611].map(x=>rect(x,370,12,45,c,3)+rect(x,637,12,45,c,3)).join('')+
            [463,529,595].map(y=>rect(245,y,45,12,c,3)+rect(610,y,45,12,c,3)).join('')+
            ellipse(450,524,62,37,c,'opacity=".32"')+ellipse(450,524,27,16,pale,'opacity=".5"')+
            path('M432 688V724H468V688',pale,5),
        pyramid: c =>
            path('M177 701L450 319L718 689L457 741Z',c,7,c,'fill-opacity=".11"')+
            path('M450 319L457 741L718 689Z',c,4,c,'fill-opacity=".27"')+
            path('M224 636L451 660L672 626M269 573L452 583L627 564M314 510L453 506L581 501M359 447L452 430L536 437',pale,3,'none','opacity=".38"')+
            path('M244 698L310 574M326 713L376 581M535 725L526 584M627 708L588 574',dim,3,'none','opacity=".35"'),
        mosque: c => {
            const minaret=(x,h)=>path(`M${x-9} 716V${h+74}H${x+9}V716M${x-17} ${h+74}H${x+17}M${x-9} ${h+73}V${h+40}L${x} ${h}L${x+9} ${h+40}V${h+73}`,c,5,c,'fill-opacity=".15"')+
                line(x-17,h+125,x+17,h+125,pale,4);
            return minaret(208,289)+minaret(276,331)+minaret(624,331)+minaret(692,289)+
                path('M322 500C328 407 392 353 450 342C508 353 572 407 578 500Z',c,6,c,'fill-opacity=".22"')+
                rect(317,504,267,202,c,3,'fill-opacity=".1"')+
                path('M416 706V626C423 601 443 590 450 584C457 590 477 601 484 626V706',pale,5)+
                path('M330 581V548Q352 520 374 548V581M526 581V548Q548 520 570 548V581',c,4)+
                line(190,728,710,728,c,6)+line(450,342,450,320,pale,4);
        },
        gothic: c =>
            path('M245 714V370L279 300L313 370V714M587 714V370L621 300L655 370V714',c,6,c,'fill-opacity=".1"')+
            path('M313 714V423L450 321L587 423V714',c,6,c,'fill-opacity=".1"')+
            circle(450,450,55,'none',`stroke="${pale}" stroke-width="5"`)+
            [0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return line(450,450,450+Math.cos(a)*54,450+Math.sin(a)*54,c,3);}).join('')+
            path('M388 712V608C388 566 424 543 450 530C476 543 512 566 512 608V712',pale,6)+
            path('M263 477V408L279 387L295 408V477M605 477V408L621 387L637 408V477',pale,4)+
            path('M263 611V542L279 521L295 542V611M605 611V542L621 521L637 542V611',pale,4)+
            line(233,730,666,730,c,6),

        // Teknoloji: veri işlemleri somut, metinsiz simgelerle gösterilir.
        encryption: c =>
            rect(208,392,139,205,c,16,'fill-opacity=".12"')+
            [424,458,492,526].map((y,i)=>line(233,y,317-i*9,y,pale,5,'opacity=".45"')).join('')+
            line(351,495,423,495,c,5)+path('M411 483L425 495L411 507',c,4)+
            rect(459,433,166,179,c,21,'fill-opacity=".18"')+
            path('M487 433V389C487 307 598 307 598 389V433',pale,10)+
            circle(542,508,19,pale)+rect(534,510,16,40,pale,6)+
            path('M659 653L690 622L718 650L705 663L692 650L676 667Z',c,5,c,'fill-opacity=".4"')+
            circle(643,669,22,'none',`stroke="${c}" stroke-width="7"`),
        database: c =>
            rect(271,379,358,285,c,0,'fill-opacity=".14"')+
            ellipse(450,377,179,65,c,`fill-opacity=".3" stroke="${c}" stroke-width="6"`)+
            path('M271 377V664C271 750 629 750 629 664V377',c,6)+
            path('M271 470C271 556 629 556 629 470M271 569C271 655 629 655 629 569',pale,4,'none','opacity=".6"')+
            circle(589,444,8,pale)+circle(589,544,8,pale)+circle(589,643,8,pale),
        algorithm: c =>
            rect(363,294,174,61,c,30,'fill-opacity=".22"')+
            line(450,359,450,411,pale,4)+
            path('M450 412L542 476L450 540L358 476Z',c,5,c,'fill-opacity=".12"')+
            line(359,477,259,477,pale,4)+line(541,477,641,477,pale,4)+
            line(259,477,259,577,pale,4)+line(641,477,641,577,pale,4)+
            rect(188,578,143,76,c,9,'fill-opacity=".18"')+rect(569,578,143,76,c,9,'fill-opacity=".18"')+
            path('M259 656V707H641V656M450 707V739',pale,4)+
            path('M247 563L259 577L271 563M629 563L641 577L653 563',pale,4),
        chip: c =>
            rect(308,378,284,284,c,22,`fill-opacity=".15" stroke="${c}" stroke-width="7"`)+
            rect(358,428,184,184,'none',12,`stroke="${pale}" stroke-width="4"`)+
            [339,394,449,504,559].map(v=>line(v,349,v,377,c,9)+line(v,664,v,695,c,9)+line(276,v+40,306,v+40,c,9)+line(594,v+40,624,v+40,c,9)).join('')+
            [383,418,453,488].map(x=>rect(x,462,17,17,pale,3,'opacity=".6"')+rect(x,503,17,17,c,3)).join('')+
            path('M374 567H527M430 432V451M484 541V607',pale,3,'none','opacity=".5"'),
        fiber: c =>
            path('M190 578C351 578 382 438 540 438H715',c,48,'none','opacity=".17"')+
            path('M190 555C344 555 384 416 540 416H715M190 600C358 600 387 460 540 460H715',c,5)+
            path('M190 578L247 562L291 561L332 535L374 526L411 487L457 476L490 448L543 452L588 426L629 452L673 426L715 442',pale,6)+
            ellipse(190,578,13,25,'none',`stroke="${pale}" stroke-width="4"`)+
            ellipse(715,438,13,25,'none',`stroke="${pale}" stroke-width="4"`),
        qr: c => {
            const finder=(x,y)=>rect(x,y,98,98,c,4)+rect(x+15,y+15,68,68,dark,2)+rect(x+30,y+30,38,38,c,1);
            const cells=[[4,0],[5,1],[4,2],[6,3],[3,4],[4,4],[5,5],[7,4],[8,4],[9,5],[3,6],[4,7],[6,6],[7,7],[9,7],[4,9],[5,8],[6,9],[8,8],[9,9],[0,4],[1,5],[2,4],[1,6]];
            return rect(265,328,370,370,c,17,'fill-opacity=".08"')+finder(289,352)+finder(517,352)+finder(289,580)+
                cells.map(([x,y])=>rect(289+x*33,352+y*33,22,22,c,1,'opacity=".75"')).join('');
        },

        // Müzik: çalgı parçaları ve ritim düzeni.
        notes: c =>
            [390,438,486,534,582].map(y=>line(186,y,713,y,dim,3)).join('')+
            ellipse(307,583,29,20,c,'transform="rotate(-20 307 583)"')+
            line(332,580,332,347,c,9)+
            ellipse(527,535,29,20,pale,'transform="rotate(-20 527 535)"')+
            line(552,532,552,313,pale,9)+
            path('M553 317C585 338 610 362 590 415',pale,11)+
            path('M297 660L285 708M537 656L556 708',c,5),
        piano: c => {
            const whites=Array.from({length:12},(_,i)=>rect(190+i*43,482,41,205,pale,3,`fill-opacity=".8" stroke="${dark}" stroke-width="2"`)).join('');
            const blacks=[1,2,4,5,6,8,9,11].map(i=>rect(190+i*43-12,482,26,124,dark,4,`stroke="${c}" stroke-width="2"`)).join('');
            return rect(171,363,560,345,c,20,'fill-opacity=".14"')+
                line(194,405,706,405,c,8)+line(194,443,706,443,pale,3,'opacity=".4"')+whites+blacks;
        },
        rhythm: c =>
            line(173,529,727,529,dim,3)+
            [218,292,366,440,514,588,662].map((x,i)=>rect(x,390+(i%2)*63,28,138-(i%2)*63,c,7,`opacity="${i%2?.35:.85}"`)+circle(x+14,560,7,pale)).join('')+
            path('M380 685L422 685L450 391L478 685L520 685Z',pale,5,pale,'fill-opacity=".08"')+
            line(450,641,513,496,c,7)+rect(491,507,23,36,c,3)+
            path('M375 707H525',c,7),

        // Müzecilik, arkeoloji, sanat ve yurttaşlık.
        vase: c =>
            path('M366 314H534L520 374H500V443C560 496 595 542 587 621C580 691 520 721 450 721C380 721 320 691 313 621C305 542 340 496 400 443V374H380Z',c,7,c,'fill-opacity=".2"')+
            path('M399 457C365 447 317 417 288 443C255 474 287 543 320 565M501 457C535 447 583 417 612 443C645 474 613 543 580 565',pale,8)+
            path('M321 575C379 607 523 607 579 575M328 646C396 673 507 673 573 646',pale,5,'none','opacity=".6"')+
            line(333,736,567,736,dim,8),
        excavation: c =>
            path('M192 388H709V709H192Z',c,4,c,'fill-opacity=".08"')+
            path('M192 436L286 450L382 429L473 447L575 426L709 441M192 516L279 538L380 508L466 531L582 517L709 527M192 612L294 593L388 625L474 602L571 629L709 610',c,5)+
            path('M350 466L379 474L396 516L378 520L357 493Z',pale,4,pale,'fill-opacity=".45"')+
            circle(532,578,21,c,'opacity=".7"')+
            path('M278 658L331 647L344 676L303 685Z',pale,4,pale,'fill-opacity=".28"')+
            path('M553 347L636 411L659 382L576 318Z',c,4,c,'fill-opacity=".3"')+
            path('M638 413L681 445M646 404L691 432M654 395L702 418',pale,5),
        palette: c =>
            path('M319 344C188 386 178 554 256 650C334 747 498 745 590 664C646 615 668 569 612 549C560 530 543 501 590 451C643 395 570 312 478 309C419 306 364 325 319 344Z',c,6,c,'fill-opacity=".12"')+
            ellipse(516,626,40,51,dark,`stroke="${c}" stroke-width="5"`)+
            [[298,466,'#ed939f'],[359,387,'#edc988'],[462,370,'#84d8c6'],[529,434,'#94bcef'],[285,569,'#c5a3ef']].map(([x,y,col])=>circle(x,y,27,col,'opacity=".85"')).join('')+
            path('M573 592L699 307L718 315L595 603Z',pale,4,pale,'fill-opacity=".65"')+
            path('M577 586C553 607 550 646 575 657C593 638 607 615 595 601Z',c,4,c,'fill-opacity=".65"'),
        mosaic: c => {
            const rows=[0,1,2,3,4,5,6,7];
            return rect(232,317,440,423,'none',12,`stroke="${dim}" stroke-width="6"`)+
                rows.map(y=>[0,1,2,3,4,5,6,7].map(x=>{
                    const light=(x-3.5)*(x-3.5)+(y-3.5)*(y-3.5)<9;
                    return rect(248+x*51,335+y*49,44,41,light?pale:c,3,`opacity="${light?.65:.26}"`);
                }).join('')).join('');
        },
        justice: c =>
            line(450,334,450,687,c,12)+line(283,419,618,389,pale,8)+circle(450,404,15,c)+
            path('M295 419L233 563H357Z',c,4,c,'fill-opacity=".13"')+
            path('M604 391L542 535H666Z',c,4,c,'fill-opacity=".13"')+
            path('M228 565C240 624 350 624 363 565M537 537C549 596 659 596 672 537',pale,6,pale,'fill-opacity=".15"')+
            path('M371 705H529L574 739H326Z',c,6,c,'fill-opacity=".22"')
    };

    function draw(kind, course, topic, c, seed) {
        const subject = norm(course), value = norm(topic);
        const color = /^#[0-9a-f]{3,8}$/i.test(String(c || '')) ? c : '#9eccff';
        let scene = '';
        if(subject==='psikoloji') {
            if(/skinner|edimsel|pekistir|ceza|odul/.test(value))scene='conditioning';
            else if(/pavlov|klasik kosul/.test(value))scene='classical';
        } else if (subject === 'astronomi') {
            if (/kara delik|karadelik/.test(value)) scene = 'blackhole';
            else if (/tutulma/.test(value)) scene = 'eclipse';
            else if (/teleskop|uyarlamali optik/.test(value)) scene = 'telescope';
            else if (/kuyruklu yildiz|kuyrukluyildiz/.test(value)) scene = 'comet';
            else if (/gokada|galaksi|samanyolu/.test(value)) scene = 'galaxy';
            else if (/bulutsu/.test(value)) scene = 'nebula';
        } else if (subject === 'biyoloji' || subject === 'tip') {
            if (/bobrek|nefron|idrar/.test(value)) scene = 'kidney';
            else if (/akciger|alveol|brons|nefes/.test(value)) scene = 'lungs';
            else if (/noron|akson|dendrit|sinir hucresi/.test(value)) scene = 'neuron';
            else if (/mikroskop/.test(value)) scene = 'microscope';
            else if (/kalp|kulakcik|karincik|miyokard/.test(value)) scene = 'heart';
            else if (/kloroplast|fotosentez/.test(value)) scene = 'chloroplast';
            else if (/bitki|cicek|polen|tozlasma|ksilem|floem|stoma/.test(value)) scene = 'plant';
        } else if (subject === 'fizik') {
            if (/prizma|kirilma/.test(value)) scene = 'prism';
            else if (/miknatis|manyetik/.test(value)) scene = 'magnet';
            else if (/sarkac|salinim/.test(value)) scene = 'pendulum';
            else if (/devre|elektrik akimi|ohm|kondansator|transformat/.test(value)) scene = 'circuit';
        } else if (subject === 'matematik') {
            if (/ebob|ekok|en buyuk ortak bolen|en kucuk ortak kat|ortak kat/.test(value)) scene = 'commonmultiples';
            else if (/fibonacci/.test(value)) scene = 'fibonacci';
            else if (/asal sayi|asal carpan|carpanlara ayirma/.test(value)) scene = 'factorgroups';
            else if (/olasilik|tumleyen olay|bagimsiz olay/.test(value)) scene = 'probability';
            else if (/permutasyon|kombinasyon|faktoriyel/.test(value)) scene = 'arrangements';
            else if (/kesir|ondalik|yuzde|dogru oranti|ters oranti|carpmaya gore ters/.test(value)) scene = 'fractionparts';
            else if (/moduler|modulo|kongruans|mod\s*\(/.test(value)) scene = 'modularwheel';
            else if (/logaritma|uslu|kuvvet|karekok|kok alma/.test(value)) scene = 'powerblocks';
            else if (/kume|kesisim|venn/.test(value)) scene = 'venn';
            else if (/koordinat|fonksiyon|dogrunun egimi|turev|integral|grafik/.test(value)) scene = 'coordinates';
            else if (/dikdortgen|kare\b|benzer sekil/.test(value)) scene = 'rectangle';
            else if (/sayi dogrusu|mutlak deger|rasyonel sayi|negatif/.test(value)) scene = 'numberline';
        } else if (subject === 'cografya') {
            if (/delta/.test(value)) scene = 'delta';
            else if (/buzul|moren/.test(value)) scene = 'glacier';
            else if (/volkan|yanardag|lav|krater/.test(value)) scene = 'volcano';
            else if (/orografik|yagis golgesi|su bolumu|fon/.test(value)) scene = 'mountain';
            else if (/atmosfer|troposfer|hava durumu|akdeniz iklim|bagil nem|ciy noktasi|iklim ise/.test(value)) scene = 'atmosphere';
            else if (/akarsu|nehir|menderes|havza|kizilirmak|nil/.test(value)) scene = 'river';
            else if (/dag|izohips|orografik|agri|fon/.test(value)) scene = 'mountain';
        } else if (subject === 'mimari' || subject === 'tarih') {
            if (/piramit/.test(value)) scene = 'pyramid';
            else if (/gotik/.test(value)) scene = 'gothic';
            else if (/selimiye|cami|mimar sinan/.test(value)) scene = 'mosque';
            else if (/kubbe|ayasofya|pandantif/.test(value)) scene = 'dome';
            else if (/kopru|su kemeri/.test(value)) scene = 'bridge';
            else if (/kemer|kilit tasi/.test(value)) scene = 'arch';
            else if (/avlu|kervansaray|medrese|revak|atrium/.test(value)) scene = 'courtyard';
            else if (subject === 'tarih' && /arkeoloji|stratigrafi|kazi|katman/.test(value)) scene = 'excavation';
        } else if (subject === 'teknoloji') {
            if (/sifreleme|sifreli veri|kimlik dogrulama|parola|https/.test(value)) scene = 'encryption';
            else if (/veritabani|veri tabani|birincil anahtar/.test(value)) scene = 'database';
            else if (/algoritma|akis semasi|kosullu|dongu/.test(value)) scene = 'algorithm';
            else if (/fiber|optik kablo/.test(value)) scene = 'fiber';
            else if (/qr kod|iki boyutlu.*kod/.test(value)) scene = 'qr';
            else if (/islemci|ram\b|rom\b|ssd|bellek|yonga/.test(value)) scene = 'chip';
        } else if (subject === 'muzik') {
            if (/piyano|klavsen/.test(value)) scene = 'piano';
            else if (/ritim|tempo|metronom|usul|senkop/.test(value)) scene = 'rhythm';
            else if (/nota|melodi|oktav|dizi|armoni|ses|staccato|legato|crescendo|diminuendo|fermata|kanon|fug|polifoni|monofoni|homofoni/.test(value)) scene = 'notes';
        } else if (subject === 'muzecilik') {
            if (/piramit/.test(value)) scene = 'pyramid';
            else if (/gotik/.test(value)) scene = 'gothic';
            else if (/selimiye|cami|mimar sinan/.test(value)) scene = 'mosque';
            else if (/arkeolojik|kazi|in situ/.test(value)) scene = 'excavation';
            else if (/vazo|seramik|comlek|amfora/.test(value)) scene = 'vase';
        } else if (subject === 'sanat') {
            if (/mozaik/.test(value)) scene = 'mosaic';
            else if (/renk|suluboya|tempera|boya|lazur|impasto/.test(value)) scene = 'palette';
        } else if (subject === 'vatandaslik') {
            if (/esitlik|esit oy|adalet|adil yargilanma|mahkeme|yargi|masumiyet|hukuk devleti/.test(value)) scene = 'justice';
        }
        const semanticVariant = scene === 'eclipse' ? /ay tutulmasi/.test(value) : scene === 'arrangements' && /kombinasyon/.test(value);
        return scene ? scenes[scene](color, semanticVariant) : '';
    }
    window.StudyScenes = { draw };
})();
