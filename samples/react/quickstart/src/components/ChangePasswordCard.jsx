import { ChangeCredential } from '@thunderid/react'

// Styled shell around the SDK's own <ChangeCredential />, matching the
// "Change Password" card from the ThunderID SDK Components design. The
// --thunderid-* custom properties are the SDK's own theme tokens (see
// @thunderid/javascript's createTheme): every primitive ChangeCredential
// renders reads its colors via var(--thunderid-color-...), so overriding
// them here (mapped from this app's own --color-* tokens) re-skins it for
// just this card and follows the app's light/dark toggle automatically,
// without touching the component's code or the app's global ThemeProvider.
//
// ChangeCredential only ever collects a new value + confirmation (the
// self-service write path has no current-value verification today), so
// there's no "current password" field to exclude here, and no "forgot
// password" link since that's a separate, unrelated flow.
function ChangePasswordCard({ onSuccess }) {
  return (
    <div className="change-password-card">
      <ChangeCredential cardLayout={false} onSuccess={onSuccess} />
    </div>
  )
}

export default ChangePasswordCard
