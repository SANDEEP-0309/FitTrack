-- MySQL dump 10.13  Distrib 8.4.13, for macos27.2 (arm64)
--
-- Host: localhost    Database: fittrack_db
-- ------------------------------------------------------
-- Server version	8.4.13

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Current Database: `fittrack_db`
--

CREATE DATABASE /*!32312 IF NOT EXISTS*/ `fittrack_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `fittrack_db`;

--
-- Table structure for table `body_progress`
--

DROP TABLE IF EXISTS `body_progress`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `body_progress` (
  `progress_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `record_date` date NOT NULL,
  `weight_kg` decimal(5,2) NOT NULL,
  `body_fat_percentage` decimal(5,2) DEFAULT NULL,
  `chest_cm` decimal(5,2) DEFAULT NULL,
  `waist_cm` decimal(5,2) DEFAULT NULL,
  `arms_cm` decimal(5,2) DEFAULT NULL,
  `notes` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`progress_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `body_progress_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `body_progress_chk_1` CHECK ((`weight_kg` > 0)),
  CONSTRAINT `body_progress_chk_2` CHECK ((`body_fat_percentage` between 0 and 100))
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `body_progress`
--

LOCK TABLES `body_progress` WRITE;
/*!40000 ALTER TABLE `body_progress` DISABLE KEYS */;
INSERT INTO `body_progress` VALUES (1,1,'2026-11-01',82.50,24.50,100.00,94.00,34.00,'Starting measurements','2026-11-30 05:23:48'),(2,1,'2026-11-08',81.80,24.00,100.50,93.00,34.20,'Week 1','2026-11-30 05:23:48'),(3,1,'2026-11-15',81.20,23.50,101.00,92.00,34.50,'Week 2','2026-11-30 05:23:48'),(4,1,'2026-11-22',80.60,23.00,101.50,91.00,34.80,'Week 3','2026-11-30 05:23:48'),(5,1,'2026-11-29',80.00,22.50,102.00,90.00,35.00,'Week 4','2026-11-30 05:23:48'),(6,1,'2026-11-30',79.20,21.80,103.00,89.00,35.50,'Updated Week 5 progress','2026-11-30 06:26:50');
/*!40000 ALTER TABLE `body_progress` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `exercises`
--

DROP TABLE IF EXISTS `exercises`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `exercises` (
  `exercise_id` int NOT NULL AUTO_INCREMENT,
  `exercise_name` varchar(100) NOT NULL,
  `muscle_group` varchar(50) NOT NULL,
  `exercise_type` varchar(50) NOT NULL,
  `equipment` varchar(50) DEFAULT NULL,
  `description` text,
  PRIMARY KEY (`exercise_id`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `exercises`
--

LOCK TABLES `exercises` WRITE;
/*!40000 ALTER TABLE `exercises` DISABLE KEYS */;
INSERT INTO `exercises` VALUES (1,'Bench Press','Chest','Strength','Barbell','Flat bench chest press'),(2,'Incline Dumbbell Press','Chest','Strength','Dumbbell','Upper chest exercise'),(3,'Lat Pulldown','Back','Strength','Cable Machine','Targets back muscles'),(4,'Seated Cable Row','Back','Strength','Cable Machine','Middle back exercise'),(5,'Shoulder Press','Shoulders','Strength','Dumbbell','Overhead shoulder press'),(6,'Lateral Raise','Shoulders','Strength','Dumbbell','Side shoulder exercise'),(7,'Bicep Curl','Biceps','Strength','Dumbbell','Arm curl exercise'),(8,'Triceps Pushdown','Triceps','Strength','Cable Machine','Triceps exercise'),(9,'Squat','Legs','Strength','Barbell','Lower body exercise'),(10,'Leg Press','Legs','Strength','Machine','Leg strength exercise'),(11,'Treadmill Walking','Full Body','Cardio','Treadmill','Walking exercise'),(12,'Cycling','Legs','Cardio','Stationary Bike','Cardiovascular exercise');
/*!40000 ALTER TABLE `exercises` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `food_logs`
--

DROP TABLE IF EXISTS `food_logs`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `food_logs` (
  `log_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `food_id` int NOT NULL,
  `quantity_g` decimal(7,2) NOT NULL,
  `meal_type` enum('Breakfast','Lunch','Dinner','Snack') NOT NULL,
  `log_date` date NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`log_id`),
  KEY `user_id` (`user_id`),
  KEY `food_id` (`food_id`),
  CONSTRAINT `food_logs_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `food_logs_ibfk_2` FOREIGN KEY (`food_id`) REFERENCES `foods` (`food_id`),
  CONSTRAINT `food_logs_chk_1` CHECK ((`quantity_g` > 0))
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `food_logs`
--

LOCK TABLES `food_logs` WRITE;
/*!40000 ALTER TABLE `food_logs` DISABLE KEYS */;
INSERT INTO `food_logs` VALUES (1,1,4,100.00,'Breakfast','2026-11-29','2026-11-30 05:18:03'),(2,1,6,30.00,'Breakfast','2026-11-29','2026-11-30 05:18:03'),(3,1,1,200.00,'Lunch','2026-11-29','2026-11-30 05:18:03'),(4,1,2,150.00,'Lunch','2026-11-29','2026-11-30 05:18:03'),(5,1,7,100.00,'Lunch','2026-11-29','2026-11-30 05:18:03'),(6,1,9,100.00,'Snack','2026-11-29','2026-11-30 05:18:03'),(7,1,10,150.00,'Dinner','2026-11-29','2026-11-30 05:18:03'),(9,1,12,300.00,'Lunch','2026-11-30','2026-11-30 22:33:02'),(12,1,15,100.00,'Breakfast','2026-11-30','2026-11-30 23:51:02');
/*!40000 ALTER TABLE `food_logs` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `foods`
--

DROP TABLE IF EXISTS `foods`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `foods` (
  `food_id` int NOT NULL AUTO_INCREMENT,
  `food_name` varchar(100) NOT NULL,
  `serving_size_g` decimal(7,2) NOT NULL,
  `calories` decimal(7,2) NOT NULL,
  `protein_g` decimal(6,2) NOT NULL,
  `carbs_g` decimal(6,2) NOT NULL,
  `fat_g` decimal(6,2) NOT NULL,
  `category` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`food_id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `foods`
--

LOCK TABLES `foods` WRITE;
/*!40000 ALTER TABLE `foods` DISABLE KEYS */;
INSERT INTO `foods` VALUES (1,'Chicken Breast',100.00,165.00,31.00,0.00,3.60,'Protein'),(2,'White Rice',100.00,130.00,2.70,28.00,0.30,'Carbohydrates'),(3,'Boiled Egg',50.00,78.00,6.30,0.60,5.30,'Protein'),(4,'Banana',100.00,89.00,1.10,22.80,0.30,'Fruit'),(5,'Oats',40.00,150.00,5.00,27.00,3.00,'Grains'),(6,'Whey Protein',30.00,120.00,24.00,3.00,1.00,'Supplement'),(7,'Broccoli',100.00,35.00,2.40,7.20,0.40,'Vegetables'),(8,'Almonds',28.00,164.00,6.00,6.00,14.00,'Healthy Fats'),(9,'Greek Yogurt',100.00,59.00,10.00,3.60,0.40,'Dairy'),(10,'Salmon',100.00,208.00,20.00,0.00,13.00,'Protein'),(12,'Grilled Chicken Breast',100.00,165.00,31.00,0.00,3.60,'Protein'),(13,'Boiled Egg',100.00,156.00,13.00,1.10,11.00,'Protein'),(14,'Avacado',100.00,110.00,3.00,20.00,50.00,'Fiber'),(15,'Avacado',100.00,160.00,2.00,8.53,14.66,'Fruit');
/*!40000 ALTER TABLE `foods` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `user_id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(150) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `age` int DEFAULT NULL,
  `height_cm` decimal(5,2) DEFAULT NULL,
  `weight_kg` decimal(5,2) DEFAULT NULL,
  `fitness_goal` varchar(50) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Demo User','demo@example.com','LOGIN_DISABLED',27,175.00,80.00,'Body Recomposition','2026-11-30 05:15:35');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `workout_details`
--

DROP TABLE IF EXISTS `workout_details`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `workout_details` (
  `detail_id` int NOT NULL AUTO_INCREMENT,
  `workout_id` int NOT NULL,
  `exercise_id` int NOT NULL,
  `sets` int DEFAULT NULL,
  `reps` int DEFAULT NULL,
  `weight_kg` decimal(6,2) DEFAULT NULL,
  `duration_minutes` int DEFAULT NULL,
  `notes` text,
  PRIMARY KEY (`detail_id`),
  KEY `workout_id` (`workout_id`),
  KEY `exercise_id` (`exercise_id`),
  CONSTRAINT `workout_details_ibfk_1` FOREIGN KEY (`workout_id`) REFERENCES `workouts` (`workout_id`),
  CONSTRAINT `workout_details_ibfk_2` FOREIGN KEY (`exercise_id`) REFERENCES `exercises` (`exercise_id`),
  CONSTRAINT `workout_details_chk_1` CHECK ((`sets` > 0)),
  CONSTRAINT `workout_details_chk_2` CHECK ((`reps` > 0)),
  CONSTRAINT `workout_details_chk_3` CHECK ((`weight_kg` >= 0)),
  CONSTRAINT `workout_details_chk_4` CHECK ((`duration_minutes` > 0))
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `workout_details`
--

LOCK TABLES `workout_details` WRITE;
/*!40000 ALTER TABLE `workout_details` DISABLE KEYS */;
INSERT INTO `workout_details` VALUES (1,1,1,4,10,60.00,NULL,'Bench Press'),(2,1,2,3,12,20.00,NULL,'Incline Dumbbell Press'),(3,2,3,4,12,45.00,NULL,'Lat Pulldown'),(4,2,4,3,12,40.00,NULL,'Seated Cable Row'),(5,3,9,4,10,70.00,NULL,'Squat'),(6,3,10,4,12,100.00,NULL,'Leg Press');
/*!40000 ALTER TABLE `workout_details` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `workouts`
--

DROP TABLE IF EXISTS `workouts`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `workouts` (
  `workout_id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `workout_name` varchar(100) NOT NULL,
  `workout_date` date NOT NULL,
  `duration_minutes` int NOT NULL,
  `calories_burned` decimal(7,2) DEFAULT NULL,
  `notes` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`workout_id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `workouts_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`),
  CONSTRAINT `workouts_chk_1` CHECK ((`duration_minutes` > 0))
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `workouts`
--

LOCK TABLES `workouts` WRITE;
/*!40000 ALTER TABLE `workouts` DISABLE KEYS */;
INSERT INTO `workouts` VALUES (1,1,'Chest Workout','2026-11-29',60,300.00,'Strength training','2026-11-30 05:20:18'),(2,1,'Back Workout','2026-11-28',55,280.00,'Back and pulling exercises','2026-11-30 05:20:18'),(3,1,'Leg Workout','2026-11-27',70,400.00,'Lower body strength training','2026-11-30 05:20:18'),(5,1,'Shoulder Workout','2026-11-30',50,275.00,'Shoulder press and lateral raises','2026-11-30 07:33:47');
/*!40000 ALTER TABLE `workouts` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-11-30 17:57:49
