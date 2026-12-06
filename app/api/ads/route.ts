import { mysql as sql } from "@/utils/mysql";

export async function GET() {
  
  const stmt = "select id, name, address, is_free, currency, price, contact_method, contact_email, contact_phone, create_time from advertise";

  try {
    const ads = await new Promise<unknown[]>((resolve, reject) => {
      sql.handle.query(stmt, (error, rows) => {
        if (error) {
          reject(error);
        } else {
          resolve(rows);
        }
      });
    });

    return Response.json({ ads });
  } catch (error) {
    return Response.json({ error: "Failed to fetch ads" }, { status: 500 });
  }
}
