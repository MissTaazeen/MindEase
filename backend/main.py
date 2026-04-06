import os
import random
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from transformers import pipeline
from motor.motor_asyncio import AsyncIOMotorClient

# Global variables to hold the ML pipeline and DB client
classifier = None
db_client = None
db = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    global classifier, db_client, db
    print("Loading emotion classification model...")
    # Initialize the sentiment/emotion analysis model
    classifier = pipeline(
        "text-classification",
        model="j-hartmann/emotion-english-distilroberta-base",
        return_all_scores=False
    )
    
    print("Connecting to MongoDB...")
    mongo_url = os.getenv("MONGO_URL", "mongodb://localhost:27017")
    try:
        db_client = AsyncIOMotorClient(mongo_url)
        db = db_client["mindease_db"]
    except Exception as e:
        print(f"Failed to connect to MongoDB: {e}")
        
    yield
    
    # Clean up
    if db_client:
        db_client.close()

app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class AnalyzeRequest(BaseModel):
    message: str
    session_id: str

RESPONSE_TEMPLATES = {
    "anxiety": [
        "It sounds like you're feeling really overwhelmed right now. I'm here to listen.",
        "Anxiety can be so heavy to carry. Take a deep breath, you're in a safe space.",
        "I hear you. It's completely normal to feel anxious about this.",
        "That sounds really stressful. Remember, this feeling will pass.",
        "You're not alone in feeling this way. What's the hardest part of it right now?"
    ],
    "sadness": [
        "I'm so sorry you're feeling this way. Sadness can be really isolating.",
        "It's okay not to be okay. Take all the time you need.",
        "I hear the pain in your words. I'm sitting right here with you.",
        "That must be incredibly difficult. Thank you for sharing it with me.",
        "You're carrying a lot right now. It's perfectly okay to rest."
    ],
    "anger": [
        "It's completely valid to feel angry about this.",
        "I can hear how frustrating this is for you.",
        "Anger is a natural response to situations like this. Let it out, I'm here.",
        "That sounds really infuriating. You have every right to feel this way.",
        "It makes a lot of sense that you're upset. Take your time."
    ],
    "fear": [
        "That sounds really scary. I'm right here with you.",
        "It's normal to feel afraid in situations like this.",
        "I hear that you're scared right now. You are safe here.",
        "Fear can be so paralyzing, but you don't have to face it alone.",
        "I'm here. Let's take it one small step at a time."
    ],
    "joy": [
        "That's wonderful! I'm so glad to hear that.",
        "It's great that you're feeling positive!",
        "Thank you for sharing this bright moment with me.",
        "That sounds like a really beautiful experience.",
        "It's so important to celebrate these good moments!"
    ],
    "surprise": [
        "Wow, that sounds unexpected!",
        "That's really surprising. How are you feeling about it?",
        "Oh wow, I can see why that caught you off guard.",
        "That's quite a twist! What did you do next?",
        "Life really does surprise us sometimes, doesn't it?"
    ],
    "disgust": [
        "That sounds really unpleasant.",
        "I can understand why you'd feel repelled by that.",
        "That seems really tough to deal with.",
        "It makes sense that you feel that way.",
        "I hear you. That does sound yuck."
    ],
    "neutral": [
        "I'm listening. Please go on.",
        "I hear you. Tell me more.",
        "Thank you for sharing that.",
        "I'm here for you.",
        "Got it. What's on your mind next?"
    ]
}

RISK_KEYWORDS = [
    "kill myself", "suicide", "end my life", "want to die", "harm myself",
    "can't go on", "no reason to live", "better off dead", "cutting", "cut myself", "give up"
]

COPING_SUGGESTIONS = {
    "anxiety": ["4-7-8 Breathing", "5-4-3-2-1 Grounding"],
    "sadness": ["Journaling Prompt", "Self-Compassion Exercise"],
    "anger": ["Progressive Muscle Relaxation", "Venting Journal"],
    "fear": ["Box Breathing", "Safe Place Visualization"],
    "joy": ["Gratitude Journal", "Share with a friend"],
    "surprise": ["Deep Breaths", "Grounding Technique"],
    "disgust": ["Mindful Distraction", "Walk Outside"],
    "neutral": ["Body Scan Check-in", "Mindful Moment"]
}

@app.post("/analyze")
async def analyze_message(req: AnalyzeRequest):
    # Detect Risk
    text_lower = req.message.lower()
    risk_detected = any(keyword in text_lower for keyword in RISK_KEYWORDS)
    
    # Emotion Classification
    # classifier returns list of dicts, e.g., [{"label": "anger", "score": 0.99}]
    result = classifier(req.message)[0]
    emotion = result["label"].lower()
    confidence = result["score"]
    
    if confidence < 0.55:
        emotion = "neutral"
        confidence = 1.0 # arbitrary to indicate fallback

    # Select Response
    responses = RESPONSE_TEMPLATES.get(emotion, RESPONSE_TEMPLATES["neutral"])
    ai_response = random.choice(responses)
    
    # Suggestions
    suggestions = COPING_SUGGESTIONS.get(emotion, ["Deep Breathing"])
    
    # If risk is detected, we might optionally override response, but we'll let frontend handle the "warm amber-bordered card" override UI.
    
    response_data = {
        "emotion": emotion,
        "confidence": float(confidence),
        "risk": risk_detected,
        "response": ai_response,
        "suggestions": suggestions
    }
    
    # Store in MongoDB asynchronously if available
    try:
        if db is not None:
            await db["sessions"].insert_one({
                "session_id": req.session_id,
                "user_message": req.message,
                "bot_response": response_data,
            })
    except Exception as e:
        print(f"Error saving to DB: {e}")
        
    return response_data
