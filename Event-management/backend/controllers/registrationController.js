import prisma from '../config/db.js';
import { validateRegistration } from '../middleware/validate.js';

export const registerForEvent = async (req, res) => {
  try {
    const errors = validateRegistration(req.body);
    if (errors.length) {
      return res.status(400).json({ message: errors.join(', ') });
    }

    const eventId = parseInt(req.body.eventId);
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      include: { _count: { select: { registrations: true } } },
    });

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (new Date() > new Date(event.deadline)) {
      return res.status(400).json({ message: 'Registration deadline has passed' });
    }

    const seatsLeft = event.seats - event._count.registrations;
    if (seatsLeft <= 0) {
      return res.status(400).json({ message: 'No seats available' });
    }

    const existing = await prisma.registration.findUnique({
      where: {
        studentId_eventId: {
          studentId: req.body.studentId,
          eventId,
        },
      },
    });

    if (existing) {
      return res.status(400).json({ message: 'You are already registered for this event' });
    }

    const registration = await prisma.registration.create({
      data: {
        fullName: req.body.fullName,
        studentId: req.body.studentId,
        email: req.body.email,
        phone: req.body.phone,
        department: req.body.department,
        year: req.body.year,
        college: req.body.college,
        gender: req.body.gender || null,
        eventId,
      },
      include: { event: { select: { title: true, date: true, venue: true } } },
    });

    res.status(201).json({
      message: 'Registration Successful',
      registration,
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getRegistrations = async (req, res) => {
  try {
    const { search, eventId } = req.query;

    const where = {};

    if (eventId) {
      where.eventId = parseInt(eventId);
    }

    if (search) {
      where.OR = [
        { fullName: { contains: search } },
        { email: { contains: search } },
        { studentId: { contains: search } },
      ];
    }

    const registrations = await prisma.registration.findMany({
      where,
      include: { event: { select: { title: true, date: true } } },
      orderBy: { registeredAt: 'desc' },
    });

    res.json(registrations);
  } catch (error) {
    console.error('Get registrations error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteRegistration = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const existing = await prisma.registration.findUnique({ where: { id } });
    if (!existing) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    await prisma.registration.delete({ where: { id } });
    res.json({ message: 'Registration deleted successfully' });
  } catch (error) {
    console.error('Delete registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const exportRegistrations = async (req, res) => {
  try {
    const registrations = await prisma.registration.findMany({
      include: { event: { select: { title: true } } },
      orderBy: { registeredAt: 'desc' },
    });

    const headers = [
      'ID', 'Full Name', 'Student ID', 'Email', 'Phone',
      'Department', 'Year', 'College', 'Gender', 'Event', 'Registered At',
    ];

    const rows = registrations.map((r) => [
      r.id,
      r.fullName,
      r.studentId,
      r.email,
      r.phone,
      r.department,
      r.year,
      r.college,
      r.gender || '',
      r.event.title,
      r.registeredAt.toISOString(),
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=registrations.csv');
    res.send(csv);
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
