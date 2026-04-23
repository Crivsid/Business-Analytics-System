// Application Logic

const ROUTES = [
    { id: 'dashboard', icon: 'layout-dashboard', label: 'Dashboard Overview' },
    { id: 'inventory', icon: 'package-open', label: 'Inventory Intelligence' },
    { id: 'credit', icon: 'shield-alert', label: 'Customer Credit Risk' },
    { id: 'profitability', icon: 'trending-up', label: 'Product Profitability' },
    { id: 'reorder', icon: 'refresh-ccw', label: 'Smart Reorder Planning' },
    { id: 'health', icon: 'activity', label: 'Working Capital Health Score' },
    { id: 'branch', icon: 'git-branch', label: 'Branch Performance' },
    { id: 'decision', icon: 'check-square', label: 'Weekly Decision Report' },
    { id: 'reports', icon: 'file-down', label: 'Reports & Export Center' },
    { id: 'settings', icon: 'settings', label: 'Settings' }
];

let currentRoute = 'dashboard';
let chartInstances = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initSidebar();
    
    // Set date
    const dateOptions = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
    document.getElementById('current-date').textContent = new Date().toLocaleDateString('en-IN', dateOptions);

    renderPage(currentRoute);
});

function initSidebar() {
    const navContainer = document.getElementById('sidebar-nav');
    navContainer.innerHTML = '';

    ROUTES.forEach(route => {
        const a = document.createElement('a');
        a.className = `nav-item ${route.id === currentRoute ? 'active' : ''}`;
        a.innerHTML = `<i data-lucide="${route.icon}"></i> <span>${route.label}</span>`;
        a.onclick = (e) => {
            e.preventDefault();
            navigateTo(route.id);
        };
        navContainer.appendChild(a);
    });
    lucide.createIcons();
}

function navigateTo(routeId) {
    if (currentRoute === routeId) return;
    currentRoute = routeId;
    initSidebar();
    renderPage(routeId);
}

function destroyCharts() {
    chartInstances.forEach(chart => chart.destroy());
    chartInstances = [];
}

function renderPage(routeId) {
    destroyCharts();
    const content = document.getElementById('page-content');
    
    switch(routeId) {
        case 'dashboard':
            content.innerHTML = renderDashboard();
            initDashboardCharts();
            break;
        case 'inventory':
            content.innerHTML = renderInventory();
            initInventoryCharts();
            break;
        case 'credit':
            content.innerHTML = renderCredit();
            initCreditCharts();
            break;
        case 'profitability':
            content.innerHTML = renderProfitability();
            initProfitabilityCharts();
            break;
        case 'reorder':
            content.innerHTML = renderReorder();
            break;
        case 'health':
            content.innerHTML = renderHealth();
            break;
        case 'branch':
            content.innerHTML = renderBranch();
            initBranchCharts();
            break;
        case 'decision':
            content.innerHTML = renderDecision();
            break;
        case 'reports':
            content.innerHTML = renderReports();
            break;
        case 'settings':
            content.innerHTML = renderSettings();
            break;
    }
    lucide.createIcons();
}

// --- Page Renderers ---

function renderDashboard() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Dashboard Overview</h1>
                <p class="page-subtitle">Welcome back, here is your business summary for today.</p>
            </div>
            <div class="actions-group">
                <button class="btn btn-outline"><i data-lucide="filter"></i> Filter</button>
                <button class="btn btn-primary"><i data-lucide="download"></i> Export Data</button>
            </div>
        </div>

        <div class="grid grid-cols-3 mb-4">
            <div class="card kpi-card">
                <div class="kpi-title">Total Working Capital <i data-lucide="wallet" class="text-muted"></i></div>
                <div class="kpi-value">${formatINR(DASHBOARD_DATA.overview.workingCapital)}</div>
                <div class="kpi-trend trend-up"><i data-lucide="trending-up"></i> +2.4% vs last month</div>
            </div>
            <div class="card kpi-card">
                <div class="kpi-title">Inventory Value <i data-lucide="package" class="text-muted"></i></div>
                <div class="kpi-value">${formatINR(DASHBOARD_DATA.overview.inventoryValue)}</div>
                <div class="kpi-trend trend-down"><i data-lucide="trending-down"></i> -1.2% (Optimized)</div>
            </div>
            <div class="card kpi-card">
                <div class="kpi-title">Receivables Outstanding <i data-lucide="receipt" class="text-muted"></i></div>
                <div class="kpi-value">${formatINR(DASHBOARD_DATA.overview.receivables)}</div>
                <div class="kpi-trend trend-down"><i data-lucide="alert-circle"></i> +5.1% delayed</div>
            </div>
            <div class="card kpi-card">
                <div class="kpi-title">Dead Stock Value <i data-lucide="archive-x" class="text-muted"></i></div>
                <div class="kpi-value text-danger">${formatINR(DASHBOARD_DATA.overview.deadStock)}</div>
                <div class="kpi-trend trend-down"><i data-lucide="trending-up"></i> Needs attention</div>
            </div>
            <div class="card kpi-card">
                <div class="kpi-title">Average Margin <i data-lucide="percent" class="text-muted"></i></div>
                <div class="kpi-value">${formatPercent(DASHBOARD_DATA.overview.avgMargin)}</div>
                <div class="kpi-trend trend-up"><i data-lucide="trending-up"></i> +0.5%</div>
            </div>
            <div class="card kpi-card">
                <div class="kpi-title">Credit Risk Exposure <i data-lucide="shield-alert" class="text-muted"></i></div>
                <div class="kpi-value text-warning">${formatINR(DASHBOARD_DATA.overview.creditRisk)}</div>
                <div class="kpi-trend trend-neutral"><i data-lucide="minus"></i> Unchanged</div>
            </div>
        </div>

        <div class="grid grid-cols-2 mb-4">
            <div class="card">
                <div class="card-header"><span class="card-title">Inventory Ageing Breakdown</span></div>
                <div class="chart-container"><canvas id="chart-inventory"></canvas></div>
            </div>
            <div class="card">
                <div class="card-header"><span class="card-title">Receivables Trend (Last 6 Months)</span></div>
                <div class="chart-container"><canvas id="chart-receivables"></canvas></div>
            </div>
        </div>

        <div class="grid grid-cols-2">
            <div class="card">
                <div class="card-header"><span class="card-title">Top Blocked Capital SKUs</span></div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>SKU / Product</th>
                                <th>Value Locked</th>
                                <th>Ageing</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${DASHBOARD_DATA.topBlockedSKUs.map(sku => `
                                <tr>
                                    <td><strong>${sku.name}</strong><br><span class="text-muted" style="font-size:12px">${sku.id}</span></td>
                                    <td class="font-bold">${formatINR(sku.value)}</td>
                                    <td><span class="status-badge badge-${sku.status === 'Dead' ? 'danger' : 'warning'}">${sku.age}</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="card">
                <div class="card-header"><span class="card-title">High Risk Customers</span></div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Customer Name</th>
                                <th>Overdue Amount</th>
                                <th>Delay Days</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${DASHBOARD_DATA.riskyCustomers.map(c => `
                                <tr>
                                    <td class="font-bold">${c.name}</td>
                                    <td class="text-danger font-bold">${formatINR(c.due)}</td>
                                    <td><span class="status-badge badge-${c.risk === 'High' ? 'danger' : 'warning'}">${c.daysOverdue} days</span></td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function renderInventory() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Inventory Intelligence</h1>
                <p class="page-subtitle">Identify blocked capital and optimize your stock levels.</p>
            </div>
        </div>
        
        <div class="alert-panel alert-warning">
            <i data-lucide="alert-triangle" class="alert-icon"></i>
            <div class="alert-content">
                <h4>Overstock Risk Detected</h4>
                <p>There are 12 items currently holding more than 90 days of sales inventory. Consider discounting to free up ₹12.5 Lakhs in capital.</p>
            </div>
        </div>

        <div class="grid grid-cols-2 mb-4">
            <div class="card">
                <div class="card-header"><span class="card-title">Capital Locked by Category</span></div>
                <div class="chart-container"><canvas id="chart-inv-category"></canvas></div>
            </div>
            <div class="card">
                <div class="card-header"><span class="card-title">Stock Ageing Visualization</span></div>
                <div class="chart-container"><canvas id="chart-inv-ageing"></canvas></div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <span class="card-title">Slow Moving & Dead Stock List</span>
                <button class="btn btn-outline"><i data-lucide="download"></i> Export</button>
            </div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>SKU ID</th>
                            <th>Product Name</th>
                            <th>Current Qty</th>
                            <th>Value Locked (INR)</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${DASHBOARD_DATA.topBlockedSKUs.map(sku => `
                            <tr>
                                <td>${sku.id}</td>
                                <td class="font-bold">${sku.name}</td>
                                <td>${sku.qty}</td>
                                <td>${formatINR(sku.value)}</td>
                                <td><span class="status-badge badge-${sku.status === 'Dead' ? 'danger' : 'warning'}">${sku.status}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderCredit() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Customer Credit Risk</h1>
                <p class="page-subtitle">Monitor receivables and identify potential defaults.</p>
            </div>
        </div>

        <div class="alert-panel alert-danger">
            <i data-lucide="shield-alert" class="alert-icon"></i>
            <div class="alert-content">
                <h4>High Risk Exposure Alert</h4>
                <p>3 customers have crossed their credit limits by more than 30%. Action required immediately to stop further supply.</p>
            </div>
        </div>

        <div class="grid grid-cols-2 mb-4">
            <div class="card">
                <div class="card-header"><span class="card-title">Payment Delay Trend</span></div>
                <div class="chart-container"><canvas id="chart-credit-trend"></canvas></div>
            </div>
            <div class="card">
                <div class="card-header"><span class="card-title">Credit Utilization Meter</span></div>
                <div class="health-gauge">
                    <div class="health-score" style="color:var(--warning)">78%</div>
                    <p class="text-muted mt-4">Total Credit Line Utilized</p>
                    <div class="progress-bar-container" style="width: 60%">
                        <div class="progress-bar bg-warning" style="width: 78%; background: var(--warning)"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderProfitability() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Product Profitability</h1>
                <p class="page-subtitle">Analyze margins and identify your true profit drivers.</p>
            </div>
        </div>

        <div class="grid grid-cols-3 mb-4">
            <div class="card">
                <div class="card-header"><span class="card-title">Margin Trend</span></div>
                <div class="chart-container chart-container-sm"><canvas id="chart-margin-trend"></canvas></div>
            </div>
            <div class="card col-span-2" style="grid-column: span 2">
                <div class="card-header"><span class="card-title">Top Profitable SKUs</span></div>
                <div class="chart-container chart-container-sm"><canvas id="chart-top-profit"></canvas></div>
            </div>
        </div>
    `;
}

function renderReorder() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Smart Reorder Planning</h1>
                <p class="page-subtitle">AI-driven reorder recommendations to prevent stockouts.</p>
            </div>
            <button class="btn btn-primary"><i data-lucide="shopping-cart"></i> Generate PO Drafts</button>
        </div>

        <div class="card">
            <div class="card-header"><span class="card-title">Urgent Reorder Recommendations</span></div>
            <div class="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Current Stock</th>
                            <th>Reorder Point (ROP)</th>
                            <th>Coverage Days left</th>
                            <th>Risk Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${DASHBOARD_DATA.reorderData.map(r => `
                            <tr>
                                <td class="font-bold">${r.sku}</td>
                                <td>${r.currentStock}</td>
                                <td>${r.rop}</td>
                                <td>${r.coverageDays} days</td>
                                <td><span class="status-badge badge-${r.status === 'Critical' ? 'danger' : 'warning'}">${r.status}</span></td>
                                <td><button class="btn btn-outline" style="padding: 4px 8px; font-size:12px;">Add to PO</button></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderHealth() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Working Capital Health Score</h1>
                <p class="page-subtitle">A holistic view of your business financial efficiency.</p>
            </div>
        </div>

        <div class="grid grid-cols-3 mb-4">
            <div class="card" style="grid-column: span 1">
                <div class="card-header"><span class="card-title">Overall Health Score</span></div>
                <div class="health-gauge">
                    <div class="health-score">82</div>
                    <p class="text-muted mt-4">Out of 100</p>
                    <span class="status-badge badge-success mt-4">Healthy</span>
                </div>
            </div>
            <div class="card" style="grid-column: span 2">
                <div class="card-header"><span class="card-title">Sub-Scores</span></div>
                <div style="display:flex; flex-direction:column; gap:24px; padding:12px;">
                    <div>
                        <div style="display:flex; justify-content:space-between; margin-bottom:8px">
                            <span class="font-bold">Inventory Efficiency</span>
                            <span>75/100</span>
                        </div>
                        <div class="progress-bar-container"><div class="progress-bar" style="width:75%; background:var(--warning)"></div></div>
                    </div>
                    <div>
                        <div style="display:flex; justify-content:space-between; margin-bottom:8px">
                            <span class="font-bold">Receivable Efficiency</span>
                            <span>88/100</span>
                        </div>
                        <div class="progress-bar-container"><div class="progress-bar" style="width:88%; background:var(--success)"></div></div>
                    </div>
                    <div>
                        <div style="display:flex; justify-content:space-between; margin-bottom:8px">
                            <span class="font-bold">Margin Stability</span>
                            <span>82/100</span>
                        </div>
                        <div class="progress-bar-container"><div class="progress-bar" style="width:82%; background:var(--success)"></div></div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderBranch() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Branch Performance Comparison</h1>
                <p class="page-subtitle">Analyze how different locations are performing.</p>
            </div>
        </div>

        <div class="grid grid-cols-2 mb-4">
            <div class="card">
                <div class="card-header"><span class="card-title">Profitability Comparison (%)</span></div>
                <div class="chart-container"><canvas id="chart-branch-profit"></canvas></div>
            </div>
            <div class="card">
                <div class="card-header"><span class="card-title">Sales Performance Leaderboard</span></div>
                <div class="table-container">
                    <table>
                        <thead>
                            <tr>
                                <th>Branch</th>
                                <th>Overall Score</th>
                                <th>Stock Efficiency</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${DASHBOARD_DATA.branchData.map(b => `
                                <tr>
                                    <td class="font-bold">${b.branch}</td>
                                    <td><span class="status-badge badge-${b.score > 80 ? 'success' : 'warning'}">${b.score}</span></td>
                                    <td>${b.stockEfficiency}%</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
}

function renderDecision() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Weekly Decision Report</h1>
                <p class="page-subtitle">AI generated priority actions for the week.</p>
            </div>
            <button class="btn btn-outline"><i data-lucide="file-text"></i> Export PDF</button>
        </div>

        <div class="card">
            <div class="card-header"><span class="card-title">Priority Action Panel</span></div>
            <ul class="action-list">
                <li>
                    <div class="action-icon danger"><i data-lucide="x-octagon"></i></div>
                    <div class="action-content">
                        <div class="action-title">Stop purchasing 12 slow-moving SKUs</div>
                        <div class="action-desc">These items are locking ₹2.4 lakh in working capital with no movement in 90 days.</div>
                    </div>
                    <button class="btn btn-outline" style="padding: 6px 12px">View Items</button>
                </li>
                <li>
                    <div class="action-icon warning"><i data-lucide="shield-alert"></i></div>
                    <div class="action-content">
                        <div class="action-title">Reduce exposure to 3 risky customers</div>
                        <div class="action-desc">Apex Builders, Sethi Enterprises, and Global Tech Park are severely overdue.</div>
                    </div>
                    <button class="btn btn-outline" style="padding: 6px 12px">View Customers</button>
                </li>
                <li>
                    <div class="action-icon success"><i data-lucide="trending-up"></i></div>
                    <div class="action-content">
                        <div class="action-title">Increase stock for 5 fast-moving products</div>
                        <div class="action-desc">Items like 'Cement Grade-A' have less than 10 days coverage. Stockout imminent.</div>
                    </div>
                    <button class="btn btn-outline" style="padding: 6px 12px">Create PO</button>
                </li>
                <li>
                    <div class="action-icon warning"><i data-lucide="percent"></i></div>
                    <div class="action-content">
                        <div class="action-title">Adjust prices for 8 low-margin items</div>
                        <div class="action-desc">Supplier prices increased by 4%, but sales prices weren't updated.</div>
                    </div>
                    <button class="btn btn-outline" style="padding: 6px 12px">Review Pricing</button>
                </li>
            </ul>
        </div>
    `;
}

function renderReports() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Reports & Export Center</h1>
                <p class="page-subtitle">Download standardized business intelligence reports.</p>
            </div>
        </div>
        <div class="grid grid-cols-2">
            <div class="card">
                <div class="card-header"><span class="card-title">Inventory Risk Report</span></div>
                <p class="text-muted mb-4">Detailed breakdown of dead stock, slow movers, and capital locked.</p>
                <button class="btn btn-outline"><i data-lucide="download"></i> Download CSV</button>
            </div>
            <div class="card">
                <div class="card-header"><span class="card-title">Customer Exposure Report</span></div>
                <p class="text-muted mb-4">Full ageing report, overdue amounts, and calculated credit risks.</p>
                <button class="btn btn-outline"><i data-lucide="download"></i> Download Excel</button>
            </div>
            <div class="card">
                <div class="card-header"><span class="card-title">Margin Leakage Report</span></div>
                <p class="text-muted mb-4">Identify products and branches dragging down overall margins.</p>
                <button class="btn btn-outline"><i data-lucide="download"></i> Download PDF</button>
            </div>
            <div class="card">
                <div class="card-header"><span class="card-title">Weekly Decision Summary</span></div>
                <p class="text-muted mb-4">A complete boardroom-ready PDF summary of critical actions.</p>
                <button class="btn btn-primary"><i data-lucide="file-text"></i> Download PDF</button>
            </div>
        </div>
    `;
}

function renderSettings() {
    return `
        <div class="page-header">
            <div>
                <h1 class="page-title">Settings</h1>
                <p class="page-subtitle">Manage company profile, data and users.</p>
            </div>
        </div>
        <div class="grid grid-cols-2 mb-4">
            <div class="card">
                <div class="card-header"><span class="card-title">Company Profile</span></div>
                <div style="display:flex; flex-direction:column; gap:16px;">
                    <div><label class="text-muted" style="display:block;margin-bottom:4px">Company Name</label><input type="text" class="select-input" style="width:100%" value="Reliance Distributors Ltd"></div>
                    <div><label class="text-muted" style="display:block;margin-bottom:4px">Currency</label><input type="text" class="select-input" style="width:100%" value="INR (₹)" disabled></div>
                    <button class="btn btn-primary" style="width:max-content">Save Changes</button>
                </div>
            </div>
            <div class="card">
                <div class="card-header"><span class="card-title">Subscription Plan</span></div>
                <div class="health-gauge" style="padding:16px 0">
                    <span class="status-badge badge-success" style="font-size:18px; padding:8px 16px;">Enterprise Pro</span>
                    <p class="text-muted mt-4">Renews on Oct 12, 2026</p>
                </div>
                <button class="btn btn-outline" style="align-self:center">Manage Billing</button>
            </div>
        </div>
        <div class="card">
            <div class="card-header"><span class="card-title">Upload Data (Manual Entry)</span></div>
            <div style="border: 2px dashed var(--border); padding: 48px; text-align: center; border-radius: var(--radius-md);">
                <i data-lucide="upload-cloud" style="width:48px; height:48px; color:var(--text-muted); margin-bottom:16px;"></i>
                <h3 class="font-bold">Drag and drop your Excel / CSV files here</h3>
                <p class="text-muted mt-4 mb-4">Upload inventory, sales, or accounts receivable dumps.</p>
                <button class="btn btn-outline">Browse Files</button>
            </div>
        </div>
    `;
}

// --- Chart Initializations ---
const commonOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: { position: 'bottom' }
    }
};

function initDashboardCharts() {
    const ctxInv = document.getElementById('chart-inventory');
    if(ctxInv) {
        chartInstances.push(new Chart(ctxInv, {
            type: 'bar',
            data: {
                labels: DASHBOARD_DATA.inventoryAgeing.labels,
                datasets: [{
                    label: 'Inventory Value (INR)',
                    data: DASHBOARD_DATA.inventoryAgeing.data,
                    backgroundColor: ['#10b981', '#34d399', '#f59e0b', '#f97316', '#ef4444'],
                    borderRadius: 4
                }]
            },
            options: commonOptions
        }));
    }

    const ctxRec = document.getElementById('chart-receivables');
    if(ctxRec) {
        chartInstances.push(new Chart(ctxRec, {
            type: 'line',
            data: {
                labels: DASHBOARD_DATA.receivableTrend.labels,
                datasets: [{
                    label: 'Receivables Outstanding (INR)',
                    data: DASHBOARD_DATA.receivableTrend.data,
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: commonOptions
        }));
    }
}

function initInventoryCharts() {
    const ctxCat = document.getElementById('chart-inv-category');
    if(ctxCat) {
        chartInstances.push(new Chart(ctxCat, {
            type: 'doughnut',
            data: {
                labels: ['Electronics', 'Hardware', 'Plumbing', 'Paints', 'Electricals'],
                datasets: [{
                    data: [8500000, 5200000, 3100000, 6400000, 5300000],
                    backgroundColor: ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'],
                    borderWidth: 0
                }]
            },
            options: commonOptions
        }));
    }
    const ctxAge = document.getElementById('chart-inv-ageing');
    if(ctxAge) {
        chartInstances.push(new Chart(ctxAge, {
            type: 'bar',
            data: {
                labels: DASHBOARD_DATA.inventoryAgeing.labels,
                datasets: [{
                    label: 'Inventory Value (INR)',
                    data: DASHBOARD_DATA.inventoryAgeing.data,
                    backgroundColor: '#64748b',
                    borderRadius: 4
                }]
            },
            options: commonOptions
        }));
    }
}

function initCreditCharts() {
    const ctx = document.getElementById('chart-credit-trend');
    if(ctx) {
        chartInstances.push(new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [
                    {
                        label: 'On Time',
                        data: [120, 130, 110, 140, 130, 110],
                        backgroundColor: '#10b981'
                    },
                    {
                        label: 'Delayed 30+ Days',
                        data: [20, 25, 30, 22, 35, 45],
                        backgroundColor: '#f59e0b'
                    },
                    {
                        label: 'Default Risk',
                        data: [5, 4, 8, 10, 12, 15],
                        backgroundColor: '#ef4444'
                    }
                ]
            },
            options: {
                ...commonOptions,
                scales: { x: { stacked: true }, y: { stacked: true } }
            }
        }));
    }
}

function initProfitabilityCharts() {
    const ctxM = document.getElementById('chart-margin-trend');
    if(ctxM) {
        chartInstances.push(new Chart(ctxM, {
            type: 'line',
            data: {
                labels: ['Q1', 'Q2', 'Q3', 'Q4'],
                datasets: [{
                    label: 'Avg Margin %',
                    data: [13.2, 13.8, 14.1, 14.5],
                    borderColor: '#8b5cf6',
                    tension: 0.4
                }]
            },
            options: commonOptions
        }));
    }
    const ctxP = document.getElementById('chart-top-profit');
    if(ctxP) {
        chartInstances.push(new Chart(ctxP, {
            type: 'bar',
            data: {
                labels: ['LED Lights', 'Copper Wire', 'Premium Tiles', 'Smart Switches'],
                datasets: [{
                    label: 'Total Profit Contribution (INR)',
                    data: [1200000, 950000, 850000, 720000],
                    backgroundColor: '#3b82f6',
                    borderRadius: 4
                }]
            },
            options: { ...commonOptions, indexAxis: 'y' }
        }));
    }
}

function initBranchCharts() {
    const ctx = document.getElementById('chart-branch-profit');
    if(ctx) {
        chartInstances.push(new Chart(ctx, {
            type: 'bar',
            data: {
                labels: DASHBOARD_DATA.branchData.map(b => b.branch),
                datasets: [{
                    label: 'Margin %',
                    data: DASHBOARD_DATA.branchData.map(b => b.margin),
                    backgroundColor: '#10b981',
                    borderRadius: 4
                }]
            },
            options: commonOptions
        }));
    }
}
