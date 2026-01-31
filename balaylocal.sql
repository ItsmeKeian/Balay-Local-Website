-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: May 20, 2025 at 04:02 AM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.1.6

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `balaylocal`
--

-- --------------------------------------------------------

--
-- Table structure for table `account`
--

CREATE TABLE `account` (
  `accountid` int(11) NOT NULL,
  `username` varchar(25) NOT NULL,
  `password` varchar(25) NOT NULL,
  `confirmpassword` varchar(25) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `account`
--

INSERT INTO `account` (`accountid`, `username`, `password`, `confirmpassword`) VALUES
(1, 'admin2', 'admin2', 'admin2');

-- --------------------------------------------------------

--
-- Table structure for table `messages`
--

CREATE TABLE `messages` (
  `messageid` int(11) NOT NULL,
  `fullname` varchar(50) NOT NULL,
  `phone` varchar(50) NOT NULL,
  `email` varchar(50) NOT NULL,
  `address` varchar(50) NOT NULL,
  `message` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `orderid` int(11) NOT NULL,
  `fullname` varchar(50) NOT NULL,
  `address` varchar(50) NOT NULL,
  `phone` varchar(25) NOT NULL,
  `email` varchar(50) NOT NULL,
  `item_name` varchar(50) NOT NULL,
  `price` varchar(25) NOT NULL,
  `quantity` varchar(25) NOT NULL,
  `sub_total` varchar(25) NOT NULL,
  `payment` varchar(25) NOT NULL,
  `created_at` varchar(25) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`orderid`, `fullname`, `address`, `phone`, `email`, `item_name`, `price`, `quantity`, `sub_total`, `payment`, `created_at`) VALUES
(19, '1', '2', '37882603', '4', 'Handwoven Abaca Basket', '850.00', '1', '850.00', 'cod', '2025-05-19 14:36:28'),
(20, '1', '2', '37882603', '4', 'Banana Fiber Wallet', '420.00', '1', '420.00', 'cod', '2025-05-19 14:36:28'),
(21, 'keian', 'borongan city', '09537882603', 'keian@gmail.com', 'Barong', '1100.00', '1', '1100.00', 'gcash', '2025-05-20 09:55:13'),
(22, 'keian', 'borongan city', '09537882603', 'keian@gmail.com', 'Coconut Shell Crafts', '510.00', '1', '510.00', 'gcash', '2025-05-20 09:55:15'),
(23, 'keian', 'borongan city', '09537882603', 'keian@gmail.com', 'Organic Honey Jar', '350.00', '1', '350.00', 'gcash', '2025-05-20 09:55:23'),
(24, '1', '2', '3', '4', 'Organic Honey Jar', '350.00', '1', '350.00', 'cod', '2025-05-20 09:56:20'),
(25, '1', '2', '3', '4', 'Hand-painted Pottery Mug', '380.00', '1', '380.00', 'cod', '2025-05-20 09:56:20'),
(26, '2', '2', '2', '2', 'Pastillas de Leche', '100.00', '1', '100.00', 'gcash', '2025-05-20 09:58:10');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `account`
--
ALTER TABLE `account`
  ADD PRIMARY KEY (`accountid`);

--
-- Indexes for table `messages`
--
ALTER TABLE `messages`
  ADD PRIMARY KEY (`messageid`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`orderid`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `account`
--
ALTER TABLE `account`
  MODIFY `accountid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `messages`
--
ALTER TABLE `messages`
  MODIFY `messageid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `orderid` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=27;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
