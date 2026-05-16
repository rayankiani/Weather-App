# 🌤️ WeatherLux - Premium Weather Application

A modern, elegant, and feature-rich weather web application built with React for final-year university project evaluation. WeatherLux delivers real-time weather information with a stunning user interface, smooth animations, and advanced features.

![WeatherLux](https://img.shields.io/badge/React-18.2.0-61dafb?style=for-the-badge&logo=react)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-f7df1e?style=for-the-badge&logo=javascript)
![CSS3](https://img.shields.io/badge/CSS3-Glassmorphism-1572b6?style=for-the-badge&logo=css3)

## 📋 Table of Contents

- [Features](#-features)
- [Screenshots](#-screenshots)
- [Technologies Used](#-technologies-used)
- [Installation](#-installation)
- [API Setup](#-api-setup)
- [Project Structure](#-project-structure)
- [Key Components](#-key-components)
- [Design Philosophy](#-design-philosophy)
- [Future Enhancements](#-future-enhancements)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### Core Functionality
- 🔍 **Smart City Search** - Search weather by city name with autocomplete suggestions
- 📍 **Auto-Location Detection** - Automatically detects user's location using Geolocation API
- 🌡️ **Temperature Unit Toggle** - Switch between Celsius and Fahrenheit
- 🌓 **Dark/Light Mode** - Beautiful themes for different lighting conditions
- ⭐ **Favorite Cities** - Save and quickly access your favorite locations
- 🕐 **Recent Searches** - Quick access to recently searched cities

### Weather Information Display
- **Current Weather**
  - Real-time temperature with "feels like" data
  - Weather condition with animated icons
  - High/Low temperature range
  - Location and date/time information

- **Detailed Metrics**
  - 💧 Humidity levels
  - 💨 Wind speed and direction
  - 👁️ Visibility range
  - 🌡️ Atmospheric pressure
  - 🌅 Sunrise time
  - 🌇 Sunset time

- **Forecasts**
  - ⏰ Hourly forecast (next 24 hours with 3-hour intervals)
  - 📅 7-day weather forecast
  - Detailed conditions for each time period

### Advanced Features
- **Dynamic Backgrounds** - Background changes based on weather conditions:
  - ☀️ Clear/Sunny
  - ☁️ Cloudy
  - 🌧️ Rainy
  - ❄️ Snowy
  - 🌙 Night
  - ⛈️ Stormy

- **Beautiful Animations**
  - Loading skeletons with shimmer effects
  - Smooth page transitions
  - Hover effects and micro-interactions
  - Animated weather icons
  - Card lift effects

- **Persistent Storage**
  - Recent searches saved in localStorage
  - Favorite cities persist across sessions
  - Theme preference remembered
  - Temperature unit preference saved

- **Error Handling**
  - Graceful error messages for city not found
  - API error handling
  - Network error detection
  - Retry functionality

## 📸 Screenshots

*Add your screenshots here after running the application*

### Light Mode
- Home screen with current weather
- Detailed weather metrics
- Hourly and 7-day forecasts

### Dark Mode
- Elegant dark theme
- Enhanced visibility
- Dynamic weather backgrounds

## 🛠️ Technologies Used

### Frontend Framework
- **React 18.2.0** - Modern React with Hooks
- **JavaScript ES6+** - Latest JavaScript features

### Styling
- **CSS3** - Advanced CSS with:
  - CSS Variables for theming
  - Flexbox & Grid layouts
  - Glassmorphism effects
  - Smooth animations and transitions
  - Responsive design

### APIs
- **OpenWeatherMap API** - Free weather data API
  - Current weather data
  - 5-day/3-hour forecast
  - Weather icons

### Browser APIs
- **Geolocation API** - User location detection
- **LocalStorage API** - Persistent data storage

### Fonts
- **Outfit** - Modern sans-serif for UI
- **DM Serif Display** - Elegant serif for headings

## 📥 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- OpenWeatherMap API key (free)

### Step-by-Step Guide

1. **Clone or Download the Project**
   ```bash
   # If using Git
   git clone <repository-url>
   cd weather-app
   ```

2. **Install Dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set Up API Key** (See API Setup section below)

4. **Start Development Server**
   ```bash
   npm start
   # or
   yarn start
   ```

5. **Open in Browser**
   - The app will automatically open at `http://localhost:3000`
   - If not, manually navigate to the URL

## 🔑 API Setup

### Getting Your Free API Key

1. **Visit OpenWeatherMap**
   - Go to [https://openweathermap.org/api](https://openweathermap.org/api)

2. **Sign Up**
   - Create a free account
   - Verify your email

3. **Get API Key**
   - Navigate to API Keys section
   - Copy your default API key
   - Note: It may take a few minutes to activate

4. **Configure the Application**
   - Open `src/App.jsx`
   - Find line 10: `const API_KEY = 'YOUR_API_KEY_HERE';`
   - Replace `YOUR_API_KEY_HERE` with your actual API key
   - Save the file

   ```javascript
   // Example:
   const API_KEY = 'abc123xyz789yourkey';
   ```

### API Endpoints Used

- **Current Weather**: `/weather`
- **5-Day Forecast**: `/forecast`

### API Rate Limits (Free Tier)
- 60 calls per minute
- 1,000,000 calls per month
- Sufficient for development and demonstration

## 📁 Project Structure

```
weather-app/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/             # React components
│   │   ├── SearchBar.jsx       # Search functionality
│   │   ├── WeatherCard.jsx     # Main weather display
│   │   ├── WeatherDetails.jsx  # Detailed metrics
│   │   ├── HourlyForecast.jsx  # Hourly forecast
│   │   ├── ForecastCard.jsx    # Daily forecast card
│   │   ├── FavoriteCities.jsx  # Favorites management
│   │   ├── Loader.jsx          # Loading animations
│   │   └── ErrorMessage.jsx    # Error handling
│   ├── styles/                 # CSS stylesheets
│   │   ├── App.css             # Main app styles
│   │   ├── SearchBar.css       # Search bar styles
│   │   ├── WeatherCard.css     # Weather card styles
│   │   ├── WeatherDetails.css  # Details grid styles
│   │   ├── HourlyForecast.css  # Hourly forecast styles
│   │   ├── ForecastCard.css    # Forecast card styles
│   │   ├── FavoriteCities.css  # Favorites styles
│   │   ├── Loader.css          # Loader animations
│   │   └── ErrorMessage.css    # Error message styles
│   ├── utils/
│   │   └── helpers.js          # Utility functions
│   ├── App.jsx                 # Main App component
│   └── index.js                # Entry point
├── package.json                # Dependencies
└── README.md                   # Documentation
```

## 🧩 Key Components

### App.jsx
The main application component that:
- Manages global state (weather data, theme, favorites)
- Handles API calls
- Coordinates all child components
- Implements localStorage persistence

### SearchBar.jsx
Smart search component featuring:
- City name input with validation
- Recent searches dropdown
- Auto-complete suggestions
- Smooth animations

### WeatherCard.jsx
Main weather display showing:
- Current temperature with large display
- Weather condition and description
- High/Low temperatures
- Favorite toggle button
- Animated weather icons

### WeatherDetails.jsx
Grid of detailed weather metrics:
- 6 cards showing humidity, wind, visibility, pressure, sunrise, sunset
- Icon-based visual indicators
- Hover effects and animations

### HourlyForecast.jsx
Horizontal scrolling forecast:
- Next 24 hours of weather
- 3-hour intervals (8 cards)
- Temperature, condition, humidity, wind
- Smooth scroll behavior

### ForecastCard.jsx
7-day forecast cards:
- Daily high/low temperatures
- Weather condition icons
- Humidity and wind data
- Staggered animations

### Loader.jsx
Beautiful loading states:
- Animated weather icon loader
- Skeleton screens for cards
- Shimmer effects
- Smooth transitions

### ErrorMessage.jsx
User-friendly error handling:
- Clear error messages
- Retry button
- Animated display
- Helpful suggestions

## 🎨 Design Philosophy

### Color Palette
- **Primary Accent**: `#FF6B35` (Vibrant Orange)
- **Secondary Accent**: `#4ECDC4` (Turquoise)
- **Light Mode Background**: `#f8f9fa`
- **Dark Mode Background**: `#0f0f1e`

### Typography
- **Headlines**: DM Serif Display (elegant serif)
- **Body Text**: Outfit (modern sans-serif)
- **Font Weights**: 300-800 for hierarchy

### Visual Effects
- **Glassmorphism**: Translucent cards with backdrop blur
- **Gradients**: Smooth color transitions
- **Shadows**: Layered depth perception
- **Animations**: 60fps smooth transitions

### Responsive Design
- Mobile-first approach
- Breakpoints:
  - Desktop: 1200px+
  - Tablet: 768px - 1199px
  - Mobile: < 768px
- Flexible grid layouts
- Touch-friendly interactions

## 🚀 Future Enhancements

### Potential Features
- [ ] Weather maps integration
- [ ] Air quality index
- [ ] UV index display
- [ ] Weather alerts/notifications
- [ ] Multi-language support
- [ ] Weather comparison between cities
- [ ] Historical weather data
- [ ] Weather-based recommendations
- [ ] Share weather on social media
- [ ] Weather widgets for embedding

### Technical Improvements
- [ ] TypeScript migration
- [ ] Unit testing with Jest
- [ ] E2E testing with Cypress
- [ ] Performance optimization
- [ ] PWA capabilities (offline support)
- [ ] Service worker for caching
- [ ] Accessibility improvements (WCAG 2.1)

## 🤝 Contributing

This is a university final-year project, but contributions and suggestions are welcome!

### How to Contribute
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is created for educational purposes as a final-year university project.

## 👨‍💻 Author

**Final Year Project**
- University Project - 2025
- Built with React, JavaScript, and CSS3

## 🙏 Acknowledgments

- **OpenWeatherMap** - Free weather data API
- **Google Fonts** - Outfit & DM Serif Display fonts
- **React Community** - Excellent documentation and resources
- **Anthropic Claude** - Development assistance

## 📞 Support

For questions or issues:
1. Check the troubleshooting section below
2. Review OpenWeatherMap API documentation
3. Check browser console for error messages

## 🔧 Troubleshooting

### Common Issues

**Issue**: Weather data not loading
- **Solution**: Verify API key is correctly set in `App.jsx`
- Check API key is activated (may take 10-30 minutes)
- Ensure internet connection is active

**Issue**: Location not detected
- **Solution**: Allow location permissions in browser
- Manually search for a city if geolocation fails

**Issue**: Styles not applying
- **Solution**: Clear browser cache
- Ensure all CSS files are imported correctly
- Check browser console for missing files

**Issue**: App not starting
- **Solution**: Delete `node_modules` and run `npm install` again
- Check Node.js version (v14+ required)
- Try clearing npm cache: `npm cache clean --force`

## 📊 Browser Support

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ⚠️ Internet Explorer - Not supported

## 🎓 Educational Value

### Learning Outcomes
- React functional components and Hooks
- State management with useState
- Side effects with useEffect
- API integration and async/await
- LocalStorage for data persistence
- Responsive CSS design
- Modern UI/UX principles
- Error handling and user feedback
- Component composition
- Browser APIs (Geolocation)

### Demonstrates Proficiency In
- Modern JavaScript (ES6+)
- React best practices
- CSS architecture
- API consumption
- User experience design
- Performance optimization
- Code organization
- Documentation

---

**Made with ❤️ for Final Year Project Evaluation**

⭐ If you find this project helpful, please star it!
