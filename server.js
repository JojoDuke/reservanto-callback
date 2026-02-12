const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files (for our success/error pages)
app.use(express.static('public'));

// Callback endpoint - this is what Reservanto will redirect to
app.get('/Callback', (req, res) => {
    const { accepted, token } = req.query;
    
    // Log the callback for debugging
    console.log('Callback received:', {
        accepted,
        token,
        timestamp: new Date().toISOString()
    });

    // Check if merchant accepted or denied
    if (accepted === '1' && token) {
        // Success - merchant granted access
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Access Granted - Reservanto</title>
                <style>
                    * {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                    }
                    body {
                        font-family: 'Segoe UI', Arial, sans-serif;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        min-height: 100vh;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        padding: 20px;
                    }
                    .container {
                        background: white;
                        border-radius: 12px;
                        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                        max-width: 600px;
                        width: 100%;
                        padding: 40px;
                    }
                    .success-icon {
                        width: 80px;
                        height: 80px;
                        margin: 0 auto 20px;
                        background: #4CAF50;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 48px;
                        color: white;
                    }
                    h1 {
                        color: #333;
                        text-align: center;
                        margin-bottom: 20px;
                        font-size: 28px;
                    }
                    p {
                        color: #666;
                        text-align: center;
                        margin-bottom: 30px;
                        line-height: 1.6;
                    }
                    .token-container {
                        background: #f5f5f5;
                        border-radius: 8px;
                        padding: 20px;
                        margin-bottom: 20px;
                    }
                    .token-label {
                        font-size: 12px;
                        color: #888;
                        text-transform: uppercase;
                        letter-spacing: 1px;
                        margin-bottom: 10px;
                    }
                    .token-value {
                        font-family: 'Courier New', monospace;
                        font-size: 16px;
                        color: #333;
                        word-break: break-all;
                        background: white;
                        padding: 15px;
                        border-radius: 6px;
                        border: 2px solid #e0e0e0;
                    }
                    .copy-button {
                        width: 100%;
                        padding: 14px;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        color: white;
                        border: none;
                        border-radius: 6px;
                        font-size: 16px;
                        font-weight: 500;
                        cursor: pointer;
                        transition: transform 0.2s, box-shadow 0.2s;
                    }
                    .copy-button:hover {
                        transform: translateY(-2px);
                        box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
                    }
                    .copy-button:active {
                        transform: translateY(0);
                    }
                    .copied {
                        background: #4CAF50 !important;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="success-icon">✓</div>
                    <h1>Access Granted!</h1>
                    <p>The merchant has successfully authorized access to their Reservanto account. Your Long Time Token (LTT) has been generated.</p>
                    
                    <div class="token-container">
                        <div class="token-label">Long Time Token (LTT)</div>
                        <div class="token-value" id="token">${token}</div>
                    </div>
                    
                    <button class="copy-button" onclick="copyToken()">Copy Token to Clipboard</button>
                </div>

                <script>
                    function copyToken() {
                        const tokenElement = document.getElementById('token');
                        const token = tokenElement.textContent;
                        
                        navigator.clipboard.writeText(token).then(() => {
                            const button = document.querySelector('.copy-button');
                            button.textContent = 'Copied!';
                            button.classList.add('copied');
                            
                            setTimeout(() => {
                                button.textContent = 'Copy Token to Clipboard';
                                button.classList.remove('copied');
                            }, 2000);
                        });
                    }
                </script>
            </body>
            </html>
        `);
    } else {
        // Denied - merchant rejected access
        res.send(`
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Access Denied - Reservanto</title>
                <style>
                    * {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                    }
                    body {
                        font-family: 'Segoe UI', Arial, sans-serif;
                        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        min-height: 100vh;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        padding: 20px;
                    }
                    .container {
                        background: white;
                        border-radius: 12px;
                        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                        max-width: 600px;
                        width: 100%;
                        padding: 40px;
                    }
                    .error-icon {
                        width: 80px;
                        height: 80px;
                        margin: 0 auto 20px;
                        background: #f44336;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 48px;
                        color: white;
                    }
                    h1 {
                        color: #333;
                        text-align: center;
                        margin-bottom: 20px;
                        font-size: 28px;
                    }
                    p {
                        color: #666;
                        text-align: center;
                        line-height: 1.6;
                    }
                </style>
            </head>
            <body>
                <div class="container">
                    <div class="error-icon">✕</div>
                    <h1>Access Denied</h1>
                    <p>The merchant has declined to authorize access to their Reservanto account. No token was generated.</p>
                </div>
            </body>
            </html>
        `);
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Root endpoint
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>Reservanto OAuth Callback Server</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: 'Segoe UI', Arial, sans-serif;
                    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 20px;
                }
                .container {
                    background: white;
                    border-radius: 12px;
                    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
                    max-width: 600px;
                    width: 100%;
                    padding: 40px;
                }
                h1 {
                    color: #333;
                    text-align: center;
                    margin-bottom: 20px;
                    font-size: 28px;
                }
                p {
                    color: #666;
                    text-align: center;
                    line-height: 1.6;
                    margin-bottom: 15px;
                }
                .endpoint {
                    background: #f5f5f5;
                    border-radius: 8px;
                    padding: 15px;
                    margin: 20px 0;
                    font-family: 'Courier New', monospace;
                    font-size: 14px;
                    word-break: break-all;
                }
                .status {
                    text-align: center;
                    color: #4CAF50;
                    font-weight: 500;
                    margin-top: 20px;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Reservanto OAuth Callback Server</h1>
                <p>This server is running and ready to receive OAuth callbacks from Reservanto.</p>
                
                <div class="endpoint">
                    <strong>Callback URL:</strong><br>
                    ${req.protocol}://${req.get('host')}/Callback
                </div>
                
                <p>Provide this callback URL to Reservanto when registering your application.</p>
                
                <div class="status">✓ Server is running</div>
            </div>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════════════╗
║   Reservanto OAuth Callback Server                     ║
╚════════════════════════════════════════════════════════╝

Server running on: http://localhost:${PORT}
Callback endpoint: http://localhost:${PORT}/Callback

Provide this callback URL to Reservanto:
→ http://localhost:${PORT}/Callback

(Replace localhost with your actual domain when deployed)
    `);
});
