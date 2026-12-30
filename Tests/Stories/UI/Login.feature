Feature: User Login Scenarios
  As a user
  I want to be able to login to the application
  So that I can access my dashboard

  Scenario Outline: Successful login with valid credentials
    Given user navigates to login "saucedemo" page
    When user logs in with "<username>" credentials
    Then login page title should be visible
    Examples:
      | username        |
      | validUser       |