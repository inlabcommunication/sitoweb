#!/usr/bin/env python3
"""Strumenti dell'Addetto al Blog (area tools/blog-images, CLAUDE.md).

  python3 tools/blog-images/blog_tools.py controlla <file-bozza.md>...
  python3 tools/blog-images/blog_tools.py pubblica AAAA-MM-GG <slug>...

controlla: link interni esistenti e non in noindex, seoTitle <= 60, seoDescription 140-155,
           5-8 sezioni ##, almeno 2 link a /contatti, nessun prezzo, frasi vietate sui tempi,
           somiglianza (sequenze di 6 parole) con articoli e altre bozze (< 5%).
pubblica:  aggiunge la bozza a src/data/blogSeed.ts con la data indicata (non cancella la bozza).
"""
import re, sys, glob, os, unicodedata

R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))) + '/'
SEED = R + 'src/data/blogSeed.ts'
BOZZE = R + 'docs/blog-reports/bozze/'
read = lambda p: open(R + p if not p.startswith('/') else p, encoding='utf-8').read()

def slugify(c):
    c = unicodedata.normalize('NFD', c.lower())
    c = ''.join(ch for ch in c if unicodedata.category(ch) != 'Mn')
    return re.sub(r'[^a-z0-9]+', '-', c).strip('-')

def arr(src, name):
    m = re.search(r'export const ' + name + r'[^=]*=\s*\[(.*?)\];', src, re.S)
    return re.findall(r"""['"]([^'"]+)['"]""", m.group(1)) if m else []

def routes():
    rt = read('src/seo/routes.ts')
    cities = arr(rt, 'CITIES'); extra = arr(rt, 'EXTRA_AGENCY_CITIES')
    m = re.search(r"'gestione-social':\s*\[(.*?)\]", rt, re.S)
    gs_extra = re.findall(r"""['"]([^'"]+)['"]""", m.group(1)) if m else []
    services = re.findall(r"\{ slug: '([a-z-]+)', label:", rt)
    noindex = set(re.findall(r"'(/[a-z0-9-]+)'", re.search(r'SERVICE_CITY_NOINDEX = new Set<string>\(\[(.*?)\]\)', rt, re.S).group(1)))
    p = {'/', '/servizi', '/chi-siamo', '/dove-lavoriamo', '/clienti', '/contatti', '/blog', '/privacy'}
    for s in services:
        p.add('/' + s)
        for c in cities + (gs_extra if s == 'gestione-social' else []):
            p.add(f'/{s}-{slugify(c)}')
    for c in cities + extra:
        p.add('/agenzia-comunicazione-' + slugify(c))
    for a in re.findall(r"\{ slug: '([a-z0-9-]+)', name: '", rt):
        p.add('/autori/' + a)
    for s in re.findall(r"slug: '([^']+)'", read('src/data/blogSeed.ts')):
        p.add('/blog/' + s)
    const = read('src/constants.ts'); other = read('src/data/otherClients.ts')
    for i in re.findall(r'\bid:\s*"([a-z0-9-]+)"', const) + re.findall(r"\bid:\s*'([a-z0-9-]+)'", other) + re.findall(r"^  '([a-z0-9-]+)': \{", other, re.M):
        p.add('/cliente/' + i)
    for n in re.findall(r"item\('([^']+)'", other):
        p.add('/cliente/' + slugify(n))
    for i in re.findall(r"\bid:\s*'([a-z0-9-]+)'", read('src/data/caseStudies.ts')):
        p.add('/casi-studio/' + i)
    return p, noindex

def shingles(t, n=6):
    w = re.findall(r'\w+', t.lower()); return {' '.join(w[i:i+n]) for i in range(len(w) - n)}

def parse(path):
    t = read(path); _, fm, body = t.split('---\n', 2)
    def f(k):
        m = re.search(r'^' + k + r': "?(.*?)"?$', fm, re.M); return m.group(1) if m else None
    return fm, body, f

def articoli():
    s = read('src/data/blogSeed.ts')
    return dict(re.findall(r"slug: '([^']+)'.*?content: `(.*?)`,\n", s, re.S))

def controlla(files):
    paths, noindex = routes(); posts = articoli(); ok = True
    bozze = {os.path.basename(b): parse(b)[1] for b in glob.glob(BOZZE + '*.md')}
    for f in files:
        fm, body, g = parse(f); errs = []
        for l in sorted(set(re.findall(r'\]\((/[^)?#\s]*)', body))):
            if l.startswith('/blog/') and l.count('/') > 2: 
                if not os.path.exists(R + 'public' + l) and not os.path.exists(R + 'tools/blog-images/specs/' + l.split('/')[2] + '.cjs'): errs.append('immagine? ' + l)
                continue
            if l not in paths: errs.append('link inesistente ' + l)
            if l in noindex: errs.append('link a pagina noindex ' + l)
        st, sd = g('seoTitle') or '', g('seoDescription') or ''
        if len(st) > 60: errs.append(f'seoTitle {len(st)}')
        if not 140 <= len(sd) <= 155: errs.append(f'seoDescription {len(sd)}')
        h2 = len(re.findall(r'^## ', body, re.M))
        if not 5 <= h2 <= 8: errs.append(f'sezioni ## {h2}')
        ct = len(re.findall(r'\]\(/contatti[)?]', body))
        if ct < 2: errs.append(f'link contatti {ct}')
        if re.search(r'€|\d\s?euro\b', body): errs.append('prezzo (€/euro)')
        if re.search(r'(?i)alcuni mesi|almeno tre mesi|primi mesi|4-6 mesi', body): errs.append('frase vietata sui tempi')
        N = shingles(body); sims = []
        for k, v in list(posts.items()) + [(k, v) for k, v in bozze.items() if k != os.path.basename(f)]:
            V = shingles(v)
            if N and V: sims.append((round(len(N & V) / min(len(N), len(V)) * 100, 1), k))
        top = sorted(sims)[-2:]
        if top and top[-1][0] >= 5: errs.append(f'somiglianza {top[-1]}')
        print(os.path.basename(f), 'OK' if not errs else 'ERRORI: ' + '; '.join(errs), f'| title {len(st)} desc {len(sd)} h2 {h2} contatti {ct} | somiglianza max {top[-1] if top else "-"}')
        ok = ok and not errs
    return ok

SKIP = {'pubblicare', 'parola chiave', 'aggancio locale', 'servizio', 'città', 'clienti', 'fonti', 'tipo', 'brief',
        'distinto da', 'link interni', 'link', 'immagini', 'nota', 'da ricontrollare', 'serie', 'piano', 'regola prezzi',
        'richiesta', 'fonte dei numeri', 'attenzione', 'verificato il 30/11'}

def q(v): return "'" + v.replace('\\', '\\\\').replace("'", "\\'") + "'"

def pubblica(date, slugs):
    s = read('src/data/blogSeed.ts')
    for slug in slugs:
        fm, body, g = parse(BOZZE + slug + '.md')
        assert f"slug: '{slug}'" not in s, 'già pubblicato: ' + slug
        tags = re.search(r'^tags: \[(.*)\]$', fm, re.M).group(1).split(',')
        e = ['  {', f"    slug: {q(slug)},", f"    title: {q(g('title'))},", f"    excerpt: {q(g('excerpt'))},",
             f"    category: {q(g('category'))},", '    tags: [' + ', '.join(q(t.strip()) for t in tags) + '],',
             f"    author: {q(g('author'))},", f"    date: '{date}',", f"    cover: '/blog/{slug}/cover.jpg',",
             f"    coverAlt: {q(g('coverAlt'))},", '    published: true,', f"    seoTitle: {q(g('seoTitle'))},",
             f"    seoDescription: {q(g('seoDescription'))},",
             '    content: `' + body.strip().replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${') + '`,', '  },']
        i = s.rstrip().rfind('];')
        s = s[:i] + '\n'.join(e) + '\n' + s[i:]
        print('pubblicato', slug, date)
    open(SEED, 'w', encoding='utf-8').write(s)

if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'controlla': sys.exit(0 if controlla(sys.argv[2:] or glob.glob(BOZZE + '*.md')) else 1)
    if cmd == 'pubblica': pubblica(sys.argv[2], sys.argv[3:])
