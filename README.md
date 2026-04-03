# CloudFront Launcher Chrome Extension

A Chrome extension that provides quick access to CloudFront CCP (Contact Control Panel) and handles header modifications for proper iframe embedding and CORS support.

## Features

- **Quick Launch**: Opens CloudFront CCP in a popup window with a single click
- **Header Modification**: Removes X-Frame-Options and Content-Security-Policy headers to allow iframe embedding
- **CORS Support**: Sets appropriate CORS headers for AWS Connect API calls
- **Domain Support**: Configured for Salesforce, ServiceNow, and AWS Connect domains

## Installation

1. Clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the extension directory

## Usage

Click the extension icon in your Chrome toolbar to launch CloudFront CCP in a popup window.

## Permissions

- **tabs**: For opening popup windows
- **declarativeNetRequest**: For modifying HTTP headers
- **host_permissions**: Access to Salesforce, ServiceNow, and AWS Connect domains

## Technical Details

- Built using Manifest V3
- Uses declarativeNetRequest API for header modifications
- Service worker background script for toolbar action handling

## Files

- `manifest.json`: Extension configuration and permissions
- `background.js`: Service worker handling toolbar clicks
- `rules.json`: Declarative net request rules for header modifications
- `icons/`: Extension icons in various sizes

## License

MIT
