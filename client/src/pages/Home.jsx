import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState('');
  const [searchLocation, setSearchLocation] = useState('');
  const [searchService, setSearchService] = useState('');
  const [isTreatmentOpen, setIsTreatmentOpen] = useState(false);
  
  const treatments = [
    'Hair & Styling',
    'Nails',
    'Eyebrows & Eyelashes',
    'Massage',
    'Barbering',
    'Hair removal',
    'Facials & skincare',
    'Injectables & fillers',
    'Body',
    'Tattoo & piercing',
    'Makeup',
    'Medical & dental',
    'Counseling & holistic',
    'Fitness'
  ];

  // Calendar functionality
  const today = new Date();
  const currentMonth = selectedDate.getMonth();
  const currentYear = selectedDate.getFullYear();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1);
  const lastDayOfMonth = new Date(currentYear, currentMonth + 1, 0);
  const firstDayWeekday = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const timeSlots = [
    '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
    '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM'
  ];

  const popularServices = [
    { name: 'Haircut & Style', price: 'From $45', duration: '60 min' },
    { name: 'Manicure', price: 'From $25', duration: '45 min' },
    { name: 'Facial Treatment', price: 'From $80', duration: '90 min' },
    { name: 'Hair Color', price: 'From $120', duration: '120 min' },
    { name: 'Massage Therapy', price: 'From $90', duration: '60 min' },
    { name: 'Eyebrow Shaping', price: 'From $20', duration: '30 min' }
  ];

  const generateCalendarDays = () => {
    const days = [];
    
    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDayWeekday; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
    }
    
    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentYear, currentMonth, day);
      const isToday = date.toDateString() === today.toDateString();
      const isSelected = date.toDateString() === selectedDate.toDateString();
      const isPast = date < today;
      
      days.push(
        <div
          key={day}
          className={`calendar-day ${
            isSelected ? 'selected' : ''
          } ${
            isToday ? 'today' : ''
          } ${
            isPast ? 'past' : 'available'
          }`}
          onClick={() => !isPast && setSelectedDate(date)}
        >
          {day}
        </div>
      );
    }
    
    return days;
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(selectedDate);
    newDate.setMonth(newDate.getMonth() + direction);
    setSelectedDate(newDate);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Fresha-style Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Book your next
              <span className="text-purple-600"> beauty appointment</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Discover and book appointments with the best salons and spas near you. 
              Simple, fast, and free.
            </p>
            
            {/* Fresha-style Search Bar */}
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-2">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setIsTreatmentOpen(!isTreatmentOpen)}
                      className="w-full px-4 py-4 pl-12 pr-12 text-left border-0 rounded-xl focus:ring-0 text-gray-900 bg-white hover:bg-gray-50 transition-colors"
                    >
                      {searchService || 'All treatments'}
                    </button>
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </div>
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none">
                      <svg className={`h-5 w-5 text-gray-400 transition-transform ${isTreatmentOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                    
                    {isTreatmentOpen && (
                      <div className="absolute z-10 mt-1 w-full bg-white border border-gray-200 rounded-xl shadow-lg max-h-60 overflow-y-auto">
                        <div className="py-1">
                          <button
                            type="button"
                            onClick={() => {
                              setSearchService('');
                              setIsTreatmentOpen(false);
                            }}
                            className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                          >
                            All treatments
                          </button>
                          {treatments.map((treatment) => (
                            <button
                              key={treatment}
                              type="button"
                              onClick={() => {
                                setSearchService(treatment);
                                setIsTreatmentOpen(false);
                              }}
                              className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900 transition-colors"
                            >
                              {treatment}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Where?"
                      value={searchLocation}
                      onChange={(e) => setSearchLocation(e.target.value)}
                      className="w-full px-4 py-4 pl-12 border-0 rounded-xl focus:ring-0 text-gray-900 placeholder-gray-500"
                    />
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                    </div>
                  </div>
                  <button className="w-full bg-purple-600 text-white px-6 py-4 rounded-xl hover:bg-purple-700 transition-colors font-semibold">
                    Search
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fresha-style Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Find your perfect treatment
            </h2>
            <p className="text-xl text-gray-600">
              From haircuts to massages, find exactly what you need
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Hair', icon: '💇‍♀️', count: '2,341 venues', color: 'bg-purple-100' },
              { name: 'Nails', icon: '💅', count: '1,892 venues', color: 'bg-pink-100' },
              { name: 'Massage', icon: '🧘‍♀️', count: '1,456 venues', color: 'bg-blue-100' },
              { name: 'Facials', icon: '✨', count: '987 venues', color: 'bg-green-100' }
            ].map((service) => (
              <div key={service.name} className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer group">
                <div className={`${service.color} rounded-t-2xl p-6 text-center`}>
                  <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{service.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{service.name}</h3>
                  <p className="text-sm text-gray-600">{service.count}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fresha-style Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Fresha?
            </h2>
            <p className="text-xl text-gray-600">
              Trusted by millions worldwide
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: 'Book 24/7',
                description: 'Book appointments anytime, anywhere with instant confirmation',
                icon: '📱',
                color: 'text-purple-600'
              },
              {
                title: 'No Hidden Fees',
                description: 'Transparent pricing with no booking fees',
                icon: '💳',
                color: 'text-purple-600'
              },
              {
                title: 'Verified Reviews',
                description: 'Read authentic reviews from verified customers',
                icon: '⭐',
                color: 'text-purple-600'
              }
            ].map((feature) => (
              <div key={feature.title} className="text-center group">
                <div className={`text-5xl mb-4 ${feature.color} group-hover:scale-110 transition-transform`}>{feature.icon}</div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 text-lg">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fresha-style CTA Section */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-purple-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to discover your new favorite salon?
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-2xl mx-auto">
            Join millions of customers who trust Fresha for their beauty and wellness needs
          </p>
          <Link
            to="/register"
            className="inline-block bg-white text-purple-600 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Start Exploring
          </Link>
        </div>
      </section>

      {/* Main Calendar Interface - Fresha Style */}
      <div className="fresha-calendar-container">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Calendar Header */}
          <div className="calendar-header">
            <div className="flex items-center justify-between p-6 border-b border-gray-200">
              <button 
                onClick={() => navigateMonth(-1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <h2 className="text-xl font-semibold text-gray-900">
                {monthNames[currentMonth]} {currentYear}
              </h2>
              <button 
                onClick={() => navigateMonth(1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>

            {/* Day Names */}
            <div className="calendar-weekdays">
              {dayNames.map(day => (
                <div key={day} className="calendar-weekday">
                  {day}
                </div>
              ))}
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="calendar-grid">
            {generateCalendarDays()}
          </div>

          {/* Time Slots */}
          {selectedDate && (
            <div className="time-slots-section">
              <div className="p-6 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Available times for {selectedDate.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </h3>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                  {timeSlots.map(time => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`time-slot ${
                        selectedTime === time ? 'selected' : ''
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Book Now Button */}
          {selectedDate && selectedTime && (
            <div className="p-6 bg-gray-50 border-t border-gray-200">
              <button className="w-full bg-purple-600 text-white py-4 rounded-lg font-semibold text-lg hover:bg-purple-700 transition-colors">
                Book Appointment for {selectedTime}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Popular Services - Fresha Style */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Popular Services
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Book your next appointment with top-rated professionals
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularServices.map((service, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-200">
                <h3 className="font-semibold text-gray-900 mb-2">{service.name}</h3>
                <div className="flex justify-between items-center">
                  <span className="text-purple-600 font-medium">{service.price}</span>
                  <span className="text-gray-500 text-sm">{service.duration}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section - Fresha Style */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">130,000+</div>
              <div className="text-gray-600">Businesses</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">450,000+</div>
              <div className="text-gray-600">Professionals</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">1 Billion+</div>
              <div className="text-gray-600">Appointments</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">120+</div>
              <div className="text-gray-600">Countries</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}