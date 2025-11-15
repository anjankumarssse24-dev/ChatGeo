import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { geeAuthenticate } from "@/features/maps/utils/authentication-utils/gee-auth";
import { convertToEeGeometry } from "@/features/maps/utils/geometry-utils";
import { calculateLandCover } from "@/utils/earth-engine/gee-utils";

/**
 * POST /api/gee/landcover
 * 
 * Calculate land cover distribution using Google Dynamic World.
 * 
 * Request body:
 * {
 *   geometry: GeoJSON geometry object,
 *   startDate: "YYYY-MM-DD",
 *   endDate: "YYYY-MM-DD"
 * }
 */
export async function POST(req: NextRequest) {
  try {
    // Authenticate user
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    if (error || !data?.user) {
      return NextResponse.json(
        { error: "Unauthenticated!" },
        { status: 401 }
      );
    }

    // Parse request body
    const body = await req.json();
    const { geometry, startDate, endDate } = body;

    // Validate inputs
    if (!geometry) {
      return NextResponse.json(
        { error: "Geometry is required" },
        { status: 400 }
      );
    }

    if (!startDate || !endDate) {
      return NextResponse.json(
        { error: "Start date and end date are required" },
        { status: 400 }
      );
    }

    // Authenticate with Google Earth Engine
    await geeAuthenticate();

    // Convert geometry to Earth Engine format
    const eeGeometry = convertToEeGeometry(geometry);

    // Calculate land cover
    const result = await calculateLandCover(eeGeometry, startDate, endDate);

    return NextResponse.json(
      {
        success: true,
        data: result,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Land cover calculation error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to calculate land cover",
      },
      { status: 500 }
    );
  }
}
