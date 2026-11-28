import { db } from "./index";
import { sql } from "drizzle-orm";

await db.run(sql`DROP TABLE IF EXISTS post`);
await db.run(sql`DROP TABLE IF EXISTS account`);
await db.run(sql`DROP TABLE IF EXISTS session`);
await db.run(sql`DROP TABLE IF EXISTS user`);
await db.run(sql`DROP TABLE IF EXISTS verification`);
await db.run(sql`DROP TABLE IF EXISTS hero_section`);
await db.run(sql`DROP TABLE IF EXISTS facility_settings`);
await db.run(sql`DROP TABLE IF EXISTS school_facilities`);
await db.run(sql`DROP TABLE IF EXISTS registration_settings`);
await db.run(sql`DROP TABLE IF EXISTS registration_steps`);
await db.run(sql`DROP TABLE IF EXISTS news`);