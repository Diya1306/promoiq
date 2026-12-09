from fastapi import FastAPI

app = FastAPI(title="PromoIQ AI Service")


@app.get("/health")
def health():
    return {"status": "PromoIQ AI service running"}