'use client';

import { useCallback, useReducer, useRef } from 'react';
import { api, ApiError } from '@/lib/api-client';

// ─── State ─────────────────────────────────────────────────────────────────

interface ResourceState<T> {
  data: T | null;
  list: T[];
  loading: boolean;
  error: string | null;
}

type Action<T> =
  | { type: 'LOADING' }
  | { type: 'SET_DATA'; payload: T }
  | { type: 'SET_LIST'; payload: T[] }
  | { type: 'APPEND_LIST'; payload: T[] }
  | { type: 'REMOVE_FROM_LIST'; payload: (item: T) => boolean }
  | { type: 'UPDATE_IN_LIST'; payload: { predicate: (item: T) => boolean; changes: Partial<T> } }
  | { type: 'ERROR'; payload: string }
  | { type: 'CLEAR' };

function createReducer<T>() {
  return (state: ResourceState<T>, action: Action<T>): ResourceState<T> => {
    switch (action.type) {
      case 'LOADING':
        return { ...state, loading: true, error: null };
      case 'SET_DATA':
        return { ...state, data: action.payload, loading: false, error: null };
      case 'SET_LIST':
        return { ...state, list: action.payload, loading: false, error: null };
      case 'APPEND_LIST':
        return { ...state, list: [...state.list, ...action.payload], loading: false };
      case 'REMOVE_FROM_LIST':
        return { ...state, list: state.list.filter((item) => !action.payload(item)), loading: false };
      case 'UPDATE_IN_LIST':
        return {
          ...state,
          list: state.list.map((item) =>
            action.payload.predicate(item) ? { ...item, ...action.payload.changes } : item
          ),
          loading: false,
        };
      case 'ERROR':
        return { ...state, loading: false, error: action.payload };
      case 'CLEAR':
        return { data: null, list: [], loading: false, error: null };
      default:
        return state;
    }
  };
}

// ─── Hook ──────────────────────────────────────────────────────────────────

export function useResources<T>() {
  const reducer = useRef(createReducer<T>()).current;
  const [state, dispatch] = useReducer(reducer, {
    data: null,
    list: [],
    loading: false,
    error: null,
  });

  const fetchList = useCallback(async (url: string, params?: Record<string, string>) => {
    dispatch({ type: 'LOADING' });
    try {
      const data = await api.get<T[]>(url, { params });
      dispatch({ type: 'SET_LIST', payload: data });
      return data;
    } catch (err) {
      const message = err instanceof ApiError ? `${err.status}: ${err.statusText}` : 'Failed to fetch resources';
      dispatch({ type: 'ERROR', payload: message });
      return null;
    }
  }, []);

  const fetchOne = useCallback(async (url: string, params?: Record<string, string>) => {
    dispatch({ type: 'LOADING' });
    try {
      const data = await api.get<T>(url, { params });
      dispatch({ type: 'SET_DATA', payload: data });
      return data;
    } catch (err) {
      const message = err instanceof ApiError ? `${err.status}: ${err.statusText}` : 'Failed to fetch resource';
      dispatch({ type: 'ERROR', payload: message });
      return null;
    }
  }, []);

  const create = useCallback(async (url: string, body: unknown) => {
    dispatch({ type: 'LOADING' });
    try {
      const data = await api.post<T>(url, body);
      dispatch({ type: 'SET_DATA', payload: data });
      return data;
    } catch (err) {
      const message = err instanceof ApiError ? `${err.status}: ${err.statusText}` : 'Failed to create resource';
      dispatch({ type: 'ERROR', payload: message });
      return null;
    }
  }, []);

  const remove = useCallback(async (url: string, predicate: (item: T) => boolean) => {
    dispatch({ type: 'LOADING' });
    try {
      await api.delete(url);
      dispatch({ type: 'REMOVE_FROM_LIST', payload: predicate });
      return true;
    } catch (err) {
      const message = err instanceof ApiError ? `${err.status}: ${err.statusText}` : 'Failed to delete resource';
      dispatch({ type: 'ERROR', payload: message });
      return false;
    }
  }, []);

  const update = useCallback(
    async (url: string, body: Partial<T>, predicate: (item: T) => boolean) => {
      dispatch({ type: 'LOADING' });
      try {
        const data = await api.put<T>(url, body);
        dispatch({ type: 'UPDATE_IN_LIST', payload: { predicate, changes: data as Partial<T> } });
        return data;
      } catch (err) {
        const message = err instanceof ApiError ? `${err.status}: ${err.statusText}` : 'Failed to update resource';
        dispatch({ type: 'ERROR', payload: message });
        return null;
      }
    },
    []
  );

  const clear = useCallback(() => {
    dispatch({ type: 'CLEAR' });
  }, []);

  return {
    ...state,
    fetchList,
    fetchOne,
    create,
    remove,
    update,
    clear,
  };
}
