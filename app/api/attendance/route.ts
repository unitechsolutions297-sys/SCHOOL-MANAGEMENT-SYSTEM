import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const courseId = searchParams.get('courseId');
    const date = searchParams.get('date');

    let query: any = {
      orderBy: { date: 'desc' },
      include: { student: true, course: true },
    };

    if (courseId || date) {
      query.where = {};
      if (courseId) query.where.courseId = courseId;
      if (date) query.where.date = new Date(date);
    }

    const attendance = await prisma.attendance.findMany(query);
    return NextResponse.json(attendance);
  } catch (error) {
    console.error('Error fetching attendance:', error);
    return NextResponse.json(
      { error: 'Failed to fetch attendance' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { studentId, courseId, date, status } = body;

    if (!studentId || !courseId || !date) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const attendance = await prisma.attendance.create({
      data: {
        studentId,
        courseId,
        date: new Date(date),
        status: status || 'Present',
      },
      include: { student: true, course: true },
    });

    return NextResponse.json(attendance, { status: 201 });
  } catch (error: any) {
    console.error('Error creating attendance:', error);
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Attendance already marked for this date' },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to create attendance' },
      { status: 500 }
    );
  }
}
