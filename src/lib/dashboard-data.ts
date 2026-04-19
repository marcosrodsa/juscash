export type Funil = { leads: number; mqls: number; processos: number; propostas: number; ganhos: number };

export const FUNIL_AGG: Record<string, Funil> = {
  "all|all":          { leads:8630,mqls:5040,processos:4063,propostas:1010,ganhos:380 },
  "Jan/26|all":       { leads:2077,mqls:1355,processos:1181,propostas:257,ganhos:96  },
  "Fev/26|all":       { leads:2434,mqls:1554,processos:1264,propostas:332,ganhos:160 },
  "Mar/26|all":       { leads:3617,mqls:1922,processos:1517,propostas:414,ganhos:124 },
  "Abr/26|all":       { leads:502, mqls:209, processos:101, propostas:7,  ganhos:0   },
  "all|Google Ads":   { leads:1462,mqls:801, processos:631, propostas:122,ganhos:21  },
  "all|Meta Ads":     { leads:3784,mqls:1341,processos:488, propostas:117,ganhos:36  },
  "Jan/26|Google Ads":{ leads:262, mqls:203, processos:182, propostas:39, ganhos:6   },
  "Jan/26|Meta Ads":  { leads:926, mqls:399, processos:186, propostas:48, ganhos:23  },
  "Fev/26|Google Ads":{ leads:380, mqls:234, processos:171, propostas:35, ganhos:8   },
  "Fev/26|Meta Ads":  { leads:953, mqls:363, processos:160, propostas:30, ganhos:7   },
  "Mar/26|Google Ads":{ leads:727, mqls:323, processos:250, propostas:47, ganhos:7   },
  "Mar/26|Meta Ads":  { leads:1584,mqls:475, processos:129, propostas:39, ganhos:6   },
  "Abr/26|Google Ads":{ leads:93,  mqls:41,  processos:28,  propostas:1,  ganhos:0   },
  "Abr/26|Meta Ads":  { leads:321, mqls:104, processos:13,  propostas:0,  ganhos:0   },
};

export type Origem = { nome: string; leads: number; mqls: number; processos: number; propostas: number; ganhos: number };

export type CanalCRM = {
  nome: string; leads: number;
  pctAdvogado: number; pctProcesso: number; pctProposta: number; pctGanho: number;
};
export const CANAIS_CRM: CanalCRM[] = [
  { nome:"Busca Paga (Meta+Google)", leads:5246, pctAdvogado:40.8, pctProcesso:21.3, pctProposta:4.6,  pctGanho:1.09 },
  { nome:"Contato Direto",           leads:865,  pctAdvogado:92.0, pctProcesso:100,  pctProposta:32.0, pctGanho:13.29},
  { nome:"Recompra",                 leads:351,  pctAdvogado:93.2, pctProcesso:100,  pctProposta:41.9, pctGanho:24.50},
  { nome:"Contato reativo de lead",  leads:385,  pctAdvogado:79.7, pctProcesso:100,  pctProposta:17.1, pctGanho:5.45 },
  { nome:"Contato ativo",            leads:372,  pctAdvogado:90.3, pctProcesso:93.3, pctProposta:15.1, pctGanho:3.49 },
  { nome:"Busca Orgânica",           leads:300,  pctAdvogado:58.7, pctProcesso:41.7, pctProposta:9.3,  pctGanho:4.00 },
  { nome:"Reanálise Proativa",       leads:392,  pctAdvogado:99.7, pctProcesso:100,  pctProposta:12.2, pctGanho:1.28 },
  { nome:"Outros",                   leads:719,  pctAdvogado:78.5, pctProcesso:84.7, pctProposta:31.1, pctGanho:9.87 },
];

export const ORIGENS_AGG: Record<string, Origem[]> = {
  "all|all": [
    { nome:"Busca Paga",             leads:5246,mqls:2142,processos:1119,propostas:239,ganhos:57  },
    { nome:"Contato Direto",         leads:865, mqls:796, processos:865, propostas:277,ganhos:115 },
    { nome:"Outros",                 leads:719, mqls:565, processos:479, propostas:149,ganhos:71  },
    { nome:"Reanálise Proativa",     leads:392, mqls:391, processos:392, propostas:48, ganhos:5   },
    { nome:"Contato reativo de lead",leads:385, mqls:307, processos:385, propostas:66, ganhos:21  },
    { nome:"Contato ativo",          leads:372, mqls:336, processos:347, propostas:56, ganhos:13  },
    { nome:"Recompra",               leads:351, mqls:327, processos:351, propostas:147,ganhos:86  },
    { nome:"Busca Orgânica",         leads:300, mqls:176, processos:125, propostas:28, ganhos:12  },
  ],
  "Jan/26|all": [
    { nome:"Busca Paga",             leads:1188,mqls:602,processos:368,propostas:87,ganhos:29 },
    { nome:"Contato reativo de lead",leads:302, mqls:225,processos:302,propostas:47,ganhos:14 },
    { nome:"Outros",                 leads:167, mqls:138,processos:133,propostas:37,ganhos:18 },
    { nome:"Reanálise Proativa",     leads:133, mqls:133,processos:133,propostas:19,ganhos:2  },
    { nome:"Contato ativo",          leads:127, mqls:125,processos:119,propostas:18,ganhos:5  },
    { nome:"Recompra",               leads:95,  mqls:95, processos:95, propostas:38,ganhos:22 },
    { nome:"Busca Orgânica",         leads:65,  mqls:37, processos:31, propostas:11,ganhos:6  },
  ],
  "Fev/26|all": [
    { nome:"Busca Paga",             leads:1333,mqls:597,processos:331,propostas:65,ganhos:15 },
    { nome:"Contato Direto",         leads:367, mqls:343,processos:367,propostas:133,ganhos:83},
    { nome:"Outros",                 leads:213, mqls:168,processos:129,propostas:40,ganhos:22 },
    { nome:"Reanálise Proativa",     leads:166, mqls:165,processos:166,propostas:25,ganhos:3  },
    { nome:"Busca Orgânica",         leads:105, mqls:62, processos:28, propostas:5, ganhos:2  },
    { nome:"Contato ativo",          leads:91,  mqls:61, processos:84, propostas:12,ganhos:4  },
    { nome:"Contato reativo de lead",leads:80,  mqls:79, processos:80, propostas:18,ganhos:7  },
    { nome:"Recompra",               leads:79,  mqls:79, processos:79, propostas:34,ganhos:24 },
  ],
  "Mar/26|all": [
    { nome:"Busca Paga",             leads:2311,mqls:798,processos:379,propostas:86,ganhos:13 },
    { nome:"Contato Direto",         leads:481, mqls:436,processos:481,propostas:144,ganhos:32},
    { nome:"Outros",                 leads:311, mqls:241,processos:208,propostas:71,ganhos:31 },
    { nome:"Recompra",               leads:153, mqls:136,processos:153,propostas:70,ganhos:40 },
    { nome:"Contato ativo",          leads:148, mqls:145,processos:141,propostas:26,ganhos:4  },
    { nome:"Busca Orgânica",         leads:117, mqls:70, processos:59, propostas:12,ganhos:4  },
    { nome:"Reanálise Proativa",     leads:93,  mqls:93, processos:93, propostas:4, ganhos:0  },
    { nome:"Contato reativo de lead",leads:3,   mqls:3,  processos:3,  propostas:1, ganhos:0  },
  ],
  "Abr/26|all": [
    { nome:"Busca Paga",             leads:414,mqls:145,processos:41,propostas:1,ganhos:0 },
    { nome:"Outros",                 leads:28, mqls:18, processos:9, propostas:1, ganhos:0 },
    { nome:"Recompra",               leads:24, mqls:17, processos:24,propostas:5,ganhos:0 },
    { nome:"Contato Direto",         leads:17, mqls:17, processos:17,propostas:0,ganhos:0 },
    { nome:"Busca Orgânica",         leads:13, mqls:7,  processos:7, propostas:0,ganhos:0 },
    { nome:"Contato ativo",          leads:6,  mqls:5,  processos:3, propostas:0,ganhos:0 },
  ],
  "all|Google Ads":   [{ nome:"Busca Paga",leads:1462,mqls:801,processos:631,propostas:122,ganhos:21 }],
  "all|Meta Ads":     [{ nome:"Busca Paga",leads:3784,mqls:1341,processos:488,propostas:117,ganhos:36 }],
  "Jan/26|Google Ads":[{ nome:"Busca Paga",leads:262,mqls:203,processos:182,propostas:39,ganhos:6  }],
  "Jan/26|Meta Ads":  [{ nome:"Busca Paga",leads:926,mqls:399,processos:186,propostas:48,ganhos:23 }],
  "Fev/26|Google Ads":[{ nome:"Busca Paga",leads:380,mqls:234,processos:171,propostas:35,ganhos:8  }],
  "Fev/26|Meta Ads":  [{ nome:"Busca Paga",leads:953,mqls:363,processos:160,propostas:30,ganhos:7  }],
  "Mar/26|Google Ads":[{ nome:"Busca Paga",leads:727,mqls:323,processos:250,propostas:47,ganhos:7  }],
  "Mar/26|Meta Ads":  [{ nome:"Busca Paga",leads:1584,mqls:475,processos:129,propostas:39,ganhos:6 }],
  "Abr/26|Google Ads":[{ nome:"Busca Paga",leads:93,mqls:41,processos:28,propostas:1,ganhos:0  }],
  "Abr/26|Meta Ads":  [{ nome:"Busca Paga",leads:321,mqls:104,processos:13,propostas:0,ganhos:0 }],
};

export type Campanha = {
  mes: string; status: string; plataforma: string; campanha: string;
  impressoes: number; cliques: number; leads: number; mqls: number;
  custo: number; cpc: number; cpl: number; cpMql: number; pctMql: number;
};

export const CAMPANHAS: Campanha[] = [
  { mes:"Jan/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [LeadAd] [Juscash] Rpv",               impressoes:106222,cliques:4954,leads:1032,mqls:312,custo:2901.81,cpc:0.59,cpl:2.81,  cpMql:9.3,  pctMql:30.2 },
  { mes:"Jan/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [LeadAd] [Juscash] Honorarios",         impressoes:34655, cliques:1381,leads:213, mqls:58, custo:1454.68,cpc:1.05,cpl:6.83,  cpMql:25.08,pctMql:27.2 },
  { mes:"Jan/26",status:"Ativo",  plataforma:"Google Ads", campanha:"GA - [Search] [Juscash] Rpv",                impressoes:2073,  cliques:389, leads:128, mqls:25, custo:1033.41,cpc:2.66,cpl:8.07,  cpMql:41.34,pctMql:19.5 },
  { mes:"Jan/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [Conversion] [Juscash] Honorarios",     impressoes:41001, cliques:656, leads:82,  mqls:56, custo:1460.31,cpc:2.23,cpl:17.81, cpMql:26.08,pctMql:68.3 },
  { mes:"Jan/26",status:"Ativo",  plataforma:"Google Ads", campanha:"GA - [Search] [Juscash] Institucional",      impressoes:1575,  cliques:366, leads:80,  mqls:56, custo:1177.29,cpc:3.22,cpl:14.72, cpMql:21.02,pctMql:70.0 },
  { mes:"Jan/26",status:"Ativo",  plataforma:"Google Ads", campanha:"GA - [Search] [Juscash] Honorarios",         impressoes:1236,  cliques:211, leads:65,  mqls:57, custo:1231.96,cpc:5.84,cpl:18.95, cpMql:21.61,pctMql:87.7 },
  { mes:"Jan/26",status:"Pausado",plataforma:"Meta Ads",   campanha:"FA - [Conversion] [Juscash] - Rpv",          impressoes:15753, cliques:679, leads:54,  mqls:4,  custo:560.63, cpc:0.83,cpl:10.38, cpMql:140.16,pctMql:7.4 },
  { mes:"Jan/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [Conversion] [Juscash] - Remarketing",  impressoes:12381, cliques:140, leads:18,  mqls:13, custo:490.85, cpc:3.51,cpl:27.27, cpMql:37.76,pctMql:72.2 },
  { mes:"Jan/26",status:"Pausado",plataforma:"Meta Ads",   campanha:"FA - [Conversion] [Juscash] - Institucional",impressoes:1215,  cliques:20,  leads:1,   mqls:1,  custo:50.13,  cpc:2.51,cpl:50.13, cpMql:50.13,pctMql:100.0},
  // { mes:"Jan/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [Orgânico] / WhatsApp",                impressoes:0,     cliques:0,   leads:11,  mqls:7,  custo:0,      cpc:0,   cpl:0,     cpMql:0,    pctMql:63.6 },
  { mes:"Jan/26",status:"Pausado",plataforma:"Google Ads", campanha:"search-institucional",                      impressoes:0,     cliques:0,   leads:0,   mqls:0,  custo:0,      cpc:0,   cpl:0,     cpMql:0,    pctMql:0    },
  { mes:"Jan/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [Engajamento] [Juscash] Instagram",    impressoes:72228, cliques:115, leads:0,   mqls:0,  custo:289.19, cpc:2.51,cpl:0,     cpMql:0,    pctMql:0    },
  { mes:"Jan/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [Lead WhatsApp] - Institucional",      impressoes:113980,cliques:877, leads:0,   mqls:0,  custo:1605.20,cpc:1.83,cpl:0,     cpMql:0,    pctMql:0    },
  { mes:"Fev/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [LeadAd] [Juscash] Rpv",               impressoes:77761, cliques:3684,leads:774, mqls:239,custo:2019.18,cpc:0.55,cpl:2.61,  cpMql:8.45, pctMql:30.9 },
  { mes:"Fev/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [LeadAd] [Juscash] Honorarios",         impressoes:28902, cliques:1164,leads:178, mqls:40, custo:1224.69,cpc:1.05,cpl:6.88,  cpMql:30.62,pctMql:22.5 },
  { mes:"Fev/26",status:"Ativo",  plataforma:"Google Ads", campanha:"GA - [Search] [Juscash] Rpv",                impressoes:1857,  cliques:367, leads:150, mqls:40, custo:1002.91,cpc:2.73,cpl:6.69,  cpMql:25.07,pctMql:26.7 },
  { mes:"Fev/26",status:"Ativo",  plataforma:"Google Ads", campanha:"GA - [Search] [Juscash] Institucional",      impressoes:1056,  cliques:282, leads:75,  mqls:53, custo:1335.73,cpc:4.74,cpl:17.81, cpMql:25.2, pctMql:70.7 },
  { mes:"Fev/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [Conversion] [Juscash] Honorarios",     impressoes:33797, cliques:568, leads:66,  mqls:31, custo:1462.31,cpc:2.57,cpl:22.16, cpMql:47.17,pctMql:47.0 },
  { mes:"Fev/26",status:"Ativo",  plataforma:"Google Ads", campanha:"GA - [Pmax] [Juscash] Geral",                impressoes:8989,  cliques:505, leads:65,  mqls:16, custo:706.21, cpc:1.4, cpl:10.86, cpMql:44.14,pctMql:24.6 },
  { mes:"Fev/26",status:"Ativo",  plataforma:"Google Ads", campanha:"GA - [Search] [Juscash] Honorarios",         impressoes:774,   cliques:155, leads:51,  mqls:46, custo:1201.5, cpc:7.75,cpl:23.56, cpMql:26.12,pctMql:90.2 },
  { mes:"Fev/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [Conversion] [Juscash] - Remarketing",  impressoes:13100, cliques:145, leads:21,  mqls:19, custo:584.17, cpc:4.03,cpl:27.82, cpMql:30.75,pctMql:90.5 },
  // { mes:"Fev/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [Orgânico] / WhatsApp",                impressoes:0,     cliques:0,   leads:27,  mqls:12, custo:0,      cpc:0,   cpl:0,     cpMql:0,    pctMql:44.4 },
  { mes:"Fev/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [Lead WhatsApp] - Institucional",      impressoes:91276, cliques:740, leads:0,   mqls:0,  custo:1327.24,cpc:1.79,cpl:0,     cpMql:0,    pctMql:0    },
  { mes:"Fev/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"[ENGAJAMENTO] [IG] [VISITANTES]",           impressoes:9548,  cliques:226, leads:0,   mqls:0,  custo:85.61,  cpc:0.38,cpl:0,     cpMql:0,    pctMql:0    },
  { mes:"Mar/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [LeadAd] [Juscash] Rpv",               impressoes:77607, cliques:3456,leads:707, mqls:230,custo:2133.67,cpc:0.62,cpl:3.02,  cpMql:9.28, pctMql:32.5 },
  { mes:"Mar/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [LeadAd] [Juscash] Honorarios",         impressoes:33934, cliques:1269,leads:215, mqls:39, custo:1348.26,cpc:1.06,cpl:6.27,  cpMql:34.57,pctMql:18.1 },
  { mes:"Mar/26",status:"Ativo",  plataforma:"Google Ads", campanha:"GA - [Pmax] [Juscash] Geral",                impressoes:21393, cliques:967, leads:213, mqls:54, custo:1751.57,cpc:1.81,cpl:8.22,  cpMql:32.44,pctMql:25.4 },
  { mes:"Mar/26",status:"Ativo",  plataforma:"Google Ads", campanha:"GA - [Search] [Juscash] Rpv",                impressoes:2798,  cliques:446, leads:148, mqls:42, custo:1667.01,cpc:3.74,cpl:11.26, cpMql:39.69,pctMql:28.4 },
  { mes:"Mar/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [Conversion] [Juscash] Honorarios",     impressoes:61585, cliques:1143,leads:114, mqls:67, custo:2173.61,cpc:1.9, cpl:19.07, cpMql:32.44,pctMql:58.8 },
  { mes:"Mar/26",status:"Ativo",  plataforma:"Google Ads", campanha:"GA - [Search] [Juscash] Institucional",      impressoes:1380,  cliques:408, leads:102, mqls:66, custo:1312.55,cpc:3.22,cpl:12.87, cpMql:19.89,pctMql:64.7 },
  { mes:"Mar/26",status:"Ativo",  plataforma:"Google Ads", campanha:"GA - [Search] [Juscash] Honorarios",         impressoes:975,   cliques:155, leads:68,  mqls:63, custo:2016.26,cpc:13.01,cpl:29.65,cpMql:32.0, pctMql:92.6 },
  { mes:"Mar/26",status:"Pausado",plataforma:"Meta Ads",   campanha:"FA - [Conversion] [Juscash] - Rpv",          impressoes:17768, cliques:668, leads:66,  mqls:6,  custo:750.63, cpc:1.12,cpl:11.37, cpMql:125.11,pctMql:9.1},
  { mes:"Mar/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [Conversion] [Juscash] - Remarketing",  impressoes:14072, cliques:140, leads:19,  mqls:16, custo:649.2,  cpc:4.64,cpl:34.17, cpMql:40.57,pctMql:84.2 },
  // { mes:"Mar/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [Orgânico] / WhatsApp",                impressoes:0,     cliques:0,   leads:24,  mqls:11, custo:0,      cpc:0,   cpl:0,     cpMql:0,    pctMql:45.8 },
  { mes:"Mar/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [Visitas] [Juscash] Instagram",        impressoes:40484, cliques:837, leads:0,   mqls:0,  custo:300.93,  cpc:0.36,cpl:0,     cpMql:0,    pctMql:0    },
  { mes:"Mar/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"[ENGAJAMENTO] [IG] [VISITANTES]",           impressoes:26953, cliques:551, leads:0,   mqls:0,  custo:197.32,  cpc:0.36,cpl:0,     cpMql:0,    pctMql:0    },
  { mes:"Mar/26",status:"Ativo",  plataforma:"Meta Ads",   campanha:"FA - [Lead WhatsApp] - Institucional",      impressoes:132074,cliques:1210,leads:13,  mqls:10, custo:1339.91,cpc:1.11,cpl:103.07,cpMql:133.99,pctMql:76.9 },
  { mes:"Mar/26",status:"Pausado",plataforma:"Google Ads", campanha:"search-institucional",                      impressoes:0,     cliques:0,   leads:0,   mqls:0,  custo:0,      cpc:0,   cpl:0,     cpMql:0,    pctMql:0    },
];

export const CAMP_BY_MES: Record<string, Record<string, { custo: number; leads: number; mqls: number; cliques: number; impressoes: number }>> = {
  "Jan/26": {
    "Meta Ads":   { custo:8812.8, leads:1400,mqls:444,cliques:8822, impressoes:397435 },
    "Google Ads": { custo:3442.66,leads:284, mqls:145,cliques:966,  impressoes:4884   },
  },
  "Fev/26": {
    "Meta Ads":   { custo:6703.2, leads:1039,mqls:329,cliques:6527, impressoes:254384 },
    "Google Ads": { custo:4246.35,leads:368, mqls:167,cliques:1309, impressoes:12676  },
  },
  "Mar/26": {
    "Meta Ads":   { custo:8893.53,leads:1134,mqls:368,cliques:9274, impressoes:404477 },
    "Google Ads": { custo:6747.39,leads:531, mqls:225,cliques:1976, impressoes:26546  },
  },
  "Abr/26": {},
};

type KwRow    = { kw: string; leads: number; mqls: number; pctMql: number };
type GrupoRow = { grupo: string; leads: number; mqls: number; pctMql: number };

export const TOP_KW: KwRow[] = [
  { kw:"Juscash",                              leads:51,mqls:35,pctMql:68.6 },
  { kw:"N/A",                                  leads:27,mqls:8, pctMql:29.6 },
  { kw:"venda de rpv",                         leads:22,mqls:5, pctMql:22.7 },
  { kw:"venda rpv",                            leads:21,mqls:6, pctMql:28.6 },
  { kw:"adiantar rpv",                         leads:18,mqls:4, pctMql:22.2 },
  { kw:"jus cash",                             leads:16,mqls:11,pctMql:68.8 },
  { kw:"vender rpv",                           leads:15,mqls:4, pctMql:26.7 },
  { kw:"antecipação de honorários",            leads:14,mqls:9, pctMql:64.3 },
  { kw:"como antecipar honorários",            leads:11,mqls:5, pctMql:45.5 },
  { kw:"rpv advocacia",                        leads:9, mqls:4, pctMql:44.4 },
  { kw:"honorários advocatícios antecipação",  leads:8, mqls:4, pctMql:50.0 },
  { kw:"compra de rpv",                        leads:7, mqls:2, pctMql:28.6 },
];

export const TOP_KW_BY_MES: Record<string, KwRow[]> = {
  "Jan/26": [
    { kw:"Juscash",                             leads:14,mqls:10,pctMql:71.4 },
    { kw:"N/A",                                 leads:9, mqls:3, pctMql:33.3 },
    { kw:"jus cash",                            leads:5, mqls:4, pctMql:80.0 },
    { kw:"antecipação de honorários",           leads:5, mqls:3, pctMql:60.0 },
    { kw:"venda de rpv",                        leads:8, mqls:2, pctMql:25.0 },
    { kw:"venda rpv",                           leads:7, mqls:2, pctMql:28.6 },
    { kw:"adiantar rpv",                        leads:6, mqls:1, pctMql:16.7 },
    { kw:"vender rpv",                          leads:5, mqls:1, pctMql:20.0 },
    { kw:"como antecipar honorários",           leads:4, mqls:2, pctMql:50.0 },
    { kw:"rpv advocacia",                       leads:3, mqls:1, pctMql:33.3 },
    { kw:"honorários advocatícios antecipação", leads:3, mqls:2, pctMql:66.7 },
    { kw:"compra de rpv",                       leads:2, mqls:1, pctMql:50.0 },
  ],
  "Fev/26": [
    { kw:"Juscash",                             leads:17,mqls:12,pctMql:70.6 },
    { kw:"N/A",                                 leads:9, mqls:3, pctMql:33.3 },
    { kw:"venda de rpv",                        leads:7, mqls:2, pctMql:28.6 },
    { kw:"venda rpv",                           leads:7, mqls:2, pctMql:28.6 },
    { kw:"antecipação de honorários",           leads:4, mqls:3, pctMql:75.0 },
    { kw:"adiantar rpv",                        leads:6, mqls:1, pctMql:16.7 },
    { kw:"jus cash",                            leads:5, mqls:3, pctMql:60.0 },
    { kw:"vender rpv",                          leads:5, mqls:1, pctMql:20.0 },
    { kw:"como antecipar honorários",           leads:4, mqls:2, pctMql:50.0 },
    { kw:"rpv advocacia",                       leads:3, mqls:1, pctMql:33.3 },
    { kw:"honorários advocatícios antecipação", leads:3, mqls:1, pctMql:33.3 },
    { kw:"compra de rpv",                       leads:2, mqls:1, pctMql:50.0 },
  ],
  "Mar/26": [
    { kw:"Juscash",                             leads:20,mqls:13,pctMql:65.0 },
    { kw:"N/A",                                 leads:9, mqls:2, pctMql:22.2 },
    { kw:"jus cash",                            leads:6, mqls:4, pctMql:66.7 },
    { kw:"venda rpv",                           leads:7, mqls:2, pctMql:28.6 },
    { kw:"adiantar rpv",                        leads:6, mqls:2, pctMql:33.3 },
    { kw:"venda de rpv",                        leads:7, mqls:1, pctMql:14.3 },
    { kw:"antecipação de honorários",           leads:5, mqls:3, pctMql:60.0 },
    { kw:"vender rpv",                          leads:5, mqls:2, pctMql:40.0 },
    { kw:"rpv advocacia",                       leads:3, mqls:2, pctMql:66.7 },
    { kw:"como antecipar honorários",           leads:3, mqls:1, pctMql:33.3 },
    { kw:"compra de rpv",                       leads:3, mqls:0, pctMql:0.0  },
    { kw:"honorários advocatícios antecipação", leads:2, mqls:1, pctMql:50.0 },
  ],
  "Abr/26": [],
};

export const TOP_GRUPOS: GrupoRow[] = [
  { grupo:"[A+][BR/30-55/IG] Ramos do direito (lei e gov…",leads:781,mqls:229,pctMql:29.3 },
  { grupo:"[A+][BR/30-55/IG] Law Firm (law & legal servi…",leads:56, mqls:24, pctMql:42.9 },
  { grupo:"[BR/30-65/IG] Remarketing",                      leads:12, mqls:12, pctMql:100  },
  { grupo:"[A+][BR/25-55/FB] Lookalike Clientes",           leads:8,  mqls:3,  pctMql:37.5 },
];

export const TOP_GRUPOS_BY_MES: Record<string, GrupoRow[]> = {
  "Jan/26": [
    { grupo:"[A+][BR/30-55/IG] Ramos do direito (lei e gov…",leads:280,mqls:84, pctMql:30.0 },
    { grupo:"[A+][BR/30-55/IG] Law Firm (law & legal servi…",leads:19, mqls:8,  pctMql:42.1 },
    { grupo:"[BR/30-65/IG] Remarketing",                      leads:4,  mqls:4,  pctMql:100  },
    { grupo:"[A+][BR/25-55/FB] Lookalike Clientes",           leads:3,  mqls:1,  pctMql:33.3 },
  ],
  "Fev/26": [
    { grupo:"[A+][BR/30-55/IG] Ramos do direito (lei e gov…",leads:245,mqls:71, pctMql:29.0 },
    { grupo:"[A+][BR/30-55/IG] Law Firm (law & legal servi…",leads:18, mqls:8,  pctMql:44.4 },
    { grupo:"[BR/30-65/IG] Remarketing",                      leads:4,  mqls:4,  pctMql:100  },
    { grupo:"[A+][BR/25-55/FB] Lookalike Clientes",           leads:3,  mqls:1,  pctMql:33.3 },
  ],
  "Mar/26": [
    { grupo:"[A+][BR/30-55/IG] Ramos do direito (lei e gov…",leads:256,mqls:74, pctMql:28.9 },
    { grupo:"[A+][BR/30-55/IG] Law Firm (law & legal servi…",leads:19, mqls:8,  pctMql:42.1 },
    { grupo:"[BR/30-65/IG] Remarketing",                      leads:4,  mqls:4,  pctMql:100  },
    { grupo:"[A+][BR/25-55/FB] Lookalike Clientes",           leads:2,  mqls:1,  pctMql:50.0 },
  ],
  "Abr/26": [],
};

export const MESES = ["Jan/26","Fev/26","Mar/26","Abr/26"];
export const ORIGENS_LIST = ["Busca Paga","Contato Direto","Reanálise Proativa","Contato reativo de lead","Contato ativo","Recompra","Busca Orgânica"];

export const STAGE_COLORS = {
  leads:     "#002355",
  mqls:      "#1a5899",
  processos: "#0a7a80",
  propostas: "#0F8B8D",
  ganhos:    "#10b981",
};

export const n   = (v: number) => Math.round(v).toLocaleString("pt-BR");
export const brl = (v: number) => "R$\u00a0" + Math.round(v).toLocaleString("pt-BR");
export const pct = (a: number, b: number) => b > 0 ? ((a/b)*100).toFixed(1)+"%" : "—";
export const pctN = (a: number, b: number) => b > 0 ? +((a/b)*100).toFixed(1) : 0;

export function getFunil(mes: string, plat: string): Funil {
  return FUNIL_AGG[`${mes}|${plat}`] ?? { leads:0,mqls:0,processos:0,propostas:0,ganhos:0 };
}
export function getOrigens(mes: string, plat: string): Origem[] {
  return ORIGENS_AGG[`${mes}|${plat}`] ?? [];
}
export function getFunilByOrigem(mes: string, plat: string, origem: string): Funil {
  if (origem === "all") return getFunil(mes, plat);
  const months = mes === "all" ? MESES : [mes];
  const r = { leads:0,mqls:0,processos:0,propostas:0,ganhos:0 };
  months.forEach(m => {
    const list = ORIGENS_AGG[`${m}|all`] ?? [];
    const entry = list.find(o => o.nome === origem);
    if (entry) {
      r.leads     += entry.leads;
      r.mqls      += entry.mqls;
      r.processos += entry.processos;
      r.propostas += entry.propostas;
      r.ganhos    += entry.ganhos;
    }
  });
  return r;
}
