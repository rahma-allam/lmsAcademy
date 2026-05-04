import { Router } from "express";
import { db } from "@workspace/db";
import { settingsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { UpdateSettingsBody } from "@workspace/api-zod";

const router = Router();

async function ensureSettings() {
  const existing = await db.select().from(settingsTable).limit(1);
  if (existing.length === 0) {
    const [row] = await db.insert(settingsTable).values({}).returning();
    return row!;
  }
  return existing[0]!;
}

function settingsToJson(s: typeof settingsTable.$inferSelect) {
  return {
    id: s.id,
    academyName: s.academyName,
    academyNameAr: s.academyNameAr ?? null,
    logoUrl: s.logoUrl ?? null,
    metaPixelId: s.metaPixelId ?? null,
    metaConversionToken: s.metaConversionToken ?? null,
    googleTagId: s.googleTagId ?? null,
    googleApiSecret: s.googleApiSecret ?? null,
    tiktokPixelId: s.tiktokPixelId ?? null,
    tiktokAccessToken: s.tiktokAccessToken ?? null,
    defaultLanguage: s.defaultLanguage,
    currency: s.currency,
    manualPaymentInstructions: s.manualPaymentInstructions ?? null,
  };
}

router.get("/", async (req, res) => {
  try {
    const settings = await ensureSettings();
    res.json(settingsToJson(settings));
  } catch (err) {
    req.log.error({ err }, "Error fetching settings");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/", async (req, res) => {
  try {
    const parsed = UpdateSettingsBody.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ error: parsed.error.format() });
    }

    const {
      academyName,
      academyNameAr,
      logoUrl,
      metaPixelId,
      metaConversionToken,
      googleTagId,
      googleApiSecret,
      tiktokPixelId,
      tiktokAccessToken,
      defaultLanguage,
      currency,
    } = parsed.data;
    const manualPaymentInstructions = (req.body as Record<string, unknown>).manualPaymentInstructions as string ?? null;

    const existing = await ensureSettings();

    const [settings] = await db
      .update(settingsTable)
      .set({
        academyName,
        academyNameAr: academyNameAr ?? null,
        logoUrl: logoUrl ?? null,
        metaPixelId: metaPixelId ?? null,
        metaConversionToken: metaConversionToken ?? null,
        googleTagId: googleTagId ?? null,
        googleApiSecret: googleApiSecret ?? null,
        tiktokPixelId: tiktokPixelId ?? null,
        tiktokAccessToken: tiktokAccessToken ?? null,
        defaultLanguage,
        currency,
        manualPaymentInstructions,
      })
      .where(eq(settingsTable.id, existing.id))
      .returning();

    res.json(settingsToJson(settings!));
  } catch (err) {
    req.log.error({ err }, "Error updating settings");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
