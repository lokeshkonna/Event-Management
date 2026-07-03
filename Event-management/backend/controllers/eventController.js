import prisma from '../config/db.js';
import { validateEvent } from '../middleware/validate.js';

const eventInclude = {
  _count: { select: { registrations: true } },
};

const formatEvent = (event) => ({
  ...event,
  seatsLeft: event.seats - event._count.registrations,
  registrationCount: event._count.registrations,
});

export const getEvents = async (req, res) => {
  try {
    const { search, category } = req.query;
    const now = new Date();

    const where = {
      date: { gte: now },
    };

    if (search) {
      where.title = { contains: search };
    }

    if (category) {
      where.category = category;
    }

    const events = await prisma.event.findMany({
      where,
      include: eventInclude,
      orderBy: { date: 'asc' },
    });

    res.json(events.map(formatEvent));
  } catch (error) {
    console.error('Get events error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getAllEvents = async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      include: eventInclude,
      orderBy: { date: 'desc' },
    });

    res.json(events.map(formatEvent));
  } catch (error) {
    console.error('Get all events error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getEventById = async (req, res) => {
  try {
    const event = await prisma.event.findUnique({
      where: { id: parseInt(req.params.id) },
      include: eventInclude,
    });

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    res.json(formatEvent(event));
  } catch (error) {
    console.error('Get event error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const createEvent = async (req, res) => {
  try {
    const errors = validateEvent(req.body);
    if (errors.length) {
      return res.status(400).json({ message: errors.join(', ') });
    }

    const event = await prisma.event.create({
      data: {
        title: req.body.title,
        description: req.body.description || '',
        category: req.body.category || 'General',
        date: new Date(req.body.date),
        time: req.body.time,
        venue: req.body.venue,
        seats: parseInt(req.body.seats),
        image: req.body.image || '',
        deadline: new Date(req.body.deadline),
        organizer: req.body.organizer || 'Event Management Team',
        duration: req.body.duration || '2 hours',
      },
      include: eventInclude,
    });

    res.status(201).json(formatEvent(event));
  } catch (error) {
    console.error('Create event error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateEvent = async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const errors = validateEvent(req.body, true);
    if (errors.length) {
      return res.status(400).json({ message: errors.join(', ') });
    }

    const existing = await prisma.event.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ message: 'Event not found' });
    }

    const updateData = {};
    const fields = [
      'title', 'description', 'category', 'time', 'venue', 'image', 'organizer', 'duration',
    ];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) updateData[field] = req.body[field];
    });
    if (req.body.date) updateData.date = new Date(req.body.date);
    if (req.body.deadline) updateData.deadline = new Date(req.body.deadline);
    if (req.body.seats) updateData.seats = parseInt(req.body.seats);

    const event = await prisma.event.update({
      where: { id },
      data: updateData,
      include: eventInclude,
    });

    res.json(formatEvent(event));
  } catch (error) {
    console.error('Update event error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteEvent = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const existing = await prisma.event.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ message: 'Event not found' });
    }

    await prisma.event.delete({ where: { id } });
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Delete event error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getFeaturedEvents = async (req, res) => {
  try {
    const now = new Date();
    const events = await prisma.event.findMany({
      where: { date: { gte: now } },
      include: eventInclude,
      orderBy: { date: 'asc' },
      take: 3,
    });

    res.json(events.map(formatEvent));
  } catch (error) {
    console.error('Featured events error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getCategories = async (req, res) => {
  try {
    const events = await prisma.event.findMany({
      select: { category: true },
      distinct: ['category'],
    });
    res.json(events.map((e) => e.category));
  } catch (error) {
    console.error('Categories error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
