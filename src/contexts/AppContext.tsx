import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { AppState, User, Organization } from '../types';

interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
  login: (user: User, organization: Organization) => void;
  logout: () => void;
  switchOrganization: (organization: Organization) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

type AppAction =
  | { type: 'LOGIN'; payload: { user: User; organization: Organization } }
  | { type: 'LOGOUT' }
  | { type: 'SWITCH_ORGANIZATION'; payload: Organization }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'SET_ORGANIZATIONS'; payload: Organization[] };

const initialState: AppState = {
  user: null,
  currentOrganization: null,
  organizations: [],
  isLoading: false,
  error: null,
};

const appReducer = (state: AppState, action: AppAction): AppState => {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload.user,
        currentOrganization: action.payload.organization,
        organizations: [action.payload.organization],
        isLoading: false,
        error: null,
      };
    case 'LOGOUT':
      return {
        ...initialState,
      };
    case 'SWITCH_ORGANIZATION':
      return {
        ...state,
        currentOrganization: action.payload,
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };
    case 'SET_ERROR':
      return {
        ...state,
        error: action.payload,
        isLoading: false,
      };
    case 'SET_ORGANIZATIONS':
      return {
        ...state,
        organizations: action.payload,
      };
    default:
      return state;
  }
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const login = (user: User, organization: Organization) => {
    dispatch({ type: 'LOGIN', payload: { user, organization } });
  };

  const logout = () => {
    dispatch({ type: 'LOGOUT' });
  };

  const switchOrganization = (organization: Organization) => {
    dispatch({ type: 'SWITCH_ORGANIZATION', payload: organization });
  };

  const setLoading = (loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const setError = (error: string | null) => {
    dispatch({ type: 'SET_ERROR', payload: error });
  };

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        login,
        logout,
        switchOrganization,
        setLoading,
        setError,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
