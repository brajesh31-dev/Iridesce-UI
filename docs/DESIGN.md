# Interaction design: meaning before the film

Iridesce keeps conventional controls behind an unusual visual surface. The film can indicate pressure or motion, but a user should not have to interpret color, choose by reflected light, or see a bubble pop to understand what happened.

| Use case | Start here | Confirm before integrating |
| --- | --- | --- |
| Change a value | [Slider](../slider/) or [Dial](../dial/) | The label, keyboard steps and exposed value work without interpreting the surface. |
| Confirm by holding | [Hold button](../hold-button/) | Releasing early cancels. The host should wait for the documented confirmation event and also provide a suitable alternate flow where necessary. |
| Select or reveal an action | [Menu](../menu/) or [Floating actions](../fab/) | Options and action names remain readable without relying on film movement. |
| Present a message, refresh, or edit a list | [Notifications](../notifications/), [Pull refresh](../pull-refresh/) or [Tags](../tags/) | The host knows what the next state is and can provide a text or native control alternative. |

## Review sequence

Check rest, anticipation, success or cancellation, and return to rest. Test with pointer and keyboard. Keep visual coverage in normal motion independent from an accessible no-motion path: as shipped, that path must be provided by the consuming app. Do not describe an animated notification as the application's only feedback when the audience cannot perceive or tolerate the effect.
