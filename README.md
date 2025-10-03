# Hitched - Dating Platform Landing Website

A modern, responsive dating platform landing website built with React, Tailwind CSS, and Framer Motion. Designed for serious individuals looking for meaningful, compatibility-based relationships.

## 🚀 Features

### Design & User Experience
- **Modern & Elegant**: Clean design with warm, romantic color palette
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Smooth Animations**: Framer Motion powered micro-interactions and transitions
- **Accessibility**: Proper semantic HTML and ARIA labels

### Core Sections
- **Hero Section**: Compelling tagline with animated call-to-action buttons
- **Why Hitched**: Explains compatibility science and platform differentiation
- **Features**: Premium features showcase with pricing and "Coming Soon" app section
- **Our Story**: Science-backed algorithm explanation with statistics
- **Contact Form**: Functional contact form with validation
- **FAQs**: Accordion-style frequently asked questions

### Authentication
- **Login Modal**: Clean login interface with form validation
- **Signup Modal**: Comprehensive signup with password requirements
- **Form Validation**: Real-time validation using React Hook Form
- **Social Login**: Placeholder for Google and Apple authentication

### Interactive Elements
- **Smooth Scrolling**: Navigation with smooth scroll behavior
- **Hover Effects**: Subtle animations on cards and buttons
- **Loading States**: Proper loading indicators for form submissions
- **Modal System**: Accessible modal dialogs with backdrop blur

## 🛠️ Tech Stack

- **React 18**: Modern React with hooks and functional components
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework for rapid styling
- **Framer Motion**: Production-ready motion library for animations
- **React Hook Form**: Performant forms with easy validation
- **Lucide React**: Beautiful, customizable SVG icons

## 📁 Project Structure

```
hitched-web/
├── public/
│   └── heart.svg              # Favicon
├── src/
│   ├── components/
│   │   ├── Header.jsx         # Navigation header
│   │   ├── Hero.jsx           # Hero section
│   │   ├── WhyHitched.jsx     # Why choose Hitched
│   │   ├── Features.jsx       # Premium features
│   │   ├── OurStory.jsx       # Company story & algorithm
│   │   ├── Contact.jsx        # Contact form
│   │   ├── FAQs.jsx           # Frequently asked questions
│   │   ├── Footer.jsx         # Site footer
│   │   ├── LoginModal.jsx     # Login modal
│   │   └── SignupModal.jsx    # Signup modal
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles & Tailwind
├── index.html                 # HTML template
├── package.json               # Dependencies
├── tailwind.config.js         # Tailwind configuration
├── vite.config.js             # Vite configuration
└── README.md                  # This file
```

## 🎨 Design System

### Colors
- **Primary**: Warm reds (#dc2626, #b91c1c)
- **Secondary**: Elegant purples (#9333ea, #7c3aed)
- **Accent**: Inviting oranges (#ea580c, #c2410c)
- **Neutrals**: Professional grays (#374151, #6b7280)

### Typography
- **Headings**: Playfair Display (elegant serif)
- **Body**: Inter (clean sans-serif)
- **Responsive**: Fluid typography scaling

### Animations
- **Entrance**: Fade-in and slide-up animations
- **Hover**: Scale and translate effects
- **Loading**: Smooth spinners and transitions
- **Scroll**: Intersection Observer triggered animations

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   cd hitched-web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory, ready for deployment.

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 Key Features Implemented

### ✅ Core Requirements
- [x] Modern, elegant design with warm color palette
- [x] Fully responsive across all devices
- [x] Smooth animations and micro-interactions
- [x] All required sections (Hero, Why Hitched, Features, Our Story, Contact, FAQs)
- [x] Authentication modals with form validation
- [x] "Coming Soon" mobile app section
- [x] Premium features showcase
- [x] Contact form functionality
- [x] FAQ accordion system

### ✅ Technical Excellence
- [x] Clean, maintainable code structure
- [x] Proper error handling and loading states
- [x] Accessibility considerations
- [x] Performance optimizations
- [x] SEO-friendly structure

## 🔮 Future Enhancements

- **Backend Integration**: Connect forms to actual APIs
- **User Dashboard**: Member portal and profile management
- **Payment Processing**: Stripe integration for premium subscriptions
- **Real-time Features**: Live chat and notifications
- **Advanced Matching**: Enhanced algorithm with user feedback
- **Mobile App**: React Native version of the platform

## 📄 License

This project is created for demonstration purposes. Feel free to use it as a starting point for your own dating platform.

## 🤝 Contributing

This is a demo project, but suggestions and improvements are welcome!

---

**Built with ❤️ for meaningful connections**
