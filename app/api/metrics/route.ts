import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]/route';
import dbConnect from '../../../src/lib/mongoose';
import User from '../../../src/models/User';

export async function POST() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json({ message: 'No autenticado.' }, { status: 401 });
    }

    await dbConnect();
    const user = await User.findOneAndUpdate(
      { email: session.user.email },
      { 
        $inc: { downloadsCount: 1 },
        $set: { lastDownloadDate: new Date() }
      },
      { new: true }
    );

    return NextResponse.json({ downloads: user?.downloadsCount });
  } catch (error) {
    return NextResponse.json({ message: 'Error interno.' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json({ message: 'No autenticado.' }, { status: 401 });
    }

    await dbConnect();
    const user = await User.findOne({ email: session.user.email }).select('-password');
    
    return NextResponse.json({ user });
  } catch (error) {
    return NextResponse.json({ message: 'Error interno.' }, { status: 500 });
  }
}
