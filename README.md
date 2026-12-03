# CALM website

Source for www.comparchmentoring.org, the website of the Computer Architecture Long-term
Mentorship Program (CALM), an initiative of the
[Computer Architecture Student Association (CASA)](https://www.sigarch.org/casa/).

**To update the site, see [MAINTAINING.md](MAINTAINING.md).** Registration, the timeline,
announcements, the committee and resources are all edited in `_data/*.yml`.

The site started from the [Simple Conf Website](https://suyashmahar.com/jekyll-conf-website/)
Jekyll template, based on the [Minimal theme](http://pages-themes.github.io/minimal). The
template's notes on banners and time-zone event links follow.

## Template features


### Creating a banner
Write the text for the banner between the following tags:  
```yml
{% include start-banner.html %}

<!-- Banner text here -->

{% include end-banner.html %}
```

**Note:** Text inside a banner needs to be formatted using HTML (e.g., `<a
href="">...</a>` for links.)  

It shows up as:  

> <img src="https://user-images.githubusercontent.com/21097167/159853465-b8340b35-818a-491e-979e-facc8cfe91a3.png" style="height: 80px;">


### Creating a multi-timezone event link
Create a new `<div></div>` element with the Unix timestamps:

```html
<div class="time-fmt-local" data-start="1652374800" data-duration="3600" data-show-timezone-link="true"></div>
```

Fields:
1. `data-start`: UNIX timestamp when the event starts  
2. `data-duration`: Event length in seconds  
3. `data-show-timezone-link`: Bool to toggle dataandtime.com link  

It shows up as:  

> <img src="https://user-images.githubusercontent.com/21097167/159853047-1bce2b3c-9cec-44e5-895f-c28eb32039e0.png" style="height: 40px;">


### Creating an embedded YouTube Player

Create an embedded YT player with a width of 420px and a 16:9 aspect ratio using the following tags:  

```yml
{% include start-embedded-yt.html %}
https://www.youtube.com/embed/j5dCWp3EfOM
{% include end-embedded-yt.html %}
```

It shows up as (when loading):  

> <img src="https://user-images.githubusercontent.com/21097167/159853581-eb052a09-1f02-4e5f-82c9-7ac90786823d.png" style="height: 90px;">

Shows up as (when loaded):

> <img src="https://user-images.githubusercontent.com/21097167/159853619-651d624f-7399-409f-8b5b-950553c54316.png" style="height: 90px;">



### Creating a new event
Jekyll automatically collects events from the `pages/events` directory and
organizes them into future, past, and current events.

To create a new event, create a new markdown file under `pages/events` with the
the following content:

```yml
---
title: Event's title
layout: default
categories: past-event
when-happened: Some date here
when-happened-epoch: 1640075647 <!-- UNIX epoch, used for sorting -->
preview-img: assets/img/calm-kickoff/yt_thumbnail.jpg <!-- Preview image for events page listing -->
---

<!-- Markdown content for the event here -->
```

Each event should have only one of the following `categories` tags:  
1. `past-event`: Listed under "Past Event"  
2. `cur-event`: Listed under "Current Events"  
3. `future-event`: Listed under "Upcoming Events"  

### Creating a new tab page (navigation item)
1. Create a new markdown file in the `pages/` directory that starts with the
   the following content:
```yml
---
title: "Page title here"
layout: default
categories: "navigation"
order: 4
---
```
   
2. Make sure the `categories` field is set to navigation. Use the `order` field
   to set the relative order of the navigation items.



## Customizing

### Configuration variables

Minimal will respect the following variables if set in your site's `_config.yml`:

```yml
title: [The title of your site]
description: [A short description of your site's purpose]
```

Additionally, you may choose to set the following optional variables:

```yml
logo: [Location of the logo]
show_downloads: ["true" or "false" to indicate whether to provide a download URL]
google_analytics: [Your Google Analytics tracking ID]
```

---

## Security Policy
Read [SECURITY.md](SECURITY.md), and verify with the [GPG signature](assets/.signature/saketpublickey.asc).

