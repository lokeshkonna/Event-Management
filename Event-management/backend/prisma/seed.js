import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const newEmail = 'lokeshkonna2007@gmail.com';
  const newPassword = 'Qwert@12345';
  const hashedPassword = await bcrypt.hash(newPassword, 10);

  let admin = await prisma.admin.findFirst();

  if (admin) {
    admin = await prisma.admin.update({
      where: { id: admin.id },
      data: {
        name: 'Admin User',
        email: newEmail,
        password: hashedPassword,
      },
    });
  } else {
    admin = await prisma.admin.create({
      data: {
        name: 'Admin User',
        email: newEmail,
        password: hashedPassword,
      },
    });
  }

  console.log('Admin seeded:', admin.email);

  const events = [
    {
      title: 'Web Development Workshop',
      description:
        'Learn modern web development with React, Node.js, and Tailwind CSS. This hands-on workshop covers frontend and backend fundamentals, building a full-stack application from scratch.',
      category: 'Technology',
      date: new Date('2026-08-15T09:00:00'),
      time: '09:00 AM - 04:00 PM',
      venue: 'Computer Lab 101, Main Building',
      seats: 50,
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80',
      deadline: new Date('2026-08-10T23:59:59'),
      organizer: 'CS Department',
      duration: '7 hours',
    },
    {
      title: 'AI & Machine Learning Seminar',
      description:
        'Explore the fundamentals of artificial intelligence and machine learning. Industry experts will discuss real-world applications, career opportunities, and hands-on demos with popular ML frameworks.',
      category: 'Technology',
      date: new Date('2026-09-05T10:00:00'),
      time: '10:00 AM - 01:00 PM',
      venue: 'Auditorium Hall A',
      seats: 100,
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
      deadline: new Date('2026-09-01T23:59:59'),
      organizer: 'AI Research Club',
      duration: '3 hours',
    },
    {
      title: 'Entrepreneurship Bootcamp',
      description:
        'Turn your ideas into viable businesses. This intensive bootcamp covers business model design, pitching, funding strategies, and networking with successful entrepreneurs.',
      category: 'Business',
      date: new Date('2026-09-20T09:30:00'),
      time: '09:30 AM - 05:00 PM',
      venue: 'Innovation Center, Block B',
      seats: 40,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80',
      deadline: new Date('2026-09-15T23:59:59'),
      organizer: 'E-Cell',
      duration: '7.5 hours',
    },
    {
      title: 'Digital Marketing Masterclass',
      description:
        'Master SEO, social media marketing, content strategy, and analytics. Perfect for students looking to build a career in digital marketing or promote their personal brand.',
      category: 'Marketing',
      date: new Date('2026-10-10T11:00:00'),
      time: '11:00 AM - 03:00 PM',
      venue: 'Seminar Room 205',
      seats: 60,
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
      deadline: new Date('2026-10-05T23:59:59'),
      organizer: 'Marketing Club',
      duration: '4 hours',
    },
    {
      title: 'Cybersecurity Awareness Workshop',
      description:
        'Learn essential cybersecurity practices including password management, phishing detection, network security basics, and ethical hacking introduction.',
      category: 'Technology',
      date: new Date('2026-10-25T10:00:00'),
      time: '10:00 AM - 02:00 PM',
      venue: 'Cyber Lab, IT Block',
      seats: 35,
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c1f58b?w=800&q=80',
      deadline: new Date('2026-10-20T23:59:59'),
      organizer: 'Cyber Security Club',
      duration: '4 hours',
    },
    {
      title: 'Creative Writing & Storytelling',
      description:
        'Unleash your creativity through writing exercises, storytelling techniques, and peer feedback sessions. Open to all departments and skill levels.',
      category: 'Arts',
      date: new Date('2026-11-08T02:00:00'),
      time: '02:00 PM - 05:00 PM',
      venue: 'Library Conference Room',
      seats: 25,
      image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
      deadline: new Date('2026-11-03T23:59:59'),
      organizer: 'Literary Society',
      duration: '3 hours',
    },
  ];

  for (const event of events) {
    await prisma.event.create({ data: event });
  }

  console.log(`Seeded ${events.length} events`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
