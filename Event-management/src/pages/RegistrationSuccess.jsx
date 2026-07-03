import { Link, useLocation } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const RegistrationSuccess = () => {
  const location = useLocation();
  const eventTitle = location.state?.eventTitle;

  return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Registration Successful</h1>
        {eventTitle && (
          <p className="text-gray-600 mb-2">
            You have successfully registered for <strong>{eventTitle}</strong>.
          </p>
        )}
        <p className="text-gray-500 text-sm mb-8">
          A confirmation has been recorded. Please arrive on time at the venue.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            to="/events"
            className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors"
          >
            Browse More Events
          </Link>
          <Link
            to="/"
            className="px-6 py-2.5 border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RegistrationSuccess;
