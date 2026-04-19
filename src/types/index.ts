/**
 * Tipos e interfaces do projeto JusCash Dash
 */

export interface Usuario {
  id: string;
  email: string;
  nome: string;
  role: "admin" | "gestor" | "viewer";
  ativo: boolean;
  criadoEm: string;
  atualizadoEm: string;
}

export interface Lead {
  id: string;
  email: string;
  nome: string;
  origem: string;
  canal: string;
  campanha: string;
  ehAdvogado: boolean;
  enviouProcesso: boolean;
  recebeuProposta: boolean;
  houvGanho: boolean;
  dataLead: string;
  dataProcesso?: string;
  dataProposta?: string;
  dataGanho?: string;
  criadoEm: string;
}

export interface Campanha {
  id: string;
  nome: string;
  plataforma: "Google" | "Meta";
  dataInicio: string;
  dataFim: string;
  orcamento: number;
  gasto: number;
  impressoes: number;
  cliques: number;
  leads: number;
  mqls: number;
}

export interface MetricaFunil {
  canal: string;
  volumeLeads: number;
  percentualMql: number;
  percentualComProcesso: number;
  percentualComProposta: number;
  percentualGanhos: number;
}

export interface DashboardData {
  periodo: {
    dataInicio: string;
    dataFim: string;
  };
  metricas: {
    totalLeads: number;
    totalMqls: number;
    totalProcessos: number;
    totalPropostas: number;
    totalGanhos: number;
  };
  funilPorCanal: MetricaFunil[];
}
