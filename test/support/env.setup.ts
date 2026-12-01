import process from "node:process";

process.env["DATABASE_URL"] ??=
  "postgresql://delicias:delicias@localhost:5433/delicias_test";
process.env["PORT"] ??= "3000";
