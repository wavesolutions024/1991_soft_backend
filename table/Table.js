import { database } from "../db/database.js";

const franchies = `CREATE TABLE IF NOT EXISTS franchies(
id INT AUTO_INCREMENT PRIMARY KEY,
franchies VARCHAR(255) NOT NULL,
address VARCHAR(255) NOT NULL,
username VARCHAR(255) NOT NULL,
password VARCHAR(100) NOT NULL,
role ENUM('Admin') DEFAULT 'Admin',
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;

const clients = `CREATE TABLE IF NOT EXISTS clients(
id INT AUTO_INCREMENT PRIMARY KEY,
franchiesCode INT NOT NULL,
a_id VARCHAR(20),
name VARCHAR(255) NOT NULL,
email VARCHAR(255),
gender ENUM('Male','Female','Other') NOT NULL,
mobileno VARCHAR(10) NOT NULL,
tattooArtist VARCHAR(255) DEFAULT ('Admin') ,
clientType VARCHAR(255),
referallName VARCHAR(255),
address VARCHAR(255) ,
dob VARCHAR(20) ,
paymentType ENUM('Cash','Card','UPI') ,
status ENUM('Active','Deactive') DEFAULT 'Active',
semiVIP BOOLEAN DEFAULT FALSE,
VIP BOOLEAN DEFAULT FALSE,
backDateEntry TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
serviceType VARCHAR(255) DEFAULT NULL,
messageStatus ENUM('Send','Unsend'),
access BOOLEAN DEFAULT FALSE,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
FOREIGN KEY (franchiesCode) REFERENCES franchies(id) ON DELETE CASCADE ON UPDATE CASCADE
)`;

const tattooDetails = `CREATE TABLE IF NOT EXISTS tattoodetails(
id INT AUTO_INCREMENT PRIMARY KEY,
clientId INT NOT NULL,
tattoodetails VARCHAR(255),
inch VARCHAR(255),
price VARCHAR(255),
tattooImage VARCHAR(255),
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 FOREIGN KEY (clientId) REFERENCES clients(id) ON DELETE CASCADE ON UPDATE CASCADE
)`;

const tattooArtists = `CREATE TABLE IF NOT EXISTS tattooArtists (
id INT AUTO_INCREMENT PRIMARY KEY,
artistCode VARCHAR(20) NOT NULL,
franchiesCode INT NOT NULL,
artistName VARCHAR(255) NOT NULL,
artistNumber VARCHAR(20) NOT NULL,
username VARCHAR(255) NOT NULL,
password VARCHAR(255) NOT NULL,
role ENUM('Artist','Sales') DEFAULT 'Artist',
salary INT DEFAULT 0,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
FOREIGN KEY (franchiesCode) REFERENCES franchies(id) ON DELETE CASCADE ON UPDATE CASCADE
)`;

const consentForm = `CREATE TABLE IF NOT EXISTS consent(
id INT AUTO_INCREMENT PRIMARY KEY,
clientId INT NOT NULL,
idProofType ENUM ('Aadhar Card', 'Pan Card', 'Passport') NOT NULL,
idProofNumber VARCHAR(255) NOT NULL,
idProofImage VARCHAR(255),
signature VARCHAR(255),
medicalDesc JSON,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
FOREIGN KEY (clientId) REFERENCES clients(id) ON DELETE CASCADE ON UPDATE CASCADE
)`;

const logs = `CREATE TABLE IF NOT EXISTS logs(
id INT AUTO_INCREMENT PRIMARY KEY,
franchiesCode INT NOT NULL,
user VARCHAR(255) NOT NULL,
service VARCHAR(255) NOT NULL,
action VARCHAR(255) NOT NULL,
tableNames TEXT NOT NULL,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;

const enquiry = `CREATE TABLE IF NOT EXISTS enquiry (
id INT AUTO_INCREMENT PRIMARY KEY,
franchiesCode INT NOT NULL,
name VARCHAR(255) NOT NULL,
mobileNo VARCHAR(20) NOT NULL,
serviceType VARCHAR(100),
enquiryType ENUM('website','landing page', 'Walk in','Google','Instagram') DEFAULT 'Walk in',
budget DECIMAL(10,2) DEFAULT 0.00,
status ENUM('pending','contacted','booked','completed','cancelled') DEFAULT 'pending',
message TEXT,
FOLLOW_UP_1 TEXT,
FOLLOW_UP_2_DATE DATE,
FOLLOW_UP_2 TEXT,
FOLLOW_UP_3_DATE DATE,
FOLLOW_UP_3 TEXT,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
FOREIGN KEY (franchiesCode) REFERENCES franchies(id) ON DELETE CASCADE ON UPDATE CASCADE
)`;

const appointments = `CREATE TABLE IF NOT EXISTS appointments (
id INT AUTO_INCREMENT PRIMARY KEY,
franchiesCode INT NOT NULL,
name VARCHAR(255) NOT NULL,
date DATE NOT NULL,
service VARCHAR(100) ,
time TIME NOT NULL,
contactNumber VARCHAR(20) NOT NULL,
advanceAmount DECIMAL(10,2) DEFAULT 0,
referallName VARCHAR(100) DEFAULT NULL,
visitPlatform VARCHAR(100),
status ENUM('pending','confirmed','completed','cancelled') DEFAULT 'pending',
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
FOREIGN KEY (franchiesCode) REFERENCES franchies(id) ON DELETE CASCADE ON UPDATE CASCADE
)`;

const whatsapp_daily_anyalstics = `CREATE TABLE IF NOT EXISTS whatsapp_daily_analytics (
    id INT AUTO_INCREMENT PRIMARY KEY,

    analytics_date DATE NOT NULL,

    template_name VARCHAR(255) NOT NULL,

    sent INT DEFAULT 0,
    delivered INT DEFAULT 0,
    read_count INT DEFAULT 0,
    failed INT DEFAULT 0,

    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    UNIQUE KEY unique_date_template (
        analytics_date,
        template_name
    ),

    INDEX idx_analytics_date (analytics_date),
    INDEX idx_template_name (template_name)
)`;

const whatsapp_message_logs = `CREATE TABLE IF NOT EXISTS whatsapp_message_logs (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    franchiesCode INT NULL,
    clientName VARCHAR(255) NOT NULL,
    phoneNumber VARCHAR(20) NOT NULL,
    direction ENUM('sent', 'reply') NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(32) NOT NULL DEFAULT 'sent',
    wamid VARCHAR(191) NULL,
    error TEXT NULL,
    timestamp DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_whatsapp_logs_franchise_timestamp (franchiesCode, timestamp),
    INDEX idx_whatsapp_logs_phone_timestamp (phoneNumber, timestamp),
    UNIQUE KEY uq_whatsapp_logs_wamid (wamid)
)`;

const expenses = `CREATE TABLE IF NOT EXISTS expenses (
    id INT AUTO_INCREMENT PRIMARY KEY,
    date DATE NULL,
    franchiesCode INT NOT NULL,
    expenseType VARCHAR(255) NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    description TEXT,
    paymentMethod ENUM('Cash','Card','UPI') NOT NULL,
    recietImage VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (franchiesCode) REFERENCES franchies(id) ON DELETE CASCADE ON UPDATE CASCADE
)`;

const bulkData = `CREATE TABLE IF NOT EXISTS bulkData (
id INT AUTO_INCREMENT PRIMARY KEY,
name VARCHAR(100),
number VARCHAR(20) UNIQUE,
created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)`;

const createTable = async (table, query) => {
  try {
    await database.query(query);

    console.log(`${table} is created successfully`);
  } catch (error) {
    console.log(error);
  }
};

export const createALLtabels = async () => {
  await createTable("franchies", franchies);
  await createTable("clients", clients);
  await createTable("tattoodetails", tattooDetails);
  await createTable("tattooArtists", tattooArtists);
  await createTable("consentForm", consentForm);
  await createTable("logs", logs);
  await createTable("enquiry", enquiry);
  await createTable("appointments", appointments);
  await createTable("whatsapp_daily_analytics", whatsapp_daily_anyalstics);
  await createTable("whatsapp_message_logs", whatsapp_message_logs);
  await createTable("expenses", expenses);
  await createTable("bulkData", bulkData);

};
