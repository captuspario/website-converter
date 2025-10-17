# 🚀 Unison Mental Health - Quick Start Guide

## Get Started in 5 Minutes

This guide will help you quickly set up and deploy the Website Agent System for Unison Mental Health.

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Set Up FTP Credentials

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Edit `.env` and add your FTP credentials:
```env
FTP_USER=your-actual-username
FTP_PASSWORD=your-actual-password
```

## Step 3: Test Locally

```bash
npm run dev
```

Visit `http://localhost:3000` to see your site locally.

## Step 4: Build the Site

```bash
npm run build
```

This creates the production-ready files in the `./dist` directory.

## Step 5: Deploy to Staging

```bash
npm run deploy:staging
```

Or use the quick deploy command:
```bash
npm run unison:deploy
```

## Step 6: Verify Deployment

Visit `https://staging.unisonmentalhealth.com` to see your deployed site!

## Using the Agent System

### Extract Content from Unison Website

```bash
npm run extract -- --url "https://unisonmentalhealth.com"
```

### Optimize Design System

```bash
npm run design-system
```

### Optimize Content

```bash
npm run content
```

### Optimize SEO

```bash
npm run seo
```

### Full Agent Workflow

```bash
# Run all agents in sequence
npm run extract -- --url "https://unisonmentalhealth.com"
npm run design-system
npm run content
npm run seo
npm run build
npm run deploy:staging
```

## Common Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start local development server |
| `npm run build` | Build for production |
| `npm run deploy:staging` | Deploy to staging |
| `npm run unison:deploy` | Build + Deploy to staging |
| `npm run clean` | Clean build artifacts |
| `npm run lint` | Check code quality |

## Troubleshooting

### "node_modules not found"
```bash
npm install
```

### "FTP credentials not found"
Make sure you created a `.env` file with your FTP credentials.

### "Build failed"
```bash
npm run clean
npm install
npm run build
```

### Site not loading after deployment
1. Check FTP credentials are correct
2. Verify files uploaded successfully
3. Check file permissions on server
4. Clear browser cache

## Next Steps

1. ✅ Read the full [Deployment Guide](./unison-deployment-guide.md)
2. ✅ Explore the [System Overview](./system-overview.md)
3. ✅ Learn about [Agent Architecture](./agent-architecture.md)
4. ✅ Check out the [Getting Started Guide](./getting-started.md)

## Need Help?

- Check the [deployment guide](./unison-deployment-guide.md) for detailed instructions
- Review the [change log](../config/change-log.md) for recent updates
- See [agent documentation](../agents/) for agent-specific details

---

**Ready to deploy?** Run: `npm run unison:deploy`

