CREATE ROLE fitness_app WITH LOGIN;

/*
\password fitness_app
*/

CREATE DATABASE fitness_dashboard
OWNER fitness_app;

/*
\c fitness_dashboard fitness_app
*/

ALTER TABLE foods
ADD CONSTRAINT foods_fdc_id_unique UNIQUE (fdc_id);