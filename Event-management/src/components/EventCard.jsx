import { Link } from 'react-router-dom';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';
import { formatDate, isRegistrationOpen } from '../utils/formatDate';

const EventCard = ({ event, featured = false }) => {
  const open = isRegistrationOpen(event.deadline, event.seatsLeft);

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow ${featured ? 'lg:flex' : ''}`}>
      <div className={`relative ${featured ? 'lg:w-2/5 shrink-0' : 'h-48'}`}>
        <img
          src={event.image || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80'}
          alt={event.title}
          className={`w-full object-cover ${featured ? 'h-full min-h-[200px]' : 'h-48'}`}
        />
        <span className="absolute top-3 left-3 bg-primary-600 text-white text-xs font-medium px-2.5 py-1 rounded-full">
          {event.category}
        </span>
      </div>
      <div className={`p-5 ${featured ? 'lg:flex lg:flex-col lg:justify-center' : ''}`}>
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">{event.title}</h3>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{event.description}</p>
        <div className="space-y-1.5 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary-500" />
            {formatDate(event.date)}
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary-500" />
            {event.time}
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary-500" />
            <span className="truncate">{event.venue}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-primary-500" />
            {event.seatsLeft} seats left
          </div>
        </div>
        <div className="flex gap-2">
          <Link
            to={`/events/${event.id}`}
            className="flex-1 text-center px-4 py-2 border border-primary-600 text-primary-600 rounded-lg text-sm font-medium hover:bg-primary-50 transition-colors"
          >
            View Details
          </Link>
          {open && (
            <Link
              to={`/events/${event.id}/register`}
              className="flex-1 text-center px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors"
            >
              Register Now
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;
