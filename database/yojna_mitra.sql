-- ============================================================
-- YOJNA MITRA - database schema + sample data (MySQL 8 / MariaDB 10.4+)
-- Mirrors the data the front-end currently keeps in localStorage:
--   users, session, saved/recent schemes, payments, documents,
--   Aadhaar vault (last 4 digits only), manually added documents,
--   notifications. Demo project: not an official government system.
-- ============================================================

CREATE DATABASE IF NOT EXISTS yojna_mitra
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE yojna_mitra;

SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS notifications, manual_documents, vault_documents, aadhaar_links,
  uploaded_documents, payments, utility_providers, utilities, recent_schemes, saved_schemes,
  scheme_translations, schemes, categories, document_types, languages, users;
SET FOREIGN_KEY_CHECKS = 1;

-- ---------- Languages ----------
CREATE TABLE languages (
  code        VARCHAR(5)  PRIMARY KEY,           -- en, hi, gu
  name        VARCHAR(40) NOT NULL,
  is_rtl      TINYINT(1)  NOT NULL DEFAULT 0
) ENGINE=InnoDB;

-- ---------- Users ----------
-- Store a strong hash (bcrypt/argon2) in password_hash. Never store plain text or base64.
CREATE TABLE users (
  id             BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  full_name      VARCHAR(100) NOT NULL,
  email          VARCHAR(190) NOT NULL UNIQUE,
  mobile         CHAR(10)     NOT NULL,
  password_hash  VARCHAR(255) NOT NULL,
  lang_code      VARCHAR(5)   NOT NULL DEFAULT 'en',
  created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT chk_mobile CHECK (mobile REGEXP '^[6-9][0-9]{9}$'),
  CONSTRAINT fk_user_lang FOREIGN KEY (lang_code) REFERENCES languages(code)
) ENGINE=InnoDB;

-- ---------- Schemes ----------
CREATE TABLE categories (
  id    SMALLINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name  VARCHAR(60) NOT NULL UNIQUE,
  icon  VARCHAR(40) NULL                        -- icon class used by the UI
) ENGINE=InnoDB;

CREATE TABLE schemes (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name          VARCHAR(150) NOT NULL,
  category_id   SMALLINT UNSIGNED NOT NULL,
  audience      ENUM('','farmer','senior','woman','student') NOT NULL DEFAULT '',
  official_url  VARCHAR(255) NOT NULL,
  description   VARCHAR(500) NOT NULL,
  is_verified   TINYINT(1) NOT NULL DEFAULT 0,  -- 1 only after checking the official site
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_scheme_cat (category_id),
  KEY idx_scheme_aud (audience),
  FULLTEXT KEY ft_scheme (name, description),
  CONSTRAINT fk_scheme_cat FOREIGN KEY (category_id) REFERENCES categories(id)
) ENGINE=InnoDB;

CREATE TABLE scheme_translations (
  scheme_id  INT UNSIGNED NOT NULL,
  lang_code  VARCHAR(5)   NOT NULL,
  name       VARCHAR(150) NOT NULL,
  PRIMARY KEY (scheme_id, lang_code),
  CONSTRAINT fk_st_scheme FOREIGN KEY (scheme_id) REFERENCES schemes(id) ON DELETE CASCADE,
  CONSTRAINT fk_st_lang   FOREIGN KEY (lang_code) REFERENCES languages(code)
) ENGINE=InnoDB;

CREATE TABLE saved_schemes (
  user_id    BIGINT UNSIGNED NOT NULL,
  scheme_id  INT UNSIGNED NOT NULL,
  saved_at   TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, scheme_id),
  CONSTRAINT fk_ss_user   FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE,
  CONSTRAINT fk_ss_scheme FOREIGN KEY (scheme_id) REFERENCES schemes(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE recent_schemes (
  user_id    BIGINT UNSIGNED NOT NULL,
  scheme_id  INT UNSIGNED NOT NULL,
  viewed_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id, scheme_id),
  KEY idx_recent (user_id, viewed_at),
  CONSTRAINT fk_rs_user   FOREIGN KEY (user_id)   REFERENCES users(id)   ON DELETE CASCADE,
  CONSTRAINT fk_rs_scheme FOREIGN KEY (scheme_id) REFERENCES schemes(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------- Utility bill payments (demo: no real money moves) ----------
CREATE TABLE utilities (
  id    TINYINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name  ENUM('Electricity','Gas','Water') NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE utility_providers (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  utility_id  TINYINT UNSIGNED NOT NULL,
  name        VARCHAR(120) NOT NULL,
  UNIQUE KEY uq_provider (utility_id, name),
  CONSTRAINT fk_prov_util FOREIGN KEY (utility_id) REFERENCES utilities(id)
) ENGINE=InnoDB;

CREATE TABLE payments (
  id               BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  receipt_no       VARCHAR(20)  NOT NULL UNIQUE,         -- e.g. DEMO12345678
  user_id          BIGINT UNSIGNED NULL,                  -- NULL allowed for guest demo payments
  provider_id      INT UNSIGNED NOT NULL,
  consumer_number  VARCHAR(14)  NOT NULL,
  amount           DECIMAL(10,2) NOT NULL,
  method           ENUM('UPI','Net banking','Card (gateway-hosted page)') NOT NULL,
  status           VARCHAR(60)  NOT NULL DEFAULT 'Demo (not a real payment)',
  paid_at          TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_pay_user (user_id, paid_at),
  CONSTRAINT chk_consumer CHECK (consumer_number REGEXP '^[0-9]{6,14}$'),
  CONSTRAINT chk_amount   CHECK (amount > 0),
  CONSTRAINT fk_pay_user  FOREIGN KEY (user_id)     REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT fk_pay_prov  FOREIGN KEY (provider_id) REFERENCES utility_providers(id)
) ENGINE=InnoDB;

-- ---------- Document Centre (user uploads) ----------
CREATE TABLE document_types (
  id    SMALLINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name  VARCHAR(60) NOT NULL UNIQUE
) ENGINE=InnoDB;

-- Keep the file in object storage / disk and store only its path here.
CREATE TABLE uploaded_documents (
  id               BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id          BIGINT UNSIGNED NOT NULL,
  document_type_id SMALLINT UNSIGNED NOT NULL,
  original_name    VARCHAR(255) NOT NULL,
  storage_path     VARCHAR(500) NOT NULL,
  mime_type        ENUM('application/pdf','image/jpeg','image/png') NOT NULL,
  size_bytes       INT UNSIGNED NOT NULL,
  uploaded_at      TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_doc_user (user_id),
  CONSTRAINT chk_doc_size CHECK (size_bytes <= 2097152),  -- 2 MB
  CONSTRAINT fk_doc_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_doc_type FOREIGN KEY (document_type_id) REFERENCES document_types(id)
) ENGINE=InnoDB;

-- ---------- My Documents: Aadhaar-linked vault ----------
-- Only the LAST 4 digits are stored. Never store the full Aadhaar number or raw OTPs.
CREATE TABLE aadhaar_links (
  id         BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id    BIGINT UNSIGNED NOT NULL UNIQUE,
  last4      CHAR(4) NOT NULL,
  consent_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  fetched_at TIMESTAMP NULL,
  CONSTRAINT chk_last4 CHECK (last4 REGEXP '^[0-9]{4}$'),
  CONSTRAINT fk_al_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE vault_documents (
  id        BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  link_id   BIGINT UNSIGNED NOT NULL,
  doc_key   ENUM('aadhaar','pan','dl','voter','ration','mark') NOT NULL,
  fetched_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE KEY uq_vault (link_id, doc_key),
  CONSTRAINT fk_vd_link FOREIGN KEY (link_id) REFERENCES aadhaar_links(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------- My Documents: documents added by the user ----------
CREATE TABLE manual_documents (
  id            BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id       BIGINT UNSIGNED NOT NULL,
  doc_key       ENUM('m10','m12','deg','pp') NOT NULL,   -- 10th, 12th, degree, passport
  holder_name   VARCHAR(100) NOT NULL,
  doc_number    VARCHAR(30)  NOT NULL,                    -- seat / enrolment / passport no.
  issuer        VARCHAR(100) NULL,                        -- board / university / issued at
  doc_year      SMALLINT NULL,
  date_value    DATE NULL,                                -- DOB or expiry (passport)
  extra         VARCHAR(60) NULL,                         -- result %, degree name, etc.
  file_path     VARCHAR(500) NULL,
  file_mime     ENUM('application/pdf','image/jpeg','image/png') NULL,
  created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  KEY idx_md_user (user_id),
  CONSTRAINT chk_md_number CHECK (doc_number REGEXP '^[A-Za-z0-9/ -]{3,30}$'),
  CONSTRAINT chk_md_year   CHECK (doc_year IS NULL OR doc_year BETWEEN 1900 AND 2099),
  CONSTRAINT fk_md_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ---------- Notifications ----------
CREATE TABLE notifications (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id     BIGINT UNSIGNED NULL,                       -- NULL = broadcast to everyone
  icon        VARCHAR(40) NULL,
  message     VARCHAR(255) NOT NULL,
  created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  is_read     TINYINT(1) NOT NULL DEFAULT 0,
  KEY idx_notif_user (user_id, created_at),
  CONSTRAINT fk_n_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ============================================================
-- SEED DATA (matches the sample data in the front-end)
-- ============================================================
INSERT INTO languages (code, name, is_rtl) VALUES
 ('en','English',0), ('hi','हिन्दी',0), ('gu','ગુજરાતી',0);

INSERT INTO categories (name, icon) VALUES
 ('Education','bi-book'), ('Agriculture','bi-flower1'), ('Women Empowerment','bi-gender-female'),
 ('Health','bi-heart-pulse'), ('Employment','bi-briefcase'), ('Housing','bi-house'),
 ('Business and Entrepreneurship','bi-shop'), ('Senior Citizens','bi-person-heart'),
 ('Financial Assistance','bi-cash-coin'), ('Social Welfare','bi-people');

INSERT INTO schemes (id, name, category_id, audience, official_url, description, is_verified) VALUES
 (1,'PM-KISAN',(SELECT id FROM categories WHERE name='Agriculture'),'farmer','https://pmkisan.gov.in','Income support for farmer families.',0),
 (2,'Ayushman Bharat PM-JAY',(SELECT id FROM categories WHERE name='Health'),'','https://pmjay.gov.in','Health cover for eligible families.',0),
 (3,'National Scholarship Portal',(SELECT id FROM categories WHERE name='Education'),'student','https://scholarships.gov.in','Gateway for central and state scholarships.',0),
 (4,'Sample Senior Citizen Pension',(SELECT id FROM categories WHERE name='Senior Citizens'),'senior','https://www.india.gov.in','Demonstration entry. Replace with a verified scheme.',0),
 (5,'Sample Women Entrepreneur Loan',(SELECT id FROM categories WHERE name='Women Empowerment'),'woman','https://www.india.gov.in','Demonstration entry. Replace with a verified scheme.',0);

INSERT INTO scheme_translations (scheme_id, lang_code, name) VALUES
 (1,'hi','पीएम-किसान'), (1,'gu','પીએમ-કિસાન'),
 (2,'hi','आयुष्मान भारत'), (2,'gu','આયુષ્માન ભારત'),
 (3,'hi','राष्ट्रीय छात्रवृत्ति पोर्टल'), (3,'gu','રાષ્ટ્રીય શિષ્યવૃત્તિ પોર્ટલ'),
 (4,'hi','वरिष्ठ नागरिक पेंशन (नमूना)'), (4,'gu','વરિષ્ઠ નાગરિક પેન્શન (નમૂનો)'),
 (5,'hi','महिला उद्यमी ऋण (नमूना)'), (5,'gu','મહિલા ઉદ્યમી લોન (નમૂનો)');

INSERT INTO utilities (name) VALUES ('Electricity'), ('Gas'), ('Water');
INSERT INTO utility_providers (utility_id, name) VALUES
 ((SELECT id FROM utilities WHERE name='Electricity'),'Sample Electricity Board'),
 ((SELECT id FROM utilities WHERE name='Gas'),'Sample Gas Company'),
 ((SELECT id FROM utilities WHERE name='Water'),'Sample Municipal Water');

INSERT INTO document_types (name) VALUES
 ('Aadhaar Card'),('PAN Card'),('Voter ID'),('Income Certificate'),('Caste Certificate'),
 ('Residence Certificate'),('Bank Passbook'),('Educational Certificates'),('Passport-size Photograph');

INSERT INTO notifications (user_id, icon, message) VALUES
 (NULL,'bi-stars','New scheme added: Sample Women Entrepreneur Loan'),
 (NULL,'bi-folder-check','Reminder: keep your Aadhaar and bank passbook uploaded'),
 (NULL,'bi-megaphone','Announcement: this portal is a demonstration');

-- ============================================================
-- USEFUL QUERIES
-- ============================================================
-- Search schemes by text, category and audience:
--   SELECT s.id, COALESCE(t.name, s.name) AS display_name, c.name AS category, s.is_verified
--   FROM schemes s
--   JOIN categories c ON c.id = s.category_id
--   LEFT JOIN scheme_translations t ON t.scheme_id = s.id AND t.lang_code = 'hi'
--   WHERE (s.audience = 'farmer' OR 'farmer' = '')
--     AND MATCH(s.name, s.description) AGAINST ('income support' IN NATURAL LANGUAGE MODE);
--
-- Payment history for a user:
--   SELECT p.receipt_no, u.name AS utility, p.amount, p.status, p.paid_at
--   FROM payments p
--   JOIN utility_providers pr ON pr.id = p.provider_id
--   JOIN utilities u ON u.id = pr.utility_id
--   WHERE p.user_id = 1 ORDER BY p.paid_at DESC;
