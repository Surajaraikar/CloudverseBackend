-- Edit data table resource_category APPLICATION to PRODUCT.
UPDATE "resource_category" SET NAME='PRODUCT', LABEL='Product' WHERE "name" = 'APPLICATION';

-- Rename SEQUENCE.
ALTER SEQUENCE "application_mapping_id_seq" RENAME TO "product_mapping_id_seq";