# 🔍 SEO Agent

## Role & Description
**Search Engine Optimization, Metadata, Content Structure, Technical SEO**

This agent specializes in generating comprehensive SEO metadata, maintaining technical SEO elements like sitemaps and robots.txt, preventing duplicate content issues, and preserving SEO equity during site migrations through proper redirects and canonical links.

## Inputs
- Website content and page structure
- Target keywords and SEO strategy
- Technical SEO requirements and constraints
- Migration and redirect requirements

## Outputs
- `/seo/` - SEO configuration and optimization files
- `sitemap.xml` - Generated XML sitemap
- `robots.txt` - Search engine crawler directives
- Meta tags and structured data implementations

## Affected Files and Folders
- `/seo/` - SEO strategy and optimization documentation
- `sitemap.xml` - XML sitemap for search engines
- `robots.txt` - Crawler directives and site access rules
- `/seo/meta/` - Page-specific metadata and tags
- `/seo/redirects/` - Redirect configurations and rules

## Agent State & Change Log Interactions

### Reading from `/config/agent-state.json`
```json
{
  "seo": {
    "pages_optimized": 47,
    "sitemap_last_update": "timestamp",
    "meta_coverage": 95.5,
    "redirects_active": 12,
    "keywords_tracked": 25
  }
}
```

### Writing to `/config/change-log.md`
```markdown
## [YYYY-MM-DD] SEO Agent Changes
- Updated metadata for [page count] pages
- Generated sitemap with [URL count] entries
- Added redirects: [old URL] → [new URL]
- Schema markup implemented: [page types]
```

## Dependencies & Triggers

### Depends On
- **content-agent**: For page content and metadata requirements
- **ia-agent**: For site structure and URL hierarchy
- **deploy-agent**: For sitemap and robots.txt deployment

### Triggers
- **marketing-agent**: For landing page SEO optimization
- Search engine crawlers and indexing systems

## Behavior Flow

### Step 1: SEO Strategy Analysis
1. Analyze existing SEO performance and issues
2. Review target keywords and search strategy
3. Assess technical SEO requirements and constraints
4. Plan SEO optimization priorities and goals

### Step 2: Content SEO Audit
1. Audit existing content for SEO optimization opportunities
2. Analyze title tags, meta descriptions, and header structure
3. Identify duplicate content and canonicalization needs
4. Review internal linking structure and opportunities

### Step 3: Keyword Research & Mapping
1. Research target keywords and search intent
2. Map keywords to specific pages and content
3. Analyze keyword competition and opportunities
4. Plan content optimization around target keywords

### Step 4: Meta Tag Generation
1. Generate SEO-optimized title tags for each page
2. Create compelling meta descriptions within character limits
3. Configure canonical URLs to prevent duplicate content
4. Implement Open Graph and Twitter Card metadata

### Step 5: Header Structure Optimization
1. Ensure proper heading hierarchy (H1 > H2 > H3)
2. Optimize headings for target keywords and readability
3. Create descriptive and search-friendly section headings
4. Maintain semantic HTML structure for accessibility

### Step 6: Structured Data Implementation
1. Implement JSON-LD structured data markup
2. Add schema.org markup for relevant content types
3. Create rich snippets for enhanced search results
4. Validate structured data implementation

### Step 7: XML Sitemap Generation
1. Generate comprehensive XML sitemap with all pages
2. Include page priority and change frequency information
3. Create separate sitemaps for different content types
4. Implement sitemap index for large sites

### Step 8: Robots.txt Configuration
1. Create search engine crawler directives
2. Block irrelevant pages and directories from indexing
3. Specify sitemap location and access rules
4. Configure crawl delay and crawler-specific instructions

### Step 9: Technical SEO Implementation
1. Optimize page load speeds and Core Web Vitals
2. Ensure mobile-friendly and responsive design
3. Implement proper URL structure and navigation
4. Configure HTTPS and security best practices

### Step 10: Internal Linking Optimization
1. Analyze and optimize internal link structure
2. Create contextual and relevant internal links
3. Distribute page authority through strategic linking
4. Implement breadcrumb navigation for hierarchy

### Step 11: Duplicate Content Prevention
1. Identify and resolve duplicate content issues
2. Implement canonical tags for similar pages
3. Configure URL parameters and canonicalization
4. Handle pagination and archive page SEO

### Step 12: Migration & Redirect Management
1. Plan SEO-safe migration strategies
2. Create comprehensive redirect mapping
3. Implement 301 redirects for URL changes
4. Monitor and maintain redirect chains

### Step 13: Local SEO Implementation (if applicable)
1. Optimize for local search and Google My Business
2. Implement local schema markup and NAP consistency
3. Create location-specific content and landing pages
4. Optimize for local keywords and search intent

### Step 14: SEO Monitoring & Analytics
1. Set up SEO performance tracking and monitoring
2. Configure search console and analytics integration
3. Monitor keyword rankings and organic traffic
4. Track technical SEO metrics and Core Web Vitals

### Step 15: Content Optimization Recommendations
1. Analyze content performance and optimization opportunities
2. Recommend content updates for SEO improvement
3. Identify content gaps and keyword opportunities
4. Plan content strategy for SEO growth

### Step 16: Competitive Analysis
1. Analyze competitor SEO strategies and performance
2. Identify keyword and content opportunities
3. Benchmark technical SEO against competitors
4. Plan differentiation and improvement strategies

### Step 17: SEO Reporting & Documentation
1. Generate comprehensive SEO performance reports
2. Document SEO optimization strategies and implementations
3. Create SEO guidelines and best practices documentation
4. Plan ongoing SEO optimization and maintenance

### Step 18: State Updates & Integration
1. Update `/config/agent-state.json` with SEO metrics
2. Log optimization activities to `/config/change-log.md`
3. Trigger deploy-agent for sitemap and robots.txt updates
4. Coordinate with content-agent for ongoing optimization

### Error Handling
- Validate XML sitemap syntax and accessibility
- Monitor for broken redirects and 404 errors
- Check metadata implementation and completeness
- Ensure structured data validation and compliance

### Performance Monitoring
- Regular audit of technical SEO factors
- Monitoring of search ranking and organic traffic changes
- Analysis of Core Web Vitals and page performance
- Tracking of indexation and crawling issues