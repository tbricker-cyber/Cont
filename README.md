# Cont: Homestead Website

This small website introduces our homestead, the animals we raise, and the story behind the project.

## Accessibility and design updates

- Added a skip link and a named main content target on all three pages so keyboard users can bypass repeated navigation.
- Kept the existing page titles, language declarations, descriptive image alternatives, and current-page navigation labels in place across all pages.
- Replaced the low-contrast, changing page backgrounds and unrelated border colors with one shared forest-green, cream, and sage palette on all pages.
- Checked the text and focus pairs with WebAIM Contrast Checker: ink on paper is 12.22:1, ink on cards is 13.34:1, muted green on paper is 7.26:1, muted green on cards is 7.92:1, primary green on paper is 7.09:1, white on primary green is 7.87:1, error red on its pale error background is 6.71:1, and the keyboard focus outline on paper is 5.89:1.
- Added visible keyboard focus styles and a skip link that becomes visible when focused.
- Grouped the contact details in a fieldset with a legend and provided a programmatically associated label for each contact field.
- Added required field checks, email format feedback, inline error text, invalid state attributes, an announced error summary with links to fields, and a live status message.
- Added autocomplete hints and linked the message guidance and field errors to their controls.
- Added responsive sizing, consistent heading styles, and card boundaries to keep content readable at narrow and wide viewport sizes.
- Gestalt proximity groups each form label, field, hint, and error message so related information is read together.
- Gestalt similarity uses the same card treatment for related content sections and the same visual treatment for navigation links across all pages.

## Contact form behavior

The contact form is a front-end demonstration that validates entries in the browser and does not transmit or store submissions because this repository has no form service configured.

## WAVE and contrast validation

- WAVE reported 0 errors and 0 contrast errors on the [Home page](https://wave.webaim.org/report#/https%3A%2F%2Ftbricker-cyber.github.io%2FCont%2F).
- WAVE reported 0 errors and 0 contrast errors on the [Our Animals page](https://wave.webaim.org/report#/https%3A%2F%2Ftbricker-cyber.github.io%2FCont%2Fprojects.html).
- WAVE reported 0 errors and 0 contrast errors on the [About Our Homestead page](https://wave.webaim.org/report#/https%3A%2F%2Ftbricker-cyber.github.io%2FCont%2Fabout.html).
- WAVE’s page-level contrast check reported no text contrast errors, and representative palette pairs were separately checked in WebAIM Contrast Checker.

## Milestone JavaScript interactions

Live site: https://tbricker-cyber.github.io/Cont/

1. On Our Animals, use All animals, Quail, Ducks, or Chickens to filter the gallery without reloading. animal-filter.js uses querySelector and addEventListener to change photo visibility, selected button state (aria-pressed), and a live result count. Native buttons support Tab, Enter, and Space. Without JavaScript, all photos remain visible.
2. On About Our Homestead, submit the empty contact form to see inline required-field errors and a focused error summary. Summary links focus their associated fields. Whitespace-only entries and invalid email addresses are rejected. Correcting a field clears its error and updates the summary while preserving unresolved errors. Valid entries show a polite confirmation; this demonstration does not send messages.

3. Optional API bonus: the homepage loads current temperature in Fahrenheit and wind speed in mph for Huron, Tennessee using `fetch()` and the free Open-Meteo API. A native Refresh weather button works with Tab, Enter, and Space. Loading, success, and failure messages use a polite live region. HTTP, network, malformed data, and timeout failures display an error with a retry option. No API key or visitor location access is needed. Attribution links to Open-Meteo, and condition timestamps use America/Chicago.
