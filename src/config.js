require('dotenv').config();

module.exports = {
  BOT_TOKEN: process.env.BOT_TOKEN,
  ADMIN_CHAT_ID: process.env.ADMIN_CHAT_ID,
  ADMIN_USERNAME: process.env.ADMIN_USERNAME || '@d3nki_dev',
  BOT_NAME: process.env.BOT_NAME || 'Mena',
  API_URL: process.env.API_URL,
  API_KEY: process.env.API_KEY,
  CHANNEL_USERNAME: process.env.CHANNEL_USERNAME || '@DENKI_CRASHER',
  BANNER_IMAGE_URL: process.env.BANNER_IMAGE_URL,
  DATABASE_PATH: process.env.DATABASE_PATH || './bot.db',
  BOOST_PRICES: {
    telegram_reactions: 100,
    telegram_followers: 500,
    telegram_views: 200,
    whatsapp_reactions: 150
  },
  REFERRAL_PERCENTAGE: 10
};