# -*- coding: utf-8 -*-
import json, importlib.util, re

def load(path, name):
    spec = importlib.util.spec_from_file_location(name, path)
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m); return m

p1 = load('/home/sandbox/english/gen/a2_part1.py', 'p1')
p2 = load('/home/sandbox/english/gen/a2_part2.py', 'p2')
UNITS = p1.UNITS + p2.UNITS2

def pick_type_item(items):
    for it in items:
        en = it[0]
        if re.fullmatch(r"[A-Za-z']{3,}", en) and en.lower() not in ('the','and'):
            return it
    return items[0]

def build_lesson(le):
    steps = []
    items = le['vocab']
    steps.append({'t':'vocab','title':'كلمات جديدة','items':[{'en':e,'ar':a,'ex':x,'exAr':xa} for (e,a,x,xa) in items]})
    g = le['gram']
    steps.append({'t':'grammar','title':g[0],'html':g[1]})
    d = le['dia']
    steps.append({'t':'dialogue','title':d[0],'lines':[{'s':s,'en':en,'ar':ar} for (s,en,ar) in d[1]]})
    for (q, opts, ans) in le['choice']:
        steps.append({'t':'choice','q':q,'options':opts,'answer':ans})
    ti = pick_type_item(items)
    steps.append({'t':'type','q':'اكتب الكلمة بالإنجليزي: ' + ti[1],'qar':ti[2],'answers':[ti[0], ti[0].lower()],'hint':'كلمة واحدة'})
    oi = items[1] if len(items) > 1 else items[0]
    sent = re.sub(r"[.!?]$", "", oi[2]).strip()
    words = sent.split()
    if len(words) >= 4:
        steps.append({'t':'order','q':'رتّب الكلمة عشان تكوّن جملة','qar':oi[3],'words':words,'answer':sent})
    li = items[0]; li2 = items[2] if len(items) > 2 else items[0]; li3 = items[3] if len(items) > 3 else items[1]
    steps.append({'t':'listen','q':'اسمع الجملة واختار اللي سمعته','audio':li[2],'options':[li[2], li2[2], li3[2]],'answer':0,'explain':li[2] + ' — ' + li[3]})
    steps.append({'t':'match','pairs':[[items[i][0], items[i][1]] for i in range(min(4, len(items)))]})
    return {'id': le['id'], 'title': le['title'], 'sub': le.get('sub',''), 'steps': steps}

units = []
for u in UNITS:
    units.append({'id':u['id'],'title':u['title'],'icon':u['icon'],'tip':u['tip'],
                  'lessons':[build_lesson(l) for l in u['lessons']]})

data = {'id':'a2','code':'A2','title':'أساسي','desc':'الماضي والمستقبل، السفر، الشغل، والحياة اليومية','ready':True,'units':units}
dj = json.dumps(data, ensure_ascii=False)
js = ("/* A2 level content */\n(function(){\n"
      "  var C = window.CURRICULUM; if (!C || !C.levels) return;\n"
      "  var a2 = null; for (var i=0;i<C.levels.length;i++){ if (C.levels[i].id==='a2') a2 = C.levels[i]; }\n"
      "  var d = " + dj + ";\n"
      "  if (!a2) { C.levels.push(d); return; }\n"
      "  a2.ready = true; a2.title = d.title; a2.desc = d.desc; a2.units = d.units;\n"
      "})();\n")
open('/home/sandbox/english/assets/data-a2.js','w').write(js)

n_lessons = sum(len(u['lessons']) for u in units)
n_steps = sum(len(l['steps']) for u in units for l in u['lessons'])
n_ex = sum(1 for u in units for l in u['lessons'] for s in l['steps'] if s['t'] in ('choice','listen','type','order','match'))
n_words = sum(len(s['items']) for u in units for l in u['lessons'] for s in l['steps'] if s['t']=='vocab')
print('units', len(units), 'lessons', n_lessons, 'steps', n_steps, 'exercises', n_ex, 'words', n_words)
bad = []
for u in units:
    for l in u['lessons']:
        for s in l['steps']:
            if s['t'] in ('choice','listen'):
                if not (0 <= s['answer'] < len(s['options'])): bad.append((l['id'], s['t'], 'answer'))
                if len(set(s['options'])) != len(s['options']): bad.append((l['id'], s['t'], 'dup-options'))
            if s['t']=='type' and not s['answers']: bad.append((l['id'],'type','no-answer'))
            if s['t']=='order' and len(s['words'])!=len(s['answer'].split()): bad.append((l['id'],'order','words-mismatch'))
            if s['t']=='match' and len(s['pairs'])<3: bad.append((l['id'],'match','few-pairs'))
print('validation issues:', bad[:10], 'count', len(bad))
