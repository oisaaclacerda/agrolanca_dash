import React, { useState, useMemo, useEffect } from 'react';
import { 
    LayoutDashboard, 
    List, 
    Archive, 
    BarChart2, 
    Settings, 
    ChevronDown, 
    Search, 
    AlertTriangle, 
    DollarSign, 
    Calendar, 
    Box, 
    Users, 
    Truck, 
    Briefcase, 
    Book, 
    Plus, 
    Edit2, 
    Trash2, 
    X,
    Filter,
    ChevronsUpDown,
    Check,
    Sparkles,
    TrendingUp,
    BarChartHorizontal,
    Moon, // Adicionado
    Sun   // Adicionado
} from 'lucide-react';
import { 
    ResponsiveContainer, 
    PieChart, 
    Pie, 
    Cell, 
    Tooltip, 
    BarChart, 
    Bar, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Legend,
    LineChart,
    Line
} from 'recharts';

// --- PALETA DE CORES (Conforme especificado) ---
// Primária: green-600 (#16A34A)
// Fundo: gray-50 (#F9FAFB)
// Cards: white (#FFFFFF)
// Texto Principal: gray-800 (#1F2937)
// Texto Secundário: gray-500 (#6B7280)
// Alertas: amber-500 (#F59E0B)

// --- DADOS MOCKADOS (Baseado no Modelo de Dados) ---

const MOCK_FUNCIONARIOS = {
  "uuid-func-joao": { id: "uuid-func-joao", nome: "João Silva" },
  "uuid-func-pedro": { id: "uuid-func-pedro", nome: "Pedro Costa" },
};

const MOCK_FORNECEDORES = {
  "uuid-forn-agronorte": { id: "uuid-forn-agronorte", nome: "AgroNorte" },
  "uuid-forn-postox": { id: "uuid-forn-postox", nome: "Posto X" },
};

const MOCK_CATEGORIAS = {
  "uuid-cat-alimento": { id: "uuid-cat-alimento", nome: "Alimento" },
  "uuid-cat-manutencao": { id: "uuid-cat-manutencao", nome: "Manutenção" },
  "uuid-cat-combustivel": { id: "uuid-cat-combustivel", nome: "Combustível" },
  "uuid-cat-veterinario": { id: "uuid-cat-veterinario", nome: "Veterinário" },
};

const MOCK_CENTROS_CUSTO = {
  "uuid-cc-gadoleite": { id: "uuid-cc-gadoleite", nome: "Gado de Leite" },
  "uuid-cc-lavoura": { id: "uuid-cc-lavoura", nome: "Lavoura Milho" },
  "uuid-cc-sede": { id: "uuid-cc-sede", nome: "Sede" },
  "uuid-cc-frota": { id: "uuid-cc-frota", nome: "Manutenção Frota" },
};

const MOCK_ITENS_ESTOQUE_INICIAL = [
  { id: "uuid-item-racao", nome: "Saco de Ração 40kg", quantidadeAtual: 130, unidade: "un", nivelMinimo: 20, categoriaId: "uuid-cat-alimento" },
  { id: "uuid-item-sal", nome: "Sal Mineral 25kg", quantidadeAtual: 3, unidade: "sc", nivelMinimo: 5, categoriaId: "uuid-cat-alimento" },
  { id: "uuid-item-arame", nome: "Arame Liso (Rolo 500m)", quantidadeAtual: 8, unidade: "rl", nivelMinimo: 2, categoriaId: "uuid-cat-manutencao" },
  { id: "uuid-item-diesel", nome: "Óleo Diesel S10", quantidadeAtual: 450, unidade: "L", nivelMinimo: 100, categoriaId: "uuid-cat-combustivel" },
  { id: "uuid-item-vacina", nome: "Vacina Febre Aftosa", quantidadeAtual: 15, unidade: "dose", nivelMinimo: 10, categoriaId: "uuid-cat-veterinario" },
];

const MOCK_LANCAMENTOS_INICIAIS = [
  { id: "uuid-123", data: "2025-10-24T10:30:00Z", descricaoBruta: "10 saco de ração", itemDetectado: "uuid-item-racao", quantidade: 10, valorTotal: 750.00, funcionarioId: "uuid-func-joao", fornecedorId: "uuid-forn-agronorte", categoriaId: "uuid-cat-alimento", centroCustoId: "uuid-cc-gadoleite", status: "Confirmado" },
  { id: "uuid-124", data: "2025-10-24T09:15:00Z", descricaoBruta: "Diesel pra colheitadeira", itemDetectado: "uuid-item-diesel", quantidade: 200, valorTotal: 1100.00, funcionarioId: "uuid-func-pedro", fornecedorId: "uuid-forn-postox", categoriaId: "uuid-cat-combustivel", centroCustoId: "uuid-cc-lavoura", status: "Confirmado" },
  { id: "uuid-125", data: "2025-10-23T14:00:00Z", descricaoBruta: "Dois rolo de arame", itemDetectado: "uuid-item-arame", quantidade: 2, valorTotal: 300.00, funcionarioId: "uuid-func-joao", fornecedorId: "uuid-forn-agronorte", categoriaId: "uuid-cat-manutencao", centroCustoId: "uuid-cc-sede", status: "Confirmado" },
  { id: "uuid-126", data: "2025-10-23T11:00:00Z", descricaoBruta: "vacina gado", itemDetectado: "uuid-item-vacina", quantidade: 10, valorTotal: 200.00, funcionarioId: "uuid-func-pedro", fornecedorId: "uuid-forn-agronorte", categoriaId: "uuid-cat-veterinario", centroCustoId: "uuid-cc-gadoleite", status: "Pendente" },
  { id: "uuid-127", data: "2025-10-22T16:00:00Z", descricaoBruta: "5 saco sal", itemDetectado: "uuid-item-sal", quantidade: 5, valorTotal: 150.00, funcionarioId: "uuid-func-joao", fornecedorId: "uuid-forn-agronorte", categoriaId: "uuid-cat-alimento", centroCustoId: "uuid-cc-gadoleite", status: "Confirmado" },
  { id: "uuid-128", data: "2025-10-20T08:00:00Z", descricaoBruta: "Óleo motor trator", itemDetectado: null, descricaoManual: "Óleo Motor Trator", quantidade: 1, valorTotal: 120.00, funcionarioId: "uuid-func-pedro", fornecedorId: "uuid-forn-postox", categoriaId: "uuid-cat-manutencao", centroCustoId: "uuid-cc-frota", status: "Confirmado" },
];

const MOCK_DASHBOARD_DATA = {
  kpis: {
    gastoMes: 12450.00,
    gastoHoje: 1850.00, // 750 + 1100
    alertasEstoque: MOCK_ITENS_ESTOQUE_INICIAL.filter(item => item.quantidadeAtual <= item.nivelMinimo).length
  },
  gastosPorCategoria: [
    { nome: "Alimento", valor: 900.00 }, // 750 + 150
    { nome: "Manutenção", valor: 420.00 }, // 300 + 120
    { nome: "Combustível", valor: 1100.00 },
    { nome: "Veterinário", valor: 200.00 },
  ],
  gastosPorCentroCusto: [
    { nome: "Gado de Leite", valor: 1100.00 }, // 750 + 200 + 150
    { nome: "Lavoura Milho", valor: 1100.00 },
    { nome: "Sede", valor: 300.00 },
    { nome: "Manutenção Frota", valor: 120.00 },
  ]
};

const CHART_COLORS = ['#16A34A', '#22C55E', '#84CC16', '#F59E0B', '#F97316', '#6B7280'];

// --- COMPONENTES AUXILIARES ---

/**
 * Componente Card básico para envolver seções
 */
const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-lg shadow-sm dark:bg-gray-800 ${className}`}>
    {children}
  </div>
);

/**
 * Componente de Cabeçalho de Página
 */
const PageHeader = ({ title, children, theme, toggleTheme }) => (
  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
    <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{title}</h1>
    <div className="flex items-center mt-4 md:mt-0 space-x-2">
      <div>{children}</div> {/* Botões originais (ex: Adicionar) */}
      {/* Botão de Tema (Aparece no mobile) */}
      <button
        onClick={toggleTheme}
        className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
        aria-label="Alternar tema"
      >
        {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
      </button>
    </div>
  </div>
);

/**
 * Componente de Modal genérico
 */
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-lg">
        <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">{title}</h2>
          <button 
            onClick={onClose} 
            className="text-gray-500 hover:text-gray-800 rounded-full p-1 focus:outline-none focus:ring-2 focus:ring-green-600 dark:text-gray-400 dark:hover:text-white"
          >
            <X size={20} />
          </button>
        </div>
        <div className="p-4 md:p-6">
          {children}
        </div>
      </Card>
    </div>
  );
};

// --- COMPONENTES DE NAVEGAÇÃO ---

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, page: 'dashboard' },
  { name: 'Lançamentos', icon: List, page: 'lancamentos' },
  { name: 'Estoque', icon: Archive, page: 'estoque' },
  { name: 'Relatórios', icon: BarChart2, page: 'relatorios' },
  { name: 'Configurações', icon: Settings, page: 'configuracoes' },
];

/**
 * Sidebar para Desktop
 */
const Sidebar = ({ currentPage, setCurrentPage, theme, toggleTheme }) => (
  <aside className="hidden md:flex md:flex-col md:w-64 bg-white border-r border-gray-200 dark:bg-gray-800 dark:border-gray-700">
    <div className="p-4 h-16 flex items-center border-b border-gray-200 dark:border-gray-700">
      <Sparkles size={28} className="text-green-600" />
      <h1 className="text-2xl font-bold text-gray-800 ml-2 dark:text-white">AgroLança</h1>
    </div>
    <nav className="flex-1 p-4 space-y-2">
      {navItems.map((item) => (
        <button
          key={item.name}
          onClick={() => setCurrentPage(item.page)}
          className={`flex items-center w-full px-4 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150
            ${
              currentPage === item.page
                ? 'bg-green-50 text-green-700 dark:bg-green-900/50 dark:text-green-300'
                : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-700'
            }
          `}
        >
          <item.icon size={20} className="mr-3" />
          {item.name}
        </button>
      ))}
    </nav>
    <div className="p-4 border-t border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <img 
            src="https://placehold.co/40x40/16A34A/FFFFFF?text=G" 
            alt="Gestor" 
            className="rounded-full w-10 h-10"
          />
          <div className="ml-3">
            <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">Gestor Rural</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Fazenda Boa Vista</p>
          </div>
        </div>
        {/* Botão de Tema (Aparece no Desktop) */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700"
          aria-label="Alternar tema"
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
      </div>
    </div>
  </aside>
);

/**
 * Barra de Navegação Inferior para Mobile
 */
const BottomNav = ({ currentPage, setCurrentPage }) => (
  <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-inner flex justify-around z-40 dark:bg-gray-800 dark:border-gray-700">
    {navItems.map((item) => (
      <button
        key={item.name}
        onClick={() => setCurrentPage(item.page)}
        className={`flex flex-col items-center justify-center p-3 w-full
          ${
            currentPage === item.page
              ? 'text-green-600 dark:text-green-400'
              : 'text-gray-500 dark:text-gray-400'
          }
        `}
      >
        <item.icon size={22} />
        <span className="text-xs mt-1">{item.name}</span>
      </button>
    ))}
  </nav>
);

// --- TELAS PRINCIPAIS ---

/**
 * Tela 1: Dashboard
 */
const DashboardScreen = ({ data, lancamentos, onEdit, theme, toggleTheme }) => {
  const recentLancamentos = lancamentos
    .sort((a, b) => new Date(b.data) - new Date(a.data))
    .slice(0, 5);
    
  const kpiData = [
    { title: 'Gastos Totais (Mês)', value: data.kpis.gastoMes, icon: DollarSign, format: 'currency' },
    { title: 'Gastos de Hoje', value: data.kpis.gastoHoje, icon: Calendar, format: 'currency' },
    { title: 'Alertas Ativos', value: data.kpis.alertasEstoque, icon: AlertTriangle, format: 'number', color: 'text-amber-500' },
  ];
  
  const formatCurrency = (value) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200 dark:bg-gray-900 dark:border-gray-700">
          <p className="font-semibold text-gray-800 dark:text-white">{label || payload[0].name}</p>
          <p className="text-green-600 dark:text-green-400">{`${formatCurrency(payload[0].value)}`}</p>
        </div>
      );
    }
    return null;
  };

  // Cores dinâmicas para gráficos
  const tickColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';
  const gridColor = theme === 'dark' ? '#374151' : '#E5E7EB';
  const legendColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';

  return (
    <div className="space-y-6">
      <PageHeader title="Dashboard" theme={theme} toggleTheme={toggleTheme} />
      
      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {kpiData.map(kpi => (
          <Card key={kpi.title} className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{kpi.title}</span>
              <kpi.icon size={20} className={kpi.color || 'text-gray-400'} />
            </div>
            <p className={`text-3xl font-bold text-gray-800 mt-2 dark:text-white ${kpi.color || ''}`}>
              {kpi.format === 'currency' ? formatCurrency(kpi.value) : kpi.value}
            </p>
          </Card>
        ))}
      </div>
      
      {/* Gráficos */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-4 md:p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 dark:text-white">Desempenho por Setor (Centro de Custo)</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={data.gastosPorCentroCusto} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="nome" tick={{ fontSize: 12, fill: tickColor }} />
                <YAxis tick={{ fontSize: 12, fill: tickColor }} tickFormatter={(val) => `R$${val/1000}k`} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: theme === 'dark' ? '#1F2937' : '#F9FAFB' }} />
                <Bar dataKey="valor" fill="#16A34A" radius={[4, 4, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
        
        <Card className="p-4 md:p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 dark:text-white">Gastos por Categoria</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <PieChart>
                <Pie
                  data={data.gastosPorCategoria}
                  dataKey="valor"
                  nameKey="nome"
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  fill="#8884d8"
                  paddingAngle={2}
                >
                  {data.gastosPorCategoria.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  layout="vertical" 
                  align="right" 
                  verticalAlign="middle" 
                  iconType="circle"
                  wrapperStyle={{ fontSize: '14px', color: legendColor }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
      
      {/* Atividade Recente */}
      <Card className="p-4 md:p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 dark:text-white">Atividade Recente</h3>
        <div className="flow-root">
          <ul role="list" className="divide-y divide-gray-200 dark:divide-gray-700">
            {recentLancamentos.map(lanc => (
              <li key={lanc.id} className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate dark:text-white">
                    {lanc.descricaoManual || `${lanc.quantidade}x ${MOCK_ITENS_ESTOQUE_INICIAL.find(i => i.id === lanc.itemDetectado)?.nome || lanc.descricaoBruta}`}
                  </p>
                  <p className="text-sm text-gray-500 mt-1 dark:text-gray-400">
                    {new Date(lanc.data).toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' })} • {MOCK_FUNCIONARIOS[lanc.funcionarioId]?.nome}
                  </p>
                </div>
                <div className="flex items-center mt-3 sm:mt-0 sm:ml-4">
                  <p className="text-sm font-semibold text-gray-800 mr-4 dark:text-white">
                    {formatCurrency(lanc.valorTotal)}
                  </p>
                  <StatusBadge status={lanc.status} />
                  {lanc.status === 'Pendente' && (
                    <button onClick={() => onEdit(lanc)} className="ml-3 text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300">
                      <Edit2 size={16} />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
};

const StatusBadge = ({ status }) => {
  const baseStyle = "px-3 py-0.5 rounded-full text-xs font-medium";
  if (status === 'Confirmado') {
    return <span className={`${baseStyle} bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300`}>Confirmado</span>;
  }
  if (status === 'Pendente') {
    return <span className={`${baseStyle} bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300`}>Pendente</span>;
  }
  return <span className={`${baseStyle} bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300`}>{status}</span>;
};

/**
 * Tela 2: Lançamentos
 */
const LancamentosScreen = ({ lancamentos, onEdit, theme, toggleTheme }) => {
  const [filters, setFilters] = useState({
    periodo: '',
    categoria: 'all',
    centroCusto: 'all',
    fornecedor: 'all',
    funcionario: 'all',
    status: 'all',
  });
  
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };
  
  const filteredLancamentos = useMemo(() => {
    return lancamentos.filter(lanc => {
      if (filters.categoria !== 'all' && lanc.categoriaId !== filters.categoria) return false;
      if (filters.centroCusto !== 'all' && lanc.centroCustoId !== filters.centroCusto) return false;
      if (filters.fornecedor !== 'all' && lanc.fornecedorId !== filters.fornecedor) return false;
      if (filters.funcionario !== 'all' && lanc.funcionarioId !== filters.funcionario) return false;
      if (filters.status !== 'all' && lanc.status !== filters.status) return false;
      // TODO: Filtro de período
      return true;
    }).sort((a, b) => new Date(b.data) - new Date(a.data));
  }, [lancamentos, filters]);

  const formatCurrency = (value) => value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const formatDate = (dateString) => new Date(dateString).toLocaleDateString('pt-BR');

  return (
    <div className="space-y-6">
      <PageHeader title="Lançamentos" theme={theme} toggleTheme={toggleTheme}>
        <button className="flex items-center bg-green-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-green-700 transition-colors dark:hover:bg-green-500">
          <Plus size={18} className="mr-2" />
          Adicionar Lançamento
        </button>
      </PageHeader>
      
      {/* Filtros Avançados */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <SelectFilter name="periodo" label="Período" onChange={handleFilterChange} options={[{id: 'all', nome: 'Todo o Período'}]} />
          <SelectFilter name="categoria" label="Categoria" onChange={handleFilterChange} options={[{id: 'all', nome: 'Todas'}, ...Object.values(MOCK_CATEGORIAS)]} />
          <SelectFilter name="centroCusto" label="C. Custo" onChange={handleFilterChange} options={[{id: 'all', nome: 'Todos'}, ...Object.values(MOCK_CENTROS_CUSTO)]} />
          <SelectFilter name="fornecedor" label="Fornecedor" onChange={handleFilterChange} options={[{id: 'all', nome: 'Todos'}, ...Object.values(MOCK_FORNECEDORES)]} />
          <SelectFilter name="funcionario" label="Funcionário" onChange={handleFilterChange} options={[{id: 'all', nome: 'Todos'}, ...Object.values(MOCK_FUNCIONARIOS)]} />
          <SelectFilter name="status" label="Status" onChange={handleFilterChange} options={[{id: 'all', nome: 'Todos'}, {id: 'Confirmado', nome: 'Confirmado'}, {id: 'Pendente', nome: 'Pendente'}]} />
        </div>
      </Card>
      
      {/* Tabela de Lançamentos */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-max">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <TableHeader>Data</TableHeader>
                <TableHeader>Descrição</TableHeader>
                <TableHeader>Valor</TableHeader>
                <TableHeader>Categoria</TableHeader>
                <TableHeader>C. Custo</TableHeader>
                <TableHeader>Fornecedor</TableHeader>
                <TableHeader>Status</TableHeader>
                <TableHeader>Ação</TableHeader>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredLancamentos.map(lanc => (
                <tr key={lanc.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                  <TableData>{formatDate(lanc.data)}</TableData>
                  <TableData>
                    <span className="font-medium text-gray-800 dark:text-white">
                      {lanc.descricaoManual || `${lanc.quantidade}x ${MOCK_ITENS_ESTOQUE_INICIAL.find(i => i.id === lanc.itemDetectado)?.nome || lanc.descricaoBruta}`}
                    </span>
                    <span className="block text-xs text-gray-500 dark:text-gray-400">{MOCK_FUNCIONARIOS[lanc.funcionarioId]?.nome}</span>
                  </TableData>
                  <TableData>{formatCurrency(lanc.valorTotal)}</TableData>
                  <TableData>{MOCK_CATEGORIAS[lanc.categoriaId]?.nome}</TableData>
                  <TableData>{MOCK_CENTROS_CUSTO[lanc.centroCustoId]?.nome}</TableData>
                  <TableData>{MOCK_FORNECEDORES[lanc.fornecedorId]?.nome}</TableData>
                  <TableData><StatusBadge status={lanc.status} /></TableData>
                  <TableData>
                    {lanc.status === 'Pendente' && (
                      <button onClick={() => onEdit(lanc)} className="text-green-600 hover:text-green-800 p-1 rounded-md dark:text-green-400 dark:hover:text-green-300">
                        <Edit2 size={16} />
                      </button>
                    )}
                  </TableData>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredLancamentos.length === 0 && (
          <p className="text-center text-gray-500 py-10 dark:text-gray-400">Nenhum lançamento encontrado.</p>
        )}
      </Card>
    </div>
  );
};

// Componentes auxiliares para Tabela
const TableHeader = ({ children }) => (
  <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider dark:text-gray-400">
    {children}
  </th>
);

const TableData = ({ children, className = '' }) => (
  <td className={`px-4 py-3 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300 ${className}`}>
    {children}
  </td>
);

// Componente auxiliar para Filtro
const SelectFilter = ({ label, name, value, onChange, options }) => (
  <div>
    <label htmlFor={name} className="block text-xs font-medium text-gray-500 mb-1 dark:text-gray-400">{label}</label>
    <select
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      className="w-full pl-3 pr-8 py-2 text-sm border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:focus:border-green-500"
    >
      {options.map(option => (
        <option key={option.id} value={option.id}>{option.nome}</option>
      ))}
    </select>
  </div>
);


/**
 * Tela 3: Gestão de Estoque
 */
const EstoqueScreen = ({ itens: initialItens, theme, toggleTheme }) => {
  const [itens, setItens] = useState(initialItens);
  const [filtro, setFiltro] = useState('');

  const itensComAlerta = itens.filter(item => item.quantidadeAtual <= item.nivelMinimo);
  
  const filteredItens = useMemo(() => {
    return itens
      .filter(item => item.nome.toLowerCase().includes(filtro.toLowerCase()))
      .sort((a, b) => {
        // Itens com alerta primeiro
        const aAlerta = a.quantidadeAtual <= a.nivelMinimo;
        const bAlerta = b.quantidadeAtual <= b.nivelMinimo;
        if (aAlerta && !bAlerta) return -1;
        if (!aAlerta && bAlerta) return 1;
        return a.nome.localeCompare(b.nome); // Ordem alfabética
      });
  }, [itens, filtro]);

  return (
    <div className="space-y-6">
      <PageHeader title="Gestão de Estoque" theme={theme} toggleTheme={toggleTheme}>
         <button className="flex items-center bg-green-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-green-700 transition-colors dark:hover:bg-green-500">
          <Plus size={18} className="mr-2" />
          Adicionar Item
        </button>
      </PageHeader>
      
      {/* Alerta de Estoque Baixo */}
      {itensComAlerta.length > 0 && (
        <Card className="bg-amber-50 border-l-4 border-amber-500 p-4 dark:bg-amber-900/50 dark:border-amber-500">
          <div className="flex">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-semibold text-amber-800 dark:text-amber-200">
                {itensComAlerta.length} {itensComAlerta.length > 1 ? 'itens com' : 'item com'} estoque baixo
              </h3>
              <div className="mt-2 text-sm text-amber-700 dark:text-amber-300">
                <p>
                  {itensComAlerta.map(i => i.nome).join(', ')} {itensComAlerta.length > 1 ? 'estão' : 'está'} abaixo do nível mínimo.
                </p>
              </div>
            </div>
          </div>
        </Card>
      )}
      
      {/* Filtro e Tabela */}
      <Card>
        <div className="p-4 border-b border-gray-200 dark:border-gray-700">
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar item..."
              value={filtro}
              onChange={(e) => setFiltro(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white dark:placeholder-gray-400"
            />
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full min-w-max">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <TableHeader>Item</TableHeader>
                <TableHeader>Qtd. Atual</TableHeader>
                <TableHeader>Nível Mínimo</TableHeader>
                <TableHeader>Unidade</TableHeader>
                <TableHeader>Categoria</TableHeader>
                <TableHeader>Ação</TableHeader>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {filteredItens.map(item => {
                const emAlerta = item.quantidadeAtual <= item.nivelMinimo;
                return (
                  <tr key={item.id} className={emAlerta ? 'bg-amber-50 dark:bg-amber-900/50' : 'hover:bg-gray-50 dark:hover:bg-gray-700'}>
                    <TableData className="font-medium text-gray-800 dark:text-white">{item.nome}</TableData>
                    <TableData>
                      <span className={emAlerta ? 'font-bold text-amber-700 dark:text-amber-300' : 'text-gray-800 dark:text-gray-100'}>
                        {item.quantidadeAtual}
                      </span>
                    </TableData>
                    <TableData>{item.nivelMinimo}</TableData>
                    <TableData>{item.unidade}</TableData>
                    <TableData>{MOCK_CATEGORIAS[item.categoriaId]?.nome}</TableData>
                    <TableData>
                      <button className="text-green-600 hover:text-green-800 p-1 rounded-md dark:text-green-400 dark:hover:text-green-300">
                        <Edit2 size={16} />
                      </button>
                    </TableData>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
         {filteredItens.length === 0 && (
          <p className="text-center text-gray-500 py-10 dark:text-gray-400">Nenhum item encontrado.</p>
        )}
      </Card>
    </div>
  );
};

/**
 * Tela 4: Relatórios & Análises
 */
const RelatoriosScreen = ({ lancamentos, theme, toggleTheme }) => {
  
  // Mock data para gráficos
  const gastosPorFornecedor = [
    { nome: "AgroNorte", valor: 9150.00 },
    { nome: "Posto X", valor: 2200.00 },
    { nome: "Casa da Lavoura", valor: 1100.00 },
  ];
  
  const comparativoMensal = [
    { mes: 'Jul', "Gasto Total": 8200 },
    { mes: 'Ago', "Gasto Total": 9500 },
    { mes: 'Set', "Gasto Total": 7100 },
    { mes: 'Out', "Gasto Total": 12450 },
  ];
  
  const aiInsights = [
    "Percebi que o preço do 'Saco de Ração 40kg' aumentou 12% no último mês com o fornecedor AgroNorte.",
    "O Centro de Custo 'Lavoura Milho' está 30% acima da média de gastos dos últimos 6 meses, impulsionado por 'Combustível'.",
    "Você gastou 85% do seu orçamento de 'Veterinário' para este mês."
  ];
  
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200 dark:bg-gray-900 dark:border-gray-700">
          <p className="font-semibold text-gray-800 dark:text-white">{label}</p>
          <p style={{ color: data.fill || '#16A34A' }} className="dark:!text-green-400">{`${data.dataKey}: ${data.value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}`}</p>
        </div>
      );
    }
    return null;
  };

  // Cores dinâmicas para gráficos
  const tickColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';
  const gridColor = theme === 'dark' ? '#374151' : '#E5E7EB';
  const legendColor = theme === 'dark' ? '#9CA3AF' : '#6B7280';

  return (
    <div className="space-y-6">
      <PageHeader title="Relatórios & Análises" theme={theme} toggleTheme={toggleTheme} />
      
      {/* Insights da IA */}
      <Card className="p-4 md:p-6 bg-green-50 border border-green-200 dark:bg-green-900/50 dark:border-green-800">
        <div className="flex items-start">
          <Sparkles size={24} className="text-green-600 flex-shrink-0 mt-0.5" />
          <div className="ml-3">
            <h3 className="text-lg font-semibold text-gray-800 mb-2 dark:text-white">Análises Proativas (IA)</h3>
            <ul className="list-disc list-inside space-y-2 text-sm text-gray-700 dark:text-gray-300">
              {aiInsights.map((insight, index) => (
                <li key={index}>{insight}</li>
              ))}
            </ul>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Comparativo de Custos (Mês a Mês) */}
        <Card className="p-4 md:p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 dark:text-white">Evolução de Gastos (Mês a Mês)</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <LineChart data={comparativoMensal} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
                <XAxis dataKey="mes" tick={{ fontSize: 12, fill: tickColor }} />
                <YAxis tick={{ fontSize: 12, fill: tickColor }} tickFormatter={(val) => `R$${val/1000}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: '14px', color: legendColor }} />
                <Line type="monotone" dataKey="Gasto Total" stroke="#16A34A" strokeWidth={3} dot={{ r: 5 }} activeDot={{ r: 7 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        
        {/* Gastos por Fornecedor */}
        <Card className="p-4 md:p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 dark:text-white">Total Gasto por Fornecedor</h3>
          <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
              <BarChart data={gastosPorFornecedor} layout="vertical" margin={{ top: 0, right: 30, left: 20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke={gridColor} />
                <XAxis type="number" tick={{ fontSize: 12, fill: tickColor }} tickFormatter={(val) => `R$${val/1000}k`} />
                <YAxis dataKey="nome" type="category" tick={{ fontSize: 12, fill: tickColor }} width={100} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: theme === 'dark' ? '#1F2937' : '#F9FAFB' }} />
                <Bar dataKey="valor" fill="#16A34A" radius={[0, 4, 4, 0]} barSize={25} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};


/**
 * Tela 5: Configurações
 */
const ConfiguracoesScreen = ({ theme, toggleTheme }) => {
  const [currentTab, setCurrentTab] = useState('categorias');
  
  const tabs = [
    { id: 'categorias', nome: 'Categorias', icon: Book },
    { id: 'centrosCusto', nome: 'Centros de Custo', icon: Briefcase },
    { id: 'fornecedores', nome: 'Fornecedores', icon: Truck },
    { id: 'funcionarios', nome: 'Funcionários', icon: Users },
    { id: 'itensEstoque', nome: 'Itens de Estoque', icon: Box },
    { id: 'orcamentos', nome: 'Orçamentos', icon: DollarSign },
  ];
  
  // Mock data para as listas de CRUD
  const crudData = {
    categorias: Object.values(MOCK_CATEGORIAS),
    centrosCusto: Object.values(MOCK_CENTROS_CUSTO),
    fornecedores: Object.values(MOCK_FORNECEDORES),
    funcionarios: Object.values(MOCK_FUNCIONARIOS),
    itensEstoque: MOCK_ITENS_ESTOQUE_INICIAL,
    orcamentos: [
      { id: 'orc-1', nome: 'Combustível', limite: 5000.00 },
      { id: 'orc-2', nome: 'Manutenção', limite: 2000.00 },
    ],
  };
  
  const renderTabContent = () => {
    const data = crudData[currentTab] || [];
    
    return (
      <Card>
        <div className="p-4 border-b flex justify-between items-center dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
            Gerenciar {tabs.find(t => t.id === currentTab)?.nome}
          </h3>
           <button className="flex items-center bg-green-600 text-white px-3 py-1.5 rounded-lg shadow-sm hover:bg-green-700 transition-colors text-sm dark:hover:bg-green-500">
            <Plus size={16} className="mr-1.5" />
            Adicionar
          </button>
        </div>
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {data.map(item => (
            <li key={item.id} className="p-4 flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700">
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-white">{item.nome}</p>
                {item.limite && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">Limite: {item.limite.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
                )}
                 {item.nivelMinimo && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">Nível Mínimo: {item.nivelMinimo} {item.unidade}</p>
                )}
              </div>
              <div className="space-x-2">
                <button className="p-2 text-gray-500 hover:text-green-600 rounded-md dark:text-gray-400 dark:hover:text-green-400">
                  <Edit2 size={16} />
                </button>
                 <button className="p-2 text-gray-500 hover:text-red-600 rounded-md dark:text-gray-400 dark:hover:text-red-400">
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </Card>
    );
  };
  
  return (
    <div className="space-y-6">
      <PageHeader title="Configurações" theme={theme} toggleTheme={toggleTheme} />
      
      <div className="flex flex-col lg:flex-row lg:space-x-6">
        {/* Navegação das Tabs (Vertical em LG, Horizontal em SM) */}
        <div className="flex lg:flex-col overflow-x-auto lg:overflow-visible mb-6 lg:mb-0 lg:w-1/4">
          <nav className="flex lg:flex-col space-x-2 lg:space-x-0 lg:space-y-1">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setCurrentTab(tab.id)}
                className={`flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap
                  ${
                    currentTab === tab.id
                      ? 'bg-green-50 text-green-700 dark:bg-green-900/50 dark:text-green-300'
                      : 'text-gray-500 hover:text-gray-800 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-700'
                  }
                `}
              >
                <tab.icon size={18} className="mr-3" />
                {tab.nome}
              </button>
            ))}
          </nav>
        </div>
        
        {/* Conteúdo da Tab */}
        <div className="flex-1">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
};


/**
 * Componente Principal: App
 */
export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard'); // 'dashboard', 'lancamentos', 'estoque', 'relatorios', 'configuracoes'
  const [lancamentos, setLancamentos] = useState(MOCK_LANCAMENTOS_INICIAIS);
  const [itensEstoque, setItensEstoque] = useState(MOCK_ITENS_ESTOQUE_INICIAL);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingLancamento, setEditingLancamento] = useState(null);
  
  // --- Lógica do Tema ---
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('agrolanca-theme');
    if (savedTheme) {
      return savedTheme;
    }
    // Verifica a preferência do sistema
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('agrolanca-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => (prevTheme === 'light' ? 'dark' : 'light'));
  };
  // --- Fim da Lógica do Tema ---

  const handleEditLancamento = (lancamento) => {
    setEditingLancamento(lancamento);
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingLancamento(null);
  };
  
  const handleSaveLancamento = (formData) => {
    // Lógica para salvar o lançamento (atualizar o mock state)
    setLancamentos(prev => 
      prev.map(l => 
        l.id === editingLancamento.id ? { ...l, ...formData, status: 'Confirmado' } : l
      )
    );
    console.log("Salvando:", formData);
    handleCloseModal();
  };
  
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <DashboardScreen data={MOCK_DASHBOARD_DATA} lancamentos={lancamentos} onEdit={handleEditLancamento} theme={theme} toggleTheme={toggleTheme} />;
      case 'lancamentos':
        return <LancamentosScreen lancamentos={lancamentos} onEdit={handleEditLancamento} theme={theme} toggleTheme={toggleTheme} />;
      case 'estoque':
        return <EstoqueScreen itens={itensEstoque} theme={theme} toggleTheme={toggleTheme} />;
      case 'relatorios':
        return <RelatoriosScreen lancamentos={lancamentos} theme={theme} toggleTheme={toggleTheme} />;
      case 'configuracoes':
        return <ConfiguracoesScreen theme={theme} toggleTheme={toggleTheme} />;
      default:
        return <DashboardScreen data={MOCK_DASHBOARD_DATA} lancamentos={lancamentos} onEdit={handleEditLancamento} theme={theme} toggleTheme={toggleTheme} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 font-inter dark:bg-gray-900">
      {/* Sidebar (Desktop) */}
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} theme={theme} toggleTheme={toggleTheme} />
      
      {/* Conteúdo Principal */}
      <div className="flex-1 flex flex-col overflow-y-auto">
        <main className="flex-1 p-4 md:p-8 pb-20 md:pb-8">
          {renderPage()}
        </main>
      </div>
      
      {/* Navegação (Mobile) */}
      <BottomNav currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      {/* Modal para Edição de Lançamento Pendente */}
      <EditLancamentoModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        lancamento={editingLancamento}
        onSave={handleSaveLancamento}
      />
    </div>
  );
}

/**
 * Modal Específico para Edição de Lançamento
 */
const EditLancamentoModal = ({ isOpen, onClose, lancamento, onSave }) => {
  const [formData, setFormData] = useState(null);

  React.useEffect(() => {
    if (lancamento) {
      setFormData({
        descricaoManual: lancamento.descricaoManual || `${lancamento.quantidade}x ${MOCK_ITENS_ESTOQUE_INICIAL.find(i => i.id === lancamento.itemDetectado)?.nome || lancamento.descricaoBruta}`,
        valorTotal: lancamento.valorTotal,
        categoriaId: lancamento.categoriaId,
        centroCustoId: lancamento.centroCustoId,
        fornecedorId: lancamento.fornecedorId,
      });
    }
  }, [lancamento]);

  if (!formData) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };
  
  const formatCurrency = (value) => value ? value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' }) : '';

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Revisar Lançamento Pendente">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Descrição</label>
          <input
            type="text"
            name="descricaoManual"
            value={formData.descricaoManual}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-2 text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
        </div>
        
         <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Valor Total</label>
          <input
            type="number"
            step="0.01"
            name="valorTotal"
            value={formData.valorTotal}
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-2 text-sm dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Categoria</label>
          <select 
            name="categoriaId" 
            value={formData.categoriaId} 
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-2 text-sm bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            {Object.values(MOCK_CATEGORIAS).map(cat => (
              <option key={cat.id} value={cat.id}>{cat.nome}</option>
            ))}
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Centro de Custo</label>
           <select 
            name="centroCustoId" 
            value={formData.centroCustoId} 
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-2 text-sm bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            {Object.values(MOCK_CENTROS_CUSTO).map(cc => (
              <option key={cc.id} value={cc.id}>{cc.nome}</option>
            ))}
          </select>
        </div>
        
         <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Fornecedor</label>
           <select 
            name="fornecedorId" 
            value={formData.fornecedorId} 
            onChange={handleChange}
            className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm p-2 text-sm bg-white dark:bg-gray-700 dark:border-gray-600 dark:text-white"
          >
            {Object.values(MOCK_FORNECEDORES).map(f => (
              <option key={f.id} value={f.id}>{f.nome}</option>
            ))}
          </select>
        </div>

        <div className="mt-6 flex justify-end space-x-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg shadow-sm hover:bg-gray-50 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-600 dark:hover:bg-gray-600"
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-green-600 border border-transparent rounded-lg shadow-sm hover:bg-green-700 dark:bg-green-600 dark:hover:bg-green-500"
          >
            Confirmar e Salvar
          </button>
        </div>
      </form>
    </Modal>
  );
};


