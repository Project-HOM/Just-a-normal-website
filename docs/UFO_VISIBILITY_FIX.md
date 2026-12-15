# v0.51.1 — UFO specimen visibility fix

The scan cabin and return scene now create clean red-button props instead of reusing the abducted prop with a filled opacity/transform animation. The specimen has an explicit central grid cell, responsive size constrained to the available scanner height, and full base opacity. Scan beam travel scales with the chamber; the compact landscape gravity animation has a smaller displacement. Controls and alternate outcomes are unchanged.

Browser smoke tests now assert actual visible bounds, opacity and center hit-testing during scanning, gravity-off and manual identity override in the existing three viewport configurations. Deployment and CI are independently tracked.