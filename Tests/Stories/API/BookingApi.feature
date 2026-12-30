@api
Feature: Booking API

  Scenario: Create a booking and read it back
    Given a booking is created with data "B001"
    Then the response status should be 200
    And the saved booking should match data "B001"

  Scenario: Update a booking with a valid token
    Given a booking is created with data "B001"
    And an auth token is generated
    When the booking is updated with data "B002"
    Then the response status should be 200
    And the saved booking should match data "B002"

  Scenario: Delete a booking
    Given a booking is created with data "B001"
    And an auth token is generated
    When the booking is deleted
    Then the response status should be 201
    And the booking should no longer exist

  Scenario: Delete without a token is rejected
    Given a booking is created with data "B001"
    When the booking is deleted without a token
    Then the response status should be 403
    And the saved booking should match data "B001"

  Scenario: Unknown booking ID
    When booking 999999999 is requested
    Then the response status should be 404