const bcrypt = require('bcryptjs');

const initialAdmin = {
  _id: 'admin-1',
  username: 'admin',
  email: 'admin@renewcred.com',
  passwordHash: '$2a$10$wNn9W0T1p3b9b4m5v6c7d.eFGHJKLM1234567890abcdefghijklm', // Admin123!
  role: 'admin'
};

const initialPages = [
  {
    _id: 'page-1',
    title: 'RenewCred - Clean Energy CMS & Carbon Verification',
    slug: 'home',
    description: 'Decentralized, block-driven content architecture for renewable energy asset registration and mathematical verification.',
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    blocks: [
      {
        _id: 'b-0',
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
        _id: 'b-1',
        type: 'header',
        order: 1,
        data: {
          text: 'Mathematical Verification Model for Carbon Offsets',
          level: 2
        }
      },
      {
        _id: 'b-2',
        type: 'paragraph',
        order: 2,
        data: {
          text: 'RenewCred utilizes rigorous mathematical formulas parsed dynamically using LaTeX rendering. Below is our baseline greenhouse gas emission reduction calculation formula.'
        }
      },
      {
        _id: 'b-3',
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
        _id: 'b-4',
        type: 'header',
        order: 4,
        data: {
          text: 'Key Capabilities & Technical Features',
          level: 2
        }
      },
      {
        _id: 'b-5',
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
        _id: 'b-6',
        type: 'header',
        order: 6,
        data: {
          text: 'Carbon Credit Generation Performance Benchmark',
          level: 2
        }
      },
      {
        _id: 'b-7',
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
        _id: 'b-8',
        type: 'header',
        order: 8,
        data: {
          text: 'Architecture Specifications & Deployment',
          level: 2
        }
      },
      {
        _id: 'b-9',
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
  },
  {
    _id: 'page-2',
    title: 'Carbon Credit Math & Verification Specifications',
    slug: 'carbon-calculator',
    description: 'Formal mathematical models, equations, and verification criteria for carbon credit tokenization.',
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    blocks: [
      {
        _id: 'cb-0',
        type: 'header',
        order: 0,
        data: {
          text: 'Renewable Carbon Credit Calculation Standard',
          level: 1
        }
      },
      {
        _id: 'cb-1',
        type: 'paragraph',
        order: 1,
        data: {
          text: 'This document defines the mathematical equations used by RenewCred to audit green energy assets. All calculations conform to ISO 14064-2 protocols.'
        }
      },
      {
        _id: 'cb-2',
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
        _id: 'cb-3',
        type: 'header',
        order: 3,
        data: {
          text: 'Hierarchical Verification Requirements',
          level: 2
        }
      },
      {
        _id: 'cb-4',
        type: 'list',
        order: 4,
        data: {
          style: 'numbered',
          items: [
            'Data Acquisition Stage',
            {
              text: 'Smart Meter Telemetry Verification via IoT Nodes',
              subItems: ['High-frequency 15-minute intervals', 'TLS 1.3 encrypted payloads']
            },
            'Cross-validation with regional Transmission System Operator (TSO) records',
            'Mathematical Audit & Integrity Checks',
            'Calculation of uncertainty margin U_95 at 95% confidence level',
            'Issuance & Smart Contract Execution'
          ]
        }
      },
      {
        _id: 'cb-5',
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
  },
  {
    _id: 'page-3',
    title: 'Developer API & Integration Guide',
    slug: 'documentation',
    description: 'API endpoints, block schema references, and integration guides.',
    isPublished: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    blocks: [
      {
        _id: 'db-0',
        type: 'header',
        order: 0,
        data: {
          text: 'Developer & Integrator Documentation',
          level: 1
        }
      },
      {
        _id: 'db-1',
        type: 'paragraph',
        order: 1,
        data: {
          text: 'The RenewCred CMS provides a RESTful headless API designed to serve content blocks to web apps, mobile clients, and automated verification bots.'
        }
      },
      {
        _id: 'db-2',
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
  }
];

class MemoryStore {
  constructor() {
    this.pages = [...initialPages];
    this.users = [initialAdmin];
  }

  getPages(publishedOnly = false) {
    if (publishedOnly) {
      return this.pages.filter(p => p.isPublished);
    }
    return this.pages;
  }

  getPageBySlug(slug) {
    return this.pages.find(p => p.slug.toLowerCase() === slug.toLowerCase());
  }

  getPageById(id) {
    return this.pages.find(p => p._id === id);
  }

  createPage(data) {
    const newPage = {
      _id: `page-${Date.now()}`,
      title: data.title,
      slug: data.slug,
      description: data.description || '',
      isPublished: data.isPublished !== undefined ? data.isPublished : true,
      blocks: (data.blocks || []).map((b, idx) => ({
        _id: `b-${Date.now()}-${idx}`,
        ...b,
        order: b.order !== undefined ? b.order : idx
      })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.pages.unshift(newPage);
    return newPage;
  }

  updatePage(id, data) {
    const idx = this.pages.findIndex(p => p._id === id);
    if (idx === -1) return null;
    const existing = this.pages[idx];
    const updated = {
      ...existing,
      ...data,
      blocks: data.blocks ? data.blocks.map((b, bIdx) => ({
        _id: b._id || `b-${Date.now()}-${bIdx}`,
        ...b,
        order: b.order !== undefined ? b.order : bIdx
      })) : existing.blocks,
      updatedAt: new Date().toISOString()
    };
    this.pages[idx] = updated;
    return updated;
  }

  deletePage(id) {
    const idx = this.pages.findIndex(p => p._id === id);
    if (idx !== -1) {
      this.pages.splice(idx, 1);
      return true;
    }
    return false;
  }

  findUserByEmailOrUsername(identifier) {
    const id = identifier.toLowerCase();
    return this.users.find(u => u.email.toLowerCase() === id || u.username.toLowerCase() === id);
  }
}

const memoryStore = new MemoryStore();
module.exports = memoryStore;
