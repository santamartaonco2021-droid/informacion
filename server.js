require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Conexión MySQL
const conexion = mysql.createConnection({
    host: process.env.MYSQLHOST,
    user: process.env.MYSQLUSER,
    password: process.env.MYSQLPASSWORD,
    database: process.env.MYSQLDATABASE,
    port: process.env.MYSQLPORT
});

conexion.connect(err => {
    if (err) console.log("❌ Error MySQL:", err);
    else console.log("✅ Conectado a MySQL");
});

// Guardar diagnóstico
app.post("/api/diagnostico", (req, res) => {
    const { nombre, cedula, correo, q1, q2, q3, q4, q5, total, nivel } = req.body;

    const sql = "INSERT INTO diagnosticos_kamaval (nombre_completo, cedula, correo_electronico, pregunta_1, pregunta_2, pregunta_3, pregunta_4, pregunta_5, puntaje_total, nivel_resultado) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";

    conexion.query(sql, [nombre, cedula, correo, q1, q2, q3, q4, q5, total, nivel], (error) => {
        if (error) {
            res.json({ success: false, error: error.message });
        } else {
            res.json({ success: true, message: "Diagnóstico guardado ✅" });
        }
    });
});

// Obtener diagnósticos de un usuario
app.get("/api/diagnosticos/:cedula", (req, res) => {
    const sql = "SELECT * FROM diagnosticos_kamaval WHERE cedula = ?";

    conexion.query(sql, [req.params.cedula], (error, results) => {
        if (error) {
            res.json({ error: error.message });
        } else {
            res.json(results);
        }
    });
});

// Servir index.html para rutas no API
app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor en puerto ${PORT}`));
