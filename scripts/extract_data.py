import openpyxl
import json
import re
import os

XLSX = os.path.join(os.path.dirname(__file__), '..', 'Pokemon Heart & Soul Documentation - LIVE.xlsx')
OUT = os.path.join(os.path.dirname(__file__), '..', 'src', 'data')
os.makedirs(OUT, exist_ok=True)

wb = openpyxl.load_workbook(XLSX, data_only=True)

def slugify(name):
    if not name:
        return ''
    return re.sub(r'[^a-z0-9]+', '-', str(name).lower().strip()).strip('-')

def write_js(filename, varname, data):
    path = os.path.join(OUT, filename)
    with open(path, 'w') as f:
        f.write(f'export const {varname} = {json.dumps(data, ensure_ascii=False, indent=2)};\n')
    print(f'  wrote {filename} ({len(data)} entries)')

def val(cell):
    v = cell
    if v is None:
        return None
    if isinstance(v, float) and v == int(v):
        return int(v)
    return v

def parse_encounter_cell(text):
    if not text:
        return []
    results = []
    for line in str(text).strip().split('\n'):
        line = line.strip()
        if not line:
            continue
        m = re.match(r'^(.+?)\s*[—–-]\s*(\d+)%\s*\(Lv\.?\s*(\d+)(?:\s*-\s*(\d+))?\)', line)
        if m:
            results.append({
                'species': m.group(1).strip(),
                'rate': int(m.group(2)),
                'levelMin': int(m.group(3)),
                'levelMax': int(m.group(4)) if m.group(4) else int(m.group(3)),
            })
        elif line:
            m2 = re.match(r'^(.+?)\s*[—–-]\s*(\d+)%', line)
            if m2:
                results.append({
                    'species': m2.group(1).strip(),
                    'rate': int(m2.group(2)),
                    'levelMin': None,
                    'levelMax': None,
                })
    return results

def parse_trainer_pokemon(text):
    if not text:
        return None
    lines = str(text).strip().split('\n')
    if len(lines) < 2:
        return None
    species = lines[0].strip()
    level = None
    item = None
    moves = []
    for line in lines[1:]:
        line = line.strip()
        lm = re.match(r'Lv\.?\s*(\d+)', line)
        if lm:
            level = int(lm.group(1))
            continue
        im = re.match(r'Item:\s*(.+)', line)
        if im:
            item = im.group(1).strip()
            if item == 'None':
                item = None
            continue
        if line.startswith('- '):
            moves.append(line[2:].strip())
        elif line.startswith('-'):
            moves.append(line[1:].strip())
    return {
        'species': species,
        'level': level,
        'item': item,
        'moves': moves,
    }

def parse_learnset_moves(text):
    if not text:
        return []
    results = []
    for line in str(text).strip().split('\n'):
        line = line.strip()
        m = re.match(r'Lv\.?\s*(\d+)\s+(.+)', line)
        if m:
            results.append({'level': int(m.group(1)), 'move': m.group(2).strip()})
        elif line:
            results.append({'move': line.strip()})
    return results

def parse_simple_list(text):
    if not text:
        return []
    return [m.strip() for m in str(text).strip().split('\n') if m.strip()]

print('Extracting Species Info...')
ws = wb['Species Info']
species = []
for r in range(4, ws.max_row + 1):
    name = ws.cell(r, 1).value
    if not name:
        continue
    s = {
        'name': str(name).strip(),
        'slug': slugify(name),
        'dexOrder': val(ws.cell(r, 2).value),
        'bst': val(ws.cell(r, 3).value),
        'hp': val(ws.cell(r, 4).value),
        'attack': val(ws.cell(r, 5).value),
        'defense': val(ws.cell(r, 6).value),
        'spAtk': val(ws.cell(r, 7).value),
        'spDef': val(ws.cell(r, 8).value),
        'speed': val(ws.cell(r, 9).value),
        'type1': val(ws.cell(r, 10).value),
        'type2': val(ws.cell(r, 11).value),
        'catchRate': val(ws.cell(r, 12).value),
        'expYield': val(ws.cell(r, 13).value),
        'evHp': val(ws.cell(r, 14).value),
        'evAtk': val(ws.cell(r, 15).value),
        'evDef': val(ws.cell(r, 16).value),
        'evSpe': val(ws.cell(r, 17).value),
        'evSpA': val(ws.cell(r, 18).value),
        'evSpD': val(ws.cell(r, 19).value),
        'itemCommon': val(ws.cell(r, 20).value),
        'itemRare': val(ws.cell(r, 21).value),
        'gender': val(ws.cell(r, 22).value),
        'eggCycles': val(ws.cell(r, 23).value),
        'growthRate': val(ws.cell(r, 24).value),
        'eggGroup1': val(ws.cell(r, 25).value),
        'eggGroup2': val(ws.cell(r, 26).value),
        'ability1': val(ws.cell(r, 28).value),
        'ability2': val(ws.cell(r, 29).value),
    }
    if s['itemCommon'] == 'None':
        s['itemCommon'] = None
    if s['itemRare'] == 'None':
        s['itemRare'] = None
    if s['ability2'] == 'None':
        s['ability2'] = None
    species.append(s)

species.sort(key=lambda s: (s['dexOrder'] or 9999))
write_js('species.js', 'species', species)

print('Extracting Moves...')
ws = wb['Moves']
moves = []
for r in range(4, ws.max_row + 1):
    name = ws.cell(r, 1).value
    if not name or str(name).strip() == 'None':
        continue
    moves.append({
        'name': str(name).strip(),
        'slug': slugify(name),
        'effect': val(ws.cell(r, 2).value),
        'power': val(ws.cell(r, 3).value),
        'type': val(ws.cell(r, 4).value),
        'accuracy': val(ws.cell(r, 5).value),
        'pp': val(ws.cell(r, 6).value),
        'secondaryChance': val(ws.cell(r, 7).value),
        'target': val(ws.cell(r, 8).value),
        'priority': val(ws.cell(r, 9).value),
        'category': val(ws.cell(r, 10).value),
        'flags': val(ws.cell(r, 11).value),
    })
write_js('moves.js', 'moves', moves)

print('Extracting Learnsets...')
ws = wb['Learnsets']
learnsets = []
for r in range(4, ws.max_row + 1):
    name = ws.cell(r, 1).value
    if not name:
        continue
    learnsets.append({
        'pokemon': str(name).strip(),
        'slug': slugify(name),
        'levelUp': parse_learnset_moves(ws.cell(r, 2).value),
        'tmHm': parse_simple_list(ws.cell(r, 3).value),
        'tutor': parse_simple_list(ws.cell(r, 4).value),
        'egg': parse_simple_list(ws.cell(r, 5).value),
    })
write_js('learnsets.js', 'learnsets', learnsets)

print('Extracting Wild Encounters...')
ws = wb['Wild Encounters']
encounters = []
methods = ['land', 'rockSmash', 'surf', 'oldRod', 'goodRod', 'superRod']
for r in range(4, ws.max_row + 1):
    loc = ws.cell(r, 1).value
    time_val = ws.cell(r, 2).value
    if not loc and not time_val:
        continue
    if loc:
        loc = str(loc).strip()
    if time_val:
        time_val = str(time_val).strip()
    entry = {
        'location': loc,
        'slug': slugify(loc) if loc else None,
        'time': time_val,
    }
    for i, method in enumerate(methods):
        cell_val = ws.cell(r, 3 + i).value
        entry[method] = parse_encounter_cell(cell_val)
    if any(entry[m] for m in methods):
        encounters.append(entry)
write_js('wildEncounters.js', 'wildEncounters', encounters)

print('Extracting Items...')
ws = wb['Items, TMs, HMs']
items = []
for r in range(5, ws.max_row + 1):
    name = ws.cell(r, 1).value
    if not name:
        continue
    common_species = ws.cell(r, 5).value
    rare_species = ws.cell(r, 6).value
    items.append({
        'name': str(name).strip(),
        'slug': slugify(name),
        'type': val(ws.cell(r, 2).value),
        'move': val(ws.cell(r, 3).value),
        'locations': val(ws.cell(r, 4).value),
        'wildCommon': [s.strip() for s in str(common_species).split(';') if s.strip()] if common_species else [],
        'wildRare': [s.strip() for s in str(rare_species).split(';') if s.strip()] if rare_species else [],
        'notes': val(ws.cell(r, 7).value),
    })
write_js('items.js', 'items', items)

print('Extracting Trainer Teams...')
ws = wb['Trainer Teams']
trainers = []
for r in range(4, ws.max_row + 1):
    trainer_type = ws.cell(r, 1).value
    trainer_name = ws.cell(r, 2).value
    if not trainer_name:
        continue
    pokemon = []
    for c in range(3, 9):
        p = parse_trainer_pokemon(ws.cell(r, c).value)
        if p:
            pokemon.append(p)
    trainers.append({
        'type': str(trainer_type).strip() if trainer_type else None,
        'name': str(trainer_name).strip(),
        'slug': slugify(trainer_name),
        'pokemon': pokemon,
    })
write_js('trainerTeams.js', 'trainerTeams', trainers)

print('Extracting Static/Gift/Trade Pokemon...')
ws = wb['Static, Gift, Trade Pokemon']
static_pokemon = []
for r in range(4, ws.max_row + 1):
    species_name = ws.cell(r, 3).value
    if not species_name:
        continue
    static_pokemon.append({
        'category': val(ws.cell(r, 1).value),
        'subcategory': val(ws.cell(r, 2).value),
        'species': str(species_name).strip(),
        'level': val(ws.cell(r, 4).value),
        'tradeFor': val(ws.cell(r, 5).value),
        'nickname': val(ws.cell(r, 6).value),
        'location': val(ws.cell(r, 7).value),
        'shinyLocked': val(ws.cell(r, 8).value),
        'runToReset': val(ws.cell(r, 9).value),
        'notes': val(ws.cell(r, 10).value),
        'oddEggCodes': val(ws.cell(r, 11).value),
    })
write_js('staticPokemon.js', 'staticPokemon', static_pokemon)

print('Extracting Evolutions...')
ws = wb['Evolutions, Breeding']
evolutions = []
breeding = []
for r in range(4, ws.max_row + 1):
    from_species = ws.cell(r, 1).value
    if from_species:
        evolutions.append({
            'from': str(from_species).strip(),
            'to': str(ws.cell(r, 2).value).strip() if ws.cell(r, 2).value else None,
            'method': val(ws.cell(r, 3).value),
            'requirement': val(ws.cell(r, 4).value),
            'extraConditions': val(ws.cell(r, 5).value),
        })
    baby = ws.cell(r, 7).value
    if baby:
        breeding.append({
            'baby': str(baby).strip(),
            'parents': val(ws.cell(r, 8).value),
            'requirement': val(ws.cell(r, 9).value),
            'notes': val(ws.cell(r, 10).value),
        })
write_js('evolutions.js', 'evolutions', evolutions)
write_js('breeding.js', 'breeding', breeding)

print('Extracting FAQ...')
ws = wb['FAQ']
faq = []
for r in range(4, ws.max_row + 1):
    q = ws.cell(r, 2).value
    if not q:
        continue
    faq.append({
        'type': val(ws.cell(r, 1).value),
        'question': str(q).strip(),
        'answer': val(ws.cell(r, 3).value),
        'detailedAnswer': val(ws.cell(r, 4).value),
    })
write_js('faq.js', 'faq', faq)

print('Extracting Move Tutors...')
ws = wb['Move Tutors']
tutors = []
for r in range(4, ws.max_row + 1):
    name = ws.cell(r, 1).value
    if not name:
        continue
    tutors.append({
        'move': str(name).strip(),
        'location': val(ws.cell(r, 2).value),
        'cost': val(ws.cell(r, 3).value),
    })
write_js('moveTutors.js', 'moveTutors', tutors)

print('Extracting Berries...')
ws = wb['Berries']
berries = []
for r in range(4, ws.max_row + 1):
    name = ws.cell(r, 1).value
    if not name:
        continue
    berries.append({
        'name': str(name).strip(),
        'function': val(ws.cell(r, 2).value),
        'location': val(ws.cell(r, 3).value),
        'ball': val(ws.cell(r, 4).value),
        'ballEffectiveness': val(ws.cell(r, 5).value),
    })
write_js('berries.js', 'berries', berries)

print('Extracting Completion Requirements...')
ws = wb['Completion Requirements']
completion = []
for r in range(4, ws.max_row + 1):
    cat = ws.cell(r, 1).value
    if not cat:
        continue
    completion.append({
        'category': str(cat).strip(),
        'subcategory': val(ws.cell(r, 2).value),
        'requirement': val(ws.cell(r, 3).value),
    })
write_js('completion.js', 'completion', completion)

print('Extracting Gym Leader Rematches...')
ws = wb['Gym Leader Rematches']
rematches = []
for r in range(4, ws.max_row + 1):
    leader = ws.cell(r, 1).value
    if not leader:
        continue
    rematches.append({
        'leader': str(leader).strip(),
        'location': val(ws.cell(r, 2).value),
        'when': val(ws.cell(r, 3).value),
    })
write_js('gymRematches.js', 'gymRematches', rematches)

print('Extracting Credits...')
ws = wb['Credits']
credits_data = []
for r in range(4, ws.max_row + 1):
    role = ws.cell(r, 1).value
    if not role:
        continue
    names_raw = ws.cell(r, 2).value
    names = [n.strip() for n in str(names_raw).split('\n') if n.strip()] if names_raw else []
    credits_data.append({
        'role': str(role).strip(),
        'names': names,
    })
write_js('credits.js', 'credits', credits_data)

print('Extracting Walkthrough...')
ws = wb['Walkthrough']

toc = []
for r in range(7, 200):
    v = ws.cell(r, 1).value
    if not v:
        continue
    s = str(v).strip()
    if s == 'Table of Contents' or s.startswith('Note:'):
        continue
    if len(s) > 100:
        break
    toc.append(s)

def normalize_title(t):
    return re.sub(r'[^a-z0-9]', '', t.lower())

toc_norm = {normalize_title(t): t for t in toc}

def is_section_title(text, row_num):
    if not text or len(text) > 80 or text.startswith('  '):
        return False
    norm = normalize_title(text)
    if norm in toc_norm:
        return True
    for tn in toc_norm:
        if norm and tn and (norm in tn or tn in norm) and abs(len(norm) - len(tn)) < 8:
            return True
    return False

def row_has_encounter_data(row_num):
    for c in range(2, 8):
        v = ws.cell(row_num, c).value
        if v and re.search(r'\d+%', str(v)):
            return True
    return False

def row_has_trainer_data(row_num):
    v = ws.cell(row_num, 2).value
    if v and 'Lv.' in str(v) and '\n' in str(v):
        return True
    return False

sections = []
current_section = None
r = 196
while r <= ws.max_row:
    v1 = ws.cell(r, 1).value
    if v1 is None:
        r += 1
        continue
    s = str(v1).strip()
    if not s:
        r += 1
        continue

    if s in ('Encounter List', 'Encounter List '):
        r += 1
        while r <= ws.max_row:
            if ws.cell(r, 1).value is None:
                break
            if not row_has_encounter_data(r):
                break
            label = str(ws.cell(r, 1).value).strip() if ws.cell(r, 1).value else ''
            row_enc = {'label': label}
            enc_method_names = ['land', 'rockSmash', 'surf', 'oldRod', 'goodRod', 'superRod']
            for ci, mn in enumerate(enc_method_names):
                cell_val = ws.cell(r, 2 + ci).value
                row_enc[mn] = parse_encounter_cell(cell_val)
            if current_section:
                current_section['encounters'].append(row_enc)
            r += 1
        continue

    if row_has_encounter_data(r):
        label = s
        row_enc = {'label': label}
        enc_method_names = ['land', 'rockSmash', 'surf', 'oldRod', 'goodRod', 'superRod']
        for ci, mn in enumerate(enc_method_names):
            cell_val = ws.cell(r, 2 + ci).value
            row_enc[mn] = parse_encounter_cell(cell_val)
        if current_section:
            current_section['encounters'].append(row_enc)
        r += 1
        continue

    if row_has_trainer_data(r):
        label = s
        poke_list = []
        for c in range(2, 8):
            p = parse_trainer_pokemon(ws.cell(r, c).value)
            if p:
                poke_list.append(p)
        if current_section and poke_list:
            current_section['battles'].append({
                'label': label,
                'pokemon': poke_list,
            })
        r += 1
        continue

    if is_section_title(s, r):
        if current_section:
            sections.append(current_section)
        current_section = {
            'title': s,
            'slug': slugify(s),
            'paragraphs': [],
            'encounters': [],
            'battles': [],
        }
        r += 1
        continue

    if current_section:
        current_section['paragraphs'].append(s.strip())
    r += 1

if current_section:
    sections.append(current_section)

walkthrough_data = {'toc': toc, 'sections': sections}
path = os.path.join(OUT, 'walkthrough.js')
with open(path, 'w') as f:
    f.write(f'export const walkthrough = {json.dumps(walkthrough_data, ensure_ascii=False, indent=2)};\n')
print(f'  wrote walkthrough.js ({len(sections)} sections)')

print('Generating crosslinks...')
all_species_names = [(s['name'], s['slug'], 'species') for s in species]
all_move_names = [(m['name'], m['slug'], 'moves') for m in moves]
all_item_names = [(i['name'], i['slug'], 'items') for i in items]
all_entities = all_species_names + all_move_names + all_item_names
all_entities.sort(key=lambda e: -len(e[0]))

crosslinks = {
    'entities': [{'name': e[0], 'slug': e[1], 'type': e[2]} for e in all_entities],
    'speciesMap': {s['name'].lower(): s['slug'] for s in species},
    'movesMap': {m['name'].lower(): m['slug'] for m in moves},
    'itemsMap': {i['name'].lower(): i['slug'] for i in items},
}
path = os.path.join(OUT, 'crosslinks.js')
with open(path, 'w') as f:
    f.write(f'export const crosslinks = {json.dumps(crosslinks, ensure_ascii=False)};\n')
print(f'  wrote crosslinks.js ({len(all_entities)} entities)')

print('Done!')
