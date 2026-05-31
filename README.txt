QA Engineering Intern Assignment
Part 2 - UI Automation

Website:
https://safora.se/en/

Automation Framework:
Playwright

Automated Scenario:
Verify Contact Us form functionality.

Automated Steps:
1. Navigate to Safora website.
2. Open the Contact Us page.
3. Verify Contact Us page URL.
4. Enter a valid Name.
5. Enter a valid Email Address.
6. Enter a valid Phone Number.
7. Enter a valid Message.
8. Verify the Send Message button is visible.

Execution Steps:
1. Install dependencies:
   npm install

2. Run the automation test:
   npx playwright test

3. View the HTML report:
   npx playwright show-report

Test Result:
Passed successfully in Chromium and Firefox browsers.

Note:
Google reCAPTCHA is protected against automated testing.
Therefore, the final form submission was verified manually during exploratory testing.