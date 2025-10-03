Feature: Verify the functionalities of Admin Page

  Background:
    Given I am logged in as an admin user
    And I navigate to the Admin Page

 @smoke
  Scenario: Verify that the Admin Page displays all the tabs
    Then I should see the following sections on the Admin Page:           |
      | User Management    |
      | Job                |
      | Organization       |
      | Qualifications     |
      | Nationalities      |
      | Corporate Branding |
      | Configuration      |