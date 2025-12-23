import React, { useState } from 'react';
import { Droplets, Leaf, Sun, Calendar, Search, ChevronRight } from 'lucide-react';

export default function PlantHydrationSite() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlant, setSelectedPlant] = useState(null);

  const plants = [
    {
      id: 1,
      name: 'Monstera Deliciosa',
      common: 'Swiss Cheese Plant',
      water: 'Once weekly',
      amount: '250-300ml',
      light: 'Bright indirect',
      image: '🌿',
      tips: 'Water when top 2 inches of soil are dry. Reduce watering in winter.'
    },
    {
      id: 2,
      name: 'Sansevieria Trifasciata',
      common: 'Snake Plant',
      water: 'Every 2-3 weeks',
      amount: '150-200ml',
      light: 'Low to bright',
      image: '🪴',
      tips: 'Very drought-tolerant. Overwatering is the main risk.'
    },
    {
      id: 3,
      name: 'Pothos Aureus',
      common: 'Golden Pothos',
      water: 'Every 5-7 days',
      amount: '200-250ml',
      light: 'Moderate indirect',
      image: '🌱',
      tips: 'Leaves will droop when thirsty. Very forgiving plant.'
    },
    {
      id: 4,
      name: 'Ficus Lyrata',
      common: 'Fiddle Leaf Fig',
      water: 'Once weekly',
      amount: '400-500ml',
      light: 'Bright indirect',
      image: '🍃',
      tips: 'Water thoroughly until it drains. Sensitive to overwatering.'
    },
    {
      id: 5,
      name: 'Spathiphyllum',
      common: 'Peace Lily',
      water: 'Every 5-7 days',
      amount: '250-300ml',
      light: 'Low to moderate',
      image: '🌺',
      tips: 'Will visibly droop when thirsty and perk up after watering.'
    },
    {
      id: 6,
      name: 'Aloe Vera',
      common: 'Aloe',
      water: 'Every 2-3 weeks',
      amount: '150-200ml',
      light: 'Bright direct',
      image: '🌵',
      tips: 'Succulent that stores water. Let soil dry completely between waterings.'
    }
  ];

  const filteredPlants = plants.filter(plant =>
    plant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    plant.common.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-teal-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Droplets className="w-8 h-8 text-blue-600" />
              <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
                HydroPlant
              </h1>
            </div>
            <nav className="hidden md:flex gap-6">
              <a href="#plants" className="text-gray-700 hover:text-green-600 transition">Plants</a>
              <a href="#guide" className="text-gray-700 hover:text-green-600 transition">Care Guide</a>
              <a href="#schedule" className="text-gray-700 hover:text-green-600 transition">Schedule</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="mb-8">
          <h2 className="text-5xl font-bold text-gray-800 mb-4">
            Smart Hydration for Healthy Plants
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover the perfect watering schedule for your plant species. Keep your green friends thriving with science-based care.
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for a plant species..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-green-500 focus:outline-none text-lg shadow-lg"
            />
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
            <Leaf className="w-10 h-10 text-green-600 mx-auto mb-3" />
            <h3 className="text-3xl font-bold text-gray-800">500+</h3>
            <p className="text-gray-600">Plant Species</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
            <Droplets className="w-10 h-10 text-blue-600 mx-auto mb-3" />
            <h3 className="text-3xl font-bold text-gray-800">Smart</h3>
            <p className="text-gray-600">Hydration Guides</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
            <Calendar className="w-10 h-10 text-purple-600 mx-auto mb-3" />
            <h3 className="text-3xl font-bold text-gray-800">Custom</h3>
            <p className="text-gray-600">Care Schedules</p>
          </div>
        </div>
      </section>

      {/* Plant Cards */}
      <section id="plants" className="max-w-7xl mx-auto px-4 pb-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Popular Plant Species</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPlants.map((plant) => (
            <div
              key={plant.id}
              onClick={() => setSelectedPlant(plant)}
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all cursor-pointer transform hover:-translate-y-1"
            >
              <div className="text-6xl mb-4 text-center">{plant.image}</div>
              <h3 className="text-xl font-bold text-gray-800 mb-1">{plant.name}</h3>
              <p className="text-sm text-gray-500 mb-4">{plant.common}</p>
              
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Droplets className="w-5 h-5 text-blue-500" />
                  <div>
                    <p className="text-sm text-gray-600">Frequency</p>
                    <p className="font-semibold text-gray-800">{plant.water}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Sun className="w-5 h-5 text-yellow-500" />
                  <div>
                    <p className="text-sm text-gray-600">Light</p>
                    <p className="font-semibold text-gray-800">{plant.light}</p>
                  </div>
                </div>
              </div>
              
              <button className="mt-4 w-full bg-gradient-to-r from-green-500 to-blue-500 text-white py-2 rounded-lg hover:from-green-600 hover:to-blue-600 transition flex items-center justify-center gap-2">
                View Details <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Modal */}
      {selectedPlant && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={() => setSelectedPlant(null)}>
          <div className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="text-7xl mb-4 text-center">{selectedPlant.image}</div>
            <h2 className="text-3xl font-bold text-gray-800 mb-2">{selectedPlant.name}</h2>
            <p className="text-gray-500 mb-6">{selectedPlant.common}</p>
            
            <div className="space-y-4 mb-6">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Droplets className="w-5 h-5 text-blue-600" />
                  <span className="font-semibold text-gray-800">Watering Schedule</span>
                </div>
                <p className="text-gray-700">Frequency: {selectedPlant.water}</p>
                <p className="text-gray-700">Amount: {selectedPlant.amount}</p>
              </div>
              
              <div className="bg-yellow-50 rounded-lg p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sun className="w-5 h-5 text-yellow-600" />
                  <span className="font-semibold text-gray-800">Light Requirements</span>
                </div>
                <p className="text-gray-700">{selectedPlant.light}</p>
              </div>
              
              <div className="bg-green-50 rounded-lg p-4">
                <p className="font-semibold text-gray-800 mb-2">💡 Pro Tips</p>
                <p className="text-gray-700">{selectedPlant.tips}</p>
              </div>
            </div>
            
            <button
              onClick={() => setSelectedPlant(null)}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-3 rounded-lg font-semibold transition"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-gray-400">© 2024 HydroPlant. Keep your plants happy and hydrated.</p>
        </div>
      </footer>
    </div>
  );
}