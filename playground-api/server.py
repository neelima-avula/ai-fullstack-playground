from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow requests from your frontend (adjust port if needed)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

class Numbers(BaseModel):
    number1: int
    number2: int

@app.post("/add-numbers")
def add_numbers(numbers: Numbers):
    result = (numbers.number1 + numbers.number2)*10
    return {"result": result*10}