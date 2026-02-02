# HTTPS Setup Guide

## For Production Deployment

### Option 1: Using a Reverse Proxy (Recommended)
Use Nginx or Apache as a reverse proxy with Let's Encrypt SSL certificates.

**Nginx Example:**
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### Option 2: Using Node.js HTTPS Module
For direct HTTPS in Node.js, modify `server.js`:

```javascript
const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('path/to/private-key.pem'),
  cert: fs.readFileSync('path/to/certificate.pem')
};

https.createServer(options, app).listen(443, () => {
  console.log('HTTPS server running on port 443');
});
```

### Option 3: Using Cloud Services
- **Heroku**: Automatic HTTPS
- **Vercel**: Automatic HTTPS
- **Netlify**: Automatic HTTPS
- **AWS**: Use CloudFront or ALB with SSL certificates

## Getting SSL Certificates

### Let's Encrypt (Free)
```bash
sudo apt-get install certbot
sudo certbot certonly --standalone -d yourdomain.com
```

### Environment Variables
Set `NODE_ENV=production` to enable HTTPS redirect in the code.

