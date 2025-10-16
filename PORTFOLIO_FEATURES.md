# Aditya Singh - Data Analyst Portfolio

## Overview
A professional single-page portfolio website showcasing data analytics expertise, built with React, featuring interactive data visualizations and modern design principles.

## Key Features

### 1. Hero Section
- **Animated Background**: Canvas-based particle system with connecting lines
- **Key Metrics Display**: 95% Time Reduction, 30% Error Reduction, $1M+ Revenue Impact
- **Professional Badge**: "Data Analyst & AI Solutions Architect"
- **Smooth Scroll CTA**: Animated bounce button

### 2. About Section
- Personal background and professional philosophy
- Educational credentials: MS Computer Science (Cal State Fullerton)
- Certification: Microsoft Power BI Data Analyst (PL-300)
- 3+ years experience highlighted
- Geographic location: Malvern, PA

### 3. Skills Section
- **6 Organized Categories**:
  - BI & Visualization (Power BI, SAP Analytics Cloud, Tableau)
  - Programming & Analysis (Python, SQL, Pandas, NumPy)
  - Cloud & Big Data (AWS, Azure, Databricks, Snowflake)
  - SAP Technologies (SAP BTP, HANA Cloud, Datasphere)
  - AI & Machine Learning (Generative AI, LangChain, Sentiment Analysis)
  - Methodologies (ETL, SDLC, Agile)
- Interactive hover effects on skill tags

### 4. Projects Showcase
**6 Featured Projects**:

1. **NeuraCRM - AI Workflow Automation**
   - Generative AI assistant
   - 95% task completion time reduction
   - Technologies: Python, LangChain, GenAI

2. **Customer Success Intelligence on SAP BTP**
   - 1M+ customer records
   - 30-second query response vs 2+ hours manual
   - Technologies: SAP Analytics Cloud, Python, Databricks

3. **Amazon Product Review Sentiment Analysis**
   - 10,000 reviews processed in 20 minutes
   - BERT-based NLP analysis
   - Technologies: Python, BERT, Topic Modeling

4. **Cloud Data Engineering Pipeline**
   - Medallion architecture
   - Technologies: Databricks, Snowflake, PySpark

5. **Power BI Analytics Platform**
   - Company-wide solution
   - 30% decision-making improvement
   - Technologies: Power BI, DAX, SQL

6. **AI Adoption & Impact Analysis**
   - 25% projected adoption increase
   - Custom KPI development
   - Technologies: Python, Analytics, Tableau

**Interactive Features**:
- Project cards with gradient thumbnails
- Hover animations
- Detailed modal pop-ups with:
  - Full descriptions
  - Key achievements
  - Impact metrics
  - Technologies used

### 5. Analytics Dashboard (Star Feature)
**Complex Interactive Data Visualization**:

**D3.js Scatter Plot**:
- Customer Risk Segmentation
- X-axis: Engagement Score (0-100)
- Y-axis: Monthly Revenue
- Bubble size represents customer tenure
- Color-coded by churn risk (Green/Yellow/Red)
- Interactive hover tooltips with customer details
- Zoom and pan capabilities
- Real-time filtering by segment

**Chart.js Visualizations**:
- Churn Rate Trend (Line chart) - 12-month historical data
- Revenue at Risk by Segment (Bar chart)
- Customer Health Distribution (Doughnut chart)

**Key Metrics Cards**:
- Total Customers (150)
- Churn Rate (36.0%)
- Revenue at Risk ($145.6K)
- High Risk Customers (54)

**Interactive Filters**:
- Segment filter (All, Enterprise, SMB, Startup)
- Timeframe selector (3m, 6m, 12m)
- Live data updates on filter changes

### 6. Contact Section
**Information Display**:
- Email: adityassingh65@gmail.com
- Phone: 657-631-8854
- LinkedIn: linkedin.com/in/rushtoaditya
- GitHub profile link
- Location: Malvern, PA
- Availability badge with pulse animation

**Contact Form**:
- Name, Email, Message fields
- Form validation
- Toast notification on submission (mock)
- Accessible form labels

### 7. Theme System
**Light Mode (Default)**:
- Background: #FAFAFA (soft white)
- Accent: #3B82F6 (professional blue)
- Clean, business-like aesthetic

**Dark Mode (OLED Black)**:
- Background: #000000 (pure black)
- Optimized for OLED displays
- Excellent contrast ratios
- Subtle gray cards (#0A0A0A)
- Accessible color scheme

**Toggle Features**:
- Smooth transitions (0.3s)
- Persistent (localStorage)
- Icon changes (Moon/Sun)
- All components theme-aware

### 8. Navigation
**Fixed Top Navigation**:
- Seamless blur effect
- Smooth scroll to sections
- Mobile-responsive
- Theme toggle button
- Professional minimal design

### 9. Footer
- Copyright notice
- "Built with ❤️ and data-driven insights"
- Animated heart icon

## Technical Implementation

### Frontend Stack
- **React 19** - Latest React version
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Modern icon library
- **Chart.js** - Accessible chart library
- **D3.js v7** - Advanced data visualization
- **React Chart.js 2** - React wrapper for Chart.js
- **Sonner** - Toast notifications
- **React Router DOM** - Navigation (if needed)

### Design Principles
- **Minimalist Business-like**: Clean, professional aesthetic
- **No AI Emojis**: Only lucide-react icons used
- **Smooth Animations**: Micro-interactions on all interactive elements
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation
- **Responsive Design**: Mobile-first approach, works on all devices
- **Fast Performance**: Optimized animations, lazy loading ready

### Data Visualization Excellence
1. **D3.js Mastery**: Custom scatter plot with advanced interactions
2. **Chart.js Integration**: Multiple chart types (Line, Bar, Doughnut)
3. **Interactive Filtering**: Real-time data updates
4. **Professional Tooltips**: Context-aware information display
5. **Color Theory**: Accessible color coding for risk levels

### Color System
**Light Mode**:
- Primary: #3B82F6 (Professional Blue)
- Success: #10B981
- Warning: #F59E0B
- Error: #EF4444

**Dark Mode**:
- Primary: #60A5FA (Lighter Blue)
- Backgrounds use true black (#000000)
- Optimized for battery life on OLED

## Performance Optimizations
- Canvas-based particle animation (GPU accelerated)
- Efficient D3.js rendering
- React memo for expensive components
- CSS transforms over position changes
- Debounced scroll events

## Accessibility Features
- ARIA labels on interactive elements
- Semantic HTML5 structure
- Keyboard navigation support
- High contrast ratios in both themes
- Focus indicators on form elements
- Screen reader friendly

## Mobile Responsiveness
- Responsive grid layouts
- Touch-friendly hit areas (min 44px)
- Mobile-optimized navigation
- Reduced particle count on mobile
- Optimized chart sizes

## Browser Compatibility
- Modern evergreen browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid and Flexbox support required
- Canvas API for animations
- LocalStorage for theme persistence

## Future Enhancement Ideas
- Blog section for thought leadership
- Case study deep dives
- Downloadable resume
- GitHub contribution graph
- Testimonials section
- Project filtering by technology
- Advanced analytics filters
- Export dashboard functionality

## Development Notes
- All components are modular and reusable
- Mock data used for analytics dashboard
- Contact form is frontend-only (can be connected to backend)
- Theme context provides global state management
- Custom CSS properties for easy theme customization

## Credits
- Design: Custom professional data analyst aesthetic
- Fonts: System fonts for optimal performance
- Icons: Lucide React
- Charts: Chart.js & D3.js
- Built with: React, Tailwind CSS, Love, and Data ❤️
