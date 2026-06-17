import { test, expect } from "@playwright/test";

test.describe.serial("API-тесты для Restful-booker @api", () => {
  const baseURL = "https://restful-booker.herokuapp.com";
  let bookingId;
  let authToken;

  test("1. Create Booking (POST)", async ({ request }) => {
    const bookingData = {
      firstname: "Nikita",
      lastname: "Tomilovich",
      totalprice: 777,
      depositpaid: true,
      bookingdates: {
        checkin: "2026-06-13",
        checkout: "2026-06-23",
      },
      additionalneeds: "Breakfast",
    };

    const response = await request.post(`${baseURL}/booking`, {
      data: bookingData,
    });

    console.log(`Status code: ${response.status()}`);
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    console.log("Response body:", responseBody);

    expect(responseBody).toHaveProperty("bookingid");
    expect(responseBody.bookingid).toBeGreaterThan(0);

    bookingId = responseBody.bookingid;
    console.log(`Created booking with ID: ${bookingId}`);

    expect(responseBody.booking).toHaveProperty(
      "firstname",
      bookingData.firstname,
    );
    expect(responseBody.booking).toHaveProperty(
      "lastname",
      bookingData.lastname,
    );
    expect(responseBody.booking).toHaveProperty(
      "totalprice",
      bookingData.totalprice,
    );
    expect(responseBody.booking).toHaveProperty(
      "depositpaid",
      bookingData.depositpaid,
    );
    expect(responseBody.booking.bookingdates).toHaveProperty(
      "checkin",
      bookingData.bookingdates.checkin,
    );
    expect(responseBody.booking.bookingdates).toHaveProperty(
      "checkout",
      bookingData.bookingdates.checkout,
    );
    expect(responseBody.booking).toHaveProperty(
      "additionalneeds",
      bookingData.additionalneeds,
    );
  });

  test("2. Get Booking (GET)", async ({ request }) => {
    expect(bookingId).toBeDefined();
    console.log(`Getting booking with ID: ${bookingId}`);

    const response = await request.get(`${baseURL}/booking/${bookingId}`);

    console.log(`Status code: ${response.status()}`);
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    console.log("Response body:", responseBody);
    expect(responseBody).toHaveProperty("firstname", "Nikita");
    expect(responseBody).toHaveProperty("lastname", "Tomilovich");
    expect(responseBody).toHaveProperty("totalprice", 777);
    expect(responseBody).toHaveProperty("depositpaid", true);
    expect(responseBody.bookingdates).toHaveProperty("checkin", "2026-06-13");
    expect(responseBody.bookingdates).toHaveProperty("checkout", "2026-06-23");
    expect(responseBody).toHaveProperty("additionalneeds", "Breakfast");
  });

  test("3. Update Booking (PUT)", async ({ request }) => {
    const authData = {
      username: "admin",
      password: "password123",
    };
    const authResponse = await request.post(`${baseURL}/auth`, {
      data: authData,
    });
    console.log(`Auth status code: ${authResponse.status()}`);
    expect(authResponse.status()).toBe(200);

    const authBody = await authResponse.json();
    console.log("Auth response:", authBody);

    authToken = authBody.token;
    console.log(`Received token: ${authToken}`);

    const updatedData = {
      firstname: "Nikita",
      lastname: "Tomilovich",
      totalprice: 200,
      depositpaid: false,
      bookingdates: {
        checkin: "2026-06-10",
        checkout: "2026-06-20",
      },
      additionalneeds: "Lunch",
    };

    expect(bookingId).toBeDefined();
    console.log(`Updating booking with ID: ${bookingId}`);

    const response = await request.put(`${baseURL}/booking/${bookingId}`, {
      headers: {
        Cookie: `token=${authToken}`,
        "Content-Type": "application/json",
      },
      data: updatedData,
    });

    console.log(`Status code: ${response.status()}`);
    expect(response.status()).toBe(200);

    const responseBody = await response.json();
    console.log("Response body:", responseBody);

    expect(responseBody).toHaveProperty("firstname", updatedData.firstname);
    expect(responseBody).toHaveProperty("lastname", updatedData.lastname);
    expect(responseBody).toHaveProperty("totalprice", updatedData.totalprice);
    expect(responseBody).toHaveProperty("depositpaid", updatedData.depositpaid);
    expect(responseBody.bookingdates).toHaveProperty(
      "checkin",
      updatedData.bookingdates.checkin,
    );
    expect(responseBody.bookingdates).toHaveProperty(
      "checkout",
      updatedData.bookingdates.checkout,
    );
    expect(responseBody).toHaveProperty(
      "additionalneeds",
      updatedData.additionalneeds,
    );
  });

  test("4. Delete Booking (DELETE)", async ({ request }) => {
    expect(bookingId).toBeDefined();
    expect(authToken).toBeDefined();
    console.log(`Deleting booking with ID: ${bookingId}`);

    const deleteResponse = await request.delete(
      `${baseURL}/booking/${bookingId}`,
      {
        headers: {
          Cookie: `token=${authToken}`,
          "Content-Type": "application/json",
        },
      },
    );

    console.log(`Delete status code: ${deleteResponse.status()}`);
    expect(deleteResponse.status()).toBe(201);

    console.log(`Verifying that booking ${bookingId} is deleted...`);
    const getResponse = await request.get(`${baseURL}/booking/${bookingId}`);

    console.log(`GET status after deletion: ${getResponse.status()}`);
    expect(getResponse.status()).toBe(404);
  });
});
