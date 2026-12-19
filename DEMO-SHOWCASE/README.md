# Vector demo showcase

**What is Vector?** Vector is a student-built nonprofit concept connecting Al Dhafra visitors with local guides and sellers. It helps visitors discover hosted experiences and local goods, with the aim of keeping opportunities in the community after the visit. This walkthrough shows the interactive prototype.

A visual guide to all ten pages of the static Vector site. Screenshots were captured in Chrome at 1440 × 900 from the local site.

## Open the demo

[![Animated Vector navigation preview](vector-navigation-preview.gif)](https://cdn.jsdelivr.net/gh/atheeqahmmed08-maker/vector@main/DEMO-SHOWCASE/vector-aldhafra-navigation.mp4)

[Play the full 720p navigation video with audio](https://cdn.jsdelivr.net/gh/atheeqahmmed08-maker/vector@main/DEMO-SHOWCASE/vector-aldhafra-navigation.mp4) · 46 seconds. The animated preview is silent.

**Live MVP:** <https://projectphantom.space/vector-aldhafra/> — open it in any browser on desktop or phone. It serves this static site. Payments are disabled for the trial, so the pass is a preview and no money is collected.

To run the same pages locally, from the repository root run

```sh
python3 -m http.server 8000 --directory vector
```

Open [Vector home](http://127.0.0.1:8000/vector-concept.html). Use the navigation bar or follow the walkthrough below.

## 1. Home

Select **Explore Al Dhafra** to open Discover, or **Experiences** to browse walks.

![Vector home](screenshots/01-home.jpg)

## 2. Discover

Choose a place on the map to read its introduction.

![Discover](screenshots/02-discover.jpg)

## 3. Experiences

Choose a region or interest and select **Show experiences**. The Liwa filter showed two of four cards in the browser check.

![Experiences](screenshots/03-experiences.jpg)

## 4. Experience details

Open a card to read about the walk. Select **Continue to booking**.

![Experience details](screenshots/04-experience.jpg)

## 5. Visit pass

Enter a name, date and group size, choose a payment preference and select **Show my pass**. The preview displays the visitor, assistant, illustrative fee and reference.

![Visit pass](screenshots/05-visit-pass.jpg)

## 6. Marketplace

Choose a goods category or search by goods and region. The category selection works in the static preview. Seller search results require the server API.

![Marketplace](screenshots/06-marketplace.jpg)

## 7. Sellers

Open **Sellers** to view the seller tools and profile form. The live directory and saved profiles require server configuration.

![Sellers](screenshots/07-sellers.jpg)

## 8. For visitors

Open the menu and choose **For visitors** to see the visitor planning page.

![For visitors](screenshots/08-visitors.jpg)

## 9. Our impact

Open the menu and choose **Our impact** to present the project's intended community outcomes.

![Our impact](screenshots/09-impact.jpg)

## 10. How Vector works

Open the menu and choose **How Vector works** for the service overview.

![How Vector works](screenshots/10-how-it-works.jpg)

## Suggested judge walkthrough

Start at Home, open Discover, filter Experiences, open a walk and generate a preview pass. Finish with Marketplace and Our impact.

## Demo scope

Payments are currently disabled for the trial. Online and direct-to-guide choices are preferences only. No money is collected.

The browser check covered home-to-experiences navigation, the Liwa filter, opening a detail page, the visit form and pass, and marketplace category selection. Screenshots show the static interface. The pass is generated locally and does not save a booking or collect payment. Payments are currently disabled for the trial. Live seller records, verified bookings and payments are not demonstrated here. For server setup, see [Vector setup](../vector/README.md).
