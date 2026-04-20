import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.enrollment.delete({
      where: { id },
    });

    return NextResponse.json(
      { message: 'Enrollment deleted successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Error deleting enrollment:', error);
    if (error.code === 'P2025') {
      return NextResponse.json(
        { error: 'Enrollment not found' },
        { status: 404 }
      );
    }
    return NextResponse.json(
      { error: 'Failed to delete enrollment' },
      { status: 500 }
    );
  }
}
