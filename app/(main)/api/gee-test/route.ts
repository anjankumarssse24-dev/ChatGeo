import { NextResponse } from "next/server";
import ee from "@google/earthengine";
import { geeAuthenticate } from "@/features/maps/utils/authentication-utils/gee-auth";

/**
 * GET /api/gee-test
 * 
 * Test endpoint to verify Google Earth Engine integration is working correctly.
 * This endpoint authenticates with GEE and returns basic information about a Sentinel-2 image.
 */
export async function GET() {
  try {
    console.log("🔄 Starting Earth Engine test...");
    
    // Authenticate with Google Earth Engine
    await geeAuthenticate();
    console.log("✔ Authentication successful");

    // Test 1: Get basic Earth Engine info
    const testPoint = ee.Geometry.Point([77.5946, 12.9716]); // Bengaluru coordinates
    
    // Test 2: Access a simple dataset (Sentinel-2)
    const sentinel2 = ee.ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
      .filterBounds(testPoint)
      .filterDate("2024-01-01", "2024-12-31")
      .sort("CLOUDY_PIXEL_PERCENTAGE")
      .first();

    // Test 3: Get some basic properties
    const imageId = sentinel2.get("system:index");
    const cloudCover = sentinel2.get("CLOUDY_PIXEL_PERCENTAGE");
    const date = sentinel2.get("system:time_start");

    // Evaluate the results
    const imageIdValue = await new Promise((resolve, reject) => {
      imageId.evaluate((result: any, error: any) => {
        if (error) reject(error);
        else resolve(result);
      });
    });

    const cloudCoverValue = await new Promise((resolve, reject) => {
      cloudCover.evaluate((result: any, error: any) => {
        if (error) reject(error);
        else resolve(result);
      });
    });

    const dateValue = await new Promise((resolve, reject) => {
      date.evaluate((result: any, error: any) => {
        if (error) reject(error);
        else resolve(result);
      });
    });

    console.log("✔ Earth Engine test completed successfully");

    return NextResponse.json(
      {
        success: true,
        message: "Google Earth Engine is working correctly! 🎉",
        test_results: {
          location: "Bengaluru, India (12.9716°N, 77.5946°E)",
          dataset: "Sentinel-2 SR Harmonized",
          image_id: imageIdValue,
          cloud_cover_percentage: cloudCoverValue,
          acquisition_date: new Date(dateValue as number).toISOString(),
        },
        timestamp: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("❌ Earth Engine test failed:", error);
    
    return NextResponse.json(
      {
        success: false,
        error: "Earth Engine test failed",
        details: error.message || String(error),
        troubleshooting: {
          steps: [
            "1. Verify service-account.json is in the /keys folder",
            "2. Ensure GCP_SERVICE_ACCOUNT_KEY is set in .env.local",
            "3. Check that Earth Engine API is enabled in your GCP project",
            "4. Verify the service account has Earth Engine permissions",
            "5. Make sure you're registered for Google Earth Engine"
          ]
        },
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
