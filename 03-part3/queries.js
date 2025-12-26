const express = require("express");
const db = require("./db");

const app = express();
app.use(express.json());

/* ===============================
   2. ADD Category COLUMN
================================= */
db.execute(`ALTER TABLE products ADD category VARCHAR(50)`, (err) => {
  if (err) console.log("Category may already exist");
});

/* ===============================
   3. REMOVE Category COLUMN
================================= */
db.execute(`ALTER TABLE products DROP COLUMN category`, (err) => {
  if (err) console.log("Category already removed");
});

/* ===============================
   4. MODIFY ContactNumber
================================= */
db.execute(`
ALTER TABLE suppliers
MODIFY contact_number VARCHAR(250)
`);

/* ===============================
   5. ADD NOT NULL constraint
================================= */
db.execute(`
ALTER TABLE products
MODIFY product_name VARCHAR(250) NOT NULL
`);

/* ===============================
   6. BASIC INSERTS
================================= */

/* a. Insert Supplier */
db.execute(
  `
INSERT INTO suppliers (supplier_id, supplier_name, contact_number)
VALUES (1, 'FreshFoods', '01001234567')
`,
  (err) => {
    if (err) console.log("Supplier already exists");
  }
);

/* b. Insert Products */
db.execute(
  `
INSERT INTO products (product_name, price, stock_quantity, supplier_id)
VALUES
('Milk', 15.00, 50, 1),
('Bread', 10.00, 30, 1),
('Eggs', 20.00, 40, 1)
`,
  (err) => {
    if (err) console.log("Products already inserted");
  }
);

/* c. Insert Sale */
db.execute(
  `
INSERT INTO sales (product_id, quantity_sold, sale_date)
VALUES (15, 2, '2025-05-20')
`,
  (err) => {
    if (err) console.log("Sale already exists");
  }
);

/* ===============================
   7. UPDATE Bread Price
================================= */
db.execute(`
UPDATE products
SET price = 25.00
WHERE product_name = 'Bread'
`);

/* ===============================
   8. DELETE Eggs
================================= */
db.execute(`
DELETE FROM products
WHERE product_name = 'Eggs'
`);

/* ===============================
   9. TOTAL QUANTITY SOLD
================================= */
db.execute(
  `
SELECT p.product_name, SUM(s.quantity_sold) AS total_sold
FROM products p
LEFT JOIN sales s ON p.product_id = s.product_id
GROUP BY p.product_name
`,
  (err, results) => {
    console.log("Total Quantity Sold:", results);
  }
);

/* ===============================
   10. HIGHEST STOCK PRODUCT
================================= */
db.execute(
  `
SELECT *
FROM products
ORDER BY stock_quantity DESC
LIMIT 1
`,
  (err, results) => {
    console.log("Highest Stock Product:", results);
  }
);

/* ===============================
   11. SUPPLIERS STARTING WITH 'F'
================================= */
db.execute(
  `
SELECT *
FROM suppliers
WHERE supplier_name LIKE 'F%'
`,
  (err, results) => {
    console.log("Suppliers starting with F:", results);
  }
);

/* ===============================
   12. PRODUCTS NEVER SOLD
================================= */
db.execute(
  `
SELECT p.product_name
FROM products as p
LEFT JOIN sales as s ON p.product_id = s.product_id
WHERE s.product_id IS NULL
`,
  (err, results) => {
    console.log("Products Never Sold:", results);
  }
);

/* ===============================
   13. SALES WITH PRODUCT NAME
================================= */
db.execute(
  `
SELECT p.product_name, s.sale_date, s.quantity_sold
FROM sales s
JOIN products p ON s.product_id = p.product_id
`,
  (err, results) => {
    console.log("Sales with Product Name:", results);
  }
);

/* ===============================
   14. CREATE USER & GRANT
================================= */
db.execute(`
CREATE USER IF NOT EXISTS 'store_manager'@'localhost'
IDENTIFIED BY '1234'
`);

db.execute(`
GRANT SELECT, INSERT, UPDATE
ON retailstore.*
TO 'store_manager'@'localhost'
`);

/* ===============================
   15. REVOKE UPDATE
================================= */
db.execute(`
REVOKE UPDATE
ON retailstore.*
FROM 'store_manager'@'localhost'
`);

/* ===============================
   16. GRANT DELETE ON SALES ONLY
================================= */
db.execute(`
GRANT DELETE
ON retailstore.sales
TO 'store_manager'@'localhost'
`);

app.listen(3000, () => {
  console.log("Queries executed – Server running on port 3000");
});
