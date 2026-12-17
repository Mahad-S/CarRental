INSERT INTO categories (name)
SELECT 'Economy'
WHERE NOT EXISTS (
    SELECT 1 FROM categories WHERE name = 'Economy'
);

INSERT INTO categories (name)
SELECT 'SUV'
WHERE NOT EXISTS (
    SELECT 1 FROM categories WHERE name = 'SUV'
);

INSERT INTO categories (name)
SELECT 'Electric'
WHERE NOT EXISTS (
    SELECT 1 FROM categories WHERE name = 'Electric'
);