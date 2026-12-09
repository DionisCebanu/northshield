import React from 'react';

export default class ErrorBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error, info) { console.error('NorthShield rendering error', error, info.componentStack); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main role="alert" className="flex-1 p-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Unable to display this page / Impossible d’afficher cette page</h1>
        <p className="mb-4">Reload or return to the dashboard. Your saved data has not been cleared.</p>
        <button type="button" className="underline mr-4" onClick={() => window.location.reload()}>Reload / Recharger</button>
        <a className="underline" href="/">Dashboard / Tableau de bord</a>
      </main>
    );
  }
}
