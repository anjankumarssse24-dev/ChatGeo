"use server";
import ee from "@google/earthengine";
import { GoogleAuth } from "google-auth-library";
import { createClient } from "@/utils/supabase/server";

export async function geeAuthenticate(): Promise<void> {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data?.user) {
    throw new Error("Unauthenticated!");
  }

  const key = process.env.GCP_SERVICE_ACCOUNT_KEY;
  
  if (!key) {
    throw new Error("GCP_SERVICE_ACCOUNT_KEY environment variable is not set");
  }

  return new Promise((resolve, reject) => {
    try {
      const serviceAccount = JSON.parse(key);
      
      ee.data.authenticateViaPrivateKey(
        serviceAccount,
        () => {
          ee.initialize(
            null,
            null,
            () => {
              console.log("✔ Earth Engine authenticated successfully");
              resolve();
            },
            (error: any) => {
              console.error("❌ Earth Engine initialization error:", error);
              reject(new Error(`EE initialization error: ${error}`));
            }
          );
        },
        (error: any) => {
          console.error("❌ Earth Engine authentication error:", error);
          reject(new Error(`EE authentication error: ${error}`));
        }
      );
    } catch (parseError: any) {
      console.error("❌ Failed to parse service account key:", parseError);
      reject(new Error(`Failed to parse GCP_SERVICE_ACCOUNT_KEY: ${parseError.message}`));
    }
  });
}

export const getIdentityTokenGoogle = async (targetAudience: any) => {
  const auth = new GoogleAuth({
    credentials: JSON.parse(process.env.GCP_SERVICE_ACCOUNT_KEY || ""),
  });

  const client = await auth.getIdTokenClient(targetAudience);

  const headers = await client.getRequestHeaders();

  return headers.Authorization;
};
