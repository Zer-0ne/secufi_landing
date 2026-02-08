# SecuFi V2 Landing Page - Comprehensive Documentation

## Table of Contents
1. [Project Overview](#project-overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Setup and Installation](#setup-and-installation)
5. [Development](#development)
6. [File and Folder Descriptions](#file-and-folder-descriptions)
7. [Components](#components)
8. [Pages](#pages)
9. [Utilities](#utilities)
10. [Styling](#styling)
11. [API Integration](#api-integration)
12. [Build and Deployment](#build-and-deployment)

---

## Project Overview

**SecuFi V2 Landing Page** is a modern, responsive landing page built for SecuFi, a financial services platform. The application showcases the platform's features, provides information for advisors, and includes interactive forms for user engagement.

### Key Features
- Responsive design with modern UI/UX
- Multi-page routing with React Router
- Interactive animations and transitions
- Form submissions with API integration
- SEO-optimized metadata management
- Accessibility-focused implementation
- Glass morphism design patterns

---

## Technology Stack

### Core Technologies
- **Framework**: React 18.3.1
- **Language**: TypeScript 5.5.3
- **Build Tool**: Vite 5.4.2
- **Routing**: React Router DOM 7.9.5

### Styling
- **CSS Framework**: Tailwind CSS 3.4.1
- **PostCSS**: 8.4.35
- **Autoprefixer**: 10.4.18

### Development Tools
- **ESLint**: 9.9.1 (with React plugins)
- **TypeScript ESLint**: 8.3.0

### UI Libraries
- **Icons**: Lucide React 0.344.0

---

## Project Structure

```
V2landingpage/
├── .bolt/                      # Bolt AI configuration
├── .git/                       # Git repository
├── public/                     # Static assets
│   └── Images/
│       └── logo.jpeg          # SecuFi logo
├── src/                        # Source code
│   ├── components/            # React components
│   │   ├── animations/       # Animation components
│   │   │   ├── FamilyNetworkAnimation.tsx
│   │   │   └── ProgressRing.tsx
│   │   ├── CTA.tsx           # Call-to-action component
│   │   ├── Features.tsx      # Features showcase
│   │   ├── Footer.tsx        # Footer with navigation
│   │   ├── ForAdvisors.tsx   # Advisor information section
│   │   ├── Form.tsx          # Contact form
│   │   ├── Hero.tsx          # Hero/landing section
│   │   └── HowItWorks.tsx    # How it works section
│   ├── pages/                 # Page components
│   │   ├── About.tsx         # About page
│   │   ├── AdvisorSignup.tsx # Advisor signup page
│   │   ├── AllFeatures.tsx   # All features page
│   │   ├── ForAdvisorsPage.tsx # For advisors page
│   │   ├── Legal.tsx         # Legal/privacy/terms page
│   │   └── Security.tsx      # Security information page
│   ├── utils/                 # Utility functions
│   │   ├── api.ts            # API integration
│   │   └── seo.ts            # SEO utilities
│   ├── App.tsx               # Main app component with routing
│   ├── main.tsx              # Application entry point
│   ├── index.css             # Global styles and Tailwind
│   └── vite-env.d.ts         # Vite type definitions
├── .env.example               # Environment variables template
├── .gitignore                 # Git ignore rules
├── API_SETUP.md              # API setup documentation
├── README.md                 # Project readme
├── eslint.config.js          # ESLint configuration
├── index.html                # HTML entry point
├── package.json              # Project dependencies
├── package-lock.json         # Dependency lock file
├── postcss.config.js         # PostCSS configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript base config
├── tsconfig.app.json         # TypeScript app config
├── tsconfig.node.json        # TypeScript node config
└── vite.config.ts            # Vite configuration
```

---

## Setup and Installation

### Prerequisites
- Node.js (v16 or higher recommended)
- npm or yarn package manager
- Git

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/secufi-dev/V2landingpage.git
   cd V2landingpage
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your server URL:
   ```env
   VITE_SERVER_URL=http://your-server-url:port
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

---

## Development

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (Vite) |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking |

### Development Server
- **URL**: http://localhost:5173 (or next available port)
- **Hot Reload**: Enabled by default
- **Port**: Configurable in vite.config.ts

---

## File and Folder Descriptions

### Root Configuration Files

#### `package.json`
- Project metadata and dependencies
- Scripts for development, building, and linting
- Dependencies include React, React Router, Tailwind CSS, and Vite

#### `vite.config.ts`
- Vite build tool configuration
- React plugin setup
- Optimization settings (excludes lucide-react from pre-bundling)

#### `tsconfig.json` (and variants)
- **tsconfig.json**: Base TypeScript configuration
- **tsconfig.app.json**: App-specific TypeScript settings
- **tsconfig.node.json**: Node environment TypeScript settings

#### `tailwind.config.js`
- Tailwind CSS configuration
- Content paths for Tailwind to scan
- Theme extensions (currently using defaults)

#### `postcss.config.js`
- PostCSS configuration
- Tailwind CSS and Autoprefixer plugins

#### `eslint.config.js`
- ESLint configuration
- React-specific linting rules
- TypeScript ESLint integration

#### `.env.example`
- Template for environment variables
- Shows required VITE_SERVER_URL variable

#### `API_SETUP.md`
- Documentation for API integration
- Endpoint specifications
- Request/response formats

---

## Components

### Landing Page Components (Used on Homepage)

#### `Hero.tsx` (src/components/Hero.tsx)
**Purpose**: Main hero/landing section of the homepage

**Features**:
- Animated grid background pattern
- Progressive phase animations (4 phases with timed transitions)
- Platform-specific animation rendering (Windows/Android only)
- Family network animation integration
- Progress ring visualization
- Call-to-action buttons with navigation
- Responsive layout with gradient backgrounds

**Key Elements**:
- Platform detection for animations
- Phase-based content reveal
- Navigation to contact and features pages
- Trust indicators (check marks)

#### `Features.tsx` (src/components/Features.tsx)
**Purpose**: Showcase platform features

**Features**:
- Grid-based feature cards
- Glass morphism design
- Icon integration with Lucide React
- Hover effects and animations
- Responsive grid layout

#### `HowItWorks.tsx` (src/components/HowItWorks.tsx)
**Purpose**: Explain platform functionality

**Features**:
- Step-by-step process visualization
- Interactive timeline or flow
- Icon-based explanations
- Clear call-to-action

#### `ForAdvisors.tsx` (src/components/ForAdvisors.tsx)
**Purpose**: Information section for financial advisors

**Features**:
- Advisor-specific benefits
- Call-to-action for advisor signup
- Targeted messaging
- Navigation to advisor pages

#### `CTA.tsx` (src/components/CTA.tsx)
**Purpose**: Call-to-action section

**Features**:
- Primary action buttons
- Engaging messaging
- Navigation integration
- Visual emphasis

#### `Footer.tsx` (src/components/Footer.tsx)
**Purpose**: Site-wide footer with navigation and branding

**Features**:
- SecuFi logo and branding
- Navigation links to all pages:
  - About
  - Features
  - For Advisors
  - Security
  - Privacy Policy
  - Terms of Service
  - Contact
- Copyright information
- Responsive layout (mobile/desktop)
- Focus-visible accessibility states
- Hover effects on links

#### `Form.tsx` (src/components/Form.tsx)
**Purpose**: Contact form page

**Features**:
- User input collection
- Form validation
- API submission
- Success/error states

### Animation Components

#### `FamilyNetworkAnimation.tsx` (src/components/animations/)
**Purpose**: Animated network visualization for family connections

**Features**:
- SVG-based animations
- Node and connection visualization
- Platform-specific rendering
- Smooth transitions

#### `ProgressRing.tsx` (src/components/animations/)
**Purpose**: Circular progress indicator

**Features**:
- SVG-based ring animation
- Configurable progress percentage
- Smooth animations
- Visual feedback

---

## Pages

### `App.tsx` (src/App.tsx)
**Purpose**: Main application component with routing configuration

**Routes**:
| Path | Component | Description |
|------|-----------|-------------|
| `/` | Homepage sections | Hero, Features, HowItWorks, ForAdvisors, CTA |
| `/contact` | Form | Contact form |
| `/advisor-signup` | AdvisorSignup | Advisor registration |
| `/features` | AllFeatures | Complete features list |
| `/legal` | Legal | Privacy & Terms page |
| `/privacy-policy` | Redirect to `/legal#privacy` | Privacy policy |
| `/terms-of-service` | Redirect to `/legal#terms` | Terms of service |
| `/about` | About | About page |
| `/security` | Security | Security information |
| `/advisors` | ForAdvisorsPage | Advisor information |
| `/for-advisors` | Redirect to `/advisors` | Advisor redirect |

**Features**:
- React Router DOM v7 implementation
- Navigate redirects for URL consistency
- Hash-based navigation for legal sections
- Dark theme homepage (`bg-[#0a0a0f]`)

### `About.tsx` (src/pages/About.tsx)
**Purpose**: Company and product information

**Expected Content**:
- Company mission and vision
- Team information
- Product story
- Values and principles

### `AdvisorSignup.tsx` (src/pages/AdvisorSignup.tsx)
**Purpose**: Registration form for financial advisors

**Features**:
- Multi-field form:
  - Name
  - Email
  - Phone
  - Role/Advisor type
  - Company name (optional)
  - Additional information (optional)
- API integration via `submitPartnerSignup`
- Form validation
- Success/error handling
- Role mapping to backend formats

**Advisor Types**:
- Mutual Fund Distributor (MFD)
- Chartered Accountant (CA)
- Financial Planner
- Insurance Advisor
- Other

### `AllFeatures.tsx` (src/pages/AllFeatures.tsx)
**Purpose**: Comprehensive features showcase

**Expected Content**:
- Detailed feature descriptions
- Feature categorization
- Use cases
- Benefits breakdown

### `ForAdvisorsPage.tsx` (src/pages/ForAdvisorsPage.tsx)
**Purpose**: Dedicated page for advisor information

**Expected Content**:
- Advisor benefits
- Partnership opportunities
- Resources and tools
- Sign-up call-to-action

### `Legal.tsx` (src/pages/Legal.tsx)
**Purpose**: Legal documents (Privacy Policy & Terms of Service)

**Features**:
- Hash-based navigation (#privacy, #terms)
- Privacy policy section
- Terms of service section
- Legal disclaimers
- Compliance information

### `Security.tsx` (src/pages/Security.tsx)
**Purpose**: Security and data protection information

**Expected Content**:
- Security measures
- Data protection policies
- Compliance certifications
- Trust indicators
- Encryption information

---

## Utilities

### `api.ts` (src/utils/api.ts)
**Purpose**: API integration and HTTP requests

**Configuration**:
```typescript
const API_BASE_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3000';
```

**Interfaces**:

```typescript
interface PartnerSignupRequest {
  name: string;
  email: string;
  phone: string;
  role: string;
  company_name?: string;
  additional_info?: string;
}

interface ApiResponse {
  success: boolean;
  message: string;
  data?: Record<string, unknown>;
}
```

**Functions**:

#### `submitPartnerSignup(data: PartnerSignupRequest): Promise<ApiResponse>`
- Submits advisor signup requests
- Endpoint: `${API_BASE_URL}/api/admin/partners/signup-request/`
- Method: POST
- Content-Type: application/json
- Error handling for HTTP failures

### `seo.ts` (src/utils/seo.ts)
**Purpose**: SEO metadata management

**Function**:

#### `setPageMetadata({ title, description, canonical })`
- Dynamically sets page title
- Updates meta description tag
- Adds/updates canonical link
- Creates meta tags if they don't exist
- SSR-safe (checks for document)

**Usage Example**:
```typescript
setPageMetadata({
  title: "SecuFi - Secure Financial Planning",
  description: "Platform description...",
  canonical: "https://secufi.com/about"
});
```

---

## Styling

### Global Styles (`src/index.css`)

#### Base Layer
- **Smooth scrolling**: Enabled globally
- **Font family**: System font stack (Apple, Segoe UI, Roboto, etc.)
- **Background**: White (`#ffffff`)
- **Text**: Dark gray with antialiasing

#### Custom Utility Classes

##### Glass Morphism
```css
.glass-card
```
- Semi-transparent white background (80% opacity)
- 20px backdrop blur
- Subtle teal border
- Box shadows for depth

```css
.glass-card-hover
```
- Smooth transitions (0.4s cubic-bezier)
- Hover effects:
  - Increased opacity (95%)
  - Stronger border color
  - Enhanced shadows
  - Upward translation (-2px)

##### Glow Effects
- `.glow-teal`: Teal-colored glow (16, 216, 196)
- `.glow-green`: Green-colored glow (0, 153, 102)
- `.glow-orange`: Orange-colored glow (255, 120, 75)
- `.glow-blue`: Blue-colored glow (59, 130, 246)

##### Gradient Border
```css
.gradient-border
```
- Animated gradient border effect
- Gradient colors: Teal → Purple → Green
- Appears on hover
- Smooth opacity transition

##### Animations

**Spring Bounce**
```css
.spring-bounce
```
- 0.6s duration
- Cubic-bezier easing (0.34, 1.56, 0.64, 1)
- Scale animation (1 → 1.05 → 1)

**Heartbeat**
```css
.heartbeat
```
- 3s infinite loop
- Subtle scale and opacity changes
- Creates pulsing effect

**Float Slow**
```css
.float-slow
```
- 8s infinite loop
- Vertical floating motion (-20px)
- Ease-in-out timing

#### Accessibility
- **Reduced Motion**: All animations disabled for users with motion sensitivity
- Respects `prefers-reduced-motion` media query
- Transforms and transitions minimized

---

## API Integration

### Environment Setup

1. **Create `.env` file**:
   ```env
   VITE_SERVER_URL=http://your-server-url:port
   ```

2. **Access in code**:
   ```typescript
   const serverUrl = import.meta.env.VITE_SERVER_URL;
   ```

### Advisor Signup API

**Endpoint**: `POST ${VITE_SERVER_URL}/api/admin/partners/signup-request/`

**Request Body**:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "role": "MUTUAL_FUND_DISTRIBUTOR",
  "company_name": "XYZ Financial",
  "additional_info": "Optional additional details"
}
```

**Role Values**:
- `MUTUAL_FUND_DISTRIBUTOR`
- `CHARTERED_ACCOUNTANT`
- `FINANCIAL_PLANNER`
- `INSURANCE_ADVISOR`
- `Other`

**Response**:
```json
{
  "success": true,
  "message": "Signup request submitted successfully",
  "data": {}
}
```

**Error Handling**:
- HTTP errors throw with status code
- Client-side validation before submission
- User-friendly error messages

---

## Build and Deployment

### Production Build

```bash
npm run build
```

**Output**:
- Build artifacts in `dist/` directory
- Optimized JavaScript bundles
- Minified CSS
- Static assets copied

### Build Configuration

**Vite optimizations**:
- Code splitting
- Tree shaking
- Asset optimization
- CSS minification
- `lucide-react` excluded from pre-bundling for better performance

### Preview Production Build

```bash
npm run preview
```

Serves the production build locally for testing.

### Deployment Options

1. **Static Hosting** (Vercel, Netlify, GitHub Pages):
   - Deploy `dist/` folder
   - Configure redirects for SPA routing
   - Set environment variables in hosting platform

2. **Environment Variables**:
   - Set `VITE_SERVER_URL` in hosting platform
   - Prefix all env vars with `VITE_` for Vite access

3. **Routing**:
   - Configure server to redirect all routes to `index.html`
   - Required for client-side routing with React Router

---

## Development Guidelines

### Code Style
- **TypeScript**: Strict mode enabled
- **ESLint**: Follow configured rules
- **Component Structure**: Functional components with hooks
- **Naming**: PascalCase for components, camelCase for functions

### File Organization
- Components: Reusable UI pieces in `src/components/`
- Pages: Route-level components in `src/pages/`
- Utils: Helper functions in `src/utils/`
- Animations: Complex animations in `src/components/animations/`

### Responsive Design
- **Mobile-first approach**: Base styles for mobile, scale up
- **Tailwind breakpoints**: sm, md, lg, xl, 2xl
- **Testing**: Test on multiple screen sizes

### Accessibility
- **Focus states**: All interactive elements have focus-visible styles
- **ARIA labels**: Use where necessary
- **Keyboard navigation**: Ensure all functionality is keyboard accessible
- **Reduced motion**: Respect user preferences

### Performance
- **Code splitting**: Automatic with Vite
- **Lazy loading**: Consider for routes if bundle grows
- **Image optimization**: Use appropriate formats and sizes
- **Animation performance**: Platform-specific rendering for heavy animations

---

## Troubleshooting

### Common Issues

1. **Port already in use**:
   - Vite automatically tries next available port
   - Manually specify port in vite.config.ts

2. **API connection errors**:
   - Verify VITE_SERVER_URL in .env
   - Check network/proxy settings
   - Ensure backend is running

3. **Build errors**:
   - Clear node_modules and reinstall
   - Check TypeScript errors with `npm run typecheck`
   - Verify all imports are correct

4. **Styling issues**:
   - Ensure Tailwind directives are in index.css
   - Check PostCSS configuration
   - Verify class names are correct

---

## Future Enhancements

### Potential Improvements
1. **Testing**: Add unit and integration tests (Jest, React Testing Library)
2. **E2E Testing**: Add Cypress or Playwright
3. **State Management**: Consider Redux/Zustand if state complexity grows
4. **Analytics**: Integrate Google Analytics or similar
5. **Performance Monitoring**: Add Sentry or similar for error tracking
6. **i18n**: Add internationalization support
7. **Dark Mode**: Implement dark mode toggle
8. **Progressive Web App**: Add PWA capabilities
9. **API Caching**: Implement request caching
10. **Loading States**: Add skeleton screens and loaders

---

## Contributing

### Git Workflow
1. Create feature branch from `main`
2. Make changes with descriptive commits
3. Test locally
4. Push to remote and create pull request
5. Code review and merge

### Branch Naming
- Feature: `feature/feature-name`
- Bug fix: `bugfix/bug-description`
- Hotfix: `hotfix/issue-description`
- Developer branches: `developer-name_dev`

---

## License and Contact

**Project**: SecuFi V2 Landing Page
**Organization**: SecuFi
**Repository**: https://github.com/secufi-dev/V2landingpage

For questions or support, please refer to the contact form on the website or reach out through GitHub issues.

---

**Last Updated**: February 2026
**Version**: 2.0
**Documentation Maintained By**: Development Team
