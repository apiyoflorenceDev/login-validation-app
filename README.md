# AuthFlow — Authentication & Dynamic Form Validation

A modern, responsive authentication interface built with **React, TypeScript, Vite, and Tailwind CSS**.

This project was developed as a technical assessment to demonstrate frontend development skills, reusable form validation architecture, responsive UI design, accessibility considerations, and realistic authentication flows.

---

## Overview

AuthFlow is a frontend authentication prototype that provides users with a clean and intuitive experience for managing account access.

The application includes:

* Login
* Registration
* Forgot Password
* Password visibility controls
* Remember Me functionality
* Google sign-in simulation
* Protected dashboard
* Sign out functionality
* Dynamic and reusable form validation
* Responsive design for desktop, tablet, and mobile

The project emphasizes **reusability, maintainability, user experience, and clean component structure**.

---

## Features

### 1. Login

The login screen provides:

* Email address validation
* Strong password validation
* Password visibility toggle
* Remember Me checkbox
* Inline validation errors
* Password requirements feedback
* Loading state during sign-in
* Success feedback
* Google sign-in simulation
* Forgot Password navigation
* Registration navigation

---

### 2. Dynamic Form Validator

The application uses a reusable configuration-driven validation system.

Validation rules are defined separately from the UI, allowing the same validation engine to support multiple forms.

Supported validation rules include:

* Required fields
* Regular expression validation
* Minimum length validation
* Lowercase character validation
* Uppercase character validation
* Number validation
* Special character validation
* Matching fields validation

Example configuration:

```typescript
export const loginValidationConfig: ValidationConfig = {
  email: [
    {
      type: "required",
      message: "Email address is required.",
    },
    {
      type: "regex",
      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
      message: "Please enter a valid email address.",
    },
  ],

  password: [
    {
      type: "required",
      message: "Password is required.",
    },
    {
      type: "minLength",
      value: 8,
      message: "Password must be at least 8 characters.",
    },
  ],
};
```

This approach makes the validation system modular and easy to extend.

---

### 3. Registration

The registration form supports:

* Full name validation
* Email validation
* Ugandan phone number validation
* Strong password requirements
* Confirm password validation
* Password visibility controls
* Inline error messages
* Dynamic validation
* Loading state
* Account creation simulation

---

### 4. Forgot Password

The Forgot Password flow includes:

* Email validation
* Inline validation errors
* Loading state
* Realistic success state
* Security-conscious messaging
* Navigation back to login

The application does not reveal whether an email address exists in the system, which is a recommended security practice for real-world password recovery flows.

---

### 5. Google Sign-In

The application includes a simulated Google authentication flow.

When the user selects:

> Continue with Google

The interface:

1. Displays a loading state.
2. Simulates an authentication request.
3. Stores a demo authentication token.
4. Stores demo user information.
5. Redirects the user to the dashboard.

The current implementation is intentionally simulated because the technical assessment does not provide a backend or OAuth configuration.

In a production environment, this flow can be replaced with a real OAuth integration using Google Identity Services or another authentication provider.

---

### 6. Protected Dashboard

The dashboard demonstrates a protected route.

Authenticated users can:

* View their account information
* See their sign-in provider
* Sign out of the application

Unauthenticated users attempting to access the dashboard are redirected to the login page.

---

### 7. Responsive Design

The interface is designed to work across:

* Desktop
* Laptop
* Tablet
* Mobile devices

The login layout adapts between a split-screen desktop experience and a simplified mobile layout.

---

### 8. Accessibility Considerations

The application includes several accessibility-focused practices:

* Semantic HTML elements
* Proper form labels
* `aria-invalid` attributes
* `aria-describedby` for validation errors
* Accessible button labels
* Keyboard-friendly interactive elements
* Visible focus states
* Clear validation feedback

---

## Technology Stack

| Technology   | Purpose                       |
| ------------ | ----------------------------- |
| React        | UI development                |
| TypeScript   | Type safety                   |
| Vite         | Development and build tooling |
| Tailwind CSS | Styling and responsive design |
| React Router | Client-side routing           |
| LocalStorage | Demo authentication state     |

---

## Project Structure

```text
src/
│
├── components/
│   └── PasswordRequirements.tsx
│
├── pages/
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── ForgotPasswordPage.tsx
│   └── DashboardPage.tsx
│
├── validation/
│   ├── rules.ts
│   ├── types.ts
│   └── validator.ts
│
├── App.tsx
├── main.tsx
└── index.css
```

### Architecture

The project separates responsibilities into different layers:

```text
Pages
  ↓
Form Components
  ↓
Validation Engine
  ↓
Validation Configuration
  ↓
Authentication Simulation
```

This structure allows the validation logic to be reused across different forms without duplicating validation code.

---

## Validation Architecture

The validation system consists of three main parts.

### Validation Types

Defines the TypeScript types used by the validation system.

```text
validation/types.ts
```

### Validation Rules

Defines the rules for each form.

```text
validation/rules.ts
```

Examples include:

```text
loginValidationConfig
registrationValidationConfig
forgotPasswordValidationConfig
```

### Validation Engine

The reusable validation function processes the configured rules and returns validation errors.

```text
validation/validator.ts
```

This separation allows new forms to be added without modifying the core validation engine.

---

## Application Routes

| Route              | Description              |
| ------------------ | ------------------------ |
| `/login`           | User login               |
| `/register`        | New account registration |
| `/forgot-password` | Password recovery        |
| `/dashboard`       | Protected user dashboard |

Unknown routes redirect users to the login page.

---

## Getting Started

### Prerequisites

Make sure you have the following installed:

* Node.js
* npm
* Git

You can verify your Node.js installation with:

```bash
node --version
```

Verify npm with:

```bash
npm --version
```

---

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate into the project directory:

```bash
cd YOUR_PROJECT_FOLDER
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the application in your browser using the URL provided by Vite, typically:

```text
http://localhost:5173
```

---

## Build for Production

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## Authentication Note

This project is a frontend technical assessment and therefore uses simulated authentication.

Authentication state is stored in the browser's `localStorage` to demonstrate:

* Login flow
* Google authentication flow
* Protected routes
* User session state
* Logout functionality

The application does **not** store real user passwords or implement production authentication.

For a production application, authentication should be handled by a secure backend or trusted authentication provider.

Potential production integrations include:

* JWT-based authentication
* Secure HTTP-only cookies
* OAuth 2.0
* Google Identity Services
* Firebase Authentication
* Auth0
* Supabase Authentication

---

## Design Decisions

### Configuration-Driven Validation

Validation rules are separated from UI components to make the validation system reusable and maintainable.

### Inline Error Feedback

Validation errors are displayed next to the relevant fields, helping users understand exactly what needs to be corrected.

### Realistic Loading States

Forms provide feedback while processing submissions to prevent users from thinking the application is unresponsive.

### Protected Routes

The dashboard checks authentication state before rendering protected content.

### Responsive UI

The design adapts to different screen sizes while maintaining usability and visual consistency.

### Security-Conscious UX

The Forgot Password flow uses generic success messaging instead of revealing whether a specific email address is registered.

---

## Future Improvements

If this application were extended into a production system, the following improvements could be implemented:

* Real backend authentication
* Secure password hashing
* JWT or session-based authentication
* Real Google OAuth integration
* Email-based password reset
* Email verification
* Account creation API
* Database integration
* Rate limiting
* Multi-factor authentication
* Role-based access control
* Automated unit and integration tests
* End-to-end testing
* CI/CD pipeline
* Production deployment

---

## Testing Checklist

The following flows can be tested manually:

### Login

* [ ] Empty email displays an error
* [ ] Invalid email displays an error
* [ ] Empty password displays an error
* [ ] Weak password displays an error
* [ ] Valid credentials submit successfully
* [ ] Password visibility toggle works
* [ ] Remember Me checkbox works

### Google Login

* [ ] Google button displays loading state
* [ ] User is redirected to dashboard
* [ ] Google user information is displayed
* [ ] Sign out returns the user to login

### Registration

* [ ] Required fields are validated
* [ ] Email format is validated
* [ ] Phone number is validated
* [ ] Password requirements are enforced
* [ ] Password confirmation is validated

### Forgot Password

* [ ] Empty email displays an error
* [ ] Invalid email displays an error
* [ ] Valid email displays success state

### Protected Dashboard

* [ ] Authenticated users can access dashboard
* [ ] Unauthenticated users are redirected to login
* [ ] Sign out clears authentication state

---

## Author

**Apiyo Florence**

Bachelor's in Electronics and Computer Engineering

Frontend Development | React | TypeScript | Web Applications

---

## License

This project was created as part of a technical assessment and demonstration of frontend development skills.

```
```
