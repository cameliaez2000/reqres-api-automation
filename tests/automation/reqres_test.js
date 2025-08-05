const assert = require("assert");
const { expect } = require("chai");
//const { log } = require("console");

describe("Reqres.in API Tests", function () {
    it("GET: Get User with id 2 should be successful", async function () {
        const response = await fetch("https://reqres.in/api/users/2");
        const responseAPI = await response.json();

        expect(response.status).to.equal(200);
        expect(responseAPI.data.first_name).to.equal("Janet");
    });
    
    it("POST: Create a new user should be successful", async function () { 
        
        const response = await fetch("https://reqres.in/api/users", {
            method: 'POST',
            headers: {
                "x-api-key": "reqres-free-v1",
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                name: "shinta",
                job: "leader",
            }),
        });
        
        const data = await response.json();
        
        expect(response.status).to.equal(201);
        expect(data.name).to.include("shinta");
    });

    it("PATCH: Update an existing user should be successful", async function () {
    
        const response = await fetch("https://reqres.in/api/users/2", {
            method: 'PATCH',
            headers: {
                "x-api-key": "reqres-free-v1",
                "Content-Type": "application/json",
            },
            // body: JSON.stringify(updatedJob)
            body: JSON.stringify({
                job: "zion resident",
            }),
        });
    
        const responseAPI = await response.json();
    
        expect(response.status).to.equal(200);
        expect(responseAPI.job).to.include("zion resident");
    });

    it("DELETE: Delete a user should be successful", async function () {
        // const userId = 2;
        
        const response = await fetch("https://reqres.in/api/users/2", {
            method: 'DELETE',
            headers: {
                "x-api-key": "reqres-free-v1",
                "Content-Type": "application/json",
            },
        });
    
        expect(response.status).to.equal(204);
    });
});