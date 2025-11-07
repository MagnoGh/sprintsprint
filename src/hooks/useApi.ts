import { useState, useEffect } from 'react';
import { AppError, handleError, logError } from '@/utils/errorHandler';
import mockData from '@/data/mockData.json';

interface UseApiState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * Custom Hook para consumo de API
 * Simula chamadas de API usando dados JSON locais
 * 
 * @param endpoint - Nome do endpoint (teams, players, stats, socialPosts, groups, events)
 * @returns Estado da requisição com data, loading e error
 */
export function useApi<T>(endpoint: keyof typeof mockData): UseApiState<T> {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setState((prev) => ({ ...prev, loading: true, error: null }));

        // Simula delay de rede
        await new Promise((resolve) => setTimeout(resolve, 500));

        // Verifica se o endpoint existe
        if (!(endpoint in mockData)) {
          throw new AppError(`Endpoint '${endpoint}' não encontrado`, 404);
        }

        const data = mockData[endpoint] as T;
        setState({ data, loading: false, error: null });
      } catch (err) {
        const { message } = handleError(err);
        logError(err);
        setState((prev) => ({ ...prev, loading: false, error: message }));
      }
    };

    fetchData();
  }, [endpoint]);

  return state;
}

/**
 * Hook para fazer fetch manual de dados
 */
export function useFetch<T>() {
  const [state, setState] = useState<UseApiState<T>>({
    data: null,
    loading: false,
    error: null,
  });

  const fetchData = async (endpoint: keyof typeof mockData) => {
    try {
      setState({ data: null, loading: true, error: null });

      // Simula delay de rede
      await new Promise((resolve) => setTimeout(resolve, 300));

      if (!(endpoint in mockData)) {
        throw new AppError(`Endpoint '${endpoint}' não encontrado`, 404);
      }

      const data = mockData[endpoint] as T;
      setState({ data, loading: false, error: null });
      return data;
    } catch (err) {
      const { message } = handleError(err);
      logError(err);
      setState({ data: null, loading: false, error: message });
      throw err;
    }
  };

  return { ...state, fetchData };
}
