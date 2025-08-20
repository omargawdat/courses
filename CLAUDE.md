# Project Guidelines - Static Educational Website

## Project Overview
This is a static educational website built for personal use to explain concepts and share knowledge. The site uses modern web technologies to create an efficient, maintainable learning platform.

## Tech Stack
- **Framework**: Next.js (Static Site Generation)
- **Content**: MDX (Markdown + React components)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Purpose**: Educational content and concept explanations

## Development Guidelines

### Code Style
- Use TypeScript for all JavaScript files
- Follow React functional component patterns
- Use Tailwind CSS for all styling (no custom CSS unless absolutely necessary)
- Prefer composition over inheritance
- Keep components small and focused

### File Organization
- `/pages` - Next.js pages and routing
- `/components` - Reusable React components
- `/content` - MDX files for educational content
- `/public` - Static assets (images, icons, etc.)
- `/styles` - Global styles and Tailwind configuration

### MDX Content Guidelines
- Use consistent heading hierarchy (H1 for page title, H2 for sections, etc.)
- Include interactive examples where possible using React components
- Keep content focused and educational
- Use code blocks with proper syntax highlighting
- Include practical examples and explanations

### Component Development
- Create reusable components for common educational patterns
- Build interactive demonstrations and examples
- Use TypeScript interfaces for all props
- Implement responsive design with Tailwind CSS
- Focus on accessibility and semantic HTML

### Build Commands
- `npm run dev` - Start development server
- `npm run build` - Build static site
- `npm run start` - Preview built site
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript compiler check

### Performance Considerations
- Optimize images and assets
- Use Next.js built-in optimizations
- Keep bundle size minimal
- Implement proper SEO metadata
- Ensure fast loading times

## Content Strategy
- Focus on clear, concise explanations
- Use visual aids and interactive examples
- Structure content for easy navigation
- Include practical applications
- Maintain consistent tone and style