import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const enrollments = await prisma.enrollment.findMany({
      orderBy: { createdAt: 'desc' },
      include: { student: true, course: true },
    });
    return NextResponse.json(enrollments);
  } catch (error) {
    console.error('Error fetching enrollments:', error);
    return NextResponse.json(
      { error: 'Failed to fetch enrollments' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { studentId, courseId } = body;

    if (!studentId || !courseId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const enrollment = await prisma.enrollment.create({
      data: { studentId, courseId },
      include: { student: true, course: true },
    });

    return NextResponse.json(enrollment, { status: 201 });
  } catch (error: any) {
    console.error('Error creating enrollment:', error);
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Student already enrolled in this course' },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to create enrollment' },
      { status: 500 }
    );
  }
}
