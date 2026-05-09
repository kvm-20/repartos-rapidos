import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { API } from '../services/api';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [paquetes, setPaquetes]       = useState([]);
  const [repartidores, setRepartidores] = useState([]);
  const [loading, setLoading]         = useState(true);
  const [toast, setToast]             = useState(null);

  // ── Cargar datos iniciales ───────────────
  const refreshPaquetes = useCallback(async () => {
    const data = await API.getPaquetes();
    setPaquetes(data);
  }, []);

  const refreshRepartidores = useCallback(async () => {
    const data = await API.getRepartidores();
    setRepartidores(data);
  }, []);

  useEffect(() => {
    async function init() {
      const user = await API.getCurrentUser();
      setCurrentUser(user);
      await refreshPaquetes();
      await refreshRepartidores();
      setLoading(false);
    }
    init();
  }, [refreshPaquetes, refreshRepartidores]);

  // ── Auth ──────────────────────────────────
  const login = async (username, password) => {
    const user = await API.login(username, password);
    if (user) setCurrentUser(user);
    return user;
  };

  const logout = async () => {
    await API.logout();
    setCurrentUser(null);
  };

  // ── Paquetes CRUD ─────────────────────────
  const createPaquete = async (datos) => {
    const nuevo = await API.createPaquete(datos);
    await refreshPaquetes();
    return nuevo;
  };

  const updatePaquete = async (id, cambios) => {
    await API.updatePaquete(id, cambios);
    await refreshPaquetes();
  };

  // ── Toast notifications ───────────────────
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <AppContext.Provider value={{
      currentUser, loading,
      paquetes, repartidores,
      login, logout,
      createPaquete, updatePaquete,
      refreshPaquetes, refreshRepartidores,
      toast, showToast,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
