import base64
import logging
from datetime import datetime
from Crypto.Cipher import AES
from config import AES_KEY, AES_IV  # hex strings

logging.basicConfig(filename="bot.log", level=logging.INFO)

# Convert hex → bytes
KEY = bytes.fromhex(AES_KEY.decode())
IV = bytes.fromhex(AES_IV.decode())

def pkcs7_unpad(data):
    pad_len = data[-1]
    return data[:-pad_len]

def aes_decrypt(enc_text: str) -> str:
    try:
        cipher = AES.new(KEY, AES.MODE_CBC, IV)
        decoded = base64.b64decode(enc_text)
        decrypted = cipher.decrypt(decoded)
        unpadded = pkcs7_unpad(decrypted)
        return unpadded.decode("utf-8")
    except Exception as e:
        log(f"Decrypt error: {e}")
        return ""

def log(msg):
    print(msg)
    logging.info(f"{datetime.now()} - {msg}")
