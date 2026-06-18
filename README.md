# Smart EMI Calculator

<div align="center">

![Smart EMI Calculator](https://img.shields.io/badge/Built%20with-React%20%2B%20Tailwind%20CSS-blue?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![Version](https://img.shields.io/badge/Version-1.0.0-brightgreen?style=flat-square)

A modern, responsive EMI Calculator web application to calculate monthly EMI, total interest, and complete loan payment details.

[View Live Demo](#) • [Report Bug](#) • [Request Feature](#)

</div>

---

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Screenshots](#screenshots)
- [Getting Started](#getting-started)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [GitHub Setup](#github-setup)
- [Deployment](#deployment)
- [EMI Calculation Formula](#emi-calculation-formula)
- [Contributing](#contributing)
- [License](#license)
- [Author](#author)

---

## 📖 Overview

Smart EMI Calculator is a free, open-source web application designed to help users calculate their monthly EMI (Equated Monthly Installment), total interest payable, and total amount payable for loans. Built with modern technologies, it provides an intuitive interface with real-time calculations.

**Key Highlights:**
- 🎯 100% Client-side calculations (No backend required)
- 🔒 No authentication or database needed
- 📱 Fully responsive design (Mobile, Tablet, Desktop)
- ⚡ Instant calculations with smooth animations
- 💎 Professional fintech-style UI with glassmorphism
- 🎨 Modern gradient design with smooth transitions

---

## ✨ Features

### Core Functionality
- ✅ **Accurate EMI Calculation** - Uses the standard EMI formula
- ✅ **Monthly EMI Calculation** - Get your exact monthly payment
- ✅ **Total Interest Calculation** - Know how much interest you'll pay
- ✅ **Total Amount Payable** - See the complete payment amount

### Additional Features
- 📊 **EMI Breakdown Card** - Visual representation of principal vs interest
- 📑 **Loan Summary Card** - Quick overview of all loan parameters
- 💰 **Currency Formatting** - Display values in Indian Rupee format (₹)
- ✔️ **Input Validation** - Prevents errors and shows helpful messages
- ⏳ **Loading Animation** - Visual feedback during calculation
- 📱 **Fully Responsive** - Works seamlessly on all devices
- 🌙 **Modern Design** - Glassmorphism cards with gradient backgrounds
- 🔄 **Quick Reset** - Clear all values with one click
- ⌨️ **Keyboard Support** - Press Enter to calculate

---

## 🛠️ Tech Stack

**Frontend:**
- **React.js** (18.2.0) - UI library
- **Vite** (4.3.9) - Build tool & dev server
- **Tailwind CSS** (3.3.0) - Utility-first CSS framework
- **Lucide React** (Latest) - Icon library
- **JavaScript (ES6+)** - Programming language

**Development:**
- **Node.js** (v14 or higher)
- **npm** or **yarn** - Package manager

**Deployment:**
- **Vercel** - Serverless deployment platform

---

## 📸 Screenshots

### Desktop View
```
[Placeholder for desktop screenshot]
- Header with title and description
- Input form with loan details
- Results section with calculated values
- Breakdown and summary cards
- Footer with credits
```

### Mobile View
```
[Placeholder for mobile screenshot]
- Responsive layout
- Stacked components
- Touch-friendly buttons
- Easy-to-read typography
```

---

## 🚀 Getting Started

### Prerequisites
Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download](https://git-scm.com/)

### Quick Start (5 minutes)

```bash
# Clone the repository
git clone https://github.com/yourusername/smart-emi-calculator.git

# Navigate to project directory
cd smart-emi-calculator

# Install dependencies
npm install

# Start development server
npm run dev

# Open in browser
# Visit http://localhost:3000
```

---

## 📦 Installation

### Step 1: Clone the Repository
```bash
git clone https://github.com/yourusername/smart-emi-calculator.git
cd smart-emi-calculator
```

### Step 2: Install Dependencies
```bash
npm install
```

Or if you prefer yarn:
```bash
yarn install
```

### Step 3: Verify Installation
```bash
npm run dev
```

You should see:
```
➜  VITE v4.3.9  ready in 500 ms

➜  Local:   http://localhost:3000/
➜  Press h to show help
```

---

## 💻 Usage

### Running Locally

**Development Mode:**
```bash
npm run dev
```
Opens the app at `http://localhost:3000` with hot module replacement.

**Production Build:**
```bash
npm run build
```
Creates optimized build in `dist/` folder.

**Preview Production Build:**
```bash
npm run preview
```
Preview the production build locally before deployment.

### Using the Calculator

1. **Enter Loan Amount** - Input the principal loan amount (₹)
2. **Enter Interest Rate** - Input the annual interest rate (%)
3. **Enter Tenure** - Input the loan tenure in years
4. **Click Calculate** - Get instant results
5. **View Results** - See monthly EMI, total interest, and total amount
6. **Reset** - Clear all fields to start over

---

## 📁 Project Structure

```
smart-emi-calculator/
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Header.jsx              # App header component
│   │   ├── InputField.jsx          # Reusable input field
│   │   ├── Button.jsx              # Reusable button component
│   │   ├── ResultCard.jsx          # Result display card
│   │   ├── BreakdownCard.jsx       # EMI breakdown visualization
│   │   ├── SummaryCard.jsx         # Loan summary card
│   │   └── Footer.jsx              # App footer with credits
│   ├── utils/
│   │   └── calculateEMI.js         # EMI calculation logic
│   ├── App.jsx                     # Main application component
│   ├── main.jsx                    # React entry point
│   └── index.css                   # Global styles
├── index.html                      # HTML entry point
├── package.json                    # Project dependencies
├── vite.config.js                  # Vite configuration
├── tailwind.config.js              # Tailwind CSS configuration
├── postcss.config.js               # PostCSS configuration
├── .gitignore                      # Git ignore file
├── README.md                       # This file
└── vercel.json                     # Vercel configuration
```

---

## 🔧 Configuration Files

### vite.config.js
Configures Vite build tool and development server.

### tailwind.config.js
Customizes Tailwind CSS with project colors and utilities.

### postcss.config.js
Processes CSS with Tailwind and Autoprefixer.

### vercel.json
Deployment configuration for Vercel.

---

## 📤 GitHub Setup

### Initial Setup

```bash
# Initialize git (if not already done)
git init

# Add GitHub as remote
git remote add origin https://github.com/yourusername/smart-emi-calculator.git

# Verify remote
git remote -v
```

### Push Code to GitHub

```bash
# Stage all changes
git add .

# Commit changes
git commit -m "Initial commit: Smart EMI Calculator"

# Push to GitHub
git push -u origin main
```

### Create GitHub Repository

1. Go to [GitHub](https://github.com/new)
2. Create a new repository named `smart-emi-calculator`
3. Do NOT initialize with README, .gitignore, or license
4. Click "Create repository"

### Standard Git Workflow

```bash
# Make changes to files...

# Check status
git status

# Stage changes
git add .

# Commit
git commit -m "Description of changes"

# Push to remote
git push origin main
```

### Useful Git Commands

```bash
# View commit history
git log --oneline

# Check current branch
git branch

# Create new branch
git branch feature-branch

# Switch branch
git checkout feature-branch

# View unstaged changes
git diff

# View staged changes
git diff --staged
```

---

## 🚀 Deployment

### Deploy to Vercel

Vercel is the recommended platform for deploying this application.

#### Option 1: Using Vercel Website (Recommended)

```bash
# Step 1: Push code to GitHub
git push origin main

# Step 2: Go to Vercel
# Visit https://vercel.com

# Step 3: Sign up/Login
# Sign in with your GitHub account

# Step 4: Import Project
# Click "New Project"
# Select your GitHub repository
# Click "Import"

# Step 5: Deploy
# Vercel automatically builds and deploys
# Your site is live!
```

#### Option 2: Using Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Deploy from project directory
vercel

# For production deployment
vercel --prod
```

#### Option 3: Automatic Deployment

After connecting GitHub to Vercel:
- Every push to `main` branch automatically deploys
- Pull requests get preview deployments
- Merge to `main` to go live

### Vercel Configuration

The project includes `vercel.json`:
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "env": [],
  "regions": ["iad1"],
  "functions": {
    "api/**/*.ts": {
      "memory": 1024,
      "maxDuration": 10
    }
  },
  "headers": [
    {
      "source": "/",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=3600"
        }
      ]
    }
  ]
}
```

### Environment Variables

If you need environment variables in Vercel:

1. Go to Project Settings → Environment Variables
2. Add variables
3. Redeploy or push to main

Currently, this project doesn't require any environment variables.

### Monitoring Deployment

After deployment:
- Visit your Vercel dashboard
- Check deployment status
- View build logs
- Access your live URL
- Monitor analytics

---

## 🧮 EMI Calculation Formula

The calculator uses the standard EMI formula:

```
EMI = P × R × (1+R)^N / ((1+R)^N − 1)
```

**Where:**
- **P** = Principal Loan Amount
- **R** = Monthly Interest Rate (Annual Rate / 12 / 100)
- **N** = Total Number of Monthly Installments (Years × 12)

**Example Calculation:**
- Loan Amount: ₹10,00,000
- Annual Interest Rate: 8%
- Tenure: 5 years

```
P = 10,00,000
R = 8 / 12 / 100 = 0.00667
N = 5 × 12 = 60

EMI = 10,00,000 × 0.00667 × (1.00667)^60 / ((1.00667)^60 - 1)
EMI ≈ ₹20,276
```

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
   ```bash
   Click the Fork button on GitHub
   ```

2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```

3. **Commit your changes**
   ```bash
   git commit -m "Add some AmazingFeature"
   ```

4. **Push to the branch**
   ```bash
   git push origin feature/AmazingFeature
   ```

5. **Open a Pull Request**
   - Go to your fork
   - Click "New Pull Request"
   - Describe your changes
   - Submit

---

## 📋 Code Quality

This project follows:
- **ESLint** - JavaScript linting
- **Prettier** - Code formatting
- **React best practices** - Hooks, composition, performance
- **Clean code principles** - Readable, maintainable, documented

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2024 Smart EMI Calculator

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction...
```

---

## 👨‍💻 Author

**Saniya Mane**
- Email: [saniyamane2701@gmail.com](mailto:saniyamane2701@gmail.com)
- GitHub: [@yourusername](https://github.com/yourusername)

---

## 🙏 Acknowledgments

- **Built for Digital Heroes** - https://digitalheroesco.com
- React community for excellent documentation
- Tailwind CSS for utility-first CSS framework
- Vercel for seamless deployment
- Lucide for beautiful icons

---

## 📞 Support

If you have questions or need help:

1. **Open an Issue** - GitHub Issues section
2. **Email** - saniyamane2701@gmail.com
3. **Documentation** - Check this README thoroughly

---

## 🗺️ Roadmap

- [ ] Add amortization schedule view
- [ ] Add comparison tool (multiple loans)
- [ ] Add chart visualization for payment schedule
- [ ] Add dark mode
- [ ] Add multiple language support
- [ ] Add data export (PDF/CSV)
- [ ] Mobile app (React Native)

---

## 📊 Project Stats

- **Stars**: ⭐
- **Forks**: 🍴
- **Issues**: 🐛
- **Contributors**: 👥
- **Last Updated**: 2024

---

<div align="center">

**Made with ❤️ for financial clarity**

[⬆ Back to top](#smart-emi-calculator)

</div>
