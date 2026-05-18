-- expenses Table
CREATE TABLE expenses (
  id BIGSERIAL PRIMARY KEY,
  amount DECIMAL,
  description TEXT,
  expense_date DATE
);

-- profiles Table
CREATE TABLE profiles (
  id BIGSERIAL PRIMARY KEY,
  name TEXT,
  profile_image TEXT
);
