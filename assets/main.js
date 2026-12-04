// ============================================================
//  LANSyncBox 文档 · 交互
//  侧栏高亮 / 移动端抽屉 / 语言切换 / 全文搜索（纯前端，无依赖）
// ============================================================

(function () {
    'use strict';

    /* ---------- 侧栏：子目录 + 实时指示条 ---------- */
    var sections = Array.prototype.slice.call(document.querySelectorAll('.doc-section'));
    var sideRoot = document.getElementById('sidebar');
    var sideNav = document.getElementById('sideNav');
    var sideLinks = [];
    var linkById = {};
    var allHeadings = [];
    var activeId = null;
    var accordionTimer = null;
    var navTarget = null;
    var lastScrollAt = 0;
    var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    function headingText(h) {
        return (h.textContent || '').replace(/\s+/g, ' ').trim();
    }

    // 用正文里的 h3 生成侧栏二级目录；语言切换后按新标题重建
    function buildSideSub() {
        if (!sideRoot) return;

        Array.prototype.forEach.call(sideRoot.querySelectorAll('.side-sub'), function (n) {
            n.parentNode.removeChild(n);
        });
        Array.prototype.forEach.call(sideRoot.querySelectorAll('.side-group > a'), function (a) {
            a.classList.remove('has-sub', 'open');
        });

        sections.forEach(function (sec) {
            var parent = sideRoot.querySelector('.side-group > a[href="#' + sec.id + '"]');
            if (!parent) return;
            parent.setAttribute('data-section', sec.id);

            var subs = sec.querySelectorAll('h3[id]');
            if (!subs.length) return;

            parent.classList.add('has-sub');
            var box = document.createElement('div');
            box.className = 'side-sub';
            box.setAttribute('data-section', sec.id);
            Array.prototype.forEach.call(subs, function (h) {
                var a = document.createElement('a');
                a.href = '#' + h.id;
                a.textContent = headingText(h);
                a.setAttribute('data-section', sec.id);
                box.appendChild(a);
            });
            parent.parentNode.insertBefore(box, parent.nextSibling);
        });

        sideLinks = Array.prototype.slice.call(sideRoot.querySelectorAll('a[href^="#"]'));
        linkById = {};
        sideLinks.forEach(function (a) {
            linkById[a.getAttribute('href').slice(1)] = a;
        });
    }

    function buildHeadings() {
        allHeadings = [];
        sections.forEach(function (sec) {
            var h2 = sec.querySelector('h2');
            if (h2) allHeadings.push({ el: h2, id: sec.id, section: sec.id });
            Array.prototype.forEach.call(sec.querySelectorAll('h3[id]'), function (h) {
                allHeadings.push({ el: h, id: h.id, section: sec.id });
            });
        });
    }

    // 只展开当前章节的子项，其余收起
    function applyAccordion(secId, animate) {
        if (!sideRoot) return;

        Array.prototype.forEach.call(sideRoot.querySelectorAll('.side-sub'), function (box) {
            if (box.getAttribute('data-section') === secId) openSub(box, animate);
            else closeSub(box, animate);
        });
        Array.prototype.forEach.call(sideRoot.querySelectorAll('.side-group > a'), function (a) {
            a.classList.toggle('open', a.getAttribute('data-section') === secId);
        });

        var link = linkById[activeId];
        if (link) {
            keepVisible(link);
            // 过渡结束后按最终高度再校准一次，避免当前项被顶出可视区
            if (animate) {
                setTimeout(function () {
                    if (linkById[activeId] !== link) return;
                    keepVisible(link);
                    syncSideFade();
                }, 240);
            }
        }
        syncSideFade();
    }

    // 展开：从 0 过渡到内容高度，结束后交还给 auto，防止换行或切换语言后截断
    function openSub(box, animate) {
        if (box.classList.contains('open')) return;
        box.classList.add('open');
        var gen = bumpGen(box);
        if (!animate || reduceMotion) {
            box.style.maxHeight = 'none';
            return;
        }
        box.style.maxHeight = box.scrollHeight + 'px';
        box.addEventListener('transitionend', function onEnd(e) {
            if (e.target !== box || e.propertyName !== 'max-height') return;
            box.removeEventListener('transitionend', onEnd);
            if (box.classList.contains('open')) box.style.maxHeight = 'none';
        });
        // 兜底：极少数情况下过渡事件不触发，避免高度停在固定像素被截断
        setTimeout(function () {
            if (box.dataset.gen === gen && box.classList.contains('open')) {
                box.style.maxHeight = 'none';
            }
        }, 260);
    }

    // 收起：从当前实际高度过渡到 0，避免连续切换时高度回弹
    function closeSub(box, animate) {
        bumpGen(box);
        if (!box.classList.contains('open')) {
            box.style.maxHeight = '0px';
            return;
        }
        if (!animate || reduceMotion) {
            box.classList.remove('open');
            box.style.maxHeight = '0px';
            return;
        }
        box.style.maxHeight = box.getBoundingClientRect().height + 'px';
        void box.offsetHeight;
        box.classList.remove('open');
        box.style.maxHeight = '0px';
    }

    // 同一元素快速展开/收起时，让旧的兜底定时器失效
    function bumpGen(box) {
        var gen = String((parseInt(box.dataset.gen || '0', 10) || 0) + 1);
        box.dataset.gen = gen;
        return gen;
    }

    // 侧栏比视口高时，让当前项保持在可视范围内
    function keepVisible(link) {
        if (!sideRoot || !sideNav) return;
        if (window.innerWidth <= 900 && !document.body.classList.contains('side-open')) return;

        var margin = 18;
        var box = sideNav.getBoundingClientRect();
        var lr = link.getBoundingClientRect();
        if (lr.top < box.top + margin) {
            sideNav.scrollTop -= (box.top + margin - lr.top);
        } else if (lr.bottom > box.bottom - margin) {
            sideNav.scrollTop += (lr.bottom - box.bottom + margin);
        }
    }

    function syncSideFade() {
        if (!sideNav) return;
        var can = sideNav.scrollHeight > sideNav.clientHeight + 1;
        var atTop = sideNav.scrollTop <= 2;
        var atBottom = sideNav.scrollTop + sideNav.clientHeight >= sideNav.scrollHeight - 2;
        sideNav.classList.toggle('can-scroll', can);
        sideNav.classList.toggle('at-top', atTop);
        sideNav.classList.toggle('at-bottom', atBottom);
    }

    function setSideActive(id, immediate, animate) {
        sideLinks.forEach(function (a) { a.classList.remove('active', 'in-section'); });

        var link = linkById[id];
        if (!link) {
            if (accordionTimer) clearTimeout(accordionTimer);
            return;
        }
        link.classList.add('active');

        // 当前子项对应的父章节保持轻微高亮，便于判断所在位置
        var secId = link.getAttribute('data-section');
        var parent = linkById[secId];
        if (parent && parent !== link) parent.classList.add('in-section');

        if (accordionTimer) clearTimeout(accordionTimer);
        if (immediate) {
            applyAccordion(secId, !!animate);
        } else {
            accordionTimer = setTimeout(function () { applyAccordion(secId, true); }, 35);
        }
    }

    function updateSideActive() {
        if (!allHeadings.length) return;

        // 点击侧栏后的平滑滚动期间锁定目标项。
        // 解锁放在 scroll 监听里：滚动事件停顿后再有事件时才恢复判定，
        // 途中经过的章节（如“手机访问”）不会短暂抢占高亮。
        if (navTarget) {
            if (Date.now() < navTarget.expires) return;
            navTarget = null;
        }

        var header = document.querySelector('.top');
        var offset = (header ? header.offsetHeight : 66) + 84;
        var y = window.scrollY + offset;
        var current = allHeadings[0];

        for (var i = 0; i < allHeadings.length; i++) {
            var top = allHeadings[i].el.getBoundingClientRect().top + window.scrollY;
            if (top <= y) current = allHeadings[i];
            else break;
        }

        // 滚到页面底部时以最后一个条目为准
        var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
        if (atBottom) current = allHeadings[allHeadings.length - 1];

        if (current.id === activeId) return;
        var first = activeId === null;
        activeId = current.id;
        setSideActive(current.id, first);
    }

    /* ---------- 移动端抽屉 ---------- */
    var toggle = document.querySelector('.side-toggle');
    var mask = document.querySelector('.side-mask');

    function closeSide() {
        document.body.classList.remove('side-open');
        if (toggle) toggle.setAttribute('aria-expanded', 'false');
    }
    if (toggle) {
        toggle.addEventListener('click', function () {
            var open = document.body.classList.toggle('side-open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });
    }
    if (mask) mask.addEventListener('click', closeSide);
    if (sideRoot) {
        sideRoot.addEventListener('click', function (e) {
            var hit = e.target.closest ? e.target.closest('a[href^="#"]') : null;
            if (!hit) return;
            // 点击后立即切换高亮与子项，并锁定到滚动停下，不等平滑滚动结束
            var id = hit.getAttribute('href').slice(1);
            if (linkById[id]) {
                if (accordionTimer) clearTimeout(accordionTimer);
                activeId = id;
                setSideActive(id, true, true);
                lastScrollAt = Date.now();
                navTarget = { id: id, expires: Date.now() + 4000 };
            }
            closeSide();
        });
    }

    /* ---------- 语言切换 ---------- */
    Array.prototype.forEach.call(document.querySelectorAll('.lang-option'), function (btn) {
        btn.addEventListener('click', function () {
            var lang = btn.getAttribute('data-lang');
            if (window.switchLang) window.switchLang(lang);
        });
    });

    /* ---------- 搜索 ---------- */
    var input = document.getElementById('searchInput');
    var panel = document.getElementById('searchResults');
    if (!input || !panel) return;

    // 口语/同义表达映射：命中任一词时，同组词一起参与匹配
    var SYNONYMS = {
        'zh-cn': [
            ['无法连接', '连接不上', '连不上', '连接失败', '无法发现', '发现不了', '互相发现不了', '找不到', '找不到设备', '找不到房间', '搜不到', '搜不到房间', '扫描不到', '发现不到', '看不到'],
            ['无法加入', '加入失败', '加入不了', '加入被拒绝', '被拒绝', '加不进去', '进不去'],
            ['不同步', '没同步', '不更新', '同步失败', '同步不了', '同步没有更新', '同步没更新'],
            ['粘贴没反应', '粘贴没有反应', '粘贴失败', '粘不上', '无法粘贴', '收不到', '投递失败', '投递没有反应'],
            ['防火墙', '拦截', '阻止', '放行'],
            ['密码', '口令'],
            ['删除'],
            ['缓存', '清空', '文件不见', '文件丢失', '不见了'],
            ['只读', 'winerror 5', '拒绝访问', '改名失败', '空目录', '残留'],
            ['手机', '扫码', '二维码', '浏览器', 'wifi', 'wi-fi', '打不开']
        ],
        'en': [
            ['cannot connect', "can't connect", 'unable to connect', 'cannot find', "can't find", 'not found', 'cannot discover', 'not discover', 'cannot see', 'not visible', 'scan'],
            ['cannot join', "can't join", 'unable to join', 'join failed', 'join rejected', 'rejected'],
            ['not syncing', 'does not sync', "doesn't sync", 'sync failed', 'not updating', 'no update'],
            ['paste does not work', 'paste not working', "paste doesn't work", 'cannot paste', "can't paste", 'delivery failed', 'not received'],
            ['firewall', 'blocked', 'blocking', 'allow'],
            ['password', 'passphrase'],
            ['deleted'],
            ['cache', 'clear', 'missing', 'file missing', 'files missing'],
            ['read-only', 'readonly', 'winerror 5', 'access denied', 'rename fails', 'empty folder'],
            ['mobile', 'phone', 'qr', 'browser', 'wifi', 'wi-fi', 'will not open']
        ]
    };

    var entries = [];
    var items = [];
    var current = -1;

    function normalize(s) {
        return (s || '').replace(/\s+/g, ' ').trim().toLowerCase();
    }

    function variantsFor(q) {
        q = normalize(q);
        var list = [q];
        var groups = SYNONYMS[window.getCurrentLang ? window.getCurrentLang() : 'zh-cn'] || [];
        groups.forEach(function (group) {
            var hit = group.some(function (term) {
                return q.indexOf(normalize(term)) >= 0;
            });
            if (!hit) return;
            group.forEach(function (term) {
                term = normalize(term);
                if (term && list.indexOf(term) < 0) list.push(term);
            });
        });
        return list;
    }

    function escapeHtml(s) {
        return String(s).replace(/[&<>"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
        });
    }

    function escapeRegExp(s) {
        return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }

    // 在文本中高亮所有命中词；先按长度降序，避免短词抢先切断长词
    function markAll(text, tokens) {
        var toks = (tokens || []).filter(Boolean)
            .slice()
            .sort(function (a, b) { return b.length - a.length; })
            .map(escapeRegExp);
        if (!toks.length) return escapeHtml(text);
        var re = new RegExp('(' + toks.join('|') + ')', 'gi');
        var out = '';
        var last = 0;
        var m;
        while ((m = re.exec(text))) {
            out += escapeHtml(text.slice(last, m.index));
            out += '<mark>' + escapeHtml(m[0]) + '</mark>';
            last = m.index + m[0].length;
            if (m[0] === '') re.lastIndex++;
        }
        return out + escapeHtml(text.slice(last));
    }

    // 取节点可搜索文本：表格按单元格分隔，避免文字粘连；其余用 innerText 保留自然间隔
    function textOf(node) {
        var table = null;
        if (node.tagName === 'TABLE') table = node;
        else if (node.querySelector) table = node.querySelector('table');
        if (table) {
            var rows = table.querySelectorAll('tbody tr');
            if (rows.length) {
                return Array.prototype.map.call(rows, function (row) {
                    return Array.prototype.map.call(row.cells, function (cell) {
                        return (cell.innerText || cell.textContent || '').replace(/\s+/g, ' ').trim();
                    }).join(' — ');
                }).join('；');
            }
        }
        return node.innerText || node.textContent || '';
    }

    // 按「章节 → 标题」切分正文：每个 h2/h3 到下一个标题之间的内容归入该标题
    function buildIndex() {
        entries = [];
        sections.forEach(function (sec) {
            var secTitleEl = sec.querySelector('h2');
            var secTitle = secTitleEl ? secTitleEl.textContent.trim() : '';
            var secKeywords = normalize(sec.getAttribute('data-keywords') || '');
            var heading = null;
            var bucket = [];

            function flush() {
                if (!heading || !heading.id) return;
                var title = heading.textContent.trim();
                var body = bucket.map(textOf).join(' ').replace(/\s+/g, ' ').trim();
                var ownKeywords = normalize(heading.getAttribute('data-keywords') || '');
                entries.push({
                    id: heading.id,
                    el: heading,
                    title: title,
                    group: heading.tagName === 'H3' ? secTitle : '',
                    body: body,
                    bodyLower: body.toLowerCase(),
                    titleLower: title.toLowerCase(),
                    key: (title + ' ' + body).toLowerCase(),
                    kwKey: secKeywords + ' ' + ownKeywords
                });
            }

            Array.prototype.forEach.call(sec.children, function (node) {
                if (node.tagName === 'H2' || node.tagName === 'H3') {
                    flush();
                    heading = node;
                    bucket = [];
                } else if (heading) {
                    bucket.push(node);
                }
            });
            flush();
        });
    }

    // 返回最佳命中：{ s: 分数, v: 命中的查询变体, toks: 高亮词 }
    function matchIn(text, variants, base) {
        var best = null;
        variants.forEach(function (v) {
            var toks = v.split(' ').filter(Boolean);
            if (!toks.length) return;
            for (var i = 0; i < toks.length; i++) {
                if (text.indexOf(toks[i]) < 0) return;
            }
            var s = base;
            if (text === v) s += 90;
            else if (text.indexOf(v) >= 0) s += 70;
            if (!best || s > best.s) best = { s: s, v: v, toks: toks };
        });
        return best;
    }

    function bestMatch(entry, variants) {
        var m = matchIn(entry.titleLower, variants, 40);
        if (m) {
            var bodyHit = matchIn(entry.key, variants, 30);
            if (bodyHit && bodyHit.s > m.s) m = bodyHit;
            return m;
        }
        m = matchIn(entry.key, variants, 20);
        if (m) return m;
        // 标签词只作为兜底，分数固定为最低
        m = matchIn(entry.kwKey, variants, 4);
        if (m) m.s = 4;
        return m;
    }

    function snippetFor(entry, m) {
        var text = entry.body;
        var lower = entry.bodyLower;
        var pos = -1;
        var len = 0;

        if (text) {
            pos = lower.indexOf(m.v);
            len = m.v.length;
            if (pos < 0) {
                m.toks.forEach(function (t) {
                    var i = lower.indexOf(t);
                    if (i >= 0 && (pos < 0 || i < pos)) { pos = i; len = t.length; }
                });
            }
        }
        if (pos < 0) {
            return escapeHtml(text.slice(0, 120)) + (text.length > 120 ? '…' : '');
        }
        var start = Math.max(0, pos - 34);
        var end = Math.min(text.length, pos + len + 60);
        // 英文按空格回退/前进，避免从单词中间截断
        if (start > 0) {
            var sp = text.indexOf(' ', start);
            if (sp >= 0 && sp < pos) start = sp + 1;
        }
        if (end < text.length) {
            var sp2 = text.lastIndexOf(' ', end);
            if (sp2 > pos + len) end = sp2;
        }
        var raw = (start > 0 ? '…' : '') + text.slice(start, end) + (end < text.length ? '…' : '');
        return markAll(raw, m.toks);
    }

    function closePanel() {
        panel.hidden = true;
        input.setAttribute('aria-expanded', 'false');
        current = -1;
    }

    function openPanel() {
        panel.hidden = false;
        input.setAttribute('aria-expanded', 'true');
    }

    function setCurrent(i) {
        var buttons = panel.querySelectorAll('.search-item');
        if (!buttons.length) return;
        if (current >= 0 && buttons[current]) buttons[current].removeAttribute('aria-selected');
        current = (i + buttons.length) % buttons.length;
        buttons[current].setAttribute('aria-selected', 'true');
        buttons[current].scrollIntoView({ block: 'nearest' });
    }

    function go(entry) {
        closePanel();
        input.blur();
        if (history.replaceState) {
            history.replaceState(null, '', window.location.pathname + window.location.search + '#' + entry.id);
        }
        var target = entry.el;
        var box = target.closest('.doc-section') || target;
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        box.classList.add('flash');
        window.setTimeout(function () { box.classList.remove('flash'); }, 1500);
    }

    function render(raw) {
        var q = normalize(raw);
        items = [];
        panel.innerHTML = '';
        current = -1;

        if (!q) {
            closePanel();
            return;
        }

        var variants = variantsFor(q);
        var hits = [];
        entries.forEach(function (entry) {
            var m = bestMatch(entry, variants);
            if (m) hits.push({ entry: entry, m: m });
        });
        hits.sort(function (a, b) { return b.m.s - a.m.s; });
        hits = hits.slice(0, 8);

        if (!hits.length) {
            var tpl = (window.t && window.t('search.empty')) || '没有找到「{q}」。';
            panel.innerHTML = '<div class="search-empty">' +
                escapeHtml(tpl.replace('{q}', raw)) + '</div>';
            openPanel();
            return;
        }

        hits.forEach(function (hit) {
            var entry = hit.entry;
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'search-item';
            btn.setAttribute('role', 'option');
            btn.innerHTML =
                '<b>' + markAll(entry.title, hit.m.toks) + '</b>' +
                (entry.group ? '<span class="res-group">' + escapeHtml(entry.group) + '</span>' : '') +
                '<span class="res-snippet">' + snippetFor(entry, hit.m) + '</span>';
            btn.addEventListener('click', function () { go(entry); });
            panel.appendChild(btn);
            items.push(entry);
        });

        openPanel();
    }

    input.addEventListener('input', function () {
        render(input.value.trim());
    });

    input.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (panel.hidden) return;
            setCurrent(current + 1);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (panel.hidden) return;
            setCurrent(current - 1);
        } else if (e.key === 'Enter') {
            if (panel.hidden) return;
            e.preventDefault();
            var entry = items[current >= 0 ? current : 0];
            if (entry) go(entry);
        } else if (e.key === 'Escape') {
            if (!panel.hidden) {
                closePanel();
            } else {
                input.value = '';
            }
        }
    });

    input.addEventListener('focus', function () {
        if (input.value.trim()) render(input.value.trim());
    });

    document.addEventListener('click', function (e) {
        if (!panel.hidden && !e.target.closest('.search')) closePanel();
    });

    // 「/」聚焦搜索框（输入框中输入斜杠时不拦截）
    document.addEventListener('keydown', function (e) {
        if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
        var t = e.target;
        if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return;
        e.preventDefault();
        input.focus();
    });

    // 语言切换后正文已重写：重建索引、侧栏子目录与高亮
    window.addEventListener('i18n-applied', function () {
        buildIndex();
        buildSideSub();
        buildHeadings();
        activeId = null;
        navTarget = null;
        updateSideActive();
        syncSideFade();
        if (input.value.trim()) render(input.value.trim());
    });

    buildIndex();
    buildSideSub();
    buildHeadings();
    updateSideActive();
    syncSideFade();

    if (sideNav) sideNav.addEventListener('scroll', syncSideFade, { passive: true });
    if (sideNav) sideNav.addEventListener('transitionend', function (e) {
        if (e.propertyName === 'max-height') syncSideFade();
    });
    window.addEventListener('load', syncSideFade);

    // 滚动正文时实时更新侧栏指示条
    var sideTicking = false;
    window.addEventListener('scroll', function () {
        var gap = Date.now() - lastScrollAt;
        lastScrollAt = Date.now();
        // 平滑滚动结束后第一次新滚动事件才解除锁定，此时位置已经稳定
        if (navTarget && gap > 300) navTarget = null;
        if (sideTicking) return;
        sideTicking = true;
        window.requestAnimationFrame(function () {
            sideTicking = false;
            updateSideActive();
        });
    }, { passive: true });

    // 用户主动滚动时立即结束点击导航的锁定
    window.addEventListener('wheel', function () { navTarget = null; }, { passive: true });
    window.addEventListener('touchstart', function () { navTarget = null; }, { passive: true });
    window.addEventListener('pointerdown', function () { navTarget = null; }, { passive: true });
    window.addEventListener('keydown', function () { navTarget = null; });

    window.addEventListener('resize', function () {
        activeId = null;
        updateSideActive();
        syncSideFade();
    });
})();
