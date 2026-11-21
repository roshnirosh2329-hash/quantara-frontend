import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('QUANTARA ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReset = () => {
    try {
      localStorage.removeItem('quantara_cart');
      localStorage.removeItem('quantara_inventory');
      localStorage.removeItem('quantara_wishlist');
      localStorage.removeItem('quantara_recently_viewed');
    } catch {
      // ignore
    }
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div style={{
          minHeight: '100vh',
          backgroundColor: '#08080c',
          color: '#f8fafc',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
          textAlign: 'center'
        }}>
          <div style={{
            maxWidth: '520px',
            backgroundColor: '#121218',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            padding: '36px 28px',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)'
          }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: 'rgba(239, 68, 68, 0.15)',
              color: '#ef4444',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '24px',
              margin: '0 auto 18px',
              border: '1px solid rgba(239, 68, 68, 0.3)'
            }}>
              ⚠️
            </div>
            <h2 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '10px', color: '#f8fafc' }}>
              QUANTARA System Recovery
            </h2>
            <p style={{ fontSize: '14px', color: '#94a3b8', lineHeight: 1.6, marginBottom: '20px' }}>
              A temporary runtime error was intercepted: {this.state.error?.message || 'Unknown error'}. Click below to reset the local session cache and restore the store.
            </p>
            <button
              type="button"
              onClick={this.handleReset}
              style={{
                backgroundColor: '#ccff00',
                color: '#08080c',
                fontWeight: 700,
                fontSize: '14px',
                padding: '12px 28px',
                borderRadius: '9999px',
                border: 'none',
                cursor: 'pointer',
                transition: 'transform 0.2s ease'
              }}
            >
              Reset Session &amp; Restore Store
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
