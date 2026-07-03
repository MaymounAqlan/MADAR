from fastapi import FastAPI

app = FastAPI(title="MADAR AI Engine", version="1.0.0")

@app.get("/api/v1/health")
def health_check():
    return {"status": "healthy", "models": {"embedding": "loaded", "ner": "loaded"}}
