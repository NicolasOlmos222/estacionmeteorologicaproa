-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 24-06-2026 a las 15:32:03
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;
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


START TRANSACTION;

-- 1. Modificación estructural (si no existía la columna)
ALTER TABLE `clima` ADD COLUMN IF NOT EXISTS `luz` INT DEFAULT 0 AFTER `velocidad_viento`;

-- 2. Inserción de los 21 Días (3 semanas completas)
INSERT INTO `dia` (`id`, `temperatura_max`, `temperatura_min`, `sensacion_max`, `sensacion_min`, `humedad_prom`, `fecha`) VALUES
-- Semana 1 (11 al 17 de Mayo)
(1, 24.50, 14.20, 25.10, 13.80, 65.4, '2026-05-11'),
(2, 22.10, 13.00, 22.00, 12.50, 72.1, '2026-05-12'),
(3, 19.80, 11.50, 18.90, 10.20, 85.0, '2026-05-13'),
(4, 21.00, 12.10, 20.50, 11.80, 78.3, '2026-05-14'),
(5, 25.30, 15.00, 26.00, 14.50, 60.2, '2026-05-15'),
(6, 26.80, 16.20, 27.50, 15.90, 58.0, '2026-05-16'),
(7, 23.40, 14.00, 23.00, 13.20, 69.5, '2026-05-17'),
-- Semana 2 (18 al 24 de Mayo)
(8, 20.50, 11.00, 19.80, 10.00, 71.2, '2026-05-18'),
(9, 18.20,  9.50, 17.50,  8.80, 88.5, '2026-05-19'),
(10, 17.00, 8.20, 16.00,  7.50, 91.0, '2026-05-20'),
(11, 21.40, 10.50, 21.00, 10.00, 68.0, '2026-05-21'),
(12, 23.80, 12.00, 24.20, 11.50, 62.4, '2026-05-22'),
(13, 25.00, 13.80, 25.50, 13.00, 59.8, '2026-05-23'),
(14, 22.10, 12.20, 21.80, 11.80, 74.3, '2026-05-24'),
-- Semana 3 (25 al 31 de Mayo)
(15, 19.50, 10.80, 18.90,  9.80, 80.1, '2026-05-25'),
(16, 16.80,  7.50, 15.50,  6.20, 85.6, '2026-05-26'),
(17, 18.00,  8.00, 17.20,  7.10, 76.0, '2026-05-27'),
(18, 20.20,  9.80, 19.80,  9.00, 69.5, '2026-05-28'),
(19, 22.50, 11.50, 22.00, 11.00, 63.2, '2026-05-29'),
(20, 24.10, 13.00, 24.80, 12.50, 57.4, '2026-05-30'),
(21, 23.00, 12.50, 23.20, 12.00, 65.0, '2026-05-31');

-- 3. Inserción de Mediciones Horarias (`clima`)
INSERT INTO `clima` (`temperatura`, `humedad`, `sensacion`, `lluvia`, `lluvia_mm`, `velocidad_viento`, `luz`, `fecha`) VALUES
-- Semana 1
(14.20, 80.00, 13.80, 0,  0.00,  8.50,   0, '2026-05-11 06:00:00'),
(20.10, 65.00, 20.50, 0,  0.00, 12.30, 450, '2026-05-11 12:00:00'),
(24.50, 51.20, 25.10, 0,  0.00, 15.10, 820, '2026-05-11 16:00:00'),
(18.30, 65.40, 18.00, 0,  0.00,  6.20,  50, '2026-05-11 21:00:00'),
(13.00, 85.00, 12.50, 0,  0.00,  5.00,   0, '2026-05-12 06:00:00'),
(18.50, 75.00, 18.00, 1,  2.30, 18.40, 300, '2026-05-12 12:00:00'),
(22.10, 62.00, 22.00, 1,  0.80, 14.00, 510, '2026-05-12 16:00:00'),
(11.50, 92.00, 10.20, 1,  5.40, 22.10,   0, '2026-05-13 06:00:00'),
(15.20, 88.00, 14.00, 1, 12.10, 28.50, 120, '2026-05-13 12:00:00'),
(19.80, 75.00, 18.90, 1,  3.20, 19.00, 230, '2026-05-13 16:00:00'),
-- Semana 2
(9.50,  92.00,  8.80, 1, 15.40, 31.20,   0, '2026-05-19 06:00:00'),
(14.10, 90.00, 13.00, 1, 22.80, 26.50,  80, '2026-05-19 12:00:00'),
(18.20, 83.50, 17.50, 1,  4.20, 18.00, 150, '2026-05-19 17:00:00'),
(12.00, 75.00, 11.50, 0,  0.00,  6.10,   0, '2026-05-22 06:00:00'),
(19.80, 60.00, 20.00, 0,  0.00, 11.40, 520, '2026-05-22 12:00:00'),
(23.80, 52.20, 24.20, 0,  0.00, 13.80, 890, '2026-05-22 16:00:00'),
-- Semana 3
(7.50,  88.00,  6.20, 0,  0.00, 14.50,   0, '2026-05-26 06:00:00'),
(13.20, 84.00, 12.00, 1,  1.50, 21.00, 210, '2026-05-26 13:00:00'),
(16.80, 84.80, 15.50, 0,  0.00, 12.30, 410, '2026-05-26 16:30:00'),
(13.00, 70.00, 12.50, 0,  0.00,  4.80,   0, '2026-05-30 06:00:00'),
(21.00, 58.00, 21.20, 0,  0.00,  9.20, 600, '2026-05-30 12:00:00'),
(24.10, 44.20, 24.80, 0,  0.00, 10.50, 840, '2026-05-30 16:00:00');

-- 4. Inserción de Semanas (`semana`)
INSERT INTO `semana` (`id`, `fecha_inicio`, `fecha_fin`, `creado_en`) VALUES
(1, '2026-05-11', '2026-05-17', '2026-05-17 23:59:59'),
(2, '2026-05-18', '2026-05-24', '2026-05-24 23:59:59'),
(3, '2026-05-25', '2026-05-31', '2026-05-31 23:59:59');

-- 5. Relación entre Semanas y Días (`semana_dias`)
INSERT INTO `semana_dias` (`semana_id`, `dia_id`) VALUES
-- Semana 1
(1, 1),  (1, 2),  (1, 3),  (1, 4),  (1, 5),  (1, 6),  (1, 7),
-- Semana 2
(2, 8),  (2, 9),  (2, 10), (2, 11), (2, 12), (2, 13), (2, 14),
-- Semana 3
(3, 15), (3, 16), (3, 17), (3, 18), (3, 19), (3, 20), (3, 21);

COMMIT;