# ReactBlog - Modern Blogging Platform

## Overview
ReactBlog is a modern, responsive blogging platform built with React and styled with Tailwind CSS. It provides a clean and intuitive interface for reading, searching, and creating blog posts about React, JavaScript, CSS, and web development topics. The application features a component-based architecture with state management and routing capabilities.

## Features

### Core Functionality
- **Blog Homepage:** Grid-based blog listing with featured articles on React, JavaScript, Tailwind CSS, and web development best practices.
- **Search Functionality:** Real-time search filter to find articles by title.
- **Blog Details Page:** Full article view with featured image, publication date, category badge, and complete content.
- **Create Blog:** User-friendly form to publish new blog posts with title, description, content, image URL, and category.
- **Like Feature:** Interactive heart icon to like/unlike blog posts.
- **Navigation:** Fixed responsive navbar with smooth page transitions.
- **Mobile Menu:** Hamburger menu for mobile devices with full navigation access.

### Pages
- **Home:** Hero section with search bar and blog card grid
- **Blog Details:** Individual blog post view with image, date, category, and full content
- **About:** Information about ReactBlog's mission and offerings
- **Contact:** Contact form for user feedback and inquiries
- **Create Blog:** Form to publish new articles with validation

### UI Components
- **Navbar:** Responsive navigation with logo, menu items, and create button
- **BlogCard:** Reusable blog card component with image, title, description, read more link, and like button
- **Footer:** Site footer with quick links, social connections, and subscription form

## Technologies Used
- **Frontend:** React (useState, props, conditional rendering)
- **Styling:** Tailwind CSS (utility-first CSS framework)
- **Icons:** Lucide React (Heart, ArrowRight, Search, Menu, X, Plus)
- **State Management:** React useState hook for local state
- **Routing:** Client-side routing with conditional page rendering

## Features Implementation
### Blog Data Structure
{
id: number,
title: string,
description: string,
content: string,
image: string (URL),
category: string,
date: string
}

### State Management
- **currentPage:** Tracks active page (home, details, about, contact, create)
- **blogs:** Array of blog objects with prepopulated and user-created posts
- **selectedBlogId:** ID of the blog post being viewed
- **searchTerm:** User search input for filtering blogs
- **liked:** Local like state for each blog card

## How to Run
1. Install dependencies: `npm install`
2. Install required packages: `npm install lucide-react`
3. Start development server: `npm start`
4. Application runs at `http://localhost:3000`

## File Structure
src/
├── App.jsx               # Main app component with routing logic
├── components/
│   ├── Navbar.jsx        # Navigation bar with responsive menu
│   ├── BlogCard.jsx      # Reusable blog card component
│   └── Footer.jsx        # Site footer
├── pages/
│   ├── Home.jsx          # Homepage with search and blog grid
│   ├── BlogDetails.jsx   # Individual blog post view
│   ├── About.jsx         # About page
│   ├── Contact.jsx       # Contact form page
│   └── CreateBlog.jsx    # Blog creation form
└── data/
    └── blogData.js       # Initial blog posts data


## Key Features Details

### Blog Creation
- Validates required fields (title, description, content)
- Auto-generates timestamp and ID for new posts
- Supports custom image URLs or fallback to placeholder images
- Adds new blogs to the top of the homepage feed

### Search & Filter
- Real-time case-insensitive search
- Filters blogs by title match
- Updates results instantly as user types

### Responsive Design
- Mobile-first approach with Tailwind CSS
- Grid layout adapts to screen size (1 column mobile, 3 columns desktop)
- Hamburger menu for mobile navigation
- Touch-friendly buttons and interactions

## Sample Blog Topics
- Getting Started with React Hooks
- Mastering Tailwind CSS
- JavaScript ES6 Features You Should Know
- React Performance Optimization
- Web Development Best Practices
- CSS Grid vs Flexbox

## Author
- **Name:** Soham Kachale
- **Contact:** sohamkachale7@gmail.com
- **Location:** Pune, Maharashtra
- **GitHub:** https://github.com/sohamkachale

---

This README provides a comprehensive overview of the ReactBlog platform including features, technologies, setup instructions, and project structure.

