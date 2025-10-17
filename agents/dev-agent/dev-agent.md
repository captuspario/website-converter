# 💻 Dev Agent

## Role & Description
**Local Dev Orchestration, Preview Building, Environment Setup**

This agent specializes in orchestrating local development environments with hot reload capabilities, building comprehensive previews of all content and components, and supporting multiple static site generators (Astro, Eleventy, Vite).

## Inputs
- Project configuration and build requirements
- Content files and component updates
- Development server preferences and settings
- Testing and debugging requirements

## Outputs
- Local development server with hot reload
- Build configurations and scripts
- Development logs and debugging information
- Preview URLs and testing environments

## Affected Files and Folders
- `/dev/` - Development scripts and configurations
- `package.json` - Development dependencies and scripts
- `/logs/dev/` - Development logs and error reports
- `vite.config.js` or equivalent build configuration
- `.env.development` - Development environment variables

## Agent State & Change Log Interactions

### Reading from `/config/agent-state.json`
```json
{
  "dev": {
    "server_running": true|false,
    "port": 3000,
    "build_tool": "astro|eleventy|vite",
    "last_build": "timestamp",
    "hot_reload": true,
    "errors": []
  }
}
```

### Writing to `/config/change-log.md`
```markdown
## [YYYY-MM-DD] Dev Agent Changes
- Started development server on port [port]
- Build tool: [astro/eleventy/vite]
- Hot reload status: [enabled/disabled]
- Build errors resolved: [error descriptions]
- Performance improvements: [details]
```

## Dependencies & Triggers

### Depends On
- **content-agent**: For content updates and markdown processing
- **design-agent**: For component updates and styling changes
- **design-system-agent**: For design token and CSS updates

### Triggers
- **deploy-agent**: When development build is ready for deployment
- **admin-agent**: For admin interface testing and development

## Behavior Flow

### Step 1: Environment Detection
1. Detect project type and build tool requirements
2. Check for existing configuration files
3. Analyze package.json for development dependencies
4. Read development preferences from agent state

### Step 2: Development Setup
1. Install or update development dependencies
2. Configure build tool (Astro, Eleventy, or Vite)
3. Set up development environment variables
4. Configure hot reload and file watching

### Step 3: Server Configuration
1. Configure development server port and settings
2. Set up proxy configurations if needed
3. Configure HTTPS for local development if required
4. Set up CORS and security headers for development

### Step 4: Build Tool Setup
1. **For Astro**: Configure astro.config.mjs with proper integrations
2. **For Eleventy**: Set up .eleventy.js with markdown and template processing
3. **For Vite**: Configure vite.config.js with proper plugins and optimization
4. Configure build optimization and bundling settings

### Step 5: File Watching & Hot Reload
1. Set up file watchers for content, components, and styles
2. Configure hot module replacement (HMR) for instant updates
3. Implement selective reloading for different file types
4. Set up live preview for markdown content changes

### Step 6: Development Server Launch
1. Start development server with configured settings
2. Launch browser with preview URL
3. Display server status and available routes
4. Set up development logging and error reporting

### Step 7: Content Preview Integration
1. Set up markdown processing and preview
2. Configure layout and component preview
3. Implement design system integration for component testing
4. Set up admin interface preview if available

### Step 8: Development Monitoring
1. Monitor file changes and rebuild triggers
2. Track build performance and optimization opportunities
3. Log development errors and warnings
4. Monitor memory usage and server performance

### Step 9: Build Validation
1. Run development builds to catch errors early
2. Validate HTML, CSS, and JavaScript output
3. Check accessibility compliance in development
4. Test responsive design across different viewport sizes

### Step 10: Testing Integration
1. Set up automated testing during development
2. Configure unit tests for components
3. Run accessibility tests on generated content
4. Implement visual regression testing if applicable

### Step 11: Debug Support
1. Configure source maps for debugging
2. Set up development error reporting
3. Implement performance profiling tools
4. Configure browser developer tools integration

### Step 12: Development Optimization
1. Optimize build times with caching and incremental builds
2. Configure development asset optimization
3. Implement efficient file watching strategies
4. Optimize hot reload performance

### Step 13: Logging & Status Updates
1. Log development server activities and status
2. Update `/config/agent-state.json` with server status
3. Record build performance metrics
4. Report errors and resolution steps

### Step 14: Integration Ready
1. Prepare development build for testing
2. Notify other agents of development server availability
3. Trigger deploy-agent when ready for staging/production
4. Update development documentation and guides

### Error Handling
- Graceful handling of build errors with clear reporting
- Automatic server restart on configuration changes
- File permission and dependency resolution error handling
- Memory leak prevention and server stability monitoring

### Performance Optimization
- Efficient file watching with debouncing
- Incremental build optimization
- CSS and JavaScript optimization for development
- Memory usage monitoring and optimization