import openpyxl, json
from collections import defaultdict

path = r'c:\Users\marco\OneDrive\Documents\GitHub\juscash\docs\testetécnico\Dados de Funil e Campanhas v2.xlsx'
wb = openpyxl.load_workbook(path, data_only=True)
ws = wb['Dados Campanhas']

MES_PT = {'Jan':'Jan','Feb':'Fev','Mar':'Mar','Apr':'Abr','May':'Mai','Jun':'Jun','Jul':'Jul','Aug':'Ago','Sep':'Set','Oct':'Out','Nov':'Nov','Dec':'Dez'}
MESES_ORDER = ['Jan/26','Fev/26','Mar/26','Abr/26']

rows = []
for row in ws.iter_rows(min_row=2, values_only=True):
    mes_raw, status, plat, camp, impressoes, cpc, cliques, leads, cpl_val, mqls, cpmql, pctMql, custo = row
    if mes_raw is None:
        continue
    en = mes_raw.strftime('%b')
    ano = mes_raw.strftime('%y')
    mes = f"{MES_PT[en]}/{ano}"
    plat_norm = 'Meta Ads' if 'Facebook' in str(plat) or 'Meta' in str(plat) else 'Google Ads'
    rows.append({
        'mes': mes, 'plataforma': plat_norm, 'campanha': camp,
        'impressoes': int(impressoes or 0), 'cliques': int(cliques or 0),
        'leads': int(leads or 0), 'mqls': int(mqls or 0),
        'custo': round(float(custo or 0), 2),
        'cpc': round(float(cpc or 0), 2),
        'cpl': round(float(cpl_val or 0), 2),
        'cpMql': round(float(cpmql or 0), 2),
        'pctMql': round(float(pctMql or 0) * 100, 1),
    })

# CAMP_BY_MES — sorted by MESES_ORDER
camp_by_mes = defaultdict(lambda: defaultdict(lambda: {'custo':0.0,'leads':0,'mqls':0,'cliques':0,'impressoes':0}))
for r in rows:
    d = camp_by_mes[r['mes']][r['plataforma']]
    d['custo']      += r['custo']
    d['leads']      += r['leads']
    d['mqls']       += r['mqls']
    d['cliques']    += r['cliques']
    d['impressoes'] += r['impressoes']
for mes in camp_by_mes:
    for plat in camp_by_mes[mes]:
        camp_by_mes[mes][plat]['custo'] = round(camp_by_mes[mes][plat]['custo'], 2)

ordered_cbm = {}
for m in MESES_ORDER:
    if m in camp_by_mes:
        ordered_cbm[m] = dict(camp_by_mes[m])

# Compact JSON for embedding
campanhas_js = json.dumps(rows, ensure_ascii=False, separators=(',',':'))
cbm_js = json.dumps(ordered_cbm, ensure_ascii=False, separators=(',',':'))

print('CAMPANHAS_JS:')
print(campanhas_js)
print('\nCAMP_BY_MES_JS:')
print(cbm_js)
