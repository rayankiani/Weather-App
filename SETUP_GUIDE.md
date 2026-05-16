# 🚀 Complete Setup Guide - WeatherLux

This guide will walk you through setting up the WeatherLux weather application from scratch.

## 📋 Prerequisites Checklist

Before you begin, ensure you have:
- [ ] Computer with Windows, macOS, or Linux
- [ ] Internet connection
- [ ] Web browser (Chrome, Firefox, Safari, or Edge)
- [ ] Text editor (VS Code recommended)

## Step 1: Install Node.js

### Windows
1. Visit [nodejs.org](https://nodejs.org/)
2. Download the LTS (Long Term Support) version
3. Run the installer
4. Accept the license agreement
5. Click "Next" through the installation
6. Restart your computer after installation

### macOS
```bash
# Using Homebrew (recommended)
brew install node

# Or download from nodejs.org
```

### Linux (Ubuntu/Debian)
```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Verify Installation
```bash
node --version
npm --version
```
You should see version numbers (e.g., v18.x.x and 9.x.x)

## Step 2: Download the Project

### Option A: Using Git
```bash
git clone <repository-url>
cd weather-app
```

### Option B: Download ZIP
1. Download the project ZIP file
2. Extract to a folder
3. Open terminal/command prompt in that folder

## Step 3: Install Project Dependencies

```bash
# Navigate to project folder
cd weather-app

# Install all dependencies
npm install
```

This will install:
- React
- React DOM
- React Scripts
- And all other required packages

**Wait for installation to complete** (may take 2-5 minutes)

## Step 4: Get OpenWeatherMap API Key

### Create Free Account
1. Go to [https://openweathermap.org/](https://openweathermap.org/)
2. Click "Sign In" → "Create an Account"
3. Fill in:
   - Username
   - Email
   - Password
4. Verify your email address

### Get API Key
1. Log in to your account
2. Click on your username → "My API Keys"
3. You'll see a default API key or create a new one
4. **Copy this key** (looks like: `abc123def456ghi789jkl012mno345pq`)

### Important Notes
- ⏰ **Activation Time**: New API keys take 10-30 minutes to activate
- 🆓 **Free Tier**: 60 calls/minute, 1,000,000 calls/month
- 📧 **Email Verification**: Required for API access

## Step 5: Configure API Key

1. **Open the project in your text editor**
   ```bash
   # If using VS Code
   code .
   ```

2. **Navigate to**: `src/App.jsx`

3. **Find line 10**:
   ```javascript
   const API_KEY = 'YOUR_API_KEY_HERE';
   ```

4. **Replace with your actual API key**:
   ```javascript
   const API_KEY = 'abc123def456ghi789jkl012mno345pq';
   ```

5. **Save the file** (Ctrl+S or Cmd+S)

## Step 6: Start the Development Server

```bash
npm start
```

### What Happens Next
- The development server starts
- Your default browser opens automatically
- The app loads at `http://localhost:3000`
- Any code changes auto-reload the page

### If Browser Doesn't Open
Manually navigate to: `http://localhost:3000`

## Step 7: Test the Application

### First-Time Setup
1. **Allow Location Permission**
   - Click "Allow" when browser asks for location
   - Or click "Block" and manually search for a city

2. **Search for a City**
   - Type a city name in the search bar
   - Press Enter or click "Search"

3. **View Weather Data**
   - Current weather appears
   - Scroll down for hourly and 7-day forecasts
   - Check detailed weather metrics

### Test All Features
- [ ] Switch between Celsius and Fahrenheit
- [ ] Toggle dark/light mode
- [ ] Add cities to favorites
- [ ] Search recent cities
- [ ] View hourly forecast
- [ ] Check 7-day forecast
- [ ] Test error handling (search invalid city)

## 🔧 Troubleshooting

### Problem: "npm: command not found"
**Solution**: Node.js not installed correctly
- Reinstall Node.js
- Restart terminal/computer
- Verify with `node --version`

### Problem: API key not working
**Solution**: 
- Wait 15-30 minutes for activation
- Check email verification
- Regenerate API key if needed
- Ensure no extra spaces in API_KEY

### Problem: "Module not found" errors
**Solution**:
```bash
# Delete node_modules and reinstall
rm -rf node_modules
npm install
```

### Problem: Port 3000 already in use
**Solution**:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F

# macOS/Linux
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm start
```

### Problem: White screen or blank page
**Solution**:
- Check browser console for errors (F12)
- Verify API key is set correctly
- Clear browser cache (Ctrl+Shift+Delete)
- Try incognito/private mode

### Problem: Weather data not loading
**Solution**:
1. Check internet connection
2. Verify API key is active
3. Check browser console for error messages
4. Test API key at: `https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_KEY`

## 🎨 Customization Options

### Change Color Scheme
Edit `src/styles/App.css`:
```css
:root {
  --accent-primary: #FF6B35;  /* Change this */
  --accent-secondary: #4ECDC4; /* And this */
}
```

### Change Default City
Edit `src/App.jsx` line 49:
```javascript
fetchWeatherByCity('London'); // Change 'London' to your city
```

### Modify Temperature Unit Default
Edit `src/App.jsx` line 16:
```javascript
const [tempUnit, setTempUnit] = useState('celsius'); // or 'fahrenheit'
```

## 📱 Testing on Mobile Devices

### Using Browser DevTools
1. Press F12 (Developer Tools)
2. Click device icon (Toggle device toolbar)
3. Select a mobile device
4. Test responsive design

### On Actual Mobile Device
1. Find your computer's IP address:
   ```bash
   # Windows
   ipconfig
   
   # macOS/Linux
   ifconfig | grep inet
   ```

2. Start the app:
   ```bash
   npm start
   ```

3. On mobile, navigate to:
   ```
   http://YOUR_IP_ADDRESS:3000
   ```
   Example: `http://192.168.1.100:3000`

4. Ensure both devices are on the same WiFi network

## 🏗️ Building for Production

When ready to deploy:

```bash
# Create optimized production build
npm run build
```

This creates a `build` folder with:
- Minified JavaScript
- Optimized CSS
- Compressed assets
- Ready for deployment

### Deploy to Hosting
- **Netlify**: Drag and drop `build` folder
- **Vercel**: Connect GitHub repo
- **GitHub Pages**: Configure in settings

## 📊 Performance Tips

### Development Mode
- Hot reload enabled (changes reflect immediately)
- Larger file sizes (unoptimized)
- Detailed error messages
- Source maps for debugging

### Production Mode
- Optimized and minified code
- Smaller file sizes (faster loading)
- No source maps
- Better performance

## 🔒 Security Best Practices

### API Key Security
- ❌ **Never commit API keys to Git**
- ✅ Use environment variables for production
- ✅ Add `.env` to `.gitignore`
- ✅ Rotate keys if accidentally exposed

### Creating .env File (Optional)
1. Create `.env` in project root
2. Add:
   ```
   REACT_APP_WEATHER_API_KEY=your_api_key_here
   ```
3. Update `App.jsx`:
   ```javascript
   const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
   ```
4. Restart development server

## 🎓 Learning Resources

### React
- [Official React Docs](https://react.dev/)
- [React Hooks Guide](https://react.dev/reference/react)

### OpenWeatherMap API
- [API Documentation](https://openweathermap.org/api)
- [API Response Examples](https://openweathermap.org/current)

### CSS & Design
- [MDN CSS Reference](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [CSS Tricks](https://css-tricks.com/)

## 💡 Next Steps

After setup, explore:
1. Review code comments to understand functionality
2. Modify styles to match your preferences
3. Add new features from the Future Enhancements list
4. Practice deploying to hosting platforms
5. Share with friends and get feedback

## 📞 Getting Help

If you encounter issues:
1. Check error message in browser console (F12)
2. Review this setup guide thoroughly
3. Check OpenWeatherMap API status
4. Verify all files are saved
5. Try restarting the development server

## ✅ Setup Complete Checklist

- [ ] Node.js installed and verified
- [ ] Project downloaded/cloned
- [ ] Dependencies installed (`npm install`)
- [ ] OpenWeatherMap account created
- [ ] API key obtained and configured
- [ ] Development server started (`npm start`)
- [ ] Application loads in browser
- [ ] Weather data displays correctly
- [ ] All features tested and working

---

**Congratulations! 🎉 Your WeatherLux application is ready!**

Now you can demo your project, customize it further, or deploy it for production use.

Happy coding! ☀️🌧️❄️
