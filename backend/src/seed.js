const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Page = require('./models/Page');

dotenv.config();

const seedData = async (isStandalone = true) => {
  try {
    if (isStandalone && mongoose.connection.readyState === 0) {
      const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/renewcred_cms';
      await mongoose.connect(connStr);
      console.log('[Seed] Connected to MongoDB');
    }

    // Clear existing
    await User.deleteMany({});
    await Page.deleteMany({});

    // Create Admin User
    const adminUser = await User.create({
      username: 'admin',
      email: 'admin@renewcred.com',
      password: 'Admin123!',
      role: 'admin'
    });
    console.log(`[Seed] Created Admin User: ${adminUser.email} (Password: Admin123!)`);

    // Create Home Page
    await Page.create({
      title: 'RenewCred - Next-Gen Clean Energy CMS & Carbon Verification',
      slug: 'home',
      description: 'Decentralized, block-driven content architecture for renewable energy asset registration and mathematical verification.',
      isPublished: true,
      blocks: [
        {
          type: 'hero',
          order: 0,
          data: {
            badge: '⚡ Production-Ready Headless CMS',
            title: 'Empowering Carbon Verification & Clean Energy Markets',
            subtitle: 'Decentralized, block-driven content architecture for renewable energy asset registration, mathematical audit trails, and automated verification.',
            ctaText: 'Explore Carbon Audit',
            ctaLink: '/carbon-calculator',
            stats: [
              { label: 'Audited Credits', value: '$1.2B+' },
              { label: 'Latency', value: '< 25ms' },
              { label: 'Verification Precision', value: '99.99%' },
              { label: 'Active Projects', value: '1,420' }
            ]
          }
        },
        {
          type: 'header',
          order: 1,
          data: {
            text: 'Mathematical Verification Model for Carbon Offsets',
            level: 2
          }
        },
        {
          type: 'paragraph',
          order: 2,
          data: {
            text: 'RenewCred utilizes rigorous mathematical formulas parsed dynamically using LaTeX rendering. Below is our baseline greenhouse gas emission reduction calculation formula.'
          }
        },
        {
          type: 'equation',
          order: 3,
          data: {
            title: 'Baseline Emissions Avoidance Equation',
            equation: 'E_{\\text{avoided}} = \\sum_{i=1}^{n} P_i \\times \\left( EF_{\\text{grid}} - EF_{\\text{renewable}} \\right) \\times (1 - L_{\\text{loss}})',
            displayMode: true,
            explanation: 'Where P_i represents total megawatt-hours (MWh) generated, EF_grid is the regional grid emission factor (tCO2e/MWh), and L_loss is transmission line loss coefficient.'
          }
        },
        {
          type: 'header',
          order: 4,
          data: {
            text: 'Key Capabilities & Technical Features',
            level: 2
          }
        },
        {
          type: 'grid',
          order: 5,
          data: {
            title: 'Headless CMS Architecture Features',
            description: 'Designed for reliability, real-time LaTeX parsing, nested content hierarchy, and dynamic layout composition.',
            items: [
              {
                title: 'Block-Based Schema',
                description: 'Modular content items typed with strict schemas supporting lists, tables, and mathematical formulas.',
                icon: 'Blocks',
                tag: 'Core'
              },
              {
                title: 'LaTeX Math Engines',
                description: 'First-class support for KaTeX rendering engine for both inline $E=mc^2$ and block formulas.',
                icon: 'Calculator',
                tag: 'Math'
              },
              {
                title: 'JWT Authentication',
                description: 'Stateless, secure token authentication with bcrypt password hashing and Redux state sync.',
                icon: 'Shield',
                tag: 'Security'
              },
              {
                title: 'Nested Hierarchical Lists',
                description: 'Multi-level nested lists with customizable bullet and numbered styling.',
                icon: 'ListTree',
                tag: 'Formatting'
              }
            ]
          }
        },
        {
          type: 'header',
          order: 6,
          data: {
            text: 'Carbon Credit Generation Performance Benchmark',
            level: 2
          }
        },
        {
          type: 'table',
          order: 7,
          data: {
            caption: 'Quarterly Renewable Asset Performance & Tokenized Credits',
            headers: ['Asset Type', 'Location', 'Capacity (MW)', 'Carbon Avoided (tCO2e)', 'Verification Status'],
            rows: [
              ['Solar Photovoltaic Array', 'Mojave Desert, CA', '250 MW', '312,450 tCO2e', 'Verified (Gold Standard)'],
              ['Offshore Wind Farm', 'North Sea Grid', '400 MW', '580,120 tCO2e', 'Verified (VCS)'],
              ['Geothermal Plant', 'Reykjanes, Iceland', '120 MW', '185,000 tCO2e', 'Verified (CAR)'],
              ['Hydroelectric Station', 'Pacific Northwest', '300 MW', '420,900 tCO2e', 'Pending Audit']
            ]
          }
        },
        {
          type: 'header',
          order: 8,
          data: {
            text: 'Architecture Specifications & Deployment',
            level: 2
          }
        },
        {
          type: 'tech_doc',
          order: 9,
          data: {
            title: 'BlockRenderer.jsx Component Contract',
            language: 'javascript',
            codeSnippet: `import React from 'react';
import { InlineMath, BlockMath } from 'react-katex';

export const BlockRenderer = ({ blocks = [] }) => {
  return blocks.sort((a, b) => a.order - b.order).map(block => {
    if (block.type === 'equation') {
      return block.data.displayMode 
        ? <BlockMath key={block._id} math={block.data.equation} />
        : <InlineMath key={block._id} math={block.data.equation} />;
    }
  });
};`,
            notes: [
              'All block components render reactively based on structural payload order.',
              'Ensures zero runtime errors when handling unexpected block types.'
            ]
          }
        }
      ]
    });
    console.log('[Seed] Created Home Page');

    // Create Carbon Calculator Page
    await Page.create({
      title: 'Carbon Credit Math & Verification Specifications',
      slug: 'carbon-calculator',
      description: 'Formal mathematical models, equations, and verification criteria for carbon credit tokenization.',
      isPublished: true,
      blocks: [
        {
          type: 'header',
          order: 0,
          data: {
            text: 'Renewable Carbon Credit Calculation Standard',
            level: 1
          }
        },
        {
          type: 'paragraph',
          order: 1,
          data: {
            text: 'This document defines the mathematical equations used by RenewCred to audit green energy assets. All calculations conform to ISO 14064-2 protocols.'
          }
        },
        {
          type: 'equation',
          order: 2,
          data: {
            title: 'Net GHG Credit Calculation',
            equation: 'C_{\\text{net}} = \\int_{t_0}^{t_1} \\left[ E_{\\text{baseline}}(t) - E_{\\text{project}}(t) - E_{\\text{leakage}}(t) \\right] dt',
            displayMode: true,
            explanation: 'Integrated over the reporting interval [t0, t1] accounting for project leakage emissions.'
          }
        },
        {
          type: 'header',
          order: 3,
          data: {
            text: 'Hierarchical Verification Requirements',
            level: 2
          }
        },
        {
          type: 'list',
          order: 4,
          data: {
            style: 'numbered',
            items: [
              'Data Acquisition Stage',
              'Smart Meter Telemetry Verification via IoT Nodes',
              'Cross-validation with regional Transmission System Operator (TSO) records',
              'Mathematical Audit & Integrity Checks',
              'Application of Grid Emission Factor EF(t) based on hourly fuel mix',
              'Calculation of uncertainty margin U_95 at 95% confidence level',
              'Issuance & Smart Contract Execution'
            ]
          }
        },
        {
          type: 'table',
          order: 5,
          data: {
            caption: 'Standard Emission Factors by Region',
            headers: ['Grid Region', 'Primary Energy Source', 'EF (kg CO2e / kWh)', 'Uncertainty (%)'],
            rows: [
              ['US WECC (West)', 'Hydro / Gas Mix', '0.312', '± 1.5%'],
              ['EU ENTSO-E Central', 'Solar / Wind / Gas', '0.245', '± 1.2%'],
              ['APAC NEM (East AU)', 'Coal / Solar Hybrid', '0.680', '± 2.1%']
            ]
          }
        }
      ]
    });
    console.log('[Seed] Created Carbon Calculator Page');

    // Create Documentation Page
    await Page.create({
      title: 'Developer API & Integration Guide',
      slug: 'documentation',
      description: 'API endpoints, block schema references, and integration guides.',
      isPublished: true,
      blocks: [
        {
          type: 'header',
          order: 0,
          data: {
            text: 'Developer & Integrator Documentation',
            level: 1
          }
        },
        {
          type: 'paragraph',
          order: 1,
          data: {
            text: 'The RenewCred CMS provides a RESTful headless API designed to serve content blocks to web apps, mobile clients, and automated verification bots.'
          }
        },
        {
          type: 'tech_doc',
          order: 2,
          data: {
            title: 'Express API Route Map',
            language: 'bash',
            codeSnippet: `# Authentication Endpoints
POST /api/v1/auth/login        # Returns JWT Bearer token
GET  /api/v1/auth/me           # Returns active admin profile

# Content & Block Endpoints
GET  /api/v1/pages             # Fetch all pages
GET  /api/v1/pages/slug/:slug  # Fetch page by slug
POST /api/v1/pages             # Create page (Admin)
PUT  /api/v1/pages/:id         # Update page & block sequence (Admin)
DELETE /api/v1/pages/:id      # Delete page (Admin)`,
            notes: [
              'All write operations require Bearer token in Authorization header.',
              'Content blocks are stored as structured JSON arrays with strict ordering.'
            ]
          }
        }
      ]
    });
    console.log('[Seed] Created Documentation Page');

    console.log('[Seed] Database seeding completed successfully.');
    if (isStandalone) {
      process.exit(0);
    }
  } catch (err) {
    console.error('[Seed Error]', err);
    if (isStandalone) {
      process.exit(1);
    }
  }
};

if (require.main === module) {
  seedData(true);
} else {
  module.exports = seedData;
}
