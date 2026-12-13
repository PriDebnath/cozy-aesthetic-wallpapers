
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const sharp = require("sharp");

require("dotenv").config();

const ROOT = path.resolve(__dirname, "..");

const INPUT = path.join(ROOT, "wallpapers");

const PREVIEW_OUTPUT = path.join(
  ROOT,
  "assets/images/wallpapers/preview"
);

const ORIGINAL_OUTPUT = path.join(
  ROOT,
  "assets/images/wallpapers/original"
);

const KEY_HEX = process.env.WALLPAPER_KEY_HEX || "";

if (!/^[0-9a-fA-F]{64}$/.test(KEY_HEX)) {
  throw new Error(
    "WALLPAPER_KEY_HEX must contain exactly 64 hexadecimal characters"
  );
}

const KEY = Buffer.from(KEY_HEX, "hex");

async function processWallpapers() {
  if (!fs.existsSync(INPUT)) {
    throw new Error(`Input folder not found: ${INPUT}`);
  }

  fs.mkdirSync(PREVIEW_OUTPUT, { recursive: true });
  fs.mkdirSync(ORIGINAL_OUTPUT, { recursive: true });

  const files = fs.readdirSync(INPUT);

  let processed = 0;

  for (const filename of files) {
    const inputPath = path.join(INPUT, filename);

    if (!fs.statSync(inputPath).isFile()) continue;

    const extension = path.extname(filename).toLowerCase();

    if (![".jpg", ".jpeg", ".png"].includes(extension)) {
      console.log(`Skipped: ${filename}`);
      continue;
    }

    const wallpaperId = path.parse(filename).name;

    const input = fs.readFileSync(inputPath);

    // 1. Generate compressed preview
    const preview = await sharp(input)
      .rotate()
      .resize({
        width: 600,
        height: 1067,
        fit: "inside",
        withoutEnlargement: true,
      })
      .png({
        quality: 40,
        effort: 6,
      })
      .toBuffer();

    fs.writeFileSync(
      path.join(PREVIEW_OUTPUT, `${wallpaperId}.png`),
      preview
    );
 

    // 3. Encrypt WebP using AES-256-GCM
    const iv = crypto.randomBytes(12);

    const cipher = crypto.createCipheriv(
      "aes-256-gcm",
      KEY,
      iv
    );

    const encrypted = Buffer.concat([
      cipher.update(input),
      cipher.final(),
    ]);

    const authTag = cipher.getAuthTag();

    // Format: IV + Auth Tag + Ciphertext
    const output = Buffer.concat([
      iv,
      authTag,
      encrypted,
    ]);

    // Save without any extension
    fs.writeFileSync(
      path.join(ORIGINAL_OUTPUT, wallpaperId),
      output
    );

    // 4. Log sizes
    console.log(`\n${wallpaperId}`);
    console.log(`Original: ${(input.length / 1024).toFixed(2)} KB`);
    console.log(`Preview: ${(preview.length / 1024).toFixed(2)} KB`);
     console.log(`Encrypted: ${(output.length / 1024).toFixed(2)} KB`);

    processed++;
  }

  console.log(`\nSuccessfully processed ${processed} wallpapers!`);
}

processWallpapers().catch((error) => {
  console.error("Processing failed:", error);
  process.exitCode = 1;
});
