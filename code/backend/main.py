from fastapi import FastAPI
import random
import time

app = FastAPI(title="SafeRoute Navigation API")

OBSTACLES = ["Pothole", "Stairs", "Person", "Vehicle", "Low Branch", "Doorway"]

@app.get("/detect")
async def detect_obstacles():
    # Simulate computer vision object detection
    # In a real app, this would process a video stream via OpenCV
    time.sleep(0.1) # Simulating processing time
    
    found = []
    if random.random() > 0.4:
        found.append({
            "object": random.choice(OBSTACLES),
            "distance": round(random.uniform(0.5, 5.0), 1), # in meters
            "direction": random.choice(["Left", "Right", "Straight", "Above"])
        })
        
    return {
        "timestamp": time.time(),
        "obstacles": found,
        "haptic_feedback": "Pulse" if found else "None"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8008)
