import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

function getGradeFromScore(score: number): string {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { score, grade } = body;

    if (score === undefined) {
      return NextResponse.json(
        { error: 'Score is required' },
        { status: 400 }
      );
    }

    const gradeRecord = await prisma.grade.update({
      where: { id },
      data: {
        score,
        grade: grade || getGradeFromScore(score),
      },
      include: { student: true, course: true },
    });

    return NextResponse.json(gradeRecord);
  } catch (error: any) {
    console.error('Error updating grade:', error);
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Grade not found' },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to update grade' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.grade.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: 'Grade deleted successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error deleting grade:', error);
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Grade not found' },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to delete grade' },
      { status: 500 }
    );
  }
}
