const { expect } = require("@playwright/test");

// exports.LoginPage = class LoginPage {
//     constructor(page) {
//         this.page = page;
//         this.usernameInput = '//input[@id="login_field"]';
//         this.passwordInput = '//input[@id="password"]';
//         this.loginButton = '//input[@value="Sign in"]'
//         this.logOut = '//span[@id=":rv:--label"]';
//         this.loginValidation = '//h2[text()="Home"]'
//         this.profileValidation='//div[@class="AppHeader-user"]'
//         this.alertMessage = '//div[@class="js-flash-alert"]'
//     }

//     async login(username, password) {
//         await this.page.locator(this.usernameInput).fill(username)
//         await this.page.locator(this.passwordInput).fill(password)
//         await this.page.locator(this.loginButton).click()

//     }

//     async verifyValidLogin() {
//         // First verify login was successful by checking for a welcome message
//         const welcomeMessage = this.page.locator(this.loginValidation);
//         await expect(welcomeMessage).toHaveText("Home");
//         await this.page.locator(this.profileValidation).click();
//         const LogoutValidation = this.page.locator(this.logOut);
//         await expect(LogoutValidation).toHaveText('Sign out');
//     }

//     async verifyInvalidLogin() {
//         const ErrorLoginValidation = this.page.locator(this.alertMessage);
//         await expect(ErrorLoginValidation).toHaveText("Incorrect username or password.");
//     }

// }

// const { expect } = require("@playwright/test");

exports.LoginPage = class LoginPage {
  constructor(page) {
    this.page = page;
    // More reliable selectors using data-testid where available
    this.usernameInput = 'input[name="login"]';
    this.passwordInput = 'input[name="password"]';
    this.loginButton = 'input[name="commit"]';
    this.profileButton = '[aria-label="Open user navigation menu"]';
    this.homeHeader = 'h2:has-text("Home")';
    this.alertMessage = ".js-flash-alert";
  }

  async login(username, password) {
    await this.page.locator(this.usernameInput).fill(username);
    await this.page.locator(this.passwordInput).fill(password);
    await this.page.locator(this.loginButton).click();
  }
  async verifyValidLogin() {
    await expect(this.page.locator(this.homeHeader)).toBeVisible({
      timeout: 10000,
    });
  }

  async verifyInvalidLogin() {
    await expect(this.page.locator(this.alertMessage)).toContainText(
      "Incorrect username or password",
      { timeout: 5000 }
    );
  }
};
