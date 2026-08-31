const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 1. Live & Version Check (Loading screen'dan o'tkazish uchun to'liq payload)
app.all(['/', '/live', '/live/', '/live/version', '/live/*', '/version'], (req, res) => {
    res.json({
        code: 0,
        status: "success",
        is_server_open: true,
        remote_version: "1.64.1",
        force_update: false,
        cdn_url: "https://privateffserver2021.vercel.app/",
        auth_url: "https://privateffserver2021.vercel.app/auth",
        gate_url: "https://privateffserver2021.vercel.app/lobby"
    });
});

// 2. Auth & User Profile
app.all(['/auth', '/login', '/auth/guest', '/auth/*'], (req, res) => {
    res.json({
        code: 0,
        status: "success",
        account_id: "10000001",
        session_key: "ver_guest_session_token",
        nickname: "DaewooPlayer",
        region: "SG"
    });
});

// 3. Lobby Config
app.all(['/lobby', '/lobby/config', '/lobby/*'], (req, res) => {
    res.json({
        code: 0,
        status: "success",
        billboard_msg: "Daewoo Tech Private Server | Lone Wolf Mode",
        allowed_modes: [32],
        default_mode: 32,
        is_review_server: false
    });
});

// 4. Shop Catalog
app.get(['/shop/catalog', '/store/catalog'], (req, res) => {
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

// 5. Wildcard Fallback
app.all('*', (req, res) => {
    res.json({
        code: 0,
        status: "success",
        is_server_open: true,
        account_id: "10000001",
        session_key: "ver_guest_session_token"
    });
});

module.exports = app;
