const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Main Root & Auth Bypass
app.all(['/', '/auth', '/login', '/auth/guest'], (req, res) => {
    res.json({
        code: 0,
        status: "success",
        account_id: "10000001",
        session_key: "ver_guest_session_token",
        nickname: "DaewooPlayer",
        region: "SG"
    });
});

// Version & Status
app.get('/version', (req, res) => {
    res.json({
        code: 0,
        is_server_open: true,
        remote_version: "1.64.1",
        force_update: false
    });
});

// Lobby Endpoint
app.all(['/lobby', '/lobby/config'], (req, res) => {
    res.json({
        code: 0,
        status: "success",
        billboard_msg: "Daewoo Tech Private Server | Lone Wolf Mode",
        allowed_modes: [32],
        default_mode: 32,
        is_review_server: false,
        server_url: "https://freefire2021lonewolf.vercel.app/"
    });
});

// Shop Catalog (0 price)
app.get('/shop/catalog', (req, res) => {
    res.json({
        code: 0,
        status: "success",
        catalog: [
            { id: 101, name: "DESERT EAGLE", category: "pistol", price: 0 },
            { id: 102, name: "M1887",        category: "shotgun", price: 0 },
            { id: 103, name: "M1014",        category: "shotgun", price: 0 },
            { id: 104, name: "UMP",          category: "smg",     price: 0 },
            { id: 105, name: "AC80",         category: "marksman",price: 0 },
            { id: 106, name: "WOODPECKER",   category: "marksman",price: 0 },
            { id: 107, name: "SKS",          category: "marksman",price: 0 },
            { id: 108, name: "GLOO WALL",    category: "utility", price: 0 },
            { id: 109, name: "HELMET LVL 2", category: "armor",   price: 0 }
        ]
    });
});

// Shop Buy Bypass
app.all(['/shop/buy', '/store/purchase'], (req, res) => {
    res.json({
        code: 0,
        status: "success",
        message: "Item unlocked"
    });
});

module.exports = app;

