# Life Bridge Trust - NGO Website

A modern, fully-featured NGO website built with React, TypeScript, and Tailwind CSS. This platform enables the organization to showcase their social work, manage volunteers, accept donations, and engage with the community.

## Features

### Public Features
- **Modern Homepage** with hero banner, impact statistics, and recent works showcase
- **Social Works Gallery** with category filtering (Animal Care, Feeding Poor, Medical Aid, Awareness)
- **Achievements Timeline** displaying organizational milestones
- **Events Management** with calendar view and volunteer registration
- **Donation Page** with multiple payment method support (UPI, Card, PayPal)
- **Volunteer Registration** with skill tracking and availability management
- **Issue Reporting System** for community members to report local issues
- **Photo & Video Gallery** with social media sharing capabilities
- **Contact Page** with form and office location details
- **Newsletter Subscription** for monthly updates
- **Dark/Light Mode** toggle with persistent theme preference

### Admin Dashboard
- **Secure Login** (Demo credentials: admin@lifebridgetrust.org / admin123)
- **Analytics Overview** with key metrics and pending items
- **Social Works Management** - Create, publish, and manage daily updates
- **Events Management** - Schedule and organize upcoming events
- **Volunteer Management** - Approve/reject applications and track participation
- **Issue Reports Management** - Review and respond to community reports
- **Donations Tracking** - View donor information and transaction history
- **Impact Statistics** - Update live counter for meals served, animals rescued, etc.
- **Achievements Management** - Add organizational milestones

## Technology Stack

- **Frontend Framework:** React 18 with TypeScript
- **Styling:** Tailwind CSS with dark mode support
- **Icons:** Lucide React
- **State Management:** React Context API
- **Build Tool:** Vite
- **Routing:** Client-side navigation (SPA)

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Admin Access

To access the admin dashboard:
1. Navigate to "Admin Login" in the navbar
2. Use demo credentials:
   - Email: `admin@lifebridgetrust.org`
   - Password: `admin123`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Navbar.tsx
│   └── Footer.tsx
├── context/            # React Context providers
│   ├── ThemeContext.tsx
│   ├── AuthContext.tsx
│   └── AppContext.tsx
├── pages/              # Page components
│   ├── HomePage.tsx
│   ├── WorksPage.tsx
│   ├── AchievementsPage.tsx
│   ├── EventsPage.tsx
│   ├── GalleryPage.tsx
│   ├── DonatePage.tsx
│   ├── VolunteerPage.tsx
│   ├── ReportIssuePage.tsx
│   ├── ContactPage.tsx
│   ├── LoginPage.tsx
│   └── AdminDashboard.tsx
├── types/              # TypeScript type definitions
│   └── index.ts
└── App.tsx             # Main application component
```

## Features Roadmap

### Current Implementation
- ✅ Full responsive design
- ✅ Dark/Light theme toggle
- ✅ Admin authentication
- ✅ Content management system
- ✅ Local state management

### Future Enhancements
- 🔄 Database integration (Supabase ready)
- 🔄 Real payment gateway integration (Stripe/Razorpay)
- 🔄 Image upload functionality
- 🔄 Email notifications
- 🔄 Google Maps integration
- 🔄 Multi-language support (Hindi/English)
- 🔄 Push notifications for urgent campaigns
- 🔄 Volunteer leaderboard
- 🔄 Blog/Articles section

## Customization

### Theme Colors
The website uses a green color scheme by default. To change the primary color, update the Tailwind classes in the components:
- Primary: `green-600`
- Light variant: `green-100`
- Dark variant: `green-900`

### Impact Statistics
Update the initial values in `src/context/AppContext.tsx`:
```typescript
const initialImpactStats: ImpactStats = {
  mealsServed: 15420,
  animalsRescued: 847,
  campsOrganized: 156,
  peopleHelped: 8932
};
```

## Contributing

This is a demo project. For production use:
1. Integrate with a real database (Supabase configuration included)
2. Add payment gateway integration
3. Implement file upload for images
4. Set up email service for notifications
5. Add proper authentication with Supabase Auth

## License

This project is open source and available for NGOs to use and customize for their needs.

## Support

For questions or support, contact: contact@lifebridgetrust.org
