import { neon } from "@netlify/neon";

export default async (req, context) => {
  const sql = neon();
  const url = new URL(req.url);
  const method = req.method;
  
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type'
  };

  if (method === 'OPTIONS') {
    return new Response(null, { status: 204, headers });
  }

  try {
    if (method === 'GET') {
      const id = url.searchParams.get('id');
      
      if (id) {
        const tours = await sql`SELECT * FROM tours WHERE id = ${id}`;
        if (tours.length === 0) {
          return new Response(JSON.stringify({ error: 'Tour not found' }), {
            status: 404,
            headers
          });
        }
        return new Response(JSON.stringify(tours[0]), { status: 200, headers });
      } else {
        const tours = await sql`SELECT * FROM tours ORDER BY created_at DESC`;
        return new Response(JSON.stringify(tours), { status: 200, headers });
      }
    }

    if (method === 'POST') {
      const body = await req.json();
      
      // Validate required fields
      if (!body.name || !body.location || !body.category || !body.image || !body.description) {
        return new Response(JSON.stringify({ 
          error: 'Missing required fields. Please provide: name, location, category, image, and description' 
        }), {
          status: 400,
          headers
        });
      }
      
      const id = Date.now().toString();
      
      await sql`
        INSERT INTO tours (id, name, location, category, image, images, description, amenities)
        VALUES (
          ${id},
          ${body.name},
          ${body.location},
          ${body.category},
          ${body.image},
          ${body.images || [body.image]},
          ${body.description},
          ${body.amenities || []}
        )
      `;

      const newTours = await sql`SELECT * FROM tours WHERE id = ${id}`;
      return new Response(JSON.stringify(newTours[0]), { status: 201, headers });
    }

    if (method === 'PUT') {
      const body = await req.json();
      const id = body.id;

      if (!id) {
        return new Response(JSON.stringify({ error: 'Tour ID required' }), {
          status: 400,
          headers
        });
      }
      
      // Validate required fields
      if (!body.name || !body.location || !body.category || !body.image || !body.description) {
        return new Response(JSON.stringify({ 
          error: 'Missing required fields. Please provide: name, location, category, image, and description' 
        }), {
          status: 400,
          headers
        });
      }

      const existing = await sql`SELECT * FROM tours WHERE id = ${id}`;
      if (existing.length === 0) {
        return new Response(JSON.stringify({ error: 'Tour not found' }), {
          status: 404,
          headers
        });
      }

      await sql`
        UPDATE tours
        SET name = ${body.name},
            location = ${body.location},
            category = ${body.category},
            image = ${body.image},
            images = ${body.images || [body.image]},
            description = ${body.description},
            amenities = ${body.amenities || []},
            updated_at = CURRENT_TIMESTAMP
        WHERE id = ${id}
      `;

      const updatedTours = await sql`SELECT * FROM tours WHERE id = ${id}`;
      return new Response(JSON.stringify(updatedTours[0]), { status: 200, headers });
    }

    if (method === 'DELETE') {
      const id = url.searchParams.get('id');
      
      if (!id) {
        return new Response(JSON.stringify({ error: 'Tour ID required' }), {
          status: 400,
          headers
        });
      }

      await sql`DELETE FROM tours WHERE id = ${id}`;
      return new Response(JSON.stringify({ success: true }), { status: 200, headers });
    }

    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers
    });

  } catch (error) {
    console.error('Error:', error);
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers
    });
  }
};
