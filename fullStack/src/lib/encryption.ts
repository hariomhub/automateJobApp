import crypto from "crypto";

const key = Buffer.from(process.env.ENCRYPTION_KEY!, "hex"); // 32 bytes
const iv  = Buffer.from(process.env.ENCRYPTION_IV!, "hex");  // 16 bytes

export function encrypt(text: string) {
  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
  return Buffer.concat([cipher.update(text, "utf8"), cipher.final()]).toString("base64");
}

export function decrypt(ciphertext: string) {
  const decipher = crypto.createDecipheriv("aes-256-cbc", key, iv);
  return Buffer.concat([decipher.update(Buffer.from(ciphertext, "base64")), decipher.final()]).toString("utf8");
}
