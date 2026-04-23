// Shared data for the dashboard

const formatINR = (value) => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(value);
};

const formatPercent = (value) => {
    return value.toFixed(1) + '%';
};

const DASHBOARD_DATA = {
    overview: {
        workingCapital: 45000000, // 4.5 Cr
        inventoryValue: 28500000,
        receivables: 16500000,
        deadStock: 3200000,
        avgMargin: 14.5,
        creditRisk: 4800000
    },
    
    inventoryAgeing: {
        labels: ['0-30 Days', '31-60 Days', '61-90 Days', '91-180 Days', '> 180 Days'],
        data: [12000000, 8500000, 4800000, 2000000, 1200000] // Values in INR
    },

    receivableTrend: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        data: [14000000, 13500000, 15000000, 14500000, 16000000, 16500000]
    },

    topBlockedSKUs: [
        { id: 'SKU-8921', name: 'Industrial Valve 4-inch', qty: 450, value: 450000, age: '120 days', status: 'Dead' },
        { id: 'SKU-7742', name: 'Copper Winding Wire 2mm', qty: 1200, value: 380000, age: '95 days', status: 'Slow' },
        { id: 'SKU-5510', name: 'Premium Floor Tiles (Box)', qty: 850, value: 320000, age: '110 days', status: 'Slow' },
        { id: 'SKU-3392', name: 'LED High Bay Light 150W', qty: 220, value: 285000, age: '145 days', status: 'Dead' }
    ],

    riskyCustomers: [
        { name: 'Apex Builders Ltd', due: 1250000, daysOverdue: 65, risk: 'High' },
        { name: 'Sethi Enterprises', due: 840000, daysOverdue: 45, risk: 'Medium' },
        { name: 'Global Tech Park', due: 1450000, daysOverdue: 80, risk: 'High' }
    ],

    reorderData: [
        { sku: 'Cement Grade-A 50kg', currentStock: 150, coverageDays: 8, rop: 500, status: 'Critical' },
        { sku: 'PVC Pipe 1-inch (bundle)', currentStock: 45, coverageDays: 12, rop: 120, status: 'Warning' },
        { sku: 'Switchgear Panel 32A', currentStock: 12, coverageDays: 5, rop: 40, status: 'Critical' },
        { sku: 'Acrylic Emulsion 20L', currentStock: 80, coverageDays: 15, rop: 150, status: 'Warning' }
    ],

    branchData: [
        { branch: 'Mumbai HQ', margin: 16.2, stockEfficiency: 85, score: 92 },
        { branch: 'Delhi NCR', margin: 14.1, stockEfficiency: 72, score: 81 },
        { branch: 'Bangalore', margin: 15.8, stockEfficiency: 78, score: 86 },
        { branch: 'Ahmedabad', margin: 12.5, stockEfficiency: 65, score: 71 }
    ]
};
