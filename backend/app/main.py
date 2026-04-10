from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routes import notices, contact

app = FastAPI(title="School API")

# Create DB tables
Base.metadata.create_all(bind=engine)

# CORS configuration (development)
origins = [
    "http://127.0.0.1:3000",
    "http://localhost:3000",
    "http://127.0.0.1:5500",  # VS Code Live Server
    "http://localhost:5500"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes
app.include_router(notices.router, prefix="/api")
app.include_router(contact.router, prefix="/api")


@app.get("/")
def root():
    return {"message": "API running"}
