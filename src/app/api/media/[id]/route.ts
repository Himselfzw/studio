import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, doc, getDoc } from 'firebase/firestore';
import { firebaseConfig } from '@/firebase/config';
import { NextRequest, NextResponse } from 'next/server';

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

/**
 * @fileOverview Media Serving API
 * Serves images and videos stored in Firestore as Base64.
 * This provides "short URLs" for sharing large assets (like AI generated images).
 */

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = await params;

  if (!id) {
    return new NextResponse('Missing ID', { status: 400 });
  }

  try {
    const docRef = doc(db, 'media', id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
      return new NextResponse('Asset Not Found', { status: 404 });
    }

    const data = docSnap.data();
    const fileUrl = data.fileUrl as string;

    if (!fileUrl || !fileUrl.startsWith('data:')) {
      return new NextResponse('Invalid Asset Data', { status: 500 });
    }

    // Extract MIME type and Base64 data
    const matches = fileUrl.match(/^data:([a-zA-Z0-9]+\/[a-zA-Z0-9-.+]+);base64,(.*)$/);
    if (!matches || matches.length !== 3) {
      return new NextResponse('Malformed Asset Data', { status: 500 });
    }

    const contentType = matches[1];
    const buffer = Buffer.from(matches[2], 'base64');

    return new NextResponse(buffer, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
        'Content-Length': buffer.length.toString(),
      },
    });
  } catch (error) {
    console.error('Error serving media:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
