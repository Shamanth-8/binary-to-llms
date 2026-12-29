-- Track 5, Project 1: business questions in SQL (SQLite dialect)
-- Each query starts with a "name" comment line, so analyse_sql.py can run them one by one.

-- name: Revenue by month
SELECT substr(order_date, 1, 7) AS month,
       COUNT(*)                 AS orders,
       ROUND(SUM(amount), 0)    AS revenue
FROM orders
GROUP BY month
ORDER BY month;

-- name: Top 5 products by revenue
SELECT p.name, p.category,
       SUM(o.qty)               AS units,
       ROUND(SUM(o.amount), 0)  AS revenue
FROM orders o
JOIN products p ON p.product_id = o.product_id
GROUP BY p.product_id
ORDER BY revenue DESC
LIMIT 5;

-- name: Revenue and average order value by city
SELECT c.city,
       COUNT(DISTINCT c.customer_id) AS customers,
       ROUND(SUM(o.amount), 0)       AS revenue,
       ROUND(AVG(o.amount), 0)       AS avg_order_value
FROM orders o
JOIN customers c ON c.customer_id = o.customer_id
GROUP BY c.city
ORDER BY revenue DESC;

-- name: Online vs store share
SELECT channel,
       ROUND(SUM(amount), 0) AS revenue,
       ROUND(100.0 * SUM(amount) / (SELECT SUM(amount) FROM orders), 1) AS pct_of_revenue
FROM orders
GROUP BY channel;

-- name: Top 5 customers (with a CTE and a window function)
WITH spend AS (
    SELECT customer_id, SUM(amount) AS total
    FROM orders
    GROUP BY customer_id
)
SELECT c.name, c.city, ROUND(s.total, 0) AS total,
       RANK() OVER (ORDER BY s.total DESC) AS spend_rank
FROM spend s
JOIN customers c ON c.customer_id = s.customer_id
ORDER BY spend_rank
LIMIT 5;

-- name: Month-over-month revenue growth (LAG window function)
WITH m AS (
    SELECT substr(order_date, 1, 7) AS month, SUM(amount) AS revenue
    FROM orders GROUP BY month
)
SELECT month, ROUND(revenue, 0) AS revenue,
       ROUND(100.0 * (revenue - LAG(revenue) OVER (ORDER BY month))
             / LAG(revenue) OVER (ORDER BY month), 1) AS growth_pct
FROM m
ORDER BY month;
