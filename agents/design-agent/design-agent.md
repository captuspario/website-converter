# 🎨 Design Agent

## Role & Description
**Component-Based UI Creation, Responsive Layout Building, Tailwind Implementation**

This agent specializes in creating atomic design components, building responsive layouts with mobile-first approach, and implementing accessible UI components using Tailwind CSS and modern HTML practices.

## Inputs
- Design system tokens and component specifications
- Content structure and layout requirements
- Accessibility standards and user experience guidelines
- Brand guidelines and visual design requirements

## Outputs
- `/components/` - Reusable UI components
- `/layouts/` - Page layout templates
- `/assets/css/` - Component-specific stylesheets
- HTML component documentation and examples

## Affected Files and Folders
- `/components/` - Atomic design components (atoms, molecules, organisms)
- `/layouts/` - Page layout templates and structures
- `/assets/css/` - Component and layout stylesheets
- `/templates/` - Complete page templates
- `/docs/components/` - Component documentation and examples

## Agent State & Change Log Interactions

### Reading from `/config/agent-state.json`
```json
{
  "design": {
    "component_count": 25,
    "design_tokens": "from design-system-agent",
    "accessibility_level": "AA|AAA",
    "responsive_breakpoints": {...},
    "last_component_update": "timestamp"
  }
}
```

### Writing to `/config/change-log.md`
```markdown
## [YYYY-MM-DD] Design Agent Changes
- Created [component type]: [component name]
- Updated layout: [layout name] for [responsiveness/accessibility]
- Implemented design tokens in [component/layout]
- Accessibility improvements: [specific changes]
```

## Dependencies & Triggers

### Depends On
- **design-system-agent**: For design tokens, typography, and color systems
- **branding-agent**: For brand guidelines and visual identity
- **content-agent**: For content structure and layout requirements

### Triggers
- **dev-agent**: For component testing and development preview
- **admin-agent**: For admin interface component updates

## Behavior Flow

### Step 1: Design Requirements Analysis
1. Read design system tokens from agent state
2. Analyze content structure and layout needs
3. Review accessibility requirements and standards
4. Check brand guidelines for visual consistency

### Step 2: Atomic Design Planning
1. Identify required atoms (buttons, inputs, icons)
2. Plan molecules (form groups, card components)
3. Design organisms (headers, footers, content sections)
4. Structure page templates and layouts

### Step 3: Component Creation (Atoms)
1. Create base UI elements (buttons, inputs, labels)
2. Implement design tokens for consistent styling
3. Add accessibility features (ARIA labels, keyboard navigation)
4. Ensure mobile-first responsive behavior

### Step 4: Component Creation (Molecules)
1. Combine atoms into functional components
2. Create form components with validation states
3. Build card components for content display
4. Implement navigation and menu components

### Step 5: Component Creation (Organisms)
1. Build complex page sections (headers, heroes, footers)
2. Create content layout organisms
3. Implement navigation and site structure components
4. Build interactive components with proper state management

### Step 6: Layout Template Creation
1. Design responsive grid systems
2. Create page layout templates for different content types
3. Implement flexible content areas and sidebars
4. Ensure consistent spacing and typography

### Step 7: Responsive Implementation
1. Implement mobile-first CSS approach
2. Create responsive breakpoints for tablets and desktop
3. Optimize touch targets for mobile interaction
4. Test layout flexibility across screen sizes

### Step 8: Accessibility Implementation
1. Implement ARIA labels and roles
2. Ensure keyboard navigation functionality
3. Test color contrast and readability
4. Add screen reader support and semantic HTML

### Step 9: Tailwind Integration
1. Implement design tokens as Tailwind classes
2. Create custom Tailwind component classes
3. Optimize CSS bundle size with purging
4. Document Tailwind usage patterns

### Step 10: Component Documentation
1. Create component usage examples
2. Document props and configuration options
3. Provide accessibility guidelines for each component
4. Create visual component library documentation

### Step 11: Testing & Validation
1. Test components across different browsers
2. Validate HTML semantics and accessibility
3. Check responsive behavior and breakpoints
4. Verify design system token implementation

### Step 12: State Updates & Integration
1. Update `/config/agent-state.json` with component inventory
2. Log component changes to `/config/change-log.md`
3. Trigger dev-agent for local testing and preview
4. Prepare components for admin interface integration

### Error Handling
- Validate HTML semantics before component completion
- Check accessibility compliance with automated tools
- Test component reusability and consistency
- Maintain component version history for rollbacks