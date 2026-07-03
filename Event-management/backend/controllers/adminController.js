import bcrypt from 'bcryptjs';
import prisma from '../config/db.js';
import { generateToken } from '../utils/jwt.js';

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const admin = await prisma.admin.findUnique({ where: { email } });

    if (!admin) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isValid = await bcrypt.compare(password, admin.password);

    if (!isValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = generateToken(admin.id);

    res.json({
      message: 'Login successful',
      token,
      admin: { id: admin.id, name: admin.name, email: admin.email },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getDashboard = async (req, res) => {
  try {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const endOfToday = new Date(startOfToday);
    endOfToday.setDate(endOfToday.getDate() + 1);

    const [totalEvents, upcomingEvents, totalRegistrations, todayRegistrations] =
      await Promise.all([
        prisma.event.count(),
        prisma.event.count({ where: { date: { gte: now } } }),
        prisma.registration.count(),
        prisma.registration.count({
          where: {
            registeredAt: { gte: startOfToday, lt: endOfToday },
          },
        }),
      ]);

    const recentRegistrations = await prisma.registration.findMany({
      take: 5,
      orderBy: { registeredAt: 'desc' },
      include: { event: { select: { title: true } } },
    });

    res.json({
      stats: {
        totalEvents,
        upcomingEvents,
        totalRegistrations,
        todayRegistrations,
      },
      recentRegistrations,
    });
  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
