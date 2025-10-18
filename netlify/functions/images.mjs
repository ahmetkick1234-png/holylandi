import { getStore } from "@netlify/blobs";

export default async (req, context) => {
  const store = getStore("tour-images");
  const url = new URL(req.url);
  const pathParts = url.pathname.split('/');
  const fileName = pathParts[pathParts.length - 1];

  if (!fileName) {
    return new Response('File not found', { status: 404 });
  }

  try {
    const blob = await store.get(fileName, { type: 'arrayBuffer' });
    
    if (!blob) {
      return new Response('Image not found', { status: 404 });
    }

    const metadata = await store.getMetadata(fileName);
    const contentType = metadata?.contentType || 'image/jpeg';

    return new Response(blob, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable'
      }
    });

  } catch (error) {
    console.error('Error serving image:', error);
    return new Response('Error serving image', { status: 500 });
  }
};
