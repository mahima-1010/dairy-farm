/*
SQLyog Community v13.1.1 (64 bit)
MySQL - 8.0.41 : Database - dairy_app
*********************************************************************
*/

/*!40101 SET NAMES utf8 */;

/*!40101 SET SQL_MODE=''*/;

/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
CREATE DATABASE /*!32312 IF NOT EXISTS*/`dairy_app` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `dairy_app`;

/*Table structure for table `addresses` */

DROP TABLE IF EXISTS `addresses`;

CREATE TABLE `addresses` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address_line` text COLLATE utf8mb4_unicode_ci,
  `city` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `state` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pincode` varchar(10) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `addresses_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=18 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/*Data for the table `addresses` */

insert  into `addresses`(`id`,`user_id`,`full_name`,`phone`,`address_line`,`city`,`state`,`pincode`,`created_at`) values 
(1,4,'test',NULL,'123 green street','jaipur','rajasthan','302018','2026-03-02 00:33:31'),
(3,4,'test',NULL,'123 high street','jaipur','rajasthan','302065','2026-03-04 23:30:07'),
(14,5,'newuser',NULL,'12 green street','kota','rajasthan','302014','2026-04-04 21:27:23'),
(15,5,'newuser',NULL,'12 street','jaipur','rajasthan','302012','2026-04-04 21:27:54'),
(17,6,'new',NULL,'1 high street','agra','uttar  pradesh','304025','2026-04-09 16:38:56');

/*Table structure for table `admins` */

DROP TABLE IF EXISTS `admins`;

CREATE TABLE `admins` (
  `id` int NOT NULL AUTO_INCREMENT,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/*Data for the table `admins` */

insert  into `admins`(`id`,`email`,`password`,`created_at`) values 
(1,'admin@rudrashivamdairy.com','admin123','2026-03-10 00:01:45');

/*Table structure for table `cart` */

DROP TABLE IF EXISTS `cart`;

CREATE TABLE `cart` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `product_id` int NOT NULL,
  `quantity` int NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=15 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/*Data for the table `cart` */

/*Table structure for table `order_items` */

DROP TABLE IF EXISTS `order_items`;

CREATE TABLE `order_items` (
  `id` int NOT NULL AUTO_INCREMENT,
  `order_id` int NOT NULL,
  `product_id` int NOT NULL,
  `quantity` int NOT NULL,
  `price` decimal(10,2) NOT NULL,
  PRIMARY KEY (`id`),
  KEY `order_id` (`order_id`),
  CONSTRAINT `order_items_ibfk_1` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/*Data for the table `order_items` */

insert  into `order_items`(`id`,`order_id`,`product_id`,`quantity`,`price`) values 
(1,1,1,2,50.00),
(2,2,1,1,60.00),
(3,3,12,1,420.00),
(4,3,1,2,60.00),
(5,4,7,1,900.00),
(6,5,1,1,60.00),
(7,6,5,1,30.00),
(8,7,1,2,60.00),
(9,8,9,2,350.00);

/*Table structure for table `orders` */

DROP TABLE IF EXISTS `orders`;

CREATE TABLE `orders` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `total_amount` decimal(10,2) NOT NULL,
  `discount` decimal(10,2) DEFAULT '0.00',
  `delivery_charge` decimal(10,2) DEFAULT '0.00',
  `final_amount` decimal(10,2) NOT NULL,
  `status` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT 'Placed',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `payment_method` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `payment_status` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT 'Pending',
  `address_id` int DEFAULT NULL,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `address_line` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `city` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `state` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pincode` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `order_status` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT 'Order Placed',
  `payment_id` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `address_id` (`address_id`),
  CONSTRAINT `orders_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`),
  CONSTRAINT `orders_ibfk_2` FOREIGN KEY (`address_id`) REFERENCES `addresses` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/*Data for the table `orders` */

insert  into `orders`(`id`,`user_id`,`total_amount`,`discount`,`delivery_charge`,`final_amount`,`status`,`created_at`,`payment_method`,`payment_status`,`address_id`,`full_name`,`address_line`,`city`,`state`,`pincode`,`order_status`,`payment_id`) values 
(1,3,100.00,0.00,0.00,100.00,'Placed','2026-02-21 23:47:43',NULL,'Pending',NULL,NULL,NULL,NULL,NULL,NULL,'Shipped',NULL),
(2,3,60.00,0.00,40.00,100.00,'Placed','2026-02-22 00:34:44',NULL,'Pending',NULL,NULL,NULL,NULL,NULL,NULL,'Order Placed',NULL),
(3,4,580.00,0.00,40.00,580.00,'Placed','2026-03-04 23:29:36','COD','Pending',1,'test','123 green street','jaipur','rajasthan','302018','Order Placed',NULL),
(4,4,940.00,0.00,40.00,940.00,'Placed','2026-03-05 00:05:15','COD','Pending',1,'test','123 green street','jaipur','rajasthan','302018','Shipped',NULL),
(5,5,100.00,0.00,40.00,100.00,'Placed','2026-04-05 00:26:48','COD','Pending',14,'newuser','12 green street','kota','rajasthan','302014','Placed',NULL),
(6,5,70.00,0.00,40.00,70.00,'Placed','2026-04-05 00:58:18','UPI','Paid',14,'newuser','12 green street','kota','rajasthan','302014','Placed','demo_1775330904970'),
(7,5,160.00,0.00,40.00,160.00,'Placed','2026-04-06 00:08:31','Card','Paid',15,'newuser','12 street','jaipur','rajasthan','302012','Placed','demo_1775414316937'),
(8,6,740.00,0.00,40.00,740.00,'Placed','2026-04-09 16:39:12','UPI','Paid',17,'new','1 high street','agra','uttar  pradesh','304025','Placed','demo_1775732955329');

/*Table structure for table `products` */

DROP TABLE IF EXISTS `products`;

CREATE TABLE `products` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `category` varchar(100) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `image` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `description` text COLLATE utf8mb4_unicode_ci,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `stock` int DEFAULT '100',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=16 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/*Data for the table `products` */

insert  into `products`(`id`,`name`,`price`,`category`,`image`,`description`,`created_at`,`stock`) values 
(1,'Fresh Cow Milk',60.00,'Milk','cow-milk.avif','Fresh cow milk from our farm','2026-02-22 23:12:07',95),
(2,'Buffalo Milk',70.00,'Milk','buffalo-milk.avif','Rich buffalo milk','2026-02-22 23:12:07',100),
(3,'Organic A2 Milk',90.00,'Milk','a2-milk.avif','Premium organic A2 milk','2026-02-22 23:12:07',100),
(4,'Curd (Dahi)',80.00,'Dairy','curd.jpg','Thick and creamy curd','2026-02-22 23:12:07',100),
(5,'Buttermilk',30.00,'Dairy','buttermilk.jpg','Refreshing traditional buttermilk','2026-02-22 23:12:07',99),
(6,'Flavored Buttermilk',35.00,'Dairy','flavoured-buttermilk.jpg','Flavored refreshing drink','2026-02-22 23:12:07',100),
(7,'Desi Ghee',900.00,'Dairy','ghee.webp','Pure desi ghee','2026-02-22 23:12:07',99),
(8,'White Butter',500.00,'Dairy','butter.avif','Fresh white butter','2026-02-22 23:12:07',100),
(9,'Paneer',350.00,'Dairy','paneer.webp','Soft and fresh paneer','2026-02-22 23:12:07',98),
(10,'Mozzarella Cheese',450.00,'Dairy','mozzarella.jpg','Premium mozzarella cheese','2026-02-22 23:12:07',100),
(11,'Cheddar Cheese',500.00,'Dairy','cheddar.avif','Rich cheddar cheese','2026-02-22 23:12:07',100),
(12,'Processed Cheese',420.00,'Dairy','chees-slice.webp','Processed cheese slices','2026-02-22 23:12:07',99);

/*Table structure for table `users` */

DROP TABLE IF EXISTS `users`;

CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL,
  `mobile` varchar(15) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`),
  UNIQUE KEY `mobile` (`mobile`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

/*Data for the table `users` */

insert  into `users`(`id`,`full_name`,`email`,`mobile`,`password`,`created_at`) values 
(1,'Mahima Test','mahima@test.com','9998887776','$2b$10$RbsX3EG7Y8JcGTb/Lm34BursSvp.L1PRKrpiACoiIShWPqq5xUoDG','2026-01-28 09:06:54'),
(2,'admin','admin@test.com','1234567890','$2b$10$XsfrBqQc87bX.xpegCAUVuno8YzmwBKANiHm1ge7248m2dH5HGaC2','2026-02-04 10:51:21'),
(3,'Mahima Kumawat','mahima@gmail.com','9876543210','$2b$10$uvxyUrnWNGAKT.UUAdsjOuhiRJtz/ZEx1fHPLGjQIoO51kGCdNxje','2026-02-21 23:18:56'),
(4,'test','test@123.com','0987654321','$2b$10$Z//0G/WdPZe6yXwUI5f8eeQVC4uM7FDNoy7hhLiv75187tpUCByjq','2026-03-01 23:04:44'),
(5,'newuser','newuser@gmail.com','34567887654','$2b$10$vCbdm.3nM5FK11tjPPqb2.dFZJ8z0rE6uda9e1JNKhK6Bt.PmZ4J.','2026-04-04 19:28:37'),
(6,'new','new@gmail.com','765434987654','$2b$10$J2E1FLeMPfkM/WlvgVB6GuiRbWB.JwRRZCcgmAoPwiOx4jEG8xBrS','2026-04-09 16:32:40');

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;
