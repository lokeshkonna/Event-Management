import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Users, Shield, Zap } from 'lucide-react';
import { eventApi } from '../services/api';
import EventCard from '../components/EventCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([eventApi.getFeatured(), eventApi.getAll()])
      .then(([featuredRes, upcomingRes]) => {
        setFeatured(featuredRes.data.slice(0, 1));
        setUpcoming(upcomingRes.data.slice(0, 6));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="relative bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-primary-300 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-primary-200 text-sm font-medium mb-4">
              <Sparkles className="h-4 w-4" />
              Event & Workshop Management System
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Discover Workshops & Events That Matter
            </h1>
            <p className="text-lg text-primary-100 mb-8 leading-relaxed">
              Browse upcoming workshops, register online in minutes, and stay connected with your campus community — all in one place.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-700 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                View Events
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 px-6 py-3 border-2 border-white/30 text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
              >
                Register Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {loading ? (
        <LoadingSpinner className="py-20" />
      ) : (
        <>
          {featured.length > 0 && (
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Event</h2>
              <EventCard event={featured[0]} featured />
            </section>
          )}

          <section className="bg-white py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold text-gray-900">Upcoming Events</h2>
                <Link to="/events" className="text-primary-600 font-medium hover:text-primary-700 flex items-center gap-1">
                  View All <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              {upcoming.length === 0 ? (
                <p className="text-gray-500 text-center py-12">No upcoming events at the moment.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {upcoming.map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      )}

      <section id="about" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Why EventHub?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We replace manual spreadsheets and WhatsApp groups with a streamlined digital experience for everyone.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: 'Easy Registration', desc: 'Register for events in under 2 minutes with our simple online form.' },
              { icon: Users, title: 'Centralized Records', desc: 'All participant data stored securely in one place for easy access.' },
              { icon: Shield, title: 'Secure & Reliable', desc: 'Built with modern security practices to protect your information.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 text-primary-600 rounded-lg mb-4">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
                <p className="text-sm text-gray-500">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Get in Touch</h2>
          <p className="text-gray-600 mb-8">
            Have questions about an event or need help with registration? Reach out to our team.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-medium text-gray-900">Email</p>
              <p className="text-gray-500 mt-1">events@college.edu</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-medium text-gray-900">Phone</p>
              <p className="text-gray-500 mt-1">+91 98765 43210</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="font-medium text-gray-900">Location</p>
              <p className="text-gray-500 mt-1">Main Campus, Block A</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
