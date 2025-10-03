import {test as base} from 'playwright-bdd';
import { LoginPage } from '../pages/loginpage';
import { BasePage } from '../pages/basepage';


exports.test = base.extend({
    basePage: async ({ page }, use) => {
        const basePage = new BasePage(page);
        await use(basePage);
    },

    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    }
});

