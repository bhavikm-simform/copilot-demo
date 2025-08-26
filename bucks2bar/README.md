# Bucks2Bar

Bucks2Bar is a simple web application for visualizing monthly income and expenses as a bar chart. Users can download the chart or email it as an image.

## Features

- Input monthly income and expenses
- Interactive bar chart using Chart.js
- Download chart as PNG image
- Email chart image using Nodemailer (via backend server)
- Password validation utility

## Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- npm

### Installation

```bash
npm install
```

### Running the Server

```bash
node server.js
```

The backend server runs on [http://localhost:3000](http://localhost:3000).

### Usage

1. Open `index.html` in your browser.
2. Enter your data and switch to the "Chart" tab to view the chart.
3. Use "Download Chart" to save the chart as an image.
4. Enter your email and click "Email me" to receive the chart.

### Environment Variables

Create a `.env` file with your Resend API key:

```
RESEND_KEY=your_resend_api_key
```

## Testing

Run unit tests for password validation:

```bash
npm test
```

## Project Structure

- `index.html` - Main UI
- `js/chart.js` - Chart logic and utilities
- `server.js` - Express backend for emailing charts

## License

ISC