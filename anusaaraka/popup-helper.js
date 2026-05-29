/* popup-helper.js - Mobile-friendly karaka analysis tooltips (tap or hover) */

(function() {
    var isMobile = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);

    function init() {
        convertKarakaLinks();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function convertKarakaLinks() {
        var links = document.querySelectorAll('td.number a');
        for (var i = 0; i < links.length; i++) {
            var link = links[i];
            var onclick = link.getAttribute('onclick') || '';
            var match = onclick.match(/window\.open\('([^']*karaka-analysis\/([^']*))'/);
            if (match) {
                var htmPath = match[1];
                var slMatch = htmPath.match(/sl(\d+)\.htm/);
                if (slMatch) {
                    var sentNum = slMatch[1];
                    var basePath = htmPath.replace(/[^\/]+$/, '');
                    var imgPath = basePath + 'imgs/sent' + sentNum + '.jpg';

                    link.removeAttribute('onclick');
                    link.setAttribute('href', 'javascript:void(0)');
                    link.dataset.imgPath = imgPath;
                    link.dataset.sentNum = sentNum;

                    link.style.cursor = 'pointer';
                    link.style.borderBottom = '2px dotted #1565C0';
                    link.style.paddingBottom = '1px';
                    link.title = 'Tap for कारक analysis';

                    if (isMobile) {
                        link.addEventListener('click', karakaTap);
                    } else {
                        link.addEventListener('mouseenter', karakaHover);
                    }
                }
            }
        }
    }

    function buildContent(imgPath, sentNum) {
        return '<div style="text-align:center; padding:8px; background:#fff;">' +
            '<div style="font-size:13px; color:#BF360C; font-weight:600; margin-bottom:8px; font-family:Noto Sans Devanagari,sans-serif;">कारक-विश्लेषणम् (श्लोक ' + sentNum + ')</div>' +
            '<img src="' + imgPath + '" style="max-width:85vw; max-height:60vh; width:auto; height:auto; display:block; margin:0 auto;" />' +
            '</div>';
    }

    function karakaTap(e) {
        e.preventDefault();
        e.stopPropagation();
        var imgPath = this.dataset.imgPath;
        var sentNum = this.dataset.sentNum;
        var content = buildContent(imgPath, sentNum);

        if (typeof Tip === 'function') {
            Tip(content, STICKY, true, CLOSEBTN, true, CLICKCLOSE, true,
                PADDING, 6, BORDERWIDTH, 2, BORDERCOLOR, '#1565C0',
                BGCOLOR, '#FFFFFF', SHADOW, true, SHADOWWIDTH, 3,
                FOLLOWMOUSE, false, ABOVE, false);
        }
    }

    function karakaHover(e) {
        var imgPath = this.dataset.imgPath;
        var sentNum = this.dataset.sentNum;
        var content = buildContent(imgPath, sentNum);

        if (typeof Tip === 'function') {
            Tip(content, STICKY, true, CLOSEBTN, true, CLICKCLOSE, true,
                PADDING, 8, BORDERWIDTH, 2, BORDERCOLOR, '#1565C0',
                BGCOLOR, '#FFFFFF', SHADOW, true, SHADOWWIDTH, 4,
                FOLLOWMOUSE, false, ABOVE, true);
        }
    }
})();

