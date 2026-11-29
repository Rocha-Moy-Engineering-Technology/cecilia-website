Feature: Cecilia privacy policy
  # Acceptance criteria in SDOC FEATURE_SPECS A1.6.

  Scenario Outline: CECILIA-WEB-BDD-003 visitors reach and read the privacy policy
    Given I open the product page in "<locale>"
    When I follow the privacy policy link in the footer
    Then the privacy policy page in "<locale>" is displayed
    And it shows the effective date and the privacy contact
    And every privacy policy section is present
    And the medical note repeats the site's medical disclaimer
    Examples:
      | locale |
      | en     |
      | es     |
      | pt     |

  Scenario: CECILIA-WEB-BDD-004 visitors read the privacy policy in another language
    Given I open the privacy policy in "en"
    When I select Português
    Then the privacy policy page in "pt" is displayed
