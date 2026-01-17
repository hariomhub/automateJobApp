from dotenv import load_dotenv
load_dotenv()
import os

AES_KEY = os.getenv("AUTOHIRE_AES_KEY").encode()
AES_IV = os.getenv("AUTOHIRE_AES_IV").encode()

RESUME_URL = os.getenv("AUTOHIRE_RESUME_URL")
MONGO_URI = os.getenv("AUTOHIRE_MONGO_URI")

API_CALLBACK = os.getenv("AUTOHIRE_API_CALLBACK")
