/* ==========================================================================
   NexFin — Financial Operating System
   Enterprise Javascript Engine & Data Layer
   ========================================================================== */

// ==========================================
// 1. REPOSITORY & STORAGE LAYER
// ==========================================
const Storage = {
    KEYS: {
        ACCOUNTS: 'nexfin_accounts_v2',
        CARDS: 'nexfin_cards_v2',
        CATEGORIES: 'nexfin_categories_v2',
        TRANSACTIONS: 'nexfin_transactions_v2',
        BUDGETS: 'nexfin_budgets_v2',
        SETTINGS: 'nexfin_settings_v2',
        IRPF_BENS: 'nexfin_irpf_bens_v2',
        IRPF_TRIBUTAVEIS: 'nexfin_irpf_tributaveis_v2',
        IRPF_ISENTOS: 'nexfin_irpf_isentos_v2',
        IRPF_PAGAMENTOS: 'nexfin_irpf_pagamentos_v2',
        IRPF_DIVIDAS: 'nexfin_irpf_dividas_v2'
    },

    get(key) {
        try {
            return JSON.parse(localStorage.getItem(key)) || null;
        } catch (e) {
            console.error('Storage Read Error:', e);
            return null;
        }
    },

    set(key, val) {
        try {
            localStorage.setItem(key, JSON.stringify(val));
        } catch (e) {
            console.error('Storage Write Error:', e);
        }
    }
};

// ==========================================
// 2. SEED INITIAL ENTERPRISE DEMO DATA
// ==========================================
const DEMO_CATEGORIES = [
    { id: 'cat-receita-salario', name: 'Honorários & Salário', type: 'income', icon: 'fa-money-bill-wave' },
    { id: 'cat-receita-invest', name: 'Dividendos & Aplicações', type: 'income', icon: 'fa-arrow-trend-up' },
    { id: 'cat-receita-servicos', name: 'Consultoria / Serviços', type: 'income', icon: 'fa-briefcase' },
    { id: 'cat-receita-outros', name: 'Outras Entradas', type: 'income', icon: 'fa-ellipsis' },

    { id: 'cat-desp-moradia', name: 'Habitação & Escritório', type: 'expense', icon: 'fa-house' },
    { id: 'cat-desp-alimentacao', name: 'Alimentação & Mercado', type: 'expense', icon: 'fa-utensils' },
    { id: 'cat-desp-transporte', name: 'Transporte & Combustível', type: 'expense', icon: 'fa-car' },
    { id: 'cat-desp-saude', name: 'Saúde & Seguros', type: 'expense', icon: 'fa-briefcase-medical' },
    { id: 'cat-desp-tech', name: 'Software & Tecnologia', type: 'expense', icon: 'fa-laptop-code' },
    { id: 'cat-desp-educacao', name: 'Educação & Treinamentos', type: 'expense', icon: 'fa-graduation-cap' },
    { id: 'cat-desp-compras', name: 'Suprimentos & Compras', type: 'expense', icon: 'fa-cart-shopping' },
    { id: 'cat-desp-lazer', name: 'Lazer & Viagens', type: 'expense', icon: 'fa-plane' },
    { id: 'cat-desp-contas', name: 'Utilidades (Energia/Telecom)', type: 'expense', icon: 'fa-bolt' },
    { id: 'cat-desp-outros', name: 'Despesas Gerais', type: 'expense', icon: 'fa-ellipsis' }
];

const DEMO_ACCOUNTS = [
    { id: 'acc-itau', name: 'Itaú Personalité', type: 'checking', balance: 14850.00, color: '#F59E0B', icon: 'fa-building-columns' },
    { id: 'acc-btg', name: 'BTG Pactual Custódia', type: 'investment', balance: 48200.00, color: '#3B82F6', icon: 'fa-chart-line' },
    { id: 'acc-nubank', name: 'Nubank PJ Operacional', type: 'checking', balance: 9340.00, color: '#8B5CF6', icon: 'fa-vault' },
    { id: 'acc-reserva', name: 'Reserva Emergência Tesouro', type: 'savings', balance: 25000.00, color: '#10B981', icon: 'fa-shield-halved' }
];

const DEMO_CARDS = [
    { id: 'crd-black', name: 'Mastercard Black Titanium', brand: 'mastercard', lastDigits: '9104', limit: 35000.00, closingDay: 28, dueDay: 10, theme: 'titanium' },
    { id: 'crd-infinite', name: 'Visa Infinite Personalité', brand: 'visa', lastDigits: '8842', limit: 28000.00, closingDay: 5, dueDay: 15, theme: 'emerald' }
];

function seedDemoDataIfEmpty() {
    if (!Storage.get(Storage.KEYS.CATEGORIES)) {
        Storage.set(Storage.KEYS.CATEGORIES, DEMO_CATEGORIES);
    }
    if (!Storage.get(Storage.KEYS.ACCOUNTS)) {
        Storage.set(Storage.KEYS.ACCOUNTS, DEMO_ACCOUNTS);
    }
    if (!Storage.get(Storage.KEYS.CARDS)) {
        Storage.set(Storage.KEYS.CARDS, DEMO_CARDS);
    }
    if (!Storage.get(Storage.KEYS.BUDGETS)) {
        const curMonth = getMonthKey(new Date());
        Storage.set(Storage.KEYS.BUDGETS, [
            { id: 'bgt-1', categoryId: 'cat-desp-alimentacao', month: curMonth, amount: 2500.00 },
            { id: 'bgt-2', categoryId: 'cat-desp-moradia', month: curMonth, amount: 4500.00 },
            { id: 'bgt-3', categoryId: 'cat-desp-tech', month: curMonth, amount: 1500.00 },
            { id: 'bgt-4', categoryId: 'cat-desp-transporte', month: curMonth, amount: 1200.00 }
        ]);
    }
    if (!Storage.get(Storage.KEYS.TRANSACTIONS)) {
        const curDate = new Date();
        const y = curDate.getFullYear();
        const m = String(curDate.getMonth() + 1).padStart(2, '0');

        Storage.set(Storage.KEYS.TRANSACTIONS, [
            { id: 'tx-1', type: 'income', description: 'Honorários & Pró-Labore Executivo', amount: 18500.00, date: `${y}-${m}-05`, categoryId: 'cat-receita-salario', accountId: 'acc-itau', cardId: null, paid: true, notes: 'Crédito em conta corrente' },
            { id: 'tx-2', type: 'income', description: 'Distribuição de Dividendos FIIs & Ações', amount: 1420.50, date: `${y}-${m}-12`, categoryId: 'cat-receita-invest', accountId: 'acc-btg', cardId: null, paid: true, notes: 'Rendimento isento' },
            { id: 'tx-3', type: 'expense', description: 'Locação & Condomínio Comercial', amount: 3450.00, date: `${y}-${m}-08`, categoryId: 'cat-desp-moradia', accountId: 'acc-itau', cardId: null, paid: true, notes: 'Boleto liquidado' },
            { id: 'tx-4', type: 'expense', description: 'Licenças Cloud AWS & Google Workspace', amount: 789.90, date: `${y}-${m}-14`, categoryId: 'cat-desp-tech', accountId: 'acc-itau', cardId: 'crd-black', paid: true, notes: 'Fatura corporativa' },
            { id: 'tx-5', type: 'expense', description: 'Supermercado Pão de Açúcar Especial', amount: 1240.30, date: `${y}-${m}-16`, categoryId: 'cat-desp-alimentacao', accountId: 'acc-itau', cardId: 'crd-black', paid: true, notes: 'Compras do mês' },
            { id: 'tx-6', type: 'expense', description: 'Seguro Saúde Bradesco Top Nacional', amount: 960.00, date: `${y}-${m}-10`, categoryId: 'cat-desp-saude', accountId: 'acc-itau', cardId: null, paid: true, notes: 'Débito automático' },
            { id: 'tx-7', type: 'expense', description: 'Combustível Ipiranga Octapro', amount: 310.00, date: `${y}-${m}-18`, categoryId: 'cat-desp-transporte', accountId: 'acc-itau', cardId: 'crd-infinite', paid: true, notes: 'Abastecimento' },
            { id: 'tx-8', type: 'transfer', description: 'Aporte Mensal para Reserva CDI', amount: 3000.00, date: `${y}-${m}-06`, categoryId: null, accountId: 'acc-itau', accountToId: 'acc-reserva', cardId: null, paid: true, notes: 'Transferência de liquidez' }
        ]);
    }

    // Seed IRPF Data
    if (!Storage.get(Storage.KEYS.IRPF_BENS)) {
        Storage.set(Storage.KEYS.IRPF_BENS, [
            { id: 'bem-1', grupo: '06', codigo: '01', cnpj: '60.701.190/0001-04', disc: 'Conta corrente nº 14850-2, Agência 0048, Banco Itaú Unibanco S.A. Saldo em custódia.', valAnt: 12000.00, valAtual: 14850.00 },
            { id: 'bem-2', grupo: '04', codigo: '02', cnpj: '30.306.294/0001-45', disc: 'Aplicação Renda Fixa CDB & Tesouro Selic, Banco BTG Pactual S.A. Saldo bruto.', valAnt: 35000.00, valAtual: 48200.00 },
            { id: 'bem-3', grupo: '01', codigo: '11', cnpj: '', disc: 'Apartamento residencial nº 82, Edifício Platinum Tower, Av. Paulista, São Paulo/SP. Matrícula 124.567 do 4º RGI.', valAnt: 420000.00, valAtual: 420000.00 },
            { id: 'bem-4', grupo: '02', codigo: '01', cnpj: '', disc: 'Veículo automotor BMW 320i M Sport, ano/modelo 2023, Placa FIN-2026, Chassi 9BW1234567890.', valAnt: 185000.00, valAtual: 185000.00 }
        ]);
    }

    if (!Storage.get(Storage.KEYS.IRPF_TRIBUTAVEIS)) {
        Storage.set(Storage.KEYS.IRPF_TRIBUTAVEIS, [
            { id: 'trib-1', cnpj: '12.345.678/0001-90', nome: 'TechCorp Inovações & Consultoria LTDA', rendimentos: 148500.00, inss: 11450.00, irrf: 27800.00, decimoTerceiro: 12375.00 }
        ]);
    }

    if (!Storage.get(Storage.KEYS.IRPF_ISENTOS)) {
        Storage.set(Storage.KEYS.IRPF_ISENTOS, [
            { id: 'isento-1', tipo: '09', fonte: 'TechCorp Inovações LTDA', cnpj: '12.345.678/0001-90', valor: 48000.00 },
            { id: 'isento-2', tipo: '12', fonte: 'Banco BTG Pactual S.A. (LCI/LCA)', cnpj: '30.306.294/0001-45', valor: 3840.50 }
        ]);
    }

    if (!Storage.get(Storage.KEYS.IRPF_PAGAMENTOS)) {
        Storage.set(Storage.KEYS.IRPF_PAGAMENTOS, [
            { id: 'pagto-1', codigo: '26', nome: 'Bradesco Saúde S.A.', doc: '00.415.900/0001-08', valor: 11520.00, reembolso: 0.00 },
            { id: 'pagto-2', codigo: '11', nome: 'Dr. Roberto Dentista & Associados', doc: '123.456.789-00', valor: 3400.00, reembolso: 0.00 },
            { id: 'pagto-3', codigo: '01', nome: 'Fundação Getulio Vargas - MBA Executivo', doc: '33.641.663/0001-44', valor: 4200.00, reembolso: 0.00 }
        ]);
    }

    if (!Storage.get(Storage.KEYS.IRPF_DIVIDAS)) {
        Storage.set(Storage.KEYS.IRPF_DIVIDAS, [
            { id: 'div-1', codigo: '11', disc: 'Financiamento Imobiliário Caixa Econômica Federal - Contrato nº 874521. Saldo devedor amortizado.', valAnt: 240000.00, valAtual: 215000.00 }
        ]);
    }
}

// ==========================================
// 3. UTILITY FUNCTIONS
// ==========================================
function uid() {
    return 'id_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}

function formatBRL(value, hidePrivacy = false) {
    if (hidePrivacy) return 'R$ ••••••';
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    }).format(value || 0);
}

function parseBRL(inputStr) {
    if (!inputStr) return 0;
    if (typeof inputStr === 'number') return inputStr;
    const clean = inputStr.replace(/[^\d,-]/g, '').replace(',', '.');
    return parseFloat(clean) || 0;
}

function getMonthKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function formatMonthYearLong(date) {
    const formatted = date.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
    return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

function formatDateDisplay(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateStr;
}

// Currency Input Mask
function setupCurrencyInputMask(inputElement) {
    inputElement.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (!value) {
            e.target.value = '';
            return;
        }
        value = (parseInt(value, 10) / 100).toFixed(2);
        e.target.value = value.replace('.', ',').replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.');
    });
}

// ==========================================
// 4. MAIN CORE APPLICATION
// ==========================================
const App = {
    currentDate: new Date(),
    currentPage: 'dashboard',
    charts: {},
    editingItemId: null,
    confirmActionCallback: null,
    isPrivacyActive: false,

    // Fast Data Getters
    get accounts() { return Storage.get(Storage.KEYS.ACCOUNTS) || []; },
    get cards() {
        const list = Storage.get(Storage.KEYS.CARDS) || [];
        return list.map(c => {
            if (!c.lastDigits) {
                c.lastDigits = c.id === 'crd-black' ? '9104' : (c.id === 'crd-infinite' ? '8842' : '4820');
            }
            return c;
        });
    },
    get categories() { return Storage.get(Storage.KEYS.CATEGORIES) || []; },
    get transactions() { return Storage.get(Storage.KEYS.TRANSACTIONS) || []; },
    get budgets() { return Storage.get(Storage.KEYS.BUDGETS) || []; },
    get settings() { return Storage.get(Storage.KEYS.SETTINGS) || { privacy: false }; },

    // IRPF Getters & Setters
    get irpfBens() { return Storage.get(Storage.KEYS.IRPF_BENS) || []; },
    get irpfTributaveis() { return Storage.get(Storage.KEYS.IRPF_TRIBUTAVEIS) || []; },
    get irpfIsentos() { return Storage.get(Storage.KEYS.IRPF_ISENTOS) || []; },
    get irpfPagamentos() { return Storage.get(Storage.KEYS.IRPF_PAGAMENTOS) || []; },
    get irpfDividas() { return Storage.get(Storage.KEYS.IRPF_DIVIDAS) || []; },

    saveAccounts(d) { Storage.set(Storage.KEYS.ACCOUNTS, d); },
    saveCards(d) { Storage.set(Storage.KEYS.CARDS, d); },
    saveCategories(d) { Storage.set(Storage.KEYS.CATEGORIES, d); },
    saveTransactions(d) { Storage.set(Storage.KEYS.TRANSACTIONS, d); },
    saveBudgets(d) { Storage.set(Storage.KEYS.BUDGETS, d); },

    saveIrpfBens(d) { Storage.set(Storage.KEYS.IRPF_BENS, d); },
    saveIrpfTributaveis(d) { Storage.set(Storage.KEYS.IRPF_TRIBUTAVEIS, d); },
    saveIrpfIsentos(d) { Storage.set(Storage.KEYS.IRPF_ISENTOS, d); },
    saveIrpfPagamentos(d) { Storage.set(Storage.KEYS.IRPF_PAGAMENTOS, d); },
    saveIrpfDividas(d) { Storage.set(Storage.KEYS.IRPF_DIVIDAS, d); },

    // Helpers
    getCategory(id) { return this.categories.find(c => c.id === id); },
    getAccount(id) { return this.accounts.find(a => a.id === id); },
    getCard(id) { return this.cards.find(c => c.id === id); },

    getMonthTransactions(targetDate = this.currentDate) {
        const key = getMonthKey(targetDate);
        return this.transactions.filter(t => t.date && t.date.startsWith(key));
    },

    // ==========================================
    // INITIALIZATION
    // ==========================================
    init() {
        seedDemoDataIfEmpty();
        this.isPrivacyActive = this.settings.privacy || false;
        this.updatePrivacyUI();

        this.bindEvents();
        this.updatePeriodHeader();
        this.updateSidebarMetrics();
        this.renderCurrentView();
    },

    // ==========================================
    // NAVIGATION CONTROLLER
    // ==========================================
    navigateTo(pageName) {
        this.currentPage = pageName;

        // View toggle
        document.querySelectorAll('.page-view').forEach(view => {
            view.classList.toggle('active', view.id === `page-${pageName}`);
        });

        // Sidebar link active state
        document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
            link.classList.toggle('active', link.dataset.page === pageName);
        });

        // Close mobile sidebar if open
        document.getElementById('sidebar').classList.remove('open');

        this.renderCurrentView();
    },

    renderCurrentView() {
        this.updatePeriodHeader();
        this.updateSidebarMetrics();

        switch (this.currentPage) {
            case 'dashboard':
                this.renderDashboardView();
                break;
            case 'transactions':
                this.renderTransactionsView();
                break;
            case 'accounts':
                this.renderAccountsView();
                break;
            case 'cards':
                this.renderCardsView();
                break;
            case 'budget':
                this.renderBudgetView();
                break;
            case 'categories':
                this.renderCategoriesView();
                break;
            case 'reports':
                this.renderReportsView();
                break;
            case 'irpf':
                this.renderIrpfView();
                break;
        }
    },

    // Period controls
    changePeriod(deltaMonths) {
        this.currentDate.setMonth(this.currentDate.getMonth() + deltaMonths);
        this.renderCurrentView();
    },

    resetToCurrentPeriod() {
        this.currentDate = new Date();
        this.renderCurrentView();
    },

    updatePeriodHeader() {
        const txt = formatMonthYearLong(this.currentDate);
        const el = document.getElementById('period-display-text');
        if (el) el.textContent = txt;
    },

    togglePrivacy() {
        this.isPrivacyActive = !this.isPrivacyActive;
        const s = this.settings;
        s.privacy = this.isPrivacyActive;
        Storage.set(Storage.KEYS.SETTINGS, s);
        this.updatePrivacyUI();
        this.renderCurrentView();
    },

    updatePrivacyUI() {
        const btn = document.getElementById('btn-toggle-privacy');
        if (btn) {
            btn.innerHTML = this.isPrivacyActive ? '<i class="fa-solid fa-eye-slash"></i>' : '<i class="fa-solid fa-eye"></i>';
        }
    },

    updateSidebarMetrics() {
        const totalNet = this.accounts.reduce((sum, a) => sum + (a.balance || 0), 0);
        const curMonthTxs = this.getMonthTransactions();
        const cardDueTotal = curMonthTxs.filter(t => t.cardId && t.type === 'expense').reduce((sum, t) => sum + (t.amount || 0), 0);

        const netEl = document.getElementById('sidebar-net-worth');
        const cardsEl = document.getElementById('sidebar-cards-due');
        const badgeCount = document.getElementById('badge-tx-count');

        if (netEl) netEl.textContent = formatBRL(totalNet, this.isPrivacyActive);
        if (cardsEl) cardsEl.textContent = formatBRL(cardDueTotal, this.isPrivacyActive);
        if (badgeCount) badgeCount.textContent = curMonthTxs.length;
    },

    // ==========================================
    // VIEW: DASHBOARD
    // ==========================================
    renderDashboardView() {
        const txs = this.getMonthTransactions();
        const totalBalance = this.accounts.reduce((s, a) => s + (a.balance || 0), 0);
        const totalIncome = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
        const totalExpense = txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
        const netSavings = totalIncome - totalExpense;
        const savingsRate = totalIncome > 0 ? ((netSavings / totalIncome) * 100).toFixed(1) : '0.0';
        const expenseRatio = totalIncome > 0 ? ((totalExpense / totalIncome) * 100).toFixed(1) : '0.0';

        // Update KPIs
        document.getElementById('kpi-total-balance').textContent = formatBRL(totalBalance, this.isPrivacyActive);
        document.getElementById('kpi-total-income').textContent = formatBRL(totalIncome, this.isPrivacyActive);
        document.getElementById('kpi-total-expense').textContent = formatBRL(totalExpense, this.isPrivacyActive);
        document.getElementById('kpi-net-savings').textContent = formatBRL(netSavings, this.isPrivacyActive);

        document.getElementById('kpi-accounts-count').textContent = `${this.accounts.length} contas integradas`;
        document.getElementById('kpi-expense-ratio').textContent = `${expenseRatio}% da receita`;
        document.getElementById('kpi-savings-rate').textContent = `${savingsRate}% taxa de poupança`;

        // Render Risk Level & Exposure Monitor
        this.renderRiskMonitor(totalIncome, totalExpense, totalBalance, txs);

        // Render Charts
        this.renderCashflowChart();
        this.renderDonutCategoriesChart(txs);

        // Render Cards Widget
        this.renderDashboardCardsWidget(txs);

        // Render Recent Table
        this.renderDashboardRecentLedger(txs);
    },

    // ==========================================
    // RISK MONITOR (DESPESA VS RECEITA)
    // ==========================================
    renderRiskMonitor(totalIncome, totalExpense, totalBalance, txs) {
        const container = document.getElementById('dashboard-risk-monitor');
        if (!container) return;

        const expenseRatio = totalIncome > 0 ? (totalExpense / totalIncome) * 100 : 0;
        const netSavings = totalIncome - totalExpense;
        const runwayMonths = totalExpense > 0 ? (totalBalance / totalExpense).toFixed(1) : null;

        let risk = {
            levelKey: 'low',
            levelName: 'Risco Mínimo',
            badgeClass: 'risk-badge-low',
            badgeText: 'Nível 1 • Saúde Ótima',
            color: '#10B981',
            pointerPct: 22,
            title: 'Equilíbrio e Saúde Financeira Excelente',
            diagnosis: `Suas despesas consom apenas ${expenseRatio.toFixed(1)}% das receitas. Você retém ${(100 - expenseRatio).toFixed(1)}% da sua renda líquida para expansão patrimonial.`,
            advice: 'Excelente disciplina orçamentária. Direcione o superávit mensal para aportes consistentes em ativos de longo prazo e fundos de investimento.',
            icon: 'fa-shield-halved'
        };

        if (totalIncome === 0 && totalExpense === 0) {
            risk = {
                levelKey: 'neutral',
                levelName: 'Sem Movimentação',
                badgeClass: 'risk-badge-neutral',
                badgeText: 'Sem Registros no Mês',
                color: '#64748B',
                pointerPct: 0,
                title: 'Aguardando Lançamentos Financeiros',
                diagnosis: 'Não foram encontrados lançamentos contábeis nesta competência para calcular o nível de risco.',
                advice: 'Cadastre suas receitas e despesas mensais para que o motor financeiro analise o nível de exposição e autonomia do seu caixa.',
                icon: 'fa-circle-info'
            };
        } else if (totalIncome === 0 && totalExpense > 0) {
            risk = {
                levelKey: 'critical',
                levelName: 'Risco Severo',
                badgeClass: 'risk-badge-critical',
                badgeText: 'Nível 5 • Ausência de Receitas',
                color: '#F43F5E',
                pointerPct: 100,
                title: 'Alerta: Despesas sem Entrada Registrada',
                diagnosis: `Foram registradas despesas de ${formatBRL(totalExpense, this.isPrivacyActive)}, porém nenhuma receita foi computada neste mês.`,
                advice: 'Ação necessária: Registre seu pró-labore, salário, dividendos ou faturamento para que o índice de sustentabilidade seja calibrado.',
                icon: 'fa-triangle-exclamation'
            };
        } else if (expenseRatio <= 50) {
            const gaugePosition = Math.max(5, Math.min(48, (expenseRatio / 50) * 48));
            risk = {
                levelKey: 'low',
                levelName: 'Risco Baixo',
                badgeClass: 'risk-badge-low',
                badgeText: 'Nível 1 • Risco Mínimo (Excelente)',
                color: '#10B981',
                pointerPct: gaugePosition,
                title: 'Estrutura Financeira Muito Sólida',
                diagnosis: `Suas despesas consom apenas ${expenseRatio.toFixed(1)}% da receita gerada. Você possui uma margem livre de ${(100 - expenseRatio).toFixed(1)}%, gerando superávit expressivo.`,
                advice: 'Mantenha essa proporção controlada. O capital livre é ideal para reinvestimento, compra de ativos e aceleração da independência financeira.',
                icon: 'fa-shield-halved'
            };
        } else if (expenseRatio <= 70) {
            const gaugePosition = 48 + ((expenseRatio - 50) / 20) * 20;
            risk = {
                levelKey: 'moderate',
                levelName: 'Risco Controlado',
                badgeClass: 'risk-badge-moderate',
                badgeText: 'Nível 2 • Faixa Equilibrada',
                color: '#06B6D4',
                pointerPct: gaugePosition,
                title: 'Orçamento Sustentável & Saudável',
                diagnosis: `Seu comprometimento é de ${expenseRatio.toFixed(1)}% da receita. Está dentro do padrão saudável da regra 50-30-20, reservando margem para poupar.`,
                advice: 'Mantenha o acompanhamento preventivo das metas por categoria para garantir que despesas variáveis não avancem sobre o superávit.',
                icon: 'fa-scale-balanced'
            };
        } else if (expenseRatio <= 85) {
            const gaugePosition = 68 + ((expenseRatio - 70) / 15) * 15;
            risk = {
                levelKey: 'warning',
                levelName: 'Risco em Alerta',
                badgeClass: 'risk-badge-warning',
                badgeText: 'Nível 3 • Atenção ao Consumo',
                color: '#F59E0B',
                pointerPct: gaugePosition,
                title: 'Alerta de Comprometimento Elevado',
                diagnosis: `Atenção: Seus gastos atingem ${expenseRatio.toFixed(1)}% da renda. A margem de segurança restante é de apenas ${(100 - expenseRatio).toFixed(1)}%, tornando você sensível a imprevistos.`,
                advice: 'Audite gastos não essenciais e contenha novas compras parceladas nos cartões de crédito para restabelecer uma margem protetiva superior a 25%.',
                icon: 'fa-triangle-exclamation'
            };
        } else if (expenseRatio <= 100) {
            const gaugePosition = 83 + ((expenseRatio - 85) / 15) * 15;
            risk = {
                levelKey: 'high',
                levelName: 'Risco Alto',
                badgeClass: 'risk-badge-high',
                badgeText: 'Nível 4 • Zona de Vulnerabilidade',
                color: '#F97316',
                pointerPct: gaugePosition,
                title: 'Alerta Severo: Renda Quase Esgotada',
                diagnosis: `Quase 100% da sua receita (${expenseRatio.toFixed(1)}%) está sendo consumida no período. Praticamente não há folga para emergências financeiras.`,
                advice: 'Estipule tetos rígidos de gastos imediatos, suspenda despesas discricionárias e evite entrar no rotativo do cartão ou cheque especial.',
                icon: 'fa-circle-exclamation'
            };
        } else {
            // > 100%
            risk = {
                levelKey: 'critical',
                levelName: 'Risco Crítico (Déficit)',
                badgeClass: 'risk-badge-critical',
                badgeText: 'Nível 5 • Déficit Operacional Ativo',
                color: '#F43F5E',
                pointerPct: 100,
                title: 'Déficit Ativo: Despesas Superam Receitas',
                diagnosis: `Alerta vermelho: Suas despesas excedem suas receitas em ${formatBRL(totalExpense - totalIncome, this.isPrivacyActive)} (${expenseRatio.toFixed(1)}% de comprometimento). Você está consumindo reservas ou gerando endividamento.`,
                advice: 'Ação emergencial imediata: Realize cortes profundos em despesas opcionais, renegocie contas a vencer e proteja seu saldo essencial de caixa.',
                icon: 'fa-ban'
            };
        }

        const runwayDisplay = runwayMonths ? (runwayMonths >= 60 ? '+5 anos' : `${runwayMonths} meses`) : 'N/A';
        const runwaySubtext = runwayMonths
            ? (runwayMonths >= 6 ? '🛡️ Reserva muito robusta' : (runwayMonths >= 3 ? '⚖️ Reserva adequada' : '⚠️ Reserva abaixo do ideal (mín. 6m)'))
            : 'Sem despesas base';

        const marginDisplay = totalIncome > 0 ? `${(100 - expenseRatio).toFixed(1)}%` : '0%';
        const marginColor = (100 - expenseRatio) >= 30 ? 'var(--color-positive)' : ((100 - expenseRatio) > 0 ? 'var(--color-warning)' : 'var(--color-negative)');

        container.innerHTML = `
            <div class="risk-monitor-card" style="--risk-color: ${risk.color};">
                <div class="risk-card-header">
                    <div class="risk-header-left">
                        <div class="risk-icon-box" style="background: ${risk.color}1f; color: ${risk.color}; border: 1px solid ${risk.color}40;">
                            <i class="fa-solid ${risk.icon}"></i>
                        </div>
                        <div class="risk-title-group">
                            <h3>Diagnóstico de Exposição & Nível de Risco</h3>
                            <p>${risk.title}</p>
                        </div>
                    </div>
                    <div class="risk-badge ${risk.badgeClass}">
                        <span class="risk-badge-dot"></span>
                        ${risk.badgeText}
                    </div>
                </div>

                <!-- Multi-Zone Thermometer / Scale Track -->
                <div class="risk-gauge-container">
                    <div class="risk-gauge-header-row">
                        <span>Termômetro de Exposição (Despesa / Receita)</span>
                        <span class="tabular-nums" style="color: ${risk.color}; font-size: 13px;">
                            ${totalIncome > 0 ? `${expenseRatio.toFixed(1)}% Comprometido` : 'Aguardando dados'}
                        </span>
                    </div>

                    <div class="risk-gauge-track">
                        <div class="risk-gauge-pointer" style="left: ${risk.pointerPct}%; border-color: ${risk.color}; box-shadow: 0 0 12px ${risk.color};" title="${risk.levelName}"></div>
                    </div>

                    <div class="risk-gauge-scale-legend">
                        <div class="scale-zone"><span class="scale-dot" style="background: #10B981;"></span> 0% - 50% Baixo</div>
                        <div class="scale-zone"><span class="scale-dot" style="background: #06B6D4;"></span> 50% - 70% Saudável</div>
                        <div class="scale-zone"><span class="scale-dot" style="background: #F59E0B;"></span> 70% - 85% Alerta</div>
                        <div class="scale-zone"><span class="scale-dot" style="background: #F97316;"></span> 85% - 100% Alto</div>
                        <div class="scale-zone"><span class="scale-dot" style="background: #F43F5E;"></span> > 100% Crítico</div>
                    </div>
                </div>

                <!-- 3 Executive Metrics -->
                <div class="risk-metrics-row">
                    <div class="risk-metric-box">
                        <span class="label">Taxa de Comprometimento</span>
                        <div class="val tabular-nums" style="color: ${risk.color};">${totalIncome > 0 ? `${expenseRatio.toFixed(1)}%` : '0.0%'}</div>
                        <div class="subtext">
                            <span>Margem livre:</span>
                            <span class="tabular-nums" style="font-weight: 700; color: ${marginColor};">${marginDisplay}</span>
                        </div>
                    </div>

                    <div class="risk-metric-box">
                        <span class="label">Autonomia de Liquidez (Runway)</span>
                        <div class="val tabular-nums">${runwayDisplay}</div>
                        <div class="subtext">${runwaySubtext}</div>
                    </div>

                    <div class="risk-metric-box">
                        <span class="label">Superávit / Saldo Operacional</span>
                        <div class="val tabular-nums ${netSavings >= 0 ? 'positive' : 'negative'}">
                            ${formatBRL(netSavings, this.isPrivacyActive)}
                        </div>
                        <div class="subtext">
                            ${netSavings >= 0 ? 'Geração de riqueza no mês' : 'Consumo de patrimônio no mês'}
                        </div>
                    </div>
                </div>

                <!-- Action Advisory Note -->
                <div class="risk-advisory-box" style="border-left: 3px solid ${risk.color};">
                    <i class="fa-solid fa-compass" style="color: ${risk.color};"></i>
                    <div class="risk-advisory-text">
                        <strong>Parecer Diagnóstico & Diretriz de Gestão:</strong>
                        <p>${risk.diagnosis}</p>
                        <p style="margin-top: 6px; font-weight: 500; color: var(--text-primary);">${risk.advice}</p>
                    </div>
                </div>
            </div>
        `;
    },

    renderCashflowChart() {
        const ctx = document.getElementById('chart-cashflow-main');
        if (!ctx) return;

        // Collect 6 months history
        const labels = [];
        const incomeSeries = [];
        const expenseSeries = [];

        for (let i = 5; i >= 0; i--) {
            const d = new Date(this.currentDate);
            d.setMonth(d.getMonth() - i);
            labels.push(d.toLocaleDateString('pt-BR', { month: 'short' }).toUpperCase());

            const mTransactions = this.getMonthTransactions(d);
            const inc = mTransactions.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
            const exp = mTransactions.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

            incomeSeries.push(inc);
            expenseSeries.push(exp);
        }

        if (this.charts.cashflow) this.charts.cashflow.destroy();

        this.charts.cashflow = new Chart(ctx, {
            type: 'bar',
            data: {
                labels,
                datasets: [
                    {
                        label: 'Receitas',
                        data: incomeSeries,
                        backgroundColor: 'rgba(16, 185, 129, 0.85)',
                        borderRadius: 4,
                        barPercentage: 0.6,
                        categoryPercentage: 0.7
                    },
                    {
                        label: 'Despesas',
                        data: expenseSeries,
                        backgroundColor: 'rgba(244, 63, 94, 0.85)',
                        borderRadius: 4,
                        barPercentage: 0.6,
                        categoryPercentage: 0.7
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#162032',
                        borderColor: 'rgba(255,255,255,0.15)',
                        borderWidth: 1,
                        titleColor: '#F8FAFC',
                        bodyColor: '#94A3B8',
                        padding: 10,
                        callbacks: {
                            label: (context) => ` ${context.dataset.label}: ${formatBRL(context.raw, false)}`
                        }
                    }
                },
                scales: {
                    x: {
                        grid: { display: false },
                        ticks: { color: '#64748B', font: { family: 'Plus Jakarta Sans', size: 11, weight: '600' } }
                    },
                    y: {
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: {
                            color: '#64748B',
                            font: { family: 'Plus Jakarta Sans', size: 11 },
                            callback: (v) => v >= 1000 ? (v / 1000).toFixed(0) + 'k' : v
                        }
                    }
                }
            }
        });
    },

    renderDonutCategoriesChart(txs) {
        const ctx = document.getElementById('chart-categories-donut');
        const breakdownList = document.getElementById('donut-breakdown-list');
        if (!ctx || !breakdownList) return;

        const expenses = txs.filter(t => t.type === 'expense');
        const totalExp = expenses.reduce((s, t) => s + t.amount, 0);

        const categoryMap = {};
        expenses.forEach(t => {
            const cat = this.getCategory(t.categoryId);
            const name = cat ? cat.name : 'Geral';
            if (!categoryMap[name]) categoryMap[name] = 0;
            categoryMap[name] += t.amount;
        });

        const sorted = Object.entries(categoryMap).sort((a, b) => b[1] - a[1]);
        const labels = sorted.map(s => s[0]);
        const data = sorted.map(s => s[1]);

        const enterpriseColors = ['#10B981', '#3B82F6', '#8B5CF6', '#F59E0B', '#F43F5E', '#06B6D4', '#EC4899', '#64748B'];

        if (this.charts.donut) this.charts.donut.destroy();

        if (data.length === 0) {
            breakdownList.innerHTML = `<div class="empty-state-panel" style="padding: 20px;"><p>Nenhum lançamento de despesa neste mês.</p></div>`;
            return;
        }

        this.charts.donut = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels,
                datasets: [{
                    data,
                    backgroundColor: enterpriseColors.slice(0, data.length),
                    borderWidth: 2,
                    borderColor: '#111827',
                    hoverOffset: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '72%',
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        backgroundColor: '#162032',
                        borderColor: 'rgba(255,255,255,0.15)',
                        borderWidth: 1,
                        callbacks: {
                            label: (ctx) => ` ${ctx.label}: ${formatBRL(ctx.raw, false)}`
                        }
                    }
                }
            }
        });

        // Breakdown Table
        breakdownList.innerHTML = sorted.map(([name, val], idx) => {
            const pct = totalExp > 0 ? ((val / totalExp) * 100).toFixed(1) : 0;
            const color = enterpriseColors[idx % enterpriseColors.length];
            return `
                <div class="breakdown-row">
                    <span class="breakdown-cat">
                        <span class="breakdown-dot" style="background:${color}"></span>
                        <span>${name}</span>
                    </span>
                    <span class="breakdown-val tabular-nums">${pct}% • ${formatBRL(val, this.isPrivacyActive)}</span>
                </div>
            `;
        }).join('');
    },

    renderDashboardCardsWidget(txs) {
        const container = document.getElementById('dash-cards-container');
        if (!container) return;

        const cards = this.cards;
        if (cards.length === 0) {
            container.innerHTML = `<div class="empty-state-panel" style="padding: 24px;"><p>Nenhum cartão cadastrado.</p><button class="btn btn-outline" onclick="App.openCardModal()">Adicionar Cartão</button></div>`;
            return;
        }

        container.innerHTML = cards.map(c => {
            const cardTxs = txs.filter(t => t.cardId === c.id);
            const invoiceSum = cardTxs.reduce((s, t) => s + t.amount, 0);
            const available = Math.max(0, (c.limit || 0) - invoiceSum);
            const usagePct = c.limit > 0 ? Math.min(100, (invoiceSum / c.limit) * 100) : 0;

            return `
                <div class="pro-card-compact">
                    <div class="card-top-meta">
                        <div class="card-chip"></div>
                        <div style="display: flex; align-items: center; gap: 8px;">
                            <div class="card-brand-badge">${c.brand || 'Card'}</div>
                            <button class="btn btn-ghost-sm" title="Editar Cartão" onclick="App.openCardModal('${c.id}')" style="background:transparent; border:none; cursor:pointer; padding:2px 6px; border-radius:4px; opacity:0.7; color: var(--text-muted);" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.7'">
                                <i class="fa-solid fa-pen" style="font-size:11px;"></i>
                            </button>
                            <button class="btn btn-ghost-sm" title="Remover Cartão" onclick="App.deleteCard('${c.id}')" style="background:transparent; border:none; cursor:pointer; padding:2px 6px; border-radius:4px; opacity:0.7;" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.7'">
                                <i class="fa-solid fa-trash-can" style="font-size:11px; color:var(--color-negative);"></i>
                            </button>
                        </div>
                    </div>
                    <div class="card-name-title">${c.name}</div>
                    <div class="card-num-masked">•••• •••• •••• ${c.lastDigits || '••••'}</div>

                    <div class="card-financials">
                        <div class="fin-col">
                            <span>Fatura Atual</span>
                            <span class="tabular-nums val-danger">${formatBRL(invoiceSum, this.isPrivacyActive)}</span>
                        </div>
                        <div class="fin-col">
                            <span>Disponível</span>
                            <span class="tabular-nums">${formatBRL(available, this.isPrivacyActive)}</span>
                        </div>
                        <div class="fin-col">
                            <span>Limite Total</span>
                            <span class="tabular-nums">${formatBRL(c.limit, this.isPrivacyActive)}</span>
                        </div>
                    </div>

                    <div class="card-gauge-track">
                        <div class="card-gauge-fill" style="width: ${usagePct}%;"></div>
                    </div>

                    <div class="card-cycle-dates">
                        <span>Melhor compra dia ${c.closingDay}</span>
                        <span>Vencimento dia ${c.dueDay}</span>
                    </div>
                </div>
            `;
        }).join('');
    },

    renderDashboardRecentLedger(txs) {
        const tbody = document.getElementById('dash-recent-transactions');
        if (!tbody) return;

        const recents = [...txs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

        if (recents.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" class="text-center" style="padding: 28px; color: var(--text-muted);">Nenhuma movimentação registrada neste período.</td></tr>`;
            return;
        }

        tbody.innerHTML = recents.map(t => {
            const cat = this.getCategory(t.categoryId);
            const acc = this.getAccount(t.accountId);
            const crd = t.cardId ? this.getCard(t.cardId) : null;
            const originText = crd ? crd.name : (acc ? acc.name : '—');
            const sign = t.type === 'expense' ? '- ' : (t.type === 'income' ? '+ ' : '');
            const amountClass = t.type === 'expense' ? 'negative' : (t.type === 'income' ? 'positive' : 'transfer');

            return `
                <tr>
                    <td class="tabular-nums" style="font-weight: 500;">${formatDateDisplay(t.date)}</td>
                    <td>
                        <div class="tx-cell-desc">
                            <span class="tx-main-text">${t.description}</span>
                            <span class="tx-cat-badge">
                                <i class="fa-solid ${cat ? cat.icon : 'fa-tag'}"></i> ${cat ? cat.name : (t.type === 'transfer' ? 'Transferência Interna' : 'Geral')}
                            </span>
                        </div>
                    </td>
                    <td>
                        <span class="tx-origin-badge">
                            <i class="fa-solid ${crd ? 'fa-credit-card' : 'fa-building-columns'}"></i> ${originText}
                        </span>
                    </td>
                    <td>
                        <span class="status-badge ${t.paid ? 'paid' : 'pending'}">
                            <i class="fa-solid ${t.paid ? 'fa-circle-check' : 'fa-clock'}"></i> ${t.paid ? 'Efetivado' : 'Agendado'}
                        </span>
                    </td>
                    <td class="text-right">
                        <span class="amount-display ${amountClass} tabular-nums">
                            ${sign}${formatBRL(t.amount, this.isPrivacyActive)}
                        </span>
                    </td>
                </tr>
            `;
        }).join('');
    },

    // ==========================================
    // VIEW: TRANSACTIONS (LIVRO CAIXA)
    // ==========================================
    renderTransactionsView() {
        const allMonthTxs = this.getMonthTransactions();
        let filtered = [...allMonthTxs];

        // Search text
        const searchInput = document.getElementById('tx-search-input');
        const q = searchInput ? searchInput.value.toLowerCase().trim() : '';
        if (q) {
            filtered = filtered.filter(t => {
                const desc = (t.description || '').toLowerCase();
                const notes = (t.notes || '').toLowerCase();
                const cat = this.getCategory(t.categoryId);
                const catName = cat ? cat.name.toLowerCase() : '';
                return desc.includes(q) || notes.includes(q) || catName.includes(q);
            });
        }

        // Filter Type
        const typeFilter = document.getElementById('filter-type-select').value;
        if (typeFilter && typeFilter !== 'all') {
            filtered = filtered.filter(t => t.type === typeFilter);
        }

        // Filter Account
        const accFilter = document.getElementById('filter-account-select').value;
        if (accFilter) {
            filtered = filtered.filter(t => t.accountId === accFilter || t.accountToId === accFilter);
        }

        // Filter Category
        const catFilter = document.getElementById('filter-category-select').value;
        if (catFilter) {
            filtered = filtered.filter(t => t.categoryId === catFilter);
        }

        // Filter Status
        const statusFilter = document.getElementById('filter-status-select').value;
        if (statusFilter && statusFilter !== 'all') {
            const isPaid = statusFilter === 'paid';
            filtered = filtered.filter(t => Boolean(t.paid) === isPaid);
        }

        // Populate selects if needed
        this.populateTransactionFilterSelects();

        // Calculate filter summary
        const inSum = filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
        const outSum = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
        const balSum = inSum - outSum;

        document.getElementById('filter-stat-count').textContent = filtered.length;
        document.getElementById('filter-stat-in').textContent = formatBRL(inSum, this.isPrivacyActive);
        document.getElementById('filter-stat-out').textContent = formatBRL(outSum, this.isPrivacyActive);
        document.getElementById('filter-stat-balance').textContent = formatBRL(balSum, this.isPrivacyActive);

        // Sort descending by date
        filtered.sort((a, b) => b.date.localeCompare(a.date));

        // Render Rows
        const tbody = document.getElementById('transactions-ledger-body');
        const emptyState = document.getElementById('tx-empty-state');

        if (filtered.length === 0) {
            tbody.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        tbody.innerHTML = filtered.map(t => {
            const cat = this.getCategory(t.categoryId);
            const acc = this.getAccount(t.accountId);
            const accTo = this.getAccount(t.accountToId);
            const crd = t.cardId ? this.getCard(t.cardId) : null;

            let methodText = '—';
            if (t.type === 'transfer') {
                methodText = `${acc ? acc.name : ''} ➔ ${accTo ? accTo.name : ''}`;
            } else if (crd) {
                methodText = crd.name;
            } else if (acc) {
                methodText = acc.name;
            }

            const sign = t.type === 'expense' ? '- ' : (t.type === 'income' ? '+ ' : '');
            const amountClass = t.type === 'expense' ? 'negative' : (t.type === 'income' ? 'positive' : 'transfer');

            return `
                <tr>
                    <td class="tabular-nums" style="font-weight: 500;">${formatDateDisplay(t.date)}</td>
                    <td>
                        <div class="tx-cell-desc">
                            <span class="tx-main-text">${t.description}</span>
                            <span class="tx-cat-badge">
                                <i class="fa-solid ${cat ? cat.icon : 'fa-tag'}"></i> ${cat ? cat.name : (t.type === 'transfer' ? 'Transferência' : 'Geral')}
                            </span>
                        </div>
                    </td>
                    <td>
                        <span class="tx-origin-badge">
                            <i class="fa-solid ${crd ? 'fa-credit-card' : 'fa-building-columns'}"></i> ${methodText}
                        </span>
                    </td>
                    <td>
                        <span class="status-badge ${t.paid ? 'paid' : 'pending'}">
                            <i class="fa-solid ${t.paid ? 'fa-circle-check' : 'fa-clock'}"></i> ${t.paid ? 'Efetivado' : 'Agendado'}
                        </span>
                    </td>
                    <td class="text-right">
                        <span class="amount-display ${amountClass} tabular-nums">
                            ${sign}${formatBRL(t.amount, this.isPrivacyActive)}
                        </span>
                    </td>
                    <td class="text-center">
                        <div class="table-row-actions">
                            <button class="action-btn-mini" title="Editar" onclick="App.openTransactionModal('${t.type}', '${t.id}')">
                                <i class="fa-solid fa-pen-to-square"></i>
                            </button>
                            <button class="action-btn-mini danger" title="Excluir" onclick="App.deleteTransaction('${t.id}')">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    },

    populateTransactionFilterSelects() {
        const accSelect = document.getElementById('filter-account-select');
        const catSelect = document.getElementById('filter-category-select');

        const currentAcc = accSelect.value;
        const currentCat = catSelect.value;

        accSelect.innerHTML = `<option value="">Todas as Contas</option>` +
            this.accounts.map(a => `<option value="${a.id}" ${a.id === currentAcc ? 'selected' : ''}>${a.name}</option>`).join('');

        catSelect.innerHTML = `<option value="">Todas as Categorias</option>` +
            this.categories.map(c => `<option value="${c.id}" ${c.id === currentCat ? 'selected' : ''}>${c.name}</option>`).join('');
    },

    // ==========================================
    // VIEW: ACCOUNTS
    // ==========================================
    renderAccountsView() {
        const accounts = this.accounts;
        const total = accounts.reduce((s, a) => s + (a.balance || 0), 0);
        const checking = accounts.filter(a => a.type === 'checking').reduce((s, a) => s + (a.balance || 0), 0);
        const investments = accounts.filter(a => a.type === 'investment' || a.type === 'savings').reduce((s, a) => s + (a.balance || 0), 0);

        document.getElementById('accounts-page-total').textContent = formatBRL(total, this.isPrivacyActive);
        document.getElementById('accounts-checking-total').textContent = formatBRL(checking, this.isPrivacyActive);
        document.getElementById('accounts-investment-total').textContent = formatBRL(investments, this.isPrivacyActive);

        const container = document.getElementById('accounts-grid-container');
        if (!container) return;

        if (accounts.length === 0) {
            container.innerHTML = `<div class="empty-state-panel span-12"><p>Nenhuma conta cadastrada.</p></div>`;
            return;
        }

        const typeLabels = { checking: 'Conta Corrente', savings: 'Poupança', investment: 'Custódia / Investimentos', wallet: 'Cofre Físico' };

        container.innerHTML = accounts.map(a => {
            return `
                <div class="account-exec-card">
                    <div class="acc-card-header">
                        <div class="acc-icon-box" style="background:${a.color || '#3B82F6'};">
                            <i class="fa-solid ${a.icon || 'fa-building-columns'}"></i>
                        </div>
                        <div style="text-align: right;">
                            <span class="status-badge paid"><i class="fa-solid fa-check"></i> Integrada</span>
                        </div>
                    </div>
                    <div class="acc-card-name">${a.name}</div>
                    <div class="acc-card-type">${typeLabels[a.type] || a.type}</div>

                    <div class="acc-card-balance">
                        <span class="acc-balance-label">Disponibilidade</span>
                        <span class="acc-balance-amount tabular-nums">${formatBRL(a.balance, this.isPrivacyActive)}</span>
                    </div>

                    <div class="acc-card-actions">
                        <button class="btn btn-outline" style="font-size:11px; padding: 4px 10px;" onclick="App.openAccountModal('${a.id}')">
                            <i class="fa-solid fa-pen"></i> Ajustar
                        </button>
                        <button class="btn btn-outline" style="font-size:11px; padding: 4px 10px; color: var(--color-negative);" onclick="App.deleteAccount('${a.id}')">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
            `;
        }).join('');
    },

    // ==========================================
    // VIEW: CARDS
    // ==========================================
    renderCardsView() {
        const cards = this.cards;
        const txs = this.getMonthTransactions();
        const totalInvoice = txs.filter(t => t.cardId).reduce((s, t) => s + t.amount, 0);
        const totalLimit = cards.reduce((s, c) => s + (c.limit || 0), 0);
        const availableGlobal = Math.max(0, totalLimit - totalInvoice);
        const utilization = totalLimit > 0 ? ((totalInvoice / totalLimit) * 100).toFixed(1) : '0.0';

        document.getElementById('cards-kpi-invoices').textContent = formatBRL(totalInvoice, this.isPrivacyActive);
        document.getElementById('cards-kpi-limit-total').textContent = formatBRL(totalLimit, this.isPrivacyActive);
        document.getElementById('cards-kpi-limit-available').textContent = formatBRL(availableGlobal, this.isPrivacyActive);
        document.getElementById('cards-kpi-utilization').textContent = `${utilization}%`;

        const container = document.getElementById('cards-grid-container');
        if (!container) return;

        if (cards.length === 0) {
            container.innerHTML = `<div class="empty-state-panel span-12"><p>Nenhum cartão cadastrado no momento.</p></div>`;
            return;
        }

        container.innerHTML = cards.map(c => {
            const cardTxs = txs.filter(t => t.cardId === c.id);
            const invoiceSum = cardTxs.reduce((s, t) => s + t.amount, 0);
            const available = Math.max(0, (c.limit || 0) - invoiceSum);
            const usagePct = c.limit > 0 ? Math.min(100, Math.round((invoiceSum / c.limit) * 100)) : 0;

            return `
                <div class="virtual-card-wrapper">
                    <div class="virtual-card-pro theme-${c.theme || 'titanium'}">
                        <div class="vc-header">
                            <div class="vc-chip-row">
                                <div class="card-chip"></div>
                                <i class="fa-solid fa-wifi vc-contactless"></i>
                            </div>
                            <span class="vc-brand-logo">${c.brand || 'CARD'}</span>
                        </div>

                        <div class="vc-body">
                            <div class="vc-number-masked">•••• •••• •••• ${c.lastDigits || '••••'}</div>
                            <div class="vc-holder-name">${c.name}</div>
                        </div>

                        <div class="vc-footer">
                            <div>
                                <span class="vc-metric-label">Fatura Atual (Fech. Dia ${c.closingDay})</span>
                                <span class="vc-metric-val tabular-nums">${formatBRL(invoiceSum, this.isPrivacyActive)}</span>
                            </div>
                            <div style="text-align: right;">
                                <span class="vc-metric-label">Vencimento</span>
                                <span style="font-size: 13px; font-weight: 700;">Dia ${c.dueDay}</span>
                            </div>
                        </div>
                    </div>

                    <div class="card-management-panel">
                        <div class="card-mgmt-limits">
                            <div class="mgmt-col">
                                <span class="mgmt-label">Limite Total</span>
                                <span class="mgmt-val tabular-nums">${formatBRL(c.limit, this.isPrivacyActive)}</span>
                            </div>
                            <div class="mgmt-col">
                                <span class="mgmt-label">Disponível</span>
                                <span class="mgmt-val tabular-nums" style="color: var(--color-positive);">${formatBRL(available, this.isPrivacyActive)}</span>
                            </div>
                            <div class="mgmt-col">
                                <span class="mgmt-label">Comprometido</span>
                                <span class="mgmt-val tabular-nums">${usagePct}%</span>
                            </div>
                        </div>

                        <div class="card-mgmt-actions">
                            <button class="btn btn-outline" style="font-size: 12px; padding: 6px 12px; flex: 1;" onclick="App.openCardModal('${c.id}')">
                                <i class="fa-solid fa-sliders"></i> Ajustar Limite
                            </button>
                            <button class="btn btn-outline btn-danger-subtle" style="font-size: 12px; padding: 6px 12px;" title="Remover Cartão" onclick="App.deleteCard('${c.id}')">
                                <i class="fa-solid fa-trash-can"></i> Remover
                            </button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    },

    // ==========================================
    // VIEW: BUDGET (ORÇAMENTOS)
    // ==========================================
    renderBudgetView() {
        const monthKey = getMonthKey(this.currentDate);
        const budgets = this.budgets.filter(b => b.month === monthKey);
        const txs = this.getMonthTransactions().filter(t => t.type === 'expense');

        let totalAllocated = 0;
        let totalSpent = 0;

        const items = budgets.map(b => {
            const cat = this.getCategory(b.categoryId);
            if (!cat) return null;
            const spent = txs.filter(t => t.categoryId === b.categoryId).reduce((s, t) => s + t.amount, 0);
            totalAllocated += b.amount;
            totalSpent += spent;
            const pct = b.amount > 0 ? Math.min(100, (spent / b.amount) * 100) : 0;
            return { ...b, cat, spent, pct };
        }).filter(Boolean);

        const remaining = totalAllocated - totalSpent;
        const totalPct = totalAllocated > 0 ? Math.min(100, (totalSpent / totalAllocated) * 100) : 0;

        document.getElementById('budget-sum-total').textContent = formatBRL(totalAllocated, this.isPrivacyActive);
        document.getElementById('budget-sum-spent').textContent = formatBRL(totalSpent, this.isPrivacyActive);
        document.getElementById('budget-sum-remaining').textContent = formatBRL(remaining, this.isPrivacyActive);
        document.getElementById('budget-sum-pct').textContent = `${totalPct.toFixed(1)}%`;

        const fill = document.getElementById('budget-master-fill');
        if (fill) {
            fill.style.width = `${totalPct}%`;
            fill.style.background = totalPct > 90 ? 'var(--color-negative)' : (totalPct > 75 ? 'var(--color-warning)' : 'var(--color-primary)');
        }

        const grid = document.getElementById('budget-grid-container');
        if (!grid) return;

        if (items.length === 0) {
            grid.innerHTML = `<div class="empty-state-panel span-12"><p>Nenhuma meta orçamentária estipulada para ${formatMonthYearLong(this.currentDate)}.</p></div>`;
            return;
        }

        grid.innerHTML = items.map(item => {
            const barColor = item.pct > 90 ? 'var(--color-negative)' : (item.pct > 75 ? 'var(--color-warning)' : 'var(--color-primary)');
            return `
                <div class="budget-exec-card">
                    <div class="budget-card-top">
                        <span class="budget-cat-name">
                            <i class="fa-solid ${item.cat.icon}"></i> ${item.cat.name}
                        </span>
                        <span class="status-badge ${item.pct > 100 ? 'danger' : 'paid'}">
                            ${item.pct.toFixed(0)}% Utilizado
                        </span>
                    </div>

                    <div class="budget-card-vals">
                        <span class="budget-spent-txt tabular-nums">${formatBRL(item.spent, this.isPrivacyActive)}</span>
                        <span class="budget-limit-txt tabular-nums"> de ${formatBRL(item.amount, this.isPrivacyActive)}</span>
                    </div>

                    <div class="master-progress-track" style="height: 6px;">
                        <div class="master-progress-fill" style="width: ${item.pct}%; background: ${barColor};"></div>
                    </div>
                </div>
            `;
        }).join('');
    },

    // ==========================================
    // VIEW: CATEGORIES
    // ==========================================
    renderCategoriesView() {
        const activeTab = document.querySelector('.category-tabs-nav .tab-button.active');
        const selectedType = activeTab ? activeTab.dataset.catType : 'expense';

        const expenses = this.categories.filter(c => c.type === 'expense');
        const incomes = this.categories.filter(c => c.type === 'income');

        document.getElementById('cat-count-expense').textContent = expenses.length;
        document.getElementById('cat-count-income').textContent = incomes.length;

        const currentList = selectedType === 'expense' ? expenses : incomes;
        const container = document.getElementById('categories-grid-container');

        container.innerHTML = currentList.map(c => `
            <div class="category-pro-item">
                <div class="cat-left-info">
                    <div class="cat-icon-chip">
                        <i class="fa-solid ${c.icon || 'fa-tag'}"></i>
                    </div>
                    <span class="cat-label-text">${c.name}</span>
                </div>
                <button class="action-btn-mini danger" title="Remover" onclick="App.deleteCategory('${c.id}')">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `).join('');
    },

    // ==========================================
    // VIEW: REPORTS (DRE & BI)
    // ==========================================
    renderReportsView() {
        const txs = this.getMonthTransactions();
        const totalInc = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
        const totalExp = txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
        const netOperating = totalInc - totalExp;

        // DRE Render
        const dreContainer = document.getElementById('dre-container');
        if (dreContainer) {
            dreContainer.innerHTML = `
                <div class="dre-row header-row">
                    <span>(+) RECEITA BRUTA OPERACIONAL</span>
                    <span class="tabular-nums">${formatBRL(totalInc, this.isPrivacyActive)}</span>
                </div>
                ${this.categories.filter(c => c.type === 'income').map(c => {
                    const cVal = txs.filter(t => t.categoryId === c.id).reduce((s, t) => s + t.amount, 0);
                    if (cVal === 0) return '';
                    return `
                        <div class="dre-row indent">
                            <span>${c.name}</span>
                            <span class="tabular-nums">${formatBRL(cVal, this.isPrivacyActive)}</span>
                        </div>
                    `;
                }).join('')}

                <div class="dre-row header-row" style="margin-top: 16px;">
                    <span>(-) DESPESAS OPERACIONAIS</span>
                    <span class="tabular-nums" style="color: var(--color-negative);">${formatBRL(totalExp, this.isPrivacyActive)}</span>
                </div>
                ${this.categories.filter(c => c.type === 'expense').map(c => {
                    const cVal = txs.filter(t => t.categoryId === c.id).reduce((s, t) => s + t.amount, 0);
                    if (cVal === 0) return '';
                    return `
                        <div class="dre-row indent">
                            <span>${c.name}</span>
                            <span class="tabular-nums">${formatBRL(cVal, this.isPrivacyActive)}</span>
                        </div>
                    `;
                }).join('')}

                <div class="dre-row total-row">
                    <span>(=) RESULTADO LÍQUIDO DO EXERCÍCIO</span>
                    <span class="tabular-nums ${netOperating >= 0 ? 'positive' : 'negative'}">
                        ${formatBRL(netOperating, this.isPrivacyActive)}
                    </span>
                </div>
            `;
        }

        // Annual Net Chart
        const chartCtx = document.getElementById('chart-annual-net');
        if (chartCtx) {
            const labels = [];
            const netSeries = [];

            for (let i = 11; i >= 0; i--) {
                const d = new Date(this.currentDate);
                d.setMonth(d.getMonth() - i);
                labels.push(d.toLocaleDateString('pt-BR', { month: 'short' }).toUpperCase());

                const mTxs = this.getMonthTransactions(d);
                const inc = mTxs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
                const exp = mTxs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
                netSeries.push(inc - exp);
            }

            if (this.charts.annual) this.charts.annual.destroy();

            this.charts.annual = new Chart(chartCtx, {
                type: 'line',
                data: {
                    labels,
                    datasets: [{
                        label: 'Resultado Líquido',
                        data: netSeries,
                        borderColor: '#10B981',
                        backgroundColor: 'rgba(16, 185, 129, 0.1)',
                        fill: true,
                        tension: 0.3,
                        pointRadius: 4,
                        pointHoverRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: '#162032',
                            borderColor: 'rgba(255,255,255,0.15)',
                            borderWidth: 1,
                            callbacks: {
                                label: (ctx) => ` Resultado: ${formatBRL(ctx.raw, false)}`
                            }
                        }
                    },
                    scales: {
                        x: {
                            grid: { display: false },
                            ticks: { color: '#64748B', font: { family: 'Plus Jakarta Sans', size: 10 } }
                        },
                        y: {
                            grid: { color: 'rgba(255, 255, 255, 0.05)' },
                            ticks: {
                                color: '#64748B',
                                font: { family: 'Plus Jakarta Sans', size: 10 },
                                callback: (v) => formatBRL(v)
                            }
                        }
                    }
                }
            });
        }
    },

    // ==========================================
    // VIEW: IMPOSTO DE RENDA (GOV.BR / RECEITA FEDERAL)
    // ==========================================
    calcIrpfAnnualTax(base) {
        if (base <= 28559.70) return 0;
        if (base <= 35541.70) return Math.max(0, (base * 0.075) - 2141.98);
        if (base <= 46906.80) return Math.max(0, (base * 0.150) - 4807.61);
        if (base <= 58749.40) return Math.max(0, (base * 0.225) - 8325.62);
        return Math.max(0, (base * 0.275) - 11263.09);
    },

    renderIrpfView() {
        const tributaveis = this.irpfTributaveis;
        const pagamentos = this.irpfPagamentos;

        // 1. Rendimentos e IRRF
        const totalRendimentos = tributaveis.reduce((s, t) => s + (t.rendimentos || 0), 0);
        const totalIrrfRetido = tributaveis.reduce((s, t) => s + (t.irrf || 0), 0);
        const totalInss = tributaveis.reduce((s, t) => s + (t.inss || 0), 0);

        // 2. Deduções Legais (Saúde sem teto + Educação limitada a R$ 3.561,50)
        let totalDeducaoSaude = 0;
        let totalDeducaoEdu = 0;
        let outrasDeducoes = 0;

        pagamentos.forEach(p => {
            const v = Math.max(0, (p.valor || 0) - (p.reembolso || 0));
            if (['10', '11', '21', '26'].includes(p.codigo)) {
                totalDeducaoSaude += v;
            } else if (p.codigo === '01') {
                totalDeducaoEdu += Math.min(v, 3561.50);
            } else {
                outrasDeducoes += v;
            }
        });

        const totalDeducoesLegais = totalInss + totalDeducaoSaude + totalDeducaoEdu + outrasDeducoes;

        // 3. Apuração por Deduções Legais
        const baseLegal = Math.max(0, totalRendimentos - totalDeducoesLegais);
        const impostoDevidoLegal = this.calcIrpfAnnualTax(baseLegal);
        const resultadoLegal = totalIrrfRetido - impostoDevidoLegal; // Positivo = Restituir, Negativo = Pagar

        // 4. Apuração por Desconto Simplificado (20% limitado a R$ 16.754,34)
        const descontoSimplificado = Math.min(totalRendimentos * 0.20, 16754.34);
        const baseSimpl = Math.max(0, totalRendimentos - descontoSimplificado);
        const impostoDevidoSimpl = this.calcIrpfAnnualTax(baseSimpl);
        const resultadoSimpl = totalIrrfRetido - impostoDevidoSimpl;

        // Determine recommended option
        const isLegalBetter = resultadoLegal >= resultadoSimpl;

        // Update Comparative UI
        document.getElementById('irpf-legal-income').textContent = formatBRL(totalRendimentos, this.isPrivacyActive);
        document.getElementById('irpf-legal-deductions').textContent = `- ${formatBRL(totalDeducoesLegais, this.isPrivacyActive)}`;
        document.getElementById('irpf-legal-base').textContent = formatBRL(baseLegal, this.isPrivacyActive);
        document.getElementById('irpf-legal-due').textContent = formatBRL(impostoDevidoLegal, this.isPrivacyActive);
        document.getElementById('irpf-legal-withheld').textContent = `- ${formatBRL(totalIrrfRetido, this.isPrivacyActive)}`;

        const legalResultLabel = document.getElementById('irpf-legal-result-label');
        const legalResultVal = document.getElementById('irpf-legal-result-val');
        if (resultadoLegal >= 0) {
            legalResultLabel.textContent = 'Imposto a Restituir';
            legalResultVal.className = 'result-val positive tabular-nums';
            legalResultVal.textContent = formatBRL(resultadoLegal, this.isPrivacyActive);
        } else {
            legalResultLabel.textContent = 'Saldo de Imposto a Pagar';
            legalResultVal.className = 'result-val negative tabular-nums';
            legalResultVal.textContent = formatBRL(Math.abs(resultadoLegal), this.isPrivacyActive);
        }

        document.getElementById('irpf-simpl-income').textContent = formatBRL(totalRendimentos, this.isPrivacyActive);
        document.getElementById('irpf-simpl-deductions').textContent = `- ${formatBRL(descontoSimplificado, this.isPrivacyActive)}`;
        document.getElementById('irpf-simpl-base').textContent = formatBRL(baseSimpl, this.isPrivacyActive);
        document.getElementById('irpf-simpl-due').textContent = formatBRL(impostoDevidoSimpl, this.isPrivacyActive);
        document.getElementById('irpf-simpl-withheld').textContent = `- ${formatBRL(totalIrrfRetido, this.isPrivacyActive)}`;

        const simplResultLabel = document.getElementById('irpf-simpl-result-label');
        const simplResultVal = document.getElementById('irpf-simpl-result-val');
        if (resultadoSimpl >= 0) {
            simplResultLabel.textContent = 'Imposto a Restituir';
            simplResultVal.className = 'result-val positive tabular-nums';
            simplResultVal.textContent = formatBRL(resultadoSimpl, this.isPrivacyActive);
        } else {
            simplResultLabel.textContent = 'Saldo de Imposto a Pagar';
            simplResultVal.className = 'result-val negative tabular-nums';
            simplResultVal.textContent = formatBRL(Math.abs(resultadoSimpl), this.isPrivacyActive);
        }

        // Highlight recommended card
        const boxLegal = document.getElementById('box-deducoes-legais');
        const boxSimpl = document.getElementById('box-desconto-simplificado');
        const recBadge = document.getElementById('irpf-recommended-badge');
        const tagLegal = document.getElementById('tag-legal-rec');
        const tagSimpl = document.getElementById('tag-simpl-rec');

        if (isLegalBetter) {
            boxLegal.classList.add('active');
            boxSimpl.classList.remove('active');
            tagLegal.className = 'tag-opt';
            tagLegal.textContent = 'Recomendada';
            tagSimpl.className = 'tag-opt neutral';
            tagSimpl.textContent = 'Alternativa';
            recBadge.innerHTML = `<i class="fa-solid fa-star"></i> Opção Recomendada: Deduções Legais (${resultadoLegal >= 0 ? 'Restituição Maior' : 'Menor Imposto'})`;
        } else {
            boxSimpl.classList.add('active');
            boxLegal.classList.remove('active');
            tagSimpl.className = 'tag-opt';
            tagSimpl.textContent = 'Recomendada';
            tagLegal.className = 'tag-opt neutral';
            tagLegal.textContent = 'Alternativa';
            recBadge.innerHTML = `<i class="fa-solid fa-star"></i> Opção Recomendada: Desconto Simplificado (${resultadoSimpl >= 0 ? 'Restituição Maior' : 'Menor Imposto'})`;
        }

        // Update schedule tab counts
        document.getElementById('irpf-badge-bens').textContent = this.irpfBens.length;
        document.getElementById('irpf-badge-tributaveis').textContent = this.irpfTributaveis.length;
        document.getElementById('irpf-badge-isentos').textContent = this.irpfIsentos.length;
        document.getElementById('irpf-badge-pagamentos').textContent = this.irpfPagamentos.length;
        document.getElementById('irpf-badge-dividas').textContent = this.irpfDividas.length;

        // Render Tables for all 5 Schedules
        this.renderIrpfBensTable();
        this.renderIrpfTributaveisTable();
        this.renderIrpfIsentosTable();
        this.renderIrpfPagamentosTable();
        this.renderIrpfDividasTable();
    },

    renderIrpfBensTable() {
        const tbody = document.getElementById('irpf-table-bens-body');
        if (!tbody) return;
        const items = this.irpfBens;
        if (items.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" class="text-center" style="padding:24px; color:var(--text-muted);">Nenhum bem ou direito informado. Clique em "+ Novo Bem ou Direito".</td></tr>`;
            return;
        }

        tbody.innerHTML = items.map(b => `
            <tr>
                <td><span class="status-badge paid">${b.grupo} - ${b.codigo}</span></td>
                <td>
                    <div class="tx-cell-desc">
                        <span class="tx-main-text">${b.disc}</span>
                        ${b.cnpj ? `<span class="tx-cat-badge"><i class="fa-solid fa-id-card"></i> CNPJ: ${b.cnpj}</span>` : ''}
                    </div>
                </td>
                <td class="text-right tabular-nums">${formatBRL(b.valAnt, this.isPrivacyActive)}</td>
                <td class="text-right tabular-nums font-semibold">${formatBRL(b.valAtual, this.isPrivacyActive)}</td>
                <td class="text-center">
                    <div class="table-row-actions">
                        <button class="action-btn-mini" title="Editar" onclick="App.openIrpfBemModal('${b.id}')"><i class="fa-solid fa-pen"></i></button>
                        <button class="action-btn-mini danger" title="Excluir" onclick="App.deleteIrpfBem('${b.id}')"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `).join('');
    },

    renderIrpfTributaveisTable() {
        const tbody = document.getElementById('irpf-table-tributaveis-body');
        if (!tbody) return;
        const items = this.irpfTributaveis;
        if (items.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="text-center" style="padding:24px; color:var(--text-muted);">Nenhuma fonte pagadora cadastrada.</td></tr>`;
            return;
        }

        tbody.innerHTML = items.map(t => `
            <tr>
                <td>
                    <div class="tx-cell-desc">
                        <span class="tx-main-text">${t.nome}</span>
                        <span class="tx-cat-badge"><i class="fa-solid fa-id-card"></i> CNPJ: ${t.cnpj}</span>
                    </div>
                </td>
                <td class="text-right tabular-nums font-semibold">${formatBRL(t.rendimentos, this.isPrivacyActive)}</td>
                <td class="text-right tabular-nums">${formatBRL(t.inss, this.isPrivacyActive)}</td>
                <td class="text-right tabular-nums" style="color: var(--color-negative);">${formatBRL(t.irrf, this.isPrivacyActive)}</td>
                <td class="text-right tabular-nums">${formatBRL(t.decimoTerceiro, this.isPrivacyActive)}</td>
                <td class="text-center">
                    <div class="table-row-actions">
                        <button class="action-btn-mini" title="Editar" onclick="App.openIrpfTributavelModal('${t.id}')"><i class="fa-solid fa-pen"></i></button>
                        <button class="action-btn-mini danger" title="Excluir" onclick="App.deleteIrpfTributavel('${t.id}')"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `).join('');
    },

    renderIrpfIsentosTable() {
        const tbody = document.getElementById('irpf-table-isentos-body');
        if (!tbody) return;
        const items = this.irpfIsentos;
        if (items.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" class="text-center" style="padding:24px; color:var(--text-muted);">Nenhum rendimento isento declarado.</td></tr>`;
            return;
        }

        tbody.innerHTML = items.map(i => `
            <tr>
                <td><span class="status-badge paid">Tipo ${i.tipo}</span></td>
                <td>
                    <div class="tx-cell-desc">
                        <span class="tx-main-text">${i.fonte}</span>
                        ${i.cnpj ? `<span class="tx-cat-badge">CNPJ: ${i.cnpj}</span>` : ''}
                    </div>
                </td>
                <td>Titular</td>
                <td class="text-right tabular-nums font-semibold" style="color: var(--color-positive);">${formatBRL(i.valor, this.isPrivacyActive)}</td>
                <td class="text-center">
                    <div class="table-row-actions">
                        <button class="action-btn-mini" title="Editar" onclick="App.openIrpfIsentoModal('${i.id}')"><i class="fa-solid fa-pen"></i></button>
                        <button class="action-btn-mini danger" title="Excluir" onclick="App.deleteIrpfIsento('${i.id}')"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `).join('');
    },

    renderIrpfPagamentosTable() {
        const tbody = document.getElementById('irpf-table-pagamentos-body');
        if (!tbody) return;
        const items = this.irpfPagamentos;
        if (items.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6" class="text-center" style="padding:24px; color:var(--text-muted);">Nenhum pagamento efetuado informado.</td></tr>`;
            return;
        }

        tbody.innerHTML = items.map(p => `
            <tr>
                <td><span class="status-badge paid">Cód. ${p.codigo}</span></td>
                <td><span class="tx-main-text">${p.nome}</span></td>
                <td class="tabular-nums">${p.doc}</td>
                <td class="text-right tabular-nums font-semibold">${formatBRL(p.valor, this.isPrivacyActive)}</td>
                <td class="text-right tabular-nums text-muted">${formatBRL(p.reembolso, this.isPrivacyActive)}</td>
                <td class="text-center">
                    <div class="table-row-actions">
                        <button class="action-btn-mini" title="Editar" onclick="App.openIrpfPagamentoModal('${p.id}')"><i class="fa-solid fa-pen"></i></button>
                        <button class="action-btn-mini danger" title="Excluir" onclick="App.deleteIrpfPagamento('${p.id}')"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `).join('');
    },

    renderIrpfDividasTable() {
        const tbody = document.getElementById('irpf-table-dividas-body');
        if (!tbody) return;
        const items = this.irpfDividas;
        if (items.length === 0) {
            tbody.innerHTML = `<tr><td colspan="5" class="text-center" style="padding:24px; color:var(--text-muted);">Nenhuma dívida ou ônus informado.</td></tr>`;
            return;
        }

        tbody.innerHTML = items.map(d => `
            <tr>
                <td><span class="status-badge pending">Cód. ${d.codigo}</span></td>
                <td><span class="tx-main-text">${d.disc}</span></td>
                <td class="text-right tabular-nums text-muted">${formatBRL(d.valAnt, this.isPrivacyActive)}</td>
                <td class="text-right tabular-nums font-semibold" style="color: var(--color-negative);">${formatBRL(d.valAtual, this.isPrivacyActive)}</td>
                <td class="text-center">
                    <div class="table-row-actions">
                        <button class="action-btn-mini" title="Editar" onclick="App.openIrpfDividaModal('${d.id}')"><i class="fa-solid fa-pen"></i></button>
                        <button class="action-btn-mini danger" title="Excluir" onclick="App.deleteIrpfDivida('${d.id}')"><i class="fa-solid fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `).join('');
    },

    // ==========================================
    // IRPF SMART SYNC FROM NEXFIN
    // ==========================================
    syncIrpfFromNexFin() {
        let importedBens = 0;
        let importedTrib = 0;
        let importedPagto = 0;

        // 1. Sync Accounts into Bens e Direitos
        const bens = this.irpfBens;
        this.accounts.forEach(acc => {
            const exists = bens.some(b => b.disc && b.disc.includes(acc.name));
            if (!exists) {
                bens.push({
                    id: uid(),
                    grupo: acc.type === 'investment' ? '04' : '06',
                    codigo: acc.type === 'investment' ? '02' : '01',
                    cnpj: '',
                    disc: `Conta ${acc.name} - ${acc.type === 'checking' ? 'Conta Corrente' : 'Custódia/Aplicação'}. Saldo conciliado no sistema.`,
                    valAnt: acc.balance * 0.85, // estimativa anterior
                    valAtual: acc.balance
                });
                importedBens++;
            }
        });
        this.saveIrpfBens(bens);

        // 2. Sync Incomes into Tributáveis or Isentos
        const allTxs = this.transactions;
        const totalSalary = allTxs.filter(t => t.type === 'income' && (t.categoryId === 'cat-receita-salario' || (t.description && t.description.toLowerCase().includes('salário')))).reduce((s, t) => s + t.amount, 0);

        if (totalSalary > 0) {
            const trib = this.irpfTributaveis;
            const hasSal = trib.some(t => t.nome && t.nome.includes('NexFin'));
            if (!hasSal) {
                trib.push({
                    id: uid(),
                    cnpj: '00.000.000/0001-00',
                    nome: 'Fonte Pagadora Consolidada NexFin',
                    rendimentos: totalSalary * 12, // projeção anual
                    inss: (totalSalary * 12) * 0.11,
                    irrf: (totalSalary * 12) * 0.18,
                    decimoTerceiro: totalSalary
                });
                importedTrib++;
                this.saveIrpfTributaveis(trib);
            }
        }

        // 3. Sync Health/Education expenses into Pagamentos Efetuados
        const pagtos = this.irpfPagamentos;
        const healthTxs = allTxs.filter(t => t.type === 'expense' && (t.categoryId === 'cat-desp-saude' || (t.description && t.description.toLowerCase().includes('saúde'))));

        healthTxs.forEach(t => {
            const exists = pagtos.some(p => p.nome && p.nome.toLowerCase() === t.description.toLowerCase());
            if (!exists) {
                pagtos.push({
                    id: uid(),
                    codigo: '26',
                    nome: t.description || 'Despesa Médica',
                    doc: '00.000.000/0001-00',
                    valor: t.amount * 12,
                    reembolso: 0
                });
                importedPagto++;
            }
        });
        this.saveIrpfPagamentos(pagtos);

        this.renderIrpfView();
        this.showToast('Sincronização Gov.br', `Importados: ${importedBens} bens, ${importedTrib} fontes e ${importedPagto} deduções.`);
    },

    // Grupo change dynamic codes
    handleIrpfGrupoChange() {
        const grupo = document.getElementById('irpf-bem-grupo').value;
        const codSelect = document.getElementById('irpf-bem-codigo');

        if (grupo === '06') {
            codSelect.innerHTML = `
                <option value="01">01 - Depósito em Conta Corrente no País</option>
                <option value="02">02 - Caderneta de Poupança</option>
            `;
        } else if (grupo === '04') {
            codSelect.innerHTML = `
                <option value="02">02 - Títulos de Renda Fixa (CDB, RDB, Tesouro Direto)</option>
                <option value="03">03 - Letras de Crédito (LCI, LCA)</option>
            `;
        } else if (grupo === '07') {
            codSelect.innerHTML = `
                <option value="01">01 - Ações (inclusive as provenientes de linha telefônica)</option>
                <option value="03">03 - Fundos de Investimento Imobiliário (FII)</option>
            `;
        } else if (grupo === '01') {
            codSelect.innerHTML = `
                <option value="11">11 - Apartamento</option>
                <option value="12">12 - Casa</option>
                <option value="13">13 - Terreno</option>
            `;
        } else if (grupo === '02') {
            codSelect.innerHTML = `
                <option value="01">01 - Veículo automotor terrestre (carro, moto)</option>
                <option value="02">02 - Embarcação</option>
            `;
        } else {
            codSelect.innerHTML = `<option value="99">99 - Outros Bens e Direitos</option>`;
        }
    },

    // CRUD: BENS E DIREITOS
    openIrpfBemModal(id = null) {
        this.editingItemId = id;
        const title = document.getElementById('modal-bem-title');
        const grupo = document.getElementById('irpf-bem-grupo');
        const cnpj = document.getElementById('irpf-bem-cnpj');
        const disc = document.getElementById('irpf-bem-disc');
        const valAnt = document.getElementById('irpf-bem-val-ant');
        const valAtual = document.getElementById('irpf-bem-val-atual');

        if (id) {
            title.textContent = 'Editar Bem ou Direito';
            const b = this.irpfBens.find(x => x.id === id);
            if (!b) return;
            grupo.value = b.grupo;
            this.handleIrpfGrupoChange();
            document.getElementById('irpf-bem-codigo').value = b.codigo;
            cnpj.value = b.cnpj || '';
            disc.value = b.disc || '';
            valAnt.value = (b.valAnt || 0).toFixed(2).replace('.', ',');
            valAtual.value = (b.valAtual || 0).toFixed(2).replace('.', ',');
        } else {
            title.textContent = 'Cadastrar Bem ou Direito';
            grupo.value = '06';
            this.handleIrpfGrupoChange();
            cnpj.value = '';
            disc.value = '';
            valAnt.value = '';
            valAtual.value = '';
        }
        this.openModal('modal-irpf-bem');
    },

    saveIrpfBem() {
        const grupo = document.getElementById('irpf-bem-grupo').value;
        const codigo = document.getElementById('irpf-bem-codigo').value;
        const cnpj = document.getElementById('irpf-bem-cnpj').value.trim();
        const disc = document.getElementById('irpf-bem-disc').value.trim();
        const valAnt = parseBRL(document.getElementById('irpf-bem-val-ant').value);
        const valAtual = parseBRL(document.getElementById('irpf-bem-val-atual').value);

        if (!disc) {
            this.showToast('Atenção', 'Informe a discriminação detalhada.', 'error');
            return;
        }

        const bens = this.irpfBens;
        if (this.editingItemId) {
            const idx = bens.findIndex(x => x.id === this.editingItemId);
            if (idx >= 0) bens[idx] = { ...bens[idx], grupo, codigo, cnpj, disc, valAnt, valAtual };
        } else {
            bens.push({ id: uid(), grupo, codigo, cnpj, disc, valAnt, valAtual });
        }

        this.saveIrpfBens(bens);
        this.closeAllModals();
        this.showToast('Bem Salvo', 'Item registrado na ficha de Bens e Direitos.');
        this.editingItemId = null;
        this.renderIrpfView();
    },

    deleteIrpfBem(id) {
        this.showConfirmDialog('Excluir este item da ficha de Bens e Direitos?', () => {
            this.saveIrpfBens(this.irpfBens.filter(x => x.id !== id));
            this.showToast('Item Excluído', 'Removido da declaração.');
            this.renderIrpfView();
        });
    },

    // CRUD: RENDIMENTOS TRIBUTÁVEIS
    openIrpfTributavelModal(id = null) {
        this.editingItemId = id;
        const title = document.getElementById('modal-tributavel-title');
        const cnpj = document.getElementById('irpf-trib-cnpj');
        const nome = document.getElementById('irpf-trib-nome');
        const rendimentos = document.getElementById('irpf-trib-rendimentos');
        const inss = document.getElementById('irpf-trib-inss');
        const irrf = document.getElementById('irpf-trib-irrf');
        const d13 = document.getElementById('irpf-trib-13');

        if (id) {
            title.textContent = 'Editar Fonte Pagadora';
            const t = this.irpfTributaveis.find(x => x.id === id);
            if (!t) return;
            cnpj.value = t.cnpj;
            nome.value = t.nome;
            rendimentos.value = (t.rendimentos || 0).toFixed(2).replace('.', ',');
            inss.value = (t.inss || 0).toFixed(2).replace('.', ',');
            irrf.value = (t.irrf || 0).toFixed(2).replace('.', ',');
            d13.value = (t.decimoTerceiro || 0).toFixed(2).replace('.', ',');
        } else {
            title.textContent = 'Informar Fonte Pagadora';
            cnpj.value = '';
            nome.value = '';
            rendimentos.value = '';
            inss.value = '';
            irrf.value = '';
            d13.value = '';
        }
        this.openModal('modal-irpf-tributavel');
    },

    saveIrpfTributavel() {
        const cnpj = document.getElementById('irpf-trib-cnpj').value.trim();
        const nome = document.getElementById('irpf-trib-nome').value.trim();
        const rendimentos = parseBRL(document.getElementById('irpf-trib-rendimentos').value);
        const inss = parseBRL(document.getElementById('irpf-trib-inss').value);
        const irrf = parseBRL(document.getElementById('irpf-trib-irrf').value);
        const decimoTerceiro = parseBRL(document.getElementById('irpf-trib-13').value);

        if (!nome || rendimentos <= 0) {
            this.showToast('Atenção', 'Preencha a razão social e rendimentos válidos.', 'error');
            return;
        }

        const items = this.irpfTributaveis;
        if (this.editingItemId) {
            const idx = items.findIndex(x => x.id === this.editingItemId);
            if (idx >= 0) items[idx] = { ...items[idx], cnpj, nome, rendimentos, inss, irrf, decimoTerceiro };
        } else {
            items.push({ id: uid(), cnpj, nome, rendimentos, inss, irrf, decimoTerceiro });
        }

        this.saveIrpfTributaveis(items);
        this.closeAllModals();
        this.showToast('Fonte Pagadora Salva', 'Rendimentos tributáveis atualizados.');
        this.editingItemId = null;
        this.renderIrpfView();
    },

    deleteIrpfTributavel(id) {
        this.showConfirmDialog('Excluir esta fonte pagadora?', () => {
            this.saveIrpfTributaveis(this.irpfTributaveis.filter(x => x.id !== id));
            this.showToast('Fonte Removida', 'Excluída da ficha de rendimentos.');
            this.renderIrpfView();
        });
    },

    // CRUD: RENDIMENTOS ISENTOS
    openIrpfIsentoModal(id = null) {
        this.editingItemId = id;
        const title = document.getElementById('modal-isento-title');
        const tipo = document.getElementById('irpf-isento-tipo');
        const cnpj = document.getElementById('irpf-isento-cnpj');
        const fonte = document.getElementById('irpf-isento-fonte');
        const valor = document.getElementById('irpf-isento-valor');

        if (id) {
            title.textContent = 'Editar Rendimento Isento';
            const i = this.irpfIsentos.find(x => x.id === id);
            if (!i) return;
            tipo.value = i.tipo;
            cnpj.value = i.cnpj || '';
            fonte.value = i.fonte;
            valor.value = (i.valor || 0).toFixed(2).replace('.', ',');
        } else {
            title.textContent = 'Novo Rendimento Isento';
            tipo.value = '09';
            cnpj.value = '';
            fonte.value = '';
            valor.value = '';
        }
        this.openModal('modal-irpf-isento');
    },

    saveIrpfIsento() {
        const tipo = document.getElementById('irpf-isento-tipo').value;
        const cnpj = document.getElementById('irpf-isento-cnpj').value.trim();
        const fonte = document.getElementById('irpf-isento-fonte').value.trim();
        const valor = parseBRL(document.getElementById('irpf-isento-valor').value);

        if (!fonte || valor <= 0) {
            this.showToast('Atenção', 'Informe a fonte e valor válido.', 'error');
            return;
        }

        const items = this.irpfIsentos;
        if (this.editingItemId) {
            const idx = items.findIndex(x => x.id === this.editingItemId);
            if (idx >= 0) items[idx] = { ...items[idx], tipo, cnpj, fonte, valor };
        } else {
            items.push({ id: uid(), tipo, cnpj, fonte, valor });
        }

        this.saveIrpfIsentos(items);
        this.closeAllModals();
        this.showToast('Rendimento Salvo', 'Rendimento isento registrado com sucesso.');
        this.editingItemId = null;
        this.renderIrpfView();
    },

    deleteIrpfIsento(id) {
        this.showConfirmDialog('Excluir este rendimento isento?', () => {
            this.saveIrpfIsentos(this.irpfIsentos.filter(x => x.id !== id));
            this.showToast('Item Excluído', 'Removido da ficha de isentos.');
            this.renderIrpfView();
        });
    },

    // CRUD: PAGAMENTOS EFETUADOS
    openIrpfPagamentoModal(id = null) {
        this.editingItemId = id;
        const title = document.getElementById('modal-pagto-title');
        const codigo = document.getElementById('irpf-pagto-codigo');
        const nome = document.getElementById('irpf-pagto-nome');
        const doc = document.getElementById('irpf-pagto-doc');
        const valor = document.getElementById('irpf-pagto-valor');
        const reembolso = document.getElementById('irpf-pagto-reembolso');

        if (id) {
            title.textContent = 'Editar Pagamento Efetuado';
            const p = this.irpfPagamentos.find(x => x.id === id);
            if (!p) return;
            codigo.value = p.codigo;
            nome.value = p.nome;
            doc.value = p.doc;
            valor.value = (p.valor || 0).toFixed(2).replace('.', ',');
            reembolso.value = (p.reembolso || 0).toFixed(2).replace('.', ',');
        } else {
            title.textContent = 'Novo Pagamento Efetuado';
            codigo.value = '26';
            nome.value = '';
            doc.value = '';
            valor.value = '';
            reembolso.value = '';
        }
        this.openModal('modal-irpf-pagamento');
    },

    saveIrpfPagamento() {
        const codigo = document.getElementById('irpf-pagto-codigo').value;
        const nome = document.getElementById('irpf-pagto-nome').value.trim();
        const doc = document.getElementById('irpf-pagto-doc').value.trim();
        const valor = parseBRL(document.getElementById('irpf-pagto-valor').value);
        const reembolso = parseBRL(document.getElementById('irpf-pagto-reembolso').value);

        if (!nome || !doc || valor <= 0) {
            this.showToast('Atenção', 'Informe prestador, CPF/CNPJ e valor válido.', 'error');
            return;
        }

        const items = this.irpfPagamentos;
        if (this.editingItemId) {
            const idx = items.findIndex(x => x.id === this.editingItemId);
            if (idx >= 0) items[idx] = { ...items[idx], codigo, nome, doc, valor, reembolso };
        } else {
            items.push({ id: uid(), codigo, nome, doc, valor, reembolso });
        }

        this.saveIrpfPagamentos(items);
        this.closeAllModals();
        this.showToast('Pagamento Gravado', 'Despesa dedutível atualizada.');
        this.editingItemId = null;
        this.renderIrpfView();
    },

    deleteIrpfPagamento(id) {
        this.showConfirmDialog('Excluir este pagamento da declaração?', () => {
            this.saveIrpfPagamentos(this.irpfPagamentos.filter(x => x.id !== id));
            this.showToast('Pagamento Excluído', 'Removido da ficha de pagamentos.');
            this.renderIrpfView();
        });
    },

    // CRUD: DÍVIDAS E ÔNUS REAIS
    openIrpfDividaModal(id = null) {
        this.editingItemId = id;
        const title = document.getElementById('modal-divida-title');
        const codigo = document.getElementById('irpf-divida-codigo');
        const disc = document.getElementById('irpf-divida-disc');
        const valAnt = document.getElementById('irpf-divida-val-ant');
        const valAtual = document.getElementById('irpf-divida-val-atual');

        if (id) {
            title.textContent = 'Editar Dívida ou Ônus';
            const d = this.irpfDividas.find(x => x.id === id);
            if (!d) return;
            codigo.value = d.codigo;
            disc.value = d.disc;
            valAnt.value = (d.valAnt || 0).toFixed(2).replace('.', ',');
            valAtual.value = (d.valAtual || 0).toFixed(2).replace('.', ',');
        } else {
            title.textContent = 'Registrar Dívida ou Ônus';
            codigo.value = '11';
            disc.value = '';
            valAnt.value = '';
            valAtual.value = '';
        }
        this.openModal('modal-irpf-divida');
    },

    saveIrpfDivida() {
        const codigo = document.getElementById('irpf-divida-codigo').value;
        const disc = document.getElementById('irpf-divida-disc').value.trim();
        const valAnt = parseBRL(document.getElementById('irpf-divida-val-ant').value);
        const valAtual = parseBRL(document.getElementById('irpf-divida-val-atual').value);

        if (!disc || valAtual < 0) {
            this.showToast('Atenção', 'Informe a discriminação da obrigação.', 'error');
            return;
        }

        const items = this.irpfDividas;
        if (this.editingItemId) {
            const idx = items.findIndex(x => x.id === this.editingItemId);
            if (idx >= 0) items[idx] = { ...items[idx], codigo, disc, valAnt, valAtual };
        } else {
            items.push({ id: uid(), codigo, disc, valAnt, valAtual });
        }

        this.saveIrpfDividas(items);
        this.closeAllModals();
        this.showToast('Dívida Registrada', 'Obrigação salva na declaração.');
        this.editingItemId = null;
        this.renderIrpfView();
    },

    deleteIrpfDivida(id) {
        this.showConfirmDialog('Excluir esta dívida da declaração?', () => {
            this.saveIrpfDividas(this.irpfDividas.filter(x => x.id !== id));
            this.showToast('Dívida Removida', 'Excluída da ficha de dívidas.');
            this.renderIrpfView();
        });
    },
    openTransactionModal(type = 'expense', id = null) {
        this.editingItemId = id;
        const title = document.getElementById('modal-tx-title');
        const descInput = document.getElementById('tx-input-desc');
        const amountInput = document.getElementById('tx-input-amount');
        const dateInput = document.getElementById('tx-input-date');
        const catSelect = document.getElementById('tx-select-category');
        const accSelect = document.getElementById('tx-select-account');
        const accToSelect = document.getElementById('tx-select-account-to');
        const cardSelect = document.getElementById('tx-select-card');
        const paidCheck = document.getElementById('tx-check-paid');
        const notesInput = document.getElementById('tx-input-notes');

        // Populate accounts
        const accOpts = this.accounts.map(a => `<option value="${a.id}">${a.name}</option>`).join('');
        accSelect.innerHTML = `<option value="">Selecione uma conta...</option>` + accOpts;
        accToSelect.innerHTML = `<option value="">Selecione a conta destino...</option>` + accOpts;

        // Populate cards
        cardSelect.innerHTML = `<option value="">Nenhum (Débito direto)</option>` +
            this.cards.map(c => `<option value="${c.id}">${c.name}${c.lastDigits ? ' (•••• ' + c.lastDigits + ')' : ''}</option>`).join('');

        if (id) {
            title.textContent = 'Editar Movimentação Contábil';
            const item = this.transactions.find(t => t.id === id);
            if (!item) return;

            type = item.type;
            descInput.value = item.description;
            amountInput.value = (item.amount || 0).toFixed(2).replace('.', ',');
            dateInput.value = item.date;
            this.updateTransactionModalCategories(type);
            catSelect.value = item.categoryId || '';
            accSelect.value = item.accountId || '';
            accToSelect.value = item.accountToId || '';
            cardSelect.value = item.cardId || '';
            paidCheck.checked = Boolean(item.paid);
            notesInput.value = item.notes || '';
        } else {
            title.textContent = 'Novo Lançamento Financeiro';
            descInput.value = '';
            amountInput.value = '';
            dateInput.value = new Date().toISOString().slice(0, 10);
            this.updateTransactionModalCategories(type);
            accSelect.value = this.accounts[0]?.id || '';
            accToSelect.value = '';
            cardSelect.value = '';
            paidCheck.checked = true;
            notesInput.value = '';
        }

        // Set radio type
        document.querySelectorAll('.type-radio-label').forEach(lbl => {
            const radio = lbl.querySelector('input');
            const isActive = radio.value === type;
            radio.checked = isActive;
            lbl.classList.toggle('active', isActive);
        });

        this.updateTransactionModalFields(type);
        this.openModal('modal-transaction');
    },

    updateTransactionModalCategories(type) {
        const catSelect = document.getElementById('tx-select-category');
        const list = this.categories.filter(c => c.type === type);
        catSelect.innerHTML = `<option value="">Selecione a categoria...</option>` +
            list.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
    },

    updateTransactionModalFields(type) {
        const catGroup = document.getElementById('group-tx-category');
        const accToGroup = document.getElementById('group-tx-account-to');
        const cardGroup = document.getElementById('group-tx-card');
        const paidLabel = document.getElementById('tx-status-label-text');

        if (type === 'transfer') {
            catGroup.style.display = 'none';
            accToGroup.style.display = 'flex';
            cardGroup.style.display = 'none';
            paidLabel.textContent = 'Transferência Concluída';
        } else if (type === 'income') {
            catGroup.style.display = 'flex';
            accToGroup.style.display = 'none';
            cardGroup.style.display = 'none';
            paidLabel.textContent = 'Recebido em Conta';
        } else {
            catGroup.style.display = 'flex';
            accToGroup.style.display = 'none';
            cardGroup.style.display = 'flex';
            paidLabel.textContent = 'Liquidado / Pago';
        }
    },

    saveTransaction() {
        const amount = parseBRL(document.getElementById('tx-input-amount').value);
        const desc = document.getElementById('tx-input-desc').value.trim();
        const date = document.getElementById('tx-input-date').value;
        const activeRadio = document.querySelector('input[name="tx-type"]:checked');
        const type = activeRadio ? activeRadio.value : 'expense';

        const categoryId = type === 'transfer' ? null : document.getElementById('tx-select-category').value;
        const accountId = document.getElementById('tx-select-account').value;
        const accountToId = type === 'transfer' ? document.getElementById('tx-select-account-to').value : null;
        const cardId = type === 'expense' ? document.getElementById('tx-select-card').value || null : null;
        const paid = document.getElementById('tx-check-paid').checked;
        const notes = document.getElementById('tx-input-notes').value.trim();

        if (amount <= 0 || !desc || !date) {
            this.showToast('Erro de Validação', 'Preencha valor, descrição e data válidos.', 'error');
            return;
        }

        if (!accountId) {
            this.showToast('Conta Obrigatória', 'Selecione uma conta bancária de origem.', 'error');
            return;
        }

        const txs = this.transactions;
        const record = {
            id: this.editingItemId || uid(),
            type,
            description: desc,
            amount,
            date,
            categoryId,
            accountId,
            accountToId,
            cardId,
            paid,
            notes
        };

        if (this.editingItemId) {
            // Reverse previous balance change if paid
            const oldItem = txs.find(t => t.id === this.editingItemId);
            if (oldItem && oldItem.paid) this.applyBalanceImpact(oldItem, true);

            const idx = txs.findIndex(t => t.id === this.editingItemId);
            if (idx >= 0) txs[idx] = record;
        } else {
            txs.push(record);
        }

        this.saveTransactions(txs);

        // Apply new balance impact if paid
        if (record.paid) this.applyBalanceImpact(record, false);

        this.closeAllModals();
        this.showToast('Operação Gravada', `Lançamento de ${formatBRL(amount)} concluído.`);
        this.editingItemId = null;
        this.renderCurrentView();
    },

    applyBalanceImpact(tx, isReverse = false) {
        const accounts = this.accounts;
        const multiplier = isReverse ? -1 : 1;

        if (tx.type === 'income' && tx.accountId) {
            const a = accounts.find(acc => acc.id === tx.accountId);
            if (a) a.balance = (a.balance || 0) + (tx.amount * multiplier);
        } else if (tx.type === 'expense' && tx.accountId && !tx.cardId) {
            const a = accounts.find(acc => acc.id === tx.accountId);
            if (a) a.balance = (a.balance || 0) - (tx.amount * multiplier);
        } else if (tx.type === 'transfer' && tx.accountId && tx.accountToId) {
            const from = accounts.find(acc => acc.id === tx.accountId);
            const to = accounts.find(acc => acc.id === tx.accountToId);
            if (from) from.balance = (from.balance || 0) - (tx.amount * multiplier);
            if (to) to.balance = (to.balance || 0) + (tx.amount * multiplier);
        }

        this.saveAccounts(accounts);
    },

    deleteTransaction(id) {
        const tx = this.transactions.find(t => t.id === id);
        if (!tx) return;

        this.showConfirmDialog(`Excluir o lançamento "${tx.description}" (${formatBRL(tx.amount)})?`, () => {
            if (tx.paid) this.applyBalanceImpact(tx, true);
            this.saveTransactions(this.transactions.filter(t => t.id !== id));
            this.showToast('Item Excluído', 'Lançamento removido do livro caixa.');
            this.renderCurrentView();
        });
    },

    // ==========================================
    // MODALS: ACCOUNTS
    // ==========================================
    openAccountModal(id = null) {
        this.editingItemId = id;
        const title = document.getElementById('modal-acc-title');
        const nameInput = document.getElementById('acc-name');
        const typeSelect = document.getElementById('acc-type');
        const balanceInput = document.getElementById('acc-balance');

        if (id) {
            title.textContent = 'Editar Instituição Financeira';
            const acc = this.getAccount(id);
            if (!acc) return;
            nameInput.value = acc.name;
            typeSelect.value = acc.type;
            balanceInput.value = (acc.balance || 0).toFixed(2).replace('.', ',');
        } else {
            title.textContent = 'Cadastrar Instituição Financeira';
            nameInput.value = '';
            typeSelect.value = 'checking';
            balanceInput.value = '';
        }

        this.openModal('modal-account');
    },

    saveAccount() {
        const name = document.getElementById('acc-name').value.trim();
        const type = document.getElementById('acc-type').value;
        const balance = parseBRL(document.getElementById('acc-balance').value);

        const activeColorBtn = document.querySelector('#acc-color-picker .palette-btn.active');
        const activeIconBtn = document.querySelector('#acc-icon-picker .icon-btn.active');
        const color = activeColorBtn ? activeColorBtn.dataset.color : '#3B82F6';
        const icon = activeIconBtn ? activeIconBtn.dataset.icon : 'fa-building-columns';

        if (!name) {
            this.showToast('Atenção', 'Informe o nome da instituição.', 'error');
            return;
        }

        const accounts = this.accounts;
        if (this.editingItemId) {
            const idx = accounts.findIndex(a => a.id === this.editingItemId);
            if (idx >= 0) accounts[idx] = { ...accounts[idx], name, type, balance, color, icon };
        } else {
            accounts.push({ id: uid(), name, type, balance, color, icon });
        }

        this.saveAccounts(accounts);
        this.closeAllModals();
        this.showToast('Conta Salva', `A conta ${name} foi salva.`);
        this.editingItemId = null;
        this.renderCurrentView();
    },

    deleteAccount(id) {
        const acc = this.getAccount(id);
        if (!acc) return;
        this.showConfirmDialog(`Remover a conta "${acc.name}"? O histórico de lançamentos será mantido.`, () => {
            this.saveAccounts(this.accounts.filter(a => a.id !== id));
            this.showToast('Conta Removida', 'Conta desvinculada com sucesso.');
            this.renderCurrentView();
        });
    },

    // ==========================================
    // MODALS: CARDS
    // ==========================================
    openCardModal(id = null) {
        this.editingItemId = id;
        const title = document.getElementById('modal-card-title');
        const nameInput = document.getElementById('card-name');
        const digitsInput = document.getElementById('card-digits');
        const brandSelect = document.getElementById('card-brand');
        const limitInput = document.getElementById('card-limit');
        const closingInput = document.getElementById('card-closing');
        const dueInput = document.getElementById('card-due');
        const btnDelete = document.getElementById('btn-delete-card-modal');

        if (id) {
            title.textContent = 'Configurar Cartão de Crédito';
            const card = this.getCard(id);
            if (!card) return;
            nameInput.value = card.name;
            if (digitsInput) digitsInput.value = card.lastDigits || '';
            brandSelect.value = card.brand || 'mastercard';
            limitInput.value = (card.limit || 0).toFixed(2).replace('.', ',');
            closingInput.value = card.closingDay;
            dueInput.value = card.dueDay;

            // Highlight theme
            document.querySelectorAll('#card-theme-picker .palette-btn').forEach(btn => {
                btn.classList.toggle('active', btn.dataset.theme === (card.theme || 'titanium'));
            });

            if (btnDelete) btnDelete.style.display = 'inline-flex';
        } else {
            title.textContent = 'Novo Cartão de Crédito';
            nameInput.value = '';
            if (digitsInput) digitsInput.value = '';
            brandSelect.value = 'mastercard';
            limitInput.value = '';
            closingInput.value = 25;
            dueInput.value = 5;

            document.querySelectorAll('#card-theme-picker .palette-btn').forEach((btn, idx) => {
                btn.classList.toggle('active', idx === 0);
            });

            if (btnDelete) btnDelete.style.display = 'none';
        }

        this.openModal('modal-card');
    },

    saveCard() {
        const name = document.getElementById('card-name').value.trim();
        const digitsInput = document.getElementById('card-digits');
        const lastDigits = (digitsInput ? digitsInput.value : '').replace(/\D/g, '').slice(0, 4) || '8842';
        const brand = document.getElementById('card-brand').value;
        const limit = parseBRL(document.getElementById('card-limit').value);
        const closingDay = parseInt(document.getElementById('card-closing').value, 10) || 1;
        const dueDay = parseInt(document.getElementById('card-due').value, 10) || 10;

        const activeThemeBtn = document.querySelector('#card-theme-picker .palette-btn.active');
        const theme = activeThemeBtn ? activeThemeBtn.dataset.theme : 'titanium';

        if (!name || limit <= 0) {
            this.showToast('Atenção', 'Informe a identificação e limite válido.', 'error');
            return;
        }

        const cards = this.cards;
        if (this.editingItemId) {
            const idx = cards.findIndex(c => c.id === this.editingItemId);
            if (idx >= 0) cards[idx] = { ...cards[idx], name, brand, lastDigits, limit, closingDay, dueDay, theme };
        } else {
            cards.push({ id: uid(), name, brand, lastDigits, limit, closingDay, dueDay, theme });
        }

        this.saveCards(cards);
        this.closeAllModals();
        this.showToast('Cartão Registrado', `Cartão ${name} (•••• ${lastDigits}) configurado.`);
        this.editingItemId = null;
        this.renderCurrentView();
    },

    deleteCard(id) {
        const card = this.getCard(id);
        if (!card) return;
        this.showConfirmDialog(`Deseja remover o cartão de crédito "${card.name}"? Lançamentos vinculados a este cartão não serão apagados, mas terão a vinculação desfeita.`, () => {
            // Desvincular transações associadas a este cartão
            const updatedTxs = this.transactions.map(t => {
                if (t.cardId === id) {
                    return { ...t, cardId: null };
                }
                return t;
            });
            this.saveTransactions(updatedTxs);

            // Remover cartão
            this.saveCards(this.cards.filter(c => c.id !== id));
            this.closeAllModals();
            this.showToast('Cartão Removido', `O cartão "${card.name}" foi excluído com sucesso.`);
            this.editingItemId = null;
            this.renderCurrentView();
        });
    },

    deleteCurrentEditingCard() {
        if (this.editingItemId) {
            this.deleteCard(this.editingItemId);
        }
    },

    // ==========================================
    // MODALS: BUDGET
    // ==========================================
    openBudgetModal() {
        const catSelect = document.getElementById('budget-category-select');
        const amountInput = document.getElementById('budget-amount-input');

        const expenses = this.categories.filter(c => c.type === 'expense');
        catSelect.innerHTML = expenses.map(c => `<option value="${c.id}">${c.name}</option>`).join('');
        amountInput.value = '';

        this.openModal('modal-budget');
    },

    saveBudget() {
        const categoryId = document.getElementById('budget-category-select').value;
        const amount = parseBRL(document.getElementById('budget-amount-input').value);
        const curMonth = getMonthKey(this.currentDate);

        if (!categoryId || amount <= 0) {
            this.showToast('Validação', 'Informe uma categoria e valor limite.', 'error');
            return;
        }

        const budgets = this.budgets;
        const existing = budgets.find(b => b.month === curMonth && b.categoryId === categoryId);

        if (existing) {
            existing.amount = amount;
        } else {
            budgets.push({ id: uid(), categoryId, month: curMonth, amount });
        }

        this.saveBudgets(budgets);
        this.closeAllModals();
        this.showToast('Teto Estipulado', 'Limite orçamentário configurado.');
        this.renderCurrentView();
    },

    // ==========================================
    // MODALS: CATEGORIES
    // ==========================================
    openCategoryModal() {
        document.getElementById('cat-name-input').value = '';
        this.openModal('modal-category');
    },

    saveCategory() {
        const name = document.getElementById('cat-name-input').value.trim();
        const type = document.getElementById('cat-type-select').value;
        const activeIcon = document.querySelector('#cat-icon-picker .icon-btn.active');
        const icon = activeIcon ? activeIcon.dataset.icon : 'fa-tag';

        if (!name) {
            this.showToast('Atenção', 'Informe a denominação da categoria.', 'error');
            return;
        }

        const categories = this.categories;
        categories.push({ id: uid(), name, type, icon });
        this.saveCategories(categories);

        this.closeAllModals();
        this.showToast('Categoria Criada', `Centro de custo "${name}" cadastrado.`);
        this.renderCurrentView();
    },

    deleteCategory(id) {
        const cat = this.getCategory(id);
        if (!cat) return;
        this.showConfirmDialog(`Deseja desativar a categoria "${cat.name}"?`, () => {
            this.saveCategories(this.categories.filter(c => c.id !== id));
            this.showToast('Categoria Removida', 'Classificação excluída.');
            this.renderCurrentView();
        });
    },

    // ==========================================
    // EXPORT TO CSV
    // ==========================================
    exportTransactionsCSV() {
        const txs = this.getMonthTransactions();
        if (txs.length === 0) {
            this.showToast('Sem Registros', 'Não há movimentações para exportar neste mês.', 'error');
            return;
        }

        let csvContent = 'Data;Tipo;Descricao;Categoria;Conta;Cartao;Status;Valor_BRL\n';

        txs.forEach(t => {
            const cat = this.getCategory(t.categoryId);
            const acc = this.getAccount(t.accountId);
            const crd = t.cardId ? this.getCard(t.cardId) : null;

            const row = [
                t.date,
                t.type,
                `"${(t.description || '').replace(/"/g, '""')}"`,
                `"${cat ? cat.name : ''}"`,
                `"${acc ? acc.name : ''}"`,
                `"${crd ? crd.name : ''}"`,
                t.paid ? 'Efetivado' : 'Agendado',
                t.amount.toFixed(2).replace('.', ',')
            ];
            csvContent += row.join(';') + '\n';
        });

        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.setAttribute('href', url);
        link.setAttribute('download', `Extrato_NexFin_${getMonthKey(this.currentDate)}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        this.showToast('Exportação Concluída', 'Arquivo CSV gerado com sucesso.');
    },

    // ==========================================
    // MODAL & DIALOG HELPERS
    // ==========================================
    openModal(id) {
        document.getElementById('modal-backdrop').classList.add('active');
        const modal = document.getElementById(id);
        if (modal) modal.classList.add('active');
    },

    closeAllModals() {
        document.getElementById('modal-backdrop').classList.remove('active');
        document.querySelectorAll('.modal-dialog-pro').forEach(m => m.classList.remove('active'));
    },

    showConfirmDialog(message, onConfirm) {
        document.getElementById('confirm-dialog-msg').textContent = message;
        this.confirmActionCallback = onConfirm;
        this.openModal('modal-confirm');
    },

    showToast(title, desc, type = 'success') {
        const toast = document.getElementById('toast-notification');
        const icon = toast.querySelector('.toast-icon');
        document.getElementById('toast-title').textContent = title;
        document.getElementById('toast-desc').textContent = desc;

        if (type === 'error') {
            icon.className = 'toast-icon fa-solid fa-circle-exclamation';
            icon.style.color = 'var(--color-negative)';
        } else {
            icon.className = 'toast-icon fa-solid fa-circle-check';
            icon.style.color = 'var(--color-positive)';
        }

        toast.classList.add('active');
        setTimeout(() => toast.classList.remove('active'), 3200);
    },

    // ==========================================
    // EVENT BINDINGS
    // ==========================================
    bindEvents() {
        // Sidebar navigation
        document.querySelectorAll('.sidebar-nav .nav-link').forEach(link => {
            link.addEventListener('click', () => {
                this.navigateTo(link.dataset.page);
            });
        });

        // Mobile sidebar trigger
        document.getElementById('btn-toggle-sidebar').addEventListener('click', () => {
            document.getElementById('sidebar').classList.toggle('open');
        });

        // Period navigation
        document.getElementById('btn-prev-period').addEventListener('click', () => this.changePeriod(-1));
        document.getElementById('btn-next-period').addEventListener('click', () => this.changePeriod(1));
        document.getElementById('btn-today-period').addEventListener('click', () => this.resetToCurrentPeriod());

        // Topbar buttons
        document.getElementById('btn-toggle-privacy').addEventListener('click', () => this.togglePrivacy());
        document.getElementById('btn-export-csv').addEventListener('click', () => this.exportTransactionsCSV());
        document.getElementById('btn-top-new-tx').addEventListener('click', () => this.openTransactionModal('expense'));
        document.getElementById('btn-sidebar-new-tx').addEventListener('click', () => this.openTransactionModal('expense'));

        // Modal triggers
        document.getElementById('btn-add-account-modal').addEventListener('click', () => this.openAccountModal());
        document.getElementById('btn-add-card-modal').addEventListener('click', () => this.openCardModal());
        document.getElementById('btn-add-budget-modal').addEventListener('click', () => this.openBudgetModal());
        document.getElementById('btn-add-category-modal').addEventListener('click', () => this.openCategoryModal());

        // Close modal buttons
        document.querySelectorAll('[data-close-modal]').forEach(btn => {
            btn.addEventListener('click', () => this.closeAllModals());
        });
        document.getElementById('modal-backdrop').addEventListener('click', () => this.closeAllModals());

        // Confirm modal action
        document.getElementById('btn-confirm-execute').addEventListener('click', () => {
            if (this.confirmActionCallback) this.confirmActionCallback();
            this.confirmActionCallback = null;
            this.closeAllModals();
        });

        // Transaction Modal Radio Type Selection
        document.querySelectorAll('.type-radio-label').forEach(lbl => {
            lbl.addEventListener('click', () => {
                document.querySelectorAll('.type-radio-label').forEach(l => l.classList.remove('active'));
                lbl.classList.add('active');
                const radio = lbl.querySelector('input');
                radio.checked = true;
                const type = radio.value;
                this.updateTransactionModalCategories(type);
                this.updateTransactionModalFields(type);
            });
        });

        // Category Tab navigation
        document.querySelectorAll('.category-tabs-nav .tab-button').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.category-tabs-nav .tab-button').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.renderCategoriesView();
            });
        });

        // Ledger Filters
        ['tx-search-input', 'filter-type-select', 'filter-account-select', 'filter-category-select', 'filter-status-select'].forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.addEventListener('input', () => this.renderTransactionsView());
                el.addEventListener('change', () => this.renderTransactionsView());
            }
        });

        document.getElementById('btn-filter-reset').addEventListener('click', () => {
            document.getElementById('tx-search-input').value = '';
            document.getElementById('filter-type-select').value = 'all';
            document.getElementById('filter-account-select').value = '';
            document.getElementById('filter-category-select').value = '';
            document.getElementById('filter-status-select').value = 'all';
            this.renderTransactionsView();
        });

        // Palette and Icon Selectors
        document.querySelectorAll('.color-palette-pro').forEach(palette => {
            palette.addEventListener('click', (e) => {
                const btn = e.target.closest('.palette-btn');
                if (!btn) return;
                palette.querySelectorAll('.palette-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        document.querySelectorAll('.icon-palette-pro').forEach(palette => {
            palette.addEventListener('click', (e) => {
                const btn = e.target.closest('.icon-btn');
                if (!btn) return;
                palette.querySelectorAll('.icon-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });

        // IRPF Schedules Tab Switcher
        document.querySelectorAll('.irpf-tab-btn').forEach(tab => {
            tab.addEventListener('click', () => {
                document.querySelectorAll('.irpf-tab-btn').forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                const targetId = `irpf-view-${tab.dataset.irpfTab}`;
                document.querySelectorAll('.irpf-schedule-view').forEach(view => {
                    view.classList.toggle('active', view.id === targetId);
                });
            });
        });

        // IRPF Sync button
        const btnSync = document.getElementById('btn-irpf-sync-nexfin');
        if (btnSync) {
            btnSync.addEventListener('click', () => this.syncIrpfFromNexFin());
        }

        // IRPF Add Buttons
        const btnAddBem = document.getElementById('btn-add-irpf-bem');
        if (btnAddBem) btnAddBem.addEventListener('click', () => this.openIrpfBemModal());

        const btnAddTrib = document.getElementById('btn-add-irpf-tributavel');
        if (btnAddTrib) btnAddTrib.addEventListener('click', () => this.openIrpfTributavelModal());

        const btnAddIsento = document.getElementById('btn-add-irpf-isento');
        if (btnAddIsento) btnAddIsento.addEventListener('click', () => this.openIrpfIsentoModal());

        const btnAddPagto = document.getElementById('btn-add-irpf-pagamento');
        if (btnAddPagto) btnAddPagto.addEventListener('click', () => this.openIrpfPagamentoModal());

        const btnAddDiv = document.getElementById('btn-add-irpf-divida');
        if (btnAddDiv) btnAddDiv.addEventListener('click', () => this.openIrpfDividaModal());

        // Setup currency masks
        [
            'tx-input-amount', 'acc-balance', 'card-limit', 'budget-amount-input',
            'irpf-bem-val-ant', 'irpf-bem-val-atual', 'irpf-trib-rendimentos', 'irpf-trib-inss',
            'irpf-trib-irrf', 'irpf-trib-13', 'irpf-isento-valor', 'irpf-pagto-valor',
            'irpf-pagto-reembolso', 'irpf-divida-val-ant', 'irpf-divida-val-atual'
        ].forEach(id => {
            const el = document.getElementById(id);
            if (el) setupCurrencyInputMask(el);
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') this.closeAllModals();
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
                e.preventDefault();
                const search = document.getElementById('global-search-input') || document.getElementById('tx-search-input');
                if (search) search.focus();
            }
        });

        // Global search input jump
        const gSearch = document.getElementById('global-search-input');
        if (gSearch) {
            gSearch.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    const q = gSearch.value;
                    this.navigateTo('transactions');
                    const txSearch = document.getElementById('tx-search-input');
                    if (txSearch) {
                        txSearch.value = q;
                        this.renderTransactionsView();
                    }
                }
            });
        }
    }
};

// ==========================================
// START APPLICATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
