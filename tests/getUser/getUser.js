const assert = require("assert");
const { expect } = require("chai");

describe("Reqres.in API Tests", function () {

    // --- (a) Contoh GET yang sudah Anda berikan ---
    it("GET: Get User with id 2 should be successful", async function () {
        const response = await fetch("https://reqres.in/api/users/2");
        const responseAPI = await response.json();

        // Menggunakan chai
        expect(response.status).to.equal(200);
        expect(responseAPI.data.first_name).to.equal("Janet");
    });
    
    // --- (b) Sample request POST ---
    it("POST: Create a new user should be successful", async function () {
        const newUser = {
            name: "morpheus",
            job: "leader"
        };
        
        const response = await fetch("https://reqres.in/api/users", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newUser)
        });
        
        const responseAPI = await response.json();

        // Menggunakan chai
        expect(response.status).to.equal(201); // 201 Created
        expect(responseAPI.name).to.equal(newUser.name);
    });

    // --- (c) Sample request PATCH ---
    it("PATCH: Update an existing user should be successful", async function () {
        const userId = 2;
        const updatedJob = {
            job: "zion resident"
        };

        const response = await fetch(`https://reqres.in/api/users/${userId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updatedJob)
        });

        const responseAPI = await response.json();

        // Menggunakan chai
        expect(response.status).to.equal(200); // 200 OK
        expect(responseAPI.job).to.equal(updatedJob.job);
    });

    // --- (d) Sample request DELETE ---
    it("DELETE: Delete a user should be successful", async function () {
        const userId = 2;
        
        const response = await fetch(`https://reqres.in/api/users/${userId}`, {
            method: 'DELETE'
        });

        // Menggunakan chai
        expect(response.status).to.equal(204); // 204 No Content
        // Tidak ada body yang dikembalikan pada status 204, jadi tidak ada assertion untuk body
    });
});