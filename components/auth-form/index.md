---
title: Auth Form
description: "Sign in or sign up with providers, a passkey, or email and a one-time code. Every step and status comes from your props."
component: auth-form
category: blocks
tags: [auth, sign in, sign up, login, otp, passkey, sso, form]
---

Built from parts over `field`, `input`, `password-input`, `checkbox`, `input-otp`, `alert` and
`button`. The form validates; your handlers talk to the server and set `step` and `status`, so
spinners, errors and the verified code always reflect real requests.

```tsx
<AuthForm step={step} status={status} error={error} onSubmit={sendCode} onCode={verify}>
  <AuthFormHeader>
    <AuthFormBrand>{logo}</AuthFormBrand>
    <AuthFormTitle />
    <AuthFormDescription />
  </AuthFormHeader>
  <AuthFormSteps>
    <AuthFormDetails>
      <AuthFormProviders>
        <AuthFormProvider value="github" icon={githubMark}>GitHub</AuthFormProvider>
        <AuthFormPasskey onClick={signInWithPasskey} />
      </AuthFormProviders>
      <AuthFormSeparator />
      <AuthFormFields />
    </AuthFormDetails>
    <AuthFormCode resendAt={resendAt} onResend={resend} onBack={() => setStep("details")} />
  </AuthFormSteps>
  <AuthFormFooter />
  <AuthFormLegal>By continuing you agree to the <a href="/terms">Terms</a>.</AuthFormLegal>
</AuthForm>
```

- `mode="sign-up"` unfolds name, password and a product updates checkbox. After `onSubmit`, set
  `step="code"` and `resendAt`; `onCode` fires once every digit is in.
- Set `status="success"` after a good code to fold the slots into the verified pill.
- `details` and `code` are controllable, so a parent can prefill an email or read the code.
- Leave a part out to drop it: no `AuthFormProviders` means email only, no `AuthFormFooter`
  means no mode switch.
- `labels` replaces any string, including validation messages.

## Migrating

`AuthForm` used to render everything from props. Move `brand`, `title` and `description` into
`AuthFormHeader` parts, `providers` into `AuthFormProvider` children (`value`, `icon`, name), and
`onPasskey` onto `AuthFormPasskey`. `onResend`, `resendAt` and `onBack` move onto `AuthFormCode`,
and `legal` becomes `AuthFormLegal` children. `AUTH_COPY` is now `AUTH_LABELS`.
