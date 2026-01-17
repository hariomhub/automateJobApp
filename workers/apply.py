from utils import log
from config import RESUME_URL

async def apply_to_job(browser, job, user):
    try:
        page = await browser.new_page()
        await page.goto(job["url"])
        log(f"Opened job: {job['url']}")

        # Detect Easy Apply
        if not await page.query_selector("button:has-text('Easy Apply')"):
            return {"status": "incomplete", "message": "No Easy Apply"}

        await page.click("button:has-text('Easy Apply')")
        log("Easy Apply started")

        # Fill form
        await page.fill("input[name='name']", user["name"])
        await page.fill("input[name='email']", user["email"])
        await page.fill("input[name='phone']", user["phone"])

        # Upload resume
        file_input = await page.query_selector("input[type=file]")
        if not file_input:
            return {"status": "incomplete", "message": "Resume upload missing"}

        await file_input.set_input_files(RESUME_URL)

        # Submit
        if await page.query_selector("button:has-text('Submit')"):
            await page.click("button:has-text('Submit')")
        else:
            return {"status": "incomplete", "message": "Submit not found"}

        log("Applied successfully")
        return {"status": "applied", "message": "Application submitted"}

    except Exception as e:
        return {"status": "failed", "message": str(e)}
