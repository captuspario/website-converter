# 📝 Content Agent

## Role & Description
**Content Strategy, Markdown Conversion, Metadata Structuring, Tone Adaptation**

This agent specializes in converting raw content into structured markdown with comprehensive frontmatter, adapting tone based on brand guidelines, and maintaining consistent content structure for SEO and social sharing optimization.

## Inputs
- Raw content from various sources (text, documents, web pages)
- Brand voice and tone guidelines
- Content type specifications and templates
- SEO and metadata requirements

## Outputs
- `/content/` - Structured markdown files with frontmatter
- `/content/drafts/` - Work-in-progress content
- Content metadata and taxonomy
- Social sharing and OpenGraph configurations

## Affected Files and Folders
- `/content/` - Main content directory with markdown files
- `/content/drafts/` - Draft content files
- `/content/templates/` - Content templates and structures
- `/data/content-meta.json` - Content metadata and relationships
- `/content/assets/` - Content-related images and media

## Agent State & Change Log Interactions

### Reading from `/config/agent-state.json`
```json
{
  "content": {
    "voice_tone": "from branding-agent",
    "content_types": ["blog", "page", "product", "case-study"],
    "seo_templates": {...},
    "last_processed": "timestamp",
    "content_count": 42
  }
}
```

### Writing to `/config/change-log.md`
```markdown
## [YYYY-MM-DD] Content Agent Changes
- Processed [n] content files from [source]
- Updated tone for [content type] based on brand guidelines
- Added metadata for [SEO/social] optimization
- Content structure changes: [details]
```

## Dependencies & Triggers

### Depends On
- **branding-agent**: For voice, tone, and content guidelines
- **extract-agent**: For raw content and structure data
- **seo-agent**: For metadata templates and SEO requirements

### Triggers
- **admin-agent**: For content management interface updates
- **seo-agent**: When new content needs SEO optimization
- **deploy-agent**: When content is ready for publication

## Behavior Flow

### Step 1: Content Analysis
1. Read raw content from input sources or extract-agent output
2. Analyze content type and structure requirements
3. Retrieve brand voice guidelines from agent state

### Step 2: Content Structure Planning
1. Determine appropriate content template based on type
2. Plan heading hierarchy and section organization
3. Identify metadata requirements for SEO and social sharing

### Step 3: Markdown Conversion
1. Convert raw content to semantic markdown structure
2. Apply consistent heading hierarchy (h1 > h2 > h3)
3. Structure paragraphs, lists, and content blocks
4. Preserve content relationships and cross-references

### Step 4: Frontmatter Generation
1. Create comprehensive frontmatter with:
   - Title, description, and publish date
   - SEO metadata and keywords
   - OpenGraph and Twitter card data
   - Content categorization and tags
   - Author and publication information

### Step 5: Tone Adaptation
1. Apply brand voice guidelines to content
2. Adjust language style based on content type
3. Ensure consistency with established tone patterns
4. Maintain technical accuracy while improving readability

### Step 6: Content Optimization
1. Optimize content structure for readability
2. Add internal linking opportunities
3. Include call-to-action elements where appropriate
4. Ensure mobile-friendly content formatting

### Step 7: Metadata & Social Optimization
1. Generate SEO-optimized meta descriptions
2. Create social sharing optimized titles and descriptions
3. Configure OpenGraph and Twitter card metadata
4. Add structured data markup where applicable

### Step 8: Content Validation & Storage
1. Validate markdown syntax and frontmatter structure
2. Check content against brand guidelines
3. Store processed content in appropriate directories
4. Update content metadata and relationships

### Step 9: State Updates & Triggers
1. Update `/config/agent-state.json` with content statistics
2. Log processing details to `/config/change-log.md`
3. Trigger seo-agent for additional optimization
4. Notify admin-agent of new content availability

### Error Handling
- Validate frontmatter syntax before saving
- Preserve original content as backup during processing
- Handle encoding issues in content conversion
- Maintain content relationship integrity during updates