const mineflayer = require('mineflayer');
const express = require('express');
const fs = require('fs');
const http = require('http');
const { Server } = require('socket.io');
const { ProxyAgent } = require('proxy-agent');
const { EventEmitter } = require('events');

// Augmentation de la limite d'écouteurs pour supporter un grand nombre de bots
EventEmitter.defaultMaxListeners = 20000;

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.json());
app.use(express.static(__dirname));

let bots = new Map();
let botCounter = 1;
let stopFlag = false; // Variable de contrôle pour le bouton STOP

function writeLog(msg, socket, reset = false) {
    if (socket) socket.emit('log', { msg, reset });
    console.log(msg);
    if (reset) fs.writeFileSync('logs.txt', msg + '\n');
    else fs.appendFileSync('logs.txt', msg + '\n');
}

function startAntiAfk(bot) {
    bot.afkInterval = setInterval(() => {
        try {
            bot.setControlState('jump', true);
            bot.setControlState('forward', true);
            bot.look(Math.random() * Math.PI * 2, Math.random() * Math.PI - Math.PI / 2);
            bot.openInventory().then(win => win.close()).catch(() => {});
            setTimeout(() => {
                bot.setControlState('jump', false);
                bot.setControlState('forward', false);
            }, 600);
        } catch (e) {}
    }, 2500);
}

app.post('/action', (req, res) => {
    const { action, ip, port, version, name, count, useProxy, secureMode, infinite, antiAfk } = req.body;

    if (action === 'stop') {
        stopFlag = true; // Empêche toute nouvelle action
        bots.forEach(bot => {
            clearInterval(bot.afkInterval);
            bot.quit();
        });
        bots.clear();
        botCounter = 1;
        writeLog("--- Arrêt complet des bots ---", io, false);
        return res.json({ status: 'stopped' });
    }

    if (action === 'launch') {
        stopFlag = false; // Réinitialisation pour permettre le lancement
        writeLog("--- Lancement session ---", io, true);
        const proxies = fs.existsSync('proxy.txt') ? fs.readFileSync('proxy.txt', 'utf8').split('\n').filter(Boolean) : [];

        const spawnBot = (id) => {
            if (stopFlag) return; // Sécurité : ne rien lancer si stop est actif

            const botName = `${name}${id}`;
            const proxy = (useProxy && proxies.length > 0) ? proxies[id % proxies.length].trim() : null;

            const bot = mineflayer.createBot({
                host: ip, port: parseInt(port), username: botName,
                version: version === "auto" ? false : version,
                agent: proxy ? new ProxyAgent(`http://${proxy}`) : null,
                skipValidation: secureMode
            });

            bot.on('spawn', () => {
                writeLog(`[${botName}] Connecté`, io);
                if (antiAfk) startAntiAfk(bot);
            });

            bot.on('kicked', () => {
                clearInterval(bot.afkInterval);
                bot.quit();
                // Si infini est actif et qu'on n'a pas appuyé sur STOP, on relance
                if (infinite && !stopFlag) setTimeout(() => spawnBot(id), 5000);
            });

            bot.on('error', (err) => {
                bot.quit();
            });

            bots.set(botName, bot);
        };

        // Lancement des bots avec délai pour éviter le crash serveur
        for (let i = 0; i < count; i++) {
            const delay = secureMode ? (i * 1000) : (i * 100);
            setTimeout(() => {
                if (!stopFlag) spawnBot(botCounter++);
            }, delay);
        }
        res.json({ status: 'started' });
    }
});

server.listen(3000, () => console.log('Serveur actif sur http://localhost:3000'));