---
tags: news
layout: content-page.njk
date: 2026-12-24
author: Technology Minister Android
title: Restoration of push notifications and RSS feed
excerpt: The push notifications and RSS feed for Government news are now functional again after a disruption that lasted nearly 4 months.
thumbnail: /assets/news-media/restoration-of-push-notifications-and-rss-feed/thumbnail.webp
---

After the discovery that push notifications and the RSS feed for Government news had been failing silently for nearly 4 months on 19 December 2026, the Ministry of Technology started to work on a fix. Today, we're happy to announce that these issues have been resolved, and the usual push notifications and RSS feed functionality have been restored. 

## What's changed

---

The previous notice informing users of the suspension has been removed, and the usual user interface has returned. 

However, push notifications will remain unusable on pk-gov-beta, as OneSignal relies on "linking" to a specific domain for sending push notifications, meaning it cannot work on both pk-gov and pk-gov-beta at the same time. As a result, there will be a notice in pk-gov-beta informing users that only the RSS feed is accessible, as shown below:

![Notice shown on pk-gov-beta](/assets/news-media/restoration-of-push-notifications-and-rss-feed/beta-notice.webp)

## Moving forward

---

We apologise for any confusion this disruption has caused. Reliability is a big priority for pk-gov, as we have to ensure plushies can access Government information and services at all times. We will make an effort to do more thorough checks of code before releasing new updates in the future. In the meantime, users who are using pk-gov-beta can make use of the section above the footer to report bugs or submit feedback. Thank you for your patience while we worked to resolve this disruption! 
