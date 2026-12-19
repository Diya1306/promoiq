INSERT INTO users (email, user_type) VALUES
                                         ('new.user@example.com',       'NEW'),
                                         ('returning.user@example.com', 'RETURNING');

INSERT INTO category (name) VALUES
                                ('Electronics'),
                                ('Books'),
                                ('Fashion');

INSERT INTO product (category_id, name, price) VALUES
                                                   ((SELECT id FROM category WHERE name = 'Electronics'), 'Smart TV',         2500.00),
                                                   ((SELECT id FROM category WHERE name = 'Electronics'), 'Bluetooth Speaker', 1200.00),
                                                   ((SELECT id FROM category WHERE name = 'Books'),       'Java Handbook',     500.00),
                                                   ((SELECT id FROM category WHERE name = 'Fashion'),     'Running Shoes',    1800.00);

INSERT INTO offer_group (name, selection_rule) VALUES
    ('Festival Group', 'BEST_OFFER');