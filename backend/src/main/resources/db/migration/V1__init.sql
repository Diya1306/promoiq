CREATE TABLE users (
                       id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                       email       VARCHAR(255) NOT NULL UNIQUE,
                       user_type   VARCHAR(50)  NOT NULL DEFAULT 'REGULAR',
                       created_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);

CREATE TABLE category (
                          id         BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                          parent_id  BIGINT REFERENCES category(id),
                          name       VARCHAR(255) NOT NULL
);

CREATE TABLE product (
                         id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                         category_id BIGINT NOT NULL REFERENCES category(id),
                         name        VARCHAR(255) NOT NULL,
                         price       NUMERIC(12,2) NOT NULL CHECK (price >= 0)
);

CREATE TABLE cart (
                      id        BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                      user_id   BIGINT NOT NULL REFERENCES users(id),
                      status    VARCHAR(20) NOT NULL DEFAULT 'OPEN',
                      subtotal  NUMERIC(12,2) NOT NULL DEFAULT 0
);

CREATE TABLE cart_item (
                           id          BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                           cart_id     BIGINT NOT NULL REFERENCES cart(id) ON DELETE CASCADE,
                           product_id  BIGINT NOT NULL REFERENCES product(id),
                           category_id BIGINT NOT NULL REFERENCES category(id),
                           quantity    INT NOT NULL CHECK (quantity > 0),
                           unit_price  NUMERIC(12,2) NOT NULL CHECK (unit_price >= 0)
);

CREATE TABLE offer_group (
                             id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                             name           VARCHAR(255) NOT NULL,
                             selection_rule VARCHAR(50)  NOT NULL DEFAULT 'BEST_OFFER'
);

CREATE TABLE offer (
                       id                 BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                       name               VARCHAR(255) NOT NULL,
                       priority           INT NOT NULL DEFAULT 100,
                       stacking_mode      VARCHAR(20) NOT NULL DEFAULT 'STACKABLE',
                       group_id           BIGINT REFERENCES offer_group(id),
                       benefit_type       VARCHAR(30) NOT NULL,
                       current_version_id BIGINT,
                       status             VARCHAR(20) NOT NULL DEFAULT 'DRAFT',
                       valid_from         TIMESTAMPTZ,
                       valid_to           TIMESTAMPTZ,
                       row_version        BIGINT NOT NULL DEFAULT 0
);

CREATE TABLE offer_rule_version (
                                    id           BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                                    offer_id     BIGINT NOT NULL REFERENCES offer(id),
                                    version_no   INT NOT NULL,
                                    rule_json    JSONB NOT NULL,
                                    benefit_json JSONB NOT NULL,
                                    created_by   VARCHAR(255),
                                    created_at   TIMESTAMPTZ NOT NULL DEFAULT now(),
                                    CONSTRAINT uq_offer_version UNIQUE (offer_id, version_no)
);

-- circular reference, added after both tables exist
ALTER TABLE offer
    ADD CONSTRAINT fk_offer_current_version
        FOREIGN KEY (current_version_id) REFERENCES offer_rule_version(id);

CREATE TABLE coupon (
                        id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                        offer_id       BIGINT NOT NULL REFERENCES offer(id),
                        code           VARCHAR(64) NOT NULL UNIQUE,
                        total_limit    INT,
                        per_user_limit INT,
                        used_count     INT NOT NULL DEFAULT 0,
                        reserved_count INT NOT NULL DEFAULT 0,
                        row_version    BIGINT NOT NULL DEFAULT 0,
                        CONSTRAINT chk_coupon_counts CHECK (
                            used_count >= 0 AND reserved_count >= 0
                                AND (total_limit IS NULL OR used_count + reserved_count <= total_limit)
                            )
);

CREATE TABLE coupon_redemption (
                                   id               BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                                   coupon_id        BIGINT NOT NULL REFERENCES coupon(id),
                                   offer_version_id BIGINT NOT NULL REFERENCES offer_rule_version(id),
                                   user_id          BIGINT NOT NULL REFERENCES users(id),
                                   order_ref        VARCHAR(100) NOT NULL UNIQUE,
                                   status           VARCHAR(20) NOT NULL,
                                   expires_at       TIMESTAMPTZ NOT NULL,
                                   confirmed_at     TIMESTAMPTZ,
                                   released_at      TIMESTAMPTZ,
                                   created_at       TIMESTAMPTZ NOT NULL DEFAULT now(),
                                   CONSTRAINT chk_redemption_status
                                       CHECK (status IN ('RESERVED','CONFIRMED','RELEASED','EXPIRED'))
);

CREATE TABLE orders (
                        id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                        user_id        BIGINT NOT NULL REFERENCES users(id),
                        cart_id        BIGINT NOT NULL REFERENCES cart(id),
                        redemption_id  BIGINT UNIQUE REFERENCES coupon_redemption(id),
                        subtotal       NUMERIC(12,2) NOT NULL,
                        discount_total NUMERIC(12,2) NOT NULL DEFAULT 0,
                        shipping_fee   NUMERIC(12,2) NOT NULL DEFAULT 0,
                        grand_total    NUMERIC(12,2) NOT NULL,
                        created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE order_item (
                            id             BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                            order_id       BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
                            product_id     BIGINT NOT NULL REFERENCES product(id),
                            category_id    BIGINT NOT NULL REFERENCES category(id),
                            quantity       INT NOT NULL CHECK (quantity > 0),
                            discount_share NUMERIC(12,2) NOT NULL DEFAULT 0
);

CREATE TABLE evaluation_run (
                                id                BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                                cart_id           BIGINT NOT NULL REFERENCES cart(id),
                                strategy_used     VARCHAR(50) NOT NULL,
                                total_discount    NUMERIC(12,2) NOT NULL DEFAULT 0,
                                shipping_discount NUMERIC(12,2) NOT NULL DEFAULT 0,
                                created_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE offer_evaluation (
                                  id              BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
                                  run_id          BIGINT NOT NULL REFERENCES evaluation_run(id) ON DELETE CASCADE,
                                  offer_id        BIGINT NOT NULL REFERENCES offer(id),
                                  sequence_no     INT NOT NULL,
                                  applied         BOOLEAN NOT NULL,
                                  skip_reason     VARCHAR(255),
                                  discount_amount NUMERIC(12,2) NOT NULL DEFAULT 0
);

CREATE INDEX idx_offer_active   ON offer (status, valid_from, valid_to);
CREATE INDEX idx_offer_priority ON offer (priority);
CREATE INDEX idx_redemption_cleanup  ON coupon_redemption (status, expires_at);
CREATE INDEX idx_redemption_user_chk ON coupon_redemption (coupon_id, user_id, status);
CREATE INDEX idx_cart_item_cart ON cart_item (cart_id);
CREATE INDEX idx_offer_eval_run ON offer_evaluation (run_id);