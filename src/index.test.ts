import { describe, it, expect } from "vitest";
import request from "supertest";
import { app } from "./index.js";

describe("Express server", () => {
  it("GET / should return Hello, World!", async () => {
    const response = await request(app).get("/");
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ message: "Hello, World!" });
  });

  it("GET /health should return status ok", async () => {
    const response = await request(app).get("/health");
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: "ok" });
  });
});
