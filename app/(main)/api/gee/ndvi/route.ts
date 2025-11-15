import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { geeAuthenticate } from "@/features/maps/utils/authentication-utils/gee-auth";
import { convertToEeGeometry } from "@/features/maps/utils/geometry-utils";
import { calculateNDVI } from "@/utils/earth-engine/gee-utils";

/**
 * POST /api/gee/ndvi
 * 
 * Calculate NDVI (Normalized Difference Vegetation Index) for a given region.
 * 
 * Request body:
 * {
 *   geometry: GeoJSON geometry object,
 *   startDate: "YYYY-MM-DD",
 *   endDate: "YYYY-MM-DD",
 *   aggregationMethod: "mean" | "median" | "max" | "min" (optional, default: "median")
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
    const {
      geometry,
      startDate,
      endDate,
      aggregationMethod = "median",
    } = body;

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

    // Calculate NDVI
    const result = await calculateNDVI(
      eeGeometry,
      startDate,
      endDate,
      aggregationMethod as "mean" | "median" | "max" | "min"
    );

    return NextResponse.json(
      {
        success: true,
        data: result,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("NDVI calculation error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to calculate NDVI",
      },
      { status: 500 }
    );
  }
}
