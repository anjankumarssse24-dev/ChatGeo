# Earth Engine Integration - API Documentation

## Overview

This project integrates Google Earth Engine (GEE) for geospatial analysis and remote sensing capabilities. The integration allows users to perform various analyses including NDVI calculation, land cover mapping, urban heat island analysis, and time series extraction.

## Authentication

All Earth Engine operations require:
1. **User Authentication**: Users must be logged in via Supabase
2. **Service Account**: GCP service account key must be configured in `.env.local`

The authentication is handled automatically by the `geeAuthenticate()` function.

## API Endpoints

### Test Endpoint

**GET** `/api/gee-test`

Tests if Earth Engine integration is working correctly.

**Response:**
```json
{
  "success": true,
  "message": "Google Earth Engine is working correctly! 🎉",
  "test_results": {
    "location": "Bengaluru, India (12.9716°N, 77.5946°E)",
    "dataset": "Sentinel-2 SR Harmonized",
    "image_id": "20240115T051109_20240115T051454_T43PGP",
    "cloud_cover_percentage": 2.5,
    "acquisition_date": "2024-01-15T05:11:09.000Z"
  },
  "timestamp": "2024-11-15T10:30:00.000Z"
}
```

---

### NDVI Calculation

**POST** `/api/gee/ndvi`

Calculate Normalized Difference Vegetation Index (NDVI) for a region.

**Request Body:**
```json
{
  "geometry": {
    "type": "Polygon",
    "coordinates": [[
      [77.5, 12.9],
      [77.6, 12.9],
      [77.6, 13.0],
      [77.5, 13.0],
      [77.5, 12.9]
    ]]
  },
  "startDate": "2024-01-01",
  "endDate": "2024-06-30",
  "aggregationMethod": "median"
}
```

**Parameters:**
- `geometry` (required): GeoJSON geometry object (Polygon, Point, etc.)
- `startDate` (required): Start date in YYYY-MM-DD format
- `endDate` (required): End date in YYYY-MM-DD format
- `aggregationMethod` (optional): "mean", "median", "max", or "min" (default: "median")

**Response:**
```json
{
  "success": true,
  "data": {
    "urlFormat": "https://earthengine.googleapis.com/v1/...",
    "statistics": {
      "mean": "0.652",
      "min": "0.123",
      "max": "0.891",
      "stdDev": "0.145"
    },
    "visualization": {
      "min": -1,
      "max": 1,
      "palette": ["red", "yellow", "green", "darkgreen"]
    },
    "metadata": {
      "startDate": "2024-01-01",
      "endDate": "2024-06-30",
      "aggregationMethod": "median",
      "description": "NDVI ranges from -1 to 1. Higher values indicate healthier vegetation."
    }
  }
}
```

**NDVI Values:**
- `-1 to 0`: Water, snow, bare soil
- `0 to 0.2`: Bare soil, sand, urban areas
- `0.2 to 0.5`: Sparse vegetation, grasslands
- `0.5 to 0.8`: Moderate to dense vegetation
- `0.8 to 1`: Very dense, healthy vegetation (forests)

---

### Land Cover Analysis

**POST** `/api/gee/landcover`

Analyze land cover distribution using Google Dynamic World dataset.

**Request Body:**
```json
{
  "geometry": {
    "type": "Polygon",
    "coordinates": [[...]]
  },
  "startDate": "2024-01-01",
  "endDate": "2024-12-31"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "urlFormat": "https://earthengine.googleapis.com/v1/...",
    "statistics": {
      "Water": "5.23",
      "Trees": "35.67",
      "Grass": "12.45",
      "Built Area": "28.91",
      "Crops": "15.34",
      "Bare Ground": "2.40"
    },
    "legend": [
      { "label": "Water", "color": "#419BDF" },
      { "label": "Trees", "color": "#397D49" },
      { "label": "Grass", "color": "#88B053" },
      { "label": "Flooded Vegetation", "color": "#7A87C6" },
      { "label": "Crops", "color": "#E49635" },
      { "label": "Shrub & Scrub", "color": "#DFC35A" },
      { "label": "Built Area", "color": "#C4281B" },
      { "label": "Bare Ground", "color": "#A59B8F" },
      { "label": "Snow & Ice", "color": "#D1DDF9" }
    ],
    "visualization": {
      "min": 0,
      "max": 8,
      "palette": ["#419BDF", "#397D49", ...]
    },
    "metadata": {
      "startDate": "2024-01-01",
      "endDate": "2024-12-31",
      "dataset": "Google Dynamic World V1"
    }
  }
}
```

**Land Cover Classes:**
- 0: Water
- 1: Trees
- 2: Grass
- 3: Flooded Vegetation
- 4: Crops
- 5: Shrub & Scrub
- 6: Built Area
- 7: Bare Ground
- 8: Snow & Ice

---

### Time Series Data

**POST** `/api/gee/timeseries`

Extract time series data for vegetation, temperature, or precipitation.

**Request Body:**
```json
{
  "geometry": {
    "type": "Point",
    "coordinates": [77.5946, 12.9716]
  },
  "startDate": "2024-01-01",
  "endDate": "2024-12-31",
  "dataType": "NDVI"
}
```

**Parameters:**
- `geometry` (required): GeoJSON geometry (preferably a Point or small Polygon)
- `startDate` (required): Start date in YYYY-MM-DD format
- `endDate` (required): End date in YYYY-MM-DD format
- `dataType` (required): "NDVI", "LST", or "PRECIPITATION"

**Response:**
```json
{
  "success": true,
  "data": {
    "dataType": "NDVI",
    "timeSeries": [
      { "date": "2024-01-15", "value": 0.652 },
      { "date": "2024-02-10", "value": 0.678 },
      { "date": "2024-03-05", "value": 0.623 },
      ...
    ],
    "metadata": {
      "startDate": "2024-01-01",
      "endDate": "2024-12-31",
      "geometry": "Point or small polygon"
    }
  }
}
```

**Data Types:**
- **NDVI**: Vegetation health index from Sentinel-2
- **LST**: Land Surface Temperature in Celsius from MODIS
- **PRECIPITATION**: Daily precipitation in mm from CHIRPS

---

### Existing Analysis Endpoint

**POST** `/api/gee/request-geospatial-analysis`

Comprehensive geospatial analysis endpoint (already exists in the project).

**Supported Analyses:**
1. Urban Heat Island (UHI) Analysis
2. Land Use/Land Cover Maps
3. Land Use/Land Cover Change Maps
4. Air Pollution Analysis

**Request Body:**
```json
{
  "functionType": "Urban Heat Island (UHI) Analysis",
  "selectedRoiGeometry": {...},
  "aggregationMethod": "Mean",
  "startDate1": "2024-01-01",
  "endDate1": "2024-12-31",
  "startDate2": "2023-01-01",
  "endDate2": "2023-12-31",
  "multiAnalysisOptions": ["CO", "NO2"]
}
```

---

## Utility Functions

Located in `utils/earth-engine/gee-utils.ts`:

### calculateNDVI()
```typescript
await calculateNDVI(geometry, startDate, endDate, aggregationMethod)
```

### calculateLandCover()
```typescript
await calculateLandCover(geometry, startDate, endDate)
```

### getTimeSeries()
```typescript
await getTimeSeries(geometry, startDate, endDate, dataType)
```

### clipAndVisualize()
```typescript
await clipAndVisualize(
  imageCollection,
  geometry,
  startDate,
  endDate,
  bands,
  visParams
)
```

### exportToGeoJSON()
```typescript
await exportToGeoJSON(geometry)
```

---

## Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "error": "Error message here"
}
```

**Common Error Codes:**
- `401`: User not authenticated
- `400`: Invalid request parameters
- `500`: Server error or Earth Engine error

---

## Usage in AI Chat Assistant

The AI assistant automatically uses these endpoints when users ask questions like:

```
"Show me NDVI for Bengaluru from January to June 2024"
"Calculate land cover for New York City in 2023"
"Give me vegetation time series for this location"
```

The assistant will:
1. Parse the natural language query
2. Extract location, dates, and analysis type
3. Call the appropriate Earth Engine API
4. Display results on the map
5. Show statistics and insights in chat

---

## Data Sources

- **Sentinel-2**: 10m resolution optical imagery (NDVI, RGB)
- **Landsat 8/9**: 30m resolution thermal/optical (LST, NDVI)
- **MODIS**: Daily temperature data (LST)
- **Google Dynamic World**: 10m land cover classification
- **CHIRPS**: Daily precipitation data
- **Sentinel-5P**: Air quality (NO2, CO, CH4, Aerosols)

---

## Rate Limits & Quotas

Google Earth Engine has usage quotas:
- **Compute**: Limited by Earth Engine Units (EEUs)
- **Storage**: Limited by asset storage quota
- **API Requests**: Rate limited per project

Monitor usage in Google Cloud Console.

---

## Best Practices

1. **Geometry Size**: Keep regions reasonable (<10,000 sq km for most analyses)
2. **Date Ranges**: Balance between data availability and processing time
3. **Cloud Filtering**: Pre-filter imagery to reduce cloud cover
4. **Caching**: Consider caching frequently requested results
5. **Error Handling**: Always handle Earth Engine timeout errors gracefully

---

## Testing

### Manual Test
```bash
# Visit in browser
http://localhost:3000/api/gee-test
```

### Node.js Test
```bash
node test-ee.js
```

### API Test (using curl)
```bash
curl -X POST http://localhost:3000/api/gee/ndvi \
  -H "Content-Type: application/json" \
  -d '{
    "geometry": {
      "type": "Point",
      "coordinates": [77.5946, 12.9716]
    },
    "startDate": "2024-01-01",
    "endDate": "2024-06-30"
  }'
```

---

## Troubleshooting

### Authentication Errors
- Verify `GCP_SERVICE_ACCOUNT_KEY` is set in `.env.local`
- Check service account has Earth Engine permissions
- Ensure Earth Engine API is enabled in GCP

### Timeout Errors
- Reduce geometry size
- Shorten date range
- Use coarser resolution datasets

### Memory Errors
- Reduce `maxPixels` parameter
- Use `tileScale` to distribute computation
- Enable `bestEffort` mode

---

## Resources

- [Earth Engine Documentation](https://developers.google.com/earth-engine/)
- [Earth Engine Data Catalog](https://developers.google.com/earth-engine/datasets/)
- [Earth Engine API Reference](https://developers.google.com/earth-engine/apidocs)
- [Sentinel-2 Guide](https://developers.google.com/earth-engine/datasets/catalog/COPERNICUS_S2_SR_HARMONIZED)
- [Dynamic World Guide](https://developers.google.com/earth-engine/datasets/catalog/GOOGLE_DYNAMICWORLD_V1)
