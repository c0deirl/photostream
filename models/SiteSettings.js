const mongoose = require('mongoose');

const siteSettingsSchema = new mongoose.Schema({
  title: {
    type: String,
    default: 'Photo Stream'
  },
  description: {
    type: String,
    default: 'Share and discover amazing photos.'
  },
  logoUrl: {
    type: String,
    default: '/logo.png'
  }
}, { timestamps: true });

const SiteSettings = mongoose.model('SiteSettings', siteSettingsSchema);

module.exports = SiteSettings;

// Ensure a default document exists
async function ensureDefaultSettings() {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = new SiteSettings({
        title: 'Photo Stream',
        description: 'Share and discover amazing photos.',
        logoUrl: '/logo.png'
      });
      await settings.save();
    }
  } catch (error) {
    console.error('Error ensuring default site settings:', error);
  }
}

module.exports.ensureDefaultSettings = ensureDefaultSettings;