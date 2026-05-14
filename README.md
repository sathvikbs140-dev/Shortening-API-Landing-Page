# Shortly | URL Shortening API Challenge solution

This repository contains a working landing page for the [Shortly URL shortening API Challenge](https://www.frontendmentor.io/challenges/url-shortening-api-landing-page-2ce3ob-G).

## Overview

The project is a responsive landing page that allows users to shorten a small set of supported links, view saved shortened links after refresh, and copy them to the clipboard.

### What is supported

Because the browser blocks the original API call with CORS, this version supports a few example domains locally:

- `https://www.flipkart.com`
- `flipkart.com`
- `https://www.google.com`
- `google.com`
- `https://www.example.com`
- `example.com`
- `https://github.com`
- `github.com`
- `https://www.youtube.com`
- `youtube.com`

## Features

- Responsive landing page layout
- Shorten supported example URLs locally
- Save shortened links in `localStorage`
- Copy shortened links with one click
- Form validation for empty or unsupported entries

## How to run

1. Open `index.html` in your browser.
2. Enter one of the supported example URLs.
3. Click **Shorten It!**.
4. Copy the shortened link using the **Copy** button.

## Built with

- HTML5
- CSS3
- JavaScript

## Notes

This solution avoids remote API requests from the browser because the `https://cleanuri.com/api/v1/shorten` endpoint does not return CORS headers for browser origins. A local supported URL mapping is used instead so the demo works reliably.

## Author

- Name: Your Name Here
- Frontend Mentor: [@yourusername](https://www.frontendmentor.io/profile/yourusername)

## Acknowledgments

Built from the Frontend Mentor Shortly URL shortening API challenge starter code, with the final app adjusted for browser compatibility and a limited supported URL set.
