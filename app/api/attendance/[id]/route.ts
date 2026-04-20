import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    if (!status) {
      return NextResponse.json(
        { error: 'Status is required' },
        { status: 400 }
      );
    }

    const attendance = await prisma.attendance.update({
      where: { id },
      data: { status },
      include: { student: true, course: true },
    });

    return NextResponse.json(attendance);
  } catch (error: any) {
    console.error('Error updating attendance:', error);
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Attendance not found' },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to update attendance' },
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
    await prisma.attendance.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: 'Attendance deleted successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error deleting attendance:', error);
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Attendance not found' },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to delete attendance' },
      { status: 500 }
    );
  }
}
