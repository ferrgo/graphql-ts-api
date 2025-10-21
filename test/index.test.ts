import { describe, expect, it } from "vitest";
import { srv } from "../src/index.js";

describe("Simple integration tests", () => {
  const mockUsers = [
    { id: "1", name: "First", email: "first@mail", age: 35 },
    { id: "2", name: "Second", email: "second@mail", age: 45 },
    { id: "3", name: "Third", email: "third@mail", age: 25 },
    { id: "4", name: "Fourth", email: "fourth@mail" },
  ];
  describe("Query", () => {
    describe("getUser", () => {
      const getUserQuery = `
          query GetUser($id: ID!) {
            getUser(id: $id) {
              id
              name
              email
              age
            }
          }
        `;

      it.each(mockUsers)("should fetch user $id", async (test) => {
        const res = await srv.executeOperation({
          query: getUserQuery,
          variables: { id: test.id },
        });
        expect(res).toBeDefined();
        expect(res.body.kind).toStrictEqual("single");
        if (res.body.kind !== "single") {
          throw new Error("Response kind is not single");
        }
        expect(res.body.singleResult.errors).toBeUndefined();
        expect(res.body.singleResult.data).toBeDefined();
        expect(res.body.singleResult.data).toEqual({
          getUser: {
            id: test.id,
            name: test.name,
            email: test.email,
            age: test.age ?? null,
          },
        });
      });

      it("should return null for non-existing user", async () => {
        const res = await srv.executeOperation({
          query: getUserQuery,
          variables: { id: "999" },
        });

        expect(res).toBeDefined();
        expect(res.body.kind).toStrictEqual("single");
        if (res.body.kind !== "single") {
          throw new Error("Response kind is not single");
        }
        expect(res.body.singleResult.errors).toBeUndefined();
        expect(res.body.singleResult.data).toBeDefined();
        expect(res.body.singleResult.data).toEqual({
          getUser: null,
        });
      });

      it("should retun an error if unknown field is requested", async () => {
        const invalidGetUserQuery = `
            query GetUser($id: ID!) {
              getUser(id: $id) {
                id
                name
                email
                age
                badFakeField 
              }
            }
          `;
        const res = await srv.executeOperation({
          query: invalidGetUserQuery,
          variables: { id: "1" },
        });
        expect(res).toBeDefined();
        expect(res.body.kind).toStrictEqual("single");
        if (res.body.kind !== "single") {
          throw new Error("Response kind is not single");
        }
        expect(res.body.singleResult.errors).toBeDefined();
        expect(res.body.singleResult.errors?.[0]?.message).toStrictEqual(
          'Cannot query field "badFakeField" on type "User".',
        );
        expect(res.body.singleResult.data).toBeUndefined();
      });

      it.each(mockUsers)(
        "shoudl resolve query within 100ms for user $id",
        async (test) => {
          const start = Date.now();
          const res = await srv.executeOperation({
            query: getUserQuery,
            variables: { id: test.id },
          });
          const duration = Date.now() - start;
          expect(res).toBeDefined();
          expect(res.body.kind).toStrictEqual("single");
          if (res.body.kind !== "single") {
            throw new Error("Response kind is not single");
          }
          expect(res.body.singleResult.errors).toBeUndefined();
          expect(duration).toBeLessThan(100);
        },
      );
    });

    describe("listUsers", () => {
      const listUsersQuery = `
            query ListUsers($limit: Int) {
                listUsers(limit: $limit) {
                id
                name
                email
                age
                }
            }
            `;

      it("should fetch all users when no limit is provided", async () => {
        const res = await srv.executeOperation({
          query: listUsersQuery,
          variables: {},
        });

        expect(res).toBeDefined();
        expect(res.body.kind).toStrictEqual("single");
        if (res.body.kind !== "single") {
          throw new Error("Response kind is not single");
        }
        expect(res.body.singleResult.errors).toBeUndefined();
        expect(res.body.singleResult.data).toBeDefined();
        expect(res.body.singleResult.data).toEqual({
          listUsers: [
            { id: "1", name: "First", email: "first@mail", age: 35 },
            { id: "2", name: "Second", email: "second@mail", age: 45 },
            { id: "3", name: "Third", email: "third@mail", age: 25 },
            { id: "4", name: "Fourth", email: "fourth@mail", age: null },
          ],
        });
      });

      it("should fetch limited number of users when limit is provided", async () => {
        const res = await srv.executeOperation({
          query: listUsersQuery,
          variables: { limit: 2 },
        });

        expect(res).toBeDefined();
        expect(res.body.kind).toStrictEqual("single");
        if (res.body.kind !== "single") {
          throw new Error("Response kind is not single");
        }
        expect(res.body.singleResult.errors).toBeUndefined();
        expect(res.body.singleResult.data).toBeDefined();
        expect(res.body.singleResult.data).toEqual({
          listUsers: [
            { id: "1", name: "First", email: "first@mail", age: 35 },
            { id: "2", name: "Second", email: "second@mail", age: 45 },
          ],
        });
      });

      it("should resolve listUsers query within 100ms", async () => {
        const start = Date.now();
        const res = await srv.executeOperation({
          query: listUsersQuery,
          variables: {},
        });
        const duration = Date.now() - start;
        expect(res).toBeDefined();
        expect(res.body.kind).toStrictEqual("single");
        if (res.body.kind !== "single") {
          throw new Error("Response kind is not single");
        }
        expect(res.body.singleResult.errors).toBeUndefined();
        expect(duration).toBeLessThan(100);
      });
    });
  });
});
