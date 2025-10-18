import { neon } from "@netlify/neon";

export default async (req, context) => {
  const sql = neon();

  try {
    await sql(`
      CREATE TABLE IF NOT EXISTS tours (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        location TEXT NOT NULL,
        category TEXT NOT NULL,
        image TEXT NOT NULL,
        images TEXT[],
        description TEXT NOT NULL,
        amenities TEXT[],
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    return new Response(JSON.stringify({ 
      success: true, 
      message: 'Database migration completed successfully' 
    }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error) {
    console.error('Migration error:', error);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message 
    }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
