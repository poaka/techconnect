-- TechConnect Cameroon - Seed Data
-- This file populates the database with initial data

-- Insert Roles
INSERT INTO roles (name) VALUES 
('client'),
('technician'),
('admin');

-- Insert Categories
INSERT INTO categories (name, icon, description) VALUES 
('Plumbing', 'wrench', 'Professional plumbing services including repairs, installations, and maintenance'),
('Electrical', 'zap', 'Electrical work from basic repairs to complete installations'),
('Carpentry', 'hammer', 'Custom carpentry, furniture making, and wood repairs'),
('AC & Refrigeration', 'snowflake', 'Air conditioning and refrigeration services'),
('Painting', 'palette', 'Interior and exterior painting services'),
('Masonry', 'trowel', 'Construction and masonry work'),
('Cleaning', 'broom', 'Professional cleaning services'),
('IT Support', 'computer', 'Computer repair and IT support services');

-- Insert Regions (Cameroon's 10 regions)
INSERT INTO regions (name) VALUES 
('Adamaoua'),
('Centre'),
('East'),
('Far North'),
('Littoral'),
('North'),
('Northwest'),
('West'),
('South'),
('Southwest');

-- Insert Cities
INSERT INTO cities (region_id, name) VALUES 
-- Littoral Region
(5, 'Douala'),
(5, 'Kribi'),
(5, 'Nkongsamba'),
-- Centre Region
(2, 'Yaoundé'),
(2, 'Bafia'),
(2, 'Mbalmayo'),
-- West Region
(8, 'Bafoussam'),
(8, 'Dschang'),
(8, 'Foumban'),
-- Northwest Region
(7, 'Bamenda'),
(7, 'Kumbo'),
-- Southwest Region
(10, 'Buea'),
(10, 'Limbe'),
-- Adamaoua Region
(1, 'Ngaoundéré'),
-- East Region
(3, 'Bertoua'),
-- Far North Region
(4, 'Maroua'),
-- North Region
(6, 'Garoua'),
-- South Region
(9, 'Ebolowa');

-- Note: Users, clients, and technicians will be created through the registration process
-- This ensures proper password hashing and security
