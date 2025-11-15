from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from langdetect import detect
from googletrans import Translator

app = FastAPI()

# Allow frontend access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

translator = Translator()

class ChatMessage(BaseModel):
    message: str

@app.get("/")
def root():
    return {"message": "Upjaoo AI Chatbot Backend Running!"}

@app.post("/chat")
def chat(msg: ChatMessage):
    user_text = msg.message
    lang = detect(user_text)
    
    if lang == "mr":
        reply = "नमस्कार शेतकरी! मी उपजाऊकडून तुमचा स्मार्ट सहाय्यक आहे 🌾"
    elif lang == "hi":
        reply = "नमस्ते किसान! मैं उपजाऊ से आपका स्मार्ट सहायक हूँ 🌿"
    else:
        reply = "Hello Farmer! I’m your Upjaoo Smart Assistant 🌱"

    return {"reply": reply}
