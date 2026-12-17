# SMTP

Send emails from Gladys Assistant through any SMTP server.

## Setup

1. Fill in the server, encryption, port, username and password.
2. Gmail: `smtp.gmail.com`, STARTTLS, port 587, with an **app password** (requires 2-step verification).
3. Click "Send a test email".
4. Each user enters their email address in the integration's user settings.

## Usage

- Gladys messages addressed to a user are emailed to them, with their image.
- The "Send an email" scene action sends a chosen subject and message. Separate several recipients with commas.

## Troubleshooting

Check that the port matches the encryption (587: STARTTLS, 465: SSL/TLS), then read the integration logs.
A very slow server may make Gladys report a failure although the email is delivered.
