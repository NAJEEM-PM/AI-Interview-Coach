from fastapi import FastAPI
import google.generativeai as genai
from dotenv import load_dotenv
import os

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")
app = FastAPI()


@app.get("/")
def home():
    return {"message": "Backend is working"}


@app.get("/questions")
def questions(role: str):

    prompt = f"""
    Generate 5 interview questions for a {role}.
    Return only the questions.
    """

    response = model.generate_content(prompt)

    return {
        "role": role,
        "questions": response.text
    }