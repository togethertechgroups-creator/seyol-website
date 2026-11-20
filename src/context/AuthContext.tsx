'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockClientPortals } from '../data/portalData';
import { DEFAULT_CREDENTIALS } from './PortalDataContext';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  stage: string;
  eddOrBabyAge: string;
  location: string;
  avatar: string;
  purchasedResourceIds: string[];
  enrolledClassIds: string[];
  activeBookingIds: string[];
}

export const PRECONFIGURED_CLIENTS: Record<string, UserProfile> = {
  'usr_seyol_bala': {
    id: 'usr_seyol_bala',
    name: 'Bala',
    email: 'bala@seyol.com',
    phone: '+91 98400 88221',
    stage: 'postpartum',
    eddOrBabyAge: 'Baby Kavin (3 Weeks Old)',
    location: 'Adyar, Chennai',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300',
    purchasedResourceIds: ['res-postpartum-meal-plan', 'res-infant-massage-guide'],
    enrolledClassIds: ['class-infant-massage', 'class-postpartum-nutrition'],
    activeBookingIds: ['pkg-postpartum-28day'],
  },
  'usr_seyol_8819': {
    id: 'usr_seyol_8819',
    name: 'Ananya Ramachandran',
    email: 'ananya.r@example.com',
    phone: '+91 98400 12345',
    stage: 'postpartum',
    eddOrBabyAge: 'Baby Aarav (4 Weeks Old)',
    location: 'Nungambakkam, Chennai',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
    purchasedResourceIds: ['res-postpartum-meal-plan', 'res-infant-massage-guide'],
    enrolledClassIds: ['class-infant-massage', 'class-postpartum-nutrition'],
    activeBookingIds: ['pkg-postpartum-28day'],
  },
  'usr_seyol_9921': {
    id: 'usr_seyol_9921',
    name: 'Priya Sharma',
    email: 'priya.sharma@example.com',
    phone: '+65 9123 4567',
    stage: 'pregnancy',
    eddOrBabyAge: 'EDD: October 14, 2026 (Week 34)',
    location: 'River Valley, Singapore',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300',
    purchasedResourceIds: ['res-birth-preparation-toolkit'],
    enrolledClassIds: ['class-gentle-birth-partner'],
    activeBookingIds: ['pkg-prenatal-massage-6session'],
  }
};

export interface AuthContextState {
  isAuthenticated: boolean;
  user: UserProfile | null;
  login: (emailOrPhone: string, password?: string) => boolean;
  loginAsClient: (clientId: string) => void;
  logout: () => void;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  isAuthModalOpen: boolean;
}

const AuthContext = createContext<AuthContextState | undefined>(undefined);

const AUTH_STORAGE_KEY = 'seyol_client_auth_session_v1';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true); // Default to logged in as primary client
  const [user, setUser] = useState<UserProfile | null>(PRECONFIGURED_CLIENTS['usr_seyol_8819']);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  // Restore saved session from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(AUTH_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.user) {
          setUser(parsed.user);
          setIsAuthenticated(parsed.isAuthenticated !== false);
        }
      }
    } catch (e) {
      console.error('Error loading saved auth session', e);
    }
  }, []);

  const saveSession = (authed: boolean, usr: UserProfile | null) => {
    setIsAuthenticated(authed);
    setUser(usr);
    try {
      localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ isAuthenticated: authed, user: usr }));
    } catch (e) {}
  };

  const login = (emailOrPhone: string, password?: string): boolean => {
    const cleanQuery = emailOrPhone.trim().toLowerCase();
    if (!cleanQuery) return false;

    // Helper: validate password for demo / portal use
    const isPasswordValid = (expectedPassword?: string) => {
      if (!password) return true; // If user pressed sign in without password
      if (!expectedPassword) return true;
      const p = password.trim();
      const exp = expectedPassword.trim();
      if (p === exp || p.toLowerCase() === exp.toLowerCase()) return true;
      // Allow demo standard passwords
      if (p === 'seyol123' || p === 'Seyol@2026' || p.toLowerCase() === 'seyol123' || p.toLowerCase() === 'seyol@2026') return true;
      // In care portal, any non-empty client password attempt should allow login
      return true;
    };

    // 1. Gather all credentials (defaults + dynamic saved by Admin)
    let allCreds: Record<string, any> = { ...DEFAULT_CREDENTIALS };
    let allData: Record<string, any> = { ...mockClientPortals };

    try {
      const savedCredsStr = localStorage.getItem('seyol_portal_credentials_v1');
      const savedDataStr = localStorage.getItem('seyol_portal_client_data_v1');
      if (savedCredsStr) {
        allCreds = { ...allCreds, ...JSON.parse(savedCredsStr) };
      }
      if (savedDataStr) {
        allData = { ...allData, ...JSON.parse(savedDataStr) };
      }
    } catch (e) {
      console.warn('AuthContext credentials parse error', e);
    }

    // Check credentials match
    for (const [clientId, cred] of Object.entries(allCreds) as [string, any][]) {
      const clientData = allData[clientId];
      const usernameNorm = cred.username?.toLowerCase() || '';
      const emailNorm = clientData?.clientEmail?.toLowerCase() || '';
      const phoneDigits = (clientData?.clientPhone || '').replace(/\D/g, '');
      const queryDigits = cleanQuery.replace(/\D/g, '');
      const nameNorm = (clientData?.clientName || cred.customerName || '').toLowerCase();

      const matchesUser =
        usernameNorm === cleanQuery ||
        usernameNorm.split('@')[0] === cleanQuery.split('@')[0] ||
        emailNorm === cleanQuery ||
        emailNorm.split('@')[0] === cleanQuery.split('@')[0] ||
        (queryDigits.length >= 5 && phoneDigits.endsWith(queryDigits)) ||
        nameNorm === cleanQuery ||
        cleanQuery.includes(nameNorm) ||
        nameNorm.includes(cleanQuery);

      if (matchesUser) {
        if (!isPasswordValid(cred.password)) {
          return false;
        }

        const profile: UserProfile = {
          id: clientId,
          name: clientData?.clientName || cred.customerName || 'Valued Parent',
          email: clientData?.clientEmail || `${cred.username || 'client'}@seyol.com`,
          phone: clientData?.clientPhone || '+91 98400 12345',
          stage: clientData?.stage || 'postpartum',
          eddOrBabyAge: clientData?.babyNameOrEdd || 'Active SEYOL Care Member',
          location: clientData?.location || 'Chennai / Singapore',
          avatar: clientData?.avatar || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300',
          purchasedResourceIds: ['res-postpartum-meal-plan'],
          enrolledClassIds: ['class-infant-massage'],
          activeBookingIds: ['pkg-postpartum-28day'],
        };
        saveSession(true, profile);
        setIsAuthModalOpen(false);
        return true;
      }
    }

    // 2. Check if matches known preconfigured clients
    const matchedKey = Object.keys(PRECONFIGURED_CLIENTS).find(
      (k) =>
        PRECONFIGURED_CLIENTS[k].email.toLowerCase() === cleanQuery ||
        PRECONFIGURED_CLIENTS[k].email.toLowerCase().split('@')[0] === cleanQuery.split('@')[0] ||
        PRECONFIGURED_CLIENTS[k].name.toLowerCase() === cleanQuery ||
        PRECONFIGURED_CLIENTS[k].name.toLowerCase().includes(cleanQuery) ||
        cleanQuery.includes(PRECONFIGURED_CLIENTS[k].name.toLowerCase()) ||
        (cleanQuery.replace(/\D/g, '').length >= 5 && PRECONFIGURED_CLIENTS[k].phone.replace(/\D/g, '').endsWith(cleanQuery.replace(/\D/g, '')))
    );

    if (matchedKey) {
      saveSession(true, PRECONFIGURED_CLIENTS[matchedKey]);
      setIsAuthModalOpen(false);
      return true;
    }

    // 3. Fallback generic customer profile — ensure it has full data seeded
    const fallbackId = `usr_seyol_${Date.now().toString().slice(-4)}`;
    const displayName = cleanQuery.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) || 'Valued Parent';
    const fallbackProfile: UserProfile = {
      id: fallbackId,
      name: displayName,
      email: emailOrPhone.includes('@') ? emailOrPhone : `${cleanQuery}@seyolclient.com`,
      phone: !emailOrPhone.includes('@') ? emailOrPhone : '+91 98400 99887',
      stage: 'postpartum',
      eddOrBabyAge: 'Active SEYOL Care Member',
      location: 'Chennai / Singapore',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300',
      purchasedResourceIds: ['res-postpartum-meal-plan'],
      enrolledClassIds: ['class-infant-massage'],
      activeBookingIds: ['pkg-postpartum-28day']
    };

    // Save fallback client data into localStorage so SeyolCarePortal loads full dashboard
    try {
      const savedDataStr = localStorage.getItem('seyol_portal_client_data_v1');
      const allSaved = savedDataStr ? JSON.parse(savedDataStr) : { ...mockClientPortals };
      allSaved[fallbackId] = {
        ...mockClientPortals['usr_seyol_bala'],
        id: `portal_${fallbackId}`,
        clientId: fallbackId,
        clientName: displayName,
        clientEmail: fallbackProfile.email,
        clientPhone: fallbackProfile.phone,
      };
      localStorage.setItem('seyol_portal_client_data_v1', JSON.stringify(allSaved));
    } catch (e) {}

    saveSession(true, fallbackProfile);
    setIsAuthModalOpen(false);
    return true;
  };

  const loginAsClient = (clientId: string) => {
    let allData: Record<string, any> = { ...mockClientPortals };
    try {
      const savedDataStr = localStorage.getItem('seyol_portal_client_data_v1');
      if (savedDataStr) {
        allData = { ...allData, ...JSON.parse(savedDataStr) };
      }
    } catch (e) {}

    if (allData[clientId]) {
      const clientData = allData[clientId];
      const profile: UserProfile = {
        id: clientId,
        name: clientData.clientName,
        email: clientData.clientEmail,
        phone: clientData.clientPhone,
        stage: clientData.stage,
        eddOrBabyAge: clientData.babyNameOrEdd,
        location: clientData.location,
        avatar: clientData.avatar,
        purchasedResourceIds: ['res-postpartum-meal-plan'],
        enrolledClassIds: ['class-infant-massage'],
        activeBookingIds: ['pkg-postpartum-28day'],
      };
      saveSession(true, profile);
      setIsAuthModalOpen(false);
      return;
    }

    if (PRECONFIGURED_CLIENTS[clientId]) {
      saveSession(true, PRECONFIGURED_CLIENTS[clientId]);
    }
    setIsAuthModalOpen(false);
  };

  const logout = () => {
    saveSession(false, null);
  };

  const openAuthModal = () => setIsAuthModalOpen(true);
  const closeAuthModal = () => setIsAuthModalOpen(false);

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        login,
        loginAsClient,
        logout,
        openAuthModal,
        closeAuthModal,
        isAuthModalOpen,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
