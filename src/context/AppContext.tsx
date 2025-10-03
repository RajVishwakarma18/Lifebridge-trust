import { createContext, useContext, useState, ReactNode } from 'react';
import { SocialWork, Achievement, Donation, IssueReport, Volunteer, Event, GalleryMedia, ImpactStats } from '../types';

interface AppContextType {
  socialWorks: SocialWork[];
  addSocialWork: (work: Omit<SocialWork, 'id' | 'createdAt'>) => void;
  achievements: Achievement[];
  addAchievement: (achievement: Omit<Achievement, 'id'>) => void;
  donations: Donation[];
  addDonation: (donation: Omit<Donation, 'id' | 'createdAt'>) => void;
  issueReports: IssueReport[];
  addIssueReport: (report: Omit<IssueReport, 'id' | 'createdAt'>) => void;
  updateIssueReport: (id: string, updates: Partial<IssueReport>) => void;
  volunteers: Volunteer[];
  addVolunteer: (volunteer: Omit<Volunteer, 'id' | 'createdAt' | 'eventsParticipated'>) => void;
  updateVolunteer: (id: string, updates: Partial<Volunteer>) => void;
  events: Event[];
  addEvent: (event: Omit<Event, 'id' | 'registeredCount'>) => void;
  gallery: GalleryMedia[];
  addGalleryMedia: (media: Omit<GalleryMedia, 'id' | 'createdAt'>) => void;
  impactStats: ImpactStats;
  updateImpactStats: (stats: Partial<ImpactStats>) => void;
  newsletterEmails: string[];
  addNewsletterEmail: (email: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialImpactStats: ImpactStats = {
  mealsServed: 15420,
  animalsRescued: 847,
  campsOrganized: 156,
  peopleHelped: 8932
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [socialWorks, setSocialWorks] = useState<SocialWork[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [issueReports, setIssueReports] = useState<IssueReport[]>([]);
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [gallery, setGallery] = useState<GalleryMedia[]>([]);
  const [impactStats, setImpactStats] = useState<ImpactStats>(initialImpactStats);
  const [newsletterEmails, setNewsletterEmails] = useState<string[]>([]);

  const addSocialWork = (work: Omit<SocialWork, 'id' | 'createdAt'>) => {
    const newWork: SocialWork = {
      ...work,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setSocialWorks(prev => [newWork, ...prev]);
  };

  const addAchievement = (achievement: Omit<Achievement, 'id'>) => {
    const newAchievement: Achievement = {
      ...achievement,
      id: Date.now().toString()
    };
    setAchievements(prev => [newAchievement, ...prev]);
  };

  const addDonation = (donation: Omit<Donation, 'id' | 'createdAt'>) => {
    const newDonation: Donation = {
      ...donation,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setDonations(prev => [newDonation, ...prev]);
  };

  const addIssueReport = (report: Omit<IssueReport, 'id' | 'createdAt'>) => {
    const newReport: IssueReport = {
      ...report,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setIssueReports(prev => [newReport, ...prev]);
  };

  const updateIssueReport = (id: string, updates: Partial<IssueReport>) => {
    setIssueReports(prev =>
      prev.map(report => report.id === id ? { ...report, ...updates } : report)
    );
  };

  const addVolunteer = (volunteer: Omit<Volunteer, 'id' | 'createdAt' | 'eventsParticipated'>) => {
    const newVolunteer: Volunteer = {
      ...volunteer,
      id: Date.now().toString(),
      createdAt: new Date(),
      eventsParticipated: 0
    };
    setVolunteers(prev => [newVolunteer, ...prev]);
  };

  const updateVolunteer = (id: string, updates: Partial<Volunteer>) => {
    setVolunteers(prev =>
      prev.map(volunteer => volunteer.id === id ? { ...volunteer, ...updates } : volunteer)
    );
  };

  const addEvent = (event: Omit<Event, 'id' | 'registeredCount'>) => {
    const newEvent: Event = {
      ...event,
      id: Date.now().toString(),
      registeredCount: 0
    };
    setEvents(prev => [newEvent, ...prev]);
  };

  const addGalleryMedia = (media: Omit<GalleryMedia, 'id' | 'createdAt'>) => {
    const newMedia: GalleryMedia = {
      ...media,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    setGallery(prev => [newMedia, ...prev]);
  };

  const updateImpactStats = (stats: Partial<ImpactStats>) => {
    setImpactStats(prev => ({ ...prev, ...stats }));
  };

  const addNewsletterEmail = (email: string) => {
    if (!newsletterEmails.includes(email)) {
      setNewsletterEmails(prev => [...prev, email]);
    }
  };

  return (
    <AppContext.Provider value={{
      socialWorks,
      addSocialWork,
      achievements,
      addAchievement,
      donations,
      addDonation,
      issueReports,
      addIssueReport,
      updateIssueReport,
      volunteers,
      addVolunteer,
      updateVolunteer,
      events,
      addEvent,
      gallery,
      addGalleryMedia,
      impactStats,
      updateImpactStats,
      newsletterEmails,
      addNewsletterEmail
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
