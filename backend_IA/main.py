from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Address(BaseModel):
    street: str
    city: str

@app.post("/suggest-route")
def suggest_route(address: Address):
    # Simulação de recomendação
    return {"suggested_line": "Linha 3 - Zona Sul"}
