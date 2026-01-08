-- Database Export for Jet E-Commerce Project
-- Date: 2026-01-07

-- Structure
DROP TABLE IF EXISTS jet;

CREATE TABLE jet (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    description VARCHAR(1000),
    price DOUBLE,
    image_url VARCHAR(255),
    category VARCHAR(255),
    max_speed VARCHAR(255),
    range VARCHAR(255)
);

-- Data
-- === Ultra-Long Range ===
INSERT INTO jet (name, description, price, image_url, category, max_speed, range) VALUES 
('Bombardier Global 7500', 'The industry flagship. With an impressive range of 7,700 nm and a top speed of Mach 0.925.', 73000000.0, 'https://businessaircraft.bombardier.com/sites/default/files/2019-03/Global7500_Ext_Flying_Sunset_s_0.jpg', 'Ultra-Long Range', 'Mach 0.925', '7,700 nm'),
('Gulfstream G700', 'The G700 delivers the most spacious, innovative, and flexible cabin in the industry.', 75000000.0, 'https://www.gulfstream.com/assets/images/aircraft/g700/favicons/g700-meta-image.jpg', 'Ultra-Long Range', 'Mach 0.925', '7,500 nm'),
('Gulfstream G650ER', 'The G650ER holds the record for the farthest fastest flight in business aviation history.', 66500000.0, 'https://www.gulfstream.com/assets/images/aircraft/g650er/gallery/g650er-exterior-flying-over-mountains.jpg', 'Ultra-Long Range', 'Mach 0.925', '7,500 nm'),
('Dassault Falcon 8X', 'The ultra-long range Falcon 8X features the longest cabin in the Falcon family.', 58000000.0, 'https://www.dassaultfalcon.com/sites/default/files/styles/hero_image/public/2022-06/Falcon-8X-Flying-over-mountains.jpg', 'Ultra-Long Range', 'Mach 0.90', '6,450 nm'),
('Global 6500', 'The Global 6500 aircraft offers an impressive range to connect you with your business partners.', 56000000.0, 'https://businessaircraft.bombardier.com/sites/default/files/2019-05/Global6500_Ext_Flying_Mountains_s.jpg', 'Ultra-Long Range', 'Mach 0.90', '6,600 nm');

-- === Super-Midsize ===
INSERT INTO jet (name, description, price, image_url, category, max_speed, range) VALUES 
('Bombardier Challenger 3500', 'The best-selling super mid-size business jet platform. Now even better.', 26700000.0, 'https://businessaircraft.bombardier.com/sites/default/files/2021-09/Challenger3500_Ext_Flying_Mountains_s.jpg', 'Super-Midsize', 'Mach 0.83', '3,400 nm'),
('Cessna Citation Longitude', 'The Citation Longitude aircraft is the best-in-class super-midsize business jet.', 26000000.0, 'https://cessna.txtav.com/-/media/cessna/images/aircraft/citation/longitude/gallery/citation-longitude-executive-interior.jpg', 'Super-Midsize', '483 ktas', '3,500 nm'),
('Embraer Praetor 600', 'The world’s most disruptive and technologically advanced super-midsize aircraft.', 21000000.0, 'https://executive.embraer.com/global/en/assets/images/praetor-600/header-praetor-600-desktop.jpg', 'Super-Midsize', 'Mach 0.83', '4,018 nm'),
('Gulfstream G280', 'The G280 features a new high-speed wing and an engine that provides outstanding performance.', 25000000.0, 'https://www.gulfstream.com/assets/images/aircraft/g280/gallery/g280-exterior-flying-over-coast.jpg', 'Super-Midsize', 'Mach 0.85', '3,600 nm');

-- === Light Jet ===
INSERT INTO jet (name, description, price, image_url, category, max_speed, range) VALUES 
('Embraer Phenom 300E', 'The best-selling light jet in the world for 12 consecutive years.', 9650000.0, 'https://executive.embraer.com/global/en/assets/images/phenom-300e/header-phenom-300e-desktop.jpg', 'Light Jet', 'Mach 0.80', '2,010 nm'),
('Learjet 75 Liberty', 'The Learjet 75 Liberty delivers superior performance and the smoothest ride.', 9900000.0, 'https://businessaircraft.bombardier.com/sites/default/files/2019-06/Learjet75_Liberty_Ext_Flying_s.jpg', 'Light Jet', 'Mach 0.81', '2,080 nm'),
('Pilatus PC-24', 'The Super Versatile Jet. It combines the practicality of a turboprop with the cabin size of a medium-light jet.', 8900000.0, 'https://www.pilatus-aircraft.com/data/images/content/pc-24/pc-24-header-exterior.jpg', 'Light Jet', '440 ktas', '2,000 nm'),
('Cessna Citation CJ4 Gen2', 'The CJ4 Gen2 jet redefines the light jet travel standard.', 10750000.0, 'https://cessna.txtav.com/-/media/cessna/images/aircraft/citation/cj4-gen2/gallery/cj4-gen2-exterior-flight.jpg', 'Light Jet', '451 ktas', '2,165 nm');

-- === Very Light Jet ===
INSERT INTO jet (name, description, price, image_url, category, max_speed, range) VALUES 
('HondaJet Elite II', 'The HondaJet Elite II is the fastest, farthest flying, highest flying, and most fuel-efficient aircraft.', 6950000.0, 'https://www.hondajet.com/-/media/HondaJet/Images/Gallery/Elite-II/Exterior/HJ_EliteII_Ext_01.jpg', 'Very Light Jet', '422 ktas', '1,547 nm'),
('Cirrus Vision Jet G2+', 'The Vision Jet is the world’s first Single Engine Personal Jet.', 2980000.0, 'https://images.squarespace-cdn.com/content/v1/5c1a766c50a54f67d3e6587c/1626292523297-3X620C6Y594F7F206W0Z/Vision-Jet-G2-Exterior-01.jpg', 'Very Light Jet', '305 ktas', '1,275 nm'),
('Embraer Phenom 100EV', 'The Phenom 100EV features the Prodigy Touch Prodigy Touch flight deck and Pratt & Whitney Canada PW617F1-E engines.', 4950000.0, 'https://executive.embraer.com/global/en/assets/images/phenom-100ev/header-phenom-100ev-desktop.jpg', 'Very Light Jet', 'Mach 0.70', '1,178 nm');

-- === Turboprop ===
INSERT INTO jet (name, description, price, image_url, category, max_speed, range) VALUES 
('Beechcraft King Air 360', 'The King Air 360 turboprop represents the latest upgrade to one of the sky’s most iconic aircraft.', 8000000.0, 'https://beechcraft.txtav.com/-/media/beechcraft/images/aircraft/king-air/360/gallery/king-air-360-exterior-flying.jpg', 'Turboprop', '312 ktas', '1,806 nm'),
('Pilatus PC-12 NGX', 'The PC-12 NGX is the most advanced single-engine turboprop ever made.', 5500000.0, 'https://www.pilatus-aircraft.com/data/images/content/pc-12/pc-12-header-exterior.jpg', 'Turboprop', '290 ktas', '1,803 nm'),
('Daher TBM 960', 'The TBM 960 is the fastest certified single-engine turboprop.', 4800000.0, 'https://www.tbm.aero/wp-content/uploads/2022/04/TBM-960-header.jpg', 'Turboprop', '330 ktas', '1,730 nm');
