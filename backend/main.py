from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import scan

app = FastAPI(title="CyberGuardX API")

# Configure CORS
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(scan.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to CyberGuardX API"}

@app.get("/api/health")
def health_check():
    return {"status": "healthy"}
