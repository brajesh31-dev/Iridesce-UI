# Accessibility and compatibility

Components include native keyboard affordances and accessible names under the canvas. Refer to each component guide for its key bindings, event contracts and form support. Test your own labels, error messages and focus order before shipping a form.

WebGL2 is required for the intended visuals. Supply a native equivalent when graphics are unavailable. The white background is part of the visual design. The simulation does not currently honor `prefers-reduced-motion`; offer a non-animated alternative where motion can block access. Chromium coverage does not establish screen-reader compatibility, Safari/Firefox parity or WCAG conformance.
