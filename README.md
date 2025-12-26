# Decktator

Decktator is a Decky Loader plugin for Steam Deck designed to help manage play time. It allows users to view their play time for the current day and set daily limits directly from the quick access menu.

## Features

- **Time Tracking**: Displays the total time played today.
- **Daily Limits**: Set a daily playtime limit (in minutes).
- **Notifications**: (Planned) Notifications when limits are approached or reached.

## Prerequisites

- [Decky Loader](https://github.com/SteamDeckHomebrew/decky-loader) installed on your Steam Deck.
- [Node.js](https://nodejs.org/) (v16+ recommended) and `pnpm`.
- SSH enabled on your Steam Deck.

## Building

### 1. Clone the Repository
```bash
git clone https://github.com/gutierrezje/decktator.git
cd decktator
```

### 2. Install Dependencies
```bash
pnpm install
```

### 3. Build the Plugin
```bash
pnpm run build
```

This compiles the frontend and packages the plugin into `out/Decktator.zip`.

## Deployment

### 1. Enable SSH on Steam Deck
1. Switch to Desktop Mode on your Deck.
2. Open Konsole and set a password: `passwd`
3. Enable SSH: `sudo systemctl enable sshd --now`
4. Find your Deck's IP: `ip addr` (look for the IP on your network interface)

### 2. Deploy the Plugin
From your development machine, copy the built plugin to your Steam Deck:

```bash
# Copy the zip file
scp out/Decktator.zip deck@<DECK_IP>:/tmp/

# SSH into the Deck
ssh deck@<DECK_IP>

# Install the plugin (on the Steam Deck)
cd /tmp
sudo unzip -o Decktator.zip -d ~/homebrew/plugins/
sudo systemctl restart plugin_loader
```

Replace `<DECK_IP>` with your Steam Deck's IP address (e.g., `192.168.1.50`).

## Usage

1. Press the **Quick Access Button** (3 dots) on your Steam Deck.
2. Navigate to the **Decktator** plugin icon (Clock).
3. View your **Time Played Today**.
4. Adjust the **Daily Limit** slider to your preferred duration.

## License

This project is licensed under the BSD-3-Clause License.
