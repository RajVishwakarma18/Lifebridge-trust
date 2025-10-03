import { useState } from 'react';
import { Image as ImageIcon, Video, Facebook, Twitter, Share2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function GalleryPage() {
  const { gallery } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);

  const categories = ['all', 'Events', 'Social Work', 'Achievements', 'General'];

  const filteredGallery = selectedCategory === 'all'
    ? gallery
    : gallery.filter(m => m.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <ImageIcon className="h-16 w-16 text-green-600 dark:text-green-400 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Photo & Video Gallery
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Browse through moments captured from our events, social works, and community activities.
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
              {cat === 'all' ? 'All Media' : cat}
            </button>
          ))}
        </div>

        {filteredGallery.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-xl">
            <ImageIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              No media available yet. Check back soon!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredGallery.map(media => (
              <div
                key={media.id}
                className="group relative bg-white dark:bg-gray-800 rounded-xl shadow overflow-hidden hover:shadow-xl transition-all cursor-pointer"
                onClick={() => setSelectedMedia(media.mediaUrl)}
              >
                <div className="aspect-square bg-gray-200 dark:bg-gray-700 overflow-hidden">
                  {media.mediaType === 'image' ? (
                    <img
                      src={media.mediaUrl}
                      alt={media.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Video className="h-16 w-16 text-gray-400" />
                    </div>
                  )}
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity text-white text-center p-4">
                    <h3 className="font-semibold mb-2">{media.title}</h3>
                    {media.description && (
                      <p className="text-sm text-gray-200 line-clamp-2">{media.description}</p>
                    )}
                  </div>
                </div>
                <div className="absolute top-3 right-3 flex gap-2">
                  <button className="w-8 h-8 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-green-600 hover:text-white">
                    <Facebook className="h-4 w-4" />
                  </button>
                  <button className="w-8 h-8 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-green-600 hover:text-white">
                    <Twitter className="h-4 w-4" />
                  </button>
                  <button className="w-8 h-8 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-green-600 hover:text-white">
                    <Share2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="absolute bottom-3 left-3">
                  <span className="px-2 py-1 bg-green-600 text-white text-xs rounded-full">
                    {media.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedMedia && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedMedia(null)}
        >
          <div className="max-w-5xl w-full">
            <img
              src={selectedMedia}
              alt="Full size"
              className="w-full h-auto rounded-lg"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
}
