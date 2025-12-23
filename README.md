# Live Weather Dashboard (MERN)

A portfolio-ready Live Weather Dashboard using the MERN stack with geolocation, city search, caching, and user preferences.

## Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, Recharts, Context API
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Mongoose)
- **State Management**: React Context
- **Styling**: Tailwind CSS (Dark Mode enabled)

## Features
- 📍 **Geolocation**: Auto-detects location on first load.
- 🔍 **City Search**: Instant search with error handling.
- 🌡️ **Live Weather**: Current conditions, temperature, humidity, wind.
- 📅 **Forecast**: 5-day daily forecast.
- 📈 **Charts**: 24-hour temperature trend visualization.
- 🌗 **Dark Mode**: Persisted user preference.
- ⚙️ **Preferences**: Temperature unit (°C/°F) and theme saved to database.
- 🚀 **Caching**: Weather data cached in MongoDB (TTL 15 mins) to save API calls.
- 💡 **Weather Tips**: Dynamic tips based on conditions.

## Setup

### Prerequisites
- Node.js (v14+)
- MongoDB (Running locally or Atlas URI)
- OpenWeatherMap API Key

### Installation

1. **Clone the repository** (if applicable)

2. **Setup Backend**
   ```bash
   cd server
   npm install
   # Create .env file with:
   # PORT=5000
   # MONGO_URI=mongodb://localhost:27017/weather_dashboard
   # OPENWEATHER_API_KEY=your_api_key
   npm start
   ```

3. **Setup Frontend**
   ```bash
   cd client
   npm install
   npm run dev
   ```

4. **Access App**
   Open http://localhost:5173

## API Architecture
- `GET /api/weather/city/:city` - Get weather for a city
- `GET /api/weather/coords?lat=x&lon=y` - Get weather for coordinates
- `GET /api/preferences` - Get user preferences (requires `x-user-id` header)
- `PUT /api/preferences` - Update preferences

## License
MIT
