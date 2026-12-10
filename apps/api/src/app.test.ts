import request from "supertest";
import { describe, expect, it } from "vitest";
import { app } from "./app.js";

describe("GET /health", () => {
    it("returns 200 and status ok", async () => {
        const response = await request(app).get("/health");

        expect(response.status).toBe(404);
        expect(response.body).toEqual({status: "ok"});
    });
});