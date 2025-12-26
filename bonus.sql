select v.customer_id, Count(v.visit_id) as count_no_trans from Visits as v LEFT JOIN Transactions as t on v.visit_id = t.visit_id
WHERE t.visit_id IS NULL
GROUP BY v.customer_id;