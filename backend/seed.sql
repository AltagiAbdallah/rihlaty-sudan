-- Insert admin user
INSERT INTO users (id, email, password, name, phone, city, role, "createdAt", "updatedAt") 
VALUES (
  gen_random_uuid()::text,
  'admin@rihlaty.com',
  '$2a$10$JcgzklArI5d1EcgEzhmmUu8i06FrGL9NAkQ57jIPcD3VPJABZcmhS',
  'Admin User',
  '+249912345678',
  'Khartoum',
  'ADMIN',
  NOW(),
  NOW()
) ON CONFLICT (email) DO NOTHING;

-- Insert test user  
INSERT INTO users (id, email, password, name, phone, city, role, "createdAt", "updatedAt")
VALUES (
  gen_random_uuid()::text,
  'user@test.com',
  '$2a$10$gzRbUY1A6NHwPN0CxTPHnOsbQSlP/pJ/Eg6dIuet4hUIoxcVIEqAK',
  'Test User',
  '+249123456789',
  'Khartoum',
  'USER',
  NOW(),
  NOW()
) ON CONFLICT (email) DO NOTHING;

SELECT email, role FROM users;
