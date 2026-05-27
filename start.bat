@echo off
echo Starting Minecraft Bot Server...
:: Lance le serveur en tâche de fond
start node app.js
:: Attend 2 secondes que le serveur soit prêt
timeout /t 2 >nul
:: Ouvre le navigateur
start http://localhost:3000
echo Server is running. Please do not close this window.
pause