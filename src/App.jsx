import { useState } from 'react';

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontFamily: 'system-ui, -apple-system, sans-serif',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: '#fff',
    margin: 0,
    padding: '2rem',
    boxSizing: 'border-box',
  },
  card: {
    background: 'rgba(255, 255, 255, 0.15)',
    backdropFilter: 'blur(10px)',
    borderRadius: '16px',
    padding: '3rem',
    textAlign: 'center',
    maxWidth: '500px',
    width: '100%',
  },
  title: {
    fontSize: '2.5rem',
    margin: '0 0 0.5rem',
  },
  subtitle: {
    fontSize: '1.1rem',
    opacity: 0.85,
    marginBottom: '2rem',
  },
  status: {
    display: 'inline-block',
    background: '#4caf50',
    padding: '0.5rem 1.5rem',
    borderRadius: '999px',
    fontWeight: 'bold',
    fontSize: '0.95rem',
    marginBottom: '1.5rem',
  },
  button: {
    background: '#fff',
    color: '#764ba2',
    border: 'none',
    padding: '0.75rem 2rem',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'transform 0.15s',
  },
  info: {
    marginTop: '1.5rem',
    fontSize: '0.85rem',
    opacity: 0.7,
  },
};

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Deployment Test</h1>
        <p style={styles.subtitle}>
          If you can see this page, the deployment is working!
        </p>
        <div style={styles.status}>Status: Live</div>
        <div>
          <button
            style={styles.button}
            onClick={() => setCount((c) => c + 1)}
            onMouseEnter={(e) => (e.target.style.transform = 'scale(1.05)')}
            onMouseLeave={(e) => (e.target.style.transform = 'scale(1)')}
          >
            Clicked {count} time{count !== 1 ? 's' : ''}
          </button>
        </div>
        <p style={styles.info}>
          React {import.meta.env.MODE} build &bull; {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}
