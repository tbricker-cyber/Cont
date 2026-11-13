# Cont: Homestead Website

This small website introduces our homestead, the animals we raise, and the story behind the project.

## Accessibility and design updates

- Added a skip link and a named main content target on all three pages so keyboard users can bypass repeated navigation.
- Kept the existing page titles, language declarations, descriptive image alternatives, and current-page navigation labels in place across all pages.
- Replaced the low-contrast, changing page backgrounds and unrelated border colors with one shared forest-green, cream, and sage palette on all pages.
- Checked the shared palette’s solid text and control color pairs against WCAG AA contrast thresholds using the WebAIM contrast ratio formula: ink on paper is 12.23:1, muted green on paper is 7.27:1, primary green on paper is 7.09:1, white on primary green is 7.87:1, and error red on its pale background is 6.71:1.
- Added visible keyboard focus styles and a skip link that becomes visible when focused.
- Grouped the contact details in a fieldset with a legend and provided a programmatically associated label for each contact field.
- Added required field checks, email format feedback, inline error text, invalid state attributes, an announced error summary with links to fields, and a live status message.
- Added autocomplete hints and linked the message guidance and field errors to their controls.
- Added responsive sizing, consistent heading styles, and card boundaries to keep content readable at narrow and wide viewport sizes.
- Gestalt proximity groups each form label, field, hint, and error message so related information is read together.
- Gestalt similarity uses the same card treatment for related content sections and the same visual treatment for navigation links across all pages.

## Contact form behavior

The contact form is a front-end demonstration that validates entries in the browser and does not transmit or store submissions because this repository has no form service configured.

## Validation note

The repository files were reviewed locally for page structure, labels, image alternatives, form associations, and shared color values; a live WAVE report still needs to be run against the published pages after GitHub Pages is available.
