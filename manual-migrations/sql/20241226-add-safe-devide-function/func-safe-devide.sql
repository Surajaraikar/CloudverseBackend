/* Please choose exactly database before running this script. */

CREATE OR REPLACE FUNCTION safe_devide(
    dividend NUMERIC,
    divisor NUMERIC,
    allow_null BOOLEAN DEFAULT TRUE
)
RETURNS NUMERIC AS $$
BEGIN
    IF divisor = 0 THEN
        RETURN CASE
            WHEN allow_null THEN NULL
            ELSE 0
END;
END IF;
RETURN dividend / divisor;
END;
$$ LANGUAGE plpgsql;