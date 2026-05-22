-- Crear tabla de diagnósticos KAMAVALÍ
CREATE TABLE IF NOT EXISTS diagnosticos_kamaval (
    id INT PRIMARY KEY AUTO_INCREMENT,

    -- DATOS PERSONALES
    nombre_completo VARCHAR(150) NOT NULL,
    cedula VARCHAR(20) NOT NULL UNIQUE,
    correo_electronico VARCHAR(100) NOT NULL,

    -- RESPUESTAS DEL DIAGNÓSTICO (Preguntas 1-5)
    pregunta_1 INT NOT NULL COMMENT '1, 2 o 3 puntos',
    pregunta_2 INT NOT NULL COMMENT '1, 2 o 3 puntos',
    pregunta_3 INT NOT NULL COMMENT '1, 2 o 3 puntos',
    pregunta_4 INT NOT NULL COMMENT '1, 2 o 3 puntos',
    pregunta_5 INT NOT NULL COMMENT '1, 2 o 3 puntos',

    -- PUNTAJE Y RESULTADO
    puntaje_total INT NOT NULL COMMENT 'Suma total de puntos (0-15)',
    nivel_resultado VARCHAR(50) NOT NULL COMMENT 'Nivel 1, Nivel 2 o Nivel 3',

    -- METADATOS
    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
