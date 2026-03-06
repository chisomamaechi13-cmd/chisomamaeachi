// React components using createElement (no JSX, no Babel needed)
const e = React.createElement;

// --- Availability Badge ---
function Badge() {
  const [show, setShow] = React.useState(true);
  if (!show) return null;
  return e('div', {
    onClick: () => setShow(false),
    style: {
      display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
      marginTop: '1.2rem', padding: '0.4rem 1rem',
      background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(59,130,246,0.3)',
      borderRadius: '20px', fontSize: '0.8rem', color: '#3b82f6', cursor: 'pointer'
    }
  },
    e('span', { style: { width: 7, height: 7, borderRadius: '50%', background: '#3b82f6', display: 'inline-block' } }),
    'Available for projects   ✕'
  );
}

// --- Service Cards ---
const services = [
  {
    icon: '',
    title: 'Data Analysis',
    desc: 'Collecting, cleaning and analyzing datasets to uncover trends and actionable insights.',
    tools: ['Excel', 'Python', 'SQL', 'Statistics']
  },
  {
    icon: '',
    title: 'Data Visualization',
    desc: 'Turning complex data into clear, interactive charts and dashboards that tell a story.',
    tools: ['Power BI', 'Tableau', 'Matplotlib']
  },
  {
    icon: '',
    title: 'Database & Reporting',
    desc: 'Querying databases and producing structured reports for informed decision-making.',
    tools: ['SQL', 'MySQL', 'Pandas', 'Excel Reports']
  }
];

function Card({ s }) {
  return e('div', { className: 'card' },
    e('div', { className: 'card-icon' }, s.icon),
    e('h3', { className: 'card-title' }, s.title),
    e('p', { className: 'card-desc' }, s.desc),
    e('div', { className: 'chips' },
      ...s.tools.map(t => e('span', { className: 'chip', key: t }, t))
    )
  );
}

function Cards() {
  return e('div', { className: 'cards' },
    ...services.map(s => e(Card, { s, key: s.title }))
  );
}

// Mount both components
ReactDOM.createRoot(document.getElementById('react-badge')).render(e(Badge));
ReactDOM.createRoot(document.getElementById('react-services')).render(e(Cards));
