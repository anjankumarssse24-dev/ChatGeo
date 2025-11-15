import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";
import { geeAuthenticate } from "@/features/maps/utils/authentication-utils/gee-auth";
import { convertToEeGeometry } from "@/features/maps/utils/geometry-utils";
import { getTimeSeries } from "@/utils/earth-engine/gee-utils";

/**
 * POST /api/gee/timeseries
 * 
 * Get time series data for NDVI, LST, or Precipitation.
 * 
 * Request body:
 * {
 *   geometry: GeoJSON geometry object (preferably a point),
 *   startDate: "YYYY-MM-DD",
 *   endDate: "YYYY-MM-DD",
 *   dataType: "NDVI" | "LST" | "PRECIPITATION"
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
    const { geometry, startDate, endDate, dataType = "NDVI" } = body;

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

    if (!["NDVI", "LST", "PRECIPITATION"].includes(dataType)) {
      return NextResponse.json(
        { error: "Invalid data type. Must be NDVI, LST, or PRECIPITATION" },
        { status: 400 }
      );
    }

    // Authenticate with Google Earth Engine
    await geeAuthenticate();

    // Convert geometry to Earth Engine format
    const eeGeometry = convertToEeGeometry(geometry);

    // Get time series
    const result = await getTimeSeries(
      eeGeometry,
      startDate,
      endDate,
      dataType as "NDVI" | "LST" | "PRECIPITATION"
    );

    return NextResponse.json(
      {
        success: true,
        data: result,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Time series calculation error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || "Failed to get time series data",
      },
      { status: 500 }
    );
  }
}
