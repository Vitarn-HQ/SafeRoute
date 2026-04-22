# SafeRoute: AI-Powered Navigation for the Visually Impaired
## Abstract

### Overview
Navigating unfamiliar or busy environments remains a significant challenge for the visually impaired. Traditional tools like canes and guide dogs have limitations in detecting dynamic or overhead obstacles. **SafeRoute** is an AI-driven spatial awareness platform that uses Computer Vision to provide real-time audio and haptic feedback, empowering users to navigate safely and independently.

### Problem Statement
Most navigation apps are designed for sighted users and rely heavily on visual maps. For the visually impaired, knowing there is a "pothole 2 meters ahead on the left" is much more valuable than a 2D map route. Existing assistive technologies are often prohibitively expensive or lack real-time dynamic obstacle detection.

### The Solution
SafeRoute provides a lightweight, "eyes-free" navigation experience. By processing camera feeds (simulated via our FastAPI backend), the system identifies obstacles like stairs, vehicles, or people. It then translates this spatial data into high-priority audio cues and haptic pulses. The interface is designed with high contrast and large touch targets, ensuring it remains accessible even for users with partial sight.

### Key Features
1. **Dynamic Obstacle Detection**: Identifies moving and stationary hazards in real-time.
2. **Spatial Audio Cues**: Provides directional feedback (e.g., "Step Up Ahead").
3. **High-Contrast Interface**: Optimized for accessibility and low-vision users.
4. **Haptic Integration**: Simulates pulse-based feedback for immediate warnings.

### Target Audience
- NGOs & Blind Associations
- Smart City Infrastructure Projects
- Accessibility Tech Students (Major Project)
