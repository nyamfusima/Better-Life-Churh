import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const GATEWAY_URL = "https://connector-gateway.lovable.dev/google_maps";

export const geocodeAddress = createServerFn({ method: "GET" })
  .inputValidator((data) =>
    z.object({ address: z.string().min(3) }).parse(data)
  )
  .handler(async ({ data }) => {
    const lovableKey = process.env["LOVABLE_API_KEY"];
    const googleKey = process.env["GOOGLE_MAPS_API_KEY"];

    if (!lovableKey || !googleKey) {
      throw new Error("Missing Google Maps connector credentials");
    }

    const url = `${GATEWAY_URL}/maps/api/geocode/json?address=${encodeURIComponent(
      data.address
    )}`;

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${lovableKey}`,
        "X-Connection-Api-Key": googleKey,
      },
    });

    if (!response.ok) {
      const errorBody = await response.text();
      console.error(`Gateway geocode failed [${response.status}]: ${errorBody}`);
      throw new Error(`Geocoding request failed [${response.status}]: ${errorBody}`);
    }

    const json = (await response.json()) as {
      results?: Array<{
        geometry: { location: { lat: number; lng: number } };
        formatted_address?: string;
      }>;
      status?: string;
    };

    if (json.status !== "OK" || !json.results?.[0]) {
      throw new Error(`Geocoding returned status: ${json.status ?? "unknown"}`);
    }

    const { lat, lng } = json.results[0].geometry.location;
    return {
      lat,
      lng,
      formattedAddress: json.results[0].formatted_address ?? data.address,
    };
  });
