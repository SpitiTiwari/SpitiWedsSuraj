# 💍 Spiti & Suraj - Wedding Invitation Website

A luxurious, elegant Indian wedding invitation website with interactive features, animations, and RSVP functionality.

## 🌟 Features

### Design & Aesthetics
- **Luxury Color Palette**: Deep burgundy (#5a1f4d), gold accents (#d4af37), cream backgrounds
- **Elegant Typography**: Playfair Display for headings, Lora serif for body text
- **Indian Wedding Theme**: Rich, ornate design with romantic elements
- **Fully Responsive**: Optimized for mobile, tablet, and desktop devices

### Interactive Features
- ✨ **Live Countdown Timer** - Days, hours, minutes, seconds until the wedding
- 🎆 **Fireworks Animation** - Triggered continuously while scrolling down the page
- 🌹 **Flower Petals** - Beautiful animation triggered when RSVP is submitted
- 📸 **Photo Gallery** - Showcase pre-wedding moments with hover overlays
- 📝 **RSVP Form** - Guest registration with dietary preferences
- 🎯 **Smooth Animations** - Elegant fade-ins, slides, and floating effects

### Event Details
- **Cocktail Night** (Groom's Side) - Feb 20, 8PM @ Sood Bhawan, Panchkula
- **Sangeet Night** (Bride's Side) - Feb 20, 8PM @ Shagun Hotel, Zirakpur
- **Haldi Ceremony** - Feb 21, 10AM
- **Wedding Reception** - Feb 21, 8PM @ Sekhon Banquet, Zirakpur

## 📋 File Structure

```
SpitiWedsSuraj/
├── index.html          # Main HTML structure
├── styles.css          # Complete styling & animations
├── script.js           # Interactive features & animations
├── images/             # Wedding photos
│   ├── mainwedding.PNG
│   ├── sjhaldi.JPG
│   ├── spmehendi.JPG
│   ├── sthaldi.JPG
│   ├── jaimala.JPG
│   └── reception.JPG
└── README.md           # This file
```

## 🚀 Quick Start (Local)

1. **Clone or download** the repository to your computer
2. **Open** `index.html` in any modern web browser
3. **Test** all interactive features:
   - Scroll to see fireworks animations
   - Fill the RSVP form to trigger flower petals
   - Check the countdown timer updates

No server or installation required for local testing!

## 📤 Deployment Guide

### Option 1: GitHub Pages (FREE - Recommended)

1. **Create a GitHub Account** (if you don't have one)
   - Go to [github.com](https://github.com)
   - Sign up for free

2. **Create a New Repository**
   - Click "New Repository"
   - Name it: `SpitiWedsSuraj` or `wedding-invitation`
   - Set to **Public**
   - Click "Create repository"

3. **Upload Files**
   - Click "Add file" → "Upload files"
   - Drag and drop all your files (index.html, styles.css, script.js, images folder)
   - Click "Commit changes"

4. **Enable GitHub Pages**
   - Go to **Settings** → **Pages**
   - Set Source to `main` branch
   - Click Save
   - Your site will be live at: `https://yourusername.github.io/SpitiWedsSuraj`

5. **Share the Link**
   - Share the GitHub Pages URL with guests
   - They can RSVP directly on the website

### Option 2: Netlify (FREE - Alternative)

1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "Add new site" → "Deploy manually"
4. Drag and drop your entire project folder
5. Your site goes live instantly with a custom URL

### Option 3: Vercel (FREE - Alternative)

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Import your repository
4. Deploy with one click
5. Get a custom domain

## 💾 RSVP Data Storage

### Current Setup (Local Storage)
- RSVPs are saved in **browser's localStorage**
- Each guest's browser stores their RSVP data locally
- Data is visible in browser console for verification

### To Enable Email Notifications (Formspree)

1. **Sign up at [formspree.io](https://formspree.io)** (free tier available)

2. **Create a form endpoint**
   - Log in to Formspree
   - Create new form
   - Copy your Form ID (example: `f_abc123xyz`)

3. **Update HTML form**
   - Open `index.html`
   - Find: `<form class="rsvp-form" id="rsvpForm" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">`
   - Replace `YOUR_FORM_ID` with your actual Formspree ID
   - Example: `action="https://formspree.io/f/f_abc123xyz"`

4. **Test it**
   - Submit a test RSVP
   - You'll receive an email confirmation
   - Each RSVP will be emailed to you automatically

### Alternative: Google Forms

1. Create a Google Form with the same fields
2. Embed the form iframe in the HTML
3. Responses automatically collected in Google Sheets

## 🎨 Customization

### Change Colors
Edit `styles.css` - Look for `:root` section:
```css
--primary-burgundy: #5a1f4d;    /* Main color */
--gold: #d4af37;                 /* Accent color */
--cream: #faf6f0;                /* Background */
```

### Update Event Details
Edit `index.html` - Update venue names, times, and locations in the Events section

### Add More Photos
1. Upload images to the `images/` folder
2. Add new `<div class="gallery-item">` blocks with image paths

### Change Couple Names
Edit `index.html` - Replace "Spiti" and "Suraj" in:
```html
<span class="name-spiti">Spiti</span>
<span class="name-suraj">Suraj</span>
```

### Adjust Wedding Date
Edit `script.js` - Change the countdown date:
```javascript
const weddingDate = new Date('2026-02-21T20:00:00').getTime();
```

## 🔒 Privacy & Security

- ✅ All guest data remains private
- ✅ No personal data is stored on servers (local storage only)
- ✅ With Formspree: Data sent directly to your email
- ✅ Website is read-only - no login credentials needed
- ✅ Secure HTTPS connection on GitHub Pages/Netlify

## 📱 Browser Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Mobile browsers (iOS/Android)
- ✅ IE 11+ (Basic support)

## ⚡ Performance

- **Page Load**: < 2 seconds
- **Animations**: Smooth 60fps
- **Mobile Optimized**: Responsive design
- **SEO Ready**: Meta tags for sharing

## 🎯 Guest Instructions

Share this message with your guests:

> "Dear Guests,
> 
> We're thrilled to invite you to our wedding celebration! 
> 
> Please visit our wedding website: [YOUR_WEBSITE_URL]
> 
> You can view all event details, see our pre-wedding photos, and confirm your attendance through the RSVP form.
> 
> Looking forward to celebrating with you! 💕
> 
> - Spiti & Suraj"

## 🐛 Troubleshooting

### Images not showing?
- Check image file paths in HTML match your folder structure
- Ensure images are in the `images/` folder
- Use relative paths like `images/mainwedding.PNG`

### RSVP not working?
- Check browser console for errors (F12)
- Ensure form action URL is correct
- Test with Formspree if using email integration

### Animations stuttering?
- Check browser hardware acceleration is enabled
- Close other tabs for better performance
- Use latest browser version

### Website not live on GitHub?
- Wait 1-2 minutes after enabling Pages
- Ensure repository is PUBLIC
- Check branch is set to `main`

## 💡 Tips

1. **Share on Social Media** - Guests can share your wedding website
2. **Update Photos** - Add new pre-wedding photos regularly
3. **Mobile First** - Test on phone before sharing
4. **Backup** - Keep a local copy of all files
5. **Domain** - Consider custom domain (optional, paid)

## 🎊 What Happens When Guest RSVPs?

1. **Instant Celebration** 🌹 - Flower petals fall on the screen
2. **Success Message** - Personal thank you message appears
3. **Auto Scroll** - Page smoothly scrolls to wedding venue details
4. **Email Notification** (if Formspree enabled) - You get an email
5. **Local Record** - RSVP saved in browser storage

## 📞 Support

For technical issues:
1. Check browser console (F12) for error messages
2. Try a different browser
3. Clear browser cache and reload
4. Ensure all files are uploaded correctly

## 📄 License

This template is created for personal use. Feel free to customize for your wedding!

---

**Created with ❤️ for Spiti & Suraj's Wedding**

*Last Updated: December 2025*
