const mongoose = require('mongoose');
const Page = require('../models/Page');
const memoryStore = require('../store/memoryStore');

exports.getAllPages = async (req, res) => {
  try {
    const publishedOnly = req.query.publishedOnly === 'true';

    if (mongoose.connection.readyState === 1) {
      const filter = publishedOnly ? { isPublished: true } : {};
      const pages = await Page.find(filter).sort({ updatedAt: -1 });
      return res.status(200).json({ success: true, count: pages.length, data: pages });
    } else {
      const pages = memoryStore.getPages(publishedOnly);
      return res.status(200).json({ success: true, count: pages.length, data: pages });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch pages.' });
  }
};

exports.getPageBySlug = async (req, res) => {
  try {
    const slug = req.params.slug.toLowerCase();

    if (mongoose.connection.readyState === 1) {
      const page = await Page.findOne({ slug });
      if (!page) {
        return res.status(404).json({ success: false, message: `Page with slug '${slug}' not found.` });
      }
      const pageObj = page.toObject();
      if (pageObj.blocks) pageObj.blocks.sort((a, b) => (a.order || 0) - (b.order || 0));
      return res.status(200).json({ success: true, data: pageObj });
    } else {
      const page = memoryStore.getPageBySlug(slug);
      if (!page) {
        return res.status(404).json({ success: false, message: `Page with slug '${slug}' not found.` });
      }
      return res.status(200).json({ success: true, data: page });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch page by slug.' });
  }
};

exports.getPageById = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const page = await Page.findById(req.params.id);
      if (!page) return res.status(404).json({ success: false, message: 'Page not found.' });
      const pageObj = page.toObject();
      if (pageObj.blocks) pageObj.blocks.sort((a, b) => (a.order || 0) - (b.order || 0));
      return res.status(200).json({ success: true, data: pageObj });
    } else {
      const page = memoryStore.getPageById(req.params.id);
      if (!page) return res.status(404).json({ success: false, message: 'Page not found.' });
      return res.status(200).json({ success: true, data: page });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to fetch page.' });
  }
};

exports.createPage = async (req, res) => {
  try {
    const { title, slug, description, isPublished, blocks } = req.body;

    if (!title || !slug) {
      return res.status(400).json({ success: false, message: 'Title and Slug are required.' });
    }

    const normalizedSlug = slug.toLowerCase().trim().replace(/[^a-z0-9-]/g, '-');

    if (mongoose.connection.readyState === 1) {
      const existing = await Page.findOne({ slug: normalizedSlug });
      if (existing) {
        return res.status(400).json({ success: false, message: `Slug '${normalizedSlug}' is already taken.` });
      }

      const formattedBlocks = (blocks || []).map((b, idx) => ({
        ...b,
        order: b.order !== undefined ? b.order : idx
      }));

      const page = await Page.create({
        title,
        slug: normalizedSlug,
        description: description || '',
        isPublished: isPublished !== undefined ? isPublished : true,
        blocks: formattedBlocks
      });

      return res.status(201).json({ success: true, data: page });
    } else {
      const newPage = memoryStore.createPage({
        title,
        slug: normalizedSlug,
        description,
        isPublished,
        blocks
      });
      return res.status(201).json({ success: true, data: newPage });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Failed to create page.' });
  }
};

exports.updatePage = async (req, res) => {
  try {
    const { title, slug, description, isPublished, blocks } = req.body;

    if (mongoose.connection.readyState === 1) {
      let page = await Page.findById(req.params.id);
      if (!page) return res.status(404).json({ success: false, message: 'Page not found.' });

      if (slug) {
        const normalizedSlug = slug.toLowerCase().trim().replace(/[^a-z0-9-]/g, '-');
        const existing = await Page.findOne({ slug: normalizedSlug, _id: { $ne: page._id } });
        if (existing) {
          return res.status(400).json({ success: false, message: `Slug '${normalizedSlug}' is taken.` });
        }
        page.slug = normalizedSlug;
      }

      if (title !== undefined) page.title = title;
      if (description !== undefined) page.description = description;
      if (isPublished !== undefined) page.isPublished = isPublished;

      if (blocks && Array.isArray(blocks)) {
        page.blocks = blocks.map((b, idx) => ({
          type: b.type,
          data: b.data,
          order: b.order !== undefined ? b.order : idx
        }));
      }

      await page.save();
      return res.status(200).json({ success: true, data: page });
    } else {
      const updated = memoryStore.updatePage(req.params.id, {
        title,
        slug,
        description,
        isPublished,
        blocks
      });
      if (!updated) return res.status(404).json({ success: false, message: 'Page not found.' });
      return res.status(200).json({ success: true, data: updated });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message || 'Failed to update page.' });
  }
};

exports.deletePage = async (req, res) => {
  try {
    if (mongoose.connection.readyState === 1) {
      const page = await Page.findById(req.params.id);
      if (!page) return res.status(404).json({ success: false, message: 'Page not found.' });
      await page.deleteOne();
      return res.status(200).json({ success: true, message: 'Page deleted successfully.' });
    } else {
      const deleted = memoryStore.deletePage(req.params.id);
      if (!deleted) return res.status(404).json({ success: false, message: 'Page not found.' });
      return res.status(200).json({ success: true, message: 'Page deleted.' });
    }
  } catch (error) {
    return res.status(500).json({ success: false, message: 'Failed to delete page.' });
  }
};
