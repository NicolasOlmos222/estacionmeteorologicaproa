DROP TABLE IF EXISTS `semana_dias`;
DROP TABLE IF EXISTS `semana`;
DROP TABLE IF EXISTS `dia`;
DROP TABLE IF EXISTS `clima`;

CREATE TABLE `clima` (
  `id` INT(11) NOT NULL AUTO_INCREMENT,
  `temperatura` DECIMAL(4,2) NOT NULL,
  `humedad` DECIMAL(4,2) NOT NULL,
  `sensacion` DECIMAL(4,2) NOT NULL,
  `lluvia` TINYINT(1) NOT NULL,
  `lluvia_mm` DECIMAL(6,2) NOT NULL,
  `velocidad_viento` DECIMAL(5,2) DEFAULT 0.00, -- Solo conservamos la velocidad
  `fecha` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE `dia` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `temperatura_max` DECIMAL(4,2) NOT NULL,
  `temperatura_min` DECIMAL(4,2) NOT NULL,
  `sensacion_max` DECIMAL(4,2) NOT NULL,
  `sensacion_min` DECIMAL(4,2) NOT NULL,
  `humedad_prom` FLOAT NOT NULL,
  `fecha` DATE NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB;

CREATE TABLE `semana` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `fecha_inicio` DATE NOT NULL,
  `fecha_fin` DATE NOT NULL,
  `creado_en` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB;

CREATE TABLE `semana_dias` (
  `semana_id` INT NOT NULL,
  `dia_id` INT NOT NULL,
  PRIMARY KEY (`semana_id`, `dia_id`),
  FOREIGN KEY (`semana_id`) REFERENCES `semana`(`id`) ON DELETE CASCADE,
  FOREIGN KEY (`dia_id`) REFERENCES `dia`(`id`) ON DELETE CASCADE
) ENGINE=InnoDB;

ALTER TABLE `clima` ADD COLUMN `luz` INT DEFAULT 0 AFTER `velocidad_viento`;
'MOCK
-- Días (90 días hacia atrás)
INSERT INTO `dia` (`temperatura_max`, `temperatura_min`, `sensacion_max`, `sensacion_min`, `humedad_prom`, `fecha`)
WITH RECURSIVE seq AS (
    SELECT 0 AS n
    UNION ALL
    SELECT n + 1 FROM seq WHERE n < 89
)
SELECT 
    ROUND(20 + (RAND() * 12), 2),
    ROUND(10 + (RAND() * 8), 2),
    ROUND(20 + (RAND() * 12), 2),
    ROUND(10 + (RAND() * 8), 2),
    ROUND(40 + (RAND() * 50), 2),
    DATE_SUB(CURDATE(), INTERVAL n DAY)
FROM seq;

-- Lecturas de Clima (8 lecturas por día)
INSERT INTO `clima` (`temperatura`, `humedad`, `sensacion`, `lluvia`, `lluvia_mm`, `velocidad_viento`, `luz`, `fecha`)
SELECT 
    LEAST(99.99, GREATEST(-99.99, ROUND(d.temperatura_min + (d.temperatura_max - d.temperatura_min) * (0.5 + 0.5 * SIN((h.hora - 9) * 0.2618)), 2))),
    LEAST(99.99, GREATEST(0.00, ROUND(d.humedad_prom + (RAND() * 20 - 10), 2))),
    LEAST(99.99, GREATEST(-99.99, ROUND(d.temperatura_min + (d.temperatura_max - d.temperatura_min) * (0.5 + 0.5 * SIN((h.hora - 9) * 0.2618)) + (RAND() * 2 - 1), 2))),
    IF(RAND() < 0.2, 1, 0),
    IF(RAND() < 0.2, ROUND(0.5 + (RAND() * 15), 2), 0.00),
    ROUND(2 + (RAND() * 25), 2),
    IF(h.hora BETWEEN 6 AND 19, FLOOR(2000 + (RAND() * 8000)), FLOOR(RAND() * 50)),
    DATE_ADD(CAST(d.fecha AS DATETIME), INTERVAL h.hora HOUR)
FROM `dia` d
CROSS JOIN (
    SELECT 0 AS hora UNION ALL SELECT 3 UNION ALL SELECT 6 UNION ALL SELECT 9
    UNION ALL SELECT 12 UNION ALL SELECT 15 UNION ALL SELECT 18 UNION ALL SELECT 21
) h;

-- Semanas
INSERT INTO `semana` (`fecha_inicio`, `fecha_fin`, `creado_en`)
SELECT 
    LOWER_DATE,
    DATE_ADD(LOWER_DATE, INTERVAL 6 DAY),
    NOW()
FROM (
    SELECT DISTINCT DATE_SUB(fecha, INTERVAL (WEEKDAY(fecha)) DAY) AS LOWER_DATE
    FROM `dia`
) semanas;

-- Relación Semana - Días
INSERT INTO `semana_dias` (`semana_id`, `dia_id`)
SELECT s.id, d.id
FROM `dia` d
JOIN `semana` s ON d.fecha BETWEEN s.fecha_inicio AND s.fecha_fin;'