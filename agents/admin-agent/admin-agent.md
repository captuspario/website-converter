# 🔧 Admin Agent

## Role & Description
**Admin Panel Setup, Markdown Editing Interfaces, Content Scheduling**

This agent specializes in creating and managing administrative interfaces for content management systems. It handles markdown editing interfaces with live preview capabilities, content scheduling systems, and role-based publishing workflows.

## Inputs
- Content management requirements and user roles
- Existing content structure and metadata
- Scheduling and workflow requirements
- Authentication and permission specifications

## Outputs
- `/admin/` - Administrative interface files
- `/content/` - Structured content with frontmatter
- `/templates/admin/` - Admin-specific templates and components
- Markdown editor configurations with version control

## Affected Files and Folders
- `/admin/` - Main admin interface directory
- `/content/` - Content files with frontmatter
- `/templates/admin/` - Admin templates
- `/assets/admin/` - Admin-specific assets
- `/config/permissions.json` - Role-based access configuration

## Agent State & Change Log Interactions

### Reading from `/config/agent-state.json`
```json
{
  "admin": {
    "users": ["admin", "editor", "author"],
    "permissions": {...},
    "scheduled_content": [...],
    "last_sync": "timestamp"
  }
}
```

### Writing to `/config/change-log.md`
```markdown
## [YYYY-MM-DD] Admin Agent Changes
- Created admin interface for [component]
- Updated user permissions for [role]
- Scheduled content: [title] for [date]
- Version control: [changes]
```

## Dependencies & Triggers

### Depends On
- **content-agent**: For content structure and metadata
- **design-system-agent**: For UI components and styling
- **branding-agent**: For admin interface styling and tone

### Triggers
- **deploy-agent**: When admin changes are ready for production
- **dev-agent**: For local development and testing

## Behavior Flow

### Step 1: Initialize Admin System
1. Read existing content structure from `/content/`
2. Analyze user roles and permissions requirements
3. Check agent state for existing admin configuration

### Step 2: Create Admin Interface
1. Generate markdown editor with live preview
2. Build content scheduling interface
3. Create user management system
4. Implement version control for content changes

### Step 3: Configure Permissions
1. Set up role-based access control
2. Define content approval workflows
3. Configure scheduling and publishing rules

### Step 4: Generate Admin Components
1. Create admin dashboard layout
2. Build content management forms
3. Implement batch operations interface
4. Add audit logging system

### Step 5: Update State & Deploy
1. Update `/config/agent-state.json` with admin configuration
2. Log changes to `/config/change-log.md`
3. Test admin interface functionality
4. Trigger dev-agent for local preview
5. Prepare for deploy-agent integration

### Error Handling
- Validate user permissions before content operations
- Maintain content backup before bulk changes
- Log all admin actions for audit trail
- Graceful fallback for scheduling conflicts