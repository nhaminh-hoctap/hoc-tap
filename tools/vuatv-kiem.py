#!/usr/bin/env python3
"""Kiểm kho câu Vua tiếng Việt: python3 -I tools/vuatv-kiem.py (kiểm vuatv-data.js) hoặc ... m1.txt [m2.txt ...]
Dòng: x|từ[|nghĩa]  ·  c|gợi ý (có ___ hoặc rỗng)|đúng|sai|sai|sai|vì sao đúng  ·  t|câu có ___|đúng|sai|sai|sai|ý nghĩa|nguồn gốc  ·  s|câu đúng[|cách xếp khác]
  f|câu có ___ trong tiếng, hoặc {nghi=nghỉ}|đúng|sai|sai|sai|vì sao  ·  p|câu có hai ___|a – b|sai|sai|sai|vì sao  ·  -|lý do (câu đã tắt, giữ chỗ cho mã câu)"""
import sys, unicodedata, re, collections
TONES = {'̀', '́', '̃', '̉', '̣'}
VI = set("aăâbcdđeêghiklmnoôơpqrstuưvxy")
LIM = {  # mức: (x, c, t, s, f, p)
  1: (350, 296, 198, 0, 45, 52), 2: (300, 283, 199, 120, 45, 49), 3: (279, 292, 200, 180, 45, 43), 4: (270, 273, 245, 200, 46, 44)}
SW = {2: (4, 7), 3: (5, 10), 4: (6, 13)}
def base(ch):
    d = unicodedata.normalize('NFD', ch)
    return unicodedata.normalize('NFC', ''.join(c for c in d if c not in TONES))
def syl_ok(w):
    d = unicodedata.normalize('NFD', w.lower())
    if sum(1 for c in d if c in TONES) > 1: return False
    b = ''.join(base(c) for c in w.lower())
    return all(c in VI for c in b) and len(b) > 0
def words(s): return re.findall(r"[^\s.,!?;:…\"“”()–-]+", s)
def check(path):
    lv = int(re.search(r'm(\d)', path.replace('\\', '/').split('/')[-1]).group(1)); err = []; cnt = collections.Counter(); seen = {}
    for n, line in enumerate(open(path, encoding='utf-8'), 1):
        line = line.rstrip('\n')
        if not line.strip() or line.startswith('#'): continue
        if line != unicodedata.normalize('NFC', line): err.append((n, 'chưa NFC')); line = unicodedata.normalize('NFC', line)
        p = [x.strip() for x in line.split('|')]; k = p[0]; cnt[k] += 1
        if k == '-': continue
        ex = p[2:] if k == 'x' else p[6:] if k in 'ctfp' else []  # lời giải thích, nguồn gốc
        if len(ex) != {'c': 1, 'f': 1, 'p': 1, 't': 2, 'x': 1 if lv == 4 else 0}.get(k, 0) or any(not x for x in ex): err.append((n, 'thiếu hoặc thừa lời giải thích'))
        if ex and len(ex[0].split()) > 26: err.append((n, 'lời giải thích dài quá 26 chữ'))
        if k == 'x': p = p[:2]
        elif k in 'ctfp': p = p[:6]
        key = (k, '|'.join(p[1:3]).lower())
        if key in seen: err.append((n, 'trùng dòng %d' % seen[key]))
        seen[key] = n
        if k == 'f':  # ráp thành câu đủ rồi mới kiểm; đáp án là âm, vần hay tên dấu
            if len(p) != 6 or len(set(p[2:])) != 4: err.append((n, 'f cần 6 phần, đáp án khác nhau')); continue
            tm = re.search(r"\{([^=]+)=([^}]+)\}", p[1]); full = p[1].replace(tm[0], tm[2]) if tm else p[1].replace('___', p[2])
            if not tm and p[1].count('___') != 1: err.append((n, 'f cần đúng một chỗ trống'))
            if tm:
                ten = {'\u0300': 'huyền', '\u0301': 'sắc', '\u0303': 'ngã', '\u0309': 'hỏi', '\u0323': 'nặng'}
                if [('dấu ' + ten[c]) for c in unicodedata.normalize('NFD', tm[2]) if c in ten] != [p[2]] or ''.join(base(c) for c in tm[2]) != ''.join(base(c) for c in tm[1]): err.append((n, 'f: dấu không khớp từ'))
            p = [k, full]
        if k == 'p':
            if len(p) != 6 or p[1].count('___') != 2 or len(set(p[2:])) != 4 or any(len(x.split(' – ')) != 2 for x in p[2:]): err.append((n, 'p cần hai ___ và 4 cặp khác nhau')); continue
        allw = [w for x in p[1:] for w in words(x) if '___' not in w]
        bad = [w for w in allw if not syl_ok(w)]
        if bad: err.append((n, 'tiếng lạ/sai dấu: ' + ', '.join(bad[:4])))
        if k == 'x':
            if len(p) != 2: err.append((n, 'x cần 2 phần')); continue
            w = p[1]
            if w != w.lower() or re.search(r"[^\w\s]", w): err.append((n, 'x: chỉ chữ thường, không dấu câu'))
            ns = len(w.split()); L = len(w.replace(' ', ''))
            lim = {1: (1, 2, 3, 9), 2: (1, 2, 4, 11), 3: (2, 3, 5, 14), 4: (2, 4, 6, 16)}[lv]
            if not (lim[0] <= ns <= lim[1]) or not (lim[2] <= L <= lim[3]): err.append((n, 'x: độ dài ngoài khung mức (%d tiếng, %d chữ)' % (ns, L)))
        elif k in ('c', 't'):
            if len(p) != 6: err.append((n, k + ' cần 6 phần')); continue
            o = p[2:]
            if len(set(x.lower() for x in o)) != 4: err.append((n, 'đáp án trùng nhau'))
            if any(not x for x in o): err.append((n, 'đáp án rỗng'))
            if k == 't' and p[1].count('___') != 1: err.append((n, 't cần đúng một ___'))
            if k == 'c' and p[1] and p[1].count('___') != 1: err.append((n, 'c: gợi ý có câu thì cần đúng một ___'))
        elif k in 'fp': pass
        elif k == 's':
            if lv == 1: err.append((n, 'mức 1 không có xếp câu'))
            if len(p) not in (2, 3): err.append((n, 's cần 2 hoặc 3 phần')); continue
            nw = len(p[1].split()); a, b = SW[lv] if lv in SW else (4, 13)
            if not (a <= nw <= b): err.append((n, 's: %d từ, ngoài khung %d–%d' % (nw, a, b)))
            if len(p) == 3 and sorted(w.lower() for w in words(p[2])) != sorted(w.lower() for w in words(p[1])): err.append((n, 's: cách xếp khác không cùng bộ từ'))
            if not re.search(r"[.!?…]$", p[1]): err.append((n, 's: câu cần dấu kết thúc'))
        else: err.append((n, 'loại câu lạ: ' + k))
    want = dict(zip('xctsfp', LIM[lv]))
    print('%s · mức %d · %s' % (path, lv, ', '.join('%s %d/%d' % (k, cnt[k], want[k]) for k in 'xctsfp')))
    for e in err[:80]: print('  dòng %d: %s' % e)
    if len(err) > 80: print('  … còn %d lỗi' % (len(err) - 80))
    return not err
def from_js():
    import json, os, tempfile
    src = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'vuatv-data.js')
    txt = open(src, encoding='utf-8').read(); L = {}; cur = None
    for line in txt.splitlines():
        m = re.match(r'\s*"?(\d)"?\s*:\s*\[', line)
        if m: cur = int(m.group(1)); L[cur] = []; continue
        t = line.strip().rstrip(',')
        if cur and t.startswith('"'): L[cur].append(json.loads(t))
    d = tempfile.mkdtemp(); out = []
    for lv, arr in sorted(L.items()):
        f = os.path.join(d, 'm%d.txt' % lv); open(f, 'w', encoding='utf-8').write('\n'.join(arr) + '\n'); out.append(f)
    if sorted(L) != [1, 2, 3, 4]: print('Không đọc được đủ 4 mức trong vuatv-data.js'); sys.exit(1)
    return out
ok = all([check(p) for p in (sys.argv[1:] or from_js())])
print('ĐẠT' if ok else 'CÒN LỖI'); sys.exit(0 if ok else 1)
