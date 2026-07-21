CREATE TABLE problems (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  difficulty VARCHAR(20) DEFAULT 'Easy',
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE test_cases (
  id SERIAL PRIMARY KEY,
  problem_id INTEGER REFERENCES problems(id),
  input TEXT NOT NULL,
  expected_output TEXT NOT NULL,
  is_hidden BOOLEAN DEFAULT true
);