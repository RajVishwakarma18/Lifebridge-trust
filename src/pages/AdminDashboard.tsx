import { useState } from 'react';
import { BarChart3, Users, Heart, Calendar, AlertCircle, Image, TrendingUp, Plus, CreditCard as Edit, Trash2, Check, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const { admin } = useAuth();
  const {
    socialWorks, addSocialWork,
    achievements, addAchievement,
    donations, volunteers, updateVolunteer,
    issueReports, updateIssueReport,
    events, addEvent,
    impactStats, updateImpactStats
  } = useApp();

  const [activeTab, setActiveTab] = useState<'overview' | 'works' | 'achievements' | 'volunteers' | 'issues' | 'donations' | 'events' | 'stats'>('overview');
  const [showAddWork, setShowAddWork] = useState(false);
  const [showAddEvent, setShowAddEvent] = useState(false);

  const [workForm, setWorkForm] = useState({
    title: '',
    description: '',
    category: 'Animal Care' as any,
    images: [] as string[]
  });

  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    category: 'Feeding Drive' as any,
    eventDate: '',
    location: '',
    images: [] as string[],
    maxVolunteers: ''
  });

  const handleAddWork = (e: React.FormEvent) => {
    e.preventDefault();
    addSocialWork({
      ...workForm,
      status: 'published',
      publishDate: new Date(),
      createdBy: admin?.id || '1'
    });
    setWorkForm({ title: '', description: '', category: 'Animal Care', images: [] });
    setShowAddWork(false);
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    addEvent({
      ...eventForm,
      eventDate: new Date(eventForm.eventDate),
      maxVolunteers: eventForm.maxVolunteers ? parseInt(eventForm.maxVolunteers) : undefined,
      status: 'upcoming',
      createdBy: admin?.id || '1'
    });
    setEventForm({ title: '', description: '', category: 'Feeding Drive', eventDate: '', location: '', images: [], maxVolunteers: '' });
    setShowAddEvent(false);
  };

  const pendingVolunteers = volunteers.filter(v => v.status === 'pending');
  const pendingIssues = issueReports.filter(i => i.status === 'pending');
  const totalDonations = donations.reduce((sum, d) => sum + d.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Welcome back, {admin?.fullName}
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'works', label: 'Social Works', icon: Heart },
            { id: 'achievements', label: 'Achievements', icon: TrendingUp },
            { id: 'events', label: 'Events', icon: Calendar },
            { id: 'volunteers', label: 'Volunteers', icon: Users },
            { id: 'issues', label: 'Issues', icon: AlertCircle },
            { id: 'donations', label: 'Donations', icon: Heart },
            { id: 'stats', label: 'Impact Stats', icon: BarChart3 }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'bg-green-600 text-white'
                  : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <Heart className="h-8 w-8 text-green-600 dark:text-green-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Total</span>
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {socialWorks.length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Social Works</div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <Users className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Active</span>
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {volunteers.length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Volunteers</div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <AlertCircle className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                  <span className="text-sm text-red-600 dark:text-red-400">{pendingIssues.length} Pending</span>
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  {issueReports.length}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Issue Reports</div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                <div className="flex items-center justify-between mb-4">
                  <Heart className="h-8 w-8 text-red-600 dark:text-red-400 fill-current" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Total</span>
                </div>
                <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                  ₹{totalDonations.toLocaleString()}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">Donations Received</div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Pending Volunteers ({pendingVolunteers.length})
                </h3>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {pendingVolunteers.slice(0, 5).map(vol => (
                    <div key={vol.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900 dark:text-white">{vol.fullName}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">{vol.email}</div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => updateVolunteer(vol.id, { status: 'approved' })}
                          className="p-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => updateVolunteer(vol.id, { status: 'rejected' })}
                          className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                  Pending Issues ({pendingIssues.length})
                </h3>
                <div className="space-y-3 max-h-64 overflow-y-auto">
                  {pendingIssues.slice(0, 5).map(issue => (
                    <div key={issue.id} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div className="font-medium text-gray-900 dark:text-white">{issue.reporterName}</div>
                        <span className="px-2 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs rounded">
                          {issue.category}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 mb-2">
                        {issue.description}
                      </div>
                      <button
                        onClick={() => updateIssueReport(issue.id, { status: 'in_progress' })}
                        className="text-sm text-green-600 dark:text-green-400 font-medium hover:underline"
                      >
                        Mark In Progress
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'works' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Social Works Management
              </h2>
              <button
                onClick={() => setShowAddWork(!showAddWork)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 flex items-center gap-2"
              >
                <Plus className="h-5 w-5" />
                Add New Work
              </button>
            </div>

            {showAddWork && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
                <form onSubmit={handleAddWork} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Title *
                    </label>
                    <input
                      type="text"
                      required
                      value={workForm.title}
                      onChange={(e) => setWorkForm({ ...workForm, title: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Category *
                    </label>
                    <select
                      required
                      value={workForm.category}
                      onChange={(e) => setWorkForm({ ...workForm, category: e.target.value as any })}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    >
                      <option value="Animal Care">Animal Care</option>
                      <option value="Feeding Poor">Feeding Poor</option>
                      <option value="Medical Aid">Medical Aid</option>
                      <option value="Awareness">Awareness</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Description *
                    </label>
                    <textarea
                      required
                      value={workForm.description}
                      onChange={(e) => setWorkForm({ ...workForm, description: e.target.value })}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
                    >
                      Publish Work
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddWork(false)}
                      className="px-6 py-2 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-400 dark:hover:bg-gray-500"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Title</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Category</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {socialWorks.map(work => (
                      <tr key={work.id}>
                        <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{work.title}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{work.category}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                          {new Date(work.publishDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs rounded">
                            {work.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'events' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Events Management
              </h2>
              <button
                onClick={() => setShowAddEvent(!showAddEvent)}
                className="px-4 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 flex items-center gap-2"
              >
                <Plus className="h-5 w-5" />
                Add New Event
              </button>
            </div>

            {showAddEvent && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-6">
                <form onSubmit={handleAddEvent} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Event Title *
                      </label>
                      <input
                        type="text"
                        required
                        value={eventForm.title}
                        onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Category *
                      </label>
                      <select
                        required
                        value={eventForm.category}
                        onChange={(e) => setEventForm({ ...eventForm, category: e.target.value as any })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      >
                        <option value="Feeding Drive">Feeding Drive</option>
                        <option value="Medical Camp">Medical Camp</option>
                        <option value="Awareness">Awareness</option>
                        <option value="Fundraiser">Fundraiser</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Event Date & Time *
                      </label>
                      <input
                        type="datetime-local"
                        required
                        value={eventForm.eventDate}
                        onChange={(e) => setEventForm({ ...eventForm, eventDate: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Location *
                      </label>
                      <input
                        type="text"
                        required
                        value={eventForm.location}
                        onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Description *
                    </label>
                    <textarea
                      required
                      value={eventForm.description}
                      onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="px-6 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700"
                    >
                      Create Event
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddEvent(false)}
                      className="px-6 py-2 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-400 dark:hover:bg-gray-500"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-gray-700">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Title</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Category</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Date</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {events.map(event => (
                      <tr key={event.id}>
                        <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">{event.title}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">{event.category}</td>
                        <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                          {new Date(event.eventDate).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 text-xs rounded ${
                            event.status === 'upcoming' ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' :
                            event.status === 'completed' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                            'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400'
                          }`}>
                            {event.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Update Impact Statistics
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Meals Served
                </label>
                <input
                  type="number"
                  value={impactStats.mealsServed}
                  onChange={(e) => updateImpactStats({ mealsServed: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Animals Rescued
                </label>
                <input
                  type="number"
                  value={impactStats.animalsRescued}
                  onChange={(e) => updateImpactStats({ animalsRescued: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Camps Organized
                </label>
                <input
                  type="number"
                  value={impactStats.campsOrganized}
                  onChange={(e) => updateImpactStats({ campsOrganized: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  People Helped
                </label>
                <input
                  type="number"
                  value={impactStats.peopleHelped}
                  onChange={(e) => updateImpactStats({ peopleHelped: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-green-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
