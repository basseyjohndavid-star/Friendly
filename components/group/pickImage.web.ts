const MAX_BASE64 = 780_000; // the server accepts 600 KB of image

/** Lets the person choose a photo and shrinks it for slow connections. Redrawing also drops location data. */
export function pickImage(): Promise<{ image: string; mime: string } | null> {
  return new Promise((resolve, reject) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/jpeg,image/png";
    input.oncancel = () => resolve(null);
    input.onchange = async () => {
      const file = input.files?.[0];
      if (!file) return resolve(null);
      try {
        const bitmap = await createImageBitmap(file);
        for (const side of [1280, 900, 640]) {
          const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(bitmap.width * scale);
          canvas.height = Math.round(bitmap.height * scale);
          canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
          const image = canvas.toDataURL("image/jpeg", 0.75).split(",")[1];
          if (image.length <= MAX_BASE64) return resolve({ image, mime: "image/jpeg" });
        }
        reject(new Error("That image is too large"));
      } catch {
        reject(new Error("Could not read that image"));
      }
    };
    input.click();
  });
}
