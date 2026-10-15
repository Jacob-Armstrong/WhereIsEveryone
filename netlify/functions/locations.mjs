import { Pool } from "pg";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export default async (req) => {
  if (req.method === "GET") {
    try {
      const { rows } = await pool.query("SELECT * FROM locations ORDER BY id ASC");
      return Response.json(rows);
    } catch (err) {
      console.error(err);
      return Response.json({ error: err.message }, { status: 500 });
    }
  }

  if (req.method === "POST") {
    try {
      const { name, location, longitude, latitude, date } = await req.json();
      const { rows } = await pool.query(
        "INSERT INTO locations(name, location, longitude, latitude, date) VALUES($1,$2,$3,$4,$5) RETURNING *",
        [name, location, longitude || null, latitude || null, date]
      );
      return Response.json(rows[0], { status: 201 });
    } catch (err) {
      console.error(err);
      return Response.json({ error: err.message }, { status: 500 });
    }
  }

  return new Response(`Method ${req.method} Not Allowed`, {
    status: 405,
    headers: { Allow: "GET, POST" },
  });
};

export const config = { path: "/api/locations" };