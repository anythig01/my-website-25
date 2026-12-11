# How to Add New Projects to Sahil Panwar's Portfolio

Whenever you finish a new video, reel, or graphic design:

1. **Copy the media file**
   - Put `.mp4` videos in `assets/videos/`
   - Put `.jpg` / `.png` thumbnails or graphics in `assets/images/` (or `assets/thumbs/`)

2. **Add one entry in `data/projects.js`**
   Inside `PROJECTS`, copy this template and fill in your details:

   ```js
   {
     id: "my-new-reel",
     title: "Project Title Here",
     category: "brand-reels", // options: ai-music, brand-reels, real-estate, ai-storytelling, travel-adventure, ai-graphics
     type: "video",           // "video" or "image"
     aspect: "9:16",          // "9:16", "16:9", "4:5", or "1:1"
     duration: "00:30",       // video length or "BRAND KIT" / "CAROUSEL"
     featured: false,         // set true to also show in the top Hero Showreel tabs
     videoSrc: "assets/videos/my-new-reel.mp4",
     thumbSrc: "assets/thumbs/my-new-reel.jpg",
     tools: ["AI Video", "After Effects", "CapCut Pro"],
     badge: "NEW RELEASE",
     summary: "Short 1-2 line description of what you created."
   }
   ```

3. **Preview locally**
   Double-click `start-portfolio.bat` (or run `python -m http.server 8080` inside this folder) and open `http://localhost:8080`.
