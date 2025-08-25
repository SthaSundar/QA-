import { test } from "@playwright/test";
import { ContactPage } from "../../pageObjects/contact.po";
const contactTestData = require("../../fixtures/contactFixture.json");
const testData = require("../../fixtures/loginFixture.json");
const {
  authenticateUser,
  createEntity,
  deleteEntity,
  validateEntity,
  getEntity,
  getApiBaseUrl,
} = require("../../helper.spec.js");

test.beforeEach(async ({ page }) => {
  await page.goto(
    "https://thinking-tester-contact-list.herokuapp.com/contactList"
  );
});

test.describe("Contact Testcases", () => {
  test("Contact Add test", async ({ page, request }) => {
    const contact = new ContactPage(page);
    contact.contactAdd(
      contactTestData.firstName,
      contactTestData.lastName,
      contactTestData.dob,
      contactTestData.email,
      contactTestData.phone,
      contactTestData.address.streetAddress,
      contactTestData.address.city,
      contactTestData.address.state,
      contactTestData.address.postal,
      contactTestData.address.country
    );
    contact.verifyAdd(
      contactTestData.firstName,
      contactTestData.lastName,
      contactTestData.dob,
      contactTestData.email,
      contactTestData.phone,
      contactTestData.address.streetAddress,
      contactTestData.address.city,
      contactTestData.address.state,
      contactTestData.address.postal,
      contactTestData.address.country
    );
    contact.viewContact();
  });
});
test("Contact Edit Test", async ({ page, request }) => {
  const Data = {
    firstName: "John",
    lastName: "Doe",
    birthdate: "1970-01-01",
    email: "jdoe@gmail.com",
    phone: "9845245678",
    street1: "Address1",
    city: "City 1",
    stateProvince: "State1",
    postalCode: "12345",
    country: "Nepal",
  };
  const contact = new ContactPage(page);
  accessToken = await authenticateUser(
    testData.validUser.userName,
    testData.validUser.password,
    { request }
  );
  await createEntity(Data, accessToken, "/contact", { request });
  page.reload();
  await contact.viewContact();
  await contact.contactEdit(
    contactTestData.firstName,
    contactTestData.lastName,
    contactTestData.dob,
    contactTestData.email,
    contactTestData.phone,
    contactTestData.address.streetAddress,
    contactTestData.address.city,
    contactTestData.address.state,
    contactTestData.address.postal,
    contactTestData.address.country
  );
});
test.only("Contact Delete Test", async ({ page, request }) => {
  const Data = {
    firstName: "John",
    lastName: "Doe",
    birthdate: "1970-01-01",
    email: "jdoe@gmail.com",
    phone: "9845245678",
    street1: "Address1",
    city: "City 1",
    stateProvince: "State1",
    postalCode: "12345",
    country: "Nepal",
  };
  const contact = new ContactPage(page);
  accessToken = await authenticateUser(
    testData.validUser.userName,
    testData.validUser.password,
    { request }
  );
  await createEntity(Data, accessToken, "/contact", { request });
  page.reload();
  await contact.viewContact();
  const id = await getEntity(accessToken, "/contact", "200", { request });
  await contact.contactDelete();
  await validateEntity(accessToken, id, "/contact", "404", { request });
});

test.afterEach(async ({ page }) => {
  await page.close();
});
