import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { eventApi, registrationApi } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const Register = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    eventApi
      .getById(id)
      .then((res) => setEvent(res.data))
      .catch(() => toast.error('Event not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      await registrationApi.register({ ...data, eventId: parseInt(id) });
      toast.success('Registration Successful');
      navigate(`/events/${id}/success`, { state: { eventTitle: event?.title } });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner className="min-h-[60vh]" />;

  if (!event) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center">
        <p className="text-gray-500 mb-4">Event not found</p>
        <Link to="/events" className="text-primary-600">Back to Events</Link>
      </div>
    );
  }

  const inputClass = (field) =>
    `w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500 ${
      errors[field] ? 'border-red-300' : 'border-gray-200'
    }`;

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-10">
      <Link to={`/events/${id}`} className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Event
      </Link>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Register for Event</h1>
        <p className="text-gray-500 mb-6">{event.title}</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
            <input {...register('fullName', { required: 'Full name is required' })} className={inputClass('fullName')} />
            {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Student ID *</label>
            <input {...register('studentId', { required: 'Student ID is required' })} className={inputClass('studentId')} />
            {errors.studentId && <p className="text-red-500 text-xs mt-1">{errors.studentId.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
            <input
              type="email"
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email format' },
              })}
              className={inputClass('email')}
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
            <input
              {...register('phone', {
                required: 'Phone is required',
                pattern: { value: /^\d{10}$/, message: 'Phone must be 10 digits' },
              })}
              className={inputClass('phone')}
              placeholder="10 digit number"
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Department *</label>
              <input {...register('department', { required: 'Department is required' })} className={inputClass('department')} />
              {errors.department && <p className="text-red-500 text-xs mt-1">{errors.department.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Year *</label>
              <select {...register('year', { required: 'Year is required' })} className={inputClass('year')}>
                <option value="">Select Year</option>
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="Post Graduate">Post Graduate</option>
              </select>
              {errors.year && <p className="text-red-500 text-xs mt-1">{errors.year.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">College *</label>
            <input {...register('college', { required: 'College is required' })} className={inputClass('college')} />
            {errors.college && <p className="text-red-500 text-xs mt-1">{errors.college.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gender (Optional)</label>
            <select {...register('gender')} className={inputClass('gender')}>
              <option value="">Prefer not to say</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : 'Submit Registration'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
