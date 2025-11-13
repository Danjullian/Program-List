# MIMAROPA EduAdmin Frontend - Project Documentation

## Overview

This is a modern, responsive React + TypeScript frontend application for the MIMAROPA Regional Program Management System. The application provides an intuitive interface for managing educational programs, schools, students, and analytics across the MIMAROPA region.

## ✨ Features Implemented

### 1. Dashboard (Main Page)
- **Statistics Overview**: Three key metric cards showing:
  - Total Schools (45 across MIMAROPA)
  - Total Programs (312 active academic programs)
  - Active Enrollments (8,934 current semester)
  
- **Programs by Province**: Interactive cards displaying:
  - Mindoro Oriental: 12 schools, 68 programs
  - Mindoro Occidental: 8 schools, 45 programs
  - Marinduque: 9 schools, 52 programs
  - Romblon: 7 schools, 38 programs

- **Institution Types**: Breakdown by classification:
  - LUC (Local University Colleges): 18 institutions, 142 programs
  - SUC (State University Colleges): 15 institutions, 128 programs
  - Private Institutions: 12 institutions, 42 programs

### 2. Navigation & Layout
- **Fixed Header**: Contains logo, region badge, notification bell, and settings icon
- **Sidebar Navigation**: Quick access to all main sections
  - Dashboard
  - Schools
  - Programs
  - Students
  - Analytics
  - History

### 3. Responsive Design
- Mobile-friendly layout
- Adaptive grid system
- Touch-optimized interactions

## 🛠 Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.x | UI Framework |
| TypeScript | 4.x | Type Safety |
| React Router | 6.x | Client-side Routing |
| React Icons | Latest | Icon Library |
| CSS3 | - | Styling |

## 📁 Project Structure

```
frontend/
├── public/                     # Static files
├── src/
│   ├── components/            # Reusable components
│   │   ├── Header/           # Top navigation bar
│   │   │   ├── Header.tsx
│   │   │   └── Header.css
│   │   ├── Sidebar/          # Side navigation menu
│   │   │   ├── Sidebar.tsx
│   │   │   └── Sidebar.css
│   │   ├── Layout/           # Main layout wrapper
│   │   │   ├── Layout.tsx
│   │   │   └── Layout.css
│   │   ├── StatsCard/        # Statistics display cards
│   │   │   ├── StatsCard.tsx
│   │   │   └── StatsCard.css
│   │   ├── ProvinceCard/     # Province information cards
│   │   │   ├── ProvinceCard.tsx
│   │   │   └── ProvinceCard.css
│   │   └── InstitutionCard/  # Institution type cards
│   │       ├── InstitutionCard.tsx
│   │       └── InstitutionCard.css
│   ├── pages/                # Page components
│   │   ├── Dashboard/        # Main dashboard page
│   │   │   ├── Dashboard.tsx
│   │   │   └── Dashboard.css
│   │   ├── Schools/          # Schools management page
│   │   │   ├── Schools.tsx
│   │   │   └── Schools.css
│   │   ├── Programs/         # Programs management page
│   │   │   └── Programs.tsx
│   │   ├── Students/         # Students management page
│   │   │   └── Students.tsx
│   │   ├── Analytics/        # Analytics page
│   │   │   └── Analytics.tsx
│   │   └── History/          # History page
│   │       └── History.tsx
│   ├── App.tsx               # Main app component with routing
│   ├── App.css               # Global app styles
│   ├── index.tsx             # Entry point
│   └── index.css             # Global styles
├── package.json              # Dependencies
├── tsconfig.json            # TypeScript configuration
└── README.md                # Project documentation
```

## 🚀 Getting Started

### Prerequisites
- Node.js v14 or higher
- npm or yarn package manager

### Installation Steps

1. **Navigate to the frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Access the application:**
   Open your browser and navigate to `http://localhost:3000`

## 📦 Available Scripts

- `npm start` - Starts the development server (localhost:3000)
- `npm test` - Runs the test suite
- `npm run build` - Creates production build
- `npm run eject` - Ejects from Create React App (irreversible)

## 🎨 Design System

### Color Palette

```css
/* Primary Colors */
--primary-blue: #4F46E5
--primary-purple: #7C3AED
--primary-green: #059669
--primary-red: #DC2626
--primary-pink: #DB2777

/* Neutral Colors */
--gray-50: #f9fafb
--gray-100: #f3f4f6
--gray-200: #e5e7eb
--gray-400: #9ca3af
--gray-600: #6b7280
--gray-700: #374151
--gray-900: #1f2937

/* Background */
--bg-primary: #ffffff
--bg-secondary: #f5f7fa
```

### Typography

- **Headings**: System font stack (-apple-system, BlinkMacSystemFont, 'Segoe UI', etc.)
- **Body**: Same as headings for consistency
- **Font Weights**: 
  - Regular: 400
  - Medium: 500
  - Semibold: 600
  - Bold: 700

### Spacing Scale

- 0.25rem (4px)
- 0.5rem (8px)
- 0.75rem (12px)
- 1rem (16px)
- 1.5rem (24px)
- 2rem (32px)
- 3rem (48px)

### Border Radius

- Small: 8px
- Medium: 10px
- Large: 12px

## 🧩 Component Documentation

### StatsCard
Displays key metrics with an icon and colored background.

**Props:**
- `title: string` - Card title
- `value: string` - Main metric value
- `subtitle: string` - Descriptive text
- `icon: ReactNode` - Icon component
- `color: string` - Background color

### ProvinceCard
Shows province information with school and program counts.

**Props:**
- `name: string` - Province name
- `schools: number` - Number of schools
- `programs: number` - Number of programs
- `color: string` - Icon background color

### InstitutionCard
Displays institution type with program statistics.

**Props:**
- `name: string` - Institution abbreviation
- `subtitle: string` - Full institution name
- `programs: number` - Institution count
- `totalPrograms: number` - Total programs
- `color: string` - Icon background color

## 🔄 Routing

The application uses React Router v6 for client-side routing:

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Dashboard | Main overview page |
| `/schools` | Schools | Schools management |
| `/programs` | Programs | Programs management |
| `/students` | Students | Students management |
| `/analytics` | Analytics | Analytics dashboard |
| `/history` | History | Activity history |

## 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 768px) { ... }

/* Tablet */
@media (max-width: 1024px) { ... }

/* Desktop */
@media (min-width: 1025px) { ... }
```

## 🔮 Future Enhancements

### Phase 1 - Core Functionality
- [ ] Complete CRUD operations for Schools
- [ ] Complete CRUD operations for Programs
- [ ] Complete CRUD operations for Students
- [ ] Search and filter functionality
- [ ] Pagination for large datasets

### Phase 2 - Enhanced Features
- [ ] Data visualization with charts (using Chart.js or Recharts)
- [ ] Export data to CSV/Excel
- [ ] Print reports functionality
- [ ] Advanced filtering with multiple criteria
- [ ] Bulk operations

### Phase 3 - User Management
- [ ] User authentication (login/logout)
- [ ] Role-based access control
- [ ] User profile management
- [ ] Activity logging

### Phase 4 - Advanced Features
- [ ] Real-time updates with WebSocket
- [ ] Dark mode support
- [ ] Multi-language support
- [ ] Offline mode with PWA
- [ ] Mobile app version

### Phase 5 - Analytics
- [ ] Interactive dashboards
- [ ] Custom report builder
- [ ] Data comparison tools
- [ ] Predictive analytics
- [ ] Trend analysis

## 🐛 Known Issues

Currently, there are no known issues. This is a fresh implementation.

## 🤝 Contributing

To contribute to this project:

1. Create a new branch for your feature
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📝 Development Guidelines

### Code Style
- Use TypeScript for type safety
- Follow React best practices
- Use functional components with hooks
- Keep components small and focused
- Use descriptive variable names

### Component Structure
```tsx
import React from 'react';
import './ComponentName.css';

interface ComponentNameProps {
  // Props definition
}

const ComponentName: React.FC<ComponentNameProps> = ({ prop1, prop2 }) => {
  // Component logic
  
  return (
    // JSX
  );
};

export default ComponentName;
```

### CSS Conventions
- Use BEM naming convention
- Keep styles scoped to components
- Use CSS variables for theme values
- Mobile-first responsive design

## 📞 Support

For issues or questions, please contact the development team.

## 📄 License

This project is part of the MIMAROPA Regional Program Management System.

---

**Last Updated:** October 30, 2025  
**Version:** 1.0.0  
**Status:** ✅ Initial Implementation Complete
