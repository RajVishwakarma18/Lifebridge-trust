export interface SocialWork {
  id: string;
  title: string;
  description: string;
  category: 'Animal Care' | 'Feeding Poor' | 'Medical Aid' | 'Awareness';
  images: string[];
  status: 'draft' | 'published' | 'scheduled';
  publishDate: Date;
  createdBy: string;
  createdAt: Date;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  achievementDate: Date;
  createdBy: string;
}

export interface Donation {
  id: string;
  donorName: string;
  donorEmail: string;
  donorPhone?: string;
  amount: number;
  currency: string;
  paymentMethod: string;
  paymentStatus: 'pending' | 'completed' | 'failed';
  transactionId?: string;
  isRecurring: boolean;
  message?: string;
  receiptSent: boolean;
  createdAt: Date;
}

export interface IssueReport {
  id: string;
  reporterName: string;
  reporterContact: string;
  location: string;
  latitude?: number;
  longitude?: number;
  description: string;
  images: string[];
  category: 'Animal' | 'Medical' | 'Food' | 'Other';
  status: 'pending' | 'in_progress' | 'resolved';
  adminResponse?: string;
  resolvedAt?: Date;
  createdAt: Date;
}

export interface Volunteer {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  address?: string;
  skills?: string;
  availability: string;
  status: 'pending' | 'approved' | 'rejected';
  joinWhatsapp: boolean;
  joinEmail: boolean;
  eventsParticipated: number;
  createdAt: Date;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  category: 'Feeding Drive' | 'Medical Camp' | 'Awareness' | 'Fundraiser';
  eventDate: Date;
  location: string;
  images: string[];
  maxVolunteers?: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  createdBy: string;
  registeredCount: number;
}

export interface GalleryMedia {
  id: string;
  title: string;
  description?: string;
  mediaType: 'image' | 'video';
  mediaUrl: string;
  thumbnailUrl?: string;
  category: 'Events' | 'Social Work' | 'Achievements' | 'General';
  createdAt: Date;
}

export interface ImpactStats {
  mealsServed: number;
  animalsRescued: number;
  campsOrganized: number;
  peopleHelped: number;
}

export interface AdminUser {
  id: string;
  fullName: string;
  email: string;
  role: 'super_admin' | 'content_manager' | 'moderator';
}
