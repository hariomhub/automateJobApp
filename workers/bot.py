import asyncio, requests
from pymongo import MongoClient
from playwright.async_api import async_playwright

from utils import aes_decrypt, log
from login import login_linkedin, login_naukri, login_indeed
from apply import apply_to_job
from config import MONGO_URI, API_CALLBACK

async def run_bot():
    client = MongoClient(MONGO_URI)
    db = client.autoHire

    jobs = list(db.applyQueue.find().limit(5))

    if not jobs:
        log("No jobs in queue")
        return

    async with async_playwright() as pw:
        browser = await pw.chromium.launch(headless=True)

        for job in jobs:
            try:
                # 1️⃣ Fetch user using clerkUserId (NOT _id)
                user = db.users.find_one({"clerkUserId": job["userId"]})

                if not user:
                    log("User not found for job")
                    continue

                # 2️⃣ Load credentials based on platform
                portal = job["platform"]  # linkedin / naukri / indeed
                cred = user.get("credentials", {}).get(portal, {})

                email_enc = cred.get("email", "")
                pass_enc = cred.get("password", "")

                email = aes_decrypt(email_enc) if email_enc else ""
                password = aes_decrypt(pass_enc) if pass_enc else ""

                if not email or not password:
                    log(f"No credentials found for portal: {portal}")
                    continue

                # 3️⃣ Login
                page = await browser.new_page()

                if portal == "linkedin":
                    await login_linkedin(page, email, password)
                elif portal == "naukri":
                    await login_naukri(page, email, password)
                else:
                    await login_indeed(page, email, password)

                await page.wait_for_timeout(2000)

                # 4️⃣ Apply to job
                result = await apply_to_job(browser, job, user)

                # 5️⃣ Save result locally
                db.applications.insert_one({
                    "jobId": job["_id"],
                    "userId": job["userId"],
                    "status": result["status"],
                    "message": result["message"]
                })

                # Update job status in queue
                db.applyQueue.update_one(
                    {"_id": job["_id"]},
                    {"$set": {"status": result["status"]}}
                )

                # 6️⃣ Notify Next.js backend
                requests.post(API_CALLBACK, json={
                    "jobId": str(job["_id"]),
                    "status": result["status"],
                    "message": result["message"],
                })

                log(f"✓ Result: {result}")

                # 7️⃣ Remove from queue
                db.applyQueue.delete_one({"_id": job["_id"]})

            except Exception as e:
                log(f"❌ Job failed: {e}")

        await browser.close()


if __name__ == "__main__":
    asyncio.run(run_bot())
