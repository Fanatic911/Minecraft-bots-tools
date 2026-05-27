# Minecraft Bot Controller

A powerful, web-based control panel to manage multiple Minecraft bots. This project allows you to automate bot tasks, use proxies, and keep bots active on any server.

## Features

* **Multi-Bot Management**: Launch multiple bots with custom names (e.g., Bot1, Bot2, etc.).
* **Secure Mode**: One-second interval connection to prevent network saturation.
* **Infinite Mode**: Auto-reconnect feature to ensure your bots stay online indefinitely.
* **Anti-AFK System**: Advanced movement simulation including jumping, random head rotation, and inventory interaction.
* **Proxy Support**: Easily route each bot through specific proxies to avoid IP bans.
* **Web Dashboard**: Intuitive interface to start/stop bots and monitor logs in real-time.

## Installation

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.

### Quick Setup
1. Download the project files.
2. Place `setup.bat` in the project folder.
3. Run `setup.bat`. This will:
    - Initialize the Node.js project.
    - Install all necessary dependencies (`mineflayer`, `express`, `socket.io`, `proxy-agent`).
    - Create the required `logs.txt` and `proxy.txt` files.
    - Create `start.bat` to launch your server.
    - Automatically delete itself after completion.

## How to Use

1.  **Proxies**: Add your proxy list (IP:PORT) to `proxy.txt` (one per line).
2.  **Launch**: Double-click the generated `start.bat` file.
3.  **Interface**: Open your web browser and go to `http://localhost:3000`.
4.  **Control**: 
    - Enter the Server IP and Port.
    - Set the number of bots.
    - Toggle **Secure Mode**, **Infinite Mode**, or **Anti-AFK** as needed.
    - Click **START** to initialize the bots.

## Technologies Used
* **[Mineflayer](https://github.com/PrismarineJS/mineflayer)**: The core framework for Minecraft bot automation.
* **[Express.js](https://expressjs.com/)**: Backend web server.
* **[Socket.io](https://socket.io/)**: Real-time communication for the dashboard logs.
* **[Proxy-Agent](https://github.com/TooTallNate/node-proxy-agent)**: Proxy support for individual bot connections.

## Disclaimer
*This project is for educational purposes only. Always comply with the Terms of Service of the Minecraft servers you connect to. Unauthorized botting may result in permanent bans.*
