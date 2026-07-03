import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { ArrowLeft } from 'lucide-react';
import { eventApi } from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

const EventForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(isEdit);

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  useEffect(() => {
    if (!isEdit) return;
    eventApi
      .getById(id)
      .then((res) => {
        const e = res.data;
        reset({
          title: e.title,
          description: e.description,
          category: e.category,
          date: e.date.split('T')[0],
          time: e.time,
          venue: e.venue,
          seats: e.seats,
          image: e.image,
          deadline: e.deadline.split('T')[0],
          organizer: e.organizer,
          duration: e.duration,
        });
      })
      .catch(() => toast.error('Failed to load event'))
      .finally(() => setLoading(false));
  }, [id, isEdit, reset]);

  const onSubmit = async (data) => {
    try {
      if (isEdit) {
        await eventApi.update(id, data);
        toast.success('Event updated');
      } else {
        await eventApi.create(data);
        toast.success('Event created');
      }
      navigate('/admin/events');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save event');
    }
  };

  if (loading) return <LoadingSpinner className="py-20" />;

  const inputClass = (field) =>
    `w-full px-4 py-2.5 border rounded-lg outline-none focus:ring-2 focus:ring-primary-500 ${
      errors[field] ? 'border-red-300' : 'border-gray-200'
    }`;

  return (
    <div className="max-w-2xl">
      <Link to="/admin/events" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-primary-600 mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Events
      </Link>

      <h1 className="text-2xl font-bold text-gray-900 mb-6">
        {isEdit ? 'Edit Event' : 'Add New Event'}
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Event Title *</label>
          <input {...register('title', { required: 'Title is required' })} className={inputClass('title')} />
          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea {...register('description')} rows={4} className={inputClass('description')} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select {...register('category')} className={inputClass('category')}>
              <option value="Technology">Technology</option>
              <option value="Business">Business</option>
              <option value="Marketing">Marketing</option>
              <option value="Arts">Arts</option>
              <option value="General">General</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Maximum Seats *</label>
            <input
              type="number"
              {...register('seats', { required: 'Seats required', min: { value: 1, message: 'Must be > 0' } })}
              className={inputClass('seats')}
            />
            {errors.seats && <p className="text-red-500 text-xs mt-1">{errors.seats.message}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
            <input type="date" {...register('date', { required: 'Date is required' })} className={inputClass('date')} />
            {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
            <input {...register('time')} placeholder="09:00 AM - 04:00 PM" className={inputClass('time')} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Venue *</label>
          <input {...register('venue', { required: 'Venue is required' })} className={inputClass('venue')} />
          {errors.venue && <p className="text-red-500 text-xs mt-1">{errors.venue.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Registration Deadline *</label>
          <input type="date" {...register('deadline', { required: 'Deadline is required' })} className={inputClass('deadline')} />
          {errors.deadline && <p className="text-red-500 text-xs mt-1">{errors.deadline.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Banner Image URL</label>
          <input {...register('image')} placeholder="https://..." className={inputClass('image')} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Organizer</label>
            <input {...register('organizer')} className={inputClass('organizer')} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Duration</label>
            <input {...register('duration')} placeholder="2 hours" className={inputClass('duration')} />
          </div>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2.5 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 disabled:opacity-50"
          >
            {isSubmitting ? 'Saving...' : isEdit ? 'Update Event' : 'Create Event'}
          </button>
          <Link to="/admin/events" className="px-6 py-2.5 border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default EventForm;
