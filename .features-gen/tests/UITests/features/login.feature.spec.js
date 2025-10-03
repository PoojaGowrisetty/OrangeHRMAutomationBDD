// Generated from: tests\UITests\features\login.feature
import { test } from "../../../../tests/UITests/fixtures/fixtures.js";

test.describe('verify login functionality', () => {

  test('Successful login with valid credentials', async ({ Given, When, Then, And, basePage, loginPage, page }) => { 
    await Given('the user is on the login page', null, { basePage }); 
    await When('the user enters valid credentials', null, { loginPage }); 
    await And('clicks the login button', null, { loginPage }); 
    await Then('the user should be redirected to the dashboard', null, { page }); 
  });

  test('Unsuccessful login with invalid credentials', async ({ Given, When, Then, And, basePage, loginPage }) => { 
    await Given('the user is on the login page', null, { basePage }); 
    await When('the user enters invalid credentials', null, { loginPage }); 
    await And('clicks the login button', null, { loginPage }); 
    await Then('an error message should be displayed', null, { loginPage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('tests\\UITests\\features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given the user is on the login page","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When the user enters valid credentials","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And clicks the login button","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then the user should be redirected to the dashboard","stepMatchArguments":[]}]},
  {"pwTestLine":13,"pickleLine":9,"tags":[],"steps":[{"pwStepLine":14,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user is on the login page","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When the user enters invalid credentials","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"And clicks the login button","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then an error message should be displayed","stepMatchArguments":[]}]},
]; // bdd-data-end