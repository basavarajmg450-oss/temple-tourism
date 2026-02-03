# Sri Mallikarjuna Swamy Temple - Official Website

A production-ready, professional website for Sri Mallikarjuna Swamy Temple located in Mrugavadhe, Shivamogga District, Karnataka. This website serves as a comprehensive digital gateway for devotees, tourists, and pilgrims seeking spiritual guidance and travel information.

## 🏛️ About the Temple

Sri Mallikarjuna Swamy Temple is dedicated to Lord Shiva and is a significant pilgrimage site in Karnataka. The temple features Dravidian architecture and hosts various religious ceremonies throughout the year.

**Location:** Mrugavadhe Village, Shivamogga District, Karnataka - 577227, India
**Coordinates:** 13.9285° N, 75.5679° E

## ✨ Features

### Core Functionality
- **Comprehensive Temple Information**: History, architecture, deities, and significance
- **Visitor Guidelines**: Timings, rules, dress code, and accessibility information
- **Travel & Location**: Detailed directions, transportation options, and nearby attractions
- **Accommodation**: Temple dharmashala and nearby lodging options
- **Events & Festivals**: Calendar of religious events and celebrations
- **Contact System**: Secure contact form with validation

### Technical Features
- **Fully Responsive**: Mobile-first design optimized for all devices
- **SEO Optimized**: Meta tags, structured data, and semantic HTML
- **Fast Loading**: Optimized images and efficient code structure
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Security**: Form validation and protection against spam
- **Performance**: Lighthouse score optimized for production use

## 🛠️ Technology Stack

- **Framework**: Next.js 13+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel / Netlify
- **Architecture**: Server-side rendering with static generation

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd temple-tourism
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
temple-tourism/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Home page
│   ├── temple/page.tsx          # Temple details
│   ├── visit/page.tsx           # Visitor information
│   ├── travel/page.tsx          # Travel & location
│   ├── stay/page.tsx            # Accommodation
│   ├── events/page.tsx          # Festivals & events
│   ├── contact/page.tsx         # Contact page
│   └── api/contact/route.ts     # Contact form API
├── components/                   # Reusable components
│   ├── Navbar.tsx               # Navigation bar
│   ├── Footer.tsx               # Site footer
│   ├── Hero.tsx                 # Hero section
│   └── Section.tsx              # Content sections
├── data/                        # Static data files
│   ├── temple.json              # Temple information
│   ├── events.json              # Festival data
│   └── accommodation.json       # Lodging information
├── public/                      # Static assets
│   └── images/                  # Temple images (to be uploaded)
├── styles/
│   └── globals.css              # Global styles
├── tailwind.config.ts           # Tailwind configuration
├── next.config.js              # Next.js configuration
└── README.md                    # This file
```

## 🎨 Design Decisions

### Color Palette
- **Primary**: Amber (#d97706) - Represents spirituality and tradition
- **Secondary**: Warm grays and whites for readability
- **Accent**: Contextual colors for different sections

### Typography
- **Primary Font**: System fonts for optimal performance
- **Hierarchy**: Clear heading structure for SEO and accessibility

### Layout
- **Mobile-First**: Responsive design starting from mobile devices
- **Grid System**: CSS Grid and Flexbox for modern layouts
- **Spacing**: Consistent spacing scale using Tailwind utilities

## 🔍 SEO Strategy

### On-Page SEO
- **Meta Tags**: Comprehensive title, description, and Open Graph tags
- **Structured Data**: JSON-LD for temple information
- **Heading Hierarchy**: Proper H1-H6 structure
- **Keywords**: Relevant local and spiritual keywords

### Technical SEO
- **Performance**: Optimized images and code splitting
- **Mobile-Friendly**: Responsive design
- **Fast Loading**: Minimal dependencies and efficient rendering
- **Security**: HTTPS and secure forms

### Content SEO
- **Local Keywords**: Shivamogga, Karnataka, Mrugavadhe
- **Spiritual Keywords**: Temple, pilgrimage, Shiva temple
- **Long-tail Keywords**: Temple timings, accommodation near temple

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect Repository**
   ```bash
   # Push to GitHub
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy on Vercel**
   - Import project from GitHub
   - Configure build settings (automatic)
   - Add custom domain if needed

### Netlify

1. **Build Command**: `npm run build`
2. **Publish Directory**: `.next`
3. **Environment Variables**: Configure if needed

## 📊 Performance Optimization

### Images
- Use WebP format with fallbacks
- Implement lazy loading
- Optimize sizes for different devices

### Code
- Tree shaking enabled
- Code splitting for routes
- Minimal JavaScript bundle

### Caching
- Static asset caching
- API response caching
- Service worker for offline functionality

## 🔒 Security Measures

- **Form Validation**: Client and server-side validation
- **Rate Limiting**: API endpoint protection
- **HTTPS**: Secure communication
- **Input Sanitization**: XSS protection
- **CSRF Protection**: Form security tokens

## 📱 Accessibility Features

- **WCAG 2.1 AA Compliance**: Screen reader support
- **Keyboard Navigation**: Full keyboard accessibility
- **Color Contrast**: High contrast ratios
- **Alt Text**: Descriptive image alternatives
- **Focus Management**: Clear focus indicators

## 🔧 Maintenance

### Content Updates
- Edit JSON files in `/data` folder for static content
- Update images in `/public/images`
- Modify components for layout changes

### Adding New Features
- Follow Next.js App Router conventions
- Maintain TypeScript strict mode
- Test responsiveness on multiple devices

## 📞 Support

For technical support or content updates:
- **Temple Administration**: Contact temple office
- **Technical Issues**: Check GitHub issues
- **Content Updates**: Update data files and redeploy

## 📄 License

This project is developed for Sri Mallikarjuna Swamy Temple Trust and is intended for non-commercial, religious, and informational purposes.

---

**Built with ❤️ for spiritual enlightenment and cultural preservation**