import { NextResponse } from "next/server";
import { MongoConfigError, pingDatabase } from "@/lib/mongodb";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const timestamp = new Date().toISOString();

  try {
    const result = await pingDatabase();

    return NextResponse.json(
      {
        status: "ok",
        database: {
          connected: true,
          name: result.database,
          ping: result.ping,
          latencyMs: result.latencyMs,
        },
        timestamp,
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error: unknown) {
    if (error instanceof MongoConfigError) {
      return NextResponse.json(
        {
          status: "error",
          database: {
            connected: false,
          },
          error: error.message,
          timestamp,
        },
        {
          status: 503,
          headers: {
            "Cache-Control": "no-store",
          },
        }
      );
    }

    return NextResponse.json(
      {
        status: "error",
        database: {
          connected: false,
        },
        error: "Unable to establish a database connection.",
        timestamp,
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  }
}
