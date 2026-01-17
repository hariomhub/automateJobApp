from utils import log

async def login_linkedin(page, email, password):
    log("Logging into LinkedIn...")
    await page.goto("https://www.linkedin.com/login")
    await page.fill("#username", email)
    await page.fill("#password", password)
    await page.click("button[type=submit]")

async def login_naukri(page, email, password):
    log("Logging into Naukri...")
    await page.goto("https://www.naukri.com/nlogin/login")
    await page.fill("input[type=email]", email)
    await page.fill("input[type=password]", password)
    await page.click("button[type=submit]")

async def login_indeed(page, email, password):
    log("Logging into Indeed...")
    await page.goto("https://secure.indeed.com/auth")
    await page.fill("input[type=email]", email)
    await page.click("button[type=submit]")
    await page.fill("input[type=password]", password)
    await page.click("button[type=submit]")
