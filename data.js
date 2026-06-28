const DB = {

  kpi: {
    '7':   { mau: '24,817', mrr: '$84,320',  session: '6m 42s', adopt: '67.3%', mauD: '+12.4%', mrrD: '+8.7%',  sessD: '-2.1%',  adoptD: '+5.9%',  mauUp: true,  mrrUp: true,  sessUp: false, adoptUp: true },
    '30':  { mau: '22,104', mrr: '$79,840',  session: '7m 01s', adopt: '63.8%', mauD: '+9.2%',  mrrD: '+6.1%',  sessD: '+1.3%',  adoptD: '+3.4%',  mauUp: true,  mrrUp: true,  sessUp: true,  adoptUp: true },
    '90':  { mau: '18,430', mrr: '$68,200',  session: '6m 18s', adopt: '58.1%', mauD: '+21.0%', mrrD: '+15.4%', sessD: '-4.2%',  adoptD: '+11.2%', mauUp: true,  mrrUp: true,  sessUp: false, adoptUp: true },
    '365': { mau: '9,812',  mrr: '$41,600',  session: '5m 50s', adopt: '44.7%', mauD: '+153%',  mrrD: '+102%',  sessD: '+14.9%', adoptD: '+50.4%', mauUp: true,  mrrUp: true,  sessUp: true,  adoptUp: true }
  },

  users: [
    { name: 'Ananya Verma',   email: 'a.verma@techco.in',    plan: 'Enterprise', seen: '2m ago',  sessions: 142, events: 3841, mrr: '$499', status: 'active'  },
    { name: 'Rohan Mehta',    email: 'r.mehta@startup.io',   plan: 'Pro',        seen: '11m ago', sessions: 87,  events: 1204, mrr: '$79',  status: 'active'  },
    { name: 'Priya Sinha',    email: 'p.sinha@corp.com',     plan: 'Pro',        seen: '34m ago', sessions: 61,  events: 890,  mrr: '$79',  status: 'trial'   },
    { name: 'Vikram Das',     email: 'v.das@ai.co',          plan: 'Enterprise', seen: '1h ago',  sessions: 203, events: 5120, mrr: '$499', status: 'active'  },
    { name: 'Sneha Rao',      email: 's.rao@saas.io',        plan: 'Starter',    seen: '2h ago',  sessions: 12,  events: 88,   mrr: '$19',  status: 'new'     },
    { name: 'Arjun Nair',     email: 'a.nair@dev.com',       plan: 'Pro',        seen: '5h ago',  sessions: 44,  events: 622,  mrr: '$79',  status: 'churned' },
    { name: 'Deepa Krishnan', email: 'd.krish@fintech.in',   plan: 'Enterprise', seen: '6h ago',  sessions: 178, events: 4302, mrr: '$499', status: 'active'  },
    { name: 'Karan Bajaj',    email: 'k.bajaj@edtech.io',    plan: 'Pro',        seen: '8h ago',  sessions: 33,  events: 441,  mrr: '$79',  status: 'trial'   },
    { name: 'Ritika Sharma',  email: 'r.sharma@health.com',  plan: 'Starter',    seen: '12h ago', sessions: 8,   events: 54,   mrr: '$19',  status: 'new'     },
    { name: 'Nikhil Gupta',   email: 'n.gupta@logistics.in', plan: 'Pro',        seen: '1d ago',  sessions: 56,  events: 780,  mrr: '$79',  status: 'active'  },
    { name: 'Aisha Khan',     email: 'a.khan@ecomm.io',      plan: 'Enterprise', seen: '1d ago',  sessions: 219, events: 6100, mrr: '$499', status: 'active'  },
    { name: 'Suresh Patel',   email: 's.patel@infra.co',     plan: 'Starter',    seen: '2d ago',  sessions: 4,   events: 22,   mrr: '$19',  status: 'churned' }
  ],

  funnel: [
    { name: 'Visitors',  count: 48200, color: '#7c3aed' },
    { name: 'Signups',   count: 9640,  color: '#6d28d9' },
    { name: 'Onboarded', count: 5780,  color: '#5b21b6' },
    { name: 'Activated', count: 3246,  color: '#4c1d95' },
    { name: 'Paid',      count: 1810,  color: '#3b0764' }
  ],

  features: [
    { name: 'Dashboard View',     pct: 94 },
    { name: 'CSV Export',         pct: 78 },
    { name: 'Team Collaboration', pct: 61 },
    { name: 'API Integration',    pct: 47 },
    { name: 'AI Insights',        pct: 39 },
    { name: 'Custom Reports',     pct: 28 },
    { name: 'Webhooks',           pct: 17 }
  ],

  heatmap: [0.05, 0.03, 0.02, 0.02, 0.03, 0.06, 0.12, 0.28, 0.52, 0.71, 0.85, 0.92, 0.88, 0.90, 0.87, 0.83, 0.79, 0.72, 0.65, 0.55, 0.42, 0.30, 0.18, 0.10],

  revenue: {
    labels: ['Pro', 'Enterprise', 'Starter'],
    values: [43846, 26139, 14334],
    colors: ['#7c3aed', '#4f46e5', '#8b5cf6']
  },

  insights: [
    {
      type: 'anomaly',
      typeLabel: '⚠ Anomaly Detected',
      text: 'Mobile session drop-off at onboarding step 3 is 38% higher than desktop baseline over the last 48h.',
      stat: '−38% drop',
      statClass: 'red'
    },
    {
      type: 'trend',
      typeLabel: '↗ Emerging Trend',
      text: 'Users who enable dark mode show 2.4× longer retention through day 30 compared to non-adopters.',
      stat: '2.4× retain',
      statClass: 'violet'
    },
    {
      type: 'opportunity',
      typeLabel: '✦ Opportunity',
      text: 'Segment "Power Users" (top 8%) hasn\'t been exposed to the new export feature — high conversion probability.',
      stat: '+$12K MRR',
      statClass: 'green'
    }
  ],

  generateDAU(days) {
    const labels = [];
    const dau    = [];
    const events = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      labels.push(d.toLocaleDateString('en', { month: 'short', day: 'numeric' }));
      const base = 600 + Math.sin(i / 5) * 120 + Math.random() * 200;
      dau.push(Math.round(base));
      events.push(Math.round(base * 4.2));
    }
    return { labels, dau, events };
  }

};
