import { Provider } from 'react-redux';
import { BrowserRouter as Router } from 'react-router-dom';
import { store } from './store';
import { ThemeProvider, ErrorBoundary, ToastContainer } from './components/common';
import AppRoutes from './routes';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <ErrorBoundary>
        <ThemeProvider>
          <Router future={{ v7_startTransition: true }}>
            <ToastContainer />
            <AppRoutes />
          </Router>
        </ThemeProvider>
      </ErrorBoundary>
    </Provider>
  );
}

export default App;
