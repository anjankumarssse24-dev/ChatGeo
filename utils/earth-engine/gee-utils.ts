/**
 * Earth Engine Utility Functions
 * 
 * This module provides reusable utility functions for Google Earth Engine operations.
 * All functions are server-side only.
 */

"use server";

import ee from "@google/earthengine";

/**
 * Calculate NDVI (Normalized Difference Vegetation Index)
 * @param geometry - Earth Engine Geometry object
 * @param startDate - Start date (YYYY-MM-DD)
 * @param endDate - End date (YYYY-MM-DD)
 * @param aggregationMethod - How to aggregate the time series ("mean" | "median" | "max" | "min")
 * @returns Object containing NDVI image, map tile URL, statistics, and visualization parameters
 */
export async function calculateNDVI(
  geometry: any,
  startDate: string,
  endDate: string,
  aggregationMethod: "mean" | "median" | "max" | "min" = "median"
) {
  // Load Sentinel-2 Surface Reflectance data
  let collection = ee
    .ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
    .filterBounds(geometry)
    .filterDate(startDate, endDate)
    .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE", 20));

  // Calculate NDVI for each image
  collection = collection.map((image: any) => {
    const ndvi = image.normalizedDifference(["B8", "B4"]).rename("NDVI");
    return image.addBands(ndvi);
  });

  // Apply aggregation method
  let ndviImage: any;
  switch (aggregationMethod) {
    case "mean":
      ndviImage = collection.select("NDVI").mean();
      break;
    case "median":
      ndviImage = collection.select("NDVI").median();
      break;
    case "max":
      ndviImage = collection.select("NDVI").max();
      break;
    case "min":
      ndviImage = collection.select("NDVI").min();
      break;
    default:
      ndviImage = collection.select("NDVI").median();
  }

  // Clip to geometry
  ndviImage = ndviImage.clip(geometry);

  // Visualization parameters
  const visParams = {
    min: -1,
    max: 1,
    palette: ["red", "yellow", "green", "darkgreen"],
  };

  // Get map tile URL
  const mapId = await new Promise<any>((resolve, reject) => {
    ndviImage.getMap(visParams, (obj: any, error: any) => {
      if (error) reject(error);
      else resolve(obj);
    });
  });

  // Calculate statistics
  const stats = await new Promise<any>((resolve, reject) => {
    ndviImage
      .reduceRegion({
        reducer: ee.Reducer.mean()
          .combine({
            reducer2: ee.Reducer.minMax(),
            sharedInputs: true,
          })
          .combine({
            reducer2: ee.Reducer.stdDev(),
            sharedInputs: true,
          }),
        geometry: geometry,
        scale: 10,
        maxPixels: 1e9,
      })
      .evaluate((result: any, error: any) => {
        if (error) reject(error);
        else resolve(result);
      });
  });

  return {
    urlFormat: `https://earthengine.googleapis.com/v1/${mapId.tile_fetcher.url_format}`,
    statistics: {
      mean: stats.NDVI_mean?.toFixed(3) || "N/A",
      min: stats.NDVI_min?.toFixed(3) || "N/A",
      max: stats.NDVI_max?.toFixed(3) || "N/A",
      stdDev: stats.NDVI_stdDev?.toFixed(3) || "N/A",
    },
    visualization: visParams,
    metadata: {
      startDate,
      endDate,
      aggregationMethod,
      description: "NDVI ranges from -1 to 1. Higher values indicate healthier vegetation.",
    },
  };
}

/**
 * Calculate land cover statistics using Google Dynamic World
 * @param geometry - Earth Engine Geometry object
 * @param startDate - Start date (YYYY-MM-DD)
 * @param endDate - End date (YYYY-MM-DD)
 * @returns Land cover distribution and visualization
 */
export async function calculateLandCover(
  geometry: any,
  startDate: string,
  endDate: string
) {
  const dynamicWorld = ee
    .ImageCollection("GOOGLE/DYNAMICWORLD/V1")
    .filterBounds(geometry)
    .filterDate(startDate, endDate)
    .select("label")
    .mode()
    .clip(geometry);

  const labelNames = [
    "Water",
    "Trees",
    "Grass",
    "Flooded Vegetation",
    "Crops",
    "Shrub & Scrub",
    "Built Area",
    "Bare Ground",
    "Snow & Ice",
  ];

  const palette = [
    "#419BDF", // Water
    "#397D49", // Trees
    "#88B053", // Grass
    "#7A87C6", // Flooded Vegetation
    "#E49635", // Crops
    "#DFC35A", // Shrub & Scrub
    "#C4281B", // Built Area
    "#A59B8F", // Bare Ground
    "#D1DDF9", // Snow & Ice
  ];

  const visParams = {
    min: 0,
    max: 8,
    palette,
  };

  // Get map tile URL
  const mapId = await new Promise<any>((resolve, reject) => {
    dynamicWorld.getMap(visParams, (obj: any, error: any) => {
      if (error) reject(error);
      else resolve(obj);
    });
  });

  // Calculate class frequencies
  const histogram = await new Promise<any>((resolve, reject) => {
    dynamicWorld
      .reduceRegion({
        reducer: ee.Reducer.frequencyHistogram(),
        geometry: geometry,
        scale: 10,
        maxPixels: 1e9,
      })
      .get("label")
      .evaluate((result: any, error: any) => {
        if (error) reject(error);
        else resolve(result);
      });
  });

  // Convert to percentages
  const total = Object.values(histogram).reduce(
    (sum: number, count: any) => sum + count,
    0
  );

  const statistics: Record<string, string> = {};
  Object.entries(histogram).forEach(([key, value]: [string, any]) => {
    const labelIndex = parseInt(key, 10);
    const className = labelNames[labelIndex] || `Class_${key}`;
    const percentage = ((value / total) * 100).toFixed(2);
    statistics[className] = percentage;
  });

  return {
    urlFormat: `https://earthengine.googleapis.com/v1/${mapId.tile_fetcher.url_format}`,
    statistics,
    legend: labelNames.map((name, index) => ({
      label: name,
      color: palette[index],
    })),
    visualization: visParams,
    metadata: {
      startDate,
      endDate,
      dataset: "Google Dynamic World V1",
    },
  };
}

/**
 * Get time series data for a specific band/index
 * @param geometry - Earth Engine Geometry object (should be a point or small polygon)
 * @param startDate - Start date (YYYY-MM-DD)
 * @param endDate - End date (YYYY-MM-DD)
 * @param dataType - Type of data ("NDVI" | "LST" | "PRECIPITATION")
 * @returns Array of {date, value} objects
 */
export async function getTimeSeries(
  geometry: any,
  startDate: string,
  endDate: string,
  dataType: "NDVI" | "LST" | "PRECIPITATION" = "NDVI"
) {
  let collection: any;
  let bandName: string;

  switch (dataType) {
    case "NDVI":
      collection = ee
        .ImageCollection("COPERNICUS/S2_SR_HARMONIZED")
        .filterBounds(geometry)
        .filterDate(startDate, endDate)
        .filter(ee.Filter.lt("CLOUDY_PIXEL_PERCENTAGE", 20))
        .map((image: any) => {
          const ndvi = image.normalizedDifference(["B8", "B4"]).rename("NDVI");
          return ndvi.set("system:time_start", image.get("system:time_start"));
        });
      bandName = "NDVI";
      break;

    case "LST":
      collection = ee
        .ImageCollection("MODIS/061/MOD11A1")
        .filterBounds(geometry)
        .filterDate(startDate, endDate)
        .select("LST_Day_1km")
        .map((image: any) => {
          const lst = image
            .multiply(0.02)
            .subtract(273.15)
            .rename("LST_Celsius");
          return lst.set("system:time_start", image.get("system:time_start"));
        });
      bandName = "LST_Celsius";
      break;

    case "PRECIPITATION":
      collection = ee
        .ImageCollection("UCSB-CHG/CHIRPS/DAILY")
        .filterBounds(geometry)
        .filterDate(startDate, endDate)
        .select("precipitation");
      bandName = "precipitation";
      break;

    default:
      throw new Error(`Unsupported data type: ${dataType}`);
  }

  // Extract time series
  const timeSeries = await new Promise<any>((resolve, reject) => {
    collection
      .map((image: any) => {
        const value = image.reduceRegion({
          reducer: ee.Reducer.mean(),
          geometry: geometry,
          scale: 30,
          maxPixels: 1e9,
        });
        return ee.Feature(null, {
          date: image.date().format("YYYY-MM-dd"),
          value: value.get(bandName),
        });
      })
      .evaluate((features: any, error: any) => {
        if (error) reject(error);
        else resolve(features);
      });
  });

  return {
    dataType,
    timeSeries: timeSeries.features.map((f: any) => ({
      date: f.properties.date,
      value: f.properties.value,
    })),
    metadata: {
      startDate,
      endDate,
      geometry: "Point or small polygon",
    },
  };
}

/**
 * Export GeoJSON from an Earth Engine geometry or feature collection
 * @param geometry - Earth Engine Geometry object
 * @returns GeoJSON object
 */
export async function exportToGeoJSON(geometry: any) {
  const geojson = await new Promise<any>((resolve, reject) => {
    geometry.evaluate((result: any, error: any) => {
      if (error) reject(error);
      else resolve(result);
    });
  });

  return geojson;
}

/**
 * Clip an image to a region and get tile URL
 * @param imageCollection - Name of the image collection
 * @param geometry - Earth Engine Geometry object
 * @param startDate - Start date (YYYY-MM-DD)
 * @param endDate - End date (YYYY-MM-DD)
 * @param bands - Array of band names to select
 * @param visParams - Visualization parameters
 * @returns Tile URL and metadata
 */
export async function clipAndVisualize(
  imageCollection: string,
  geometry: any,
  startDate: string,
  endDate: string,
  bands: string[],
  visParams: any
) {
  const collection = ee
    .ImageCollection(imageCollection)
    .filterBounds(geometry)
    .filterDate(startDate, endDate);

  const image = collection.select(bands).median().clip(geometry);

  const mapId = await new Promise<any>((resolve, reject) => {
    image.getMap(visParams, (obj: any, error: any) => {
      if (error) reject(error);
      else resolve(obj);
    });
  });

  return {
    urlFormat: `https://earthengine.googleapis.com/v1/${mapId.tile_fetcher.url_format}`,
    metadata: {
      imageCollection,
      startDate,
      endDate,
      bands,
    },
  };
}
