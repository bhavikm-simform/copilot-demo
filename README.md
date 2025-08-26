# Copilot Demo Projects

This repository contains two web applications demonstrating different aspects of modern web development.

## Projects Overview

### 1. Bucks2Bar

A simple web application for visualizing monthly income and expenses data using Chart.js.

#### Key Features
- Interactive bar chart visualization of monthly income/expenses
- Download chart as PNG image
- Email chart functionality using Nodemailer
- Password validation utility with Jest tests
- Express.js backend server

#### Tech Stack
- HTML/CSS with Bootstrap 5
- Chart.js for visualization
- Express.js backend
- Jest for testing
- Nodemailer for email sending
- Resend API integration

[View Bucks2Bar Project](bucks2bar/README.md)

### 2. Agent Mode (Surf Location)

A modern web application for searching surf locations and viewing marine weather data.

#### Key Features
- Location search using Open-Meteo geocoding API
- Marine weather data visualization
- Responsive modern UI
- Dark/light theme support

#### Tech Stack
- Next.js 15.5 with App Router
- TypeScript
- Tailwind CSS
- shadcn/ui components
- Lucide icons

[View Agent Mode Project](agent-mode/README.md)

## Getting Started

### Bucks2Bar
```bash
cd bucks2bar
npm install
# Create .env file with RESEND_KEY
node server.js
# Open index.html in browser
```

### Surf Location
```bash
cd agent-mode/surf-location
npm install
npm run dev
# Visit http://localhost:3000
```

## Project Structure
```
.
├── bucks2bar/
│   ├── js/             # JavaScript files
│   ├── server.js       # Express backend
│   └── index.html      # Frontend UI
│
└── agent-mode/
    └── surf-location/  # Next.js app
        ├── app/        # Pages and layouts
        ├── components/ # React components
        └── lib/        # Utilities
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License - see the respective project directories for details.