// Sends a form to /api/enquiry. "fallback" means no delivery service is set up yet (or files cannot be sent),
// so the form offers a pre-filled email instead of claiming the enquiry was received.
export type SubmitResult = { status: "sent" } | { status: "fallback" } | { status: "error"; message: string };

// Phone photos are often several MB. Shrink them so they fit within the upload limit.
async function shrink(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size < 500_000) return file;
  try {
    const img = await createImageBitmap(file);
    const scale = Math.min(1, 1600 / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    canvas.getContext("2d")!.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", 0.8));
    return blob && blob.size < file.size ? new File([blob], file.name.replace(/\.\w+$/, ".jpg"), { type: "image/jpeg" }) : file;
  } catch {
    return file;
  }
}

export async function submitForm(kind: "quote" | "commercial", data: FormData): Promise<SubmitResult> {
  data.set("form", kind);
  const files = data.getAll("files").filter((f): f is File => typeof f !== "string" && f.size > 0);
  data.delete("files");
  for (const f of files) data.append("files", await shrink(f));
  try {
    const res = await fetch("/api/enquiry", { method: "POST", body: data });
    if (res.ok) return { status: "sent" };
    if (res.status === 503) return { status: "fallback" };
    const body = await res.json().catch(() => null);
    return { status: "error", message: body?.error || "Something went wrong sending that. Please try again or call us." };
  } catch {
    return { status: "error", message: "Something went wrong sending that. Please try again or call us." };
  }
}
