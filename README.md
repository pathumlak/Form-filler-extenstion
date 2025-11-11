# 🎯 Smart Form Filler - Browser Extension

A powerful Chrome/Edge browser extension that automatically fills web forms with realistic dummy data for testing and development purposes.

![Version](https://img.shields.io/badge/version-1.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

- 🚀 **One-Click Auto-Fill** - Instantly populate entire forms with dummy data
- 🧠 **Intelligent Field Detection** - Recognizes 20+ field types automatically
- 🔐 **Smart Password Matching** - Automatically matches password and confirm password fields
- 📧 **30+ Email Variations** - Realistic email addresses for testing
- 📱 **40+ Phone Numbers** - Valid 10-digit phone numbers
- 🏢 **Comprehensive Data** - Names, addresses, companies, job titles, and more
- 🧹 **Clear All Fields** - Reset forms instantly
- 🎨 **Beautiful UI** - Modern gradient interface with animations

## 📋 Supported Field Types

The extension intelligently detects and fills:

### Personal Information
- ✅ First Name / Last Name / Full Name
- ✅ Email Address (30+ variations)
- ✅ Phone Number (40+ 10-digit numbers)
- ✅ Username (20+ options)
- ✅ Password & Confirm Password (matching!)

### Address Information
- ✅ Street Address (25+ variations)
- ✅ City (36 major US cities)
- ✅ State (All 50 US states)
- ✅ ZIP Code (40+ codes)
- ✅ Country (20+ countries)

### Professional Information
- ✅ Company Name (28+ companies)
- ✅ Job Title (24+ positions)
- ✅ Website/URL (10+ domains)

### Other Fields
- ✅ Date Fields
- ✅ Number Fields
- ✅ Checkboxes
- ✅ Radio Buttons
- ✅ Dropdown Selects
- ✅ Text Areas
- ✅ Description/Comments/Messages

## 🚀 Installation

### Method 1: Load Unpacked (Developer Mode)

1. **Download the extension files**
   - Save all files in a dedicated folder:
     - `manifest.json`
     - `popup.html`
     - `popup.js`

2. **Create icon files** (optional but recommended)
   - Create three PNG images or download placeholder icons:
     - `icon16.png` (16x16 pixels)
     - `icon48.png` (48x48 pixels)
     - `icon128.png` (128x128 pixels)
   - Place them in the same folder

3. **Load in Chrome/Edge**
   - Open your browser and navigate to:
     - **Chrome**: `chrome://extensions/`
     - **Edge**: `edge://extensions/`
   - Enable **"Developer mode"** (toggle in top-right corner)
   - Click **"Load unpacked"**
   - Select the folder containing your extension files
   - The extension icon should appear in your browser toolbar!

### Method 2: Drag and Drop (After Packaging)

1. Go to `chrome://extensions/`
2. Drag and drop the `.crx` file (if you have packaged the extension)

## 📖 Usage

### Basic Usage

1. **Navigate to any web page with a form**
2. **Click the extension icon** in your browser toolbar
3. **Click "Fill Form with Dummy Data"**
4. Watch as all fields are automatically populated! ✨

### Clear Fields

1. Click the extension icon
2. Click **"Clear All Fields"** to reset the form

### Tips

- The extension works on any website with HTML forms
- Perfect for testing registration forms, contact forms, surveys, etc.
- All data is randomly selected from predefined lists
- Password and confirm password fields will automatically match

## 🎨 Screenshots

```
┌─────────────────────────────┐
│  🎯 Smart Form Filler       │
├─────────────────────────────┤
│                             │
│  [Fill Form with Dummy Data]│
│  [Clear All Fields]         │
│                             │
│  ✓ Filled 15 fields         │
│     successfully!           │
│                             │
│  Click to auto-fill forms   │
│  on this page               │
└─────────────────────────────┘
```

## 📊 Sample Data Included

| Data Type | Count | Example |
|-----------|-------|---------|
| First Names | 36 | John, Sarah, Michael |
| Last Names | 34 | Smith, Johnson, Garcia |
| Emails | 30 | john.smith@email.com |
| Phone Numbers | 40 | 5551234567 |
| Passwords | 25 | Password123, Test@1234 |
| Addresses | 25 | 123 Main St |
| Cities | 36 | New York, Los Angeles |
| States | 50 | NY, CA, TX (all states) |
| ZIP Codes | 40 | 10001, 90001 |
| Companies | 28 | Acme Corp, TechStart Inc |
| Job Titles | 24 | Software Engineer, Manager |
| Usernames | 20 | user123, john_smith |
| Websites | 10 | www.example.com |

## 🔧 Technical Details

### Built With
- **Manifest V3** - Latest Chrome extension format
- **Vanilla JavaScript** - No dependencies
- **HTML/CSS** - Modern, responsive UI

### Permissions
- `activeTab` - Access to current tab for form filling
- `scripting` - Inject scripts to fill forms

### Browser Compatibility
- ✅ Google Chrome (v88+)
- ✅ Microsoft Edge (v88+)
- ✅ Brave Browser
- ✅ Opera (Chromium-based)

## 🛠️ Development

### File Structure
```
smart-form-filler/
├── manifest.json       # Extension configuration
├── popup.html         # Extension popup UI
├── popup.js          # Main logic and form filling
├── icon16.png        # Small icon
├── icon48.png        # Medium icon
└── icon128.png       # Large icon
```

### Key Functions

**`fillFormWithDummyData()`**
- Main function that detects and fills form fields
- Uses intelligent field name matching
- Dispatches proper events for framework compatibility

**Password Matching Logic**
```javascript
// Detects confirm password fields
if (name.includes('confirm') || name.includes('repeat')) {
  field.value = selectedPassword; // Uses same password
}
```

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Ideas for Contributions
- Add more international phone formats
- Add more countries and address formats
- Support for credit card fields (test cards only)
- Custom data templates
- Save/load custom data sets
- Multi-language support

## 📝 License

This project is licensed under the MIT License - see below for details:

```
MIT License

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

## ⚠️ Disclaimer

This extension is intended for **testing and development purposes only**. The dummy data generated is fictional and should not be used for any production or real-world applications. Always use real, verified information for actual form submissions.

## 🐛 Known Issues

- Some dynamically loaded forms may require clicking the fill button twice
- React forms with custom validation may need manual adjustments
- Some single-page applications (SPAs) may require page refresh

## 📞 Support

Having issues? Here's how to get help:

1. Check the **Known Issues** section above
2. Open an issue on GitHub with:
   - Browser version
   - Steps to reproduce
   - Expected vs actual behavior
3. For questions, start a discussion in the GitHub Discussions tab

## 🎉 Acknowledgments

- Inspired by the need for faster form testing
- Built for developers, QA testers, and anyone tired of manually filling forms
- Thanks to the Chrome Extensions community for documentation

## 📈 Roadmap

- [ ] Add internationalization support
- [ ] Custom data templates
- [ ] Support for more field types (credit cards, SSN, etc.)
- [ ] Firefox and Safari versions
- [ ] Keyboard shortcuts
- [ ] Form detection preview
- [ ] Export/Import custom data sets

---

**Made with ❤️ for developers who hate filling forms manually**

If you find this extension helpful, please ⭐ star the repository!
