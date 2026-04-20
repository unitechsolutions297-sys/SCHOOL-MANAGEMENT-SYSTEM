import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const studentId = searchParams.get('studentId');
    const courseId = searchParams.get('courseId');

    let query: any = {
      orderBy: { createdAt: 'desc' },
      include: { student: true, course: true },
    };

    if (studentId || courseId) {
      query.where = {};
      if (studentId) query.where.studentId = studentId;
      if (courseId) query.where.courseId = courseId;
    }

    const grades = await prisma.grade.findMany(query);
    return NextResponse.json(grades);
  } catch (error) {
    console.error('Error fetching grades:', error);
    return NextResponse.json(
      { error: 'Failed to fetch grades' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { studentId, courseId, score, grade } = body;

    if (!studentId || !courseId || score === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const gradeRecord = await prisma.grade.create({
      data: {
        studentId,
        courseId,
        score,
        grade: grade || getGradeFromScore(score),
      },
      include: { student: true, course: true },
    });

    return NextResponse.json(gradeRecord, { status: 201 });
  } catch (error: any) {
    console.error('Error creating grade:', error);
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Grade already exists for this student in this course' },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to create grade' },
      { status: 500 }
    );
  }
}

function getGradeFromScore(score: number): string {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}
