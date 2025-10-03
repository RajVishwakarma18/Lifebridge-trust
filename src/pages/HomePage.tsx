import { Heart, Users, Calendar, ArrowRight, Filter } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useState } from 'react';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { socialWorks, impactStats } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = ['all', 'Animal Care', 'Feeding Poor', 'Medical Aid', 'Awareness'];

  const filteredWorks = selectedCategory === 'all'
    ? socialWorks.filter(w => w.status === 'published')
    : socialWorks.filter(w => w.status === 'published' && w.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-600 via-green-700 to-emerald-800">
          <div className="absolute inset-0 bg-black/30" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <Heart className="h-20 w-20 text-white mx-auto mb-6 animate-pulse fill-current" />
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Bridging Lives, One Act of Kindness at a Time
          </h1>
          <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
            Join us in our mission to create a better world through compassion, service, and community action.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => onNavigate('donate')}
              className="px-8 py-3 bg-white text-green-700 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
            >
              Donate Now
            </button>
            <button
              onClick={() => onNavigate('volunteer')}
              className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-green-700 transition-all transform hover:scale-105"
            >
              Volunteer
            </button>
            <button
              onClick={() => onNavigate('report-issue')}
              className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-lg font-semibold hover:bg-white hover:text-green-700 transition-all transform hover:scale-105"
            >
              Report an Issue
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-gray-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-600 dark:text-green-400 mb-2">
                {impactStats.mealsServed.toLocaleString()}
              </div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">Meals Served</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-600 dark:text-green-400 mb-2">
                {impactStats.animalsRescued.toLocaleString()}
              </div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">Animals Rescued</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-600 dark:text-green-400 mb-2">
                {impactStats.campsOrganized.toLocaleString()}
              </div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">Camps Organized</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-green-600 dark:text-green-400 mb-2">
                {impactStats.peopleHelped.toLocaleString()}
              </div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">People Helped</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-gray-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Recent Works
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Explore our daily social initiatives and see the impact we're making in our community.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 justify-center mb-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-green-600 text-white shadow-lg'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {cat === 'all' ? 'All Works' : cat}
              </button>
            ))}
          </div>

          {filteredWorks.length === 0 ? (
            <div className="text-center py-16">
              <Filter className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 text-lg">
                No works found. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredWorks.slice(0, 6).map(work => (
                <div
                  key={work.id}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  {work.images.length > 0 && (
                    <div className="h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
                      <img
                        src={work.images[0]}
                        alt={work.title}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="inline-block px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-sm font-medium rounded-full mb-3">
                      {work.category}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {work.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 line-clamp-3">
                      {work.description}
                    </p>
                    <div className="mt-4 text-sm text-gray-500 dark:text-gray-500">
                      {new Date(work.publishDate).toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {filteredWorks.length > 6 && (
            <div className="text-center mt-12">
              <button
                onClick={() => onNavigate('works')}
                className="inline-flex items-center gap-2 px-8 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                View All Works
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-gray-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-gray-50 dark:bg-gray-700 rounded-xl hover:shadow-lg transition-shadow">
              <Heart className="h-12 w-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Make a Difference
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Your donations help us continue our mission of serving those in need.
              </p>
              <button
                onClick={() => onNavigate('donate')}
                className="text-green-600 dark:text-green-400 font-semibold hover:underline"
              >
                Donate Now →
              </button>
            </div>

            <div className="text-center p-8 bg-gray-50 dark:bg-gray-700 rounded-xl hover:shadow-lg transition-shadow">
              <Users className="h-12 w-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Join Our Team
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Become a volunteer and contribute your time and skills to help others.
              </p>
              <button
                onClick={() => onNavigate('volunteer')}
                className="text-green-600 dark:text-green-400 font-semibold hover:underline"
              >
                Volunteer →
              </button>
            </div>

            <div className="text-center p-8 bg-gray-50 dark:bg-gray-700 rounded-xl hover:shadow-lg transition-shadow">
              <Calendar className="h-12 w-12 text-green-600 dark:text-green-400 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                Upcoming Events
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Join us at our events and be part of creating positive change.
              </p>
              <button
                onClick={() => onNavigate('events')}
                className="text-green-600 dark:text-green-400 font-semibold hover:underline"
              >
                View Events →
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
