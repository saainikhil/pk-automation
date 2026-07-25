Feature: Login Authentication

  As a user of Peddamma’s Kitchen
  I want to authenticate securely

  @smoke @positive @regression
  Scenario: Successful login with valid credentials
    Given the user is on the login page
    When the user logs in with valid credentials
    Then the user should be redirected to the home page
    And the home page title should contain "Home | Peddamma’s Kitchen"

  @sanity @negative @regression
  Scenario: Login fails with invalid password
    Given the user is on the login page
    When the user attempts to login with a valid username and invalid password
    Then the user should remain on the login page
    And the user should not reach the home page

  @sanity @negative @regression
  Scenario: Login fails when username and password are blank
    Given the user is on the login page
    When the user attempts to login with blank username and password
    Then the user should remain on the login page
    And the login form should remain visible

  @regression @negative
  Scenario: Login fails when username is blank and password is provided
    Given the user is on the login page
    When the user attempts to login with blank username and valid password
    Then the user should remain on the login page
    And the login form should remain visible

  @regression @negative
  Scenario: Login fails when password is blank and username is provided
    Given the user is on the login page
    When the user attempts to login with valid username and blank password
    Then the user should remain on the login page
    And the login form should remain visible

  @regression @security
  Scenario: Password field masks entered characters
    Given the user is on the login page
    Then the password field should mask user input

  @regression @ui
  Scenario: Login page shows required fields, placeholders, and login button
    Given the user is on the login page
    Then the login page should show valid login fields and controls
    And the login page should be served over HTTPS

  @regression @ui
  Scenario: Login page displays primary navigation links
    Given the user is on the login page
    Then the login page should display navigation links

  @regression @session
  Scenario: Authenticated session persists after page refresh
    Given the user is on the login page
    When the user logs in with valid credentials
    And the user refreshes the page
    Then the user should still be authenticated after page refresh
