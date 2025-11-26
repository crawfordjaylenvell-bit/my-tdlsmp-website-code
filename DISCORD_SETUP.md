# 🔐 Discord OAuth Integration Setup Guide

This guide will help you set up Discord OAuth authentication for your TDL SMP website using your existing TDL Tickets Bot.

## 📋 Prerequisites

- Discord Developer Account
- Admin access to TDL SMP Discord server
- TDL Tickets Bot already set up
- Web hosting (GitHub Pages, Netlify, etc.)

## 🛠️ Step 1: Create Discord Application

1. **Go to Discord Developer Portal**
   - Visit [https://discord.com/developers/applications](https://discord.com/developers/applications)
   - Click "New Application"

2. **Configure Application**
   ```
   Name: TDL SMP Website
   Description: Official website authentication for TDL SMP server
   Icon: Upload your server logo (optional)
   ```

3. **Create OAuth2 Redirect URI**
   - Go to "OAuth2" → "Redirects"
   - Add your website URL + `/auth/callback`
   - Examples:
     - GitHub Pages: `https://yourusername.github.io/tdlsmp-website/auth/callback`
     - Custom domain: `https://tdlsmp.com/auth/callback`

4. **Set Scopes**
   - In OAuth2 settings, add these scopes:
     - `identify` (Get user information)
     - `guilds` (Check server membership)

## 🔑 Step 2: Get Your Credentials

From the Discord Developer Portal, copy:
- **Client ID**: Found in "General Information"
- **Client Secret**: Found in "OAuth2" → "Reset Secret"

## 🤖 Step 3: Integrate with TDL Tickets Bot

### Option A: Modify Existing Bot (Recommended)

Add this to your `bot.py`:

```python
from flask import Flask, request, redirect, jsonify
import requests
import jwt
import datetime

app = Flask(__name__)

# Discord OAuth configuration
DISCORD_CLIENT_ID = "YOUR_CLIENT_ID"
DISCORD_CLIENT_SECRET = "YOUR_CLIENT_SECRET"
REDIRECT_URI = "https://yourwebsite.com/auth/callback"
JWT_SECRET = "your-jwt-secret-key"

@app.route('/auth/callback')
def discord_callback():
    code = request.args.get('code')
    
    # Exchange code for access token
    data = {
        'client_id': DISCORD_CLIENT_ID,
        'client_secret': DISCORD_CLIENT_SECRET,
        'grant_type': 'authorization_code',
        'code': code,
        'redirect_uri': REDIRECT_URI,
        'scope': 'identify guilds'
    }
    
    headers = {'Content-Type': 'application/x-www-form-urlencoded'}
    response = requests.post('https://discord.com/api/oauth2/token', data=data, headers=headers)
    access_token = response.json().get('access_token')
    
    # Get user info
    user_response = requests.get('https://discord.com/api/users/@me', 
                                headers={'Authorization': f'Bearer {access_token}'})
    user_data = user_response.json()
    
    # Get user's guilds
    guilds_response = requests.get('https://discord.com/api/users/@me/guilds',
                                  headers={'Authorization': f'Bearer {access_token}'})
    guilds_data = guilds_response.json()
    
    # Check if user is in TDL SMP server
    TDL_SMP_GUILD_ID = "YOUR_TDL_SERVER_ID"
    is_member = any(guild['id'] == TDL_SMP_GUILD_ID for guild in guilds_data)
    
    if is_member and user_data.get('verified'):
        # Create JWT token for website
        token_payload = {
            'user_id': user_data['id'],
            'username': user_data['username'],
            'discriminator': user_data['discriminator'],
            'verified': user_data['verified'],
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
        }
        
        jwt_token = jwt.encode(token_payload, JWT_SECRET, algorithm='HS256')
        
        # Redirect back to website with token
        return redirect(f"https://yourwebsite.com/auth/success?token={jwt_token}")
    else:
        return redirect("https://yourwebsite.com/auth/error?reason=not_member")

if __name__ == '__main__':
    app.run(port=5000)
```

### Option B: Create Separate Auth Service

Create a new file `auth_service.py` with similar functionality.

## 🌐 Step 4: Update Website Configuration

### Update `script.js`

Replace the simulation with real Discord OAuth:

```javascript
// Replace the simulateDiscordAuth function with this:
async function authenticateWithDiscord() {
    const clientId = 'YOUR_DISCORD_CLIENT_ID';
    const redirectUri = encodeURIComponent(window.location.origin + '/auth/callback');
    const scopes = encodeURIComponent('identify guilds');
    
    // Redirect to Discord
    window.location.href = `https://discord.com/api/oauth2/authorize?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=${scopes}`;
}

// Handle callback
if (window.location.pathname === '/auth/callback' || window.location.search.includes('token=')) {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    const error = urlParams.get('error');
    
    if (token) {
        // Store authentication
        localStorage.setItem('tdl_authenticated', 'true');
        localStorage.setItem('tdl_token', token);
        
        // Redirect to home
        window.location.href = '/';
    } else if (error) {
        showNotification('Authentication failed: ' + error, 'error');
        window.location.href = '/#login';
    }
}
```

### Update Discord Button

```javascript
window.initiateDiscordAuth = function() {
    const authStatus = document.getElementById('auth-status');
    const discordLogin = document.querySelector('.discord-login');
    
    // Show loading state
    discordLogin.style.display = 'none';
    authStatus.style.display = 'block';
    
    // Initiate real Discord OAuth
    setTimeout(() => {
        authenticateWithDiscord();
    }, 1000);
};
```

## 🔄 Step 5: Deploy Auth Service

### Using Replit (Free Option)

1. Create a new Replit with Python
2. Upload your auth service code
3. Add Discord token and secrets as environment variables
4. Get the Replit URL and update your redirect URI

### Using Railway/Render

1. Create a new account
2. Deploy your Python Flask app
3. Set environment variables
4. Update redirect URI

### Using VPS

```bash
# Install requirements
pip install flask requests python-dotenv gunicorn

# Create requirements.txt
echo "flask==2.0.1
requests==2.26.0
PyJWT==2.1.0
python-dotenv==0.19.0
gunicorn==20.1.0" > requirements.txt

# Run with Gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## 🔒 Step 6: Security Best Practices

### Environment Variables

Create `.env` file:
```env
DISCORD_CLIENT_ID=your_client_id
DISCORD_CLIENT_SECRET=your_client_secret
REDIRECT_URI=https://yourwebsite.com/auth/callback
JWT_SECRET=your_super_secret_jwt_key
TDL_SMP_GUILD_ID=your_server_id
```

### Rate Limiting

Add rate limiting to prevent abuse:
```python
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

limiter = Limiter(app, key_func=get_remote_address)

@app.route('/auth/callback')
@limiter.limit("5 per minute")
def discord_callback():
    # Your existing code
```

### Token Validation

```javascript
// Add token validation on frontend
function validateToken(token) {
    try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        return payload.exp > Date.now() / 1000;
    } catch {
        return false;
    }
}

// Check token on page load
const token = localStorage.getItem('tdl_token');
if (token && !validateToken(token)) {
    logout();
}
```

## 🧪 Step 7: Testing

### Test Cases

1. **Successful Authentication**
   - User in TDL SMP server
   - Verified Discord account
   - Should redirect to home page

2. **Failed Authentication**
   - User not in server
   - Unverified account
   - Should show error message

3. **Token Expiration**
   - Token expires after 24 hours
   - Should require re-authentication

### Debug Mode

Add debugging to your auth service:
```python
import logging
logging.basicConfig(level=logging.DEBUG)

@app.route('/debug/user')
def debug_user():
    token = request.headers.get('Authorization')
    if token:
        try:
            payload = jwt.decode(token.replace('Bearer ', ''), JWT_SECRET, algorithms=['HS256'])
            return jsonify(payload)
        except:
            return jsonify({'error': 'Invalid token'}), 401
    return jsonify({'error': 'No token provided'}), 401
```

## 📊 Step 8: Monitoring

### Track Authentication Attempts

```python
# Add to your auth service
import sqlite3

def log_auth_attempt(user_id, success, ip_address):
    conn = sqlite3.connect('auth_logs.db')
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO auth_logs (user_id, success, ip_address, timestamp)
        VALUES (?, ?, ?, ?)
    ''', (user_id, success, ip_address, datetime.datetime.now()))
    conn.commit()
    conn.close()
```

## 🚀 Step 9: Going Live

### Production Checklist

- [ ] Discord application approved
- [ ] Auth service deployed
- [ ] Redirect URI configured
- [ ] Environment variables set
- [ ] SSL certificate installed
- [ ] Rate limiting enabled
- [ ] Error handling implemented
- [ ] Logging configured
- [ ] Testing completed

### DNS Configuration

If using custom domain:
```
A Record: auth.yourdomain.com → YOUR_SERVER_IP
CNAME: www.yourdomain.com → yourdomain.com
```

## 🆘 Troubleshooting

### Common Issues

**"Redirect URI mismatch"**
- Check Discord Developer Portal settings
- Ensure exact match including protocol

**"Invalid client"**
- Verify Client ID is correct
- Check Client Secret

**"Access denied"**
- User not in TDL SMP server
- Account not verified

**Bot not responding**
- Check bot is online
- Verify bot has necessary permissions

### Debug Commands

```python
# Test Discord token
python -c "
import requests
response = requests.get('https://discord.com/api/users/@me', 
                       headers={'Authorization': 'Bot YOUR_BOT_TOKEN'})
print(response.json())
"
```

## 📞 Support

For additional help:
- Discord Developer Documentation
- Flask documentation
- Your hosting provider's support
- TDL SMP Discord community

---

## 🎉 Success!

Your TDL SMP website now has secure Discord authentication! Users must be members of your Discord server to access the website, ensuring only legitimate community members can use your services.

**Next Steps:**
- Customize user experience based on Discord roles
- Add server statistics integration
- Implement user profiles
- Add Discord role-based features
