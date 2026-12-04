require("dotenv").config();

const request = require("supertest");
const bcrypt = require("bcryptjs");
const app = require("../src/app");
const pool = require("../src/config/db");

describe("POST /users Integration Test", () => {
    const email = `rameen-${Date.now()}@example.com`;

    afterAll(async () => {
        await pool.query("DELETE FROM users WHERE email = $1", [email]);
        await pool.end();
    });

    test("should save user in PostgreSQL database", async () => {
        const response = await request(app)
            .post("/users")
            .send({
                name: "Rameen Test",
                email,
                password: "Test12345"
            });

        expect(response.statusCode).toBe(201);

        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        expect(result.rows.length).toBe(1);
        expect(result.rows[0].name).toBe("Rameen Test");

        const matched = await bcrypt.compare(
            "Test12345",
            result.rows[0].password_hash
        );

        expect(matched).toBe(true);
    });
});
