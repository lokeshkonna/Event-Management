import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Calendar, Clock, MapPin, Users, User, Timer, ArrowLeft,
} from 'lucide-react';
import { eventApi } from '../services/api';
import { formatDate, isRegistrationOpen } from '../utils/formatDate';
import LoadingSpinner from '../components/LoadingSpinner';

const EventDetails = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    eventApi
      .getById(id)
      .then((res) => setEvent(res.data))
      .catch(() => setError('Event not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <LoadingSpinner className="min-h-[60vh]" />;

  if (error || !event) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 text-lg mb-4">{error || 'Event not found'}</p>
        <Link to="/events" className="text-primary-600 hover:text-primary-700 font-medium">
          Back to Events
        </Link>
      </div>
    );
  }

  const open = isRegistrationOpen(event.deadline, event.seatsLeft);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/events" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Events
      </Link>

      <div className="rounded-xl overflow-hidden shadow-sm border border-gray-100 bg-white">
        <img
          src={event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80'}
          alt={event.title}
          className="w-full h-64 sm:h-80 object-cover"
        />
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
            <div>
              <span className="inline-block bg-primary-100 text-primary-700 text-xs font-medium px-2.5 py-1 rounded-full mb-3">
                {event.category}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{event.title}</h1>
            </div>
            {open ? (
              <Link
                to={`/events/${event.id}/register`}
                className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors shrink-0"
              >
                Register Now
              </Link>
            ) : (
              <span className="px-4 py-2 bg-gray-100 text-gray-500 rounded-lg text-sm font-medium shrink-0">
                Registration Closed
              </span>
            )}
          </div>

          <p className="text-gray-600 leading-relaxed mb-8">{event.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 bg-gray-50 rounded-xl">
            {[
              { icon: Calendar, label: 'Date', value: formatDate(event.date) },
              { icon: Clock, label: 'Time', value: event.time },
              { icon: MapPin, label: 'Venue', value: event.venue },
              { icon: Users, label: 'Seats Left', value: `${event.seatsLeft} / ${event.seats}` },
              { icon: User, label: 'Organizer', value: event.organizer },
              { icon: Timer, label: 'Duration', value: event.duration },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-3">
                <Icon className="h-5 w-5 text-primary-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">{label}</p>
                  <p className="text-sm font-medium text-gray-900">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-sm text-gray-500 mt-4">
            Registration deadline: {formatDate(event.deadline)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
